/**
 * Belvoid Proof API: /api/proof (vercel.json rewrite to /api/upload-url?mode=proof, so no new
 * serverless function is needed under the Hobby cap).
 *
 *   GET  ?action=config            limits, free proofs a month, public key, Turnstile site key
 *   GET  ?action=keys              every public key a proof may be signed with
 *   POST {action:"start"}          signed in; opens a recording session: id, freshness code, server time,
 *                                  and an upload target for exactly one file
 *   POST {action:"upload", id}     a fresh upload target for the same session (retry after a failed upload)
 *   POST {action:"seal", id, ...}  the server re-reads the stored file, re-computes SHA-256, compares it with
 *                                  the browser's, then signs {hash, server times, code, geo, checklist, id}
 *                                  with ed25519 and returns the verified link
 *   GET  ?action=view&id&k         public: what the verified-link page needs (payload, signature, key, video URL)
 *   POST {action:"list"}           the caller's proofs
 *   POST {action:"revoke"|"relink"|"delete", id}
 *   POST {action:"report", id, k, reason}
 *   GET  ?action=sweep             Vercel cron (Bearer CRON_SECRET): deletes expired proofs and abandoned uploads
 *
 * Env: PROOF_SIGNING_KEY (required), BELVOID_PROOF_PAUSED=1 (kill switch for new recordings),
 * PROOF_FREE_PER_MONTH (3), PROOF_RETENTION_DAYS (30), PROOF_UNLIMITED_UIDS, TURNSTILE_SITE_KEY,
 * R2_* (see proof-storage.js), CRON_SECRET.
 * Firestore: proofs/{id}, proof_usage/{uid}, proof_reports/{auto} (server-only; client rules deny).
 */
import crypto from "node:crypto";
import { setCors, isAllowedOrigin } from "./cors.js";
import { getAdminAuth, getAdminDb } from "./firebase-admin.js";
import { enforceRateLimit, clientIp, safeEqual } from "./security.js";
import { verifyHuman, freebieCheck } from "./abuse.js";
import { loadSigningKey, publicKeys, signPayload, verifySignature, signingKeyProblem } from "./proof-seal.js";
import { proofStore, proofStoreByName } from "./proof-storage.js";
import {
  PROOF_VERSION, MAX_SECONDS, MAX_BYTES, FREE_PER_MONTH, PROOF_ID_RE, TOKEN_RE, SHA256_RE,
  scenarioById, baseMime, extForMime, cleanChecklist, deviceSummary, linkFragment
} from "../../assets/proof/proof-core.js";

const UPLOAD_WINDOW_MS = 24 * 3600 * 1000;
const POSTER_MAX_CHARS = 160_000;
const SITE = "https://belvoid.com";

function httpError(status, message, code) {
  const err = new Error(message);
  err.statusCode = status;
  if (code) err.code = code;
  return err;
}

function keyError(env) {
  if (signingKeyProblem(env) === "invalid") {
    console.error("[proof] PROOF_SIGNING_KEY is invalid: it must be 32 random bytes in base64 (or 64 hex characters, or an ed25519 PEM), not a password.");
    return httpError(503, "Proof is not set up correctly on this server yet.", "PROOF_KEY_INVALID");
  }
  return httpError(503, "Proof is not set up on this server yet.", "NOT_CONFIGURED");
}

const truthy = (v) => ["1", "true", "yes", "on"].includes(String(v || "").trim().toLowerCase());
export const proofPaused = (env = process.env) => truthy(env.BELVOID_PROOF_PAUSED);
const freePerMonth = (env) => (Number(env.PROOF_FREE_PER_MONTH) >= 0 && String(env.PROOF_FREE_PER_MONTH || "").trim() !== "" ? Math.floor(Number(env.PROOF_FREE_PER_MONTH)) : FREE_PER_MONTH);
const retentionDays = (env) => (Number(env.PROOF_RETENTION_DAYS) > 0 ? Math.floor(Number(env.PROOF_RETENTION_DAYS)) : 30);
const unlimited = (env, uid) => String(env.PROOF_UNLIMITED_UIDS || "").split(",").map((s) => s.trim()).filter(Boolean).includes(uid);
const monthKey = (ms) => new Date(ms).toISOString().slice(0, 7);

