import crypto from "node:crypto";
import { setCors } from "./_lib/cors.js";
import { getAdminDb, resolveVerifiedUid } from "./_lib/firebase-admin.js";
import { enforceRateLimit } from "./_lib/security.js";
import {
  CREDIT_PACKS,
  TIER_CREDIT_COSTS,
  SIGNUP_FREE_CREDITS,
  resolveCreditPack,
  creditWalletTopUp,
  reverseWalletTopUp
} from "./_lib/wallet.js";
import {
  PLANS,
  planProductFor,
  planSpecForOrder,
  isPlanProduct,
  grantPlan,
  revokePlan,
  getPlanStatus,
  plansPayload,
  purchaseCheck,
  priceIn,
  AUTOPAY_PRODUCT,
  AUTOPAY_CYCLES,
  autopaySpecForNotes,
  setAutopay,
  describeAutopay
} from "./_lib/byok-pass.js";
import { handleDpdp } from "./_lib/dpdp-shop.js";
import { handleLabels } from "./_lib/labels-shop.js";
import { handleWebkit } from "./_lib/webkit-shop.js";
import { handleCount } from "./_lib/site-counts.js";
import { handleGameSave } from "./_lib/game-save.js";
import { handleGameRoom } from "./_lib/game-rooms.js";
import { TOPUPS, USD_TOPUPS, topupFor, AI_BALANCE_PRODUCT, topUpAiBalance, reverseAiTopUp } from "./_lib/ai-balance.js";

/**
 * Belvoid / Taxtron — Razorpay payments and credit wallet (`/api/export-payment`)
 *
 * Routed via vercel.json rewrites:
 *   POST /api/create-export-order   -> ?action=create-order   (signed-in user buys a plan or AI balance; credit packs retired in 2.12.0)
 *   POST /api/verify-export-payment -> ?action=verify-payment (checkout handler result)
 *   POST /api/razorpay-webhook      -> ?action=webhook        (Razorpay server-to-server events)
 *   GET  /api/credit-packs          -> ?action=packs          (public price list)
 *   POST /api/autopay               -> ?action=autopay        (signed-in user: {op:"status"|"cancel"})
 *   POST /api/dpdp                  -> ?action=dpdp           (DPDP Pack shop, no account: api/_lib/dpdp-shop.js)
 *   POST /api/website-kit           -> ?action=webkit         (Website Kit shop, no sign-in: api/_lib/webkit-shop.js)
 *   POST /api/labels                -> ?action=labels         (Belvoid Labels shop, no sign-in: api/_lib/labels-shop.js)
 *   GET, POST /api/count            -> ?action=count          (belvoid.com daily visit totals: api/_lib/site-counts.js)
 *   POST /api/game-save             -> ?action=game           (Raipur game, optional online save: api/_lib/game-save.js)
 *   POST /api/game-room             -> ?action=room           (Raipur game, rooms for friends: api/_lib/game-rooms.js)
 *
 * Trust rules:
 *   - Prices, credits and the buyer's uid are fixed server-side when the order is created
 *     (uid comes from a verified Firebase ID token and is stored in the order notes).
 *   - Verify and webhook never trust the client: they check the HMAC signature, then read the
 *     order and payment back from Razorpay and credit exactly what that order says.
 *   - Crediting is idempotent per payment id (`topup_<paymentId>`), so verify + webhook + retries
 *     credit once. Refund webhooks take the credits back once per refund id.
 *   - AI plans (2.16.0, api/_lib/byok-pass.js): ai_3m_150 (3 months AI at cost), own_ai_3m_200
 *     (3 months your own AI), lifetime_1500 (both, for life), own_ai_upgrade_50. 3-month passes never
 *     renew by themselves. Old ids (ai_unlock_150, own_ai_200, byok_pass_3m) buy the 3-month plan;
 *     old orders created with them still grant what they were sold as. Idempotent per payment id,
 *     a refund undoes that grant.
 *   - 1-year auto-pay (2.17.0): ai_autopay_129 / own_ai_autopay_150 create a Razorpay Subscription
 *     (plan of 3 months x 4 charges, created on first use and cached in billing_config/razorpay_plans).
 *     Checkout returns razorpay_subscription_id; verify checks HMAC(payment_id|subscription_id).
 *     Webhook: subscription.charged grants 92 days per charge (idempotent per payment id, so verify +
 *     webhook + payment.captured never double-grant); authenticated/activated/pending/halted/
 *     cancelled/completed/paused/resumed update users/{uid}/wallet/byok_pass.autopay. halted (Razorpay
 *     gave up retrying) cancels the subscription. A refund of an auto-pay charge cancels auto-pay too.
 *     Switching AI at cost auto-pay -> Your own AI auto-pay cancels the old one after the first charge.
 *   - AI balance top-ups (ai_balance_100/250/500/1000 in ₹, ai_balance_usd_2/5/10/20 in US$),
 *     api/_lib/ai-balance.js: only for users with a plan; spent at real provider prices, a refund
 *     takes back what is left.
 *   - Currency: INR in India, USD elsewhere (Vercel's x-vercel-ip-country header; the buyer can ask
 *     for either with body.currency). USD is only charged when RAZORPAY_USD_ENABLED=1 (Razorpay
 *     international payments switched on); otherwise the order is in INR and the reply says
 *     usdFallback: true. Visitors in India always pay in INR. Verify/webhook check the amount in
 *     the order's own currency.
 *
 * Env (Vercel): RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET,
 *               FIREBASE_SERVICE_ACCOUNT (already used by the AI endpoints),
 *               RAZORPAY_USD_ENABLED=1 once international payments are live on the Razorpay account.
 */

const WALLET_PRODUCT = "taxtron_credit_wallet";
const LEGACY_PRODUCT = "taxtron_video_studio_pro";

const EXPORT_TIERS = {
  single_reel: {
    amountPaise: 5000,
    displayInr: 50,
    amountInr: 50,
    credits: 1,
    label: "Single Pro Export — Cloud 1080p 60fps MP4 (1 Credit)"
  },
  creator_pack: {
    amountPaise: 19900,
    displayInr: 199,
    amountInr: 199,
    credits: 5,
    label: "Creator Pack — 5 Cloud 1080p 60fps Exports (5 Credits)"
  }
};

function httpError(status, message, extra = {}) {
  const err = new Error(message);
  err.statusCode = status;
  Object.assign(err, extra);
  return err;
}

function timingSafeHexEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(a, "hex"), Buffer.from(b, "hex"));
  } catch {
    return false;
  }
}

function hmacHex(secret, data) {
  return crypto.createHmac("sha256", secret).update(data).digest("hex");
}

function razorpayKeys() {
  const keyId = String(process.env.RAZORPAY_KEY_ID || "").trim();
  const keySecret = String(process.env.RAZORPAY_KEY_SECRET || "").trim();
  if (!keyId || !keySecret) {
    throw httpError(503, "Payments are not set up yet (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET missing on Vercel).");
  }
  return { keyId, keySecret, testMode: keyId.startsWith("rzp_test_") };
}

