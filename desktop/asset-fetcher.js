/**
 * Taxtron Desktop NLE — Controlled Commercial-Safe Asset Fetcher (`desktop/asset-fetcher.js`)
 *
 * Searches commercial-safe B-roll images/clips and royalty-free SFX/audio from:
 *   1) Optional user-configured Pexels / Pixabay API keys (photos + videos)
 *   2) Taxtron Stock Proxy (`https://taxtron.in/api/stock-broll`, zero client key needed)
 *   3) Wikimedia Commons Open-License Search (zero client key needed)
 *   4) Curated CC0 Commercial-Safe Local SFX & Visual Plates (100% offline-capable)
 *
 * Every asset carries explicit `"Commercial Safe"` license/attribution metadata and is
 * cached locally into `%LOCALAPPDATA%\TaxtronStudio\assets` so offline rendering never breaks.
 */

import { AI_API_BASE } from "./firebase-wallet.js";
import { isTauriRuntime, saveCachedAsset } from "./tauri-bridge.js";

const KEY_STORAGE_PEXELS = "taxtron_pexels_api_key";
const KEY_STORAGE_PIXABAY = "taxtron_pixabay_api_key";

export const CURATED_CC0_SFX = [
  {
    id: "cc0-sfx-whoosh",
    kind: "audio",
    trackHint: "A5",
    title: "Transition Whoosh (CC0)",
    tags: ["whoosh", "transition", "swipe", "air", "sfx"],
    durationSec: 1.1,
    synthPreset: "whoosh",
    licenseTag: "Commercial Safe",
    licenseDetail: "CC0 1.0 Public Domain (Synthesized Local SFX)",
    attribution: "Taxtron CC0 Procedural Audio",
    source: "cc0-local"
  },
  {
    id: "cc0-sfx-pop",
    kind: "audio",
    trackHint: "A5",
    title: "UI Pop / Caption Blip (CC0)",
    tags: ["pop", "click", "ui", "caption", "blip", "sfx"],
    durationSec: 0.45,
    synthPreset: "pop",
    licenseTag: "Commercial Safe",
    licenseDetail: "CC0 1.0 Public Domain (Synthesized Local SFX)",
    attribution: "Taxtron CC0 Procedural Audio",
    source: "cc0-local"
  },
  {
    id: "cc0-sfx-subdrop",
    kind: "audio",
    trackHint: "A6",
    title: "Cinematic Sub Bass Drop (CC0)",
    tags: ["bass", "drop", "boom", "hit", "impact", "cinematic", "sfx"],
    durationSec: 1.6,
    synthPreset: "subdrop",
    licenseTag: "Commercial Safe",
    licenseDetail: "CC0 1.0 Public Domain (Synthesized Local SFX)",
    attribution: "Taxtron CC0 Procedural Audio",
    source: "cc0-local"
  },
  {
    id: "cc0-sfx-riser",
    kind: "audio",
    trackHint: "A6",
    title: "Tension Hook Riser (CC0)",
    tags: ["riser", "build", "hook", "swell", "tension", "sfx"],
    durationSec: 2.2,
    synthPreset: "riser",
    licenseTag: "Commercial Safe",
    licenseDetail: "CC0 1.0 Public Domain (Synthesized Local SFX)",
    attribution: "Taxtron CC0 Procedural Audio",
    source: "cc0-local"
  },
  {
    id: "cc0-bed-ambient",
    kind: "audio",
    trackHint: "A3",
    title: "Warm Studio Ambient Pad (CC0)",
    tags: ["ambient", "pad", "music", "background", "lofi", "calm", "bed"],
    durationSec: 6.0,
    synthPreset: "pad",
    licenseTag: "Commercial Safe",
    licenseDetail: "CC0 1.0 Public Domain (Synthesized Local Audio)",
    attribution: "Taxtron CC0 Procedural Audio",
    source: "cc0-local"
  }
];

