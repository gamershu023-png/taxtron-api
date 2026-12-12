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
import { PLANS, PLAN_RANK, planProductFor, planSpecForOrder, isPlanProduct, grantPlan, revokePlan, getPlanStatus, plansPayload } from "./_lib/byok-pass.js";
import { TOPUPS, topupFor, AI_BALANCE_PRODUCT, topUpAiBalance, reverseAiTopUp } from "./_lib/ai-balance.js";

/**
 * Belvoid / Taxtron — Razorpay payments and credit wallet (`/api/export-payment`)
 *
 * Routed via vercel.json rewrites:
 *   POST /api/create-export-order   -> ?action=create-order   (signed-in user buys a credit pack)
 *   POST /api/verify-export-payment -> ?action=verify-payment (checkout handler result)
 *   POST /api/razorpay-webhook      -> ?action=webhook        (Razorpay server-to-server events)
 *   GET  /api/credit-packs          -> ?action=packs          (public price list)
 *
 * Trust rules:
 *   - Prices, credits and the buyer's uid are fixed server-side when the order is created
 *     (uid comes from a verified Firebase ID token and is stored in the order notes).
 *   - Verify and webhook never trust the client: they check the HMAC signature, then read the
 *     order and payment back from Razorpay and credit exactly what that order says.
 *   - Crediting is idempotent per payment id (`topup_<paymentId>`), so verify + webhook + retries
 *     credit once. Refund webhooks take the credits back once per refund id.
 *   - AI plans (open pricing, 2.11.0, api/_lib/byok-pass.js): ai_unlock_150 (₹150, AI at cost),
 *     own_ai_200 (₹200, your own AI; the old byok_pass_3m id buys this), own_ai_upgrade_50 (₹50).
 *     One-time, lifetime; granting is idempotent per payment id and a refund undoes that grant.
 *   - AI balance top-ups (ai_balance_100/250/500/1000, api/_lib/ai-balance.js): only for users with a
 *     plan; the rupees paid are spent at real provider prices, a refund takes back what is left.
 *
 * Env (Vercel): RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET,
 *               FIREBASE_SERVICE_ACCOUNT (already used by the AI endpoints).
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

function packsPayload() {
  return {
    currency: "INR",
    signupFreeCredits: SIGNUP_FREE_CREDITS,
    runCosts: TIER_CREDIT_COSTS,
    packs: Object.values(CREDIT_PACKS).map((p) => ({
      id: p.id,
      name: p.name,
      credits: p.credits,
      amountInr: p.amountInr,
      ultraUnlocked: p.ultraUnlocked,
      label: p.label
    })),
    plans: plansPayload(),
    aiBalanceTopups: TOPUPS.map((t) => ({ id: t.id, amountInr: t.amountInr, label: t.label })),
    // Older apps read this key: it now describes the lifetime "Your own AI" unlock.
    byokPass: { id: PLANS.own_ai.id, name: PLANS.own_ai.name, amountInr: PLANS.own_ai.amountInr, days: null, lifetime: true, label: PLANS.own_ai.label }
  };
}

/* ------------------------------------------------------------------ create-order */