/** Call the Razorpay REST API with Basic auth and a 15 s timeout. */
async function razorpayApi(req, method, path, body) {
  const { keyId, keySecret } = razorpayKeys();
  const fetchImpl = req._fetchImpl || globalThis.fetch;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);
  let res;
  try {
    res = await fetchImpl(`https://api.razorpay.com/v1${path}`, {
      method,
      headers: {
        Authorization: "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64"),
        "Content-Type": "application/json"
      },
      signal: controller.signal,
      ...(body ? { body: JSON.stringify(body) } : {})
    });
  } catch (err) {
    if (err?.name === "AbortError") throw httpError(504, "Razorpay did not answer in time. Please retry.");
    throw httpError(502, "Could not reach Razorpay: " + (err?.message || err));
  } finally {
    clearTimeout(timeoutId);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw httpError(res.status >= 500 ? 502 : res.status, data?.error?.description || `Razorpay error (HTTP ${res.status}).`);
  }
  return data;
}

function cleanUid(raw) {
  const s = String(raw || "").trim();
  if (!s || s.toLowerCase() === "guest" || s.startsWith("tx_guest_")) return "";
  return s.replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128);
}

/** Verified Firebase uid from `Authorization: Bearer <idToken>`; "" when absent. Throws 401 on a bad token. */
async function verifiedUid(req) {
  const info = await resolveVerifiedUid(req);
  return info && info.verified ? info.uid : "";
}

/* ------------------------------------------------------------------ currency */

export function usdEnabled() {
  return /^(1|true|yes|on)$/i.test(String(process.env.RAZORPAY_USD_ENABLED || "").trim());
}
export function visitorCountry(req) {
  const h = req?.headers || {};
  const c = String(h["x-vercel-ip-country"] || h["cf-ipcountry"] || "").trim().toUpperCase();
  return /^[A-Z]{2}$/.test(c) ? c : "";
}
/** Currency to show: INR for India (and when the country is unknown), USD elsewhere. */
export function regionCurrency(req) {
  const c = visitorCountry(req);
  return c && c !== "IN" ? "USD" : "INR";
}
/** Currency to charge for `item`: { currency, usdFallback }. India always pays INR. */
export function chargeCurrency(req, body, item) {
  const asked = String(body?.currency || "").trim().toUpperCase();
  const want = visitorCountry(req) === "IN" ? "INR" : asked === "USD" || asked === "INR" ? asked : regionCurrency(req);
  if (want === "USD" && item?.usdCents && usdEnabled()) return { currency: "USD", usdFallback: false };
  return { currency: "INR", usdFallback: want === "USD" };
}
const orderCurrency = (order) => (String(order?.currency || "INR").toUpperCase() === "USD" ? "USD" : String(order?.currency || "INR").toUpperCase());

function packsPayload(req) {
  return {
    currency: "INR",
    country: visitorCountry(req) || null,
    displayCurrency: regionCurrency(req),
    usdEnabled: usdEnabled(),
    signupFreeCredits: SIGNUP_FREE_CREDITS,
    runCosts: TIER_CREDIT_COSTS,
    // Credit packs are no longer sold (2.12.0). Older apps read this list: empty means "nothing to buy here".
    packs: [],
    creditPacksRetired: true,
    pricingUrl: "https://belvoid.com/pricing/#plans",
    plans: plansPayload(),
    aiBalanceTopups: TOPUPS.map((t) => ({ id: t.id, amountInr: t.amountInr, label: t.label })),
    aiBalanceTopupsUsd: USD_TOPUPS.map((t) => ({ id: t.id, amountUsd: t.amountUsd, amountInr: t.amountInr, label: t.label })),
    // Older apps read this key: it now describes the 3-month "Your own AI" plan.
    byokPass: { id: PLANS.own_ai.id, name: PLANS.own_ai.name, amountInr: PLANS.own_ai.amountInr, days: PLANS.own_ai.termDays, lifetime: false, label: PLANS.own_ai.label }
  };
}

/* ------------------------------------------------------------------ create-order */

async function handleCreateOrder(req, body, res) {
  const { keyId, testMode } = razorpayKeys();
  const { tier = "", packId = "", pack = "", projectTitle = "Belvoid Studio" } = body;

  const planSpec = planProductFor(packId || pack);
  if (planSpec?.autopay) return handleCreateAutopay(req, res, { keyId, testMode, spec: planSpec, body });
  if (planSpec) return handleCreatePlanOrder(req, res, { keyId, testMode, spec: planSpec, body });
  const topup = topupFor(packId || pack);
  if (topup) return handleCreateTopupOrder(req, res, { keyId, testMode, topup });

  // Credit packs and the old per-export packs are no longer sold (2.12.0). Orders paid before
  // that still verify, credit and refund below. New AI money goes through the plans + AI balance.
  if (resolveCreditPack(packId || pack || tier) || EXPORT_TIERS[tier] || (!packId && !pack && !tier)) {
    return res.status(410).json({
      error: "Credit packs are no longer sold. AI now runs at the real provider price: pick a plan (3 months or lifetime) and top up your AI balance at belvoid.com/pricing. Credits you already have keep working.",
      code: "CREDIT_PACKS_RETIRED",
      pricingUrl: "https://belvoid.com/pricing/#plans",
      plans: plansPayload(),
      aiBalanceTopups: TOPUPS.map((t) => ({ id: t.id, amountInr: t.amountInr }))
    });
  }
  return res.status(400).json({ error: "Unknown product. See belvoid.com/pricing for what can be bought.", code: "UNKNOWN_PRODUCT" });
}