export const CURATED_CC0_PLATES = [
  {
    id: "cc0-plate-teal-studio",
    kind: "image",
    trackHint: "V2",
    title: "Dark Teal Studio Backdrop (CC0)",
    tags: ["studio", "dark", "teal", "gradient", "background", "tech"],
    width: 1080,
    height: 1920,
    durationSec: 4.0,
    palette: ["#07111F", "#0F2B3D", "#38D6C4"],
    licenseTag: "Commercial Safe",
    licenseDetail: "CC0 1.0 Public Domain (Local Generated Plate)",
    attribution: "Taxtron CC0 Studio Plates",
    source: "cc0-local"
  },
  {
    id: "cc0-plate-gold-hook",
    kind: "image",
    trackHint: "V2",
    title: "Midnight Gold Spotlight Plate (CC0)",
    tags: ["gold", "finance", "spotlight", "luxury", "dark", "business"],
    width: 1080,
    height: 1920,
    durationSec: 4.0,
    palette: ["#090D18", "#1E2235", "#F5A524"],
    licenseTag: "Commercial Safe",
    licenseDetail: "CC0 1.0 Public Domain (Local Generated Plate)",
    attribution: "Taxtron CC0 Studio Plates",
    source: "cc0-local"
  }
];

export function getSavedAssetApiKeys() {
  try {
    return {
      pexelsKey: String(localStorage.getItem(KEY_STORAGE_PEXELS) || "").trim(),
      pixabayKey: String(localStorage.getItem(KEY_STORAGE_PIXABAY) || "").trim()
    };
  } catch {
    return { pexelsKey: "", pixabayKey: "" };
  }
}

export function saveAssetApiKeys({ pexelsKey = "", pixabayKey = "" } = {}) {
  try {
    const px = String(pexelsKey || "").trim();
    const pb = String(pixabayKey || "").trim();
    if (px) localStorage.setItem(KEY_STORAGE_PEXELS, px);
    else localStorage.removeItem(KEY_STORAGE_PEXELS);
    if (pb) localStorage.setItem(KEY_STORAGE_PIXABAY, pb);
    else localStorage.removeItem(KEY_STORAGE_PIXABAY);
  } catch {
    // Ignore storage restriction
  }
}

async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 9000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function uint8ToBase64(bytes) {
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

/**
 * Deterministic CC0 procedural WAV generator for SFX & ambient beds (works 100% offline).
 */
export function buildCc0SfxWavBytes(preset = "whoosh", durationSec = 1.2) {
  const sampleRate = 44100;
  const dur = Math.max(0.35, Math.min(8.0, Number(durationSec) || 1.2));
  const numSamples = Math.floor(sampleRate * dur);
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);
  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, numSamples * 2, true);

  let lp = 0;
  let rng = 1337;
  const nextNoise = () => {
    rng = (rng * 1664525 + 1013904223) >>> 0;
    return (rng / 0xffffffff) * 2 - 1;
  };

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const p = t / dur;
    let val = 0;

    if (preset === "pop") {
      const env = Math.exp(-t * 24);
      const freq = 920 - 620 * Math.min(1, t / 0.08);
      val = Math.sin(2 * Math.PI * freq * t) * env * 0.65;
    } else if (preset === "subdrop") {
      const env = Math.sin(Math.min(1, t / 0.03) * (Math.PI / 2)) * Math.exp(-t * 2.4);
      const freq = 115 * Math.exp(-t * 1.4) + 34;
      val = Math.sin(2 * Math.PI * freq * t) * env * 0.8;
    } else if (preset === "riser") {
      const env = Math.pow(p, 1.4) * (1 - Math.max(0, (p - 0.9) * 10));
      const freq = 140 + 780 * Math.pow(p, 1.7);
      val = (Math.sin(2 * Math.PI * freq * t) * 0.35 + nextNoise() * 0.18 * p) * env;
    } else if (preset === "pad") {
      const env = Math.sin(Math.min(1, t / 0.6) * (Math.PI / 2)) * Math.sin(Math.min(1, (dur - t) / 0.8) * (Math.PI / 2));
      val =
        (Math.sin(2 * Math.PI * 196 * t) * 0.18 +
          Math.sin(2 * Math.PI * 246.94 * t) * 0.14 +
          Math.sin(2 * Math.PI * 293.66 * t) * 0.12) *
        env;
    } else {
      // whoosh
      const env = Math.sin(Math.PI * p);
      const alpha = 0.04 + 0.25 * env;
      lp = lp + alpha * (nextNoise() - lp);
      val = lp * env * 0.9;
    }

    view.setInt16(44 + i * 2, Math.max(-32767, Math.min(32767, Math.round(val * 32767))), true);
  }

  return new Uint8Array(buffer);
}

