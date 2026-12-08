/**
 * Belvoid Studio — One-Click Auto-Silence / Dead-Air Remover (`desktop/silence-remover.js`)
 *
 * Detection:
 *   - Desktop: FFmpeg `silencedetect` on the clip's real source file (accurate at any length)
 *   - Browser preview: decodes the clip audio with Web Audio and measures 20 ms RMS windows
 *   - Fallback: extracted waveform peaks
 * Removal splits each clip into keep-ranges (with padding so words aren't clipped), packs the
 * pieces back together (V1 is magnetic; other tracks ripple) as ONE undo step.
 */

import { isTauriRuntime, detectSilence } from "./tauri-bridge.js";
import { openModal } from "./belvoid-shell.js";

const SETTINGS_KEY = "belvoid_silence_settings";

function loadSettings() {
  try {
    return { thresholdDb: -38, minSilenceSec: 0.35, paddingSec: 0.12, scope: "auto", ...(JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") || {}) };
  } catch {
    return { thresholdDb: -38, minSilenceSec: 0.35, paddingSec: 0.12, scope: "auto" };
  }
}

/** RMS silence ranges (seconds, relative to the decoded buffer start). */
export function rmsSilenceRanges(channelData, sampleRate, thresholdDb, minSilenceSec, offsetSec = 0) {
  const win = Math.max(64, Math.round(sampleRate * 0.02));
  const thr = Math.pow(10, thresholdDb / 20);
  const ranges = [];
  let silentStart = -1;
  for (let i = 0; i < channelData.length; i += win) {
    let sum = 0;
    const end = Math.min(channelData.length, i + win);
    for (let j = i; j < end; j++) sum += channelData[j] * channelData[j];
    const rms = Math.sqrt(sum / Math.max(1, end - i));
    const t = i / sampleRate;
    if (rms < thr) {
      if (silentStart < 0) silentStart = t;
    } else if (silentStart >= 0) {
      if (t - silentStart >= minSilenceSec) ranges.push({ startSec: silentStart + offsetSec, endSec: t + offsetSec });
      silentStart = -1;
    }
  }
  const total = channelData.length / sampleRate;
  if (silentStart >= 0 && total - silentStart >= minSilenceSec) ranges.push({ startSec: silentStart + offsetSec, endSec: total + offsetSec });
  return ranges;
}

/** Peak-array fallback (coarse). */
export function peakSilenceRanges(peaks, mediaDur, thresholdDb, minSilenceSec) {
  if (!Array.isArray(peaks) || !peaks.length || !(mediaDur > 0)) return [];
  const thr = Math.pow(10, thresholdDb / 20) * 1.4; // peaks run hotter than RMS
  const step = mediaDur / peaks.length;
  const out = [];
  let s = -1;
  peaks.forEach((p, i) => {
    const t = i * step;
    if (Number(p) < thr) {
      if (s < 0) s = t;
    } else if (s >= 0) {
      if (t - s >= minSilenceSec) out.push({ startSec: s, endSec: t });
      s = -1;
    }
  });
  if (s >= 0 && mediaDur - s >= minSilenceSec) out.push({ startSec: s, endSec: mediaDur });
  return out;
}

/** Convert silence ranges inside [clipStart, clipEnd] to keep-ranges with padding. */
export function keepRangesFromSilences(silences, clipStart, clipEnd, paddingSec, minSilenceSec) {
  const cuts = silences
    .map((r) => ({ s: Math.max(clipStart, r.startSec + paddingSec), e: Math.min(clipEnd, r.endSec - paddingSec) }))
    .map((r) => ({
      // keep the clip's own head/tail edges tight: no padding needed at the clip boundaries
      s: r.s <= clipStart + paddingSec + 0.001 ? clipStart : r.s,
      e: r.e >= clipEnd - paddingSec - 0.001 ? clipEnd : r.e
    }))
    .filter((r) => r.e - r.s >= Math.max(0.08, minSilenceSec - paddingSec * 2))
    .sort((a, b) => a.s - b.s);
  const keeps = [];
  let cursor = clipStart;
  for (const c of cuts) {
    if (c.s > cursor + 0.05) keeps.push([cursor, c.s]);
    cursor = Math.max(cursor, c.e);
  }
  if (clipEnd > cursor + 0.05) keeps.push([cursor, clipEnd]);
  return { keeps, removed: cuts };
}

async function decodeClipAudio(url) {
  const res = await fetch(url);
  const buf = await res.arrayBuffer();
  const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const ctx = new Ctx(1, 16000, 16000);
  const audio = await ctx.decodeAudioData(buf);
  return audio;
}

export function installSilenceRemover(host) {
  const { store, state, showToast, escapeHtml: esc } = host;
  let settings = loadSettings();
  const decodedCache = new Map();

  const saveSettings = () => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  };

  const targetClips = () => {
    const sel = host.findSelectedItem();
    const audible = (c) => {
      const media = state.mediaPool.get(c.mediaId);
      return media && media.kind !== "image" && media.hasAudio !== false;
    };
    if (settings.scope === "selected" || (settings.scope === "auto" && sel && (sel.kind === "video" || sel.kind === "audio"))) {
      return sel && (sel.kind === "video" || sel.kind === "audio") && audible(sel.item) ? [sel.item] : [];
    }
    if (settings.scope === "dialogue") {
      return [
        ...store.edl.videoClips.filter((c) => c.track === "V1" && !c.muteAudio),
        ...store.edl.audioClips.filter((c) => (store.edl.tracks[c.track]?.role || c.role) === "dialogue")
      ].filter(audible);
    }
    return store.edl.videoClips.filter((c) => c.track === "V1" && !c.muteAudio).filter(audible);
  };

  async function detectForClip(clip) {
    const media = state.mediaPool.get(clip.mediaId);
    if (!media) return [];
    const { thresholdDb, minSilenceSec } = settings;
    if (isTauriRuntime() && clip.sourcePath && !/^(blob:|https?:|data:)/i.test(clip.sourcePath)) {
      return detectSilence(clip.sourcePath, thresholdDb, minSilenceSec, clip.startSec, clip.endSec);
    }
    try {
      const url = media.playbackUrl || clip.playbackUrl;
      let audio = decodedCache.get(url);
      if (!audio) {
        audio = await decodeClipAudio(url);
        decodedCache.set(url, audio);
      }
      const data = audio.getChannelData(0);
      const sr = audio.sampleRate;
      const a = Math.floor(clip.startSec * sr);
      const b = Math.min(data.length, Math.ceil(clip.endSec * sr));
      return rmsSilenceRanges(data.subarray(a, b), sr, thresholdDb, minSilenceSec, clip.startSec);
    } catch {
      return peakSilenceRanges(media.peaks, media.durationSec, thresholdDb, minSilenceSec).filter(
        (r) => r.endSec > clip.startSec && r.startSec < clip.endSec
      );
    }
  }

  async function analyze() {
    const clips = targetClips();
    if (!clips.length) {
      showToast("Select a clip with audio (or put talking footage on V1) to remove silences.", "error");
      return null;
    }
    const plan = [];
    for (const clip of clips) {
      const silences = await detectForClip(clip);
      const { keeps, removed } = keepRangesFromSilences(silences, clip.startSec, clip.endSec, settings.paddingSec, settings.minSilenceSec);
      if (!removed.length) continue;
      const speed = Math.max(0.25, clip.speed || 1);
      plan.push({
        clipId: clip.id,
        track: clip.track,
        keeps,
        removed,
        removedSec: removed.reduce((s, r) => s + (r.e - r.s), 0) / speed,
        preview: removed.map((r) => ({
          track: clip.track,
          tlStart: (clip.timelineStartSec || 0) + (r.s - clip.startSec) / speed,
          tlEnd: (clip.timelineStartSec || 0) + (r.e - clip.startSec) / speed
        }))
      });
    }
    return plan;
  }

  function applyPlan(plan) {
    if (!plan?.length) return;
    store.snapshotForUndo();
    // Apply right-to-left per track so earlier timeline positions stay valid
    const ordered = [...plan].sort((a, b) => b.preview[0].tlStart - a.preview[0].tlStart);
    for (const p of ordered) store.applyKeepRanges(p.clipId, p.keeps, { skipUndo: true });
    const count = plan.reduce((n, p) => n + p.removed.length, 0);
    const secs = plan.reduce((n, p) => n + p.removedSec, 0);
    state.silencePreview = null;
    host.renderTimeline();
    showToast(`Removed ${count} pause${count === 1 ? "" : "s"} (${secs.toFixed(1)}s of dead air). Ctrl+Z to undo.`);
  }

  function openDialog({ autoRun = true } = {}) {
    let plan = null;
    const modal = openModal({
      title: "Auto-Remove Silence",
      subtitle: "Detect pauses and cut dead air in one click",
      bodyHtml: `
        <div class="bv-form">
          <label>Threshold <span class="bv-val" id="bvSilThrVal">${settings.thresholdDb} dB</span>
            <input type="range" id="bvSilThr" min="-60" max="-20" step="1" value="${settings.thresholdDb}"/></label>
          <label>Minimum pause <span class="bv-val" id="bvSilMinVal">${settings.minSilenceSec.toFixed(2)} s</span>
            <input type="range" id="bvSilMin" min="0.15" max="2" step="0.05" value="${settings.minSilenceSec}"/></label>
          <label>Padding (kept around speech) <span class="bv-val" id="bvSilPadVal">${settings.paddingSec.toFixed(2)} s</span>
            <input type="range" id="bvSilPad" min="0" max="0.5" step="0.01" value="${settings.paddingSec}"/></label>
          <label>Apply to
            <select id="bvSilScope">
              <option value="auto">Selected clip (or all V1 if none)</option>
              <option value="selected">Selected clip only</option>
              <option value="v1">All main (V1) clips</option>
              <option value="dialogue">V1 + dialogue audio tracks</option>
            </select></label>
        </div>
        <div class="bv-silence-result" id="bvSilResult">Analyzing…</div>`,
      actions: [
        { label: "Cancel", onClick: () => { state.silencePreview = null; host.renderTimeline(); } },
        { label: "Re-Detect", onClick: () => { run(); return false; } },
        {
          label: "Remove Pauses",
          kind: "primary",
          id: "bvSilApply",
          onClick: () => {
            if (!plan || !plan.length) return false;
            applyPlan(plan);
            return true;
          }
        }
      ]
    });
    const $m = (id) => modal.el.querySelector(`#${id}`);
    $m("bvSilScope").value = settings.scope;
    const bind = (id, key, fmt) => {
      $m(id).addEventListener("input", (e) => {
        settings[key] = Number(e.target.value);
        $m(`${id}Val`).textContent = fmt(settings[key]);
        saveSettings();
      });
      $m(id).addEventListener("change", run);
    };
    bind("bvSilThr", "thresholdDb", (v) => `${v} dB`);
    bind("bvSilMin", "minSilenceSec", (v) => `${v.toFixed(2)} s`);
    bind("bvSilPad", "paddingSec", (v) => `${v.toFixed(2)} s`);
    $m("bvSilScope").addEventListener("change", (e) => {
      settings.scope = e.target.value;
      saveSettings();
      run();
    });
    async function run() {
      const out = $m("bvSilResult");
      const btn = modal.el.querySelector("#bvSilApply");
      if (!out) return;
      out.textContent = "Analyzing audio…";
      if (btn) btn.disabled = true;
      try {
        plan = await analyze();
        if (!plan) {
          out.textContent = "No clip with audio to analyze.";
          return;
        }
        const count = plan.reduce((n, p) => n + p.removed.length, 0);
        const secs = plan.reduce((n, p) => n + p.removedSec, 0);
        state.silencePreview = { ranges: plan.flatMap((p) => p.preview) };
        host.renderTimeline();
        out.innerHTML = count
          ? `<strong>${count}</strong> pause${count === 1 ? "" : "s"} found · <strong>${secs.toFixed(1)}s</strong> of dead air across ${plan.length} clip(s). Red marks on the timeline show what will be cut.`
          : `No pauses longer than ${settings.minSilenceSec.toFixed(2)}s below ${settings.thresholdDb} dB. Try a higher threshold.`;
        if (btn) btn.disabled = !count;
      } catch (err) {
        out.textContent = `Detection failed: ${esc(err?.message || String(err))}`;
      }
    }
    if (autoRun) run();
  }

  return { openDialog, analyze, applyPlan };
}
