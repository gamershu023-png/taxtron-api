/**
 * Your data and account (self-serve privacy rights).
 *
 * Served at /api/account (vercel.json rewrite to /api/upload-url?mode=account, so no new
 * serverless function is needed). Both actions need a verified Firebase ID token.
 *
 *   POST { action: "export" }  -> JSON copy of everything stored under users/{uid} plus the
 *                                 caller's Copilot trial and job records. (Right of access /
 *                                 portability: DPDP Act s.11, GDPR Art. 15 and 20, CCPA "right to know".)
 *   POST { action: "delete", confirm: "DELETE MY ACCOUNT" }
 *                              -> erases the account (DPDP s.12, GDPR Art. 17, CCPA deletion).
 *                                 Needs a sign-in from the last 15 minutes. Payment records the law
 *                                 makes us keep (tax, accounting, chargebacks) are moved to
 *                                 billing_archive/{hash} with a retainUntil date, keyed by a one-way
 *                                 hash, not the uid; everything else is deleted, then the sign-in
 *                                 account itself.
 */
import crypto from "node:crypto";
import { getAdminAuth, getAdminDb } from "./firebase-admin.js";
import { enforceRateLimit } from "./security.js";
import { deleteUserProofs } from "./proof.js";

export const DELETE_CONFIRM_PHRASE = "DELETE MY ACCOUNT";
export const RECENT_SIGN_IN_SEC = 15 * 60;
export const BILLING_RETENTION_YEARS = 8; // GST: 72 months after the annual return; 8 years covers it.
const MAX_EXPORT_DOCS = 5000;

function httpError(status, message, code) {
  const err = new Error(message);
  err.statusCode = status;
  if (code) err.code = code;
  return err;
}

export function hashId(value, salt = "belvoid-account") {
  return crypto.createHash("sha256").update(`${salt}:${String(value || "")}`).digest("hex").slice(0, 32);
}

/** Verify the Bearer token and return the decoded claims (uid, email, auth_time). */
export async function requireDecodedToken(req) {
  const m = String(req?.headers?.authorization || "").match(/^Bearer\s+(.+)$/i);
  if (!m) throw httpError(401, "Please sign in first.", "SIGN_IN_REQUIRED");
  const auth = await getAdminAuth(req);
  if (!auth) throw httpError(503, "Accounts are not configured on this server.");
  try {
    const decoded = await auth.verifyIdToken(m[1].trim());
    if (!decoded?.uid) throw new Error("no uid");
    return decoded;
  } catch {
    throw httpError(401, "Your sign-in has expired. Please sign in again.", "SIGN_IN_EXPIRED");
  }
}

function plain(value) {
  if (value === null || value === undefined) return value ?? null;
  if (typeof value?.toDate === "function") return value.toDate().toISOString();
  if (Array.isArray(value)) return value.map(plain);
  if (typeof value === "object") {
    if (value.constructor?.name === "DocumentReference") return value.path;
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = plain(v);
    return out;
  }
  return value;
}

/** Walk a document and every subcollection under it. */
async function walkDoc(ref, out, budget) {
  if (budget.left <= 0) return;
  const snap = await ref.get();
  if (snap.exists) {
    out.push({ path: ref.path, data: plain(snap.data()) });
    budget.left -= 1;
  }
  const subs = typeof ref.listCollections === "function" ? await ref.listCollections() : [];
  for (const col of subs) {
    const docs = typeof col.listDocuments === "function" ? await col.listDocuments() : (await col.get()).docs.map((d) => d.ref);
    for (const child of docs) {
      if (budget.left <= 0) return;
      await walkDoc(child, out, budget);
    }
  }
}

async function queryByUid(db, collection, uid) {
  try {
    const snap = await db.collection(collection).where("uid", "==", uid).limit(500).get();
    return snap.docs;
  } catch {
    return [];
  }
}

