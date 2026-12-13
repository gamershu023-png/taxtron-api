/**
 * Belvoid AI plans (2.16.0: 3-month passes + one lifetime plan, INR or USD).
 *
 *   - "at_cost" 3 months  ₹150 / US$1.99   Belvoid AI at cost. AI runs on Belvoid's provider accounts
 *                                         and is paid from a prepaid AI balance (api/_lib/ai-balance.js)
 *                                         at the provider's exact published price (edit/ai-prices.js),
 *                                         zero markup.
 *   - "own_ai"  3 months  ₹200 / US$2.49   Your own AI. Everything in at_cost, plus Belvoid Studio for PC
 *                                         runs AI on the user's own OpenRouter / Claude / Gemini account.
 *   - Lifetime            ₹1,500 / US$17.99 Your own AI + AI at cost, for life, one payment.
 *   - Upgrade at_cost -> own_ai: ₹50 / US$0.59. Keeps the same end date (or makes a lifetime at_cost
 *     unlock a lifetime own_ai one).
 * 3-month passes never renew by themselves. Buying again adds 3 months on top of the time left
 * (at most about a year ahead). Full refund on request within 7 days; a processed refund undoes
 * exactly what that payment added.
 *
 * Kept for life (grandfathered): the one-time ₹150 / ₹200 unlocks sold 2026-12-12..13 (2.11.0-2.15.0)
 * and the old 3-month "Your own AI pass" (2.8.0-2.10.0) that was still running on 2026-12-12.
 *
 * Firestore (server-only writes; the owner can read, see firestore.rules users/{uid}/wallet/**):
 *   users/{uid}/wallet/byok_pass  {
 *     lifetimePlan  "none"|"at_cost"|"own_ai"   (written by 2.16.0+; older docs: see stateFromDoc)
 *     timedPlan     "none"|"at_cost"|"own_ai"   3-month pass
 *     timedUntilMs  number                      3-month pass end
 *     plan          effective plan when last written (for older apps)
 *     unlockedAt, purchases, lastPaymentId, updatedAt, (legacy) expiresAtMs, expiresAt }
 *   users/{uid}/wallet/byok_pass/tx/{id}  { kind: "grant"|"revoke", productId, before{...}, addedMs, ... }
 */

export const PLAN_RANK = Object.freeze({ none: 0, at_cost: 1, own_ai: 2 });
export const TERM_DAYS = 90;
export const TERM_MS = TERM_DAYS * 24 * 3600 * 1000;
/** Stacked 3-month passes may reach at most this far ahead. */
export const MAX_AHEAD_MS = 370 * 24 * 3600 * 1000;
export const REFUND_DAYS = 7;
/** Rupees per US dollar used for AI prices and USD balance top-ups (matches edit/ai-prices.js). */
export const INR_PER_USD = 93;

export const PLAN_PRODUCT = "belvoid_ai_unlock";
export const LEGACY_PASS_PRODUCT = "belvoid_byok_pass";

const spec = (o) => Object.freeze({ product: PLAN_PRODUCT, displayInr: o.amountInr, amountPaise: o.amountInr * 100, ...o });

export const PLANS = Object.freeze({
  at_cost: spec({
    id: "ai_3m_150",
    plan: "at_cost",
    termDays: TERM_DAYS,
    name: "Belvoid AI at cost",
    label: "Belvoid AI at cost for 3 months: AI billed at the provider's real price with zero markup. Does not renew by itself.",
    amountInr: 150,
    usdCents: 199
  }),
  own_ai: spec({
    id: "own_ai_3m_200",
    plan: "own_ai",
    termDays: TERM_DAYS,
    name: "Your own AI",
    label: "Your own AI for 3 months: use your own OpenRouter, Claude or Gemini account in Belvoid Studio, plus AI at cost. Does not renew by itself.",
    amountInr: 200,
    usdCents: 249
  }),
  lifetime: spec({
    id: "lifetime_1500",
    plan: "own_ai",
    lifetime: true,
    name: "Belvoid Lifetime",
    label: "Belvoid Lifetime: Your own AI and AI at cost, for life, one payment",
    amountInr: 1500,
    usdCents: 1799
  }),
  upgrade: spec({
    id: "own_ai_upgrade_50",
    plan: "own_ai",
    requires: "at_cost",
    upgrade: true,
    name: "Upgrade to Your own AI",
    label: "Upgrade from Belvoid AI at cost to Your own AI: ₹50 (the difference), same end date",
    amountInr: 50,
    usdCents: 59
  })
});