const B32 = "abcdefghijklmnopqrstuvwxyz234567";
export function newProofId() {
  return "p" + Array.from(crypto.randomBytes(20), (b) => B32[b & 31]).join("");
}
export function newShareToken() {
  return crypto.randomBytes(16).toString("base64url");
}
const CODE_CHARS = "ACDEFGHJKLMNPQRTUVWXY34679";
export function newFreshnessCode() {
  const c = Array.from(crypto.randomBytes(6), (b) => CODE_CHARS[b % CODE_CHARS.length]).join("");
  return `${c.slice(0, 3)}-${c.slice(3)}`;
}
const ipHash = (req) => crypto.createHash("sha256").update(`proof-ip:${clientIp(req)}`).digest("hex").slice(0, 16);

function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string" && req.body.trim()) {
    try {
      return JSON.parse(req.body);
    } catch {
      throw httpError(400, "Send JSON.", "BAD_JSON");
    }
  }
  return {};
}

async function requireUid(req) {
  const m = String(req?.headers?.authorization || "").match(/^Bearer\s+(.+)$/i);
  if (!m) throw httpError(401, "Please sign in first.", "SIGN_IN_REQUIRED");
  const auth = await getAdminAuth(req);
  if (!auth) throw httpError(503, "Sign-in is not configured on this server.", "NOT_CONFIGURED");
  try {
    const decoded = await auth.verifyIdToken(m[1].trim());
    if (!decoded?.uid) throw new Error("no uid");
    return String(decoded.uid);
  } catch {
    throw httpError(401, "Your sign-in has expired. Please sign in again.", "SIGN_IN_EXPIRED");
  }
}

async function requireDb(req) {
  const db = await getAdminDb(req);
  if (!db) throw httpError(503, "Proof is not configured on this server yet.", "NOT_CONFIGURED");
  return db;
}

async function ownProof(db, uid, id) {
  if (!PROOF_ID_RE.test(String(id || ""))) throw httpError(400, "Unknown proof.", "BAD_ID");
  const ref = db.doc(`proofs/${id}`);
  const snap = await ref.get();
  if (!snap.exists || snap.data()?.uid !== uid) throw httpError(404, "That proof was not found in your account.", "NOT_FOUND");
  return { ref, data: snap.data() };
}

function networkLocation(req) {
  const h = req?.headers || {};
  const dec = (v) => {
    try {
      return decodeURIComponent(String(v || "")).slice(0, 60);
    } catch {
      return String(v || "").slice(0, 60);
    }
  };
  const country = String(h["x-vercel-ip-country"] || "").slice(0, 2).toUpperCase();
  if (!/^[A-Z]{2}$/.test(country)) return null;
  const out = { country };
  const region = dec(h["x-vercel-ip-country-region"]);
  const city = dec(h["x-vercel-ip-city"]);
  if (region) out.region = region;
  if (city) out.city = city;
  return out;
}

function deviceLocation(raw) {
  if (!raw || typeof raw !== "object") return null;
  const lat = Number(raw.lat);
  const lng = Number(raw.lng);
  const acc = Number(raw.accuracyM);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { lat: Math.round(lat * 1e5) / 1e5, lng: Math.round(lng * 1e5) / 1e5, accuracyM: Number.isFinite(acc) && acc >= 0 ? Math.round(Math.min(acc, 100000)) : null };
}

function cleanTitle(t) {
  return String(t || "").replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}

function publicLink(id, token) {
  return `${SITE}/proof/v/#${linkFragment(id, token)}`;
}

