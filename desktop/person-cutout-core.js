/**
 * Belvoid AI person cut-out — pure helpers (`desktop/person-cutout-core.js`, 2.13.0)
 *
 * No green screen needed: the MediaPipe selfie segmenter finds the person in each frame on this PC
 * (free, nothing is uploaded). Each frame becomes a small grey mask (white = person); FFmpeg puts
 * the person over flat Belvoid green, and the clip switches to that file with a colour key on
 * #00B140, so the preview and the export reuse the tested chroma-key path. Photos become a PNG with
 * real transparency. The original clip is kept in `clip.personCut` (Restore puts it back).
 */

export const MEDIAPIPE_VERSION = "1.4.0";
export const MEDIAPIPE_URLS = Object.freeze({
  bundle: `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MEDIAPIPE_VERSION}/vision_bundle.mjs`,
  wasm: `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MEDIAPIPE_VERSION}/wasm`,
  model: "https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite"
});

/** The flat green the person is put on, and the key that removes it again. */
export const CUTOUT_GREEN = "#00B140";
export const MAX_CUTOUT_SEC = 600;

/**
 * Frames to analyse for a clip's source range. Short clips get up to 30 masks a second; long ones
 * fewer (FFmpeg repeats a mask until the next), so a 10-minute clip stays a few minutes of work.
 */
export function cutoutPlan({ startSec = 0, endSec = 0, isImage = false, srcFps = 30 } = {}) {
  if (isImage) return { fps: 1, times: [0], startSec: 0, durSec: 0, frames: 1 };
  const s = Math.max(0, Number(startSec) || 0);
  const dur = Math.max(0.1, Math.min(MAX_CUTOUT_SEC, (Number(endSec) || 0) - s));
  const cap = dur <= 60 ? 30 : dur <= 180 ? 15 : 10;
  const fps = Math.max(5, Math.min(cap, Math.round(Number(srcFps) || 30)));
  const frames = Math.max(1, Math.ceil(dur * fps - 1e-6));
  const times = Array.from({ length: frames }, (_, i) => Math.round((s + i / fps) * 1000) / 1000);
  return { fps, times, startSec: s, durSec: Math.round(dur * 1000) / 1000, frames };
}

/** Rough minutes for the progress note (seek + segment ≈ 60 ms a frame on a normal laptop). */
export function cutoutEtaText(plan) {
  const sec = plan.frames * 0.06 + 3;
  return sec < 60 ? "under a minute" : `about ${Math.ceil(sec / 60)} minute${sec >= 120 ? "s" : ""}`;
}

/**
 * Person confidence (0..1 per pixel) -> grey mask values 0..255.
 * `soft` 0..0.5 widens the edge (smoothstep around 0.5); `invert` for models whose mask is the
 * background (selfie multiclass index 0).
 */
export function maskToGray(conf, { soft = 0.12, invert = false } = {}) {
  const n = conf.length;
  const out = new Uint8ClampedArray(n);
  const lo = 0.5 - Math.max(0.01, Math.min(0.5, soft));
  const hi = 1 - lo;
  for (let i = 0; i < n; i++) {
    let p = conf[i];
    if (invert) p = 1 - p;
    if (p <= lo) out[i] = 0;
    else if (p >= hi) out[i] = 255;
    else {
      const x = (p - lo) / (hi - lo);
      out[i] = Math.round(x * x * (3 - 2 * x) * 255);
    }
  }
  return out;
}

/** Share of mask pixels that are the person (to warn "no person found"). */
export function personShare(gray) {
  let on = 0;
  for (let i = 0; i < gray.length; i++) if (gray[i] >= 128) on++;
  return gray.length ? on / gray.length : 0;
}

/** The key that removes the flat green again (no despill: the person's colours stay exact). */
export function cutoutKey(prev = null) {
  return {
    mode: "color",
    color: CUTOUT_GREEN,
    similarity: 0.12,
    blend: 0.06,
    backdrop: prev && ["none", "color", "dark"].includes(prev.backdrop) ? prev.backdrop : "none",
    backdropColor: (prev && prev.backdropColor) || "#101826"
  };
}

/**
 * Changes to make to the clip once the cut-out file is in the media pool. Returns a new clip.
 * The clip now plays the cut-out from 0 (the file starts at the old in-point).
 */
export function applyCutoutToClip(clip, asset, { durSec, isImage }) {
  const next = { ...clip };
  next.personCut = {
    mediaId: clip.mediaId,
    sourcePath: clip.sourcePath || "",
    playbackUrl: clip.playbackUrl || "",
    proxyPath: clip.proxyPath || "",
    startSec: clip.startSec,
    endSec: clip.endSec,
    bgKey: clip.bgKey ? { ...clip.bgKey } : null,
    cutMediaId: asset.id,
    isImage: Boolean(isImage)
  };
  next.mediaId = asset.id;
  next.sourcePath = asset.sourcePath || asset.path || "";
  next.playbackUrl = asset.playbackUrl || "";
  next.proxyPath = "";
  if (isImage) {
    delete next.bgKey; // the PNG is already see-through
  } else {
    next.startSec = 0;
    next.endSec = Math.round(Math.max(0.05, Math.min(durSec, clip.endSec - clip.startSec)) * 1000) / 1000;
    next.bgKey = cutoutKey(clip.bgKey);
  }
  next.userLocked = true;
  return next;
}

/** Undo a cut-out (Restore original): a new clip, or null when the clip has none. */
export function restoreCutClip(clip) {
  const pc = clip && clip.personCut;
  if (!pc) return null;
  // Trims made after the cut-out carry over: the cut-out file starts at the old in-point.
  const off = pc.isImage ? null : pc.startSec;
  const next = {
    ...clip,
    mediaId: pc.mediaId,
    sourcePath: pc.sourcePath,
    playbackUrl: pc.playbackUrl,
    proxyPath: pc.proxyPath,
    startSec: off == null ? clip.startSec : Math.round((off + clip.startSec) * 1000) / 1000,
    endSec: off == null ? clip.endSec : Math.round((off + clip.endSec) * 1000) / 1000
  };
  if (pc.bgKey) next.bgKey = { ...pc.bgKey };
  else delete next.bgKey;
  delete next.personCut;
  return next;
}