async function handleCreatePlanOrder(req, res, { keyId, testMode, spec, body = {} }) {
  const uid = await verifiedUid(req);
  if (!uid) {
    return res.status(401).json({ error: "Sign in with Google before you unlock, so it is linked to your account.", code: "AUTH_REQUIRED" });
  }
  const db = await getAdminDb(req);
  const cur = db ? await getPlanStatus(db, uid).catch(() => null) : null;
  const curPlan = cur?.plan || "none";
  const check = purchaseCheck(spec, cur);
  if (check?.swapTo) {
    // Never charge the full Your own AI price to someone who only needs the upgrade.
    spec = check.swapTo;
  } else if (check) {
    return res.status(409).json({ error: check.error, code: check.code, plan: curPlan, expiresAt: cur?.expiresAt || null, ...(check.switchTo ? { switchTo: check.switchTo } : {}) });
  }
  const { currency, usdFallback } = chargeCurrency(req, body, spec);
  const amount = priceIn(spec, currency);
  const receipt = `bv_plan_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;
  const order = await razorpayApi(req, "POST", "/orders", {
    amount,
    currency,
    receipt,
    notes: { product: spec.product, packId: spec.id, packName: spec.name, plan: spec.plan, term: spec.lifetime ? "lifetime" : spec.upgrade ? "upgrade" : `${spec.termDays}d`, uid, userId: uid }
  });
  return res.status(200).json({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId,
    testMode,
    packId: spec.id,
    packName: spec.name,
    kind: "ai_plan",
    plan: spec.plan,
    lifetime: Boolean(spec.lifetime),
    termDays: spec.lifetime || spec.upgrade ? null : spec.termDays,
    autoRenew: false,
    displayInr: spec.displayInr,
    displayUsd: spec.usdCents / 100,
    usdFallback,
    label: spec.label
  });
}

async function handleCreateTopupOrder(req, res, { keyId, testMode, topup }) {
  const uid = await verifiedUid(req);
  if (!uid) return res.status(401).json({ error: "Sign in with Google before adding AI balance.", code: "AUTH_REQUIRED" });
  const db = await getAdminDb(req);
  const cur = db ? await getPlanStatus(db, uid).catch(() => null) : null;
  if (!cur?.atCost) {
    return res.status(403).json({ error: cur?.expired ? "Your 3-month plan has ended. Renew it first; your AI balance is still there." : "Pick a plan first (3 months or lifetime). The AI balance is spent at real provider prices.", code: "PLAN_REQUIRED" });
  }
  const { currency, usdFallback } = chargeCurrency(req, { currency: topup.currency }, topup);
  const receipt = `bv_aib_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;
  const order = await razorpayApi(req, "POST", "/orders", {
    amount: priceIn(topup, currency),
    currency,
    receipt,
    notes: { product: AI_BALANCE_PRODUCT, packId: topup.id, packName: topup.label, amountInr: String(topup.amountInr), uid, userId: uid }
  });
  return res.status(200).json({ orderId: order.id, amount: order.amount, currency: order.currency, keyId, testMode, packId: topup.id, kind: "ai_balance", amountInr: topup.amountInr, displayInr: topup.amountInr, usdFallback, label: topup.label });
}


/* ------------------------------------------------------------------ auto-pay (Razorpay Subscriptions) */

/**
 * Razorpay plan id for an auto-pay spec in a currency: cached in Firestore, else found by its notes
 * among the account's plans, else created (period monthly, interval 3). A price change makes a new key,
 * so existing subscriptions keep the price they were sold at.
 */
async function razorpayPlanId(req, db, spec, currency) {
  const amount = priceIn(spec, currency);
  const key = `${spec.id}_${currency}_${amount}`;
  const ref = db ? db.doc("billing_config/razorpay_plans") : null;
  if (ref) {
    const snap = await ref.get().catch(() => null);
    const hit = snap && snap.exists ? snap.data()?.[key] : null;
    if (hit) return hit;
  }
  let id = "";
  try {
    const list = await razorpayApi(req, "GET", "/plans?count=100");
    id = (list.items || []).find((p) => p?.notes?.belvoidKey === key)?.id || "";
  } catch {
    // listing is only a shortcut
  }
  if (!id) {
    const plan = await razorpayApi(req, "POST", "/plans", {
      period: "monthly",
      interval: 3,
      item: { name: spec.name, amount, currency, description: "Belvoid 1-year auto-pay: charged every 3 months, 4 times" },
      notes: { belvoidKey: key, packId: spec.id, plan: spec.plan }
    });
    id = plan.id;
  }
  if (ref && id) await ref.set({ [key]: id }, { merge: true }).catch(() => {});
  return id;
}

async function handleCreateAutopay(req, res, { keyId, testMode, spec, body = {} }) {
  const uid = await verifiedUid(req);
  if (!uid) return res.status(401).json({ error: "Sign in with Google before you start auto-pay, so it is linked to your account.", code: "AUTH_REQUIRED" });
  const db = await getAdminDb(req);
  if (!db) throw httpError(503, "Firebase Admin is not configured on Vercel; cannot start auto-pay.");
  const cur = await getPlanStatus(db, uid).catch(() => null);
  const check = purchaseCheck(spec, cur);
  if (check) return res.status(409).json({ error: check.error, code: check.code, plan: cur?.plan || "none", expiresAt: cur?.expiresAt || null });
  const { currency, usdFallback } = chargeCurrency(req, body, spec);
  let sub;
  try {
    const planId = await razorpayPlanId(req, db, spec, currency);
    sub = await razorpayApi(req, "POST", "/subscriptions", {
      plan_id: planId,
      total_count: AUTOPAY_CYCLES,
      quantity: 1,
      customer_notify: 1,
      expire_by: Math.floor(Date.now() / 1000) + 2 * 86400,
      notes: { product: AUTOPAY_PRODUCT, packId: spec.id, packName: spec.name, plan: spec.plan, term: `${AUTOPAY_CYCLES}x3m`, uid, userId: uid }
    });
  } catch (err) {
    console.error("[autopay] subscription create failed:", err?.message);
    if (err.statusCode === 400 || err.statusCode === 401 || err.statusCode === 403) {
      throw httpError(503, "Auto-pay is not switched on for Belvoid's Razorpay account yet. Pick the one-time 3-month plan for now.", { code: "AUTOPAY_UNAVAILABLE" });
    }
    throw err;
  }
  return res.status(200).json({
    subscriptionId: sub.id,
    amount: priceIn(spec, currency),
    currency,
    keyId,
    testMode,
    packId: spec.id,
    packName: spec.name,
    kind: "ai_autopay",
    plan: spec.plan,
    lifetime: false,
    termDays: 90,
    autoRenew: true,
    cycles: AUTOPAY_CYCLES,
    everyMonths: 3,
    displayInr: spec.displayInr,
    displayUsd: spec.usdCents / 100,
    usdFallback,
    label: spec.label
  });
}

/** Subscription for a payment (its invoice names it), or null. */
async function subscriptionForPayment(req, payment) {
  const subId = payment?.subscription_id || "";
  if (subId) return razorpayApi(req, "GET", `/subscriptions/${encodeURIComponent(subId)}`);
  if (!payment?.invoice_id) return null;
  const inv = await razorpayApi(req, "GET", `/invoices/${encodeURIComponent(payment.invoice_id)}`).catch(() => null);
  if (!inv?.subscription_id) return null;
  return razorpayApi(req, "GET", `/subscriptions/${encodeURIComponent(inv.subscription_id)}`);
}

function autopayRecord(sub, spec, currency, extra = {}) {
  return {
    packId: spec.id,
    plan: spec.plan,
    currency,
    amount: priceIn(spec, currency),
    status: String(sub?.status || "active"),
    totalCount: Number(sub?.total_count) || AUTOPAY_CYCLES,
    paidCount: Number(sub?.paid_count) || 0,
    nextChargeAtMs: Number(sub?.charge_at || sub?.current_end || 0) * 1000 || null,
    ...extra
  };
}

async function cancelSubscription(req, subscriptionId) {
  try {
    return await razorpayApi(req, "POST", `/subscriptions/${encodeURIComponent(subscriptionId)}/cancel`, { cancel_at_cycle_end: false });
  } catch (err) {
    // Already cancelled / completed: fine.
    if (err.statusCode === 400) return { id: subscriptionId, status: "cancelled", already: true };
    throw err;
  }
}