/** Firestore usage counter for the month; returns { sealed, started, limit }. */
async function bumpUsage(db, uid, field, { now, env }) {
  const limit = freePerMonth(env);
  const free = unlimited(env, uid);
  const ref = db.doc(`proof_usage/${uid}`);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const month = monthKey(now);
    const d = snap.exists && snap.data()?.month === month ? snap.data() : { month, started: 0, sealed: 0 };
    const sealed = Number(d.sealed) || 0;
    const started = Number(d.started) || 0;
    if (!free) {
      if (sealed >= limit) throw httpError(402, `You have used your ${limit} free proofs this month. More plans are coming soon.`, "PROOF_LIMIT");
      if (field === "started" && started >= limit * 3 + 3) throw httpError(429, "Too many unfinished recordings this month. Seal or delete one first.", "PROOF_TOO_MANY_STARTED");
    }
    const next = { month, started, sealed, [field]: (Number(d[field]) || 0) + 1, updatedAt: now };
    tx.set(ref, next);
    return { ...next, limit, unlimited: free };
  });
}

async function readUsage(db, uid, { now, env }) {
  const limit = freePerMonth(env);
  const snap = await db.doc(`proof_usage/${uid}`).get();
  const d = snap.exists && snap.data()?.month === monthKey(now) ? snap.data() : {};
  const used = Number(d.sealed) || 0;
  const free = unlimited(env, uid);
  return { used, limit, left: free ? null : Math.max(0, limit - used), unlimited: free };
}

async function removeProof(db, ref, data, req, env) {
  try {
    const store = await proofStoreByName(data.storage, req, env);
    if (store && data.key) await store.remove(data.key);
  } catch (err) {
    console.warn("[proof] storage remove failed:", err?.message || err);
  }
  await ref.delete();
}

/* ------------------------------------------------------------------ actions */

function configAction(req, res, env) {
  const key = loadSigningKey(env);
  res.setHeader?.("Cache-Control", "public, max-age=60");
  return res.status(200).json({
    ok: true,
    enabled: Boolean(key) && !proofPaused(env),
    paused: proofPaused(env),
    configured: Boolean(key),
    keyProblem: signingKeyProblem(env) || null,
    freePerMonth: freePerMonth(env),
    maxSeconds: MAX_SECONDS,
    maxBytes: MAX_BYTES,
    retentionDays: retentionDays(env),
    keyId: key?.keyId || null,
    publicKey: key?.publicKey || null,
    turnstileSiteKey: String(env.TURNSTILE_SITE_KEY || "").trim() || null,
    serverTime: Date.now()
  });
}

async function startAction(req, res, body, { env, now }) {
  if (proofPaused(env)) throw httpError(503, "New recordings are paused for maintenance. Your existing proofs still work.", "PROOF_PAUSED");
  if (!loadSigningKey(env)) throw keyError(env);
  const uid = await requireUid(req);
  if (await enforceRateLimit(req, res, [
    { name: "proof-start", key: `uid:${uid}`, limit: 10, windowSec: 3600 },
    { name: "proof-start-ip", limit: 30, windowSec: 86400 }
  ])) return;
  const human = await verifyHuman(req, body, env);
  if (!human.ok) throw httpError(403, "Please try again from the Belvoid Proof page.", "BOT_CHECK_FAILED");
  const db = await requireDb(req);
  const who = await freebieCheck(db, uid, { auth: await getAdminAuth(req) });
  if (["anonymous", "disabled", "email_not_verified", "disposable_email", "unknown_user"].includes(who.reason)) {
    throw httpError(403, "Please sign in with a Google account to record a proof.", "SIGN_IN_GOOGLE");
  }
  const scenario = scenarioById(String(body.scenario || ""));
  if (!scenario) throw httpError(400, "Pick what you are recording first.", "BAD_SCENARIO");
  const mime = baseMime(body.mime) || "video/mp4";

  const usage = await bumpUsage(db, uid, "started", { now, env });
  const id = newProofId();
  const code = newFreshnessCode();
  const key = `proofs/${uid}/${id}.${extForMime(mime)}`;
  const store = await proofStore(req, env);
  const origin = String(req.headers?.origin || "");
  const upload = await store.createUpload({ key, contentType: mime, origin: isAllowedOrigin(origin) ? origin : "" });
  await db.doc(`proofs/${id}`).set({
    id, uid, status: "recording", scenario: scenario.id, title: cleanTitle(body.title), code, mime,
    storage: store.name, key, startedAt: now, month: monthKey(now), purgeAt: now + UPLOAD_WINDOW_MS,
    device: deviceSummary(req.headers?.["user-agent"]), ipHash: ipHash(req)
  });
  return res.status(200).json({
    ok: true, id, code, startedAt: new Date(now).toISOString(), serverNow: now, upload,
    limits: { maxSeconds: MAX_SECONDS, maxBytes: MAX_BYTES },
    quota: { used: usage.sealed, limit: usage.limit, left: usage.unlimited ? null : Math.max(0, usage.limit - usage.sealed) }
  });
}

