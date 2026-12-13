import crypto from "node:crypto";
import { getAgentModelChain, getAgentGenerationConfig } from "../lib/gemini-models.js";
import { setCors } from "./_lib/cors.js";
import { getAdminDb, resolveVerifiedUid } from "./_lib/firebase-admin.js";
import { enforceRateLimit } from "./_lib/security.js";
import { searchMedia, resolveMediaLink } from "./_lib/media-finder.js";

const ADMIN_UID = "VxlPIeqMleUaw0cXuFM9TBbuhqt2";

/** Pro AI images cost GPU time: check the signed-in user's real balance on the server. */
async function hasServerVerifiedProCredits(req, uid) {
  if (!uid) return false;
  if (uid === ADMIN_UID) return true;
  const db = await getAdminDb(req);
  if (!db) return false;
  const [walletSnap, userSnap] = await Promise.all([
    db.doc(`users/${uid}/wallet/main`).get(),
    db.doc(`users/${uid}`).get()
  ]);
  const balance = walletSnap && walletSnap.exists ? Number(walletSnap.data()?.balance) || 0 : 0;
  // Old per-export credits only count when the server recorded a real purchase (lastPaymentId is
  // server-only in firestore.rules). The browser could otherwise move 5 made-up "guest" credits in.
  const u = userSnap && userSnap.exists ? userSnap.data() || {} : {};
  const legacy = u.lastPaymentId ? Number(u.videoExportCredits) || 0 : 0;
  return balance > 0 || legacy > 0;
}

/**
 * Taxtron AI Video Studio — Consolidated B-Roll & Stock Visuals Router (`/api/broll`)
 *
 * Routed transparently via vercel.json rewrites:
 *   - POST /api/generate-broll -> /api/broll?action=generate
 *   - POST /api/stock-broll    -> /api/broll?action=stock
 *   - POST /api/broll          -> action via query/body (`generate`, `stock`, or future extensible actions)
 *
 * Uses centralized Agent 4 Tier 1 config (`gemini-3.5-flash-lite` -> `gemini-3.1-flash-lite`, zero thinking budget).
 * NEVER calls paid-only Gemini image models.
 */

const KEN_BURNS_PRESETS = ["zoom_in", "zoom_out", "pan_left", "pan_right", "parallax_float"];
const STOCK_CACHE = new Map();
const STOCK_CACHE_TTL_MS = 1000 * 60 * 30;
const STOCK_CACHE_MAX = 200;

export const config = {
  maxDuration: 35
};

async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
}

function getCache(key) {
  const entry = STOCK_CACHE.get(key);
  if (!entry) return null;
  if (Date.now() - entry.at > STOCK_CACHE_TTL_MS) {
    STOCK_CACHE.delete(key);
    return null;
  }
  return entry.value;
}

function setCache(key, value) {
  if (STOCK_CACHE.size >= STOCK_CACHE_MAX) {
    const oldest = STOCK_CACHE.keys().next().value;
    if (oldest) STOCK_CACHE.delete(oldest);
  }
  STOCK_CACHE.set(key, { at: Date.now(), value });
}

function cleanFallbackKeywords(raw, maxWords = 4) {
  const stop = new Set([
    "a", "an", "the", "and", "for", "with", "that", "this", "from", "your", "into", "about",
    "of", "in", "on", "to", "have", "will", "make", "more", "some", "very", "just", "like",
    "what", "when", "shot", "cinematic", "reel", "video", "clip", "broll", "image", "photo", "background"
  ]);
  const words = String(raw || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stop.has(w));
  return words.slice(0, maxWords).join(" ") || "modern studio workspace";
}

