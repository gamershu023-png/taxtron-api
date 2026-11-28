/* ============================================================================
   Taxtron AI Video Studio — EDL Engine & Audio Extraction Pipeline
   ============================================================================ */

(function (global) {
  "use strict";

  const MAX_CLIPS = 20;
  const MAX_RAW_DURATION_SEC = 300;
  const MAX_BASE64_LEN = 4_200_000; // Safely under backend's 4,500,000 char guard
  const MIN_CUT_SEC = 0.4;
  const VALID_OVERLAY_TYPES = ["number_counter", "headline_wall", "glass_card"];

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function round3(n) {
    return Math.round((Number(n) || 0) * 1000) / 1000;
  }

  function formatTimecode(sec) {
    const safe = Math.max(0, Number(sec) || 0);
    const mins = Math.floor(safe / 60);
    const secs = Math.floor(safe % 60);
    const cs = Math.floor((safe - Math.floor(safe)) * 100);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
  }

  function formatShortTime(sec) {
    const safe = Math.max(0, Number(sec) || 0);
    const mins = Math.floor(safe / 60);
    const secs = Math.floor(safe % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }

  function sanitizeColor(hex, fallback) {
    if (typeof hex === "string" && /^#[0-9a-fA-F]{3,8}$/.test(hex.trim())) {
      return hex.trim();
    }
    return fallback || "#38d6c4";
  }

  /**
   * Normalize, validate, and compute cumulative timeline offsets for an EDL.
   */
  function normalizeEdl(rawEdl, clipsMap) {
    const map = clipsMap instanceof Map ? clipsMap : new Map();
    const allClips = Array.from(map.values());
    const fallbackClip = allClips[0] || null;

    const src = rawEdl && typeof rawEdl === "object" ? rawEdl : {};
    const rawCuts = Array.isArray(src.cuts) ? src.cuts : [];

    const cuts = [];
    let cursor = 0;

    for (const item of rawCuts) {
      if (!item || typeof item !== "object") continue;
      const clip = map.get(item.clipId) || fallbackClip;
      if (!clip) continue;

      const maxDur = Math.max(MIN_CUT_SEC, Number(clip.durationSec) || 5);
      let startSec = clamp(Number(item.startSec) || 0, 0, Math.max(0, maxDur - MIN_CUT_SEC));
      let endSec = clamp(Number(item.endSec) || maxDur, startSec + MIN_CUT_SEC, maxDur);
      if (endSec - startSec < MIN_CUT_SEC) {
        startSec = Math.max(0, maxDur - MIN_CUT_SEC);
        endSec = maxDur;
      }

      const duration = round3(endSec - startSec);
      const editedStart = round3(cursor);
      const editedEnd = round3(cursor + duration);

      cuts.push({
        clipId: clip.clipId,
        startSec: round3(startSec),
        endSec: round3(endSec),
        zoomPunch: Boolean(item.zoomPunch),
        duration,
        editedStart,
        editedEnd
      });

      cursor = editedEnd;
    }

    // Ensure at least one cut if clips exist
    if (cuts.length === 0 && allClips.length > 0) {
      for (let i = 0; i < allClips.length; i++) {
        const clip = allClips[i];
        const dur = round3(Math.max(MIN_CUT_SEC, clip.durationSec || 5));
        const editedStart = round3(cursor);
        const editedEnd = round3(cursor + dur);
        cuts.push({
          clipId: clip.clipId,
          startSec: 0,
          endSec: dur,
          zoomPunch: i === 0,
          duration: dur,
          editedStart,
          editedEnd
        });
        cursor = editedEnd;
      }
    }

    const totalDuration = round3(cursor);

    // Normalize kinetic captions
    const rawCaptions = Array.isArray(src.captions) ? src.captions : [];
    const captions = [];
    for (const cap of rawCaptions) {
      if (!cap || typeof cap !== "object") continue;
      const capStart = clamp(Number(cap.startSec) || 0, 0, Math.max(0, totalDuration - 0.1));
      const capEnd = clamp(Number(cap.endSec) || capStart + 1.2, capStart + 0.15, Math.max(capStart + 0.15, totalDuration));
      const rawWords = Array.isArray(cap.words) ? cap.words : [];
      if (rawWords.length === 0) continue;

      const sliceDur = (capEnd - capStart) / rawWords.length;
      const words = rawWords
        .filter((w) => w && String(w.text || "").trim())
        .map((w, idx) => {
          const defaultS = capStart + idx * sliceDur;
          const defaultE = capStart + (idx + 1) * sliceDur;
          const ws = clamp(Number.isFinite(Number(w.startSec)) ? Number(w.startSec) : defaultS, capStart, capEnd);
          const we = clamp(Number.isFinite(Number(w.endSec)) ? Number(w.endSec) : defaultE, ws + 0.05, capEnd);
          return {
            text: String(w.text).trim(),
            startSec: round3(ws),
            endSec: round3(we),
            highlight: Boolean(w.highlight)
          };
        });

      if (words.length > 0) {
        captions.push({
          startSec: round3(capStart),
          endSec: round3(capEnd),
          words
        });
      }
    }
    captions.sort((a, b) => a.startSec - b.startSec);

    // Normalize motion-graphic overlays
    const rawOverlays = Array.isArray(src.overlays) ? src.overlays : [];
    const overlays = [];
    for (const ov of rawOverlays) {
      if (!ov || typeof ov !== "object") continue;
      const type = VALID_OVERLAY_TYPES.includes(ov.type) ? ov.type : "headline_wall";
      const startSec = clamp(Number(ov.startSec) || 0, 0, Math.max(0, totalDuration - 0.2));
      const endSec = clamp(Number(ov.endSec) || startSec + 2.2, startSec + 0.4, Math.max(startSec + 0.4, totalDuration));

      overlays.push({
        type,
        startSec: round3(startSec),
        endSec: round3(endSec),
        title: String(ov.title || "Key Highlight").slice(0, 90),
        subtitle: String(ov.subtitle || "").slice(0, 140),
        bullets: Array.isArray(ov.bullets)
          ? ov.bullets.map((b) => String(b || "").trim()).filter(Boolean).slice(0, 4)
          : [],
        fromValue: Number.isFinite(Number(ov.fromValue)) ? Number(ov.fromValue) : 0,
        toValue: Number.isFinite(Number(ov.toValue)) ? Number(ov.toValue) : 100,
        prefix: String(ov.prefix || "").slice(0, 8),
        suffix: String(ov.suffix || "").slice(0, 8),
        accentColor: sanitizeColor(ov.accentColor, type === "number_counter" ? "#f5a524" : "#38d6c4")
      });
    }
    overlays.sort((a, b) => a.startSec - b.startSec);

    return {
      projectTitle: String(src.projectTitle || "Untitled Viral Reel").slice(0, 80),
      stylePreset: String(src.stylePreset || "Claude Minimal"),
      cuts,
      captions,
      overlays,
      directorNotes: String(src.directorNotes || ""),
      totalDuration
    };
  }

  /**
   * Build a clean initial EDL directly from uploaded clips.
   */
  function buildDefaultEdl(clips) {
    const map = new Map(clips.map((c) => [c.clipId, c]));
    return normalizeEdl(
      {
        projectTitle: clips[0] ? clips[0].fileName.replace(/\.[^.]+$/, "").slice(0, 48) : "Untitled Viral Reel",
        stylePreset: "Claude Minimal",
        cuts: clips.map((c, idx) => ({
          clipId: c.clipId,
          startSec: 0,
          endSec: c.durationSec,
          zoomPunch: idx === 0
        })),
        captions: [],
        overlays: [],
        directorNotes: ""
      },
      map
    );
  }

  /**
   * Build a showcase demo EDL demonstrating jump cuts, zoom punch, kinetic captions,
   * and all three motion-graphic templates (headline_wall, number_counter, glass_card).
   */
  function buildDemoEdl(clips) {
    const map = new Map(clips.map((c) => [c.clipId, c]));
    const c1 = clips[0];
    const c2 = clips[1] || clips[0];
    const c3 = clips[2] || clips[0];

    return normalizeEdl(
      {
        projectTitle: "Why 90% Reels Fail (Taxtron Demo)",
        stylePreset: "Claude Minimal",
        cuts: [
          { clipId: c1.clipId, startSec: 0, endSec: Math.min(3.5, c1.durationSec), zoomPunch: true },
          { clipId: c2.clipId, startSec: 0, endSec: Math.min(4.0, c2.durationSec), zoomPunch: false },
          { clipId: c3.clipId, startSec: 0, endSec: Math.min(4.5, c3.durationSec), zoomPunch: true }
        ],
        captions: [
          {
            startSec: 0.15,
            endSec: 1.75,
            words: [
              { text: "STOP", startSec: 0.15, endSec: 0.55, highlight: true },
              { text: "EDITING", startSec: 0.55, endSec: 1.05, highlight: false },
              { text: "SLOW", startSec: 1.05, endSec: 1.4, highlight: false },
              { text: "REELS", startSec: 1.4, endSec: 1.75, highlight: true }
            ]
          },
          {
            startSec: 1.9,
            endSec: 3.4,
            words: [
              { text: "HOOK", startSec: 1.9, endSec: 2.35, highlight: true },
              { text: "VIEWERS", startSec: 2.35, endSec: 2.85, highlight: false },
              { text: "INSTANTLY", startSec: 2.85, endSec: 3.4, highlight: true }
            ]
          },
          {
            startSec: 3.65,
            endSec: 5.5,
            words: [
              { text: "SCALE", startSec: 3.65, endSec: 4.15, highlight: false },
              { text: "TO", startSec: 4.15, endSec: 4.45, highlight: false },
              { text: "₹50,000+", startSec: 4.45, endSec: 5.1, highlight: true },
              { text: "MONTHLY", startSec: 5.1, endSec: 5.5, highlight: false }
            ]
          },
          {
            startSec: 5.65,
            endSec: 7.35,
            words: [
              { text: "WITH", startSec: 5.65, endSec: 6.0, highlight: false },
              { text: "MOTION", startSec: 6.0, endSec: 6.65, highlight: true },
              { text: "GRAPHICS", startSec: 6.65, endSec: 7.35, highlight: true }
            ]
          },
          {
            startSec: 7.65,
            endSec: 9.6,
            words: [
              { text: "3", startSec: 7.65, endSec: 8.0, highlight: true },
              { text: "VIRAL", startSec: 8.0, endSec: 8.5, highlight: true },
              { text: "STUDIO", startSec: 8.5, endSec: 9.05, highlight: false },
              { text: "RULES", startSec: 9.05, endSec: 9.6, highlight: false }
            ]
          },
          {
            startSec: 9.8,
            endSec: 11.75,
            words: [
              { text: "TRY", startSec: 9.8, endSec: 10.2, highlight: false },
              { text: "TAXTRON", startSec: 10.2, endSec: 10.95, highlight: true },
              { text: "TODAY", startSec: 10.95, endSec: 11.75, highlight: true }
            ]
          }
        ],
        overlays: [
          {
            type: "headline_wall",
            startSec: 0.2,
            endSec: 2.35,
            title: "THE 3-SECOND HOOK",
            subtitle: "Taxtron AI Video Director",
            bullets: [],
            fromValue: 0,
            toValue: 0,
            prefix: "",
            suffix: "",
            accentColor: "#38d6c4"
          },
          {
            type: "number_counter",
            startSec: 3.7,
            endSec: 6.8,
            title: "CREATOR REVENUE LIFT",
            subtitle: "Higher retention from kinetic captions & cuts",
            bullets: [],
            fromValue: 0,
            toValue: 50000,
            prefix: "₹",
            suffix: "+",
            accentColor: "#f5a524"
          },
          {
            type: "glass_card",
            startSec: 7.75,
            endSec: 11.6,
            title: "Viral Reel Blueprint",
            subtitle: "Auto-assembled in browser",
            bullets: [
              "Cut every silent pause under 0.4s",
              "1.18x zoom punch on hook beats",
              "Sync word-by-word kinetic captions"
            ],
            fromValue: 0,
            toValue: 0,
            prefix: "",
            suffix: "",
            accentColor: "#38d6c4"
          }
        ],
        directorNotes:
          "Demo Reel active: opened with a 1.18x zoom-punch hook + headline wall, bridged into an animated ₹50,000+ counter, and closed with a 3-point glass takeaway card."
      },
      map
    );
  }

  /**
   * Map a timestamp on the final edited timeline back to the active cut and source timestamp.
   */
  function mapEditedTimeToSource(edl, editedTime) {
    if (!edl || !Array.isArray(edl.cuts) || edl.cuts.length === 0) return null;
    const t = clamp(Number(editedTime) || 0, 0, Math.max(0, edl.totalDuration));

    for (let i = 0; i < edl.cuts.length; i++) {
      const cut = edl.cuts[i];
      const isLast = i === edl.cuts.length - 1;
      if (t >= cut.editedStart && (t < cut.editedEnd || (isLast && t <= cut.editedEnd))) {
        const localTime = Math.max(0, t - cut.editedStart);
        const cutDuration = Math.max(0.001, cut.duration);
        const localProgress = clamp(localTime / cutDuration, 0, 1);
        const sourceTime = clamp(cut.startSec + localTime, cut.startSec, cut.endSec);
        return {
          cutIndex: i,
          cut,
          localTime,
          localProgress,
          cutDuration,
          sourceTime
        };
      }
    }
    return null;
  }

  /**
   * Viral 1.0x -> 1.18x smooth cubic ease-out zoom punch curve.
   */
  function getZoomScale(cut, localProgress) {
    if (!cut || !cut.zoomPunch) return 1.0;
    const p = clamp(localProgress || 0, 0, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    return 1.0 + 0.18 * eased;
  }

  function getActiveCaption(edl, editedTime) {
    if (!edl || !Array.isArray(edl.captions)) return null;
    const t = Number(editedTime) || 0;
    for (let i = 0; i < edl.captions.length; i++) {
      const c = edl.captions[i];
      if (t >= c.startSec && t <= c.endSec) return c;
    }
    return null;
  }

  function getActiveOverlays(edl, editedTime) {
    if (!edl || !Array.isArray(edl.overlays)) return [];
    const t = Number(editedTime) || 0;
    return edl.overlays.filter((ov) => t >= ov.startSec && t <= ov.endSec);
  }

  /**
   * Convert an EDL into clean JSON payload suitable for `existingEdl` on /api/auto-edit.
   */
  function serializeEdlForApi(edl) {
    if (!edl) return null;
    return {
      projectTitle: edl.projectTitle,
      stylePreset: edl.stylePreset,
      cuts: (edl.cuts || []).map((c) => ({
        clipId: c.clipId,
        startSec: round3(c.startSec),
        endSec: round3(c.endSec),
        zoomPunch: Boolean(c.zoomPunch)
      })),
      captions: (edl.captions || []).map((cap) => ({
        startSec: round3(cap.startSec),
        endSec: round3(cap.endSec),
        words: (cap.words || []).map((w) => ({
          text: w.text,
          startSec: round3(w.startSec),
          endSec: round3(w.endSec),
          highlight: Boolean(w.highlight)
        }))
      })),
      overlays: (edl.overlays || []).map((ov) => ({
        type: ov.type,
        startSec: round3(ov.startSec),
        endSec: round3(ov.endSec),
        title: ov.title,
        subtitle: ov.subtitle || "",
        bullets: Array.isArray(ov.bullets) ? ov.bullets : [],
        fromValue: Number(ov.fromValue) || 0,
        toValue: Number(ov.toValue) || 0,
        prefix: ov.prefix || "",
        suffix: ov.suffix || "",
        accentColor: ov.accentColor || "#38d6c4"
      })),
      directorNotes: edl.directorNotes || ""
    };
  }

  /* --------------------------------------------------------------------------
     16kHz Mono WAV Extraction for Gemini Multimodal Audio Understanding
     -------------------------------------------------------------------------- */

  function encodeMonoWav(samples, sampleRate) {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);

    function writeStr(offset, str) {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    }

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + samples.length * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true); // PCM chunk size
    view.setUint16(20, 1, true); // PCM format
    view.setUint16(22, 1, true); // 1 channel (mono)
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true); // byte rate
    view.setUint16(32, 2, true); // block align
    view.setUint16(34, 16, true); // bits per sample
    writeStr(36, "data");
    view.setUint32(40, samples.length * 2, true);

    let offset = 44;
    for (let i = 0; i < samples.length; i++) {
      const s = clamp(samples[i], -1, 1);
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }

    return new Uint8Array(buffer);
  }

  function uint8ToBase64(bytes) {
    const chunkSize = 0x8000;
    const chunks = [];
    for (let i = 0; i < bytes.length; i += chunkSize) {
      chunks.push(String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize)));
    }
    return btoa(chunks.join(""));
  }

  function resampleAudioBufferToMono(audioBuffer, targetRate) {
    const numChannels = audioBuffer.numberOfChannels || 1;
    const srcLen = audioBuffer.length;
    const srcRate = audioBuffer.sampleRate;
    const targetLen = Math.max(1, Math.round((srcLen * targetRate) / srcRate));
    const out = new Float32Array(targetLen);
    const ratio = srcRate / targetRate;

    const channels = [];
    for (let ch = 0; ch < numChannels; ch++) {
      channels.push(audioBuffer.getChannelData(ch));
    }

    for (let i = 0; i < targetLen; i++) {
      const srcIdx = i * ratio;
      const idx0 = Math.floor(srcIdx);
      const idx1 = Math.min(srcLen - 1, idx0 + 1);
      const frac = srcIdx - idx0;
      let sum = 0;
      for (let ch = 0; ch < numChannels; ch++) {
        const v0 = channels[ch][idx0] || 0;
        const v1 = channels[ch][idx1] || 0;
        sum += v0 + (v1 - v0) * frac;
      }
      out[i] = sum / numChannels;
    }
    return out;
  }

  /**
   * Decode & concatenate all clips' audio tracks in manifest order into a compact WAV base64 string.
   * Also caches decoded `audioBuffer` on each clip object for rock-solid export audio mixing.
   */
  async function extractConcatenatedAudioWav(clips, onProgress) {
    const totalRawDur = clips.reduce((acc, c) => acc + (c.durationSec || 0), 0);
    // Pick 16kHz up to ~95s, else 8kHz so 16-bit mono WAV stays safely below 4.2MB base64
    const targetRate = totalRawDur <= 95 ? 16000 : 8000;

    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtx) {
      return { audioBase64: null, audioMimeType: "audio/wav", audioOffsets: new Map(), hasAudio: false };
    }

    const audioOffsets = new Map();
    const segments = [];
    let totalSamples = 0;
    let hasAnyRealAudio = false;

    const ctx = new AudioCtx();
    try {
      for (let i = 0; i < clips.length; i++) {
        const clip = clips[i];
        audioOffsets.set(clip.clipId, round3(totalSamples / targetRate));

        if (typeof onProgress === "function") {
          onProgress(`Analyzing audio (${i + 1}/${clips.length}): ${clip.fileName}`);
        }

        let decoded = clip.audioBuffer || null;
        if (!decoded && clip.file && typeof clip.file.arrayBuffer === "function") {
          try {
            const arrBuf = await clip.file.arrayBuffer();
            decoded = await ctx.decodeAudioData(arrBuf.slice(0));
            clip.audioBuffer = decoded;
          } catch {
            decoded = null;
          }
        }

        if (decoded && decoded.length > 0) {
          const mono = resampleAudioBufferToMono(decoded, targetRate);
          // Detect non-silent energy
          for (let j = 0; j < mono.length; j += 16) {
            if (Math.abs(mono[j]) > 0.004) {
              hasAnyRealAudio = true;
              break;
            }
          }
          segments.push(mono);
          totalSamples += mono.length;
        } else {
          // Insert exact silence padding so subsequent clip audioOffsetSec remains aligned
          const silentLen = Math.max(1, Math.round((clip.durationSec || 1) * targetRate));
          segments.push(new Float32Array(silentLen));
          totalSamples += silentLen;
        }
      }
    } finally {
      try {
        await ctx.close();
      } catch {
        // ignore close errors
      }
    }

    if (!hasAnyRealAudio || totalSamples === 0) {
      return { audioBase64: null, audioMimeType: "audio/wav", audioOffsets, hasAudio: false };
    }

    const merged = new Float32Array(totalSamples);
    let offset = 0;
    for (const seg of segments) {
      merged.set(seg, offset);
      offset += seg.length;
    }

    const wavBytes = encodeMonoWav(merged, targetRate);
    const b64 = uint8ToBase64(wavBytes);
    if (b64.length > MAX_BASE64_LEN) {
      return { audioBase64: null, audioMimeType: "audio/wav", audioOffsets, hasAudio: false, oversized: true };
    }

    return {
      audioBase64: b64,
      audioMimeType: "audio/wav",
      audioOffsets,
      hasAudio: true,
      sampleRate: targetRate
    };
  }

  /* --------------------------------------------------------------------------
     Undo / Redo History Stack
     -------------------------------------------------------------------------- */

  class HistoryStack {
    constructor(limit) {
      this.limit = limit || 40;
      this.past = [];
      this.future = [];
    }

    push(snapshot) {
      this.past.push(JSON.stringify(snapshot));
      if (this.past.length > this.limit) this.past.shift();
      this.future = [];
    }

    canUndo() {
      return this.past.length > 1;
    }

    canRedo() {
      return this.future.length > 0;
    }

    undo() {
      if (!this.canUndo()) return null;
      const current = this.past.pop();
      this.future.push(current);
      return JSON.parse(this.past[this.past.length - 1]);
    }

    redo() {
      if (!this.canRedo()) return null;
      const next = this.future.pop();
      this.past.push(next);
      return JSON.parse(next);
    }

    clear() {
      this.past = [];
      this.future = [];
    }
  }

  global.TaxtronEDL = {
    MAX_CLIPS,
    MAX_RAW_DURATION_SEC,
    MIN_CUT_SEC,
    clamp,
    round3,
    formatTimecode,
    formatShortTime,
    normalizeEdl,
    buildDefaultEdl,
    buildDemoEdl,
    mapEditedTimeToSource,
    getZoomScale,
    getActiveCaption,
    getActiveOverlays,
    serializeEdlForApi,
    extractConcatenatedAudioWav,
    HistoryStack
  };
})(window);