/** One-time lifetime unlocks sold in 2.11.0-2.15.0. Orders created then still grant lifetime when paid. */
export const LEGACY_UNLOCKS = Object.freeze({
  at_cost: spec({ id: "ai_unlock_150", plan: "at_cost", lifetime: true, legacy: true, name: "Belvoid AI at cost (lifetime, old)", label: "Belvoid AI at cost, one-time (old)", amountInr: 150, usdCents: 199 }),
  own_ai: spec({ id: "own_ai_200", plan: "own_ai", lifetime: true, legacy: true, name: "Your own AI (lifetime, old)", label: "Your own AI, one-time (old)", amountInr: 200, usdCents: 249 })
});

/** The old 3-month pass. Its order notes are still honoured (payments in flight, refunds). */
export const LEGACY_PASS = Object.freeze({ id: "byok_pass_3m", plan: "own_ai", lifetime: true, amountPaise: 20000, amountInr: 200, product: LEGACY_PASS_PRODUCT, legacy: true, name: "Your own AI pass (old)" });

/** Kept for code and tests written for 2.8.0-2.10.0. */
export const BYOK_PASS = PLANS.own_ai;

// Buy ids (what a button or ?buy= link asks for). Old ids sell today's matching 3-month plan.
const PRODUCT_BY_ID = new Map([
  [PLANS.at_cost.id, PLANS.at_cost],
  ["at_cost", PLANS.at_cost],
  ["ai_unlock", PLANS.at_cost],
  [LEGACY_UNLOCKS.at_cost.id, PLANS.at_cost],
  [PLANS.own_ai.id, PLANS.own_ai],
  ["own_ai", PLANS.own_ai],
  [LEGACY_UNLOCKS.own_ai.id, PLANS.own_ai],
  [LEGACY_PASS.id, PLANS.own_ai],
  [PLANS.lifetime.id, PLANS.lifetime],
  ["lifetime", PLANS.lifetime],
  [PLANS.upgrade.id, PLANS.upgrade],
  ["upgrade", PLANS.upgrade]
]);

// Order ids (what a Razorpay order's notes.packId says it was sold as): exact matches only.
const ORDER_SPECS = new Map([PLANS.at_cost, PLANS.own_ai, PLANS.lifetime, PLANS.upgrade, LEGACY_UNLOCKS.at_cost, LEGACY_UNLOCKS.own_ai].map((s) => [s.id, s]));

/** Product for a buy id (`ai_3m_150`, `own_ai_3m_200`, `lifetime_1500`, `own_ai_upgrade_50`, old ids). */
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
  return ORDER_SPECS.get(String(notes.packId || "")) || null;
}
export function isPlanProduct(product) {
  return product === PLAN_PRODUCT || product === LEGACY_PASS_PRODUCT;
}

/** Amount in the currency's smallest unit (paise or cents). */
export function priceIn(specOrTopup, currency = "INR") {
  if (String(currency).toUpperCase() === "USD") return Number(specOrTopup.usdCents) || 0;
  return Number(specOrTopup.amountPaise) || 0;
}