async function handleCreateOrder(req, body, res) {
  const { keyId, testMode } = razorpayKeys();
  const { tier = "", packId = "", pack = "", projectTitle = "Belvoid Studio" } = body;

  const planSpec = planProductFor(packId || pack);
  if (planSpec) return handleCreatePlanOrder(req, res, { keyId, testMode, spec: planSpec });
  const topup = topupFor(packId || pack);
  if (topup) return handleCreateTopupOrder(req, res, { keyId, testMode, topup });

  const creditPack = resolveCreditPack(packId || pack || tier || "starter_200");
  const legacyTier = !creditPack && EXPORT_TIERS[tier] ? tier : "";
  if (!creditPack && !legacyTier) {
    return res.status(400).json({
      error: "Unknown credit pack. Use starter_200, creator_550, studio_pro_1800 or agency_5200.",
      supportedCreditPacks: Object.keys(CREDIT_PACKS)
    });
  }

  let uid = "";
  if (creditPack) {
    uid = await verifiedUid(req);
    if (!uid) {
      return res.status(401).json({
        error: "Sign in with Google before buying credits, so they land in your wallet.",
        code: "AUTH_REQUIRED"
      });
    }
  }

  const selected = creditPack || EXPORT_TIERS[legacyTier];
  const receipt = `${creditPack ? "bv_wallet" : "tx_edit"}_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;

  const order = await razorpayApi(req, "POST", "/orders", {
    amount: selected.amountPaise,
    currency: "INR",
    receipt,
    notes: {
      product: creditPack ? WALLET_PRODUCT : LEGACY_PRODUCT,
      ...(creditPack
        ? { packId: creditPack.id, packName: creditPack.name, uid, userId: uid }
        : { tier: legacyTier, userId: cleanUid(body.uid || body.userId) || "guest" }),
      credits: String(selected.credits),
      projectTitle: String(projectTitle).slice(0, 80)
    }
  });

  return res.status(200).json({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId,
    testMode,
    tier: creditPack ? creditPack.id : legacyTier,
    ...(creditPack ? { packId: creditPack.id, packName: creditPack.name, ultraUnlocked: creditPack.ultraUnlocked } : {}),
    credits: selected.credits,
    displayInr: selected.displayInr,
    label: selected.label
  });
}

async function handleCreatePlanOrder(req, res, { keyId, testMode, spec }) {
  const uid = await verifiedUid(req);
  if (!uid) {
    return res.status(401).json({ error: "Sign in with Google before you unlock, so it is linked to your account.", code: "AUTH_REQUIRED" });
  }
  const db = await getAdminDb(req);
  const cur = db ? await getPlanStatus(db, uid).catch(() => null) : null;
  const curPlan = cur?.plan || "none";
  if (spec.requires && curPlan !== spec.requires) {
    return res.status(409).json({
      error: curPlan === "own_ai" ? "You already have Your own AI." : "The ₹50 upgrade is for people who already have Belvoid AI at cost. Pick Your own AI (₹200) instead.",
      code: curPlan === "own_ai" ? "ALREADY_UNLOCKED" : "UPGRADE_NOT_AVAILABLE",
      plan: curPlan
    });
  }
  if (!spec.requires && PLAN_RANK[curPlan] >= PLAN_RANK[spec.plan]) {
    return res.status(409).json({ error: "This is already unlocked on your account. Nothing to pay.", code: "ALREADY_UNLOCKED", plan: curPlan });
  }
  if (!spec.requires && spec.plan === "own_ai" && curPlan === "at_cost") {
    // Never charge ₹200 to someone who only needs the ₹50 upgrade.
    spec = PLANS.upgrade;
  }
  const receipt = `bv_plan_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;
  const order = await razorpayApi(req, "POST", "/orders", {
    amount: spec.amountPaise,
    currency: "INR",
    receipt,
    notes: { product: spec.product, packId: spec.id, packName: spec.name, plan: spec.plan, uid, userId: uid }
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
    lifetime: true,
    displayInr: spec.displayInr,
    label: spec.label
  });
}