async function extractKeywordsFree(promptText, maxWords = 4) {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  const fallback = cleanFallbackKeywords(promptText, maxWords);
  if (!apiKey) return fallback;

  const cacheKey = "kw:" + crypto.createHash("sha256").update(String(promptText)).digest("hex").slice(0, 16);
  const cached = getCache(cacheKey);
  if (cached) return cached;

  const keywordModels = getAgentModelChain("agent4");
  for (const modelName of keywordModels) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetchWithTimeout(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Extract 2 to ${maxWords} crisp English visual stock-photo search keywords for this video scene. Return ONLY plain keywords separated by spaces, no punctuation or quotes.\nScene: ${String(promptText).slice(0, 260)}`
                }
              ]
            }
          ],
          generationConfig: getAgentGenerationConfig("agent4", { temperature: 0.1, maxOutputTokens: 24 }, modelName)
        })
      }, 8000);
      if (!res.ok) continue;
      const data = await res.json().catch(() => ({}));
      const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const kw = String(txt)
        .replace(/[^a-zA-Z0-9\s]/g, " ")
        .trim()
        .split(/\s+/)
        .slice(0, maxWords)
        .join(" ");
      if (kw.length >= 3) {
        setCache(cacheKey, kw);
        return kw;
      }
    } catch {
      // Try next Gemini Free Tier model
    }
  }
  return fallback;
}

async function searchPexels(query, aspectRatio, pageOffset = 1) {
  const key = (process.env.PEXELS_API_KEY || "").trim();
  if (!key) return null;
  try {
    const orientation = aspectRatio === "16:9" ? "landscape" : aspectRatio === "1:1" ? "square" : "portrait";
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&orientation=${orientation}&per_page=4&page=${pageOffset}`;
    const res = await fetchWithTimeout(url, { headers: { Authorization: key } }, 8000);
    if (!res.ok) return null;
    const data = await res.json().catch(() => ({}));
    const photo = Array.isArray(data.photos) && data.photos[0];
    if (!photo || !photo.src) return null;
    return {
      imageUrl: photo.src.large2x || photo.src.large || photo.src.original,
      thumbnailUrl: photo.src.medium || photo.src.small || photo.src.large,
      source: "pexels",
      sourceLabel: "Pexels (Royalty-Free)",
      attribution: photo.photographer ? `Photo by ${photo.photographer} on Pexels` : "Pexels Free Stock",
      width: photo.width || 1080,
      height: photo.height || 1920
    };
  } catch {
    return null;
  }
}

async function searchPixabay(query, aspectRatio) {
  const key = (process.env.PIXABAY_API_KEY || "").trim();
  if (!key) return null;
  try {
    const orientation = aspectRatio === "16:9" ? "horizontal" : "vertical";
    const url = `https://pixabay.com/api/?key=${encodeURIComponent(key)}&q=${encodeURIComponent(query)}&image_type=photo&orientation=${orientation}&safesearch=true&per_page=5`;
    const res = await fetchWithTimeout(url, {}, 8000);
    if (!res.ok) return null;
    const data = await res.json().catch(() => ({}));
    const hit = Array.isArray(data.hits) && data.hits[0];
    if (!hit || !hit.largeImageURL) return null;
    return {
      imageUrl: hit.largeImageURL,
      thumbnailUrl: hit.webformatURL || hit.previewURL || hit.largeImageURL,
      source: "pixabay",
      sourceLabel: "Pixabay (Royalty-Free)",
      attribution: hit.user ? `Photo by ${hit.user} on Pixabay` : "Pixabay Free Stock",
      width: hit.imageWidth || 1280,
      height: hit.imageHeight || 720
    };
  } catch {
    return null;
  }
}

async function searchWikimedia(query) {
  try {
    const url =
      `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6` +
      `&gsrsearch=${encodeURIComponent(query + " filetype:bitmap")}&gsrlimit=8&prop=imageinfo` +
      `&iiprop=url|size|mime&iiurlwidth=1280&format=json&origin=*`;
    const res = await fetchWithTimeout(url, {
      headers: { "User-Agent": "TaxtronAIStudio/1.0 (https://belvoid.com/edit)" }
    }, 8000);
    if (!res.ok) return null;
    const data = await res.json().catch(() => ({}));
    const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
    for (const p of pages) {
      const info = Array.isArray(p?.imageinfo) ? p.imageinfo[0] : null;
      if (!info) continue;
      const mime = String(info.mime || "");
      if (!/^image\/(jpeg|png|webp)$/i.test(mime)) continue;
      const imgUrl = info.thumburl || info.url;
      if (!imgUrl) continue;
      return {
        imageUrl: imgUrl,
        thumbnailUrl: imgUrl,
        source: "wikimedia",
        sourceLabel: "Wikimedia Commons (Free)",
        attribution: p.title ? String(p.title).replace(/^File:/, "") : "Wikimedia Commons (CC / Public Domain)",
        width: info.thumbwidth || info.width || 1280,
        height: info.thumbheight || info.height || 720
      };
    }
    return null;
  } catch {
    return null;
  }
}

async function resolveFreeStockPhoto(sceneText, aspectRatio, seedIdx = 0) {
  const keywords = await extractKeywordsFree(sceneText, 4);
  const cacheKey = `stock:${aspectRatio}:${keywords.toLowerCase()}`;
  const cached = getCache(cacheKey);
  if (cached) return { ...cached, keywords, cached: true };

  let hit =
    (await searchPexels(keywords, aspectRatio, 1 + (seedIdx % 2))) ||
    (await searchPixabay(keywords, aspectRatio)) ||
    (await searchWikimedia(keywords));

  if (!hit) {
    const broader = keywords.split(/\s+/)[0] || "architecture";
    hit =
      (await searchPexels(broader, aspectRatio, 1)) ||
      (await searchPixabay(broader, aspectRatio)) ||
      (await searchWikimedia(broader));
  }

  if (!hit) return null;
  setCache(cacheKey, hit);
  return { ...hit, keywords, cached: false };
}

