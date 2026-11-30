import crypto from "node:crypto";
import { GoogleGenerativeAI } from "@google/generative-ai";

const FREE_KEYWORD_MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
const STOCK_CACHE = new Map();
const STOCK_CACHE_TTL_MS = 1000 * 60 * 30;
const STOCK_CACHE_MAX = 200;

export const config = {
  maxDuration: 30
};

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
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

function cleanFallbackKeywords(raw) {
  const stop = new Set([
    "the", "and", "for", "with", "that", "this", "from", "your", "into", "about",
    "have", "will", "make", "more", "some", "very", "just", "like", "what", "when",
    "reel", "video", "clip", "broll", "image", "photo", "background"
  ]);
  const words = String(raw || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stop.has(w));
  return words.slice(0, 4).join(" ") || "modern studio workspace";
}

async function extractKeywordsGemini(promptText) {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  const fallback = cleanFallbackKeywords(promptText);
  if (!apiKey) return fallback;

  const cacheKey = "kw:" + crypto.createHash("sha256").update(promptText).digest("hex").slice(0, 16);
  const cached = getCache(cacheKey);
  if (cached) return cached;

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    for (const modelName of FREE_KEYWORD_MODELS) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent(
          `Extract 2 to 4 crisp English visual stock-photo search keywords for this video scene. Return ONLY the plain keywords separated by spaces, no punctuation or quotes.\nScene: ${promptText.slice(0, 260)}`
        );
        const kw = String(result.response.text() || "")
          .replace(/[^a-zA-Z0-9\s]/g, " ")
          .trim()
          .split(/\s+/)
          .slice(0, 4)
          .join(" ");
        if (kw) {
          setCache(cacheKey, kw);
          return kw;
        }
      } catch (err) {
        if (err?.status !== 429 && err?.status !== 503) break;
      }
    }
  } catch {
    // Graceful fallback to deterministic keyword extraction
  }
  return fallback;
}

async function searchPexels(query, aspectRatio, pageOffset = 1) {
  const key = (process.env.PEXELS_API_KEY || "").trim();
  if (!key) return null;
  const orientation = aspectRatio === "16:9" ? "landscape" : aspectRatio === "1:1" ? "square" : "portrait";
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&orientation=${orientation}&per_page=4&page=${pageOffset}`;
  const res = await fetch(url, { headers: { Authorization: key } });
  if (!res.ok) return null;
  const data = await res.json().catch(() => ({}));
  const photo = Array.isArray(data.photos) && data.photos[0];
  if (!photo || !photo.src) return null;
  return {
    imageUrl: photo.src.large2x || photo.src.large || photo.src.original,
    thumbnailUrl: photo.src.medium || photo.src.small || photo.src.large,
    source: "pexels",
    attribution: photo.photographer ? `Photo by ${photo.photographer} on Pexels` : "Pexels Free Stock",
    width: photo.width || 1080,
    height: photo.height || 1920
  };
}

async function searchPixabay(query, aspectRatio) {
  const key = (process.env.PIXABAY_API_KEY || "").trim();
  if (!key) return null;
  const orientation = aspectRatio === "16:9" ? "horizontal" : "vertical";
  const url = `https://pixabay.com/api/?key=${encodeURIComponent(key)}&q=${encodeURIComponent(query)}&image_type=photo&orientation=${orientation}&safesearch=true&per_page=5`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json().catch(() => ({}));
  const hit = Array.isArray(data.hits) && data.hits[0];
  if (!hit || !hit.largeImageURL) return null;
  return {
    imageUrl: hit.largeImageURL,
    thumbnailUrl: hit.webformatURL || hit.previewURL || hit.largeImageURL,
    source: "pixabay",
    attribution: hit.user ? `Photo by ${hit.user} on Pixabay` : "Pixabay Free Stock",
    width: hit.imageWidth || 1280,
    height: hit.imageHeight || 720
  };
}

async function searchWikimedia(query) {
  const url =
    `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6` +
    `&gsrsearch=${encodeURIComponent(query + " filetype:bitmap")}&gsrlimit=6&prop=imageinfo` +
    `&iiprop=url|size|mime&iiurlwidth=1280&format=json&origin=*`;
  const res = await fetch(url, {
    headers: { "User-Agent": "TaxtronAIStudio/1.0 (https://taxtron.in/edit)" }
  });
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
      attribution: "Wikimedia Commons (CC / Public Domain)",
      width: info.thumbwidth || info.width || 1280,
      height: info.thumbheight || info.height || 720
    };
  }
  return null;
}

async function resolveFreeStockPhoto(sceneText, aspectRatio, seedIdx = 0) {
  const keywords = await extractKeywordsGemini(sceneText);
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
 * Taxtron Instant Free Stock B-Roll Route ($0 compute)
 * - Extracts crisp visual keywords via Gemini Free Tier (`gemini-3.5-flash-lite`)
 * - Searches Pexels -> Pixabay -> Wikimedia Commons (zero API key required fallback)
 * - Supports both single-prompt lookup AND multi-scene auto-placement across a timeline
 */
export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const body = req.body || {};
    const aspectRatio = String(body.aspectRatio || "9:16");
    const defaultMotion = String(body.kenBurns || "zoom_in");
    const scenes = Array.isArray(body.scenes) ? body.scenes.slice(0, 4) : [];

    // Multi-scene auto-placement mode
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
          ...found,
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

    // Single prompt lookup mode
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
      ...found,
      kenBurns: defaultMotion,
      layerMode: "fullscreen"
    });
  } catch (err) {
    console.error("[stock-broll] Error:", err);
    return res.status(500).json({ error: "Stock B-roll lookup failed: " + err.message });
  }
}