/** Grant one paid auto-pay charge, using only what Razorpay reports. */
async function grantAutopayCharge(req, sub, payment) {
  const spec = autopaySpecForNotes(sub?.notes || {});
  if (!spec) return { skipped: "not_an_autopay_subscription" };
  const uid = cleanUid(sub.notes.uid || sub.notes.userId);
  if (!uid) throw httpError(409, "Subscription has no buyer account; not granting.");
  const cur = String(payment.currency || "INR").toUpperCase() === "USD" ? "USD" : "INR";
  const expected = priceIn(spec, cur);
  let status = payment.status;
  if (Number(payment.amount) !== expected) throw httpError(409, "Payment amount does not match the auto-pay price.");
  if (status === "authorized") {
    const captured = await razorpayApi(req, "POST", `/payments/${encodeURIComponent(payment.id)}/capture`, { amount: expected, currency: cur });
    status = captured.status;
  }
  if (status !== "captured") return { skipped: `payment_${status || "unknown"}`, uid };
  if (Number(payment.amount_refunded) > 0 || payment.refund_status) return { skipped: "payment_refunded", uid };
  const db = await getAdminDb(req);
  if (!db) throw httpError(503, "Firebase Admin is not configured on Vercel; cannot unlock.");
  const record = autopayRecord(sub, spec, cur, { status: "active", startedAt: new Date((Number(sub.start_at) || Number(sub.created_at) || Date.now() / 1000) * 1000).toISOString() });
  const pass = await grantPlan(db, uid, { paymentId: payment.id, orderId: payment.order_id || "", productId: spec.id, currency: cur, amount: expected, subscriptionId: sub.id, autopay: record });
  // Switched from another auto-pay (AI at cost -> Your own AI): stop the old one now.
  const prev = pass.previousAutopay;
  if (prev?.subscriptionId && prev.subscriptionId !== sub.id && ["authenticated", "active", "pending", "resumed", "created"].includes(String(prev.status))) {
    await cancelSubscription(req, prev.subscriptionId).catch((e) => console.error("[autopay] could not cancel the old subscription", prev.subscriptionId, e?.message));
  }
  return { uid, pass, spec };
}

/** Webhook subscription.* events. */
async function handleSubscriptionEvent(req, res, type, payload) {
  const subEntity = payload.subscription?.entity || null;
  if (!subEntity?.id) return res.status(200).json({ ok: true, ignored: "no_subscription" });
  // Read it back from Razorpay so the notes and status can be trusted as current.
  const sub = await razorpayApi(req, "GET", `/subscriptions/${encodeURIComponent(subEntity.id)}`).catch(() => subEntity);
  const spec = autopaySpecForNotes(sub.notes || subEntity.notes || {});
  if (!spec) return res.status(200).json({ ok: true, ignored: "not_a_belvoid_subscription" });
  const uid = cleanUid(sub.notes?.uid || sub.notes?.userId);
  if (!uid) return res.status(200).json({ ok: true, ignored: "no_buyer" });

  if (type === "subscription.charged") {
    const pe = payload.payment?.entity;
    if (!pe?.id) return res.status(200).json({ ok: true, ignored: "no_payment" });
    const payment = await razorpayApi(req, "GET", `/payments/${encodeURIComponent(pe.id)}`);
    const g = await grantAutopayCharge(req, sub, payment);
    return res.status(200).json({ ok: true, event: type, kind: "ai_autopay", granted: Boolean(g.pass && !g.pass.alreadyGranted), alreadyGranted: Boolean(g.pass?.alreadyGranted), skipped: g.skipped || undefined });
  }

  const db = await getAdminDb(req);
  if (!db) throw httpError(503, "Firebase Admin is not configured on Vercel.");
  const cur = String(payload.payment?.entity?.currency || "").toUpperCase() === "USD" ? "USD" : "INR";
  const map = {
    "subscription.authenticated": "authenticated",
    "subscription.activated": "active",
    "subscription.resumed": "active",
    "subscription.pending": "pending",
    "subscription.halted": "halted",
    "subscription.paused": "paused",
    "subscription.cancelled": "cancelled",
    "subscription.completed": "completed",
    "subscription.expired": "expired"
  };
  const status = map[type];
  if (!status) return res.status(200).json({ ok: true, ignored: type });
  const at = new Date().toISOString();
  const extra = status === "pending" ? { failedAt: at } : status === "halted" ? { failedAt: at, cancelledAt: at, cancelledBy: "payment_failed" } : status === "cancelled" ? { cancelledAt: at } : {};
  const patch = { ...autopayRecord(sub, spec, cur), status, ...extra };
  // An event for a subscription we have not seen yet (authenticated before its first charge) may
  // only take the record when no other auto-pay is running.
  const r = await setAutopay(db, uid, sub.id, patch, { adopt: status === "authenticated" || status === "active" });
  if (status === "halted") {
    // Razorpay stopped retrying: end it so a later retry can never charge without the buyer.
    await cancelSubscription(req, sub.id).catch(() => {});
  }
  return res.status(200).json({ ok: true, event: type, kind: "ai_autopay", status, updated: r.updated });
}

/** POST /api/autopay {op:"status"|"cancel"}: the signed-in user's auto-pay. */
async function handleAutopay(req, body, res) {
  const uid = await verifiedUid(req);
  if (!uid) return res.status(401).json({ error: "Sign in to manage auto-pay.", code: "AUTH_REQUIRED" });
  const db = await getAdminDb(req);
  if (!db) throw httpError(503, "Firebase Admin is not configured on Vercel.");
  const op = String(body.op || "status").toLowerCase();
  const status = await getPlanStatus(db, uid);
  if (op === "status") return res.status(200).json({ ok: true, pass: status, autopay: status.autopay });
  if (op !== "cancel") return res.status(400).json({ error: "Unknown auto-pay action.", code: "BAD_OP" });
  const snap = await db.doc(`users/${uid}/wallet/byok_pass`).get();
  const ap = snap && snap.exists ? snap.data()?.autopay : null;
  if (!ap?.subscriptionId || !describeAutopay(ap).on) {
    return res.status(200).json({ ok: true, alreadyOff: true, pass: status, autopay: status.autopay });
  }
  const sub = await cancelSubscription(req, ap.subscriptionId);
  const at = new Date().toISOString();
  await setAutopay(db, uid, ap.subscriptionId, { status: "cancelled", cancelledAt: at, cancelledBy: "user", nextChargeAtMs: null });
  const after = await getPlanStatus(db, uid);
  return res.status(200).json({
    ok: true,
    cancelled: true,
    razorpayStatus: sub?.status || "cancelled",
    message: after.expiresAt ? `Auto-pay is off. Nothing more will be charged. Your plan runs until ${after.expiresAt.slice(0, 10)}.` : "Auto-pay is off. Nothing more will be charged.",
    pass: after,
    autopay: after.autopay
  });
}

