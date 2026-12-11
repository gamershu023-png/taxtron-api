/**
 * Belvoid "Your own AI" pass (bring your own key).
 *
 * The pass unlocks Copilot in Belvoid Studio for PC with the user's OWN Claude or Gemini API key:
 * the model calls go from the desktop straight to Anthropic or Google and are billed to the
 * user's provider account. We charge only for Studio's side (the Copilot brain, Edit Ops,
 * preview/apply engine, updates). Consumer chat subscriptions (Claude Pro, Gemini app) cannot be
 * connected by third-party apps, so this is API-key based on purpose.
 *
 * Price: ₹200 for 90 days, one-time (no auto-renewal). Buying again while a pass is active adds
 * 90 days to the current end date. Granting is idempotent per Razorpay payment id; a processed
 * refund takes those 90 days back once per refund id (never earlier than the refund time).
 *
 * Firestore (server-only writes; the owner can read, see firestore.rules users/{uid}/wallet/**):
 *   users/{uid}/wallet/byok_pass          { expiresAt (ISO), expiresAtMs, purchases, updatedAt }
 *   users/{uid}/wallet/byok_pass/tx/{id}  { kind: "grant"|"revoke", paymentId, orderId, days, at }
 */

export const BYOK_PASS = Object.freeze({
  id: "byok_pass_3m",
  name: "Your own AI pass (3 months)",
  label: "Belvoid Your own AI pass: use your own Claude or Gemini key in Studio for 3 months",
  amountPaise: 20000,
  amountInr: 200,
  displayInr: 200,
  days: 90,
  product: "belvoid_byok_pass"
});

const DAY_MS = 24 * 3600 * 1000;

export function isByokPassId(id) {
  return String(id || "").trim().toLowerCase() === BYOK_PASS.id;
}

function cleanId(raw, fallback = "x") {
  const s = String(raw || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
  return s || fallback;
}

function passRef(db, uid) {
  return db.doc(`users/${uid}/wallet/byok_pass`);
}
function txRef(db, uid, id) {
  return db.doc(`users/${uid}/wallet/byok_pass/tx/${id}`);
}

/** Public view of a pass doc. */
export function describePass(data, now = Date.now()) {
  const expMs = Number(data?.expiresAtMs) || (data?.expiresAt ? Date.parse(data.expiresAt) : 0) || 0;
  const active = expMs > now;
  return {
    active,
    expiresAt: expMs ? new Date(expMs).toISOString() : null,
    daysLeft: active ? Math.ceil((expMs - now) / DAY_MS) : 0,
    purchases: Number(data?.purchases) || 0
  };
}

export async function getPassStatus(db, uid, now = Date.now()) {
  if (!db || !uid) return describePass(null, now);
  const snap = await passRef(db, uid).get();
  return describePass(snap && snap.exists ? snap.data() : null, now);
}

/**
 * Add 90 days for one captured payment (idempotent per payment id).
 * New end = max(now, current end) + 90 days.
 */
export async function grantByokPass(db, uid, { paymentId, orderId = "" } = {}, now = Date.now()) {
  const pid = cleanId(paymentId, "");
  if (!db || !uid || !pid) {
    const err = new Error("A buyer account and payment id are needed to grant the pass.");
    err.statusCode = 400;
    throw err;
  }
  const grantId = `grant_${pid}`;
  return db.runTransaction(async (tx) => {
    const [passSnap, grantSnap] = await Promise.all([tx.get(passRef(db, uid)), tx.get(txRef(db, uid, grantId))]);
    const cur = passSnap && passSnap.exists ? passSnap.data() || {} : {};
    if (grantSnap && grantSnap.exists) {
      return { ...describePass(cur, now), alreadyGranted: true };
    }
    const curExp = Number(cur.expiresAtMs) || 0;
    const expiresAtMs = Math.max(now, curExp) + BYOK_PASS.days * DAY_MS;
    const at = new Date(now).toISOString();
    const next = {
      expiresAtMs,
      expiresAt: new Date(expiresAtMs).toISOString(),
      purchases: (Number(cur.purchases) || 0) + 1,
      lastPaymentId: pid,
      updatedAt: at,
      ...(passSnap && passSnap.exists ? {} : { createdAt: at })
    };
    tx.set(passRef(db, uid), next, { merge: true });
    tx.set(txRef(db, uid, grantId), { kind: "grant", paymentId: pid, orderId: String(orderId || "").slice(0, 80), days: BYOK_PASS.days, amountInr: BYOK_PASS.amountInr, at });
    return { ...describePass(next, now), alreadyGranted: false };
  });
}

/**
 * Take back the 90 days of a refunded payment, once per refund id. Only payments that were
 * granted are revoked. The end date never goes below the refund time.
 */
export async function revokeByokPass(db, uid, { paymentId, refundId } = {}, now = Date.now()) {
  const pid = cleanId(paymentId, "");
  const rid = cleanId(refundId, "");
  if (!db || !uid || !pid || !rid) return { revoked: false, reason: "missing_ids" };
  const revokeId = `revoke_${rid}`;
  return db.runTransaction(async (tx) => {
    const [passSnap, grantSnap, revokeSnap, paidRevokeSnap] = await Promise.all([
      tx.get(passRef(db, uid)),
      tx.get(txRef(db, uid, `grant_${pid}`)),
      tx.get(txRef(db, uid, revokeId)),
      tx.get(txRef(db, uid, `revoked_${pid}`))
    ]);
    const cur = passSnap && passSnap.exists ? passSnap.data() || {} : {};
    if (revokeSnap && revokeSnap.exists) return { revoked: false, alreadyRevoked: true, ...describePass(cur, now) };
    if (!grantSnap || !grantSnap.exists) return { revoked: false, reason: "never_granted", ...describePass(cur, now) };
    if (paidRevokeSnap && paidRevokeSnap.exists) return { revoked: false, alreadyRevoked: true, ...describePass(cur, now) };
    const curExp = Number(cur.expiresAtMs) || 0;
    const expiresAtMs = Math.max(now, curExp - BYOK_PASS.days * DAY_MS);
    const at = new Date(now).toISOString();
    const next = { expiresAtMs, expiresAt: new Date(expiresAtMs).toISOString(), updatedAt: at };
    tx.set(passRef(db, uid), next, { merge: true });
    tx.set(txRef(db, uid, revokeId), { kind: "revoke", paymentId: pid, refundId: rid, days: BYOK_PASS.days, at });
    tx.set(txRef(db, uid, `revoked_${pid}`), { kind: "revoke-marker", refundId: rid, at });
    return { revoked: true, ...describePass({ ...cur, ...next }, now) };
  });
}
