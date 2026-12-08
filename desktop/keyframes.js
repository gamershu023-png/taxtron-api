/**
 * Belvoid Studio — Keyframe Animation Engine (`desktop/keyframes.js`)
 *
 * Keyframes are stored per clip as `clip.keyframes[prop] = [{ t, v, ease }]` where `t` is seconds
 * from the clip's timeline start. The ease on a key shapes the segment that LEAVES it.
 * The math here mirrors `kf_expr` / `ease_expr` in `src-tauri/src/lib.rs`, so the preview
 * matches the FFmpeg export frame-for-frame.
 */

export const EASINGS = {
  linear: { label: "Linear", fn: (p) => p },
  easeIn: { label: "Ease In", fn: (p) => p * p * p },
  easeOut: { label: "Ease Out", fn: (p) => 1 - Math.pow(1 - p, 3) },
  spring: { label: "Spring", fn: (p) => 1 - Math.exp(-6 * p) * Math.cos(12 * p) }
};

export const KF_PROP_META = {
  posX: { label: "Position X", min: -1600, max: 1600, step: 2, def: 0, unit: "px" },
  posY: { label: "Position Y", min: -1600, max: 1600, step: 2, def: 0, unit: "px" },
  scale: { label: "Scale", min: 0.1, max: 4, step: 0.01, def: 1, unit: "x" },
  rotation: { label: "Rotation", min: -180, max: 180, step: 0.5, def: 0, unit: "°" },
  opacity: { label: "Opacity", min: 0, max: 1, step: 0.01, def: 1, unit: "" },
  cropL: { label: "Crop Left", min: 0, max: 0.45, step: 0.005, def: 0, unit: "" },
  cropR: { label: "Crop Right", min: 0, max: 0.45, step: 0.005, def: 0, unit: "" },
  cropT: { label: "Crop Top", min: 0, max: 0.45, step: 0.005, def: 0, unit: "" },
  cropB: { label: "Crop Bottom", min: 0, max: 0.45, step: 0.005, def: 0, unit: "" }
};

export function easeValue(ease, p) {
  const clamped = Math.max(0, Math.min(1, p));
  return (EASINGS[ease] || EASINGS.linear).fn(clamped);
}

export function sortedKeys(keys) {
  return (Array.isArray(keys) ? keys : [])
    .filter((k) => Number.isFinite(Number(k.t)) && Number.isFinite(Number(k.v)))
    .map((k) => ({ t: Number(k.t), v: Number(k.v), ease: k.ease || "linear" }))
    .sort((a, b) => a.t - b.t);
}

/** Evaluate a keyframe track at local time `t` (seconds from clip start). */
export function evalKeys(keys, t, fallback) {
  const ks = sortedKeys(keys);
  if (ks.length === 0) return fallback;
  if (ks.length === 1) return ks[0].v;
  if (t < ks[0].t) return ks[0].v;
  for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i];
    const b = ks[i + 1];
    if (t < b.t) {
      const p = (t - a.t) / Math.max(0.001, b.t - a.t);
      return a.v + (b.v - a.v) * easeValue(a.ease, p);
    }
  }
  return ks[ks.length - 1].v;
}

export function hasAnimation(clip, prop) {
  return Array.isArray(clip?.keyframes?.[prop]) && clip.keyframes[prop].length >= 2;
}

export function clipLocalTime(clip, timelineSec) {
  return Math.max(0, timelineSec - (Number(clip?.timelineStartSec) || 0));
}

export function clipTimelineDuration(clip) {
  return Math.max(0.05, ((clip?.endSec || 0) - (clip?.startSec || 0)) / Math.max(0.25, Number(clip?.speed) || 1));
}

/**
 * Resolve every animatable property of a clip at a timeline second.
 * A property with fewer than 2 keys uses its static value (matching the exporter).
 */