/** Grant the plan for a paid plan order, using only what Razorpay reports. */
async function grantPassFromOrder(req, order, payment) {
  const notes = order.notes || {};
  const spec = planSpecForOrder(notes);
  if (!spec) return { skipped: "not_a_plan_order" };
  const cur = orderCurrency(order);
  const expected = priceIn(spec, cur);
  if (!expected || Number(order.amount) !== expected || (cur !== "INR" && cur !== "USD")) {
    throw httpError(409, "Order amount does not match the plan price; not granting.");
  }
  const uid = cleanUid(notes.uid || notes.userId);
  if (!uid) throw httpError(409, "Order has no buyer account; not granting.");
  if (payment.order_id !== order.id) throw httpError(409, "Payment does not belong to this order.");
  if (Number(payment.amount) !== expected) throw httpError(409, "Payment amount does not match the plan price.");
  let status = payment.status;
  if (status === "authorized") {
    const captured = await razorpayApi(req, "POST", `/payments/${encodeURIComponent(payment.id)}/capture`, { amount: expected, currency: cur });
    status = captured.status;
  }
  if (status !== "captured") return { skipped: `payment_${status || "unknown"}`, uid };
  if (Number(payment.amount_refunded) > 0 || payment.refund_status) return { skipped: "payment_refunded", uid };
  const db = await getAdminDb(req);
  if (!db) throw httpError(503, "Firebase Admin is not configured on Vercel; cannot unlock.");
  const pass = await grantPlan(db, uid, { paymentId: payment.id, orderId: order.id, productId: spec.id, currency: cur, amount: expected });
  return { uid, pass, spec };
}

/** Add a paid AI balance top-up, using only what Razorpay reports. */
async function topupFromOrder(req, order, payment) {
  const notes = order.notes || {};
  const topup = topupFor(notes.packId);
  if (notes.product !== AI_BALANCE_PRODUCT || !topup) return { skipped: "not_a_topup_order" };
  const cur = orderCurrency(order);
  const expected = priceIn(topup, cur);
  if (!expected || Number(order.amount) !== expected || (cur !== "INR" && cur !== "USD")) throw httpError(409, "Order amount does not match the top-up; not crediting.");
  const uid = cleanUid(notes.uid || notes.userId);
  if (!uid) throw httpError(409, "Order has no buyer account; not crediting.");
  if (payment.order_id !== order.id) throw httpError(409, "Payment does not belong to this order.");
  if (Number(payment.amount) !== expected) throw httpError(409, "Payment amount does not match the top-up.");
  let status = payment.status;
  if (status === "authorized") {
    const captured = await razorpayApi(req, "POST", `/payments/${encodeURIComponent(payment.id)}/capture`, { amount: expected, currency: cur });
    status = captured.status;
  }
  if (status !== "captured") return { skipped: `payment_${status || "unknown"}`, uid };
  if (Number(payment.amount_refunded) > 0 || payment.refund_status) return { skipped: "payment_refunded", uid };
  const db = await getAdminDb(req);
  if (!db) throw httpError(503, "Firebase Admin is not configured on Vercel; cannot add balance.");
  const balance = await topUpAiBalance(db, uid, { paymentId: payment.id, orderId: order.id, amountInr: topup.amountInr });
  return { uid, balance, topup };
}

/* ------------------------------------------------------------------ crediting */

/**
 * Credit the wallet for a paid credit-pack order, using only what Razorpay reports.
 * `payment` must belong to `order`. Captures an authorized payment if the account uses manual capture.
 */
async function creditFromOrder(req, order, payment) {
  const notes = order.notes || {};
  if (notes.product && notes.product !== WALLET_PRODUCT) {
    return { skipped: "not_a_wallet_order" };
  }
  const pack = resolveCreditPack(notes.packId);
  if (!pack) return { skipped: "unknown_pack" };
  if (Number(order.amount) !== pack.amountPaise || String(order.currency || "INR") !== "INR") {
    throw httpError(409, "Order amount does not match the credit pack price; not crediting.");
  }
  const uid = cleanUid(notes.uid || notes.userId);
  if (!uid) throw httpError(409, "Order has no buyer account; not crediting.");

  if (payment.order_id !== order.id) throw httpError(409, "Payment does not belong to this order.");
  if (Number(payment.amount) !== pack.amountPaise) throw httpError(409, "Payment amount does not match the pack price.");

  let status = payment.status;
  if (status === "authorized") {
    const captured = await razorpayApi(req, "POST", `/payments/${encodeURIComponent(payment.id)}/capture`, {
      amount: pack.amountPaise,
      currency: "INR"
    });
    status = captured.status;
  }
  if (status !== "captured") {
    return { skipped: `payment_${status || "unknown"}`, uid, pack };
  }
  if (Number(payment.amount_refunded) > 0 || payment.refund_status) {
    return { skipped: "payment_refunded", uid, pack };
  }

  const db = await getAdminDb(req);
  if (!db) throw httpError(503, "Firebase Admin is not configured on Vercel; cannot credit the wallet.");

  const wallet = await creditWalletTopUp(db, uid, pack, { orderId: order.id, paymentId: payment.id });
  return { uid, pack, wallet };
}

/* ------------------------------------------------------------------ verify-payment */