async function uploadAction(req, res, body, { env, now }) {
  if (proofPaused(env)) throw httpError(503, "New recordings are paused for maintenance.", "PROOF_PAUSED");
  const uid = await requireUid(req);
  if (await enforceRateLimit(req, res, [{ name: "proof-upload", key: `uid:${uid}`, limit: 30, windowSec: 3600 }])) return;
  const db = await requireDb(req);
  const { data } = await ownProof(db, uid, body.id);
  if (data.status !== "recording") throw httpError(409, "This proof is already sealed.", "ALREADY_SEALED");
  if (now - Number(data.startedAt) > UPLOAD_WINDOW_MS) throw httpError(410, "This recording session expired. Please record again.", "SESSION_EXPIRED");
  const store = await proofStoreByName(data.storage, req, env);
  if (!store) throw httpError(503, "Storage is not available right now.", "STORAGE_DOWN");
  const origin = String(req.headers?.origin || "");
  const upload = await store.createUpload({ key: data.key, contentType: data.mime, origin: isAllowedOrigin(origin) ? origin : "" });
  return res.status(200).json({ ok: true, id: data.id, upload });
}

async function sealAction(req, res, body, { env, now }) {
  if (proofPaused(env)) throw httpError(503, "Sealing is paused for maintenance. Keep this page open and try again later; your recording is saved on this device.", "PROOF_PAUSED");
  const key = loadSigningKey(env);
  if (!key) throw keyError(env);
  const uid = await requireUid(req);
  if (await enforceRateLimit(req, res, [{ name: "proof-seal", key: `uid:${uid}`, limit: 20, windowSec: 3600 }])) return;
  const db = await requireDb(req);
  const { ref, data } = await ownProof(db, uid, body.id);
  if (data.status === "sealed") {
    return res.status(200).json({ ok: true, id: data.id, already: true, link: data.linkRevoked ? null : publicLink(data.id, data.shareToken), payload: data.payload, signature: data.signature, keyId: data.keyId, publicKey: publicKeys(env)[data.keyId] || null });
  }
  if (data.status !== "recording") throw httpError(409, "This recording can no longer be sealed. Please record again.", "NOT_RECORDING");
  const startedAt = Number(data.startedAt);
  if (now - startedAt > UPLOAD_WINDOW_MS) throw httpError(410, "This recording session expired. Please record again.", "SESSION_EXPIRED");

  const sha256 = String(body.sha256 || "").toLowerCase();
  const size = Number(body.size);
  const durationSec = Math.round(Number(body.durationSec) * 10) / 10;
  if (!SHA256_RE.test(sha256)) throw httpError(400, "Missing fingerprint.", "BAD_HASH");
  if (!Number.isInteger(size) || size < 1) throw httpError(400, "Missing file size.", "BAD_SIZE");
  if (size > MAX_BYTES) throw httpError(413, "That recording is over 300 MB.", "TOO_BIG");
  const elapsed = (now - startedAt) / 1000;
  if (!(durationSec >= 0.5) || durationSec > MAX_SECONDS + 3 || durationSec > elapsed + 3) {
    throw httpError(400, "The recording length does not fit this session.", "BAD_DURATION");
  }

  const store = await proofStoreByName(data.storage, req, env);
  if (!store) throw httpError(503, "Storage is not available right now.", "STORAGE_DOWN");
  const st = await store.stat(data.key);
  if (!st) throw httpError(409, "The upload has not arrived yet. Please try again.", "UPLOAD_MISSING");
  const fail = async (status, message, code) => {
    await store.remove(data.key).catch(() => {});
    await ref.update({ status: "failed", failedAt: now, failCode: code });
    throw httpError(status, message, code);
  };
  if (st.size > MAX_BYTES) await fail(413, "That recording is over 300 MB.", "TOO_BIG");
  if (st.size !== size) await fail(422, "The uploaded file is not the one recorded on this device. It was not sealed.", "SIZE_MISMATCH");
  const serverHash = await store.sha256(data.key);
  if (serverHash !== sha256) await fail(422, "The uploaded file does not match the fingerprint taken on this device. It was not sealed.", "HASH_MISMATCH");

  await bumpUsage(db, uid, "sealed", { now, env }).catch(async (err) => {
    if (err.code === "PROOF_LIMIT") await fail(402, err.message, "PROOF_LIMIT");
    throw err;
  });

  const scenario = scenarioById(data.scenario);
  const geo = body.geo && typeof body.geo === "object" ? body.geo : {};
  const payload = {
    v: PROOF_VERSION,
    kind: "belvoid-proof",
    id: data.id,
    sha256,
    bytes: size,
    mime: data.mime,
    durationSec,
    sessionStartedAt: new Date(startedAt).toISOString(),
    sealedAt: new Date(now).toISOString(),
    code: data.code,
    stamp: body.stamp === "burned-in" ? "burned-in" : "none",
    capture: "live-camera",
    scenario: { id: scenario.id, name: scenario.name },
    title: data.title || "",
    checklist: cleanChecklist(scenario.id, body.checklist, durationSec),
    location: { device: deviceLocation(geo.device), network: networkLocation(req) },
    device: data.device || deviceSummary(req.headers?.["user-agent"]),
    keyId: key.keyId
  };
  const { signature } = signPayload(payload, key);
  const shareToken = newShareToken();
  const expiresAt = now + retentionDays(env) * 86400 * 1000;
  const poster = typeof body.poster === "string" && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(body.poster) && body.poster.length <= POSTER_MAX_CHARS ? body.poster : null;
  await ref.update({
    status: "sealed", sealedAt: now, payload, signature, keyId: key.keyId, shareToken, linkRevoked: false,
    expiresAt, purgeAt: expiresAt, poster, size, sha256
  });
  return res.status(200).json({
    ok: true, id: data.id, link: publicLink(data.id, shareToken), fragment: linkFragment(data.id, shareToken),
    payload, signature, keyId: key.keyId, publicKey: key.publicKey, expiresAt: new Date(expiresAt).toISOString()
  });
}

