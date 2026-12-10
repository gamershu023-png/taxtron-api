/**
 * Belvoid Studio — Export modal (`desktop/export-modal.js`)
 *
 * - Local FFmpeg render: 720p / 1080p / 4K, 24 / 30 / 60 fps, bitrate presets, H.264 / HEVC,
 *   caption burn-in, live progress from the `ffmpeg-progress` event
 * - "Export Current Frame as PNG": FFmpeg single-frame render in the desktop app, canvas
 *   composite of the program viewer in the browser preview
 * - Cloud render fallback through the Belvoid / Taxtron API: upload-url → Firebase Storage
 *   upload (signed-in user's ID token) → cloud-render → render-status polling
 */

import { openModal } from "./belvoid-shell.js";
import {
  isTauriRuntime,
  pickExportOutputPath,
  pickSavePath,
  exportFramePng,
  listenEvent,
  cancelLocalRender,
  revealInExplorer,
  readLocalFileBytes,
  downloadBlob,
  openExternalUrl
} from "./tauri-bridge.js";
import { AI_API_BASE } from "./firebase-wallet.js";

export const RESOLUTIONS = [
  { value: 720, label: "720p HD" },
  { value: 1080, label: "1080p Full HD" },
  { value: 2160, label: "4K UHD (2160p)" }
];
export const FRAME_RATES = [24, 30, 60];
/** kbps per resolution for each preset; 0 = constant quality (CRF / CQ). */
export const BITRATE_PRESETS = {
  quality: { label: "Best quality (recommended)", kbps: { 720: 0, 1080: 0, 2160: 0 } },
  social: { label: "Made for uploading to social apps", kbps: { 720: 5000, 1080: 10000, 2160: 35000 } },
  high: { label: "Highest quality (big file, for archiving)", kbps: { 720: 8000, 1080: 16000, 2160: 60000 } },
  small: { label: "Small file (quick share)", kbps: { 720: 2500, 1080: 5000, 2160: 16000 } }
};
/**
 * One-click "made for" presets. `aspect: null` keeps the project's shape.
 * Picking a preset with another shape changes the canvas (clips re-fit to it).
 */
export const PLATFORM_PRESETS = [
  { id: "youtube", label: "YouTube", sub: "16:9 · 1080p HD", aspect: "16:9", res: 1080, fps: 30, bitrate: "quality", icon: "▶" },
  { id: "youtube4k", label: "YouTube 4K", sub: "16:9 · 2160p", aspect: "16:9", res: 2160, fps: 30, bitrate: "high", icon: "4K" },
  { id: "shorts", label: "Shorts · Reels · TikTok", sub: "9:16 · 1080p", aspect: "9:16", res: 1080, fps: 30, bitrate: "social", icon: "▮" },
  { id: "feed", label: "Instagram feed", sub: "4:5 · 1080p", aspect: "4:5", res: 1080, fps: 30, bitrate: "social", icon: "▭" },
  { id: "square", label: "Square post", sub: "1:1 · 1080p", aspect: "1:1", res: 1080, fps: 30, bitrate: "social", icon: "■" },
  { id: "share", label: "WhatsApp · quick share", sub: "Same shape · 720p small", aspect: null, res: 720, fps: 30, bitrate: "small", icon: "↗" }
];

/** The preset these settings match, if any. */
export function matchPlatformPreset(s, aspect) {
  return PLATFORM_PRESETS.find((p) => p.res === s.res && p.fps === s.fps && p.bitrate === s.bitrate && (!p.aspect || p.aspect === aspect)) || null;
}

const SETTINGS_KEY = "belvoid_export_settings";
/** Plain-language progress for the cloud worker's stages (its own messages are technical). */
const CLOUD_STAGE_WORDS = {
  transcribing: "Cloud: listening to your video…",
  directing_and_reviewing: "Cloud: putting your edit together…",
  rendering: "Cloud: making the MP4…",
  ready: "Cloud: done.",
  failed: "Cloud: something went wrong."
};
const CLOUD_MAX_SEC = 180;
const CLOUD_MAX_BYTES = 150 * 1024 * 1024;