async function buildCc0PlatePngBytes(plate) {
  const c = document.createElement("canvas");
  c.width = plate.width || 1080;
  c.height = plate.height || 1920;
  const ctx = c.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D unavailable to generate studio plate.");
  }
  const pal = plate.palette || ["#07111F", "#0F2B3D", "#38D6C4"];
  const grad = ctx.createLinearGradient(0, 0, c.width, c.height);
  grad.addColorStop(0, pal[0]);
  grad.addColorStop(0.55, pal[1]);
  grad.addColorStop(1, pal[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle geometric accent glow
  const radial = ctx.createRadialGradient(c.width * 0.5, c.height * 0.38, 40, c.width * 0.5, c.height * 0.38, c.width * 0.65);
  radial.addColorStop(0, "rgba(255,255,255,0.12)");
  radial.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, c.width, c.height);

  const blob = await new Promise((resolve) => c.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Failed to encode PNG plate.");
  return new Uint8Array(await blob.arrayBuffer());
}

/**
 * Search commercial-safe B-roll images/clips and royalty-free SFX/audio.
 * Never throws on missing API keys, offline state, or rate limits; returns `{ results, notices }`.
 */
export async function searchCommercialSafeAssets({
  query = "",
  category = "all", // "all" | "broll" | "sfx"
  aspectRatio = "9:16"
} = {}) {
  const cleanQuery = String(query || "").trim() || "studio workspace";
  const qLower = cleanQuery.toLowerCase();
  const notices = [];
  const results = [];

  // 1. Curated CC0 SFX & Visual Plates (always available offline + online)
  if (category === "all" || category === "sfx") {
    const sfxMatches = CURATED_CC0_SFX.filter(
      (s) =>
        !query.trim() ||
        s.title.toLowerCase().includes(qLower) ||
        s.tags.some((t) => qLower.includes(t) || t.includes(qLower))
    );
    results.push(...(sfxMatches.length ? sfxMatches : CURATED_CC0_SFX));
  }

  if (category === "all" || category === "broll") {
    const plateMatches = CURATED_CC0_PLATES.filter(
      (p) =>
        !query.trim() ||
        p.title.toLowerCase().includes(qLower) ||
        p.tags.some((t) => qLower.includes(t) || t.includes(qLower))
    );
    results.push(...plateMatches);
  }

  if (category === "sfx") {
    notices.push("Showing Commercial-Safe CC0 Royalty-Free SFX & Audio Beds (100% offline ready).");
    return { results, notices };
  }

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    notices.push("Offline mode: showing built-in CC0 Commercial-Safe SFX & studio plates.");
    return { results, notices };
  }

  const { pexelsKey, pixabayKey } = getSavedAssetApiKeys();
  const orientation = aspectRatio === "16:9" ? "landscape" : aspectRatio === "1:1" ? "square" : "portrait";

  // 2. Direct Pexels search (when user supplies PEXELS_API_KEY)
  if (pexelsKey) {
    try {
      const [photoRes, videoRes] = await Promise.allSettled([
        fetchJsonWithTimeout(
          `https://api.pexels.com/v1/search?query=${encodeURIComponent(cleanQuery)}&orientation=${orientation}&per_page=4`,
          { headers: { Authorization: pexelsKey } }
        ),
        fetchJsonWithTimeout(
          `https://api.pexels.com/videos/search?query=${encodeURIComponent(cleanQuery)}&orientation=${orientation}&per_page=3`,
          { headers: { Authorization: pexelsKey } }
        )
      ]);

      if (photoRes.status === "fulfilled") {
        const r = photoRes.value;
        if (r.status === 401 || r.status === 403) {
          notices.push("Pexels API key rejected (HTTP 401/403). Falling back to open-license sources.");
        } else if (r.status === 429) {
          notices.push("Pexels rate limit reached (HTTP 429). Falling back to open-license sources.");
        } else if (r.ok) {
          const data = await r.json().catch(() => ({}));
          for (const ph of (data.photos || []).slice(0, 4)) {
            const url = ph?.src?.large2x || ph?.src?.large || ph?.src?.original;
            if (!url) continue;
            results.unshift({
              id: `pexels-photo-${ph.id}`,
              kind: "image",
              trackHint: "V2",
              title: ph.alt || `Pexels Photo (${cleanQuery})`,
              downloadUrl: url,
              thumbnailUrl: ph.src?.medium || ph.src?.small || url,
              width: ph.width || 1080,
              height: ph.height || 1920,
              durationSec: 4.0,
              licenseTag: "Commercial Safe",
              licenseDetail: "Pexels Free License (Commercial Safe, No Attribution Required)",
              attribution: ph.photographer ? `Photo by ${ph.photographer} on Pexels` : "Pexels Free Stock",
              source: "pexels"
            });
          }
        }
      }

      if (videoRes.status === "fulfilled" && videoRes.value.ok) {
        const vData = await videoRes.value.json().catch(() => ({}));
        for (const vid of (vData.videos || []).slice(0, 3)) {
          const files = Array.isArray(vid.video_files) ? vid.video_files : [];
          const bestMp4 =
            files.find((f) => f.file_type === "video/mp4" && Number(f.width) <= 1280) ||
            files.find((f) => f.file_type === "video/mp4");
          if (!bestMp4?.link) continue;
          results.unshift({
            id: `pexels-video-${vid.id}`,
            kind: "video",
            trackHint: "V2",
            title: `Pexels Video Clip (${cleanQuery})`,
            downloadUrl: bestMp4.link,
            thumbnailUrl: vid.image || "",
            width: bestMp4.width || 720,
            height: bestMp4.height || 1280,
            durationSec: Math.min(15, Number(vid.duration) || 5),
            licenseTag: "Commercial Safe",
            licenseDetail: "Pexels Free License (Commercial Safe Video)",
            attribution: vid.user?.name ? `Video by ${vid.user.name} on Pexels` : "Pexels Free Video",
            source: "pexels"
          });
        }
      }
    } catch {
      notices.push("Pexels request timed out or failed; showing open-license fallback results.");
    }
  }

  // 3. Direct Pixabay search (when user supplies PIXABAY_API_KEY)
  if (pixabayKey) {
    try {
      const pbOrient = aspectRatio === "16:9" ? "horizontal" : "vertical";
      const r = await fetchJsonWithTimeout(
        `https://pixabay.com/api/?key=${encodeURIComponent(pixabayKey)}&q=${encodeURIComponent(cleanQuery)}&image_type=photo&orientation=${pbOrient}&safesearch=true&per_page=4`
      );
      if (r.status === 429) {
        notices.push("Pixabay rate limit reached (429).");
      } else if (r.status === 400 || r.status === 401 || r.status === 403) {
        notices.push("Pixabay API key rejected.");
      } else if (r.ok) {
        const data = await r.json().catch(() => ({}));
        for (const hit of (data.hits || []).slice(0, 4)) {
          if (!hit?.largeImageURL) continue;
          results.push({
            id: `pixabay-${hit.id}`,
            kind: "image",
            trackHint: "V2",
            title: hit.tags ? `Pixabay: ${hit.tags}` : `Pixabay (${cleanQuery})`,
            downloadUrl: hit.largeImageURL,
            thumbnailUrl: hit.webformatURL || hit.previewURL || hit.largeImageURL,
            width: hit.imageWidth || 1280,
            height: hit.imageHeight || 720,
            durationSec: 4.0,
            licenseTag: "Commercial Safe",
            licenseDetail: "Pixabay Content License (Commercial Safe)",
            attribution: hit.user ? `Photo by ${hit.user} on Pixabay` : "Pixabay Free Stock",
            source: "pixabay"
          });
        }
      }
    } catch {
      notices.push("Pixabay search unreachable; using fallback stock sources.");
    }
  }

  // 4. If no direct keys configured (or to enrich results), use Taxtron Stock Proxy + Wikimedia CC0
  if (!pexelsKey && !pixabayKey) {
    notices.push("No local Pexels/Pixabay API key set — searching Taxtron Open Stock, Wikimedia Commons & CC0 SFX.");
    try {
      const stockRes = await fetchJsonWithTimeout(
        `${AI_API_BASE}/stock-broll`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: cleanQuery, aspectRatio })
        },
        9000
      );
      if (stockRes.ok) {
        const st = await stockRes.json().catch(() => ({}));
        if (st?.imageUrl) {
          results.unshift({
            id: `taxtron-stock-${Date.now().toString(36)}`,
            kind: "image",
            trackHint: "V2",
            title: `${cleanQuery} (${st.source || "Stock"})`,
            downloadUrl: st.imageUrl,
            thumbnailUrl: st.thumbnailUrl || st.imageUrl,
            width: st.width || 1080,
            height: st.height || 1920,
            durationSec: 4.0,
            licenseTag: "Commercial Safe",
            licenseDetail: `${st.source || "Open Stock"} Commercial-Safe B-Roll`,
            attribution: st.attribution || "Royalty-Free Stock Visual",
            source: st.source || "taxtron-stock"
          });
        }
      }
    } catch {
      // Non-fatal; proceed to Wikimedia Commons
    }
  }

  // 5. Wikimedia Commons bitmap fallback (keyless open-license)
  if (results.filter((r) => r.kind === "image" && r.source !== "cc0-local").length < 2) {
    try {
      const wmUrl =
        `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6` +
        `&gsrsearch=${encodeURIComponent(cleanQuery + " filetype:bitmap")}&gsrlimit=6&prop=imageinfo` +
        `&iiprop=url|size|mime|extmetadata&iiurlwidth=1280&format=json&origin=*`;
      const wmRes = await fetchJsonWithTimeout(wmUrl, {}, 8000);
      if (wmRes.ok) {
        const wmData = await wmRes.json().catch(() => ({}));
        const pages = wmData?.query?.pages ? Object.values(wmData.query.pages) : [];
        for (const p of pages) {
          const info = Array.isArray(p?.imageinfo) ? p.imageinfo[0] : null;
          if (!info || !/^image\/(jpeg|png|webp)$/i.test(String(info.mime || ""))) continue;
          const imgUrl = info.thumburl || info.url;
          if (!imgUrl) continue;
          const licShort = info.extmetadata?.LicenseShortName?.value || "CC / Public Domain";
          if (/non-commercial|\bnc\b|fair use|copyrighted/i.test(licShort)) continue;
          results.push({
            id: `wikimedia-${p.pageid || Math.random().toString(36).slice(2)}`,
            kind: "image",
            trackHint: "V2",
            title: String(p.title || cleanQuery).replace(/^File:/, "").replace(/\.[^.]+$/, ""),
            downloadUrl: imgUrl,
            thumbnailUrl: imgUrl,
            width: info.thumbwidth || info.width || 1280,
            height: info.thumbheight || info.height || 720,
            durationSec: 4.0,
            licenseTag: "Commercial Safe",
            licenseDetail: `Wikimedia Commons (${licShort})`,
            attribution: `${String(p.title || "").replace(/^File:/, "")} (${licShort})`,
            source: "wikimedia"
          });
          if (results.length >= 10) break;
        }
      }
    } catch {
      notices.push("Wikimedia search timed out; CC0 local plates & SFX remain ready.");
    }
  }

  return { results, notices };
}

