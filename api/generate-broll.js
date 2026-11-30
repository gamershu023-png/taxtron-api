/**
 * Taxtron AI Video Studio — Sustainable Dual-Mode B-Roll & Thumbnail Generator
 *
 * Mode 1: "stock" (Instant Free Mode — $0 compute)
 *   Uses Gemini Free Tier (`gemini-3.5-flash-lite` -> `gemini-3.1-flash-lite`) for crisp search keywords,
 *   then fetches royalty-free HD photos via Pexels / Pixabay (if configured) or Wikimedia Commons (no key needed).
 *
 * Mode 2: "pro_ai" (Pro AI Image Mode — gated to 1080p Pro credit holders)
 *   Calls Modal T4 worker (`SDXL-Turbo`, 4 steps, ~1.5s = ~$0.0003/image) cached on Modal Volume,
 *   saving generated B-roll/thumbnails to Firebase Storage `edit-assets/{uid}/` with 7-day auto-cleanup.
 *
 * NEVER calls paid-only Gemini image models.
 */

const FREE_KEYWORD_MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
const KEN_BURNS_PRESETS = ["zoom_in", "zoom_out", "pan_left", "pan_right", "parallax_float"];

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

function fallbackExtractKeywords(prompt) {
  const stop = new Set(["a", "an", "the", "with", "for", "and", "of", "in", "on", "to", "shot", "cinematic", "video", "broll", "image", "photo", "background"]);
  const words = String(prompt || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !stop.has(w));
  return words.slice(0, 3).join(" ") || "modern studio desk";
}

async function extractSceneKeywordsFree(prompt) {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) return fallbackExtractKeywords(prompt);

  for (const modelName of FREE_KEYWORD_MODELS) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Extract 2 to 3 clean stock-photo search keywords (plain English, no punctuation) for this video B-roll request: "${String(prompt).slice(0, 200)}"`
                }
              ]
            }
          ],
          generationConfig: { temperature: 0.1, maxOutputTokens: 24 }
        })
      });
      if (!res.ok) continue;
      const data = await res.json().catch(() => ({}));
      const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const clean = txt.replace(/[^a-zA-Z0-9\s]/g, " ").trim().split(/\s+/).slice(0, 4).join(" ");
      if (clean.length >= 3) return clean;
    } catch {
      // try next free model
    }
  }
  return fallbackExtractKeywords(prompt);
}

async function searchFreeStockPhoto(keywords, aspectRatio) {
  // 1. Pexels Free API (if PEXELS_API_KEY configured)
  const pexelsKey = (process.env.PEXELS_API_KEY || "").trim();
  if (pexelsKey) {
    try {
      const orientation = aspectRatio === "16:9" ? "landscape" : aspectRatio === "1:1" ? "square" : "portrait";
      const r = await fetch(
        `https://api.pexels.com/v1/search?query=${encodeURIComponent(keywords)}&orientation=${orientation}&per_page=4`,
        { headers: { Authorization: pexelsKey } }
      );
      if (r.ok) {
        const d = await r.json().catch(() => ({}));
        const photo = Array.isArray(d.photos) ? d.photos[0] : null;
        if (photo?.src?.large2x || photo?.src?.large) {
          return {
            imageUrl: photo.src.large2x || photo.src.large,
            source: "Pexels (Royalty-Free)",
            attribution: photo.photographer ? `Photo by ${photo.photographer} on Pexels` : "Pexels"
          };
        }
      }
    } catch {
      // fall through
    }
  }

  // 2. Pixabay Free API (if PIXABAY_API_KEY configured)
  const pixabayKey = (process.env.PIXABAY_API_KEY || "").trim();
  if (pixabayKey) {
    try {
      const orient = aspectRatio === "16:9" ? "horizontal" : "vertical";
      const r = await fetch(
        `https://pixabay.com/api/?key=${encodeURIComponent(pixabayKey)}&q=${encodeURIComponent(keywords)}&image_type=photo&orientation=${orient}&safesearch=true&per_page=4`
      );
      if (r.ok) {
        const d = await r.json().catch(() => ({}));
        const hit = Array.isArray(d.hits) ? d.hits[0] : null;
        if (hit?.largeImageURL) {
          return {
            imageUrl: hit.largeImageURL,
            source: "Pixabay (Royalty-Free)",
            attribution: hit.user ? `Photo by ${hit.user} on Pixabay` : "Pixabay"
          };
        }
      }
    } catch {
      // fall through
    }
  }

  // 3. Wikimedia Commons Public API ($0, zero API key required)
  const wikiUrl =
    `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(keywords + " filetype:bitmap")}&gsrlimit=8&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=1280&format=json&origin=*`;
  const wRes = await fetch(wikiUrl, {
    headers: { "User-Agent": "TaxtronVideoStudio/1.0 (https://taxtron.in/edit)" }
  });
  if (wRes.ok) {
    const wData = await wRes.json().catch(() => ({}));
    const pages = Object.values(wData?.query?.pages || {});
    for (const pg of pages) {
      const info = Array.isArray(pg?.imageinfo) ? pg.imageinfo[0] : null;
      if (info && /^image\/(jpeg|png|webp)$/i.test(info.mime || "") && (info.thumburl || info.url)) {
        return {
          imageUrl: info.thumburl || info.url,
          source: "Wikimedia Commons (Free)",
          attribution: pg.title ? String(pg.title).replace(/^File:/, "") : "Wikimedia Commons"
        };
      }
    }
  }

  return null;
}