/**
 * Action: "stock" (preserves /api/stock-broll single & multi-scene auto-place contract)
 */
async function handleStockAction(body, res) {
  const aspectRatio = String(body.aspectRatio || "9:16");
  const defaultMotion = String(body.kenBurns || "zoom_in");
  const scenes = Array.isArray(body.scenes) ? body.scenes.slice(0, 4) : [];

  if (scenes.length > 0) {
    const motions = ["zoom_in", "pan_right", "zoom_out", "pan_left", "parallax_float"];
    const items = [];
    for (let i = 0; i < scenes.length; i++) {
      const sc = scenes[i] || {};
      const scPrompt = String(sc.prompt || sc.text || "").trim();
      if (!scPrompt) continue;
      const found = await resolveFreeStockPhoto(scPrompt, aspectRatio, i);
      if (!found) continue;
      const startSec = Math.max(0, Number(sc.startSec) || i * 3.5);
      const endSec = Math.max(startSec + 1.2, Number(sc.endSec) || startSec + 2.6);
      items.push({
        imageUrl: found.imageUrl,
        thumbnailUrl: found.thumbnailUrl,
        source: found.source,
        attribution: found.attribution,
        width: found.width,
        height: found.height,
        keywords: found.keywords,
        cached: found.cached,
        prompt: scPrompt.slice(0, 120),
        startSec: Number(startSec.toFixed(2)),
        endSec: Number(endSec.toFixed(2)),
        kenBurns: String(sc.kenBurns || motions[i % motions.length]),
        layerMode: "fullscreen",
        opacity: 1.0
      });
    }
    return res.status(200).json({
      ok: true,
      mode: "stock_auto_place",
      count: items.length,
      items
    });
  }

  const prompt = String(body.prompt || "").trim();
  if (!prompt) {
    return res.status(400).json({ error: "Provide `prompt` or `scenes` to search free stock B-roll." });
  }

  const found = await resolveFreeStockPhoto(prompt, aspectRatio, 0);
  if (!found) {
    return res.status(404).json({
      error: "No matching free stock image found for that prompt. Try simpler English visual nouns (e.g. 'city skyline night')."
    });
  }

  return res.status(200).json({
    ok: true,
    mode: "stock",
    imageUrl: found.imageUrl,
    thumbnailUrl: found.thumbnailUrl,
    source: found.source,
    attribution: found.attribution,
    width: found.width,
    height: found.height,
    keywords: found.keywords,
    cached: found.cached,
    kenBurns: defaultMotion,
    layerMode: "fullscreen"
  });
}

/**
 * Action: "generate" (preserves /api/generate-broll dual-mode pro_ai + free stock contract)
 */