async function handleVerifyPayment(req, body, res) {
  const { keySecret } = razorpayKeys();
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature, razorpay_subscription_id: subscriptionId } = body;

  if (subscriptionId && paymentId && signature && !orderId) {
    // Auto-pay checkout: Razorpay signs payment_id|subscription_id.
    if (!timingSafeHexEqual(hmacHex(keySecret, `${paymentId}|${subscriptionId}`), String(signature))) {
      return res.status(400).json({ verified: false, error: "Invalid payment signature." });
    }
    const [sub, payment] = await Promise.all([
      razorpayApi(req, "GET", `/subscriptions/${encodeURIComponent(subscriptionId)}`),
      razorpayApi(req, "GET", `/payments/${encodeURIComponent(paymentId)}`)
    ]);
    if (!autopaySpecForNotes(sub.notes || {})) return res.status(409).json({ verified: false, error: "Payment could not be matched to a Belvoid purchase." });
    const callerUid = await verifiedUid(req).catch(() => "");
    const ownerUid = cleanUid(sub.notes?.uid || sub.notes?.userId);
    if (callerUid && ownerUid && callerUid !== ownerUid) return res.status(403).json({ verified: false, error: "This payment belongs to a different account." });
    const g = await grantAutopayCharge(req, sub, payment);
    if (!g.pass) {
      const reason = g.skipped || "not_granted";
      return res.status(reason === "payment_refunded" ? 409 : 402).json({
        verified: false,
        reason,
        error: reason === "payment_refunded" ? "This payment was refunded, so nothing was added." : "Razorpay has not confirmed this payment yet. If money left your account, the plan is added automatically within a few minutes."
      });
    }
    return res.status(200).json({
      verified: true,
      kind: "ai_plan",
      autopay: g.pass.autopay,
      packId: g.spec.id,
      packName: g.spec.name,
      amountInr: g.spec.amountInr,
      plan: g.pass.plan,
      pass: { active: g.pass.active, plan: g.pass.plan, ownAi: g.pass.ownAi, atCost: g.pass.atCost, lifetime: g.pass.lifetime, expiresAt: g.pass.expiresAt, daysLeft: g.pass.daysLeft, autopay: g.pass.autopay },
      alreadyGranted: Boolean(g.pass.alreadyGranted),
      subscriptionId,
      paymentId
    });
  }

  if (!orderId || !paymentId || !signature) {
    return res.status(400).json({ verified: false, error: "Missing Razorpay payment details." });
  }
  if (!timingSafeHexEqual(hmacHex(keySecret, `${orderId}|${paymentId}`), String(signature))) {
    return res.status(400).json({ verified: false, error: "Invalid payment signature." });
  }

  const [order, payment] = await Promise.all([
    razorpayApi(req, "GET", `/orders/${encodeURIComponent(orderId)}`),
    razorpayApi(req, "GET", `/payments/${encodeURIComponent(paymentId)}`)
  ]);

  const notes = order.notes || {};
  if (isPlanProduct(notes.product) || notes.product === AI_BALANCE_PRODUCT) {
    const callerUid = await verifiedUid(req).catch(() => "");
    const ownerUid = cleanUid(notes.uid || notes.userId);
    if (callerUid && ownerUid && callerUid !== ownerUid) {
      return res.status(403).json({ verified: false, error: "This payment belongs to a different account." });
    }
    const isTopup = notes.product === AI_BALANCE_PRODUCT;
    const result = isTopup ? await topupFromOrder(req, order, payment) : await grantPassFromOrder(req, order, payment);
    if (!(isTopup ? result.balance : result.pass)) {
      const reason = result.skipped || "not_granted";
      return res.status(reason === "payment_refunded" ? 409 : 402).json({
        verified: false,
        reason,
        error:
          reason === "payment_refunded"
            ? "This payment was refunded, so nothing was added."
            : "Razorpay has not confirmed this payment yet. If money left your account, it is added automatically within a few minutes."
      });
    }
    if (isTopup) {
      return res.status(200).json({ verified: true, kind: "ai_balance", packId: result.topup.id, amountInr: result.topup.amountInr, aiBalanceInr: result.balance.balanceInr, alreadyCredited: Boolean(result.balance.alreadyCredited), orderId, paymentId });
    }
    return res.status(200).json({
      verified: true,
      kind: "ai_plan",
      packId: result.spec.id,
      packName: result.spec.name,
      amountInr: result.spec.amountInr,
      plan: result.pass.plan,
      pass: { active: result.pass.active, plan: result.pass.plan, ownAi: result.pass.ownAi, atCost: result.pass.atCost, lifetime: result.pass.lifetime, expiresAt: result.pass.expiresAt, daysLeft: result.pass.daysLeft },
      alreadyGranted: Boolean(result.pass.alreadyGranted),
      orderId,
      paymentId
    });
  }
  if (notes.product === WALLET_PRODUCT || resolveCreditPack(notes.packId)) {
    const callerUid = await verifiedUid(req).catch(() => "");
    const ownerUid = cleanUid(notes.uid || notes.userId);
    if (callerUid && ownerUid && callerUid !== ownerUid) {
      return res.status(403).json({ verified: false, error: "This payment belongs to a different account." });
    }

    const result = await creditFromOrder(req, order, payment);
    if (!result.wallet) {
      const reason = result.skipped || "not_credited";
      return res.status(reason === "payment_refunded" ? 409 : 402).json({
        verified: false,
        reason,
        error:
          reason === "payment_refunded"
            ? "This payment was refunded, so no credits were added."
            : "Razorpay has not confirmed this payment yet. If money left your account, credits are added automatically within a few minutes."
      });
    }
    const { pack, wallet } = result;
    return res.status(200).json({
      verified: true,
      tier: pack.id,
      packId: pack.id,
      packName: pack.name,
      credits: pack.credits,
      amountInr: pack.amountInr,
      ultraUnlocked: wallet.ultraUnlocked,
      balance: wallet.balanceAfter,
      lifetimePurchased: wallet.lifetimePurchased,
      alreadyCredited: Boolean(wallet.alreadyCredited),
      orderId,
      paymentId
    });
  }

  // Legacy per-export packs (older /edit builds): tier and amount come from the order, not the client.
  const legacyTier = EXPORT_TIERS[notes.tier] ? notes.tier : "";
  const meta = EXPORT_TIERS[legacyTier];
  if (!meta || Number(order.amount) !== meta.amountPaise || payment.order_id !== order.id || payment.status !== "captured") {
    return res.status(409).json({ verified: false, error: "Payment could not be matched to a Belvoid purchase." });
  }
  const now = Date.now();
  const tokenPayload = {
    orderId,
    paymentId,
    tier: legacyTier,
    credits: meta.credits,
    amountInr: meta.amountInr,
    userId: String(notes.userId || "guest").slice(0, 64),
    issuedAt: now,
    expiresAt: now + 1000 * 60 * 60 * 24 * 30
  };
  // Record the legacy purchase on the server (the browser used to write it itself, which the
  // Firestore rules could not tell apart from a forged receipt). Idempotent per payment id.
  const legacyUid = (await verifiedUid(req).catch(() => "")) || cleanUid(notes.userId);
  let serverRecord = null;
  if (legacyUid) {
    const db = await getAdminDb(req);
    if (db) {
      serverRecord = await recordLegacyPurchase(db, legacyUid, {
        orderId,
        paymentId,
        tier: legacyTier,
        credits: meta.credits,
        amountInr: meta.amountInr
      });
    }
  }
  const payloadB64 = Buffer.from(JSON.stringify(tokenPayload)).toString("base64url");
  const tokenSig = hmacHex(process.env.EXPORT_TOKEN_SECRET || keySecret, payloadB64);
  return res.status(200).json({
    verified: true,
    tier: legacyTier,
    credits: meta.credits,
    amountInr: meta.amountInr,
    orderId,
    paymentId,
    exportToken: `${payloadB64}.${tokenSig}`,
    ...(serverRecord
      ? {
          serverRecorded: true,
          alreadyRecorded: serverRecord.alreadyRecorded,
          creditsAdded: serverRecord.creditsAdded,
          totalCredits: serverRecord.totalCredits
        }
      : {})
  });
}

/**
 * Legacy per-export packs: add `videoExportCredits` once per Razorpay payment id.
 * `legacy_payments/{paymentId}` (server-only) stops the same payment counting twice,
 * even for a different account.
 */
