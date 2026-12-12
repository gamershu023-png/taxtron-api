/**
 * Belvoid Studio — AI person cut-out (`desktop/person-cutout.js`, 2.12.0)
 *
 * "Cut out person (no green screen)": select a clip, press Start. Every frame is looked at on this
 * PC with Google's MediaPipe selfie segmenter (free; the video never leaves the PC; the small model
 * is downloaded once). FFmpeg then makes a copy where everything but the person is flat green and
 * the clip switches to it with a colour key, so the person stands over the tracks below in the
 * preview and the export. Photos become a see-through PNG. One Undo step; "Restore original" in the
 * same window puts the old clip back (trims made since are kept).
 *
 * Backend: Tauri commands save_cutout_mask + build_person_cutout (src-tauri/src/lib.rs). Tests swap
 * `api.backend` and `api.urls` (see tests/smoke/desktop-person-cutout.cjs).
 */

import { openModal } from "./belvoid-shell.js";
import { isTauriRuntime, invokeCommand } from "./tauri-bridge.js";
import { MEDIAPIPE_URLS, cutoutPlan, cutoutEtaText, maskToGray, personShare, applyCutoutToClip, restoreCutClip } from "./person-cutout-core.js";

const MASK_LONG_SIDE = 512;

const tauriBackend = {
  async saveMask(jobId, index, pngBase64) {
    await invokeCommand("save_cutout_mask", { jobId, index, pngBase64 });
  },
  async build({ jobId, sourcePath, startSec, durSec, fps, softPx, isImage }) {
    const path = await invokeCommand("build_person_cutout", { jobId, sourcePath, startSec, durSec, fps, softPx, isImage });
    return { isNativePath: true, path, name: path.split(/[\\/]/).pop() };
  }
};

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] || "");
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