async function handleGenerateAction(req, body, res) {
  const {
    mode = "stock",
    prompt = "",
    assetType = "broll",
    aspectRatio = "9:16",
    kenBurns = "zoom_in",
  } = body;

  const cleanPrompt = String(prompt || "").trim().slice(0, 400);
  if (!cleanPrompt) {
    return res.status(400).json({ error: "Describe the B-roll image, background plate, or thumbnail first." });
  }

  const safeMotion = KEN_BURNS_PRESETS.includes(kenBurns) ? kenBurns : "zoom_in";

  let verifiedUid = "";
  if (mode === "pro_ai") {
    try {
      verifiedUid = (await resolveVerifiedUid(req)).uid;
    } catch {
      verifiedUid = "";
    }
    if (!verifiedUid) {
      return res.status(401).json({ error: "Sign in to use Pro AI images, or use Instant Free Stock mode for $0." });
    }
    if (
      await enforceRateLimit(req, res, [
        { name: "broll-pro", key: `uid:${verifiedUid}`, limit: 20, windowSec: 3600 },
        { name: "broll-pro-day", key: `uid:${verifiedUid}`, limit: 60, windowSec: 86400 }
      ])
    ) return;
    if (!(await hasServerVerifiedProCredits(req, verifiedUid).catch(() => false))) {
      return res.status(403).json({
        error: "AI images need credits or a Belvoid AI plan (belvoid.com/pricing). Free stock mode costs nothing."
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
        const mRes = await fetchWithTimeout(brollWebhook, {
          method: "POST",
          headers,
          body: JSON.stringify({
            userId: verifiedUid,
            prompt: cleanPrompt,
            assetType,
            aspectRatio,
            webhookSecret: process.env.MODAL_WEBHOOK_SECRET || ""
          })
        }, 18000);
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
        console.warn("[broll:generate] Modal T4 fallback to free stock:", modalErr.message);
      }
    }
  }

  const stock = await resolveFreeStockPhoto(cleanPrompt, aspectRatio, 0);
  if (!stock) {
    const fallbackKw = cleanFallbackKeywords(cleanPrompt, 3);
    return res.status(404).json({
      error: `No free stock photos matched "${fallbackKw}". Try simpler visual keywords (e.g. "city skyline night" or "office laptop").`
    });
  }

  return res.status(200).json({
    ok: true,
    mode: "stock",
    model: "free-stock-ken-burns",
    keywords: stock.keywords,
    assetType,
    aspectRatio,
    kenBurns: safeMotion,
    imageUrl: stock.imageUrl,
    source: stock.sourceLabel || stock.source,
    attribution: stock.attribution
  });
}

/**
 * Action: "search" (POST /api/media-search) — Media Finder: free pictures, clips and music from
 * Pexels / Pixabay (server keys) + Openverse + Wikimedia, with licence and credit for each item.
 */
async function handleSearchAction(req, body, res) {
  if (
    await enforceRateLimit(req, res, [
      { name: "media-search", limit: 40, windowSec: 300 },
      { name: "media-search-day", limit: 600, windowSec: 86400 }
    ])
  ) return;
  // A sentence instead of search words (e.g. a Hindi line from the transcript): turn it into 2-3
  // English picture words with the free Gemini Flash-Lite helper this file already uses.
  let input = body;
  if (!String(body.q || "").trim() && String(body.scene || "").trim()) {
    input = { ...body, q: await extractKeywordsFree(String(body.scene).slice(0, 300), 3) };
  }
  const out = await searchMedia(input, { fetchImpl: req._fetch || globalThis.fetch, env: req._env || process.env });
  if (!out.ok) return res.status(400).json(out);
  res.setHeader("Cache-Control", "private, max-age=300");
  return res.status(200).json(out);
}

/**
 * Action: "resolve" (POST /api/media-resolve) — "Paste a link". Signed-in users only. Checks the
 * link with the SSRF guard and returns the direct media address. Never returns file bytes.
 */
async function handleResolveAction(req, body, res) {
  let uid = "";
  try {
    uid = (await resolveVerifiedUid(req)).uid;
  } catch {
    uid = "";
  }
  if (!uid) return res.status(401).json({ error: "Sign in to add pictures or videos from a link.", code: "SIGN_IN" });
  if (
    await enforceRateLimit(req, res, [
      { name: "media-resolve", key: `uid:${uid}`, limit: 30, windowSec: 600 },
      { name: "media-resolve-day", key: `uid:${uid}`, limit: 200, windowSec: 86400 }
    ])
  ) return;
  const out = await resolveMediaLink(String(body.url || "").slice(0, 2048), { lookup: req._lookup, requestImpl: req._request });
  return res.status(out.ok ? 200 : 422).json(out);
}

function resolveAction(req, body) {
  const queryAction = typeof req.query?.action === "string" ? req.query.action.trim().toLowerCase() : "";
  if (queryAction) return queryAction;

  const bodyAction = typeof body.action === "string" ? body.action.trim().toLowerCase() : "";
  if (bodyAction) return bodyAction;

  const urlStr = String(req.url || "").toLowerCase();
  if (urlStr.includes("media-search")) return "search";
  if (urlStr.includes("media-resolve")) return "resolve";
  if (urlStr.includes("stock-broll")) return "stock";
  if (urlStr.includes("generate-broll")) return "generate";

  if (Array.isArray(body.scenes) && body.scenes.length > 0) return "stock";
  if (body.mode === "pro_ai") return "generate";
  return "generate";
}

export default async function handler(req, res) {
  setCors(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const body = req.body || {};
    const action = resolveAction(req, body);

    if (
      await enforceRateLimit(req, res, [
        { name: "broll", limit: 60, windowSec: 600 },
        { name: "broll-day", limit: 400, windowSec: 86400 }
      ])
    ) return;

    switch (action) {
      case "stock":
      case "stock-broll":
        return await handleStockAction(body, res);

      case "search":
      case "media-search":
        return await handleSearchAction(req, body, res);

      case "resolve":
      case "media-resolve":
        return await handleResolveAction(req, body, res);

      case "generate":
      case "generate-broll":
        return await handleGenerateAction(req, body, res);

      default:
        return res.status(400).json({
          error: `Unsupported broll action "${action}".`,
          supportedActions: ["generate", "stock", "search", "resolve"]
        });
    }
  } catch (err) {
    console.error("[broll] Error:", err);
    return res.status(500).json({ error: "B-roll request failed. Please try again." });
  }
}