export function resolveClipProps(clip, timelineSec) {
  const t = clipLocalTime(clip, timelineSec);
  const out = {};
  for (const [prop, meta] of Object.entries(KF_PROP_META)) {
    const staticVal = Number.isFinite(Number(clip?.[prop])) ? Number(clip[prop]) : meta.def;
    out[prop] = hasAnimation(clip, prop) ? evalKeys(clip.keyframes[prop], t, staticVal) : staticVal;
  }
  return out;
}

/** Find the key index at local time t (within tolerance), or -1. */
export function findKeyAt(keys, t, tol = 0.04) {
  if (!Array.isArray(keys)) return -1;
  return keys.findIndex((k) => Math.abs(Number(k.t) - t) <= tol);
}

/**
 * Set (add or replace) a keyframe on `clip` (mutates). When the property had no keys yet,
 * an anchor key holding the previous static value is added at t=0 so the animation starts there.
 */
export function setKeyframe(clip, prop, t, value, ease = "linear") {
  if (!clip.keyframes || typeof clip.keyframes !== "object") clip.keyframes = {};
  const keys = Array.isArray(clip.keyframes[prop]) ? clip.keyframes[prop] : [];
  const localT = Math.max(0, Math.round(t * 1000) / 1000);
  if (keys.length === 0 && localT > 0.04) {
    const meta = KF_PROP_META[prop];
    const staticVal = Number.isFinite(Number(clip[prop])) ? Number(clip[prop]) : meta?.def ?? 0;
    keys.push({ t: 0, v: staticVal, ease });
  }
  const idx = findKeyAt(keys, localT);
  if (idx >= 0) {
    keys[idx].v = value;
    keys[idx].ease = ease || keys[idx].ease || "linear";
  } else {
    keys.push({ t: localT, v: value, ease });
  }
  keys.sort((a, b) => a.t - b.t);
  clip.keyframes[prop] = keys;
}

export function removeKeyframe(clip, prop, t) {
  const keys = clip?.keyframes?.[prop];
  if (!Array.isArray(keys)) return false;
  const idx = findKeyAt(keys, t);
  if (idx < 0) return false;
  keys.splice(idx, 1);
  if (keys.length === 0) delete clip.keyframes[prop];
  return true;
}

export function allKeyTimes(clip) {
  const times = new Set();
  for (const keys of Object.values(clip?.keyframes || {})) {
    if (!Array.isArray(keys)) continue;
    for (const k of keys) times.add(Math.round(Number(k.t) * 1000) / 1000);
  }
  return [...times].sort((a, b) => a - b);
}

// ---------------------------------------------------------------------------
// Smart Auto-Reframe (16:9 → 9:16 / 4:5 / 1:1) — saliency-tracked horizontal framing
// ---------------------------------------------------------------------------

function loadProbeVideo(url) {
  return new Promise((resolve, reject) => {
    const v = document.createElement("video");
    v.muted = true;
    v.preload = "auto";
    v.playsInline = true;
    if (/^(https?:|asset:)/i.test(url)) v.crossOrigin = "anonymous";
    const timer = setTimeout(() => reject(new Error("Timed out loading media for reframe analysis.")), 15000);
    v.addEventListener("loadeddata", () => {
      clearTimeout(timer);
      resolve(v);
    }, { once: true });
    v.addEventListener("error", () => {
      clearTimeout(timer);
      reject(new Error("Could not decode media for reframe analysis."));
    }, { once: true });
    v.src = url;
  });
}

function seekTo(video, sec) {
  return new Promise((resolve) => {
    const done = () => resolve();
    video.addEventListener("seeked", done, { once: true });
    setTimeout(done, 1500);
    try {
      video.currentTime = Math.max(0, Math.min(sec, (video.duration || sec) - 0.05));
    } catch {
      resolve();
    }
  });
}

/**
 * Horizontal saliency centroid (0..1) of the current frame: weighted by local edge energy and
 * skin-tone likelihood, which tracks faces/subjects well for talking-head footage.
 */