export const config = {
  maxDuration: 35
};

export default async function handler(req, res) {
  setCors(res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const {
      mode = "stock",
      prompt = "",
      assetType = "broll",
      aspectRatio = "9:16",
      kenBurns = "zoom_in",
      userId = "guest",
      hasProCredits = false
    } = req.body || {};

    const cleanPrompt = String(prompt || "").trim().slice(0, 400);
    if (!cleanPrompt) {
      return res.status(400).json({ error: "Describe the B-roll image, background plate, or thumbnail first." });
    }

    const safeMotion = KEN_BURNS_PRESETS.includes(kenBurns) ? kenBurns : "zoom_in";

    // Mode 2: Pro AI Image via Modal T4 SDXL-Turbo (~$0.0003/image, gated to Pro credit holders)
    if (mode === "pro_ai") {
      if (!hasProCredits) {
        return res.status(403).json({
          error: "Pro AI Image generation (Modal T4 SDXL-Turbo) requires at least 1 Pro credit (₹50/₹199). Use Instant Free Stock mode for $0!"
        });
      }

      const brollWebhook =
        (process.env.MODAL_BROLL_WEBHOOK_URL || "").trim() ||
        ((process.env.MODAL_WEBHOOK_URL || "").trim().includes("trigger-render")
          ? process.env.MODAL_WEBHOOK_URL.trim().replace("trigger-render", "generate-pro-broll-image")
          : "");

      if (brollWebhook) {
        try {
          const headers = { "Content-Type": "application/json" };
          if (process.env.MODAL_WEBHOOK_SECRET) {
            headers["X-Taxtron-Webhook-Secret"] = process.env.MODAL_WEBHOOK_SECRET;
          }
          const mRes = await fetch(brollWebhook, {
            method: "POST",
            headers,
            body: JSON.stringify({
              userId: String(userId).slice(0, 64),
              prompt: cleanPrompt,
              assetType,
              aspectRatio,
              webhookSecret: process.env.MODAL_WEBHOOK_SECRET || ""
            })
          });
          const mData = await mRes.json().catch(() => ({}));
          if (mRes.ok && mData.ok && (mData.downloadUrl || mData.imageBase64)) {
            return res.status(200).json({
              ok: true,
              mode: "pro_ai",
              model: mData.model || "sdxl-turbo-modal-t4",
              assetType,
              aspectRatio,
              kenBurns: safeMotion,
              imageUrl: mData.downloadUrl || "",
              storagePath: mData.storagePath || "",
              imageBase64: mData.imageBase64 || "",
              mimeType: "image/png"
            });
          }
        } catch (modalErr) {
          console.warn("[generate-broll] Modal T4 fallback to free stock:", modalErr.message);
        }
      }
      // Graceful fallback to Free Stock if Modal endpoint isn't deployed yet
    }

    // Mode 1: Instant Free Stock ($0 compute)
    const keywords = await extractSceneKeywordsFree(cleanPrompt);
    const stock = await searchFreeStockPhoto(keywords, aspectRatio);
    if (!stock) {
      return res.status(404).json({
        error: `No free stock photos matched "${keywords}". Try simpler visual keywords (e.g. "city skyline night" or "office laptop").`
      });
    }

    return res.status(200).json({
      ok: true,
      mode: "stock",
      model: "free-stock-ken-burns",
      keywords,
      assetType,
      aspectRatio,
      kenBurns: safeMotion,
      imageUrl: stock.imageUrl,
      source: stock.source,
      attribution: stock.attribution
    });
  } catch (err) {
    console.error("[generate-broll] Error:", err);
    return res.status(500).json({ error: "B-roll lookup failed: " + err.message });
  }
}