export async function exportAccount(db, decoded) {
  const uid = decoded.uid;
  const docs = [];
  const budget = { left: MAX_EXPORT_DOCS };
  await walkDoc(db.doc(`users/${uid}`), docs, budget);
  const trial = await db.doc(`copilot_trials/${uid}`).get().catch(() => null);
  if (trial?.exists) docs.push({ path: `copilot_trials/${uid}`, data: plain(trial.data()) });
  for (const d of await queryByUid(db, "edit_jobs", uid)) docs.push({ path: d.ref.path, data: plain(d.data()) });
  for (const d of await queryByUid(db, "proofs", uid)) {
    const { shareToken, poster, ipHash, ...rest } = d.data() || {};
    docs.push({ path: d.ref.path, data: plain({ ...rest, link: shareToken && !rest.linkRevoked ? `https://belvoid.com/proof/v/#${rest.id}.${shareToken}` : null }) });
  }
  return {
    ok: true,
    exportedAt: new Date().toISOString(),
    account: { uid, email: decoded.email || null, name: decoded.name || null },
    truncated: budget.left <= 0,
    notes: [
      "Video files you edit in Belvoid Studio for PC stay on your computer and are not part of this export.",
      "Belvoid Proof videos are listed with their verified links; download each video from its link.",
      "API keys for your own AI are stored only on your PC and are never sent to Belvoid.",
      "Payment card or UPI details are held by Razorpay, not Belvoid."
    ],
    documents: docs
  };
}