async function viewAction(req, res, { env, now }) {
  if (await enforceRateLimit(req, res, [{ name: "proof-view", limit: 120, windowSec: 600 }])) return;
  const id = String(req.query?.id || "");
  const k = String(req.query?.k || "");
  res.setHeader?.("Cache-Control", "no-store");
  if (!PROOF_ID_RE.test(id) || !TOKEN_RE.test(k)) throw httpError(404, "This proof link is not valid.", "NOT_FOUND");
  const db = await requireDb(req);
  const ref = db.doc(`proofs/${id}`);
  const snap = await ref.get();
  const data = snap.exists ? snap.data() : null;
  // A wrong token answers exactly like a missing proof, so links cannot be probed.
  if (!data || data.status !== "sealed" || !safeEqual(data.shareToken, k)) throw httpError(404, "This proof link is not valid or the video was deleted.", "NOT_FOUND");
  if (data.linkRevoked) throw httpError(410, "The owner turned this link off.", "LINK_OFF");
  if (Number(data.expiresAt) && now > Number(data.expiresAt)) {
    await removeProof(db, ref, data, req, env).catch(() => {});
    throw httpError(410, "This proof has expired and its video was deleted.", "EXPIRED");
  }
  const keys = publicKeys(env);
  const publicKey = keys[data.keyId] || null;
  let videoUrl = null;
  let downloadUrl = null;
  try {
    const store = await proofStoreByName(data.storage, req, env);
    if (store) {
      videoUrl = await store.readUrl(data.key, { expiresSec: 3600 });
      downloadUrl = await store.readUrl(data.key, { expiresSec: 3600, downloadName: `belvoid-proof-${data.id}.${extForMime(data.mime)}` });
    }
  } catch (err) {
    console.warn("[proof] read url failed:", err?.message || err);
  }
  return res.status(200).json({
    ok: true,
    payload: data.payload,
    signature: data.signature,
    keyId: data.keyId,
    publicKey,
    serverCheck: publicKey ? verifySignature(data.payload, data.signature, publicKey) : false,
    poster: data.poster || null,
    videoUrl,
    downloadUrl,
    expiresAt: data.expiresAt ? new Date(Number(data.expiresAt)).toISOString() : null
  });
}