/**
 * Download or synthesize a commercial-safe asset and cache it locally in
 * `%LOCALAPPDATA%\TaxtronStudio\assets` so local FFmpeg renders work 100% offline.
 */
export async function cacheFetchedAssetToLocal(item) {
  if (!item) throw new Error("No asset selected.");

  let bytes;
  let ext = "png";
  if (item.source === "cc0-local" && item.kind === "audio") {
    bytes = buildCc0SfxWavBytes(item.synthPreset, item.durationSec);
    ext = "wav";
  } else if (item.source === "cc0-local" && item.kind === "image") {
    bytes = await buildCc0PlatePngBytes(item);
    ext = "png";
  } else if (item.downloadUrl) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 22_000);
    let res;
    try {
      res = await fetch(item.downloadUrl, { signal: controller.signal });
    } catch (err) {
      if (err?.name === "AbortError") {
        throw new Error(`Timed out downloading "${item.title}".`);
      }
      throw new Error(`Network/CORS error fetching "${item.title}": ${err?.message || err}`);
    } finally {
      clearTimeout(timer);
    }
    if (!res.ok) {
      throw new Error(`Asset download returned HTTP ${res.status} for "${item.title}".`);
    }
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    if (ct.includes("video/mp4") || /\.mp4(\?|$)/i.test(item.downloadUrl)) ext = "mp4";
    else if (ct.includes("audio/mpeg") || /\.mp3(\?|$)/i.test(item.downloadUrl)) ext = "mp3";
    else if (ct.includes("audio/wav") || /\.wav(\?|$)/i.test(item.downloadUrl)) ext = "wav";
    else if (ct.includes("image/jpeg") || /\.jpe?g(\?|$)/i.test(item.downloadUrl)) ext = "jpg";
    else if (ct.includes("image/webp") || /\.webp(\?|$)/i.test(item.downloadUrl)) ext = "webp";
    else ext = item.kind === "video" ? "mp4" : item.kind === "audio" ? "wav" : "png";

    bytes = new Uint8Array(await res.arrayBuffer());
  } else {
    throw new Error("Selected asset has no downloadable URL or generator.");
  }

  const cleanFileName = `${String(item.title || "asset")
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 40) || "asset"}.${ext}`;

  if (isTauriRuntime()) {
    const base64 = uint8ToBase64(bytes);
    const cachedRes = await saveCachedAsset(cleanFileName, base64, item.id || item.downloadUrl || cleanFileName);
    return {
      isNativePath: true,
      path: cachedRes.localPath,
      name: cleanFileName,
      cached: cachedRes.cached,
      durationSec: item.durationSec || (item.kind === "image" ? 4.0 : 2.0),
      width: item.width || 1080,
      height: item.height || 1920,
      hasAudio: item.kind !== "image",
      licenseTag: item.licenseTag || "Commercial Safe",
      licenseDetail: item.licenseDetail || "Commercial Safe",
      attribution: item.attribution || ""
    };
  }

  const mime =
    ext === "mp4"
      ? "video/mp4"
      : ext === "mp3"
      ? "audio/mpeg"
      : ext === "wav"
      ? "audio/wav"
      : ext === "jpg"
      ? "image/jpeg"
      : "image/png";
  const blobUrl = URL.createObjectURL(new Blob([bytes], { type: mime }));
  return {
    isNativePath: false,
    path: cleanFileName,
    name: cleanFileName,
    objectUrl: blobUrl,
    cached: false,
    durationSec: item.durationSec || 4.0,
    durationProbed: true,
    width: item.width || 1080,
    height: item.height || 1920,
    hasAudio: item.kind !== "image",
    licenseTag: item.licenseTag || "Commercial Safe",
    licenseDetail: item.licenseDetail || "Commercial Safe",
    attribution: item.attribution || ""
  };
}