function loadSettings() {
  try {
    return { res: 1080, fps: 60, bitrate: "quality", codec: "h264", burn: true, ...(JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") || {}) };
  } catch {
    return { res: 1080, fps: 60, bitrate: "quality", codec: "h264", burn: true };
  }
}

function saveSettings(s) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {
    // ignore
  }
}

/** Estimated output size in MB for a bitrate (kbps) and duration; CRF uses a typical rate. */
export function estimateSizeMb(kbps, res, durationSec) {
  const typical = { 720: 4500, 1080: 9000, 2160: 32000 }[res] || 9000;
  const v = kbps || typical;
  return ((v + 192) * durationSec) / 8 / 1024;
}

/** Map the EDL's V1 track to the cloud worker's `edl.cuts` contract (clipId keyed by media). */
export function buildCloudCuts(edl) {
  const map = { cut: "cut", dissolve: "dissolve", dip: "dissolve", whip: "whip_pan", slide: "whip_pan", zoom: "zoom_in" };
  return edl.videoClips
    .filter((c) => c.track === "V1" && c.kind !== "image")
    .sort((a, b) => (a.timelineStartSec || 0) - (b.timelineStartSec || 0))
    .map((c) => ({
      clipId: String(c.mediaId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32),
      inSec: Number(c.startSec) || 0,
      outSec: Number(c.endSec) || 0,
      startSec: Number(c.startSec) || 0,
      endSec: Number(c.endSec) || 0,
      speed: Math.max(0.65, Math.min(1.75, Number(c.speed) || 1)),
      transition: map[c.transition] || "cut",
      zoomPunch: Boolean(c.zoomPunch),
      fitMode: ["fit", "blur"].includes(c.fitMode) ? c.fitMode : "fill",
      flipH: Boolean(c.flipH),
      flipV: Boolean(c.flipV),
      freeze: Boolean(c.freeze),
      muteAudio: Boolean(c.muteAudio)
    }));
}

/**
 * Clip settings used on the timeline that the cloud worker reported it can't render,
 * in plain words, so the user hears about it instead of getting a silently different video.
 */
export function cloudUnsupportedSettings(cuts, workerFeatures) {
  const has = new Set(Array.isArray(workerFeatures) ? workerFeatures : []);
  const out = [];
  if (!has.has("fitMode") && cuts.some((c) => c.fitMode && c.fitMode !== "fill")) out.push("Fit / Blurred background framing (clips will fill the frame instead)");
  if (!has.has("flip") && cuts.some((c) => c.flipH || c.flipV)) out.push("Mirror / Flip");
  if (!has.has("freeze") && cuts.some((c) => c.freeze)) out.push("Freeze frames (they will play as normal video)");
  return out;
}

function mimeFor(media) {
  const ext = String(media?.name || "").split(".").pop().toLowerCase();
  return { mov: "video/quicktime", webm: "video/webm", mkv: "video/x-matroska", m4v: "video/mp4" }[ext] || "video/mp4";
}

export function installExportModal(host) {
  const { store, state, $ } = host;
  let activeModal = null;
  let progressHandler = null;

  // Progress events from the Rust renderer are also mirrored into the modal while it is open.
  listenEvent("ffmpeg-progress", (payload) => {
    if (progressHandler && payload && typeof payload === "object" && payload.stage !== "proxy") progressHandler(payload);
  }).catch(() => {});

  // Deliver page: add a bitrate select so both entry points share the same settings.
  const fpsRow = $("deliverFps")?.closest(".field-row");
  if (fpsRow && !$("deliverBitrate")) {
    const row = document.createElement("div");
    row.className = "field-row";
    row.innerHTML = `<label for="deliverBitrate">Bitrate</label>
      <select id="deliverBitrate" style="grid-column:2 / span 2;">
        <option value="0">Best quality (recommended)</option>
        <option value="2500">2.5 Mbps</option><option value="5000">5 Mbps</option>
        <option value="8000">8 Mbps</option><option value="10000">10 Mbps</option>
        <option value="16000">16 Mbps</option><option value="35000">35 Mbps</option>
        <option value="60000">60 Mbps</option>
      </select>`;
    fpsRow.after(row);
  }
  // Deliver page: the same one-click "made for" presets as the Export window.
  const videoSection = $("deliverResolution")?.closest(".inspector-section");
  if (videoSection && !$("bvDeliverPresets")) {
    const box = document.createElement("div");
    box.className = "inspector-section";
    box.innerHTML = `<h4>Made for</h4><div class="bv-ex-presets compact" id="bvDeliverPresets">${PLATFORM_PRESETS.map((p) => `<button type="button" data-preset="${p.id}" title="${p.label}: ${p.sub}"><i>${p.icon}</i><b>${p.label}</b><small>${p.sub}</small></button>`).join("")}</div><div class="bv-ex-preset-note" id="bvDeliverPresetNote"></div>`;
    videoSection.before(box);
    const mark = () => {
      const cur = { res: Number($("deliverResolution").value), fps: Number($("deliverFps").value), bitrate: Object.keys(BITRATE_PRESETS).find((k) => String(BITRATE_PRESETS[k].kbps[Number($("deliverResolution").value)]) === String($("deliverBitrate")?.value || 0)) || "quality" };
      const hit = matchPlatformPreset(cur, store.edl.aspectRatio);
      box.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.preset === hit?.id));
    };
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-preset]");
      if (!b) return;
      const p = PLATFORM_PRESETS.find((x) => x.id === b.dataset.preset);
      const before = store.edl.aspectRatio;
      if (p.aspect && p.aspect !== before) host.setAspect?.(p.aspect);
      $("deliverResolution").value = String(p.res);
      $("deliverFps").value = String(p.fps);
      const kbps = BITRATE_PRESETS[p.bitrate].kbps[p.res];
      if ($("deliverBitrate")) {
        ensureOption($("deliverBitrate"), kbps, `${(kbps / 1000).toFixed(1)} Mbps`);
        $("deliverBitrate").value = String(kbps);
      }
      saveSettings({ ...loadSettings(), res: p.res, fps: p.fps, bitrate: p.bitrate });
      $("bvDeliverPresetNote").textContent = p.aspect && p.aspect !== before ? `Canvas changed from ${before} to ${p.aspect}. Check the preview on the Edit page.` : `${p.label}: ${p.sub}, ${p.fps} fps.`;
      mark();
    });
    for (const id of ["deliverResolution", "deliverFps", "deliverBitrate"]) $(id)?.addEventListener("change", mark);
    store.subscribe(mark);
    setTimeout(mark, 0);
  }

  const ensureOption = (sel, value, label) => {
    if (sel && ![...sel.options].some((o) => o.value === String(value))) sel.add(new Option(label, String(value)));
  };

  const dims = (res) => host.getAspectDimensions(store.edl.aspectRatio, res);

  /** Browser fallback frame grab: composite the program canvases at the playhead. */
  const compositePreviewFrame = () => {
    const prevGuides = state.showSafeGuides;
    const prevSplit = state.splitView;
    state.showSafeGuides = false;
    state.splitView = false;
    try {
      host.renderPreviewNow();
      const gl = $("programGlCanvas");
      const c2d = $("program2dCanvas");
      const ov = $("programOverlayCanvas");
      const base = c2d && c2d.style.display !== "none" ? c2d : gl;
      const out = document.createElement("canvas");
      out.width = base.width;
      out.height = base.height;
      const ctx = out.getContext("2d");
      ctx.drawImage(base, 0, 0);
      if (ov) ctx.drawImage(ov, 0, 0, out.width, out.height);
      return out;
    } finally {
      state.showSafeGuides = prevGuides;
      state.splitView = prevSplit;
      host.renderPreviewNow();
    }
  };

  /** Export the frame under the playhead as PNG at the chosen resolution. */
  const exportFrame = async (res = 1080) => {
    if (!store.edl.videoClips.length && !(store.edl.motionGraphics || []).length) {
      host.showToast("Nothing on the timeline to export yet.", "error");
      return null;
    }
    const at = Math.max(0, state.playheadSec);
    const base = (store.edl.projectTitle || "Belvoid_Frame").replace(/[^a-zA-Z0-9_-]+/g, "_");
    const name = `${base}_${at.toFixed(2).replace(".", "s")}.png`;
    if (isTauriRuntime()) {
      const path = await pickSavePath({ title: "Export Current Frame as PNG", defaultPath: name, filters: [{ name: "PNG Image", extensions: ["png"] }] });
      if (!path) return null;
      const d = dims(res);
      const payload = store.toRustRenderPayload({ width: d.width, height: d.height, fps: store.edl.fps || 30 });
      host.showToast("Saving this frame…");
      const res = await exportFramePng(payload, at, path);
      const outPath = typeof res === "string" && res ? res : res?.outputPath || path;
      host.showToast(`Frame saved: ${outPath}`);
      host.appendLog("deliverConsoleLog", `PNG frame @ ${at.toFixed(3)}s → ${outPath}`);
      return { outputPath: outPath };
    }
    const canvas = compositePreviewFrame();
    let blob;
    try {
      blob = await new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Canvas export failed"))), "image/png"));
    } catch {
      throw new Error("This frame contains cross-origin media and cannot be captured in the browser preview. Use the desktop app.");
    }
    downloadBlob(blob, name, "image/png");
    host.showToast(`Downloaded ${name} (${canvas.width}×${canvas.height} preview frame).`);
    return { outputPath: name };
  };

  // ---------------------------------------------------------------------------
  // Cloud render fallback
  // ---------------------------------------------------------------------------
  const apiBase = () => (/^https?:/.test(location.origin) && /belvoid\.com|taxtron\.in/.test(location.host) ? `${location.origin}/api` : AI_API_BASE);

  const uploadToFirebase = async (bucket, storagePath, bytes, contentType, token, onProgress) => {
    const url = `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(bucket)}/o?uploadType=media&name=${encodeURIComponent(storagePath)}`;
    const body = bytes instanceof Blob ? bytes : new Blob([bytes], { type: contentType });
    const res = await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", url);
      xhr.setRequestHeader("Content-Type", contentType);
      if (token) xhr.setRequestHeader("Authorization", `Firebase ${token}`);
      xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(e.loaded / e.total);
      xhr.onload = () => resolve(xhr);
      xhr.onerror = () => reject(new Error("Network error while uploading to Firebase Storage."));
      xhr.send(body);
    });
    if (res.status < 200 || res.status >= 300) throw new Error(`Storage upload failed (HTTP ${res.status}). Sign in and check storage rules.`);
    let meta = {};
    try {
      meta = JSON.parse(res.responseText || "{}");
    } catch {
      meta = {};
    }
    const tokenParam = String(meta.downloadTokens || "").split(",")[0];
    return {
      storagePath,
      downloadUrl: tokenParam
        ? `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(bucket)}/o/${encodeURIComponent(storagePath)}?alt=media&token=${tokenParam}`
        : ""
    };
  };

  const readSourceBytes = async (media) => {
    if (media.file instanceof Blob) return media.file;
    if (media.sourcePath && isTauriRuntime()) return new Blob([await readLocalFileBytes(media.sourcePath)], { type: mimeFor(media) });
    if (media.playbackUrl) {
      const r = await fetch(media.playbackUrl);
      if (!r.ok) throw new Error(`Could not read ${media.name}.`);
      return r.blob();
    }
    throw new Error(`Source for ${media.name} is unavailable.`);
  };

  const cloudRender = async ({ res, fps, onStage, isCancelled }) => {
    const wallet = host.walletClient;
    const user = wallet?.user;
    if (!user) throw new Error("Sign in first (top right) to render in the cloud.");
    const total = store.getTotalDuration();
    if (total > CLOUD_MAX_SEC + 0.5) throw new Error(`Cloud render is capped at ${CLOUD_MAX_SEC}s (timeline is ${Math.round(total)}s). Render locally for unlimited length.`);
    const cuts = buildCloudCuts(store.edl);
    if (!cuts.length) throw new Error("Cloud render needs at least one video clip on V1.");
    const token = await wallet.getBearerToken().catch(() => "");
    const authHeaders = { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) };
    const mediaIds = [...new Set(store.edl.videoClips.filter((c) => c.track === "V1" && c.kind !== "image").map((c) => c.mediaId))];
    const medias = mediaIds.map((id) => state.mediaPool.get(id)).filter(Boolean);
    if (medias.length !== mediaIds.length) throw new Error("Some V1 media is offline. Relink it before cloud rendering.");

    onStage("Preparing upload slots…", 3);
    const prep = await host.fetchWithTimeout(`${apiBase()}/upload-url`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        userId: user.uid,
        files: medias.map((m) => ({
          clipId: String(m.id).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32),
          fileName: m.name,
          contentType: mimeFor(m),
          sizeBytes: m.sizeBytes || 0
        }))
      })
    }, 30_000);
    const prepData = await prep.json().catch(() => ({}));
    if (!prep.ok) throw new Error(prepData.error || `upload-url failed (HTTP ${prep.status}).`);
    if (!prepData.cloudConfigured) throw new Error(prepData.reason || "Cloud rendering is not configured on the server.");

    const inputPaths = {};
    const inputUrls = {};
    for (let i = 0; i < prepData.uploads.length; i++) {
      if (isCancelled()) throw new Error("Cancelled.");
      const slot = prepData.uploads[i];
      const media = medias.find((m) => String(m.id).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32) === slot.clipId);
      const blob = await readSourceBytes(media);
      if (blob.size > CLOUD_MAX_BYTES) throw new Error(`${media.name} exceeds the 150 MB cloud upload limit.`);
      const up = await uploadToFirebase(slot.bucket || prepData.bucket, slot.storagePath, blob, slot.contentType || "video/mp4", token, (r) =>
        onStage(`Uploading ${i + 1}/${prepData.uploads.length}: ${media.name} (${Math.round(r * 100)}%)`, 5 + ((i + r) / prepData.uploads.length) * 25)
      );
      inputPaths[slot.clipId] = up.storagePath;
      if (up.downloadUrl) inputUrls[slot.clipId] = up.downloadUrl;
    }

    onStage("Dispatching to the cloud GPU worker…", 32);
    const edl = store.edl;
    const captionsPlain = edl.burnCaptions
      ? edl.captions.map((c) => ({ startSec: c.startSec, endSec: c.endSec, text: c.text || (c.words || []).map((w) => w.text).join(" ") }))
      : [];
    const renderRes = await host.fetchWithTimeout(`${apiBase()}/cloud-render`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        jobId: prepData.jobId,
        userId: user.uid,
        projectTitle: edl.projectTitle,
        edl: { cuts, totalDuration: total, captions: captionsPlain },
        captionOptions: { burn: Boolean(edl.burnCaptions), style: edl.captionStyle },
        aspectRatio: edl.aspectRatio,
        quality: `${res === 2160 ? 1080 : res}p`,
        fps,
        storageBucket: prepData.bucket,
        inputPaths,
        inputUrls,
        colorGrade: edl.colorGrade,
        musicDuckingDb: edl.musicDuckingDb
      })
    }, 60_000);
    const renderData = await renderRes.json().catch(() => ({}));
    if (!renderRes.ok) throw new Error(renderData.error || `cloud-render failed (HTTP ${renderRes.status}).`);
    if (!renderData.cloudConfigured) throw new Error(renderData.reason || "Cloud worker unavailable right now.");
    const skipped = cloudUnsupportedSettings(cuts, renderData.workerFeatures);
    if (skipped.length) onStage(`Heads up: the cloud server can't do ${skipped.join(", ")} yet. Render on this PC to keep them.`, 34);

    const jobId = renderData.jobId;
    const started = Date.now();
    while (!isCancelled()) {
      await new Promise((r) => setTimeout(r, 4000));
      const st = await host
        .fetchWithTimeout(`${apiBase()}/render-status?jobId=${encodeURIComponent(jobId)}&userId=${encodeURIComponent(user.uid)}`, { headers: authHeaders }, 20_000)
        .then((r) => r.json())
        .catch(() => null);
      const job = st?.job;
      if (job) {
        onStage(CLOUD_STAGE_WORDS[job.stage] || "Working on your video…", 35 + (Number(job.progress) || 0) * 0.65);
        if (job.stage === "ready" && (job.downloadUrl || job.outputUrl)) return { jobId, downloadUrl: job.downloadUrl || job.outputUrl, skipped };
        if (job.stage === "failed") throw new Error(job.error || "Cloud render failed.");
      }
      if (Date.now() - started > 25 * 60 * 1000) throw new Error("Cloud render timed out after 25 minutes.");
    }
    throw new Error("Cancelled.");
  };

  // ---------------------------------------------------------------------------
  // Modal
  // ---------------------------------------------------------------------------
  const open = () => {
    if (activeModal) return activeModal;
    const s = loadSettings();
    const desktop = isTauriRuntime();
    // The local render plays the main track (V1) back to back and ends with it, so music,
    // titles or layers that run past the last V1 clip are trimmed. Show that length, not the
    // longest track's, so the size estimate and the finished file agree.
    const timelineTotal = store.getTotalDuration();
    const v1Total = (store.edl.videoClips || [])
      .filter((c) => c.track === "V1")
      .reduce((sum, c) => sum + Math.max(0.1, (c.endSec - c.startSec) / Math.max(0.25, c.speed || 1)), 0);
    const total = desktop && v1Total > 0 ? Math.min(timelineTotal, v1Total) : timelineTotal;
    const trimmedTail = desktop && v1Total > 0 && timelineTotal > v1Total + 0.5 ? timelineTotal - v1Total : 0;
    const bodyHtml = `
      <div class="bv-export">
        <div class="bv-field"><span>Made for</span>
          <div class="bv-ex-presets" id="bvExPresets">${PLATFORM_PRESETS.map((p) => `<button type="button" data-preset="${p.id}" title="${p.label}: ${p.sub}"><i>${p.icon}</i><b>${p.label}</b><small>${p.sub}</small></button>`).join("")}</div>
          <div class="bv-ex-preset-note" id="bvExPresetNote"></div></div>
        <div class="bv-export-grid">
          <div class="bv-field"><span>Resolution</span>
            <div class="bv-seg" id="bvExRes">${RESOLUTIONS.map((r) => `<button type="button" data-v="${r.value}" class="${r.value === s.res ? "active" : ""}">${r.label}</button>`).join("")}</div></div>
          <div class="bv-field"><span>Frame rate</span>
            <div class="bv-seg" id="bvExFps">${FRAME_RATES.map((f) => `<button type="button" data-v="${f}" class="${f === s.fps ? "active" : ""}">${f} fps</button>`).join("")}</div></div>
          <div class="bv-field bv-ex-adv"><span title="Bitrate">Quality</span>
            <select id="bvExBitrate">${Object.entries(BITRATE_PRESETS).map(([k, p]) => `<option value="${k}" ${k === s.bitrate ? "selected" : ""}>${p.label}</option>`).join("")}</select></div>
          <div class="bv-field bv-ex-adv"><span>File type</span>
            <select id="bvExCodec" title="H.264 uses your graphics card when it can (NVENC / AMF / QSV). HEVC (H.265) needs an NVIDIA card and falls back to H.264."><option value="h264" ${s.codec !== "hevc" ? "selected" : ""}>Standard MP4: plays everywhere (H.264)</option><option value="hevc" ${s.codec === "hevc" ? "selected" : ""}>Smaller file: newer devices, NVIDIA cards (HEVC)</option></select></div>
        </div>
        <label class="bv-check"><input type="checkbox" id="bvExBurn" ${s.burn ? "checked" : ""}/> Show captions &amp; text titles in the video</label>
        <div class="bv-export-summary" id="bvExSummary"></div>
        <div class="bv-field"><span>Destination</span>
          <div class="bv-path-row"><input type="text" id="bvExPath" placeholder="${desktop ? "Choose where to save the .mp4…" : "Local render needs the desktop app"}" value="${host.escapeHtml($("deliverOutputPath")?.value || "")}" ${desktop ? "" : "disabled"}/>
          <button type="button" class="btn btn-xs" id="bvExBrowse" ${desktop ? "" : "disabled"}>Browse…</button></div></div>
        <div class="bv-progress" id="bvExProgressWrap" hidden><div class="bv-progress-fill" id="bvExProgress"></div></div>
        <div class="bv-export-status" id="bvExStatus">${desktop ? `Local render · 0 credits · ${total.toFixed(1)}s video${trimmedTail ? ` · the video ends with your main track, so ${trimmedTail.toFixed(1)}s of music or titles after it is left out` : ""}` : "Browser preview: export a PNG frame here, or render in the cloud (sign-in required, ≤180s)."}</div>
        <div class="bv-export-cloud" id="bvExCloudBox">
          <strong>Cloud render fallback</strong>
          <p>Uploads your main video clips (up to 150 MB each) and renders cuts, captions, color, framing (Fill / Fit / Blurred background), mirror and freeze frames on the Belvoid cloud. Photos, extra video layers, animations and text graphics only come out in a render on this PC.</p>
        </div>
      </div>`;
    const m = openModal({
      title: "Export",
      subtitle: `${store.edl.projectTitle || "Untitled"} · ${store.edl.aspectRatio}`,
      bodyHtml,
      wide: true,
      className: "bv-export-modal",
      actions: [
        { id: "bvExFrame", label: "Export Current Frame as PNG", onClick: () => (runFrame(), false) },
        { id: "bvExCloud", label: "Cloud Render", onClick: () => (runCloud(), false) },
        { id: "bvExClose", label: "Close", onClick: () => (cancelOrClose(), false) },
        { id: "bvExRender", label: desktop ? "Render MP4" : "Render MP4 (desktop app)", kind: "primary", onClick: () => (runLocal(), false) }
      ],
      onClose: () => {
        activeModal = null;
        progressHandler = null;
      }
    });
    activeModal = m;
    const q = (id) => m.el.querySelector(`#${id}`);
    const cur = { ...s };
    let busy = null; // "local" | "cloud" | "frame"
    let cloudCancelled = false;

    const btn = (id) => m.el.querySelector(`[data-action="${id}"]`);
    const setBusy = (kind) => {
      busy = kind;
      for (const id of ["bvExFrame", "bvExCloud", "bvExRender"]) if (btn(id)) btn(id).disabled = Boolean(kind);
      if (btn("bvExClose")) btn("bvExClose").textContent = kind === "local" || kind === "cloud" ? "Cancel Render" : "Close";
      q("bvExProgressWrap").hidden = !(kind === "local" || kind === "cloud");
    };
    const setProgress = (pct, text) => {
      q("bvExProgress").style.width = `${Math.max(0, Math.min(100, pct)).toFixed(1)}%`;
      if (text) q("bvExStatus").textContent = text;
    };
    const markPreset = () => {
      const hit = matchPlatformPreset(cur, store.edl.aspectRatio);
      q("bvExPresets").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.preset === hit?.id));
    };
    const syncSegs = () => {
      q("bvExRes").querySelectorAll("button").forEach((x) => x.classList.toggle("active", Number(x.dataset.v) === cur.res));
      q("bvExFps").querySelectorAll("button").forEach((x) => x.classList.toggle("active", Number(x.dataset.v) === cur.fps));
      q("bvExBitrate").value = cur.bitrate;
    };
    q("bvExPresets").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-preset]");
      if (!b || busy) return;
      const p = PLATFORM_PRESETS.find((x) => x.id === b.dataset.preset);
      const before = store.edl.aspectRatio;
      Object.assign(cur, { res: p.res, fps: p.fps, bitrate: p.bitrate });
      if (p.aspect && p.aspect !== before) {
        host.setAspect?.(p.aspect);
        q("bvExPresetNote").textContent = `Canvas changed from ${before} to ${p.aspect} for ${p.label}. Check the preview behind this window: clips fill the new shape. Undo with View › Aspect ${before}.`;
        const sub = m.el.querySelector(".bv-modal-sub");
        if (sub) sub.textContent = `${store.edl.projectTitle || "Untitled"} · ${store.edl.aspectRatio}`;
      } else {
        q("bvExPresetNote").textContent = `${p.label}: ${p.sub}, ${p.fps} fps, ${BITRATE_PRESETS[p.bitrate].label.toLowerCase()}.`;
      }
      syncSegs();
      summary();
    });
    const summary = () => {
      markPreset();
      const d = dims(cur.res);
      const kbps = BITRATE_PRESETS[cur.bitrate]?.kbps[cur.res] || 0;
      const mb = estimateSizeMb(kbps, cur.res, total);
      q("bvExSummary").innerHTML = `<span>${d.width}×${d.height}</span><span>${cur.fps} fps</span><span>${kbps ? `${(kbps / 1000).toFixed(1)} Mbps` : "Best quality"}</span><span>≈ ${mb < 1024 ? `${mb.toFixed(0)} MB` : `${(mb / 1024).toFixed(2)} GB`}</span><span>${total.toFixed(1)}s</span>`;
      saveSettings(cur);
    };
    const seg = (id, key) =>
      q(id).addEventListener("click", (e) => {
        const b = e.target.closest("button[data-v]");
        if (!b || busy) return;
        q(id).querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
        cur[key] = Number(b.dataset.v);
        summary();
      });
    seg("bvExRes", "res");
    seg("bvExFps", "fps");
    q("bvExBitrate").addEventListener("change", (e) => {
      cur.bitrate = e.target.value;
      summary();
    });
    q("bvExCodec").addEventListener("change", (e) => {
      cur.codec = e.target.value;
      summary();
    });
    q("bvExBurn").addEventListener("change", (e) => {
      cur.burn = e.target.checked;
      summary();
    });
    q("bvExBrowse").addEventListener("click", async () => {
      const base = (store.edl.projectTitle || "Belvoid_Export").replace(/[^a-zA-Z0-9_-]+/g, "_");
      const p = await pickExportOutputPath(`${base}_${cur.res}p${cur.fps}.mp4`);
      if (p) q("bvExPath").value = p;
    });
    summary();

    const runLocal = async () => {
      if (!desktop) {
        q("bvExStatus").textContent = "Exporting on your PC needs the Belvoid Studio desktop app. Use Cloud Render here, or download the app.";
        return;
      }
      const kbps = BITRATE_PRESETS[cur.bitrate]?.kbps[cur.res] || 0;
      ensureOption($("deliverBitrate"), kbps, `${(kbps / 1000).toFixed(1)} Mbps`);
      setBusy("local");
      setProgress(1, "Starting local FFmpeg render…");
      progressHandler = (p) => {
        const pct = Number(p.percent) || 0;
        setProgress(pct, `Encoding ${pct.toFixed(1)}% ${p.speed ? `· ${p.speed}` : ""} ${p.fps ? `· ${p.fps} fps` : ""}`);
      };
      try {
        const outcome = await host.startLocalDeliverRender({
          outputPath: q("bvExPath").value.trim(),
          resHeight: cur.res,
          fps: cur.fps,
          bitrateKbps: kbps,
          codec: cur.codec,
          burnCaptions: cur.burn
        });
        if (!outcome) {
          setProgress(0, "Render not started.");
        } else {
          const outPath = outcome.outputPath || q("bvExPath").value;
          setProgress(100, `Done · ${outcome.encoder || "encoder"} · ${outPath}`);
          q("bvExPath").value = outPath;
          const reveal = document.createElement("button");
          reveal.type = "button";
          reveal.className = "btn btn-xs";
          reveal.textContent = "Show in Folder";
          reveal.addEventListener("click", () => revealInExplorer(outPath).catch(() => {}));
          q("bvExStatus").append(" ", reveal);
        }
      } catch (err) {
        setProgress(0, `Render failed: ${err?.message || err}`);
      } finally {
        progressHandler = null;
        setBusy(null);
      }
    };

    const runFrame = async () => {
      setBusy("frame");
      try {
        const out = await exportFrame(cur.res);
        if (out) q("bvExStatus").textContent = `Frame exported: ${out.outputPath || ""}`;
      } catch (err) {
        q("bvExStatus").textContent = `Frame export failed: ${err?.message || err}`;
      } finally {
        setBusy(null);
      }
    };

    const runCloud = async () => {
      cloudCancelled = false;
      setBusy("cloud");
      setProgress(2, "Starting cloud render…");
      try {
        const result = await cloudRender({
          res: cur.res,
          fps: cur.fps,
          onStage: (text, pct) => setProgress(pct, text),
          isCancelled: () => cloudCancelled
        });
        setProgress(100, "Cloud render ready.");
        const box = q("bvExCloudBox");
        const skippedNote = result.skipped?.length
          ? `<p class="bv-export-warn">Not included in this cloud video: ${result.skipped.map((t) => host.escapeHtml(t)).join("; ")}. Use Render MP4 on this PC to keep them.</p>`
          : "";
        box.innerHTML = `<strong>Cloud render ready</strong><p><a href="#" id="bvExCloudLink">Download the MP4</a> (job ${host.escapeHtml(result.jobId)})</p>${skippedNote}`;
        box.querySelector("#bvExCloudLink").addEventListener("click", (e) => {
          e.preventDefault();
          if (desktop) openExternalUrl(result.downloadUrl).catch((err) => host.showToast(`Could not open link: ${err}`, "error"));
          else window.open(result.downloadUrl, "_blank", "noopener");
        });
      } catch (err) {
        setProgress(0, `Cloud render: ${err?.message || err}`);
      } finally {
        setBusy(null);
      }
    };

    const cancelOrClose = async () => {
      if (busy === "local") {
        await cancelLocalRender().catch(() => {});
        q("bvExStatus").textContent = "Cancelling…";
        return;
      }
      if (busy === "cloud") {
        cloudCancelled = true;
        q("bvExStatus").textContent = "Cancelling cloud render (uploads already sent stay private to your account)…";
        return;
      }
      m.close();
    };
    return m;
  };

  return { open, exportFrame };
}
