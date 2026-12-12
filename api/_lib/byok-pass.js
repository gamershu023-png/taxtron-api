/**
 * Belvoid AI plans: the one-time unlocks (open pricing, 2.11.0).
 *
 * Two plans, both one-time payments with no expiry:
 *   - "at_cost"  ₹150  Belvoid AI at cost. AI runs on Belvoid's provider accounts and is paid
 *                      from a prepaid AI balance (api/_lib/ai-balance.js) at the provider's exact
 *                      published price (edit/ai-prices.js), zero markup. Every action shows the
 *                      estimate before and the real cost after.
 *   - "own_ai"   ₹200  Your own AI. Everything in at_cost, plus Belvoid Studio for PC runs AI on the
 *                      user's own OpenRouter / Claude / Gemini account (keys stay on the PC). Belvoid
 *                      never touches the AI money. The AI balance stays as a backup for jobs the
 *                      user's own key can't do (for example transcribing with only a Claude key).
 *   - Upgrade at_cost -> own_ai: ₹50 (the difference).
 * Holders of the old ₹200 / 3-month "Your own AI pass" (2.8.0-2.10.0) get own_ai for life.
 * Full refund on request within 7 days; a processed refund puts the plan back to what it was
 * before that payment.
 *
 * Firestore (server-only writes; the owner can read, see firestore.rules users/{uid}/wallet/**):
 *   users/{uid}/wallet/byok_pass          { plan, unlockedAt, purchases, lastPaymentId, updatedAt,
 *                                           (legacy) expiresAtMs, expiresAt }
 *   users/{uid}/wallet/byok_pass/tx/{id}  { kind: "grant"|"revoke", productId, plan, planBefore, ... }
 * (The doc keeps its old name so older apps and the security rules keep working.)
 */

export const PLAN_RANK = Object.freeze({ none: 0, at_cost: 1, own_ai: 2 });

export const PLAN_PRODUCT = "belvoid_ai_unlock";
export const LEGACY_PASS_PRODUCT = "belvoid_byok_pass";

export const PLANS = Object.freeze({
  at_cost: Object.freeze({
    id: "ai_unlock_150",
    plan: "at_cost",
    name: "Belvoid AI at cost",
    label: "Belvoid AI at cost: one-time ₹150 unlock, AI billed at the provider's real price with zero markup",
    amountPaise: 15000,
    amountInr: 150,
    displayInr: 150,
    product: PLAN_PRODUCT
  }),
  own_ai: Object.freeze({
    id: "own_ai_200",
    plan: "own_ai",
    name: "Your own AI",
    label: "Your own AI: one-time ₹200 unlock, use your own OpenRouter, Claude or Gemini account in Belvoid Studio",
    amountPaise: 20000,
    amountInr: 200,
    displayInr: 200,
    product: PLAN_PRODUCT
  }),
  upgrade: Object.freeze({
    id: "own_ai_upgrade_50",
    plan: "own_ai",
    requires: "at_cost",
    name: "Upgrade to Your own AI",
    label: "Upgrade from Belvoid AI at cost to Your own AI: ₹50 (the difference)",
    amountPaise: 5000,
    amountInr: 50,
    displayInr: 50,
    product: PLAN_PRODUCT
  })
});

/** The old 3-month pass. Its order notes are still honoured (payments in flight, refunds). */
export const LEGACY_PASS = Object.freeze({ id: "byok_pass_3m", plan: "own_ai", amountPaise: 20000, amountInr: 200, product: LEGACY_PASS_PRODUCT, legacy: true, name: "Your own AI pass (old)" });

/** Kept for code and tests written for 2.8.0-2.10.0. */
export const BYOK_PASS = PLANS.own_ai;

