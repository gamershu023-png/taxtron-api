import crypto from "node:crypto";

const TIER_CREDITS = {
  single_reel: 1,
  creator_pack: 5
};

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function timingSafeHexEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(a, "hex"), Buffer.from(b, "hex"));
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  setCors(res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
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
      userId = "guest"
    } = req.body || {};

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

    const credits = TIER_CREDITS[tier] || 1;
    const now = Date.now();
    const tokenPayload = {
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      tier,
      credits,
      userId: String(userId).slice(0, 64),
      issuedAt: now,
      expiresAt: now + 1000 * 60 * 60 * 24 * 30 // 30 days
    };

    const signingKey = process.env.EXPORT_TOKEN_SECRET || keySecret;
    const payloadB64 = Buffer.from(JSON.stringify(tokenPayload)).toString("base64url");
    const tokenSig = crypto.createHmac("sha256", signingKey).update(payloadB64).digest("hex");

    return res.status(200).json({
      verified: true,
      tier,
      credits,
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      exportToken: `${payloadB64}.${tokenSig}`
    });
  } catch (err) {
    console.error("[verify-export-payment] Error:", err);
    return res.status(500).json({ verified: false, error: "Payment verification error: " + err.message });
  }
}