function cleanId(raw, fallback = "x") {
  const s = String(raw || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
  return s || fallback;
}
const okPlan = (p) => (PLAN_RANK[p] !== undefined ? p : "none");
const maxPlan = (a, b) => (PLAN_RANK[okPlan(a)] >= PLAN_RANK[okPlan(b)] ? okPlan(a) : okPlan(b));

function planRef(db, uid) {
  return db.doc(`users/${uid}/wallet/byok_pass`);
}
function txRef(db, uid, id) {
  return db.doc(`users/${uid}/wallet/byok_pass/tx/${id}`);
}

/**
 * Raw state of a plan doc: { lifetimePlan, timedPlan, timedUntilMs, legacyPass }.
 * Docs written before 2.16.0 have no lifetimePlan: their `plan` was a lifetime unlock, and an
 * unrefunded old 3-month pass still running counts as own_ai for life.
 */
export function stateFromDoc(data, now = Date.now()) {
  const d = data || {};
  if (Object.prototype.hasOwnProperty.call(d, "lifetimePlan")) {
    const until = Number(d.timedUntilMs) || 0;
    const timedPlan = okPlan(d.timedPlan);
    return { lifetimePlan: okPlan(d.lifetimePlan), timedPlan: timedPlan !== "none" && until > now ? timedPlan : "none", timedUntilMs: until, rawTimedPlan: timedPlan, legacyPass: false };
  }
  if (d.plan && PLAN_RANK[d.plan] !== undefined) return { lifetimePlan: d.plan, timedPlan: "none", timedUntilMs: 0, rawTimedPlan: "none", legacyPass: false };
  const expMs = Number(d.expiresAtMs) || 0;
  const legacy = (Number(d.purchases) || 0) > 0 && expMs > now;
  return { lifetimePlan: legacy ? "own_ai" : "none", timedPlan: "none", timedUntilMs: 0, rawTimedPlan: "none", legacyPass: legacy };
}

/** Effective plan of a doc. */
export function planFromDoc(data, now = Date.now()) {
  const s = stateFromDoc(data, now);
  return maxPlan(s.lifetimePlan, s.timedPlan);
}

/** Public view of a plan doc. `active` = own_ai (kept for apps that read the old pass shape). */
export function describePass(data, now = Date.now()) {
  const s = stateFromDoc(data, now);
  const plan = maxPlan(s.lifetimePlan, s.timedPlan);
  const lifetime = plan !== "none" && PLAN_RANK[s.lifetimePlan] >= PLAN_RANK[plan];
  const timed = plan !== "none" && !lifetime;
  const expiresAtMs = timed ? s.timedUntilMs : null;
  return {
    plan,
    active: plan === "own_ai",
    ownAi: plan === "own_ai",
    atCost: PLAN_RANK[plan] >= PLAN_RANK.at_cost,
    unlocked: plan !== "none",
    lifetime,
    lifetimePlan: s.lifetimePlan,
    timedPlan: s.timedPlan,
    since: data?.unlockedAt || data?.createdAt || null,
    expiresAt: expiresAtMs ? new Date(expiresAtMs).toISOString() : null,
    expiresAtMs,
    daysLeft: expiresAtMs ? Math.max(0, Math.ceil((expiresAtMs - now) / 86_400_000)) : null,
    // The 3-month pass ended (and nothing else covers it): apps offer a renewal.
    expired: plan === "none" && s.rawTimedPlan !== "none" && s.timedUntilMs > 0 && s.timedUntilMs <= now,
    legacyPass: s.legacyPass,
    purchases: Number(data?.purchases) || 0
  };
}

/** Status for a user; quietly turns an active old 3-month pass into a lifetime own_ai plan. */
export async function getPassStatus(db, uid, now = Date.now()) {
  if (!db || !uid) return describePass(null, now);
  const snap = await planRef(db, uid).get();
  const data = snap && snap.exists ? snap.data() : null;
  const view = describePass(data, now);
  if (view.legacyPass) {
    try {
      await planRef(db, uid).set({ plan: "own_ai", lifetimePlan: "own_ai", timedPlan: "none", timedUntilMs: 0, unlockedAt: data.createdAt || new Date(now).toISOString(), upgradedFromPass: true, updatedAt: new Date(now).toISOString() }, { merge: true });
    } catch {
      // read-only fallback: the view above already counts it
    }
  }
  return view;
}
export const getPlanStatus = getPassStatus;

/**
 * Why `spec` can't be bought by someone in `status` (describePass shape), or null when it can.
 * Returns { code, error, swapTo? }: swapTo = a cheaper spec that does what they want (the upgrade).
 */
export function purchaseCheck(spec, status, now = Date.now()) {
  const st = status || describePass(null, now);
  const cur = st.plan || "none";
  if (st.lifetime && cur === "own_ai") return { code: "ALREADY_UNLOCKED", error: "You have Belvoid Lifetime (or a lifetime unlock) already. Nothing to pay." };
  if (spec.upgrade) {
    if (cur === "at_cost") return null;
    return cur === "own_ai"
      ? { code: "ALREADY_UNLOCKED", error: "You already have Your own AI." }
      : { code: "UPGRADE_NOT_AVAILABLE", error: "The upgrade is for people who have Belvoid AI at cost now. Pick Your own AI instead." };
  }
  if (spec.lifetime) return null; // timed or lifetime at_cost holders may move to Lifetime
  // 3-month passes
  if (st.lifetime && PLAN_RANK[st.lifetimePlan] >= PLAN_RANK[spec.plan]) return { code: "ALREADY_UNLOCKED", error: "This is already unlocked on your account for life. Nothing to pay." };
  if (spec.plan === "own_ai" && cur === "at_cost") return { swapTo: PLANS.upgrade };
  if (spec.plan === "at_cost" && st.timedPlan === "own_ai") return { code: "RENEW_SAME_PLAN", error: "You have Your own AI right now. Renew Your own AI to add 3 more months." };
  if (st.expiresAtMs && st.expiresAtMs + TERM_MS - now > MAX_AHEAD_MS) return { code: "TOO_FAR_AHEAD", error: "Your plan already runs for about a year. Renew closer to the end date." };
  return null;
}

/**
 * Grant what a captured payment bought (idempotent per payment id). Never lowers anything.
 */
export async function grantByokPass(db, uid, { paymentId, orderId = "", productId = PLANS.own_ai.id, currency = "INR", amount = null } = {}, now = Date.now()) {
  const pid = cleanId(paymentId, "");
  if (!db || !uid || !pid) {
    const err = new Error("A buyer account and payment id are needed to unlock.");
    err.statusCode = 400;
    throw err;
  }
  const sp = productId === LEGACY_PASS.id ? LEGACY_PASS : ORDER_SPECS.get(productId) || planProductFor(productId) || PLANS.own_ai;
  const grantId = `grant_${pid}`;
  return db.runTransaction(async (tx) => {
    const [snap, grantSnap] = await Promise.all([tx.get(planRef(db, uid)), tx.get(txRef(db, uid, grantId))]);
    const cur = snap && snap.exists ? snap.data() || {} : {};
    if (grantSnap && grantSnap.exists) return { ...describePass(cur, now), alreadyGranted: true };
    const s = stateFromDoc(cur, now);
    const before = { lifetimePlan: s.lifetimePlan, timedPlan: s.timedPlan, timedUntilMs: s.timedPlan !== "none" ? s.timedUntilMs : 0 };
    let { lifetimePlan, timedPlan, timedUntilMs } = before;
    let addedMs = 0;
    if (sp.lifetime) {
      lifetimePlan = maxPlan(lifetimePlan, sp.plan);
    } else if (sp.upgrade) {
      if (lifetimePlan === "at_cost") lifetimePlan = "own_ai";
      if (timedPlan === "at_cost") timedPlan = "own_ai";
      if (lifetimePlan !== "own_ai" && timedPlan !== "own_ai") {
        // Paid but nothing to upgrade (the pass ran out in between): give them a fresh 3-month own_ai.
        timedPlan = "own_ai";
        timedUntilMs = now + TERM_MS;
        addedMs = TERM_MS;
      }
    } else {
      const start = timedPlan !== "none" && timedUntilMs > now ? timedUntilMs : now;
      timedPlan = maxPlan(timedPlan, sp.plan);
      addedMs = (sp.termDays || TERM_DAYS) * 86_400_000;
      timedUntilMs = start + addedMs;
    }
    const plan = maxPlan(lifetimePlan, timedPlan);
    const at = new Date(now).toISOString();
    const next = {
      plan,
      lifetimePlan,
      timedPlan,
      timedUntilMs,
      unlockedAt: cur.unlockedAt || at,
      purchases: (Number(cur.purchases) || 0) + 1,
      lastPaymentId: pid,
      updatedAt: at,
      ...(snap && snap.exists ? {} : { createdAt: at })
    };
    tx.set(planRef(db, uid), next, { merge: true });
    tx.set(txRef(db, uid, grantId), {
      kind: "grant",
      productId: sp.id,
      plan,
      planBefore: maxPlan(before.lifetimePlan, before.timedPlan),
      before,
      after: { lifetimePlan, timedPlan, timedUntilMs },
      addedMs,
      paymentId: pid,
      orderId: String(orderId || "").slice(0, 80),
      currency: String(currency || "INR").toUpperCase() === "USD" ? "USD" : "INR",
      amount: amount ?? priceIn(sp, currency),
      amountInr: sp.amountInr,
      at
    });
    return { ...describePass({ ...cur, ...next }, now), alreadyGranted: false };
  });
}
export const grantPlan = grantByokPass;

/** Undo one refunded payment's grant (once per refund id). */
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
    const s = stateFromDoc(cur, now);
    let { lifetimePlan, timedPlan, timedUntilMs } = s;
    const sp = ORDER_SPECS.get(grant.productId) || (grant.productId === LEGACY_PASS.id ? LEGACY_PASS : null);
    const b = grant.before || null;
    if (!b) {
      // Granted before 2.16.0: always a lifetime unlock; go back to what it was before.
      lifetimePlan = okPlan(grant.planBefore);
    } else if (sp?.lifetime) {
      lifetimePlan = okPlan(b.lifetimePlan);
    } else if (sp?.upgrade) {
      if (grant.after?.lifetimePlan === "own_ai" && b.lifetimePlan === "at_cost") lifetimePlan = "at_cost";
      if (grant.after?.timedPlan === "own_ai" && b.timedPlan !== "own_ai") timedPlan = okPlan(b.timedPlan);
      if (Number(grant.addedMs) > 0) timedUntilMs = Math.max(now, timedUntilMs - Number(grant.addedMs));
    } else {
      // A 3-month pass: take its 3 months back off the end date; if it raised the plan, lower it again.
      timedUntilMs = Math.max(now, (Number(timedUntilMs) || now) - (Number(grant.addedMs) || TERM_MS));
      if (b.timedPlan !== "none" && PLAN_RANK[b.timedPlan] < PLAN_RANK[timedPlan] && cur.lastPaymentId === pid) timedPlan = b.timedPlan;
      if (timedUntilMs <= now) timedPlan = "none";
    }
    const plan = maxPlan(lifetimePlan, timedUntilMs > now ? timedPlan : "none");
    const at = new Date(now).toISOString();
    // expiresAtMs = now also ends an old 3-month pass bought with this payment.
    const next = { plan, lifetimePlan, timedPlan, timedUntilMs, updatedAt: at, expiresAtMs: Math.min(Number(cur.expiresAtMs) || now, now), expiresAt: at };
    tx.set(planRef(db, uid), next, { merge: true });
    tx.set(txRef(db, uid, `revoke_${rid}`), { kind: "revoke", paymentId: pid, refundId: rid, planBefore: grant.plan, planAfter: plan, at });
    tx.set(txRef(db, uid, `revoked_${pid}`), { kind: "revoke-marker", refundId: rid, at });
    return { revoked: true, ...describePass({ ...cur, ...next }, now) };
  });
}
export const revokePlan = revokeByokPass;

/** Public price list for the site and apps. */
export function plansPayload() {
  const pick = (p) => ({
    id: p.id,
    plan: p.plan,
    name: p.name,
    amountInr: p.amountInr,
    amountUsd: p.usdCents / 100,
    label: p.label,
    ...(p.requires ? { requires: p.requires } : {}),
    lifetime: Boolean(p.lifetime),
    termDays: p.lifetime ? null : p.upgrade ? null : p.termDays,
    autoRenew: false
  });
  return { atCost: pick(PLANS.at_cost), ownAi: pick(PLANS.own_ai), lifetime: pick(PLANS.lifetime), upgrade: pick(PLANS.upgrade), refundDays: REFUND_DAYS, termDays: TERM_DAYS, inrPerUsd: INR_PER_USD };
}