async function recordLegacyPurchase(db, uid, { orderId, paymentId, tier, credits, amountInr }) {
  const now = new Date().toISOString();
  const guardRef = db.doc(`legacy_payments/${String(paymentId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64)}`);
  const userRef = db.doc(`users/${uid}`);
  const receiptRef = db.doc(`users/${uid}/payments/${String(paymentId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64)}`);
  return db.runTransaction(async (tx) => {
    const [guardSnap, userSnap] = await Promise.all([tx.get(guardRef), tx.get(userRef)]);
    const current = userSnap && userSnap.exists ? Math.max(0, Number(userSnap.data()?.videoExportCredits) || 0) : 0;
    if (guardSnap && guardSnap.exists) {
      return { alreadyRecorded: true, creditsAdded: 0, totalCredits: current };
    }
    tx.set(guardRef, { uid, orderId, paymentId, tier, credits, amountInr, createdAt: now });
    tx.set(receiptRef, {
      orderId,
      paymentId,
      plan: tier,
      amountInr,
      creditsAdded: credits,
      status: "paid",
      recordedBy: "server",
      createdAt: now
    });
    tx.set(
      userRef,
      {
        videoExportCredits: current + credits,
        lastPaymentId: paymentId,
        updatedAt: now
      },
      { merge: true }
    );
    return { alreadyRecorded: false, creditsAdded: credits, totalCredits: current + credits };
  });
}

/* ------------------------------------------------------------------ webhook */

async function readRawBody(req) {
  if (Buffer.isBuffer(req.rawBody)) return req.rawBody;
  if (typeof req.rawBody === "string") return Buffer.from(req.rawBody);
  if (req.readableEnded) return null;
  return await new Promise((resolve, reject) => {
    const chunks = [];
    const timer = setTimeout(() => resolve(chunks.length ? Buffer.concat(chunks) : null), 8000);
    req.on("data", (c) => chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c)));
    req.on("end", () => {
      clearTimeout(timer);
      resolve(Buffer.concat(chunks));
    });
    req.on("error", (e) => {
      clearTimeout(timer);
      reject(e);
    });
  });
}

async function handleWebhook(req, res) {
  const secret = String(process.env.RAZORPAY_WEBHOOK_SECRET || "").trim();
  if (!secret) return res.status(503).json({ error: "RAZORPAY_WEBHOOK_SECRET is not set on Vercel." });

  let raw = await readRawBody(req);
  if (!raw || !raw.length) {
    // Body was already parsed by the runtime; fall back to its JSON form.
    const parsed = req.body;
    raw = Buffer.from(typeof parsed === "string" ? parsed : JSON.stringify(parsed || {}));
  }
  const signature = String(req.headers["x-razorpay-signature"] || "");
  if (!timingSafeHexEqual(hmacHex(secret, raw), signature)) {
    return res.status(400).json({ error: "Invalid webhook signature." });
  }

  let event;
  try {
    event = JSON.parse(raw.toString("utf8"));
  } catch {
    return res.status(400).json({ error: "Webhook body is not JSON." });
  }

  const type = String(event.event || "");
  const payload = event.payload || {};
  const paymentEntity = payload.payment?.entity || null;

  if (type.startsWith("subscription.")) return handleSubscriptionEvent(req, res, type, payload);

  if ((type === "payment.captured" || type === "order.paid") && paymentEntity && (paymentEntity.invoice_id || paymentEntity.subscription_id)) {
    // An auto-pay charge. subscription.charged grants it; this is the backup if that event is lost.
    const payment = await razorpayApi(req, "GET", `/payments/${encodeURIComponent(paymentEntity.id)}`);
    const sub = await subscriptionForPayment(req, payment);
    if (!sub || !autopaySpecForNotes(sub.notes || {})) return res.status(200).json({ ok: true, ignored: "not_a_belvoid_subscription" });
    const g = await grantAutopayCharge(req, sub, payment);
    return res.status(200).json({ ok: true, event: type, kind: "ai_autopay", granted: Boolean(g.pass && !g.pass.alreadyGranted), alreadyGranted: Boolean(g.pass?.alreadyGranted), skipped: g.skipped || undefined });
  }

  if (type === "payment.captured" || type === "order.paid") {
    const orderId = payload.order?.entity?.id || paymentEntity?.order_id;
    if (!orderId || !paymentEntity) return res.status(200).json({ ok: true, ignored: "no_order" });
    const order = payload.order?.entity?.notes ? payload.order.entity : await razorpayApi(req, "GET", `/orders/${encodeURIComponent(orderId)}`);
    // Re-read the payment so refunds that happened since the event are seen.
    const payment = await razorpayApi(req, "GET", `/payments/${encodeURIComponent(paymentEntity.id)}`);
    if (order.notes?.product === AI_BALANCE_PRODUCT) {
      const t = await topupFromOrder(req, order, payment);
      return res.status(200).json({ ok: true, event: type, kind: "ai_balance", credited: Boolean(t.balance && !t.balance.alreadyCredited), alreadyCredited: Boolean(t.balance?.alreadyCredited), skipped: t.skipped || undefined });
    }
    if (isPlanProduct(order.notes?.product)) {
      const granted = await grantPassFromOrder(req, order, payment);
      return res.status(200).json({
        ok: true,
        event: type,
        kind: "ai_plan",
        granted: Boolean(granted.pass && !granted.pass.alreadyGranted),
        alreadyGranted: Boolean(granted.pass?.alreadyGranted),
        skipped: granted.skipped || undefined
      });
    }
    const result = await creditFromOrder(req, order, payment);
    return res.status(200).json({
      ok: true,
      event: type,
      credited: Boolean(result.wallet && !result.wallet.alreadyCredited),
      alreadyCredited: Boolean(result.wallet?.alreadyCredited),
      skipped: result.skipped || undefined
    });
  }

  // Only refund.processed: it fires once per refund that actually went through (refund.created can
  // still fail, and payment.refunded repeats the same refund).
  if (type === "refund.processed") {
    const refund = payload.refund?.entity || null;
    const paymentId = refund?.payment_id || paymentEntity?.id;
    if (!paymentId || !refund?.id) return res.status(200).json({ ok: true, ignored: "no_payment" });
    const payment = paymentEntity && (paymentEntity.order_id || paymentEntity.invoice_id) ? paymentEntity : await razorpayApi(req, "GET", `/payments/${encodeURIComponent(paymentId)}`);
    if (payment.invoice_id || payment.subscription_id) {
      // Refund of an auto-pay charge: take its days back and stop auto-pay.
      const sub = await subscriptionForPayment(req, payment);
      if (!sub || !autopaySpecForNotes(sub.notes || {})) return res.status(200).json({ ok: true, ignored: "not_a_belvoid_subscription" });
      const subUid = cleanUid(sub.notes?.uid || sub.notes?.userId);
      if (!subUid) return res.status(200).json({ ok: true, ignored: "no_buyer" });
      const sdb = await getAdminDb(req);
      if (!sdb) throw httpError(503, "Firebase Admin is not configured on Vercel.");
      const revoked = await revokePlan(sdb, subUid, { paymentId, refundId: refund.id });
      if (["created", "authenticated", "active", "pending", "resumed"].includes(String(sub.status))) await cancelSubscription(req, sub.id).catch(() => {});
      await setAutopay(sdb, subUid, sub.id, { status: "cancelled", cancelledAt: new Date().toISOString(), cancelledBy: "refund", nextChargeAtMs: null });
      return res.status(200).json({ ok: true, event: type, kind: "ai_autopay", ...revoked });
    }
    const order = await razorpayApi(req, "GET", `/orders/${encodeURIComponent(payment.order_id)}`);
    if (isPlanProduct(order.notes?.product) || order.notes?.product === AI_BALANCE_PRODUCT) {
      const passUid = cleanUid(order.notes?.uid || order.notes?.userId);
      if (!passUid) return res.status(200).json({ ok: true, ignored: "no_buyer" });
      const pdb = await getAdminDb(req);
      if (!pdb) throw httpError(503, "Firebase Admin is not configured on Vercel.");
      if (order.notes?.product === AI_BALANCE_PRODUCT) {
        // Take back the rupees that payment added, in proportion to how much of it was refunded.
        const t = topupFor(order.notes?.packId);
        const share = Number(order.amount) > 0 ? Math.min(1, (Number(refund.amount) || 0) / Number(order.amount)) : 0;
        const amountInr = t ? Math.round(t.amountInr * share * 100) / 100 : (Number(refund.amount) || 0) / 100;
        const back = await reverseAiTopUp(pdb, passUid, { paymentId, refundId: refund.id, amountInr });
        return res.status(200).json({ ok: true, event: type, kind: "ai_balance", ...back });
      }
      const revoked = await revokePlan(pdb, passUid, { paymentId, refundId: refund.id });
      return res.status(200).json({ ok: true, event: type, kind: "ai_plan", ...revoked });
    }
    const pack = resolveCreditPack(order.notes?.packId);
    const uid = cleanUid(order.notes?.uid || order.notes?.userId);
    if (!pack || !uid) return res.status(200).json({ ok: true, ignored: "not_a_wallet_order" });
    const db = await getAdminDb(req);
    if (!db) throw httpError(503, "Firebase Admin is not configured on Vercel.");
    const reversal = await reverseWalletTopUp(db, uid, pack, {
      paymentId,
      refundId: refund.id,
      amountPaise: refund.amount ?? pack.amountPaise
    });
    return res.status(200).json({ ok: true, event: type, ...reversal });
  }

  // payment.failed, payment.authorized, etc: nothing to do (a failed payment never credits).
  return res.status(200).json({ ok: true, ignored: type || "unknown" });
}