const PRODUCT_BY_ID = new Map([
  [PLANS.at_cost.id, PLANS.at_cost],
  ["ai_unlock", PLANS.at_cost],
  ["at_cost", PLANS.at_cost],
  [PLANS.own_ai.id, PLANS.own_ai],
  ["own_ai", PLANS.own_ai],
  // Old desktop builds open ?buy=byok_pass_3m: same price, now a lifetime Your own AI unlock.
  [LEGACY_PASS.id, PLANS.own_ai],
  [PLANS.upgrade.id, PLANS.upgrade],
  ["upgrade", PLANS.upgrade]
]);

/** Product for a buy id (`ai_unlock_150`, `own_ai_200`, `own_ai_upgrade_50`, old `byok_pass_3m`). */
export function planProductFor(id) {
  return PRODUCT_BY_ID.get(String(id || "").trim().toLowerCase()) || null;
}
export function isByokPassId(id) {
  return Boolean(planProductFor(id));
}
export const isPlanProductId = isByokPassId;

/** Is this Razorpay order (by its notes) a plan order? Returns the spec it was sold as, or null. */
export function planSpecForOrder(notes = {}) {
  if (notes.product === LEGACY_PASS_PRODUCT) return LEGACY_PASS;
  if (notes.product !== PLAN_PRODUCT) return null;
  const spec = planProductFor(notes.packId);
  return spec && spec.id === String(notes.packId) ? spec : null;
}
export function isPlanProduct(product) {
  return product === PLAN_PRODUCT || product === LEGACY_PASS_PRODUCT;
}

