/**
 * Taxtron AI Video Studio — AI Image, B-Roll, Thumbnail & Sticker Generator
 * Models: nano-banana-2.1 -> gemini-3-pro-image -> gemini-2.5-flash-image (via GEMINI_API_KEY)
 */

const IMAGE_MODELS = [
  "nano-banana-2.1",
  "gemini-3-pro-image",
  "gemini-2.5-flash-image",
  "gemini-2.0-flash-exp-image-generation"
];

const KEN_BURNS_PRESETS = ["zoom_in", "zoom_out", "pan_left", "pan_right", "parallax_float"];

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

export const config = {
  maxDuration: 45
};

export default async function handler(req, res) {
  setCors(res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const apiKey = (process.env.GEMINI_API_KEY || "").trim();
    if (!apiKey) {
      return res.status(503).json({ error: "GEMINI_API_KEY is not configured on Vercel." });
    }

    const {
      prompt = "",
      assetType = "broll",
      aspectRatio = "9:16",
      kenBurns = "zoom_in"
    } = req.body || {};

    const cleanPrompt = String(prompt || "").trim().slice(0, 600);
    if (!cleanPrompt) {
      return res.status(400).json({ error: "Describe the B-roll image, background plate, or sticker to generate." });
    }

    const ratioGuide =
      aspectRatio === "16:9"
        ? "16:9 widescreen cinematic framing"
        : aspectRatio === "1:1"
        ? "1:1 square framing"
        : "9:16 vertical short-form Reels framing";

    const styleDirective =
      assetType === "sticker"
        ? "Clean isolated graphic sticker badge with bold high-contrast edges, studio lighting, centered composition."
        : assetType === "thumbnail"
        ? "Ultra-crisp high-CTR YouTube/Reels cover visual, dramatic studio lighting, clean negative space for title text, zero garbled letters."
        : "Cinematic editorial B-roll photograph, crisp depth of field, rich dynamic range, clean framing with zero watermark or text artifacts.";

    const fullPrompt = `${cleanPrompt}. Format: ${ratioGuide}. Style: ${styleDirective}`;

    let lastError = null;
    for (const modelName of IMAGE_MODELS) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const apiRes = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
            generationConfig: {
              responseModalities: ["IMAGE", "TEXT"]
            }
          })
        });

        const data = await apiRes.json().catch(() => ({}));
        if (!apiRes.ok) {
          lastError = new Error(data?.error?.message || `Image model ${modelName} returned HTTP ${apiRes.status}`);
          continue;
        }

        const parts = data?.candidates?.[0]?.content?.parts || [];
        const imgPart = parts.find((p) => p?.inlineData?.data && /^image\//i.test(p.inlineData.mimeType || ""));
        if (!imgPart) {
          lastError = new Error(`Model ${modelName} returned no image payload.`);
          continue;
        }

        const safeMotion = KEN_BURNS_PRESETS.includes(kenBurns) ? kenBurns : "zoom_in";
        return res.status(200).json({
          ok: true,
          model: modelName,
          assetType,
          aspectRatio,
          kenBurns: safeMotion,
          mimeType: imgPart.inlineData.mimeType,
          imageBase64: imgPart.inlineData.data
        });
      } catch (err) {
        lastError = err;
      }
    }

    return res.status(502).json({
      error: lastError ? lastError.message : "Image generation models are currently unavailable."
    });
  } catch (err) {
    console.error("[generate-broll] Error:", err);
    return res.status(500).json({ error: "B-roll image generation failed: " + err.message });
  }
}
