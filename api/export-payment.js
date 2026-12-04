import crypto from "node:crypto";
import { setCors } from "./_lib/cors.js";
import { getAdminDb, resolveVerifiedUid } from "./_lib/firebase-admin.js";
import { CREDIT_PACKS, resolveCreditPack, creditWalletTopUp } from "./_lib/wallet.js";

/**
 * Taxtron AI Video Studio — Consolidated Export & Credit Wallet Payment Router (`/api/export-payment`)
 *
 * Routed transparently via vercel.json rewrites:
 *   - POST /api/create-export-order   -> /api/export-payment?action=create-order
 *   - POST /api/verify-export-payment -> /api/export-payment?action=verify-payment
 *   - POST /api/export-payment        -> action via query/body (`create-order`, `verify-payment`)
 *
 * Supports both legacy 1080p export packs (`single_reel`, `creator_pack`) and
 * Prepaid Credit Wallet packs (`Starter 200`, `Creator 550`, `Studio Pro 1800`, `Agency 5200`).
 */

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

function timingSafeHexEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(a, "hex"), Buffer.from(b, "hex"));
  } catch {
    return false;
  }
}

/**
 * Action: "create-order" (preserves /api/create-export-order contract + supports Prepaid Credit Packs)
 */
async function handleCreateOrder(req, body, res) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return res.status(503).json({
      error: "Razorpay keys are not configured on Vercel yet (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET)."
    });
  }

  const {
    tier = "starter_200",
    packId = "",
    pack = "",
    projectTitle = "Taxtron Studio",
    userId = "guest",
    uid = ""
  } = body;

  const creditPack = resolveCreditPack(packId || pack || tier);
  const selectedTier = creditPack || EXPORT_TIERS[tier];
  const resolvedTierKey = creditPack ? creditPack.id : tier;

  if (!selectedTier) {
    return res.status(400).json({
      error:
        "Invalid credit pack. Use 'starter_200', 'creator_550', 'studio_pro_1800', or 'agency_5200'.",
      supportedCreditPacks: Object.keys(CREDIT_PACKS)
    });
  }

  const receipt = `${creditPack ? "tx_wallet" : "tx_edit"}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const authHeader = "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64");
  const effectiveUid = String(uid || userId || "guest").slice(0, 64);

  const fetchImpl = req._fetchImpl || globalThis.fetch;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);
  let rzpRes;
  try {
    rzpRes = await fetchImpl("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json"
      },
      signal: controller.signal,
      body: JSON.stringify({
        amount: selectedTier.amountPaise,
        currency: "INR",
        receipt,
        notes: {
          tier: resolvedTierKey,
          ...(creditPack
            ? {
                packId: creditPack.id,
                packName: creditPack.name,
                ultraUnlocked: String(Boolean(creditPack.ultraUnlocked))
              }
            : {}),
          credits: String(selectedTier.credits),
          displayInr: String(selectedTier.displayInr),
          projectTitle: String(projectTitle).slice(0, 80),
          userId: effectiveUid,
          product: creditPack ? "taxtron_credit_wallet" : "taxtron_video_studio_pro"
        }
      })
    });
  } catch (fetchErr) {
    if (fetchErr?.name === "AbortError") {
      return res.status(504).json({
        error: "Razorpay order service timed out. Please retry."
      });
    }
    throw fetchErr;
  } finally {
    clearTimeout(timeoutId);
  }

  const data = await rzpRes.json().catch(() => ({}));
  if (!rzpRes.ok) {
    return res.status(rzpRes.status).json({
      error: data?.error?.description || "Failed to create Razorpay order."
    });
  }

  return res.status(200).json({
    orderId: data.id,
    amount: data.amount,
    currency: data.currency,
    keyId,
    tier: resolvedTierKey,
    ...(creditPack
      ? {
          packId: creditPack.id,
          packName: creditPack.name,
          ultraUnlocked: creditPack.ultraUnlocked
        }
      : {}),
    credits: selectedTier.credits,
    displayInr: selectedTier.displayInr,
    label: selectedTier.label
  });
}

/**
 * Action: "verify-payment" (preserves /api/verify-export-payment contract + atomically tops up Credit Wallet)
 */
async function handleVerifyPayment(req, body, res) {
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    return res.status(503).json({
      error: "Razorpay verification secret is not configured on Vercel."
    });
  }

  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    tier = "single_reel",
    packId = "",
    pack = "",
    userId = "guest",
    uid: bodyUid = ""
  } = body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ error: "Missing Razorpay payment verification parameters." });
  }

  const expectedSig = crypto
    .createHmac("sha256", keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (!timingSafeHexEqual(expectedSig, String(razorpay_signature))) {
    return res.status(400).json({ verified: false, error: "Invalid payment signature." });
  }

  const creditPack = resolveCreditPack(packId || pack || tier);

  if (creditPack) {
    const authInfo = await resolveVerifiedUid(req);
    const resolvedUid = authInfo.uid || (String(bodyUid || userId || "").trim().toLowerCase() !== "guest"
      ? String(bodyUid || userId || "").trim().replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128)
      : "");

    if (!resolvedUid) {
      return res.status(400).json({
        verified: false,
        error: "Authenticated user uid is required to credit a prepaid credit pack purchase."
      });
    }

    const db = await getAdminDb(req);
    if (!db) {
      return res.status(503).json({
        verified: false,
        error: "Firebase Admin SDK is not configured on Vercel; unable to credit wallet atomically."
      });
    }

    const walletResult = await creditWalletTopUp(db, resolvedUid, creditPack, {
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id
    });

    const now = Date.now();
    const tokenPayload = {
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      tier: creditPack.id,
      packId: creditPack.id,
      packName: creditPack.name,
      credits: creditPack.credits,
      ultraUnlocked: walletResult.ultraUnlocked,
      amountInr: creditPack.amountInr,
      userId: resolvedUid,
      issuedAt: now,
      expiresAt: now + 1000 * 60 * 60 * 24 * 30
    };

    const signingKey = process.env.EXPORT_TOKEN_SECRET || keySecret;
    const payloadB64 = Buffer.from(JSON.stringify(tokenPayload)).toString("base64url");
    const tokenSig = crypto.createHmac("sha256", signingKey).update(payloadB64).digest("hex");

    return res.status(200).json({
      verified: true,
      tier: creditPack.id,
      packId: creditPack.id,
      packName: creditPack.name,
      credits: creditPack.credits,
      amountInr: creditPack.amountInr,
      ultraUnlocked: walletResult.ultraUnlocked,
      balance: walletResult.balanceAfter,
      lifetimePurchased: walletResult.lifetimePurchased,
      alreadyCredited: Boolean(walletResult.alreadyCredited),
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      exportToken: `${payloadB64}.${tokenSig}`
    });
  }

  const normalizedTier = tier === "creator_pack" ? "creator_pack" : "single_reel";
  const meta = EXPORT_TIERS[normalizedTier];
  const now = Date.now();
  const tokenPayload = {
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    tier: normalizedTier,
    credits: meta.credits,
    amountInr: meta.amountInr,
    userId: String(bodyUid || userId).slice(0, 64),
    issuedAt: now,
    expiresAt: now + 1000 * 60 * 60 * 24 * 30 // 30 days
  };

  const signingKey = process.env.EXPORT_TOKEN_SECRET || keySecret;
  const payloadB64 = Buffer.from(JSON.stringify(tokenPayload)).toString("base64url");
  const tokenSig = crypto.createHmac("sha256", signingKey).update(payloadB64).digest("hex");

  return res.status(200).json({
    verified: true,
    tier: normalizedTier,
    credits: meta.credits,
    amountInr: meta.amountInr,
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    exportToken: `${payloadB64}.${tokenSig}`
  });
}

function resolveAction(req, body) {
  const queryAction = typeof req.query?.action === "string" ? req.query.action.trim().toLowerCase() : "";
  if (queryAction) return queryAction;

  const bodyAction = typeof body.action === "string" ? body.action.trim().toLowerCase() : "";
  if (bodyAction) return bodyAction;

  const urlStr = String(req.url || "").toLowerCase();
  if (urlStr.includes("verify-export-payment")) return "verify-payment";
  if (urlStr.includes("create-export-order")) return "create-order";

  if (body.razorpay_order_id || body.razorpay_payment_id || body.razorpay_signature) {
    return "verify-payment";
  }
  return "create-order";
}

export default async function handler(req, res) {
  setCors(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const body = req.body || {};
    const action = resolveAction(req, body);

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
          error: `Unsupported export-payment action "${action}".`,
          supportedActions: ["create-order", "verify-payment"]
        });
    }
  } catch (err) {
    console.error("[export-payment] Error:", err);
    return res.status(err.statusCode || err.status || 500).json({
      error: "Export payment request failed: " + err.message
    });
  }
}