async function handleCreateTopupOrder(req, res, { keyId, testMode, topup }) {
  const uid = await verifiedUid(req);
  if (!uid) return res.status(401).json({ error: "Sign in with Google before adding AI balance.", code: "AUTH_REQUIRED" });
  const db = await getAdminDb(req);
  const cur = db ? await getPlanStatus(db, uid).catch(() => null) : null;
  if (!cur?.atCost) {
    return res.status(403).json({ error: "Unlock Belvoid AI at cost (₹150) or Your own AI (₹200) first. The AI balance is spent at real provider prices.", code: "PLAN_REQUIRED" });
  }
  const receipt = `bv_aib_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;
  const order = await razorpayApi(req, "POST", "/orders", {
    amount: topup.amountPaise,
    currency: "INR",
    receipt,
    notes: { product: AI_BALANCE_PRODUCT, packId: topup.id, packName: topup.label, amountInr: String(topup.amountInr), uid, userId: uid }
  });
  return res.status(200).json({ orderId: order.id, amount: order.amount, currency: order.currency, keyId, testMode, packId: topup.id, kind: "ai_balance", amountInr: topup.amountInr, displayInr: topup.amountInr, label: topup.label });
}

/** Grant the plan for a paid plan order, using only what Razorpay reports. */
async function grantPassFromOrder(req, order, payment) {
  const notes = order.notes || {};
  const spec = planSpecForOrder(notes);
  if (!spec) return { skipped: "not_a_plan_order" };
  if (Number(order.amount) !== spec.amountPaise || String(order.currency || "INR") !== "INR") {
    throw httpError(409, "Order amount does not match the plan price; not granting.");
  }
  const uid = cleanUid(notes.uid || notes.userId);
  if (!uid) throw httpError(409, "Order has no buyer account; not granting.");
  if (payment.order_id !== order.id) throw httpError(409, "Payment does not belong to this order.");
  if (Number(payment.amount) !== spec.amountPaise) throw httpError(409, "Payment amount does not match the plan price.");
  let status = payment.status;
  if (status === "authorized") {
    const captured = await razorpayApi(req, "POST", `/payments/${encodeURIComponent(payment.id)}/capture`, { amount: spec.amountPaise, currency: "INR" });
    status = captured.status;
  }
  if (status !== "captured") return { skipped: `payment_${status || "unknown"}`, uid };
  if (Number(payment.amount_refunded) > 0 || payment.refund_status) return { skipped: "payment_refunded", uid };
  const db = await getAdminDb(req);
  if (!db) throw httpError(503, "Firebase Admin is not configured on Vercel; cannot unlock.");
  const pass = await grantPlan(db, uid, { paymentId: payment.id, orderId: order.id, productId: spec.id });
  return { uid, pass, spec };
}

/** Add a paid AI balance top-up, using only what Razorpay reports. */
async function topupFromOrder(req, order, payment) {
  const notes = order.notes || {};
  const topup = topupFor(notes.packId);
  if (notes.product !== AI_BALANCE_PRODUCT || !topup) return { skipped: "not_a_topup_order" };
  if (Number(order.amount) !== topup.amountPaise || String(order.currency || "INR") !== "INR") throw httpError(409, "Order amount does not match the top-up; not crediting.");
  const uid = cleanUid(notes.uid || notes.userId);
  if (!uid) throw httpError(409, "Order has no buyer account; not crediting.");
  if (payment.order_id !== order.id) throw httpError(409, "Payment does not belong to this order.");
  if (Number(payment.amount) !== topup.amountPaise) throw httpError(409, "Payment amount does not match the top-up.");
  let status = payment.status;
  if (status === "authorized") {
    const captured = await razorpayApi(req, "POST", `/payments/${encodeURIComponent(payment.id)}/capture`, { amount: topup.amountPaise, currency: "INR" });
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
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = body;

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
      pass: { active: result.pass.active, plan: result.pass.plan, ownAi: result.pass.ownAi, atCost: result.pass.atCost, lifetime: true, expiresAt: null },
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
    const payment = paymentEntity && paymentEntity.order_id ? paymentEntity : await razorpayApi(req, "GET", `/payments/${encodeURIComponent(paymentId)}`);
    const order = await razorpayApi(req, "GET", `/orders/${encodeURIComponent(payment.order_id)}`);
    if (isPlanProduct(order.notes?.product) || order.notes?.product === AI_BALANCE_PRODUCT) {
      const passUid = cleanUid(order.notes?.uid || order.notes?.userId);
      if (!passUid) return res.status(200).json({ ok: true, ignored: "no_buyer" });
      const pdb = await getAdminDb(req);
      if (!pdb) throw httpError(503, "Firebase Admin is not configured on Vercel.");
      if (order.notes?.product === AI_BALANCE_PRODUCT) {
        const back = await reverseAiTopUp(pdb, passUid, { paymentId, refundId: refund.id, amountInr: (Number(refund.amount) || 0) / 100 });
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

function resolveAction(req, body) {
  const queryAction = typeof req.query?.action === "string" ? req.query.action.trim().toLowerCase() : "";
  if (queryAction) return queryAction;

  const urlStr = String(req.url || "").toLowerCase();
  if (urlStr.includes("razorpay-webhook")) return "webhook";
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
      res.setHeader("Cache-Control", "public, max-age=300, s-maxage=300");
      return res.status(200).json(packsPayload());
    }

    if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const action = resolveAction(req, body);

    if (
      await enforceRateLimit(req, res, [
        { name: "pay", limit: 30, windowSec: 600 },
        { name: "pay-day", limit: 200, windowSec: 86400 }
      ])
    ) return;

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
      default:
        return res.status(400).json({
          error: `Unsupported action "${action}".`,
          supportedActions: ["create-order", "verify-payment", "webhook", "packs"]
        });
    }
  } catch (err) {
    const status = err.statusCode || err.status || 500;
    if (status >= 500) console.error("[export-payment] Error:", err);
    return res.status(status).json({ error: err.message || "Payment request failed.", code: err.code });
  }
}
