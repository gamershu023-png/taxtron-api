const EXPORT_TIERS = {
  single_reel: {
    amountPaise: 5000,
    displayInr: 50,
    credits: 1,
    label: "Single Pro Export — Cloud 1080p 60fps MP4 (1 Credit)"
  },
  creator_pack: {
    amountPaise: 19900,
    displayInr: 199,
    credits: 5,
    label: "Creator Pack — 5 Cloud 1080p 60fps Exports (5 Credits)"
  }
};

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

export default async function handler(req, res) {
  setCors(res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return res.status(503).json({
        error: "Razorpay keys are not configured on Vercel yet (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET)."
      });
    }

    const { tier = "single_reel", projectTitle = "Taxtron Reel", userId = "guest" } = req.body || {};
    const selectedTier = EXPORT_TIERS[tier];
    if (!selectedTier) {
      return res.status(400).json({
        error: "Invalid export tier. Use 'single_reel' (₹50) or 'creator_pack' (₹199)."
      });
    }

    const receipt = `tx_edit_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const authHeader = "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64");

    const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        amount: selectedTier.amountPaise,
        currency: "INR",
        receipt,
        notes: {
          tier,
          credits: String(selectedTier.credits),
          displayInr: String(selectedTier.displayInr),
          projectTitle: String(projectTitle).slice(0, 80),
          userId: String(userId).slice(0, 64),
          product: "taxtron_video_studio_pro"
        }
      })
    });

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
      tier,
      credits: selectedTier.credits,
      displayInr: selectedTier.displayInr,
      label: selectedTier.label
    });
  } catch (err) {
    console.error("[create-export-order] Error:", err);
    return res.status(500).json({ error: "Payment order creation failed: " + err.message });
  }
}