function frameSaliencyCenter(ctx, w, h) {
  const { data } = ctx.getImageData(0, 0, w, h);
  const colEnergy = new Float64Array(w);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = (y * w + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const l = 0.299 * r + 0.587 * g + 0.114 * b;
      const lx = 0.299 * data[i + 4] + 0.587 * data[i + 5] + 0.114 * data[i + 6];
      const ly = 0.299 * data[i + w * 4] + 0.587 * data[i + w * 4 + 1] + 0.114 * data[i + w * 4 + 2];
      const edge = Math.abs(lx - l) + Math.abs(ly - l);
      const skin = r > 95 && g > 40 && b > 20 && r > g && r > b && r - Math.min(g, b) > 15 ? 2.2 : 1;
      // Favor the upper-middle band where faces usually sit
      const band = 1 - Math.abs(y / h - 0.4) * 0.8;
      colEnergy[x] += edge * skin * band;
    }
  }
  // Smooth and find the weighted centroid of the strongest region
  let total = 0;
  let acc = 0;
  let maxE = 0;
  for (let x = 0; x < w; x++) maxE = Math.max(maxE, colEnergy[x]);
  for (let x = 0; x < w; x++) {
    const e = colEnergy[x] > maxE * 0.35 ? colEnergy[x] : 0;
    total += e;
    acc += e * x;
  }
  return total > 0 ? acc / total / w : 0.5;
}

/**
 * Analyze a V1 clip and return posX keyframes (reference pixels) that keep the subject centered
 * when a landscape source is framed in a narrower target aspect.
 */
export async function analyzeReframe(clip, media, targetAspect, refWidth, { samples = 8 } = {}) {
  const url = media?.playbackUrl;
  if (!url || media.kind !== "video") throw new Error("Auto-Reframe needs a video clip.");
  const video = await loadProbeVideo(url);
  try {
    const srcAR = (video.videoWidth || 16) / Math.max(1, video.videoHeight || 9);
    const [tw, th] = targetAspect.split(":").map(Number);
    const dstAR = tw / th;
    if (srcAR <= dstAR + 0.01) return [];
    const canvas = document.createElement("canvas");
    canvas.width = 160;
    canvas.height = Math.max(40, Math.round(160 / srcAR));
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const tlDur = clipTimelineDuration(clip);
    const speed = Math.max(0.25, Number(clip.speed) || 1);
    const scale = Math.max(1, Number(clip.scale) || 1);
    // Cover-fit: scaled source width in reference pixels
    const scaledW = refWidth * (srcAR / dstAR) * scale;
    const maxShift = (scaledW - refWidth) / 2;
    const keys = [];
    let prev = null;
    const n = Math.max(2, Math.min(samples, Math.ceil(tlDur / 0.75) + 1));
    for (let i = 0; i < n; i++) {
      const localT = (tlDur * i) / (n - 1);
      await seekTo(video, clip.startSec + localT * speed);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      let cx;
      try {
        cx = frameSaliencyCenter(ctx, canvas.width, canvas.height);
      } catch {
        throw new Error("Reframe analysis blocked by media security policy (cross-origin source).");
      }
      let pos = (0.5 - cx) * scaledW;
      pos = Math.max(-maxShift, Math.min(maxShift, pos));
      // Dead-band so the virtual camera doesn't jitter
      if (prev !== null && Math.abs(pos - prev) < refWidth * 0.04) pos = prev;
      keys.push({ t: Math.round(localT * 1000) / 1000, v: Math.round(pos), ease: "easeOut" });
      prev = pos;
    }
    // Drop redundant middle keys
    return keys.filter((k, i) => i === 0 || i === keys.length - 1 || k.v !== keys[i - 1].v || k.v !== keys[i + 1].v);
  } finally {
    video.removeAttribute("src");
    video.load();
  }
}
