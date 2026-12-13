/**
 * Belvoid Studio — Thumbnails & filmstrips (`desktop/media-thumbs.js`)
 *
 * - Poster frames for videos and pictures in the media bin (Edit dock + Media page)
 * - Hover a video in the bin to scrub through it
 * - Filmstrip frames along every video clip on the timeline, matched to the clip's
 *   in point, speed and zoom (like CapCut / Premiere), so cuts are easy to find
 *
 * Frames are read from the same preview copy the viewer plays (one hidden <video>,
 * one file at a time). Canvases are only drawn onto other canvases, never read back,
 * so local asset:// files work even when the browser marks them cross-origin.
 */

const STRIP_H = 54; // px height of each stored filmstrip frame
const MAX_FRAMES = 48;

export function installMediaThumbs(host) {
  const { store, state, $ } = host;
  const strips = new Map(); // mediaId -> { status, canvas, frameW, times: number[], url }
  const queue = [];
  let working = false;
  let enabled = localStorage.getItem("belvoid_pref_filmstrips") !== "0";

  const aspectOf = (asset) => {
    const w = Number(asset.width) || 16;
    const h = Number(asset.height) || 9;
    return Math.max(0.3, Math.min(3, w / h));
  };

  const waitFor = (el, evt, ms) =>
    new Promise((resolve) => {
      let done = false;
      const fin = (ok) => {
        if (done) return;
        done = true;
        el.removeEventListener(evt, onEvt);
        el.removeEventListener("error", onErr);
        clearTimeout(timer);
        resolve(ok);
      };
      const onEvt = () => fin(true);
      const onErr = () => fin(false);
      const timer = setTimeout(() => fin(false), ms);
      el.addEventListener(evt, onEvt);
      el.addEventListener("error", onErr);
    });

  const loadImage = (url) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });

  /** Build the filmstrip for one asset: up to 48 frames spread over its length. */
  const buildStrip = async (asset) => {
    const url = asset.playbackUrl;
    const entry = { status: "working", canvas: null, frameW: 0, times: [], url };
    strips.set(asset.id, entry);
    const frameW = Math.round(STRIP_H * aspectOf(asset));
    if (asset.kind === "image") {
      const img = await loadImage(url);
      if (!img) {
        entry.status = "failed";
        return;
      }
      const c = document.createElement("canvas");
      c.width = frameW;
      c.height = STRIP_H;
      drawCover(c.getContext("2d"), img, 0, 0, frameW, STRIP_H, img.naturalWidth, img.naturalHeight);
      Object.assign(entry, { status: "ready", canvas: c, frameW, times: [0] });
      return;
    }
    const v = document.createElement("video");
    v.muted = true;
    v.preload = "auto";
    v.playsInline = true;
    v.src = url;
    const ok = await waitFor(v, "loadeddata", 8000);
    const dur = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : Number(asset.durationSec) || 0;
    if (!ok || !dur) {
      v.removeAttribute("src");
      v.load();
      entry.status = "failed";
      return;
    }
    const count = Math.max(1, Math.min(MAX_FRAMES, Math.ceil(dur / 1.5)));
    const c = document.createElement("canvas");
    c.width = frameW * count;
    c.height = STRIP_H;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0d1422";
    ctx.fillRect(0, 0, c.width, c.height);
    const times = [];
    Object.assign(entry, { canvas: c, frameW, times });
    for (let i = 0; i < count; i += 1) {
      const t = Math.min(dur - 0.05, ((i + 0.5) / count) * dur);
      v.currentTime = Math.max(0, t);
      await waitFor(v, "seeked", 2500);
      try {
        drawCover(ctx, v, i * frameW, 0, frameW, STRIP_H, v.videoWidth, v.videoHeight);
      } catch {
        // decoding hiccup: leave the frame dark
      }
      times.push(t);
      // The first frame is enough for posters; show it right away.
      if (i === 0 || i === count - 1 || i % 8 === 7) {
        entry.status = i === count - 1 ? "ready" : "partial";
        scheduleDecorate();
      }
    }
    entry.status = "ready";
    v.removeAttribute("src");
    v.load();
  };

  function drawCover(ctx, src, dx, dy, dw, dh, sw, sh) {
    if (!sw || !sh) return;
    const s = Math.max(dw / sw, dh / sh);
    const w = dw / s;
    const h = dh / s;
    ctx.drawImage(src, (sw - w) / 2, (sh - h) / 2, w, h, dx, dy, dw, dh);
  }

  const pump = async () => {
    if (working) return;
    working = true;
    while (queue.length) {
      const id = queue.shift();
      const asset = state.mediaPool.get(id);
      if (!asset) continue;
      try {
        await buildStrip(asset);
      } catch {
        strips.set(id, { status: "failed" });
      }
      scheduleDecorate();
    }
    working = false;
  };

  /** The strip for an asset, queuing it when missing or when its preview file changed. */
  const stripFor = (asset) => {
    if (!asset || asset.kind === "audio" || !asset.playbackUrl) return null;
    if (asset.proxyStatus === "generating") return null;
    const s = strips.get(asset.id);
    if (s && s.url === asset.playbackUrl) return s;
    if (s?.status === "working") return s;
    if (!queue.includes(asset.id)) {
      queue.push(asset.id);
      strips.set(asset.id, { status: "queued", url: asset.playbackUrl });
      pump();
    }
    return strips.get(asset.id);
  };

  /** Index of the stored frame closest to `sec` of the source. */
  const frameIndex = (s, sec) => {
    const n = s.times.length;
    if (n <= 1) return 0;
    const span = s.times[n - 1] - s.times[0];
    const step = span / (n - 1) || 1;
    return Math.max(0, Math.min(n - 1, Math.round((sec - s.times[0]) / step)));
  };

  // ------------------------------------------------------------------ media bin posters
  const posterInto = (host_, asset, w, h) => {
    const s = stripFor(asset);
    if (!s?.canvas || !s.times.length) return false;
    let cv = host_.querySelector("canvas.bv-thumb");
    if (!cv) {
      cv = document.createElement("canvas");
      cv.className = "bv-thumb";
      host_.prepend(cv);
    }
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext("2d");
    const idx = Math.min(s.times.length - 1, Math.floor(s.times.length * 0.25));
    ctx.drawImage(s.canvas, idx * s.frameW, 0, s.frameW, STRIP_H, 0, 0, w, h);
    host_.classList.add("bv-has-thumb");
    return true;
  };

  const decorateBin = () => {
    document.querySelectorAll(".media-card[data-media-id]").forEach((card) => {
      const asset = state.mediaPool.get(card.dataset.mediaId);
      const box = card.querySelector(".media-thumb");
      if (!asset || !box || asset.kind === "audio" || box.querySelector("canvas.bv-thumb")) return;
      if (posterInto(box, asset, 96, 54)) box.dataset.kindLabel = asset.kind === "image" ? "IMG" : `${asset.durationSec.toFixed(0)}s`;
    });
    document.querySelectorAll(".media-tile[data-media-id]").forEach((tile) => {
      const asset = state.mediaPool.get(tile.dataset.mediaId);
      const box = tile.querySelector(".media-tile-preview");
      if (!asset || !box || asset.kind !== "video" || box.querySelector("canvas.bv-thumb")) return;
      if (posterInto(box, asset, 320, 180) && !box.dataset.bvScrub) {
        box.dataset.bvScrub = "1";
        box.addEventListener("mousemove", (e) => {
          const s = strips.get(asset.id);
          const cv = box.querySelector("canvas.bv-thumb");
          if (!s?.canvas || !cv) return;
          const r = box.getBoundingClientRect();
          const frac = Math.max(0, Math.min(0.999, (e.clientX - r.left) / r.width));
          const idx = Math.min(s.times.length - 1, Math.floor(frac * s.times.length));
          cv.getContext("2d").drawImage(s.canvas, idx * s.frameW, 0, s.frameW, STRIP_H, 0, 0, cv.width, cv.height);
          box.style.setProperty("--bv-scrub", `${(frac * 100).toFixed(1)}%`);
          box.classList.add("bv-scrubbing");
        });
        box.addEventListener("mouseleave", () => {
          box.classList.remove("bv-scrubbing");
          box.querySelector("canvas.bv-thumb")?.remove();
          posterInto(box, asset, 320, 180);
        });
      }
    });
  };

  // ------------------------------------------------------------------ timeline filmstrips
  // Long timelines: only clips near the visible part of the timeline get a filmstrip, every size
  // is read before anything is written (no layout per clip), and a strip already drawn for the same
  // clip, size and zoom is moved onto the new element instead of being drawn again after each edit.
  const stripCache = new Map();
  const STRIP_CACHE_MAX = 300;
  const decorateTimeline = () => {
    if (!enabled) return;
    const pps = Math.max(0.5, Number(state.pxPerSec) || 40);
    const els = [...document.querySelectorAll(".track-lane .timeline-clip[data-item-id]:not(.audio):not(.gfx)")].filter((el) => !el.querySelector("canvas.bv-filmstrip"));
    if (!els.length) return;
    const clips = new Map(store.edl.videoClips.map((c) => [c.id, c]));
    const scroller = document.getElementById("timelineScroll");
    const viewW = scroller ? scroller.clientWidth || 1600 : Infinity;
    const from = scroller ? scroller.scrollLeft - Math.max(800, viewW) : -Infinity;
    const to = scroller ? scroller.scrollLeft + viewW * 2 + 800 : Infinity;
    const laneH = els[0].clientHeight || 28;
    const jobs = [];
    for (const el of els) {
      const clip = clips.get(el.dataset.itemId);
      if (!clip) continue;
      const left = parseFloat(el.style.left) || 0;
      const styleW = parseFloat(el.style.width);
      const w = Math.min(6000, Math.max(1, Math.round(Number.isFinite(styleW) ? styleW : el.getBoundingClientRect().width)));
      if (left + w < from || left > to) continue; // off screen: drawn when scrolled into view
      const s = stripFor(state.mediaPool.get(clip.mediaId));
      if (!s?.canvas || !s.times.length) continue;
      jobs.push({ el, clip, s, w });
    }
    const h = Math.max(12, Math.round(laneH));
    for (const { el, clip, s, w } of jobs) {
      const speed = Math.max(0.25, Number(clip.speed) || 1);
      const key = [clip.id, clip.mediaId, clip.startSec, speed, clip.freeze ? 1 : 0, w, h, pps, s.times.length, s.status].join("|");
      let cv = stripCache.get(key);
      if (!cv || (cv.isConnected && cv.parentNode !== el)) {
        cv = document.createElement("canvas");
        cv.className = "bv-filmstrip";
        cv.width = w;
        cv.height = h;
        const ctx = cv.getContext("2d");
        const fw = Math.max(8, Math.round(h * (s.frameW / STRIP_H)));
        for (let x = 0; x < w; x += fw) {
          const src = clip.freeze ? Number(clip.startSec) || 0 : (Number(clip.startSec) || 0) + ((x + fw / 2) / pps) * speed;
          const idx = frameIndex(s, src);
          ctx.drawImage(s.canvas, idx * s.frameW, 0, s.frameW, STRIP_H, x, 0, fw, h);
        }
        stripCache.delete(key);
        stripCache.set(key, cv);
        if (stripCache.size > STRIP_CACHE_MAX) stripCache.delete(stripCache.keys().next().value);
      }
      el.prepend(cv);
      el.classList.add("bv-has-strip");
    }
  };

  let queued = false;
  function scheduleDecorate() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      decorateBin();
      decorateTimeline();
    });
  }

  const watch = (id) => {
    const el = $(id);
    if (el) new MutationObserver(scheduleDecorate).observe(el, { childList: true, subtree: true });
  };
  watch("timelineTracksContainer");
  document.getElementById("timelineScroll")?.addEventListener("scroll", scheduleDecorate, { passive: true });
  watch("editMediaPoolList");
  watch("mediaPageGrid");
  store.subscribe(scheduleDecorate);
  scheduleDecorate();

  /** Draw a poster frame of a media item into `canvas` (cover). False when not ready yet. */
  const drawPoster = (canvas, mediaId) => {
    const asset = state.mediaPool.get(mediaId);
    const s = stripFor(asset);
    if (!s?.canvas || !s.times.length) return false;
    const idx = Math.min(s.times.length - 1, Math.floor(s.times.length * 0.25));
    canvas.getContext("2d").drawImage(s.canvas, idx * s.frameW, 0, s.frameW, STRIP_H, 0, 0, canvas.width, canvas.height);
    return true;
  };
  host.drawMediaPoster = drawPoster;

  return {
    drawPoster,
    setEnabled(on) {
      enabled = Boolean(on);
      localStorage.setItem("belvoid_pref_filmstrips", enabled ? "1" : "0");
      document.querySelectorAll("canvas.bv-filmstrip").forEach((c) => c.remove());
      document.querySelectorAll(".bv-has-strip").forEach((c) => c.classList.remove("bv-has-strip"));
      scheduleDecorate();
    },
    isEnabled: () => enabled,
    refresh: scheduleDecorate
  };
}