function isBillingRecord(path, data) {
  if (/\/payments\//.test(path)) return true;
  const d = data || {};
  return Boolean(d.paymentId || d.razorpayPaymentId || d.razorpay_payment_id || d.refundId || d.orderId);
}

async function deleteStoragePrefix(prefix, env = process.env) {
  try {
    const storageMod = await import("firebase-admin/storage");
    const bucketName = String(env.FIREBASE_STORAGE_BUCKET || "taxtron-ai.firebasestorage.app").replace(/^gs:\/\//, "");
    await storageMod.getStorage().bucket(bucketName).deleteFiles({ prefix, force: true });
    return true;
  } catch (err) {
    console.warn("[account] storage cleanup skipped:", err?.message || err);
    return false;
  }
}

/** Cancel a running auto-pay subscription at Razorpay (2.17.0), so a deleted account is never charged again. */
async function cancelRazorpaySubscription(subscriptionId, env = process.env, fetchImpl = globalThis.fetch) {
  const keyId = String(env.RAZORPAY_KEY_ID || "").trim();
  const keySecret = String(env.RAZORPAY_KEY_SECRET || "").trim();
  if (!keyId || !keySecret) throw httpError(503, "Auto-pay could not be stopped right now, so the account was not deleted. Turn auto-pay off on belvoid.com/pricing, then try again.", "AUTOPAY_CANCEL_FAILED");
  const res = await fetchImpl(`https://api.razorpay.com/v1/subscriptions/${encodeURIComponent(subscriptionId)}/cancel`, {
    method: "POST",
    headers: { Authorization: "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64"), "Content-Type": "application/json" },
    body: JSON.stringify({ cancel_at_cycle_end: false })
  });
  // 400 = already cancelled or completed: fine.
  if (!res.ok && res.status !== 400) throw httpError(502, "Auto-pay could not be stopped right now, so the account was not deleted. Turn auto-pay off on belvoid.com/pricing, then try again.", "AUTOPAY_CANCEL_FAILED");
  return true;
}

export async function deleteAccount(db, auth, decoded, { now = Date.now(), env = process.env, storageCleanup = deleteStoragePrefix, cancelAutopay = cancelRazorpaySubscription } = {}) {
  const uid = decoded.uid;
  const authAge = now / 1000 - Number(decoded.auth_time || 0);
  if (!(authAge >= 0 && authAge <= RECENT_SIGN_IN_SEC)) {
    throw httpError(401, "For your safety, sign out, sign in again and repeat within 15 minutes.", "RECENT_SIGN_IN_REQUIRED");
  }

  // 0. Stop any auto-pay first: if that fails, nothing is deleted.
  const passSnap = await db.doc(`users/${uid}/wallet/byok_pass`).get().catch(() => null);
  const ap = passSnap && passSnap.exists ? passSnap.data()?.autopay : null;
  let autopayCancelled = false;
  if (ap?.subscriptionId && ["created", "authenticated", "active", "pending", "resumed", "paused"].includes(String(ap.status || "created"))) {
    await cancelAutopay(ap.subscriptionId, env);
    autopayCancelled = true;
  }

  // 1. Keep only what the law requires: payment and refund records, keyed by a hash.
  const all = [];
  await walkDoc(db.doc(`users/${uid}`), all, { left: MAX_EXPORT_DOCS });
  const billing = all.filter((d) => isBillingRecord(d.path, d.data));
  const archiveKey = hashId(uid);
  const retainUntil = new Date(now + BILLING_RETENTION_YEARS * 365.25 * 86400 * 1000).toISOString();
  if (billing.length) {
    await db.doc(`billing_archive/${archiveKey}`).set({ deletedAt: new Date(now).toISOString(), retainUntil, records: billing.length, reason: "tax_accounting_chargeback" });
    let i = 0;
    for (const rec of billing.slice(0, 1000)) {
      const id = `${String(i++).padStart(4, "0")}_${rec.path.split("/").pop()}`.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 120);
      await db.doc(`billing_archive/${archiveKey}/records/${id}`).set({ ...rec.data, sourcePath: rec.path.replace(uid, archiveKey), retainUntil });
    }
  }

  // 2. A one-way marker so the same Google account cannot farm welcome credits by re-joining.
  if (decoded.email) {
    await db.doc(`deleted_accounts/${hashId(String(decoded.email).toLowerCase(), "belvoid-email")}`).set({ deletedAt: new Date(now).toISOString(), welcomeCreditsUsed: true });
  }

  // 3. Erase everything else.
  if (typeof db.recursiveDelete === "function") {
    await db.recursiveDelete(db.doc(`users/${uid}`));
  } else {
    for (const d of all.reverse()) await db.doc(d.path).delete();
  }
  await db.doc(`copilot_trials/${uid}`).delete().catch(() => {});
  for (const d of await queryByUid(db, "edit_jobs", uid)) await d.ref.delete().catch(() => {});
  await deleteUserProofs(db, uid, null, env);
  let storageCleared = true;
  for (const prefix of ["edit-uploads", "edit-renders", "edit-assets", "proofs"]) {
    if (!(await storageCleanup(`${prefix}/${uid}/`, env))) storageCleared = false;
  }

  // 4. Finally the sign-in account itself.
  await auth.deleteUser(uid);
  return { ok: true, deleted: true, autopayCancelled, billingRecordsKept: billing.length, retainUntil: billing.length ? retainUntil : null, storageCleared };
}

export async function handleAccount(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });
  try {
    if (await enforceRateLimit(req, res, [{ name: "account", limit: 10, windowSec: 3600 }])) return;
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const action = String(body.action || req.query?.action || "").toLowerCase();
    const decoded = await requireDecodedToken(req);
    const db = await getAdminDb(req);
    if (!db) throw httpError(503, "Accounts are not configured on this server.");
    if (action === "export") {
      res.setHeader?.("Cache-Control", "no-store");
      return res.status(200).json(await exportAccount(db, decoded));
    }
    if (action === "delete") {
      if (String(body.confirm || "") !== DELETE_CONFIRM_PHRASE) {
        throw httpError(400, `Type ${DELETE_CONFIRM_PHRASE} to confirm.`, "CONFIRM_REQUIRED");
      }
      const auth = await getAdminAuth(req);
      return res.status(200).json(await deleteAccount(db, auth, decoded));
    }
    throw httpError(400, 'Unsupported action. Use "export" or "delete".');
  } catch (err) {
    const status = err.statusCode || 500;
    if (status >= 500) console.error("[account]", err);
    return res.status(status).json({ error: err.message || "Account request failed.", code: err.code });
  }
}