async function listAction(req, res, { env, now }) {
  const uid = await requireUid(req);
  if (await enforceRateLimit(req, res, [{ name: "proof-list", key: `uid:${uid}`, limit: 120, windowSec: 3600 }], { persist: false })) return;
  const db = await requireDb(req);
  const snap = await db.collection("proofs").where("uid", "==", uid).limit(200).get();
  const items = [];
  for (const d of snap.docs) {
    const p = d.data();
    if (p.status === "sealed" && Number(p.expiresAt) && now > Number(p.expiresAt)) {
      await removeProof(db, d.ref, p, req, env).catch(() => {});
      continue;
    }
    if (p.status !== "sealed") continue;
    items.push({
      id: p.id, title: p.title || "", scenario: p.scenario, sealedAt: new Date(Number(p.sealedAt)).toISOString(),
      durationSec: p.payload?.durationSec || 0, bytes: p.size || 0, linkOn: !p.linkRevoked,
      link: p.linkRevoked ? null : publicLink(p.id, p.shareToken), fragment: p.linkRevoked ? null : linkFragment(p.id, p.shareToken),
      expiresAt: p.expiresAt ? new Date(Number(p.expiresAt)).toISOString() : null
    });
  }
  items.sort((a, b) => (a.sealedAt < b.sealedAt ? 1 : -1));
  res.setHeader?.("Cache-Control", "no-store");
  return res.status(200).json({ ok: true, items, quota: await readUsage(db, uid, { now, env }) });
}

async function ownerChange(req, res, body, action, { env }) {
  const uid = await requireUid(req);
  if (await enforceRateLimit(req, res, [{ name: "proof-change", key: `uid:${uid}`, limit: 60, windowSec: 3600 }])) return;
  const db = await requireDb(req);
  const { ref, data } = await ownProof(db, uid, body.id);
  if (action === "delete") {
    await removeProof(db, ref, data, req, env);
    return res.status(200).json({ ok: true, deleted: true });
  }
  if (data.status !== "sealed") throw httpError(409, "Only sealed proofs have a link.", "NOT_SEALED");
  if (action === "revoke") {
    await ref.update({ linkRevoked: true });
    return res.status(200).json({ ok: true, linkOn: false });
  }
  const shareToken = newShareToken(); // relink: a new address; the old one never works again
  await ref.update({ linkRevoked: false, shareToken });
  return res.status(200).json({ ok: true, linkOn: true, link: publicLink(data.id, shareToken), fragment: linkFragment(data.id, shareToken) });
}