/* ------------------------------------------------------------------ router */

function paymentsPaused(env = process.env) {
  return ["1", "true", "yes", "on"].includes(String(env.BELVOID_PAYMENTS_PAUSED || "").trim().toLowerCase());
}

function resolveAction(req, body) {
  const queryAction = typeof req.query?.action === "string" ? req.query.action.trim().toLowerCase() : "";
  if (queryAction) return queryAction;

  const urlStr = String(req.url || "").toLowerCase();
  if (urlStr.includes("razorpay-webhook")) return "webhook";
  if (urlStr.includes("/api/dpdp")) return "dpdp";
  if (urlStr.includes("/api/labels")) return "labels";
  if (urlStr.includes("/api/website-kit")) return "webkit";
  if (urlStr.includes("/api/count")) return "count";
  if (urlStr.includes("/api/game-save")) return "game";
  if (urlStr.includes("/api/game-room")) return "room";
  if (urlStr.includes("/api/autopay")) return "autopay";
  if (urlStr.includes("credit-packs")) return "packs";
  if (urlStr.includes("verify-export-payment")) return "verify-payment";
  if (urlStr.includes("create-export-order")) return "create-order";

  const bodyAction = body && typeof body.action === "string" ? body.action.trim().toLowerCase() : "";
  if (bodyAction) return bodyAction;
  if (body && (body.razorpay_order_id || body.razorpay_payment_id || body.razorpay_signature)) return "verify-payment";
  return "create-order";
}

export default async function handler(req, res) {
  setCors(req, res);
  if (req.method === "OPTIONS") return res.status(200).end();

  try {
    // Decide the action from the URL first so a webhook's raw body is never parsed before we hash it.
    const preAction = resolveAction(req, null);
    if (preAction === "webhook") {
      if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });
      return await handleWebhook(req, res);
    }
    if (preAction === "packs") {
      // Varies by the visitor's country (INR or USD), so browsers may cache it but shared caches not.
      res.setHeader("Cache-Control", "private, max-age=300");
      return res.status(200).json(packsPayload(req));
    }

    if (preAction === "count") return await handleCount(req, res);

    if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const action = resolveAction(req, body);

    if (preAction === "dpdp") {
      return await handleDpdp(req, body, res, { api: (method, path, data) => razorpayApi(req, method, path, data), keys: razorpayKeys });
    }

    if (preAction === "game") return await handleGameSave(req, body, res);
    if (preAction === "room") return await handleGameRoom(req, body, res);

    if (preAction === "webkit") {
      return await handleWebkit(req, body, res, { api: (method, path, data) => razorpayApi(req, method, path, data), keys: razorpayKeys });
    }

    if (preAction === "labels") {
      // The Google Sheets add-on sends its key check as plain text, which browsers allow from another address without asking first.
      if (typeof req.body === "string") try { Object.assign(body, JSON.parse(req.body)); } catch { /* answered as an unknown request */ }
      return await handleLabels(req, body, res, { api: (method, path, data) => razorpayApi(req, method, path, data), keys: razorpayKeys });
    }

    if (
      await enforceRateLimit(req, res, [
        { name: "pay", limit: 30, windowSec: 600 },
        { name: "pay-day", limit: 200, windowSec: 86400 }
      ])
    ) return;

    // Pause switch: BELVOID_PAYMENTS_PAUSED=1 (Vercel env) stops every new Razorpay order and auto-pay
    // sign-up. Verify (for payments already made), refunds, webhook and auto-pay turn-off keep working.
    if (paymentsPaused() && !["verify-payment", "verify-export-payment", "verify", "autopay"].includes(action)) {
      res.setHeader("Retry-After", "86400");
      return res.status(503).json({ error: "Payments are paused while Belvoid is being rebuilt. Nothing was charged.", code: "PAYMENTS_PAUSED" });
    }

    switch (action) {
      case "create-order":
      case "create-export-order":
      case "create":
      case "order":
        return await handleCreateOrder(req, body, res);
      case "verify-payment":
      case "verify-export-payment":
      case "verify":
        return await handleVerifyPayment(req, body, res);
      case "autopay":
        return await handleAutopay(req, body, res);
      default:
        return res.status(400).json({
          error: `Unsupported action "${action}".`,
          supportedActions: ["create-order", "verify-payment", "webhook", "packs", "autopay"]
        });
    }
  } catch (err) {
    const status = err.statusCode || err.status || 500;
    if (status >= 500) console.error("[export-payment] Error:", err);
    return res.status(status).json({ error: err.message || "Payment request failed.", code: err.code, field: err.field });
  }
}