function cleanId(raw, fallback = "x") {
  const s = String(raw || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
  return s || fallback;
}

function planRef(db, uid) {
  return db.doc(`users/${uid}/wallet/byok_pass`);
}
function txRef(db, uid, id) {
  return db.doc(`users/${uid}/wallet/byok_pass/tx/${id}`);
}

/** Plan stored in a doc, counting an unrefunded old 3-month pass as own_ai for life. */
export function planFromDoc(data, now = Date.now()) {
  if (data && PLAN_RANK[data.plan] !== undefined && data.plan !== "none") return data.plan;
  if (data && data.plan === "none") return "none";
  const expMs = Number(data?.expiresAtMs) || 0;
  if ((Number(data?.purchases) || 0) > 0 && expMs > now) return "own_ai";
  return "none";
}

/** Public view of a plan doc. `active` = own_ai (kept for apps that read the old pass shape). */
export function describePass(data, now = Date.now()) {
  const plan = planFromDoc(data, now);
  return {
    plan,
    active: plan === "own_ai",
    ownAi: plan === "own_ai",
    atCost: PLAN_RANK[plan] >= PLAN_RANK.at_cost,
    unlocked: plan !== "none",
    lifetime: true,
    since: data?.unlockedAt || data?.createdAt || null,
    expiresAt: null,
    daysLeft: null,
    legacyPass: Boolean(!data?.plan && plan === "own_ai"),
    purchases: Number(data?.purchases) || 0
  };
}

/** Status for a user; quietly turns an active old pass into a lifetime own_ai plan. */
export async function getPassStatus(db, uid, now = Date.now()) {
  if (!db || !uid) return describePass(null, now);
  const snap = await planRef(db, uid).get();
  const data = snap && snap.exists ? snap.data() : null;
  const view = describePass(data, now);
  if (view.legacyPass) {
    try {
      await planRef(db, uid).set({ plan: "own_ai", unlockedAt: data.createdAt || new Date(now).toISOString(), upgradedFromPass: true, updatedAt: new Date(now).toISOString() }, { merge: true });
    } catch {
      // read-only fallback: the view above already counts it
    }
  }
  return view;
}
export const getPlanStatus = getPassStatus;

/**
 * Grant the plan a captured payment bought (idempotent per payment id). Plans only go up:
 * buying at_cost while on own_ai keeps own_ai.
 */
export async function grantByokPass(db, uid, { paymentId, orderId = "", productId = PLANS.own_ai.id } = {}, now = Date.now()) {
  const pid = cleanId(paymentId, "");
  if (!db || !uid || !pid) {
    const err = new Error("A buyer account and payment id are needed to unlock.");
    err.statusCode = 400;
    throw err;
  }
  const spec = productId === LEGACY_PASS.id ? LEGACY_PASS : planProductFor(productId) || PLANS.own_ai;
  const grantId = `grant_${pid}`;
  return db.runTransaction(async (tx) => {
    const [snap, grantSnap] = await Promise.all([tx.get(planRef(db, uid)), tx.get(txRef(db, uid, grantId))]);
    const cur = snap && snap.exists ? snap.data() || {} : {};
    if (grantSnap && grantSnap.exists) return { ...describePass(cur, now), alreadyGranted: true };
    const before = planFromDoc(cur, now);
    const plan = PLAN_RANK[spec.plan] > PLAN_RANK[before] ? spec.plan : before;
    const at = new Date(now).toISOString();
    const next = {
      plan,
      unlockedAt: cur.unlockedAt || at,
      purchases: (Number(cur.purchases) || 0) + 1,
      lastPaymentId: pid,
      updatedAt: at,
      ...(snap && snap.exists ? {} : { createdAt: at })
    };
    tx.set(planRef(db, uid), next, { merge: true });
    tx.set(txRef(db, uid, grantId), { kind: "grant", productId: spec.id, plan, planBefore: before, paymentId: pid, orderId: String(orderId || "").slice(0, 80), amountInr: spec.amountInr, at });
    return { ...describePass({ ...cur, ...next }, now), alreadyGranted: false };
  });
}
export const grantPlan = grantByokPass;

/** Undo one refunded payment's grant (once per refund id): the plan goes back to planBefore. */
export async function revokeByokPass(db, uid, { paymentId, refundId } = {}, now = Date.now()) {
  const pid = cleanId(paymentId, "");
  const rid = cleanId(refundId, "");
  if (!db || !uid || !pid || !rid) return { revoked: false, reason: "missing_ids" };
  return db.runTransaction(async (tx) => {
    const [snap, grantSnap, revokeSnap, doneSnap] = await Promise.all([
      tx.get(planRef(db, uid)),
      tx.get(txRef(db, uid, `grant_${pid}`)),
      tx.get(txRef(db, uid, `revoke_${rid}`)),
      tx.get(txRef(db, uid, `revoked_${pid}`))
    ]);
    const cur = snap && snap.exists ? snap.data() || {} : {};
    if (revokeSnap?.exists || doneSnap?.exists) return { revoked: false, alreadyRevoked: true, ...describePass(cur, now) };
    if (!grantSnap?.exists) return { revoked: false, reason: "never_granted", ...describePass(cur, now) };
    const grant = grantSnap.data() || {};
    const back = PLAN_RANK[grant.planBefore] !== undefined ? grant.planBefore : "none";
    const at = new Date(now).toISOString();
    // expiresAtMs = now also ends an old 3-month pass bought with this payment.
    const next = { plan: back, updatedAt: at, expiresAtMs: Math.min(Number(cur.expiresAtMs) || now, now), expiresAt: at };
    tx.set(planRef(db, uid), next, { merge: true });
    tx.set(txRef(db, uid, `revoke_${rid}`), { kind: "revoke", paymentId: pid, refundId: rid, planBefore: grant.plan, planAfter: back, at });
    tx.set(txRef(db, uid, `revoked_${pid}`), { kind: "revoke-marker", refundId: rid, at });
    return { revoked: true, ...describePass({ ...cur, ...next }, now) };
  });
}
export const revokePlan = revokeByokPass;

/** Public price list for the site and apps. */
export function plansPayload() {
  const pick = (p) => ({ id: p.id, plan: p.plan, name: p.name, amountInr: p.amountInr, label: p.label, ...(p.requires ? { requires: p.requires } : {}), lifetime: true });
  return { atCost: pick(PLANS.at_cost), ownAi: pick(PLANS.own_ai), upgrade: pick(PLANS.upgrade), refundDays: 7 };
}