async function reportAction(req, res, body, { now }) {
  if (await enforceRateLimit(req, res, [{ name: "proof-report", limit: 5, windowSec: 3600 }])) return;
  const id = String(body.id || "");
  const k = String(body.k || "");
  const reason = String(body.reason || "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, 500);
  if (!PROOF_ID_RE.test(id) || !TOKEN_RE.test(k) || reason.length < 3) throw httpError(400, "Tell us briefly what is wrong.", "BAD_REPORT");
  const db = await requireDb(req);
  const snap = await db.doc(`proofs/${id}`).get();
  if (!snap.exists || !safeEqual(snap.data()?.shareToken, k)) throw httpError(404, "This proof link is not valid.", "NOT_FOUND");
  await db.collection("proof_reports").add({ id, reason, at: now, ipHash: ipHash(req) });
  return res.status(200).json({ ok: true });
}

async function sweepAction(req, res, { env, now }) {
  const secret = String(env.CRON_SECRET || "").trim();
  const got = String(req.headers?.authorization || "").replace(/^Bearer\s+/i, "");
  if (!secret || !safeEqual(got, secret)) throw httpError(401, "Not allowed.", "UNAUTHORIZED");
  const db = await requireDb(req);
  const snap = await db.collection("proofs").where("purgeAt", "<=", now).limit(200).get();
  let removed = 0;
  for (const d of snap.docs) {
    await removeProof(db, d.ref, d.data(), req, env).catch(() => {});
    removed += 1;
  }
  return res.status(200).json({ ok: true, removed });
}

/** Account deletion / export hooks (api/_lib/account.js). */
export async function deleteUserProofs(db, uid, req = null, env = process.env) {
  let n = 0;
  try {
    const snap = await db.collection("proofs").where("uid", "==", uid).limit(500).get();
    for (const d of snap.docs) {
      await removeProof(db, d.ref, d.data(), req, env).catch(() => {});
      n += 1;
    }
    await db.doc(`proof_usage/${uid}`).delete().catch(() => {});
  } catch (err) {
    console.warn("[proof] account cleanup:", err?.message || err);
  }
  return n;
}

export async function handleProof(req, res, { env = process.env, now = Date.now() } = {}) {
  setCors(req, res, { methods: "GET, POST, OPTIONS" });
  if (req.method === "OPTIONS") return res.status(204).end();
  try {
    const body = req.method === "POST" ? readBody(req) : {};
    const action = String(req.query?.action || body.action || "").toLowerCase();
    const ctx = { env, now: typeof now === "function" ? now() : now };
    if (req.method === "GET") {
      if (action === "config") return configAction(req, res, env);
      if (action === "keys") {
        res.setHeader?.("Cache-Control", "public, max-age=300");
        return res.status(200).json({ ok: true, keys: publicKeys(env) });
      }
      if (action === "view") return await viewAction(req, res, ctx);
      if (action === "sweep") return await sweepAction(req, res, ctx);
      throw httpError(400, "Unknown action.", "BAD_ACTION");
    }
    if (req.method !== "POST") throw httpError(405, "Method Not Allowed", "METHOD");
    switch (action) {
      case "start": return await startAction(req, res, body, ctx);
      case "upload": return await uploadAction(req, res, body, ctx);
      case "seal": return await sealAction(req, res, body, ctx);
      case "list": return await listAction(req, res, ctx);
      case "revoke":
      case "relink":
      case "delete": return await ownerChange(req, res, body, action, ctx);
      case "report": return await reportAction(req, res, body, ctx);
      case "sweep": return await sweepAction(req, res, ctx);
      default: throw httpError(400, "Unknown action.", "BAD_ACTION");
    }
  } catch (err) {
    const status = err.statusCode || 500;
    if (status >= 500 && !err.code) console.error("[proof]", err);
    if (res.headersSent) return;
    return res.status(status).json({ ok: false, error: status >= 500 && !err.code ? "Something went wrong. Please try again." : err.message, code: err.code || "ERROR" });
  }
}