export function installPersonCutout(host, registry) {
  const { store, state, showToast } = host;
  const api = { open, run, restore, backend: isTauriRuntime() ? tauriBackend : null, urls: { ...MEDIAPIPE_URLS }, lastRun: null };
  let segmenterPromise = null;

  function targetClip() {
    const sel = host.findSelectedItem?.();
    const item = sel?.item;
    if (item && store.edl.videoClips.some((c) => c.id === item.id)) return item;
    const t = state.playheadSec;
    const active = store.edl.videoClips
      .filter((c) => {
        const t0 = Number(c.timelineStartSec) || 0;
        const d = (c.endSec - c.startSec) / Math.max(0.25, Number(c.speed) || 1);
        return t >= t0 && t < t0 + d;
      })
      .sort((a, b) => String(b.track).localeCompare(String(a.track)));
    return active[0] || store.edl.videoClips[0] || null;
  }

  async function segmenter(mode) {
    if (!segmenterPromise) {
      segmenterPromise = (async () => {
        const vision = await import(/* @vite-ignore */ api.urls.bundle);
        const files = await vision.FilesetResolver.forVisionTasks(api.urls.wasm);
        const make = (delegate) =>
          vision.ImageSegmenter.createFromOptions(files, {
            baseOptions: { modelAssetPath: api.urls.model, delegate },
            runningMode: "VIDEO",
            outputCategoryMask: false,
            outputConfidenceMasks: true
          });
        try {
          return await make("GPU");
        } catch {
          return make("CPU");
        }
      })();
      segmenterPromise.catch(() => {
        segmenterPromise = null;
      });
    }
    const seg = await segmenterPromise;
    await seg.setOptions({ runningMode: mode });
    return seg;
  }

  function loadElement(asset, isImage) {
    return new Promise((resolve, reject) => {
      const url = asset.playbackUrl;
      if (!url) return reject(new Error("This clip has no playable file."));
      if (isImage) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error("Couldn't open the photo."));
        img.src = url;
        return;
      }
      const v = document.createElement("video");
      v.crossOrigin = "anonymous";
      v.muted = true;
      v.preload = "auto";
      v.playsInline = true;
      v.onloadeddata = () => resolve(v);
      v.onerror = () => reject(new Error("Couldn't open the video for the cut-out."));
      v.src = url;
    });
  }
  function seek(v, t) {
    return new Promise((resolve) => {
      const done = () => {
        v.removeEventListener("seeked", done);
        if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(() => resolve());
        else resolve();
      };
      v.addEventListener("seeked", done);
      v.currentTime = Math.min(Math.max(0, t), Math.max(0, (v.duration || t) - 0.001));
      // Some decoders skip the frame callback when paused: don't hang.
      setTimeout(resolve, 1500);
    });
  }

  /**
   * Cut out the person of `clipId`. onProgress({done, total, label}). Returns the new clip id.
   * opts.soft 0..0.4 (edge softness), opts.signal (AbortSignal).
   */
  async function run(clipId, { soft = 0.12, onProgress = () => {}, signal = null } = {}) {
    const clip = store.edl.videoClips.find((c) => c.id === clipId);
    if (!clip) throw new Error("Select the clip with the person first.");
    if (clip.personCut) throw new Error("This clip is already cut out. Restore the original first to do it again.");
    const media = state.mediaPool.get(clip.mediaId);
    if (!media) throw new Error("This clip's file is not in the project any more.");
    const isImage = (clip.kind || media.kind) === "image";
    if (!api.backend) throw new Error("The person cut-out runs in the Belvoid Studio app for Windows.");
    const plan = cutoutPlan({ startSec: clip.startSec, endSec: clip.endSec, isImage, srcFps: media.fps || 30 });
    onProgress({ done: 0, total: plan.frames, label: "Loading the person finder (first time: about 10 MB)…" });
    const seg = await segmenter(isImage ? "IMAGE" : "VIDEO");
    const el = await loadElement(media, isImage);
    const w = isImage ? el.naturalWidth : el.videoWidth;
    const h = isImage ? el.naturalHeight : el.videoHeight;
    const k = Math.min(1, MASK_LONG_SIDE / Math.max(w, h));
    const cv = document.createElement("canvas");
    cv.width = Math.max(2, Math.round(w * k));
    cv.height = Math.max(2, Math.round(h * k));
    const ctx = cv.getContext("2d");
    const jobId = `pc_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
    let shareSum = 0;
    const started = performance.now();
    for (let i = 0; i < plan.frames; i++) {
      if (signal?.aborted) throw Object.assign(new Error("Stopped."), { aborted: true });
      if (!isImage) await seek(el, plan.times[i]);
      const res = isImage ? seg.segment(el) : seg.segmentForVideo(el, Math.round(i * (1000 / plan.fps)) + 1);
      const masks = res.confidenceMasks || [];
      const m = masks[masks.length - 1];
      if (!m) throw new Error("The person finder gave no answer for this frame.");
      const gray = maskToGray(m.getAsFloat32Array(), { soft });
      const mw = m.width;
      const mh = m.height;
      res.close?.();
      shareSum += personShare(gray);
      const tmp = document.createElement("canvas");
      tmp.width = mw;
      tmp.height = mh;
      const img = tmp.getContext("2d").createImageData(mw, mh);
      for (let p = 0; p < gray.length; p++) {
        const g = gray[p];
        img.data[p * 4] = g;
        img.data[p * 4 + 1] = g;
        img.data[p * 4 + 2] = g;
        img.data[p * 4 + 3] = 255;
      }
      tmp.getContext("2d").putImageData(img, 0, 0);
      ctx.drawImage(tmp, 0, 0, cv.width, cv.height);
      const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
      await api.backend.saveMask(jobId, i, await blobToBase64(blob));
      const left = ((performance.now() - started) / (i + 1)) * (plan.frames - i - 1);
      onProgress({ done: i + 1, total: plan.frames, label: `Finding the person: frame ${i + 1} of ${plan.frames}${left > 4000 ? ` · about ${Math.ceil(left / 60000)} min left` : ""}` });
    }
    const avgShare = shareSum / plan.frames;
    if (avgShare < 0.01) throw new Error("No person was found in this clip. The cut-out works best on people facing the camera.");
    onProgress({ done: plan.frames, total: plan.frames, label: "Making the cut-out (FFmpeg)…" });
    const softPx = Math.round(Math.max(0, Math.min(0.4, soft)) * 10);
    const entry = await api.backend.build({ jobId, sourcePath: clip.sourcePath || media.sourcePath, startSec: plan.startSec, durSec: plan.durSec, fps: plan.fps, softPx, isImage });
    Object.assign(entry, {
      kind: isImage ? "image" : "video",
      durationSec: isImage ? media.durationSec : plan.durSec,
      durationProbed: true,
      width: w,
      height: h,
      hasAudio: isImage ? false : media.hasAudio !== false
    });
    const [asset] = await host.ingestMediaEntries([entry], { autoPlace: false });
    if (!asset) throw new Error("Studio couldn't open the cut-out file.");
    asset.personCutOf = media.id;
    store.commit(
      (d) => {
        const i = d.videoClips.findIndex((c) => c.id === clipId);
        if (i >= 0) d.videoClips[i] = applyCutoutToClip(d.videoClips[i], asset, { durSec: plan.durSec, isImage });
      },
      { reason: "person-cutout", trackManualAction: "transformEdits" }
    );
    api.lastRun = { jobId, frames: plan.frames, fps: plan.fps, avgShare, assetId: asset.id };
    host.renderTimeline?.();
    host.renderInspector?.();
    host.renderPreviewNow?.();
    return clipId;
  }

  function restore(clipId) {
    const c = store.edl.videoClips.find((x) => x.id === clipId);
    if (!c?.personCut) return false;
    store.commit(
      (d) => {
        const i = d.videoClips.findIndex((x) => x.id === clipId);
        const next = i >= 0 ? restoreCutClip(d.videoClips[i]) : null;
        if (next) d.videoClips[i] = next;
      },
      { reason: "person-cutout-restore", trackManualAction: "transformEdits" }
    );
    host.renderTimeline?.();
    host.renderPreviewNow?.();
    showToast("The original clip is back.");
    return true;
  }

  function open() {
    const clip = targetClip();
    if (!clip) {
      showToast("Add a video or photo with a person to the timeline first, then select it.", "error");
      return null;
    }
    const media = state.mediaPool.get(clip.mediaId);
    const isImage = (clip.kind || media?.kind) === "image";
    const plan = cutoutPlan({ startSec: clip.startSec, endSec: clip.endSec, isImage, srcFps: media?.fps || 30 });
    const overlay = clip.track !== "V1";
    let ctl = null;
    let busy = false;
    const dlg = openModal({
      title: "Cut out person (AI, no green screen)",
      subtitle: `${host.escapeHtml(clip.name || "Clip")} on ${clip.track} · free, runs on your PC, nothing is uploaded`,
      bodyHtml: `
        <div class="bv-bgr">
          ${
            clip.personCut
              ? `<div class="bv-bgr-note">This clip is already cut out. <b>Restore original</b> puts the old clip back (your trims stay).</div>`
              : `<div class="bv-bgr-note">Studio finds the person in ${isImage ? "the photo" : `each frame (${plan.frames} frames, ${cutoutEtaText(plan)})`} and removes everything else. ${
                  overlay ? "This clip is on an upper track, so the tracks below show behind the person." : "Tip: drag the clip to V2 and put a new background (video, photo or Library background) on V1."
                } Works best with one person, facing the camera, not too dark.</div>
                <div class="bv-bgr-row"><label>Soft edges <input type="range" id="bvPcSoft" min="0" max="0.4" step="0.02" value="0.12" /></label></div>
                <div class="bv-bgr-row"><progress id="bvPcProg" max="1" value="0" style="width:100%;display:none"></progress></div>`
          }
          <div class="bv-bgr-status" id="bvPcStatus"></div>
        </div>`,
      actions: clip.personCut
        ? [{ label: "Close" }, { label: "Restore original", kind: "danger", onClick: () => { restore(clip.id); } }]
        : [
            { label: "Cancel", onClick: () => { ctl?.abort(); } },
            {
              label: "Start",
              kind: "primary",
              id: "bvPcStart",
              onClick: () => {
                if (busy) return false;
                busy = true;
                ctl = new AbortController();
                const q = (s) => dlg.body.querySelector(s);
                const prog = q("#bvPcProg");
                const st = q("#bvPcStatus");
                prog.style.display = "";
                const btn = dlg.backdrop?.querySelector?.("#bvPcStart") || document.getElementById("bvPcStart");
                if (btn) btn.disabled = true;
                run(clip.id, {
                  soft: Number(q("#bvPcSoft").value),
                  signal: ctl.signal,
                  onProgress: ({ done, total, label }) => {
                    prog.max = total;
                    prog.value = done;
                    st.textContent = label;
                    st.className = "bv-bgr-status";
                  }
                })
                  .then(() => {
                    dlg.close?.();
                    document.querySelectorAll(".bv-modal-backdrop").forEach((b) => b.querySelector('[aria-label^="Cut out person"]') && b.remove());
                    showToast(`Person cut out of ${clip.name || "the clip"}. It shows in the export too. Ctrl+Z undoes it.`);
                  })
                  .catch((err) => {
                    busy = false;
                    if (btn) btn.disabled = false;
                    st.textContent = err?.aborted ? "Stopped. Nothing changed." : String(err?.message || err);
                    st.className = "bv-bgr-status err";
                  });
                return false;
              }
            }
          ],
      onClose: () => ctl?.abort()
    });
    return dlg;
  }

  registry.register({
    id: "ai.personCutout",
    title: "Cut out person (AI, no green screen)…",
    group: "AI",
    run: () => open(),
    keywords: "background remover cut out person segment selfie no green screen rotoscope isolate subject transparent ai"
  });
  host.personCutout = api;
  if (typeof window !== "undefined" && window.__TAXTRON_DESKTOP__) window.__TAXTRON_DESKTOP__.personCutout = api;
  return api;
}
