/* ============================================================================
   Belvoid Studio · Taxtron Engine — EDL Engine & Audio Extraction Pipeline
   ============================================================================ */

(function (global) {
  "use strict";

  const MAX_CLIPS = 20;
  const MAX_RAW_DURATION_SEC = 300;
  const MAX_BASE64_LEN = 4_200_000; // Safely under backend's 4,500,000 char guard
  const MIN_CUT_SEC = 0.4;
  const MIN_BROLL_SEC = 0.4;
  const MIN_CAPTION_SEC = 0.2;
  const MIN_WORD_SEC = 0.06;
  const CAPTION_STEP_SEC = 0.1;
  const WHISPER_CHUNK_MIN_WORDS = 2;
  const WHISPER_CHUNK_MAX_WORDS = 4;
  const WHISPER_CHUNK_MAX_DUR_SEC = 1.8;
  const WHISPER_PAUSE_SPLIT_SEC = 0.35;
  const CAPTION_SAFE_Y_MIN = 20;
  const CAPTION_SAFE_Y_MAX_916 = 78;
  const CAPTION_SAFE_Y_MAX_DEFAULT = 86;
  const DEVANAGARI_REGEX = /[\u0900-\u097F]/;
  const TRIM_SNAP_STEP_SEC = 0.05;
  const SILENCE_MAGNETIC_TOLERANCE_SEC = 0.15;
  const BROLL_SNAP_TOLERANCE_SEC = 0.15;
  const CUT_SNAP_TOLERANCE_SEC = 0.08;
  const AUDIO_OVERLAP_MIN_SEC = 0.15;
  const AUDIO_OVERLAP_MAX_SEC = 0.35;
  const TARGET_INTEGRATED_LUFS = -14;
  const TRUE_PEAK_DBTP = -1.5;
  const LRA_LU = 11;
  const ZOOM_PUNCH_BASE_SCALE = 1.0;
  const ZOOM_PUNCH_MAX_SCALE = 1.12;
  const ZOOM_PUNCH_DELTA = 0.12;
  const ZOOM_PUNCH_RAMP_SEC = 0.45;
  const TRANSITION_DURATION_SEC = 0.24;
  const XFADE_TRANSITION_MAP = Object.freeze({
    cut: "fade",
    dissolve: "dissolve",
    whip_pan: "smoothleft",
    zoom_in: "zoomin",
    glitch: "pixelize",
    shake: "hlslice"
  });
  const VALID_OVERLAY_TYPES = [
    "number_counter",
    "headline_wall",
    "glass_card",
    "brand_pr_badge",
    "callout_2d",
    "card_3d",
    "plate_3d",
    "slate",
    "end_card",
    "belvoid_asset" // Belvoid Library item: drawn from its spec by content-core.js
  ];

  const PRESET_PROMPTS = {
    "Brand & PR (Viral + Finance)":
      "Create a viral Brand & PR + Finance/Value product reel. Cut dead air and open immediately with a 1.18x zoom-punch hook. Add a sleek Brand PR lower-third badge (brand_pr_badge) introducing the product/brand, kinetic 2-4 word power captions with highlighted value/brand words paced smoothly across the full timeline, an animated ₹/value number_counter highlighting price, savings, ROI, or key metric, and a translucent 3-bullet glass_card summarizing top specs or value takeaways. Keep all overlays compact, non-overlapping, and timed cleanly across the entire cut duration so the product footage stays visible underneath.",
    "Vlog Natural":
      "Edit this with natural conversational vlog pacing. Trim long silent pauses without jarring jump cuts, add gentle hook emphasis, crisp unobtrusive captions across 100% of the timeline, and lightweight 2D story-beat callout markers that keep the speaker and scene completely visible.",
    "2D Kinetic Motion":
      "Create a crisp 2D motion-graphics edit with speech-synced cuts, punchy 2-4 word kinetic pop captions with active highlight pills spanning the entire timeline, and clean 2D callout badges and headline markers aligned to every cut.",
    "3D Depth Captions":
      "Produce a bold 3D-caption short-form reel with short 2-3 word power phrases and highlighted focal words across the entire duration, paired with minimal translucent 3D callout plates so the footage remains clearly visible behind the 3D text.",
    "3D Motion Graphics":
      "Create a 3D motion-graphics edit featuring tilted 3D metric/stat cards, angled 3D depth callout plates, and crisp 3D depth captions spanning every cut from 0s to the final second while keeping the underlying video clearly visible."
  };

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

  function clampOverlapDuration(val) {
    const num = Number(val);
    if (!Number.isFinite(num) || num <= 0) return 0;
    return round3(clamp(num, AUDIO_OVERLAP_MIN_SEC, AUDIO_OVERLAP_MAX_SEC));
  }

  function sanitizeAudioOverlap(raw) {
    if (!raw || typeof raw !== "object") return null;
    const mode = ["none", "crossfade", "j_cut", "l_cut"].includes(String(raw.mode || "none"))
      ? String(raw.mode)
      : "none";
    const crossfadeSec = clampOverlapDuration(raw.crossfadeSec);
    const preLapSec = clampOverlapDuration(raw.preLapSec);
    const postLapSec = clampOverlapDuration(raw.postLapSec);
    const adelayMs = Math.max(0, Math.round(Number(raw.adelayMs) || 0));
    const ffmpegFilter = ["none", "acrossfade", "adelay", "adelay+acrossfade"].includes(String(raw.ffmpegFilter || ""))
      ? String(raw.ffmpegFilter)
      : mode === "j_cut"
      ? "adelay+acrossfade"
      : crossfadeSec > 0
      ? "acrossfade"
      : "none";
    return {
      mode,
      crossfadeSec,
      preLapSec,
      postLapSec,
      adelayMs,
      ffmpegFilter
    };
  }

  function distributeWordTimings(rawWords, capStart, capEnd, scale) {
    const clean = rawWords
      .filter((w) => w && String(w.text || "").trim())
      .map((w) => ({
        text: String(w.text).trim(),
        rawStart: Number.isFinite(Number(w.startSec)) ? Number(w.startSec) * scale : NaN,
        rawEnd: Number.isFinite(Number(w.endSec)) ? Number(w.endSec) * scale : NaN,
        highlight: Boolean(w.highlight)
      }));

    if (clean.length === 0) return [];

    const phraseDur = Math.max(0.15, capEnd - capStart);

    // Check if existing word timings are already monotonically ordered and span the phrase cleanly
    let timingsValid = true;
    let prevEnd = capStart - 0.01;
    for (let i = 0; i < clean.length; i++) {
      const w = clean[i];
      if (!Number.isFinite(w.rawStart) || !Number.isFinite(w.rawEnd) || w.rawEnd <= w.rawStart + 0.03 || w.rawStart < prevEnd - 0.05) {
        timingsValid = false;
        break;
      }
      prevEnd = w.rawEnd;
    }
    if (timingsValid) {
      const firstS = clean[0].rawStart;
      const lastE = clean[clean.length - 1].rawEnd;
      const spanRatio = (lastE - firstS) / phraseDur;
      if (spanRatio < 0.45 || firstS < capStart - 0.15 || lastE > capEnd + 0.15) {
        timingsValid = false;
      }
    }

    if (timingsValid) {
      const firstS = clean[0].rawStart;
      const lastE = Math.max(firstS + 0.1, clean[clean.length - 1].rawEnd);
      const localScale = phraseDur / (lastE - firstS);
      let cursor = capStart;
      return clean.map((w, idx) => {
        const isLast = idx === clean.length - 1;
        const ws = idx === 0 ? capStart : clamp(capStart + (w.rawStart - firstS) * localScale, cursor, capEnd - 0.04);
        const we = isLast
          ? capEnd
          : clamp(capStart + (w.rawEnd - firstS) * localScale, ws + 0.04, capEnd);
        cursor = we;
        return {
          text: w.text,
          startSec: round3(ws),
          endSec: round3(we),
          highlight: w.highlight
        };
      });
    }

    // Proportional character-weighted distribution across [capStart, capEnd] so no word is bunched or cut off
    const weights = clean.map((w) => Math.max(2, w.text.length));
    const totalWeight = weights.reduce((a, b) => a + b, 0) || clean.length;
    let cursor = capStart;
    return clean.map((w, idx) => {
      const isLast = idx === clean.length - 1;
      const slice = (weights[idx] / totalWeight) * phraseDur;
      const ws = cursor;
      const we = isLast ? capEnd : Math.min(capEnd, cursor + slice);
      cursor = we;
      return {
        text: w.text,
        startSec: round3(ws),
        endSec: round3(we),
        highlight: w.highlight
      };
    });
  }

  /**
   * Normalize, validate, and compute cumulative timeline offsets for an EDL.
   */
  function normalizeEdl(rawEdl, clipsMap, options) {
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

      // Clamp strictly to the actual source video duration
      const clipDur = Math.max(0.1, Number(clip.durationSec) || 5);
      const effectiveMinCut = Math.min(MIN_CUT_SEC, clipDur);

      const rawIn = Number.isFinite(Number(item.startSec))
        ? Number(item.startSec)
        : Number.isFinite(Number(item.inSec))
        ? Number(item.inSec)
        : Number.isFinite(Number(item.start))
        ? Number(item.start)
        : 0;
      const rawOut = Number.isFinite(Number(item.endSec))
        ? Number(item.endSec)
        : Number.isFinite(Number(item.outSec))
        ? Number(item.outSec)
        : Number.isFinite(Number(item.end))
        ? Number(item.end)
        : clipDur;

      let startSec = clamp(rawIn, 0, Math.max(0, clipDur - effectiveMinCut));
      let endSec = clamp(rawOut, startSec + effectiveMinCut, clipDur);
      if (endSec - startSec < effectiveMinCut) {
        startSec = Math.max(0, clipDur - effectiveMinCut);
        endSec = clipDur;
      }

      const speed = clamp(Number(item.speed) || 1.0, 0.65, 1.75);
      const rawTrans = String(item.transition || "cut").toLowerCase();
      const transition = ["cut", "whip_pan", "zoom_in", "glitch", "dissolve", "shake"].includes(rawTrans) ? rawTrans : "cut";
      const duration = round3((endSec - startSec) / speed);
      const editedStart = round3(cursor);
      const editedEnd = round3(cursor + duration);

      const cleanOverlap = sanitizeAudioOverlap(item.audioOverlap);
      cuts.push({
        clipId: clip.clipId,
        startSec: round3(startSec),
        endSec: round3(endSec),
        inSec: round3(startSec),
        outSec: round3(endSec),
        start: round3(startSec),
        end: round3(endSec),
        speed: round3(speed),
        transition,
        zoomPunch: Boolean(item.zoomPunch),
        userLocked: Boolean(item.userLocked),
        ...(cleanOverlap ? { audioOverlap: cleanOverlap } : {}),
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
        const dur = round3(Math.max(0.1, Number(clip.durationSec) || 5));
        const editedStart = round3(cursor);
        const editedEnd = round3(cursor + dur);
        cuts.push({
          clipId: clip.clipId,
          startSec: 0,
          endSec: dur,
          inSec: 0,
          outSec: dur,
          zoomPunch: i === 0,
          userLocked: false,
          duration: dur,
          editedStart,
          editedEnd
        });
        cursor = editedEnd;
      }
    }

    const totalDuration = round3(cursor);
    const opts = options && typeof options === "object" ? options : {};
    const ensureFullCoverage = Boolean(opts.ensureFullCoverage);

    // Build per-cut timeline speech/beat slots from detected clip speechSegments (or cut rhythm fallback)
    const cutSlots = buildTimelineBeatSlots(cuts, map);

    // ------------------------------------------------------------------------
    // Normalize kinetic captions: full-timeline coverage (0s -> totalDuration) across every cut
    // ------------------------------------------------------------------------
    const rawCaptions = Array.isArray(src.captions) ? src.captions : [];
    const parsedCaps = [];
    for (const cap of rawCaptions) {
      if (!cap || typeof cap !== "object") continue;
      const rawWords = Array.isArray(cap.words)
        ? cap.words.filter((w) => w && String(w.text || "").trim())
        : [];
      if (rawWords.length === 0) continue;

      const s = Math.max(0, Number.isFinite(Number(cap.startSec)) ? Number(cap.startSec) : 0);
      const fallbackDur = Math.max(0.6, rawWords.length * 0.35);
      const e = Number.isFinite(Number(cap.endSec)) && Number(cap.endSec) > s ? Number(cap.endSec) : s + fallbackDur;
      parsedCaps.push({ rawStart: s, rawEnd: e, rawWords, userLocked: Boolean(cap.userLocked) });
    }
    parsedCaps.sort((a, b) => a.rawStart - b.rawStart);

    const captions = [];
    if (parsedCaps.length > 0 && totalDuration > 0.2) {
      const hasLockedCaptions = parsedCaps.some((c) => c.userLocked);
      const maxRawCapEnd = Math.max(...parsedCaps.map((c) => c.rawEnd));
      const minRawCapStart = Math.min(...parsedCaps.map((c) => c.rawStart));

      let overlapCount = 0;
      for (let i = 1; i < parsedCaps.length; i++) {
        if (parsedCaps[i].rawStart < parsedCaps[i - 1].rawEnd - 0.08) overlapCount++;
      }

      const endsTooEarly =
        totalDuration >= 6.0 &&
        parsedCaps.length >= 2 &&
        maxRawCapEnd < totalDuration * 0.75 &&
        (ensureFullCoverage || minRawCapStart < totalDuration * 0.2);
      const isHeavilyOverlapping = parsedCaps.length >= 2 && overlapCount >= Math.ceil(parsedCaps.length * 0.6);
      const minNaturalPhrases = Math.max(cuts.length, Math.ceil(totalDuration / 4.2));

      if (!hasLockedCaptions && (endsTooEarly || isHeavilyOverlapping) && parsedCaps.length >= minNaturalPhrases) {
        // Enough phrases exist — pace them cleanly across full [pad, totalDuration - pad]
        const pad = Math.min(0.15, totalDuration * 0.02);
        const usable = Math.max(0.4, totalDuration - pad * 2);
        const gap = Math.min(0.08, usable / (parsedCaps.length * 10));
        const totalGap = gap * Math.max(0, parsedCaps.length - 1);
        const speechBudget = Math.max(0.3, usable - totalGap);
        const phraseWeights = parsedCaps.map((c) => Math.max(1, c.rawWords.length));
        const weightSum = phraseWeights.reduce((a, b) => a + b, 0);

        let tCursor = pad;
        for (let i = 0; i < parsedCaps.length; i++) {
          const item = parsedCaps[i];
          const dur = (phraseWeights[i] / weightSum) * speechBudget;
          const capStart = round3(tCursor);
          const capEnd = round3(i === parsedCaps.length - 1 ? totalDuration - pad : tCursor + dur);
          tCursor = capEnd + gap;
          captions.push({
            startSec: capStart,
            endSec: Math.max(capStart + 0.15, capEnd),
            userLocked: false,
            words: distributeWordTimings(item.rawWords, capStart, Math.max(capStart + 0.15, capEnd), 1)
          });
        }
      } else {
        // Rescale proportionally if captions overflow totalDuration (e.g. raw clip timestamps)
        const scale = maxRawCapEnd > totalDuration * 1.02 ? (totalDuration - 0.05) / maxRawCapEnd : 1;
        let prevEnd = 0;

        for (let i = 0; i < parsedCaps.length; i++) {
          const item = parsedCaps[i];
          if (item.userLocked) {
            const capStart = clamp(item.rawStart, 0, Math.max(0, totalDuration - 0.15));
            const capEnd = clamp(item.rawEnd, capStart + 0.15, totalDuration);
            if (capEnd <= capStart + 0.05) continue;
            prevEnd = Math.max(prevEnd, capEnd + 0.02);
            captions.push({
              startSec: round3(capStart),
              endSec: round3(capEnd),
              userLocked: true,
              words: distributeWordTimings(item.rawWords, capStart, capEnd, 1)
            });
            continue;
          }

          const remainingPhrases = parsedCaps.length - i;
          const minNeededTail = (remainingPhrases - 1) * 0.35;
          const maxAllowedStart = Math.max(0, totalDuration - minNeededTail - 0.3);

          let capStart = clamp(item.rawStart * scale, prevEnd, maxAllowedStart);
          const desiredDur = Math.max(0.4, (item.rawEnd - item.rawStart) * scale);
          const maxAllowedEnd = Math.max(capStart + 0.25, totalDuration - minNeededTail);
          let capEnd = clamp(capStart + desiredDur, capStart + 0.25, maxAllowedEnd);

          if (i === parsedCaps.length - 1 && capEnd > totalDuration) {
            capEnd = totalDuration;
          }
          if (capEnd <= capStart + 0.1) continue;

          prevEnd = capEnd + 0.02;
          captions.push({
            startSec: round3(capStart),
            endSec: round3(capEnd),
            userLocked: false,
            words: distributeWordTimings(item.rawWords, capStart, capEnd, scale)
          });
        }

        // If AI stopped captions early (e.g., ~14s on a 37s 4-cut edit) or skipped middle cuts,
        // fill uncovered speech/beat slots across every cut right up to totalDuration.
        const lastCapEnd = captions.length ? captions[captions.length - 1].endSec : 0;
        const hasUncoveredCut =
          ensureFullCoverage &&
          cuts.some(
            (cut) =>
              cut.duration >= 2.2 &&
              !captions.some((c) => c.endSec > cut.editedStart + 0.25 && c.startSec < cut.editedEnd - 0.25)
          );
        if ((ensureFullCoverage || endsTooEarly) && totalDuration >= 6.0 && (lastCapEnd < totalDuration * 0.78 || hasUncoveredCut)) {
          const fillerCues = buildContextualCaptionCues(src.projectTitle, src.stylePreset, src.overlays, cuts);
          let cueIdx = 0;

          for (const slot of cutSlots) {
            const overlapsExisting = captions.some(
              (c) => c.endSec > slot.startSec - 0.06 && c.startSec < slot.endSec + 0.06
            );
            if (overlapsExisting) continue;
            const s = round3(Math.max(0.08, slot.startSec));
            const e = round3(Math.min(totalDuration - 0.08, slot.endSec));
            if (e - s < 0.55) continue;

            const cueWords = fillerCues[cueIdx % fillerCues.length];
            cueIdx++;
            captions.push({
              startSec: s,
              endSec: e,
              userLocked: false,
              words: distributeWordTimings(cueWords, s, e, 1)
            });
          }
          captions.sort((a, b) => a.startSec - b.startSec);
        }
      }
    } else if (ensureFullCoverage && totalDuration >= 4.0 && cutSlots.length > 0) {
      // AI returned zero captions — populate full-timeline captions across every cut's speech/beat slots
      const fillerCues = buildContextualCaptionCues(src.projectTitle, src.stylePreset, src.overlays, cuts);
      let cueIdx = 0;
      for (const slot of cutSlots) {
        const s = round3(Math.max(0.08, slot.startSec));
        const e = round3(Math.min(totalDuration - 0.08, slot.endSec));
        if (e - s < 0.55) continue;
        const cueWords = fillerCues[cueIdx % fillerCues.length];
        cueIdx++;
        captions.push({
          startSec: s,
          endSec: e,
          userLocked: false,
          words: distributeWordTimings(cueWords, s, e, 1)
        });
      }
    }

    // ------------------------------------------------------------------------
    // Normalize motion-graphic overlays: full-timeline coverage across all cuts + zero overlaps
    // ------------------------------------------------------------------------
    const rawOverlays = Array.isArray(src.overlays) ? src.overlays : [];
    const parsedOverlays = [];
    for (const ov of rawOverlays) {
      if (!ov || typeof ov !== "object") continue;
      const type = VALID_OVERLAY_TYPES.includes(ov.type) ? ov.type : "headline_wall";
      const s = Math.max(0, Number.isFinite(Number(ov.startSec)) ? Number(ov.startSec) : 0);
      const defaultDur = type === "glass_card" ? 3.2 : 2.4;
      const e = Number.isFinite(Number(ov.endSec)) && Number(ov.endSec) > s ? Number(ov.endSec) : s + defaultDur;
      parsedOverlays.push({ ov, type, rawStart: s, rawEnd: e, userLocked: Boolean(ov.userLocked) });
    }
    parsedOverlays.sort((a, b) => a.rawStart - b.rawStart);

    const overlays = [];
    if (parsedOverlays.length > 0 && totalDuration > 0.4) {
      const hasLockedOverlays = parsedOverlays.some((o) => o.userLocked);
      const maxRawOvEnd = Math.max(...parsedOverlays.map((o) => o.rawEnd));
      const ovEndsTooEarly =
        totalDuration >= 10.0 &&
        parsedOverlays.length >= 2 &&
        maxRawOvEnd < totalDuration * 0.72 &&
        (ensureFullCoverage || cuts.length >= 2);

      if (ovEndsTooEarly && !hasLockedOverlays) {
        // Spread existing overlays evenly across the entire timeline (aligned near cut starts)
        const targetCount = parsedOverlays.length;
        const slotSpan = totalDuration / targetCount;
        let prevOvEnd = 0;

        for (let i = 0; i < targetCount; i++) {
          const { ov, type, rawStart, rawEnd } = parsedOverlays[i];
          const desiredDur = clamp(rawEnd - rawStart, 1.8, Math.min(4.2, slotSpan * 0.72));
          const cutIdx = Math.min(cuts.length - 1, Math.floor((i * cuts.length) / targetCount));
          const anchorCut = cuts[cutIdx];
          const idealStart = i === 0
            ? Math.min(0.25, totalDuration * 0.05)
            : Math.max(i * slotSpan + 0.15, anchorCut ? anchorCut.editedStart + 0.2 : i * slotSpan);

          const startSec = round3(clamp(idealStart, prevOvEnd + 0.12, Math.max(0, totalDuration - 1.2)));
          const endSec = round3(clamp(startSec + desiredDur, startSec + 0.8, totalDuration - 0.1));
          if (endSec - startSec < 0.4) continue;
          prevOvEnd = endSec;

          overlays.push(buildNormalizedOverlay(ov, type, startSec, endSec));
        }
      } else {
        const ovScale = maxRawOvEnd > totalDuration * 1.02 ? (totalDuration - 0.1) / maxRawOvEnd : 1;
        let prevOvEnd = 0;
        const minOvDur = Math.min(1.1, (totalDuration / Math.max(1, parsedOverlays.length)) * 0.75);

        for (let i = 0; i < parsedOverlays.length; i++) {
          const { ov, type, rawStart, rawEnd, userLocked } = parsedOverlays[i];
          if (userLocked) {
            const startSec = round3(clamp(rawStart, 0, Math.max(0, totalDuration - 0.35)));
            const endSec = round3(clamp(rawEnd, startSec + 0.35, totalDuration));
            if (endSec - startSec < 0.2) continue;
            prevOvEnd = Math.max(prevOvEnd, endSec + 0.08);
            overlays.push(buildNormalizedOverlay(ov, type, startSec, endSec));
            continue;
          }

          const remaining = parsedOverlays.length - i;
          const tailReserve = (remaining - 1) * (minOvDur + 0.1);
          const maxStart = Math.max(0, totalDuration - tailReserve - minOvDur);

          const startSec = round3(clamp(rawStart * ovScale, prevOvEnd, maxStart));
          const desiredDur = Math.max(minOvDur, (rawEnd - rawStart) * ovScale);
          const maxEnd = Math.max(startSec + 0.4, totalDuration - tailReserve);
          const endSec = round3(clamp(startSec + desiredDur, startSec + 0.4, Math.min(totalDuration, maxEnd)));

          if (endSec - startSec < 0.35) continue;
          prevOvEnd = endSec + 0.08;

          overlays.push(buildNormalizedOverlay(ov, type, startSec, endSec));
        }
      }
    }

    // Ensure every cut on multi-cut AI edits gets Motion FX coverage right up to the final cut
    if (ensureFullCoverage && totalDuration >= 10.0 && cuts.length >= 2) {
      const lastOvEnd = overlays.length ? overlays[overlays.length - 1].endSec : 0;
      const missingCutIndices = [];
      for (let ci = 0; ci < cuts.length; ci++) {
        const cut = cuts[ci];
        if (cut.duration < 2.2) continue;
        const hasOvInCut = overlays.some(
          (o) => o.endSec > cut.editedStart + 0.3 && o.startSec < cut.editedEnd - 0.3
        );
        if (!hasOvInCut) missingCutIndices.push(ci);
      }

      if (missingCutIndices.length > 0 || lastOvEnd < totalDuration * 0.72) {
        const targets = missingCutIndices.length > 0 ? missingCutIndices : [cuts.length - 1];
        const isBrandPr = /brand|pr|finance|viral/i.test(String(src.stylePreset || ""));
        const baseTitle = String(src.projectTitle || "Key Highlight").slice(0, 32);

        for (let k = 0; k < targets.length; k++) {
          const cutIdx = targets[k];
          const cut = cuts[cutIdx];
          const isTailBoost = missingCutIndices.length === 0;

          const prevEnd = overlays.reduce((mx, o) => {
            if (isTailBoost ? o.endSec < cut.editedEnd - 1.2 : o.endSec <= cut.editedStart + 0.5) {
              return Math.max(mx, o.endSec);
            }
            return mx;
          }, 0);
          const nextStart = isTailBoost
            ? totalDuration
            : overlays.reduce(
                (mn, o) => (o.startSec >= cut.editedStart ? Math.min(mn, o.startSec) : mn),
                totalDuration
              );

          const availStart = Math.max(cut.editedStart + 0.35, prevEnd + 0.25);
          const availEnd = Math.min(cut.editedEnd - 0.2, nextStart - 0.2);
          if (availEnd - availStart < 1.2) continue;

          const dur = Math.min(3.4, Math.max(1.8, (availEnd - availStart) * 0.65));
          const s = round3(isTailBoost ? Math.max(availStart, availEnd - dur) : availStart);
          const e = round3(Math.min(availEnd, s + dur));

          const isLastCut = cutIdx === cuts.length - 1;
          const activeTplId = String(src.templateId || "").toLowerCase();
          const is3dGraphics = activeTplId === "3d_graphics";
          const is3dCaptions = activeTplId === "3d_captions";
          const isVlog = activeTplId === "vlog";
          const is2d = activeTplId === "2d";

          const autoOv = isVlog
            ? {
                type: "callout_2d",
                title: isLastCut ? "FINAL TAKEAWAY" : `STORY BEAT 0${cutIdx + 1}`,
                subtitle: baseTitle,
                accentColor: cutIdx % 2 === 0 ? "#38d6c4" : "#f5a524"
              }
            : is3dGraphics
            ? cutIdx % 2 === 1
              ? {
                  type: "card_3d",
                  title: "IMPACT METRIC",
                  subtitle: `Part ${cutIdx + 1} highlight`,
                  fromValue: 0,
                  toValue: 350,
                  prefix: "+",
                  suffix: "%",
                  accentColor: "#f5a524"
                }
              : {
                  type: "plate_3d",
                  title: isLastCut ? "KEY TAKEAWAY" : `HIGHLIGHT 0${cutIdx + 1}`,
                  subtitle: baseTitle,
                  accentColor: "#38d6c4"
                }
            : is3dCaptions
            ? {
                type: cutIdx === 0 ? "plate_3d" : "callout_2d",
                title: `KEY MOMENT 0${cutIdx + 1}`,
                subtitle: baseTitle,
                accentColor: "#38d6c4"
              }
            : is2d
            ? {
                type: cutIdx % 2 === 0 ? "callout_2d" : "headline_wall",
                title: isLastCut ? "FINAL POINT" : `BEAT 0${cutIdx + 1}`,
                subtitle: baseTitle,
                accentColor: "#38d6c4"
              }
            : isLastCut
            ? {
                type: "glass_card",
                title: isBrandPr ? "Key Value Takeaways" : `${baseTitle} Recap`,
                subtitle: `Part ${cutIdx + 1} of ${cuts.length}`,
                bullets: isBrandPr
                  ? ["High-impact brand positioning", "Clear value & ROI breakdown", "Built for high retention"]
                  : ["Tight pacing across every cut", "Synced kinetic captions", "Share-ready HD finish"],
                accentColor: "#38d6c4"
              }
            : cutIdx % 2 === 1
            ? {
                type: "number_counter",
                title: isBrandPr ? "VALUE IMPACT" : "RETENTION LIFT",
                subtitle: `Cut ${cutIdx + 1} highlight`,
                fromValue: 0,
                toValue: isBrandPr ? 100 : 3,
                prefix: "",
                suffix: isBrandPr ? "%" : "x",
                accentColor: "#f5a524"
              }
            : {
                type: isBrandPr ? "brand_pr_badge" : "headline_wall",
                title: `KEY MOMENT 0${cutIdx + 1}`,
                subtitle: baseTitle,
                accentColor: "#38d6c4"
              };

          overlays.push(buildNormalizedOverlay(autoOv, autoOv.type, s, e));
        }
        overlays.sort((a, b) => a.startSec - b.startSec);
      }
    }

    const inferredTemplateId =
      typeof src.templateId === "string" && src.templateId.trim()
        ? src.templateId.trim().toLowerCase()
        : global.TaxtronTemplates && typeof global.TaxtronTemplates.inferTemplateIdFromPreset === "function"
        ? global.TaxtronTemplates.inferTemplateIdFromPreset(src.stylePreset)
        : "2d";

    const safeColorGrade = [
      "none",
      "cinema_teal",
      "warm_vlog",
      "punchy_brand",
      "noir_contrast",
      "clean_studio",
      "film_grain"
    ].includes(String(src.colorGrade || "none").toLowerCase())
      ? String(src.colorGrade).toLowerCase()
      : "none";

    const maxBrollDur = totalDuration > 0 ? totalDuration : 0.5;
    const minBrollDur = Math.min(MIN_BROLL_SEC, Math.max(0.1, maxBrollDur));
    const cleanBrollAssets = Array.isArray(src.brollAssets)
      ? src.brollAssets
          .filter((b) => b && b.url)
          .slice(0, 12)
          .map((b, i) => {
            const bStart = round3(clamp(Number(b.startSec) || 0, 0, Math.max(0, maxBrollDur - minBrollDur)));
            const defaultEnd = Math.min(maxBrollDur, bStart + 2.8);
            const rawEnd = Number.isFinite(Number(b.endSec)) && Number(b.endSec) > 0 ? Number(b.endSec) : defaultEnd;
            const bEnd = round3(clamp(rawEnd, Math.min(maxBrollDur, bStart + minBrollDur), maxBrollDur));
            return {
              id: String(b.id || `broll_${i + 1}`),
              url: String(b.url),
              storagePath: String(b.storagePath || ""),
              prompt: String(b.prompt || "Image / B-Roll").slice(0, 120),
              source: String(b.source || ""),
              // Web media: who made it and whether the licence asks for a credit (kept for "Copy credits")
              credit: String(b.credit || "").slice(0, 200),
              creditRequired: Boolean(b.creditRequired),
              sourcePageUrl: /^https:\/\//.test(String(b.sourcePageUrl || "")) ? String(b.sourcePageUrl).slice(0, 400) : "",
              layerMode: b.layerMode === "overlay" ? "overlay" : "fullscreen",
              xPct: round3(clamp(Number(b.xPct) || 50, 5, 95)),
              yPct: round3(clamp(Number(b.yPct) || 50, 5, 95)),
              scale: round3(clamp(Number(b.scale) || (b.layerMode === "overlay" ? 0.34 : 1.0), 0.12, 1.0)),
              blendMode: ["normal", "screen", "multiply", "overlay"].includes(String(b.blendMode || ""))
                ? String(b.blendMode)
                : "normal",
              borderRadius: Math.round(clamp(Number(b.borderRadius) || 0, 0, 48)),
              shadow: Boolean(b.shadow),
              userLocked: Boolean(b.userLocked),
              startSec: bStart,
              endSec: bEnd,
              kenBurns: ["zoom_in", "zoom_out", "pan_left", "pan_right", "parallax_float", "none"].includes(String(b.kenBurns))
                ? String(b.kenBurns)
                : "zoom_in",
              opacity: clamp(Number(b.opacity) || 1, 0.15, 1)
            };
          })
      : [];

    const normalizedDuckDb = clamp(Number(src.musicDuckingDb) || -14, -24, -4);
    const normalizedMusicTrack = src.musicTrack && src.musicTrack.url ? { ...src.musicTrack } : null;
    const normalizedVoTrack = src.voiceoverTrack && src.voiceoverTrack.url ? { ...src.voiceoverTrack } : null;
    const normalizedBeatSync = src.beatSync !== false;

    const normalizedEdl = {
      projectTitle: String(src.projectTitle || "Untitled Viral Reel").slice(0, 80),
      stylePreset: String(src.stylePreset || "Claude Minimal"),
      templateId: inferredTemplateId,
      activeCloudTemplateId: String(src.activeCloudTemplateId || "").slice(0, 60),
      colorGrade: safeColorGrade,
      vignette: Boolean(src.vignette),
      motionBlur: Boolean(src.motionBlur),
      beatSync: normalizedBeatSync,
      musicDuckingDb: normalizedDuckDb,
      musicTrack: normalizedMusicTrack,
      voiceoverTrack: normalizedVoTrack,
      brollAssets: cleanBrollAssets,
      brollSuggestions: Array.isArray(src.brollSuggestions) ? src.brollSuggestions.slice(0, 4) : [],
      brandCornerTag: String(src.brandCornerTag || "").slice(0, 32),
      brandLogo: cleanBrandLogo(src.brandLogo),
      cuts,
      captions,
      overlays,
      directorNotes: String(src.directorNotes || ""),
      totalDuration
    };

    normalizedEdl.audioMastering = buildAudioMasteringPlan(normalizedEdl, map, src.audioMastering);
    return normalizedEdl;
  }

  function buildNormalizedOverlay(ov, type, startSec, endSec) {
    const isExplicitFullscreen = type === "slate" || type === "end_card";
    return {
      type,
      fullscreen: isExplicitFullscreen,
      userLocked: Boolean(ov.userLocked),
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
      accentColor: sanitizeColor(ov.accentColor, type === "number_counter" || type === "card_3d" ? "#f5a524" : "#38d6c4"),
      ...libraryAsset(ov)
    };
  }

  /** Brand kit logo (edit/brand-kit.js): where and how big; the picture stays in the browser. */
  function cleanBrandLogo(b) {
    if (!b || typeof b !== "object") return null;
    const corners = ["top-right", "top-left", "bottom-right", "bottom-left"];
    if (!corners.includes(b.corner)) return null;
    const n = (v, d, lo, hi) => (Number.isFinite(Number(v)) ? Math.max(lo, Math.min(hi, Number(v))) : d);
    return { corner: b.corner, size: round3(n(b.size, 0.14, 0.06, 0.3)), opacity: round3(n(b.opacity, 0.9, 0.2, 1)) };
  }

  /** Belvoid Library overlays carry their spec; anything else carries nothing extra. */
  function libraryAsset(ov) {
    if (!ov || ov.type !== "belvoid_asset" || !ov.asset || typeof ov.asset !== "object" || !ov.asset.spec) return {};
    return { asset: { id: String(ov.asset.id || "").slice(0, 80), spec: ov.asset.spec, values: ov.asset.values && typeof ov.asset.values === "object" ? { ...ov.asset.values } : {} } };
  }

  /**
   * Project detected per-clip speechSegments into edited timeline beat slots across all cuts.
   */
  function buildTimelineBeatSlots(cuts, clipsMap) {
    const slots = [];
    for (let ci = 0; ci < cuts.length; ci++) {
      const cut = cuts[ci];
      const clip = clipsMap.get(cut.clipId);
      const rawSegs = clip && Array.isArray(clip.speechSegments) ? clip.speechSegments : [];

      const cutSpeech = [];
      for (const seg of rawSegs) {
        const overlapStart = Math.max(cut.startSec, Number(seg.startSec) || 0);
        const overlapEnd = Math.min(cut.endSec, Number(seg.endSec) || 0);
        if (overlapEnd - overlapStart >= 0.4) {
          const edStart = cut.editedStart + (overlapStart - cut.startSec);
          const edEnd = cut.editedStart + (overlapEnd - cut.startSec);
          // Subdivide long voiced runs into 2.0–2.8s kinetic caption beats
          const span = edEnd - edStart;
          const parts = Math.max(1, Math.round(span / 2.4));
          const step = span / parts;
          for (let p = 0; p < parts; p++) {
            cutSpeech.push({
              cutIndex: ci,
              startSec: round3(edStart + p * step),
              endSec: round3(edStart + (p + 1) * step - 0.06)
            });
          }
        }
      }

      if (cutSpeech.length > 0) {
        slots.push(...cutSpeech);
      } else {
        // Fallback evenly paced visual beats across this cut's [editedStart, editedEnd]
        const usableStart = cut.editedStart + Math.min(0.15, cut.duration * 0.08);
        const usableEnd = cut.editedEnd - Math.min(0.15, cut.duration * 0.08);
        const span = Math.max(0.5, usableEnd - usableStart);
        const count = Math.max(1, Math.round(span / 2.6));
        const step = span / count;
        for (let k = 0; k < count; k++) {
          slots.push({
            cutIndex: ci,
            startSec: round3(usableStart + k * step),
            endSec: round3(usableStart + (k + 1) * step - 0.08)
          });
        }
      }
    }
    return slots;
  }

  /**
   * Build concise contextual kinetic caption cues when AI stops captions early on long multi-cut edits.
   */
  function buildContextualCaptionCues(projectTitle, stylePreset, rawOverlays, cuts) {
    const cues = [];
    const makePhrase = (words, hiIdx) =>
      words.map((w, idx) => ({
        text: String(w).toUpperCase(),
        highlight: idx === hiIdx
      }));

    if (Array.isArray(rawOverlays)) {
      for (const ov of rawOverlays) {
        if (ov && ov.title) {
          const toks = String(ov.title).trim().split(/\s+/).filter(Boolean).slice(0, 4);
          if (toks.length >= 2) cues.push(makePhrase(toks, toks.length - 1));
        }
        if (ov && Array.isArray(ov.bullets)) {
          for (const b of ov.bullets.slice(0, 3)) {
            const toks = String(b).trim().split(/\s+/).filter(Boolean).slice(0, 4);
            if (toks.length >= 2) cues.push(makePhrase(toks, 0));
          }
        }
      }
    }

    const isBrandPr = /brand|pr|finance/i.test(String(stylePreset || ""));
    const defaults = isBrandPr
      ? [
          makePhrase(["BUILT", "FOR", "REAL", "VALUE"], 3),
          makePhrase(["LOOK", "AT", "THE", "DETAILS"], 3),
          makePhrase(["DESIGNED", "TO", "STAND", "OUT"], 2),
          makePhrase(["SMART", "FINANCE", "SMART", "CHOICE"], 1),
          makePhrase(["EVERY", "RUPEE", "COUNTS"], 1),
          makePhrase(["WATCH", "TILL", "THE", "END"], 3)
        ]
      : [
          makePhrase(["WATCH", "THIS", "CLOSELY"], 1),
          makePhrase(["HERE", "IS", "THE", "KEY"], 3),
          makePhrase(["NEXT", "BIG", "MOMENT"], 1),
          makePhrase(["SEE", "THE", "DIFFERENCE"], 2),
          makePhrase(["FINAL", "TAKEAWAY", "HERE"], 1)
        ];

    const titleToks = String(projectTitle || "").trim().split(/\s+/).filter(Boolean).slice(0, 4);
    if (titleToks.length >= 2) {
      cues.push(makePhrase(titleToks, titleToks.length - 1));
    }

    return cues.length >= 3 ? [...cues, ...defaults] : defaults;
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
  function mapEditedTimeToSource(edl, editedTime, clipsMap) {
    const hasClipsMap = clipsMap instanceof Map && clipsMap.size > 0;
    const cuts = edl && Array.isArray(edl.cuts) ? edl.cuts : [];

    if (cuts.length === 0) {
      if (!hasClipsMap) return null;
      const firstClip = clipsMap.values().next().value;
      const dur = Math.max(0.1, Number(firstClip.durationSec) || 5);
      const tSafe = clamp(Number(editedTime) || 0, 0, Math.max(0, dur - 0.015));
      return {
        cutIndex: 0,
        cut: {
          clipId: firstClip.clipId,
          startSec: 0,
          endSec: dur,
          inSec: 0,
          outSec: dur,
          zoomPunch: false,
          duration: dur,
          editedStart: 0,
          editedEnd: dur
        },
        localTime: tSafe,
        localProgress: clamp(tSafe / dur, 0, 1),
        cutDuration: dur,
        sourceTime: tSafe
      };
    }

    const lastCut = cuts[cuts.length - 1];
    const total = Math.max(Number(edl.totalDuration) || 0, Number(lastCut.editedEnd) || 0);
    const t = clamp(Number(editedTime) || 0, 0, Math.max(0, total));

    let chosenIdx = -1;
    for (let i = 0; i < cuts.length; i++) {
      const cut = cuts[i];
      const isLast = i === cuts.length - 1;
      if (t >= cut.editedStart - 0.0005 && (t < cut.editedEnd || isLast)) {
        chosenIdx = i;
        break;
      }
    }

    // If timestamp fell in any tiny seam between cuts, pick the nearest cut by distance
    if (chosenIdx === -1) {
      let bestDist = Infinity;
      for (let i = 0; i < cuts.length; i++) {
        const cut = cuts[i];
        const dist = t < cut.editedStart ? cut.editedStart - t : t > cut.editedEnd ? t - cut.editedEnd : 0;
        if (dist < bestDist) {
          bestDist = dist;
          chosenIdx = i;
        }
      }
    }

    if (chosenIdx < 0) chosenIdx = cuts.length - 1;

    // If clipsMap is provided and chosen cut references a missing clip, snap to nearest valid cut
    if (hasClipsMap && !clipsMap.has(cuts[chosenIdx].clipId)) {
      let nearestValid = -1;
      let bestGap = Infinity;
      for (let i = 0; i < cuts.length; i++) {
        if (clipsMap.has(cuts[i].clipId)) {
          const gap = Math.abs(i - chosenIdx);
          if (gap < bestGap) {
            bestGap = gap;
            nearestValid = i;
          }
        }
      }
      if (nearestValid !== -1) chosenIdx = nearestValid;
    }

    const cut = cuts[chosenIdx];
    const localTime = clamp(t - cut.editedStart, 0, Math.max(0, cut.duration));
    const cutDuration = Math.max(0.001, cut.duration);
    const localProgress = clamp(localTime / cutDuration, 0, 1);
    const clipObj = hasClipsMap ? clipsMap.get(cut.clipId) : null;
    const clipCap = clipObj ? Math.max(0, (Number(clipObj.durationSec) || cut.endSec) - 0.04) : Math.max(0, cut.endSec - 0.04);
    const safeMaxSource = Math.min(clipCap, Math.max(cut.startSec, cut.endSec - 0.04));
    const sourceTime = clamp(cut.startSec + localTime, Math.min(cut.startSec, safeMaxSource), Math.max(0, safeMaxSource));

    return {
      cutIndex: chosenIdx,
      cut,
      localTime,
      localProgress,
      cutDuration,
      sourceTime
    };
  }

  /**
   * Shared cubic ease-out zoom punch curve (1.0 -> 1.12 over 0.45s).
   * Matches Modal FFmpeg zoompan expression:
   *   z = 1 + 0.12 * (1 - pow(1 - min(1, (on / fps) / 0.45), 3))
   */
  function getZoomScale(cut, localTimeSec) {
    const enabled = typeof cut === "boolean" ? cut : Boolean(cut && cut.zoomPunch);
    if (!enabled) return ZOOM_PUNCH_BASE_SCALE;
    const t = Math.max(0, Number(localTimeSec) || 0);
    const p = clamp(t / ZOOM_PUNCH_RAMP_SEC, 0, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    return ZOOM_PUNCH_BASE_SCALE + ZOOM_PUNCH_DELTA * eased;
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
      templateId: edl.templateId || "2d",
      activeCloudTemplateId: edl.activeCloudTemplateId || "",
      colorGrade: edl.colorGrade || "none",
      vignette: Boolean(edl.vignette),
      motionBlur: Boolean(edl.motionBlur),
      beatSync: edl.beatSync !== false,
      musicDuckingDb: Number(edl.musicDuckingDb) || -14,
      musicTrack: edl.musicTrack || null,
      voiceoverTrack: edl.voiceoverTrack || null,
      brollAssets: Array.isArray(edl.brollAssets) ? edl.brollAssets.map((b) => ({ ...b })) : [],
      brandCornerTag: edl.brandCornerTag || "",
      brandLogo: edl.brandLogo ? { ...edl.brandLogo } : null,
      cuts: (edl.cuts || []).map((c) => ({
        clipId: c.clipId,
        startSec: round3(c.startSec),
        endSec: round3(c.endSec),
        speed: round3(Number(c.speed) || 1.0),
        transition: c.transition || "cut",
        zoomPunch: Boolean(c.zoomPunch),
        userLocked: Boolean(c.userLocked),
        ...(c.audioOverlap ? { audioOverlap: sanitizeAudioOverlap(c.audioOverlap) } : {})
      })),
      captions: (edl.captions || []).map((cap) => ({
        startSec: round3(cap.startSec),
        endSec: round3(cap.endSec),
        userLocked: Boolean(cap.userLocked),
        words: (cap.words || []).map((w) => ({
          text: w.text,
          startSec: round3(w.startSec),
          endSec: round3(w.endSec),
          highlight: Boolean(w.highlight)
        }))
      })),
      overlays: (edl.overlays || []).map((ov) => ({
        type: ov.type,
        fullscreen: Boolean(ov.fullscreen && (ov.type === "slate" || ov.type === "end_card")),
        userLocked: Boolean(ov.userLocked),
        startSec: round3(ov.startSec),
        endSec: round3(ov.endSec),
        title: ov.title,
        subtitle: ov.subtitle || "",
        bullets: Array.isArray(ov.bullets) ? ov.bullets : [],
        fromValue: Number(ov.fromValue) || 0,
        toValue: Number(ov.toValue) || 0,
        prefix: ov.prefix || "",
        suffix: ov.suffix || "",
        accentColor: ov.accentColor || "#38d6c4",
        ...libraryAsset(ov)
      })),
      directorNotes: edl.directorNotes || "",
      ...(edl.audioMastering ? { audioMastering: edl.audioMastering } : {})
    };
  }

  /**
   * Deterministically preserve user-locked cuts, captions, and overlays from `previousEdl`
   * when merging a candidate EDL (e.g., from an AI Refine run) so manual tweaks are never
   * silently overwritten or dropped.
   */
  function mergeUserLockedItems(previousEdl, candidateEdl) {
    if (!previousEdl || typeof previousEdl !== "object") return candidateEdl;
    if (!candidateEdl || typeof candidateEdl !== "object") return previousEdl;

    const merged = {
      ...candidateEdl,
      cuts: Array.isArray(candidateEdl.cuts) ? candidateEdl.cuts.map((c) => ({ ...c })) : [],
      captions: Array.isArray(candidateEdl.captions)
        ? candidateEdl.captions.map((cap) => ({
            ...cap,
            words: Array.isArray(cap.words) ? cap.words.map((w) => ({ ...w })) : []
          }))
        : [],
      overlays: Array.isArray(candidateEdl.overlays)
        ? candidateEdl.overlays.map((ov) => ({
            ...ov,
            bullets: Array.isArray(ov.bullets) ? [...ov.bullets] : []
          }))
        : []
    };

    const prevCuts = Array.isArray(previousEdl.cuts) ? previousEdl.cuts : [];
    const lockedCutEntries = prevCuts
      .map((c, idx) => ({ cut: c, idx }))
      .filter(({ cut }) => Boolean(cut && cut.userLocked));

    if (lockedCutEntries.length > 0) {
      for (const { cut, idx } of lockedCutEntries) {
        const preservedCut = {
          clipId: cut.clipId,
          startSec: round3(cut.startSec),
          endSec: round3(cut.endSec),
          speed: round3(Number(cut.speed) || 1.0),
          transition: cut.transition || "cut",
          zoomPunch: Boolean(cut.zoomPunch),
          userLocked: true,
          ...(cut.audioOverlap ? { audioOverlap: sanitizeAudioOverlap(cut.audioOverlap) } : {})
        };
        if (idx < merged.cuts.length) {
          merged.cuts[idx] = preservedCut;
        } else {
          merged.cuts.push(preservedCut);
        }
      }
    }

    const overlapsWindow = (aStart, aEnd, bStart, bEnd, tol) =>
      Math.min(Number(aEnd) || 0, Number(bEnd) || 0) - Math.max(Number(aStart) || 0, Number(bStart) || 0) > tol;

    const prevCaps = Array.isArray(previousEdl.captions) ? previousEdl.captions : [];
    const lockedCaps = prevCaps.filter((cap) => Boolean(cap && cap.userLocked));
    if (lockedCaps.length > 0) {
      const unlockedCandidateCaps = merged.captions.filter(
        (cand) =>
          !lockedCaps.some((locked) =>
            overlapsWindow(cand.startSec, cand.endSec, locked.startSec, locked.endSec, 0.08)
          )
      );
      const preservedCaps = lockedCaps.map((cap) => ({
        startSec: round3(cap.startSec),
        endSec: round3(cap.endSec),
        userLocked: true,
        words: Array.isArray(cap.words)
          ? cap.words.map((w) => ({
              text: w.text,
              startSec: round3(w.startSec),
              endSec: round3(w.endSec),
              highlight: Boolean(w.highlight)
            }))
          : []
      }));
      merged.captions = [...unlockedCandidateCaps, ...preservedCaps].sort(
        (a, b) => (Number(a.startSec) || 0) - (Number(b.startSec) || 0)
      );
    }

    const prevOverlays = Array.isArray(previousEdl.overlays) ? previousEdl.overlays : [];
    const lockedOverlays = prevOverlays.filter((ov) => Boolean(ov && ov.userLocked));
    if (lockedOverlays.length > 0) {
      const unlockedCandidateOverlays = merged.overlays.filter(
        (cand) =>
          !lockedOverlays.some((locked) =>
            overlapsWindow(cand.startSec, cand.endSec, locked.startSec, locked.endSec, 0.08)
          )
      );
      const preservedOverlays = lockedOverlays.map((ov) => ({
        type: ov.type,
        fullscreen: Boolean(ov.fullscreen && (ov.type === "slate" || ov.type === "end_card")),
        userLocked: true,
        startSec: round3(ov.startSec),
        endSec: round3(ov.endSec),
        title: ov.title,
        subtitle: ov.subtitle || "",
        bullets: Array.isArray(ov.bullets) ? [...ov.bullets] : [],
        fromValue: Number(ov.fromValue) || 0,
        toValue: Number(ov.toValue) || 0,
        prefix: ov.prefix || "",
        suffix: ov.suffix || "",
        accentColor: ov.accentColor || "#38d6c4",
        ...libraryAsset(ov)
      }));
      merged.overlays = [...unlockedCandidateOverlays, ...preservedOverlays].sort(
        (a, b) => (Number(a.startSec) || 0) - (Number(b.startSec) || 0)
      );
    }

    const prevBrolls = Array.isArray(previousEdl.brollAssets) ? previousEdl.brollAssets : [];
    const lockedBrolls = prevBrolls.filter((b) => Boolean(b && b.userLocked));
    if (lockedBrolls.length > 0) {
      const candBrolls = Array.isArray(merged.brollAssets) ? merged.brollAssets : [];
      const lockedIds = new Set(lockedBrolls.map((b) => b.id).filter(Boolean));
      const unlockedCandBrolls = candBrolls.filter((b) => b && !lockedIds.has(b.id));
      merged.brollAssets = [...lockedBrolls.map((b) => ({ ...b, userLocked: true })), ...unlockedCandBrolls].slice(0, 12);
    }

    return merged;
  }

  /* --------------------------------------------------------------------------
     Mandatory Every-Turn Cross-Checker & Auto-Repair Validator
     Runs on every AI response, template switch, manual edit, timeline update,
     and pre-export pass so the EDL and export state remain rock-solid.
     -------------------------------------------------------------------------- */
  function runEveryTurnCrossCheck(context) {
    const ctx = context && typeof context === "object" ? context : {};
    const turnType = String(ctx.turnType || "timeline_update");
    const clipsMap = ctx.clipsMap instanceof Map ? ctx.clipsMap : new Map();
    const rawEdl = ctx.rawEdl && typeof ctx.rawEdl === "object" ? ctx.rawEdl : {};
    const ensureFullCoverage =
      typeof ctx.ensureFullCoverage === "boolean"
        ? ctx.ensureFullCoverage
        : turnType === "ai_director" || turnType === "template_switch";

    const fixes = [];
    const warnings = [];
    const checks = {
      durationBounds: { ok: true, repaired: 0, detail: "All cuts within clip bounds" },
      captionFxSync: { ok: true, repaired: 0, detail: "Captions & Motion FX aligned" },
      visualCompositing: { ok: true, repaired: 0, detail: "Video-first layer order & safe margins verified" },
      exportFormat: { ok: true, repaired: 0, detail: "WhatsApp H.264/AAC MP4 ready" }
    };

    // 1. Pre-scan Duration & Cut Bounds issues before auto-repair
    const rawCuts = Array.isArray(rawEdl.cuts) ? rawEdl.cuts : [];
    let cutBoundFixes = 0;
    let prevRawEdEnd = 0;
    let rawGapDetected = false;
    for (let i = 0; i < rawCuts.length; i++) {
      const c = rawCuts[i];
      if (!c || typeof c !== "object") {
        cutBoundFixes++;
        continue;
      }
      const clip = clipsMap.get(c.clipId);
      if (!clip && clipsMap.size > 0) {
        cutBoundFixes++;
        continue;
      }
      const clipDur = clip ? Math.max(0.1, Number(clip.durationSec) || 5) : Infinity;
      const inVal = Number.isFinite(Number(c.startSec))
        ? Number(c.startSec)
        : Number.isFinite(Number(c.inSec))
        ? Number(c.inSec)
        : NaN;
      const outVal = Number.isFinite(Number(c.endSec))
        ? Number(c.endSec)
        : Number.isFinite(Number(c.outSec))
        ? Number(c.outSec)
        : NaN;

      if (!Number.isFinite(inVal) || !Number.isFinite(outVal) || inVal < 0 || outVal > clipDur + 0.01 || outVal - inVal < MIN_CUT_SEC - 0.001) {
        cutBoundFixes++;
      }
      if (Number.isFinite(Number(c.editedStart)) && i > 0 && Math.abs(Number(c.editedStart) - prevRawEdEnd) > 0.05) {
        rawGapDetected = true;
      }
      if (Number.isFinite(Number(c.editedEnd))) {
        prevRawEdEnd = Number(c.editedEnd);
      }
    }
    if (rawCuts.length === 0 && clipsMap.size > 0) {
      cutBoundFixes++;
    }
    if (cutBoundFixes > 0 || rawGapDetected) {
      checks.durationBounds.repaired = cutBoundFixes + (rawGapDetected ? 1 : 0);
      const msg =
        cutBoundFixes > 0
          ? `Clamped ${cutBoundFixes} out-of-range cut${cutBoundFixes > 1 ? "s" : ""} to valid clip bounds`
          : "Eliminated timeline seam gap between cuts";
      fixes.push(msg);
      checks.durationBounds.detail = msg;
    }

    // 2. Pre-scan Visual Visibility & Unauthorized Fullscreen Overlays
    const rawOverlays = Array.isArray(rawEdl.overlays) ? rawEdl.overlays : [];
    let blockedFullscreenCount = 0;
    let invalidOverlayTypeCount = 0;
    for (const ov of rawOverlays) {
      if (!ov || typeof ov !== "object") continue;
      if (ov.type && !VALID_OVERLAY_TYPES.includes(ov.type)) {
        invalidOverlayTypeCount++;
      }
      if (ov.fullscreen === true && ov.type !== "slate" && ov.type !== "end_card") {
        blockedFullscreenCount++;
      }
    }

    const safeCaptionCheck = clampCaptionOptions(ctx.captionOptions, ctx.aspectRatio || rawEdl.aspectRatio || "9:16");
    const safeCaptionOptions = safeCaptionCheck.captionOptions;
    let marginRepairs = 0;
    if (safeCaptionCheck.repairedY) {
      marginRepairs++;
    }
    if (safeCaptionCheck.repairedScale) {
      marginRepairs++;
    }

    if (blockedFullscreenCount > 0 || invalidOverlayTypeCount > 0 || marginRepairs > 0) {
      checks.visualCompositing.repaired = blockedFullscreenCount + invalidOverlayTypeCount + marginRepairs;
      if (blockedFullscreenCount > 0) {
        fixes.push(`Disabled unauthorized opaque full-screen backdrop on ${blockedFullscreenCount} overlay${blockedFullscreenCount > 1 ? "s" : ""}`);
      }
      if (marginRepairs > 0) {
        fixes.push(
          safeCaptionCheck.isPortrait916
            ? "Clamped caption position/scale inside 9:16 safe video margins"
            : "Clamped caption position/scale inside safe video margins"
        );
      }
      if (invalidOverlayTypeCount > 0) {
        fixes.push(`Mapped ${invalidOverlayTypeCount} unknown overlay type${invalidOverlayTypeCount > 1 ? "s" : ""} to safe template`);
      }
      checks.visualCompositing.detail = "Auto-repaired overlay transparency & safe margins";
    }

    // 3. Pre-scan Caption & Motion FX Sync (early cutoffs, overlaps, out-of-bounds)
    const rawCaps = Array.isArray(rawEdl.captions) ? rawEdl.captions : [];
    let rawCapOverlap = 0;
    let rawOvOverlap = 0;
    let prevCapEnd = -1;
    for (const c of [...rawCaps].sort((a, b) => (Number(a?.startSec) || 0) - (Number(b?.startSec) || 0))) {
      const s = Number(c?.startSec);
      const e = Number(c?.endSec);
      if (Number.isFinite(s) && prevCapEnd > 0 && s < prevCapEnd - 0.05) rawCapOverlap++;
      if (Number.isFinite(e)) prevCapEnd = Math.max(prevCapEnd, e);
    }
    let prevOvEnd = -1;
    for (const o of [...rawOverlays].sort((a, b) => (Number(a?.startSec) || 0) - (Number(b?.startSec) || 0))) {
      const s = Number(o?.startSec);
      const e = Number(o?.endSec);
      if (Number.isFinite(s) && prevOvEnd > 0 && s < prevOvEnd - 0.05) rawOvOverlap++;
      if (Number.isFinite(e)) prevOvEnd = Math.max(prevOvEnd, e);
    }

    // Run canonical EDL normalization & full-coverage auto-repair
    const normalized = normalizeEdl(rawEdl, clipsMap, { ensureFullCoverage });
    const total = normalized.totalDuration;

    // Detect if normalization expanded early-ending captions or overlays
    const rawMaxCapEnd = rawCaps.length ? Math.max(...rawCaps.map((c) => Number(c?.endSec) || 0)) : 0;
    const rawMaxOvEnd = rawOverlays.length ? Math.max(...rawOverlays.map((o) => Number(o?.endSec) || 0)) : 0;
    const finalMaxCapEnd = normalized.captions.length
      ? normalized.captions[normalized.captions.length - 1].endSec
      : 0;
    const finalMaxOvEnd = normalized.overlays.length
      ? normalized.overlays[normalized.overlays.length - 1].endSec
      : 0;

    let syncRepairs = rawCapOverlap + rawOvOverlap;
    if (total >= 6.0 && rawMaxCapEnd > 0 && rawMaxCapEnd < total * 0.75 && finalMaxCapEnd > rawMaxCapEnd + 1.5) {
      syncRepairs++;
      fixes.push(`Extended captions from ${rawMaxCapEnd.toFixed(1)}s to ${finalMaxCapEnd.toFixed(1)}s across all cuts`);
    } else if (ensureFullCoverage && rawCaps.length === 0 && normalized.captions.length > 0) {
      syncRepairs++;
      fixes.push(`Generated ${normalized.captions.length} synced captions across full ${total.toFixed(1)}s timeline`);
    } else if (rawMaxCapEnd > total + 0.25 && normalized.captions.length > 0) {
      syncRepairs++;
      fixes.push(`Clamped overflowing captions to ${total.toFixed(1)}s timeline end`);
    }

    if (total >= 10.0 && rawMaxOvEnd > 0 && rawMaxOvEnd < total * 0.72 && finalMaxOvEnd > rawMaxOvEnd + 1.5) {
      syncRepairs++;
      fixes.push(`Distributed Motion FX across all cuts up to ${finalMaxOvEnd.toFixed(1)}s`);
    } else if (ensureFullCoverage && rawOverlays.length === 0 && normalized.overlays.length > 0) {
      syncRepairs++;
      fixes.push(`Added ${normalized.overlays.length} template Motion FX cues across cuts`);
    } else if (rawMaxOvEnd > total + 0.25 && normalized.overlays.length > 0) {
      syncRepairs++;
      fixes.push(`Clamped overflowing Motion FX to ${total.toFixed(1)}s timeline end`);
    }

    if (rawCapOverlap > 0) {
      fixes.push(`Resolved ${rawCapOverlap} overlapping caption segment${rawCapOverlap > 1 ? "s" : ""}`);
    }
    if (rawOvOverlap > 0) {
      fixes.push(`Resolved ${rawOvOverlap} overlapping Motion FX cue${rawOvOverlap > 1 ? "s" : ""}`);
    }

    if (syncRepairs > 0) {
      checks.captionFxSync.repaired = syncRepairs;
      checks.captionFxSync.detail = `Auto-repaired ${syncRepairs} caption/FX timing issue${syncRepairs > 1 ? "s" : ""}`;
    }

    // Post-repair invariant assertion on cuts continuity
    let continuityOk = true;
    for (let i = 0; i < normalized.cuts.length; i++) {
      const cut = normalized.cuts[i];
      if (!Number.isFinite(cut.startSec) || !Number.isFinite(cut.endSec) || cut.endSec <= cut.startSec) {
        continuityOk = false;
      }
      if (i > 0 && Math.abs(cut.editedStart - normalized.cuts[i - 1].editedEnd) > 0.01) {
        continuityOk = false;
      }
    }
    checks.durationBounds.ok = continuityOk;
    if (!continuityOk) {
      warnings.push("Timeline continuity check flagged a cut seam anomaly.");
    }

    // 4. Export & Format Check (especially enforced on pre_export)
    if (ctx.exportCheck && typeof ctx.exportCheck === "object") {
      const exp = ctx.exportCheck;
      const quality = exp.quality === "1080p" ? "1080p" : "720p";
      const aspectRatio = ["9:16", "16:9", "1:1"].includes(exp.aspectRatio) ? exp.aspectRatio : "9:16";
      const expectedDims =
        aspectRatio === "16:9"
          ? quality === "1080p"
            ? { width: 1920, height: 1080 }
            : { width: 1280, height: 720 }
          : aspectRatio === "1:1"
          ? quality === "1080p"
            ? { width: 1080, height: 1080 }
            : { width: 720, height: 720 }
          : quality === "1080p"
          ? { width: 1080, height: 1920 }
          : { width: 720, height: 1280 };

      const dimsEven = expectedDims.width % 2 === 0 && expectedDims.height % 2 === 0;
      const hasTimeline = normalized.cuts.length > 0 && normalized.totalDuration > 0.1;

      if (!hasTimeline) {
        checks.exportFormat.ok = false;
        checks.exportFormat.detail = "Timeline has no valid clips to export";
        warnings.push("Export blocked: timeline is empty.");
      } else if (!dimsEven) {
        checks.exportFormat.ok = false;
        checks.exportFormat.detail = "Export dimensions must be even for H.264";
        warnings.push("Export dimensions failed H.264 even-pixel check.");
      } else if (quality === "1080p") {
        const signedIn = Boolean(exp.isSignedIn);
        const credits = Math.max(0, Number(exp.credits) || 0);
        if (!signedIn) {
          checks.exportFormat.ok = false;
          checks.exportFormat.detail = "Google Sign-In required for 1080p HD export";
          warnings.push("Sign in with Google to use 1080p HD credits.");
        } else if (credits <= 0) {
          checks.exportFormat.ok = false;
          checks.exportFormat.detail = "0-Credit 1080p/4K local exports available in Belvoid Studio";
          warnings.push("Download Belvoid Studio (v2.17.1) for unlimited 0-credit local 1080p/4K GPU exports.");
        } else {
          checks.exportFormat.detail = `MP4 H.264/AAC 48kHz (${expectedDims.width}×${expectedDims.height}) • ${credits} credit${credits === 1 ? "" : "s"} ready`;
        }
      } else {
        checks.exportFormat.detail = `MP4 H.264/AAC 48kHz (${expectedDims.width}×${expectedDims.height}) • WhatsApp ready`;
      }
    }

    const ok =
      checks.durationBounds.ok &&
      checks.captionFxSync.ok &&
      checks.visualCompositing.ok &&
      checks.exportFormat.ok;

    const summary =
      fixes.length > 0
        ? `Cross-check auto-repaired ${fixes.length} item${fixes.length > 1 ? "s" : ""}: ${fixes[0]}`
        : warnings.length > 0
        ? `Cross-check warning: ${warnings[0]}`
        : `Cross-check passed (${normalized.cuts.length} cuts • ${normalized.captions.length} captions • ${normalized.overlays.length} FX • ${total.toFixed(1)}s)`;

    return {
      ok,
      turnType,
      timestamp: Date.now(),
      edl: normalized,
      captionOptions: safeCaptionOptions,
      fixes,
      warnings,
      checks,
      summary
    };
  }

  /* --------------------------------------------------------------------------
     Automated Self-Review & Iterative Repair Loop (Up to 3 Repair Cycles)
     Combines timeline/cut/caption/FX audit with Canvas pixel sampling QA to
     catch and auto-repair blank frames, opaque covered video, frozen frames,
     out-of-bounds cuts, and early cutoffs before finalizing or exporting.
     -------------------------------------------------------------------------- */
  async function reviewAndRepairEdit(context) {
    const ctx = context && typeof context === "object" ? context : {};
    const turnType = String(ctx.turnType || "ai_director");
    const clipsMap = ctx.clipsMap instanceof Map ? ctx.clipsMap : new Map();
    const maxPasses = clamp(Math.round(Number(ctx.maxPasses) || 3), 1, 3);
    const ensureFullCoverage =
      typeof ctx.ensureFullCoverage === "boolean"
        ? ctx.ensureFullCoverage
        : turnType === "ai_director" || turnType === "template_switch";

    let workingEdl = ctx.rawEdl && typeof ctx.rawEdl === "object" ? ctx.rawEdl : {};
    let workingCapOpts = ctx.captionOptions && typeof ctx.captionOptions === "object"
      ? { ...ctx.captionOptions }
      : { theme: "kinetic_pop", yPct: 76, scale: 1.0 };

    const allRepairs = [];
    const repairSeen = new Set();
    const recordRepair = (msg) => {
      if (!msg || repairSeen.has(msg)) return;
      repairSeen.add(msg);
      allRepairs.push(msg);
    };

    let lastCrossCheck = null;
    let lastVisual = { sampledCount: 0, blankFrames: [], coveredFrames: [], frozenFrames: [], samples: [] };
    let passesRun = 0;
    let remainingIssues = [];

    for (let pass = 1; pass <= maxPasses; pass++) {
      passesRun = pass;
      if (typeof ctx.onStage === "function") {
        ctx.onStage(
          pass === 1 ? "reviewing" : "repairing",
          pass === 1
            ? "Cross-checking timeline & reviewing sampled frames..."
            : `Repairing & re-verifying edit (Pass ${pass}/${maxPasses})...`,
          pass
        );
      }

      // Phase A: Structural Timeline, Cut, Caption, Motion FX & Format Audit + Auto-Repair
      const cross = runEveryTurnCrossCheck({
        turnType,
        rawEdl: workingEdl,
        clipsMap,
        captionOptions: workingCapOpts,
        aspectRatio: ctx.aspectRatio || workingEdl.aspectRatio || "9:16",
        ensureFullCoverage,
        exportCheck: ctx.exportCheck || null
      });
      lastCrossCheck = cross;
      workingEdl = cross.edl;
      workingCapOpts = cross.captionOptions;

      for (const fixMsg of cross.fixes || []) {
        recordRepair(fixMsg);
      }

      // Phase B: Visual Frame Inspection via Canvas Sampling (start, cut boundaries, every ~2-3s, end)
      const samplerFn =
        typeof ctx.visualSampler === "function"
          ? ctx.visualSampler
          : global.TaxtronMotion && typeof global.TaxtronMotion.sampleTimelineFrames === "function"
          ? global.TaxtronMotion.sampleTimelineFrames
          : null;

      if (samplerFn && workingEdl.cuts.length > 0 && workingEdl.totalDuration > 0.1) {
        try {
          lastVisual = await samplerFn({
            edl: workingEdl,
            clipsMap,
            getVideoElement: ctx.getVideoElement,
            aspectRatio: ctx.aspectRatio || "9:16",
            captionOptions: workingCapOpts,
            showCaptions: ctx.showCaptions !== false,
            showOverlays: ctx.showOverlays !== false,
            maxSamples: ctx.maxSamples || 12,
            pass
          });
        } catch (err) {
          console.warn("[Taxtron Self-Review] Visual sampling skipped on pass", pass, err);
          lastVisual = { sampledCount: 0, blankFrames: [], coveredFrames: [], frozenFrames: [], samples: [] };
        }
      }

      const blankFrames = Array.isArray(lastVisual.blankFrames) ? lastVisual.blankFrames : [];
      const coveredFrames = Array.isArray(lastVisual.coveredFrames) ? lastVisual.coveredFrames : [];
      const frozenFrames = Array.isArray(lastVisual.frozenFrames) ? lastVisual.frozenFrames : [];

      const hasVisualDefects = blankFrames.length > 0 || coveredFrames.length > 0 || frozenFrames.length > 0;
      const hasStructuralWarnings = Array.isArray(cross.warnings) && cross.warnings.length > 0;

      // Early exit: zero visual defects and cross-check passed cleanly!
      if (!hasVisualDefects && cross.ok && !hasStructuralWarnings) {
        remainingIssues = [];
        break;
      }

      // If this was the final pass, record any unresolved defects and stop
      if (pass >= maxPasses) {
        remainingIssues = [
          ...(cross.warnings || []),
          ...blankFrames.map((f) => `Dark/blank frame near ${Number(f.time).toFixed(1)}s`),
          ...coveredFrames.map((f) => `Overlay obscuring footage near ${Number(f.time).toFixed(1)}s`),
          ...frozenFrames.map((f) => `Static/frozen frame near ${Number(f.time).toFixed(1)}s`)
        ];
        break;
      }

      // Phase C: Targeted Auto-Repair for Visual Defects before next verification pass
      const patched = serializeEdlForApi(workingEdl);
      let mutated = false;

      // 1. Repair blank / black frames by trimming cut boundaries away from dead leader/trailer frames
      // Respect userLocked cuts so manual trims are never silently overwritten.
      const repairedCutIndices = new Set();
      for (const bf of blankFrames) {
        const ci = Number(bf.cutIndex);
        if (!Number.isInteger(ci) || ci < 0 || ci >= patched.cuts.length || repairedCutIndices.has(ci)) continue;
        const cut = patched.cuts[ci];
        if (cut.userLocked) continue;
        const clip = clipsMap.get(cut.clipId);
        const clipDur = clip ? Math.max(0.4, Number(clip.durationSec) || 5) : cut.endSec;
        const span = cut.endSec - cut.startSec;

        if (bf.localProgress <= 0.38 && span > MIN_CUT_SEC + 0.35) {
          const trimIn = Math.min(0.45, span - MIN_CUT_SEC);
          cut.startSec = round3(clamp(cut.startSec + trimIn, 0, Math.max(0, cut.endSec - MIN_CUT_SEC)));
          repairedCutIndices.add(ci);
          mutated = true;
          recordRepair(`Trimmed blank intro frame at ${Number(bf.time).toFixed(1)}s on Cut ${ci + 1}`);
        } else if (bf.localProgress >= 0.62 && span > MIN_CUT_SEC + 0.35) {
          const trimOut = Math.min(0.45, span - MIN_CUT_SEC);
          cut.endSec = round3(clamp(cut.endSec - trimOut, cut.startSec + MIN_CUT_SEC, clipDur));
          repairedCutIndices.add(ci);
          mutated = true;
          recordRepair(`Trimmed dark trailing frame at ${Number(bf.time).toFixed(1)}s on Cut ${ci + 1}`);
        } else if (clip && Array.isArray(clip.speechSegments) && clip.speechSegments.length > 0) {
          // Shift cut into the first active speech window inside the clip
          const seg = clip.speechSegments[0];
          const newStart = clamp(Number(seg.startSec) || 0, 0, Math.max(0, clipDur - MIN_CUT_SEC));
          const newEnd = clamp(Math.max(newStart + Math.min(span, 3.0), Number(seg.endSec) || clipDur), newStart + MIN_CUT_SEC, clipDur);
          if (Math.abs(newStart - cut.startSec) > 0.1 || Math.abs(newEnd - cut.endSec) > 0.1) {
            cut.startSec = round3(newStart);
            cut.endSec = round3(newEnd);
            repairedCutIndices.add(ci);
            mutated = true;
            recordRepair(`Shifted Cut ${ci + 1} onto active footage away from blank frame at ${Number(bf.time).toFixed(1)}s`);
          }
        }
      }

      // 2. Repair opaque full-screen overlays covering the underlying video
      // Respect userLocked overlays so manual overlay tweaks are never silently overwritten.
      if (coveredFrames.length > 0) {
        let ovFixed = 0;
        let touchedLockedOverlay = false;
        for (const cf of coveredFrames) {
          const t = Number(cf.time) || 0;
          for (const ov of patched.overlays) {
            if (t >= ov.startSec - 0.1 && t <= ov.endSec + 0.1) {
              if (ov.userLocked) {
                touchedLockedOverlay = true;
                continue;
              }
              if (ov.fullscreen === true || ov.type === "slate" || ov.type === "end_card") {
                ov.fullscreen = false;
                if (ov.type === "slate" || ov.type === "end_card") {
                  ov.type = patched.templateId === "3d_graphics" ? "plate_3d" : "headline_wall";
                }
                ovFixed++;
                mutated = true;
              }
            }
          }
        }
        // If covered frame persisted despite non-slate types, also trim overly large caption scale
        // unless the active overlay at that timestamp was explicitly user-locked
        const hasLockedCaptionAtCovered = coveredFrames.some((cf) => {
          const t = Number(cf.time) || 0;
          return patched.captions.some((cap) => cap.userLocked && t >= cap.startSec - 0.1 && t <= cap.endSec + 0.1);
        });
        if (ovFixed === 0 && !touchedLockedOverlay && !hasLockedCaptionAtCovered && workingCapOpts.scale > 1.05) {
          workingCapOpts = { ...workingCapOpts, scale: 0.98 };
          mutated = true;
          recordRepair("Reduced oversized caption scale to keep underlying footage visible");
        } else if (ovFixed > 0) {
          recordRepair(`Converted ${ovFixed} opaque overlay${ovFixed > 1 ? "s" : ""} to transparent card so video stays visible`);
        }
      }

      // 3. Repair frozen/static frames on cut boundaries (respecting userLocked cuts)
      for (const ff of frozenFrames) {
        const ci = Number(ff.cutIndex);
        if (!Number.isInteger(ci) || ci < 0 || ci >= patched.cuts.length || repairedCutIndices.has(ci)) continue;
        const cut = patched.cuts[ci];
        if (cut.userLocked) continue;
        const span = cut.endSec - cut.startSec;
        if (span > MIN_CUT_SEC + 0.3) {
          cut.startSec = round3(cut.startSec + 0.25);
          repairedCutIndices.add(ci);
          mutated = true;
          recordRepair(`Adjusted Cut ${ci + 1} timing away from static frame at ${Number(ff.time).toFixed(1)}s`);
        }
      }

      if (!mutated) {
        remainingIssues = [
          ...(cross.warnings || []),
          ...blankFrames.map((f) => `Dark/blank frame near ${Number(f.time).toFixed(1)}s`),
          ...coveredFrames.map((f) => `Overlay obscuring footage near ${Number(f.time).toFixed(1)}s`),
          ...frozenFrames.map((f) => `Static/frozen frame near ${Number(f.time).toFixed(1)}s`)
        ];
        break;
      }

      workingEdl = patched;
    }

    const ok = Boolean(lastCrossCheck && lastCrossCheck.ok && remainingIssues.length === 0);
    const passed = ok;
    const summary =
      allRepairs.length > 0
        ? `Self-Reviewed (${passesRun} pass${passesRun > 1 ? "es" : ""}): ${allRepairs.length} issue${allRepairs.length > 1 ? "s" : ""} auto-repaired`
        : remainingIssues.length > 0
        ? `Self-Review flagged ${remainingIssues.length} issue${remainingIssues.length > 1 ? "s" : ""}: ${remainingIssues[0]}`
        : `Self-Reviewed (${passesRun} pass${passesRun > 1 ? "es" : ""}): Ready • ${lastVisual.sampledCount} frames verified`;

    return {
      ok,
      passed,
      turnType,
      passesRun,
      maxPasses,
      timestamp: Date.now(),
      edl: workingEdl,
      captionOptions: workingCapOpts,
      repairs: allRepairs,
      fixes: allRepairs,
      warnings: remainingIssues,
      remainingIssues,
      visualSummary: {
        sampledCount: lastVisual.sampledCount || 0,
        blankCount: (lastVisual.blankFrames || []).length,
        coveredCount: (lastVisual.coveredFrames || []).length,
        frozenCount: (lastVisual.frozenFrames || []).length
      },
      checks: lastCrossCheck ? lastCrossCheck.checks : null,
      lastCrossCheck,
      summary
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
   * Analyze a mono PCM buffer with 50ms RMS windows to extract voiced speechSegments,
   * dead-air silenceGaps (>= 0.35s), and vocal/beat energySpikes.
   */
  function analyzeMonoPcmSignals(mono, sampleRate, clipDurationSec) {
    const empty = {
      speechSegments: [],
      silenceGaps: [],
      energySpikes: [],
      avgRms: 0,
      peakRms: 0,
      speechRatio: 0,
      estimatedCadence: "calm"
    };
    if (!mono || mono.length === 0 || !sampleRate) return empty;
    const sr = Math.max(1000, Number(sampleRate) || 16000);
    const clipDur = Math.max(0.1, Number(clipDurationSec) || mono.length / sr);
    const winSamples = Math.max(1, Math.round(sr * 0.05)); // 50ms window
    const numWindows = Math.floor(mono.length / winSamples);
    if (numWindows === 0) return empty;

    const energies = new Float32Array(numWindows);
    let maxRms = 0;
    let sumRms = 0;
    for (let w = 0; w < numWindows; w++) {
      let sumSq = 0;
      const base = w * winSamples;
      for (let i = 0; i < winSamples; i++) {
        const v = mono[base + i];
        sumSq += v * v;
      }
      const rms = Math.sqrt(sumSq / winSamples);
      energies[w] = rms;
      sumRms += rms;
      if (rms > maxRms) maxRms = rms;
    }

    const avgRms = round3(sumRms / numWindows);
    const peakRms = round3(maxRms);
    if (maxRms < 0.004) {
      return {
        ...empty,
        silenceGaps: clipDur >= 0.35 ? [{ startSec: 0, endSec: round3(clipDur), durationSec: round3(clipDur) }] : [],
        avgRms,
        peakRms
      };
    }

    // Compute adaptive noise floor from lower quartile (25th percentile) of window RMS
    const sorted = Array.from(energies).sort((a, b) => a - b);
    const q25 = sorted[Math.floor(sorted.length * 0.25)] || 0;
    const threshold = Math.max(0.008, Math.min(maxRms * 0.45, q25 * 2.2 + maxRms * 0.08));

    const rawSegs = [];
    let inVoice = false;
    let segStartWin = 0;
    for (let w = 0; w < numWindows; w++) {
      const voiced = energies[w] >= threshold;
      if (voiced && !inVoice) {
        inVoice = true;
        segStartWin = w;
      } else if (!voiced && inVoice) {
        inVoice = false;
        rawSegs.push({
          startSec: round3((segStartWin * winSamples) / sr),
          endSec: round3(Math.min(clipDur, (w * winSamples) / sr))
        });
      }
    }
    if (inVoice) {
      rawSegs.push({
        startSec: round3((segStartWin * winSamples) / sr),
        endSec: round3(clipDur)
      });
    }

    // Merge tiny pauses (< 0.38s) and drop brief clicks/blips (< 0.25s)
    const merged = [];
    for (const seg of rawSegs) {
      if (merged.length > 0 && seg.startSec - merged[merged.length - 1].endSec < 0.38) {
        merged[merged.length - 1].endSec = seg.endSec;
      } else {
        merged.push({ startSec: seg.startSec, endSec: seg.endSec });
      }
    }
    const speechSegments = merged.filter((s) => s.endSec - s.startSec >= 0.25).slice(0, 60);

    // Derive dead-air silence gaps >= 0.35s from the cleaned speech segments
    const silenceGaps = [];
    if (speechSegments.length === 0) {
      if (clipDur >= 0.35) {
        silenceGaps.push({ startSec: 0, endSec: round3(clipDur), durationSec: round3(clipDur) });
      }
    } else {
      if (speechSegments[0].startSec >= 0.35) {
        silenceGaps.push({
          startSec: 0,
          endSec: speechSegments[0].startSec,
          durationSec: round3(speechSegments[0].startSec)
        });
      }
      for (let i = 1; i < speechSegments.length; i++) {
        const gapStart = speechSegments[i - 1].endSec;
        const gapEnd = speechSegments[i].startSec;
        const dur = round3(gapEnd - gapStart);
        if (dur >= 0.35) {
          silenceGaps.push({ startSec: gapStart, endSec: gapEnd, durationSec: dur });
        }
      }
      const tailGap = round3(clipDur - speechSegments[speechSegments.length - 1].endSec);
      if (tailGap >= 0.35) {
        silenceGaps.push({
          startSec: speechSegments[speechSegments.length - 1].endSec,
          endSec: round3(clipDur),
          durationSec: tailGap
        });
      }
    }

    // Detect local energy spikes above adaptive speech mean with >= 0.6s spacing
    const spikeFloor = Math.max(threshold * 1.35, avgRms * 1.55);
    const candidateSpikes = [];
    for (let w = 1; w < numWindows - 1; w++) {
      const r = energies[w];
      if (r >= spikeFloor && r >= energies[w - 1] && r >= energies[w + 1]) {
        candidateSpikes.push({
          timeSec: round3(Math.min(clipDur, ((w + 0.5) * winSamples) / sr)),
          intensity: round3(clamp(r / Math.max(maxRms, 1e-5), 0.2, 1.0)),
          rms: round3(r)
        });
      }
    }
    candidateSpikes.sort((a, b) => b.intensity - a.intensity);
    const energySpikes = [];
    for (const sp of candidateSpikes) {
      if (!energySpikes.some((kept) => Math.abs(kept.timeSec - sp.timeSec) < 0.6)) {
        energySpikes.push(sp);
      }
      if (energySpikes.length >= 20) break;
    }
    energySpikes.sort((a, b) => a.timeSec - b.timeSec);

    const voicedSec = speechSegments.reduce((acc, s) => acc + (s.endSec - s.startSec), 0);
    const speechRatio = round3(clamp(voicedSec / clipDur, 0, 1));
    const spikesPerSec = energySpikes.length / Math.max(1, clipDur);
    const estimatedCadence =
      speechRatio >= 0.72 || spikesPerSec >= 0.55 ? "fast" : speechRatio >= 0.4 ? "medium" : "calm";

    return {
      speechSegments,
      silenceGaps: silenceGaps.slice(0, 40),
      energySpikes,
      avgRms,
      peakRms,
      speechRatio,
      estimatedCadence
    };
  }

  /**
   * Detect voiced/speech timestamp segments inside a clip's mono PCM track using 50ms RMS energy windows.
   */
  function detectSpeechSegments(mono, sampleRate, clipDurationSec) {
    return analyzeMonoPcmSignals(mono, sampleRate, clipDurationSec).speechSegments;
  }

  /**
   * Decode & concatenate all clips' audio tracks in manifest order into a compact WAV base64 string.
   * Also caches decoded `audioBuffer`, `speechSegments`, `silenceGaps`, and `energySpikes` on each clip.
   */
  async function extractConcatenatedAudioWav(clips, onProgress) {
    const totalRawDur = clips.reduce((acc, c) => acc + (c.durationSec || 0), 0);
    // Pick 16kHz up to ~95s, else 8kHz so 16-bit mono WAV stays safely below 4.2MB base64
    const targetRate = totalRawDur <= 95 ? 16000 : 8000;

    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtx) {
      return {
        audioBase64: null,
        audioMimeType: "audio/wav",
        audioOffsets: new Map(),
        speechSegmentsByClip: new Map(),
        silenceGapsByClip: new Map(),
        energySpikesByClip: new Map(),
        combinedSilenceGaps: [],
        combinedEnergySpikes: [],
        audioStats: { avgRms: 0, peakRms: 0, speechRatio: 0, estimatedCadence: "calm" },
        totalAudioDurationSec: round3(totalRawDur),
        hasAudio: false,
        sampleRate: targetRate
      };
    }

    const audioOffsets = new Map();
    const speechSegmentsByClip = new Map();
    const silenceGapsByClip = new Map();
    const energySpikesByClip = new Map();
    const combinedSilenceGaps = [];
    const combinedEnergySpikes = [];
    const clipStatsList = [];
    const segments = [];
    let totalSamples = 0;
    let hasAnyRealAudio = false;

    const ctx = new AudioCtx();
    try {
      for (let i = 0; i < clips.length; i++) {
        const clip = clips[i];
        const offsetSec = round3(totalSamples / targetRate);
        audioOffsets.set(clip.clipId, offsetSec);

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
          for (let j = 0; j < mono.length; j += 16) {
            if (Math.abs(mono[j]) > 0.004) {
              hasAnyRealAudio = true;
              break;
            }
          }
          const signals = analyzeMonoPcmSignals(mono, targetRate, clip.durationSec);
          clip.speechSegments = signals.speechSegments;
          clip.silenceGaps = signals.silenceGaps;
          clip.energySpikes = signals.energySpikes;
          clip.audioStats = {
            avgRms: signals.avgRms,
            peakRms: signals.peakRms,
            speechRatio: signals.speechRatio,
            estimatedCadence: signals.estimatedCadence
          };
          speechSegmentsByClip.set(clip.clipId, signals.speechSegments);
          silenceGapsByClip.set(clip.clipId, signals.silenceGaps);
          energySpikesByClip.set(clip.clipId, signals.energySpikes);
          clipStatsList.push({ dur: clip.durationSec || 1, ...clip.audioStats });

          for (const g of signals.silenceGaps) {
            combinedSilenceGaps.push({
              clipId: clip.clipId,
              startSec: round3(offsetSec + g.startSec),
              endSec: round3(offsetSec + g.endSec),
              durationSec: g.durationSec
            });
          }
          for (const sp of signals.energySpikes) {
            combinedEnergySpikes.push({
              clipId: clip.clipId,
              timeSec: round3(offsetSec + sp.timeSec),
              intensity: sp.intensity,
              rms: sp.rms
            });
          }

          segments.push(mono);
          totalSamples += mono.length;
        } else {
          // Insert exact silence padding so subsequent clip audioOffsetSec remains aligned
          const silentLen = Math.max(1, Math.round((clip.durationSec || 1) * targetRate));
          const clipDur = round3(clip.durationSec || 1);
          const silentGap = clipDur >= 0.35 ? [{ startSec: 0, endSec: clipDur, durationSec: clipDur }] : [];
          clip.speechSegments = [];
          clip.silenceGaps = silentGap;
          clip.energySpikes = [];
          clip.audioStats = { avgRms: 0, peakRms: 0, speechRatio: 0, estimatedCadence: "calm" };
          speechSegmentsByClip.set(clip.clipId, []);
          silenceGapsByClip.set(clip.clipId, silentGap);
          energySpikesByClip.set(clip.clipId, []);
          for (const g of silentGap) {
            combinedSilenceGaps.push({
              clipId: clip.clipId,
              startSec: round3(offsetSec + g.startSec),
              endSec: round3(offsetSec + g.endSec),
              durationSec: g.durationSec
            });
          }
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

    const totalAudioDurationSec = round3(totalSamples / targetRate);
    const totalStatDur = clipStatsList.reduce((acc, s) => acc + s.dur, 0) || 1;
    const avgRms = round3(clipStatsList.reduce((acc, s) => acc + s.avgRms * s.dur, 0) / totalStatDur);
    const peakRms = round3(clipStatsList.reduce((mx, s) => Math.max(mx, s.peakRms), 0));
    const speechRatio = round3(clipStatsList.reduce((acc, s) => acc + s.speechRatio * s.dur, 0) / totalStatDur);
    const audioStats = {
      avgRms,
      peakRms,
      speechRatio,
      estimatedCadence:
        speechRatio >= 0.72 || combinedEnergySpikes.length / Math.max(1, totalAudioDurationSec) >= 0.55
          ? "fast"
          : speechRatio >= 0.4
          ? "medium"
          : "calm"
    };

    if (!hasAnyRealAudio || totalSamples === 0) {
      return {
        audioBase64: null,
        audioMimeType: "audio/wav",
        audioOffsets,
        speechSegmentsByClip,
        silenceGapsByClip,
        energySpikesByClip,
        combinedSilenceGaps,
        combinedEnergySpikes,
        audioStats,
        totalAudioDurationSec,
        hasAudio: false,
        sampleRate: targetRate
      };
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
      return {
        audioBase64: null,
        audioMimeType: "audio/wav",
        audioOffsets,
        speechSegmentsByClip,
        silenceGapsByClip,
        energySpikesByClip,
        combinedSilenceGaps,
        combinedEnergySpikes,
        audioStats,
        totalAudioDurationSec,
        hasAudio: false,
        oversized: true,
        sampleRate: targetRate
      };
    }

    return {
      audioBase64: b64,
      audioMimeType: "audio/wav",
      audioOffsets,
      speechSegmentsByClip,
      silenceGapsByClip,
      energySpikesByClip,
      combinedSilenceGaps,
      combinedEnergySpikes,
      audioStats,
      totalAudioDurationSec,
      hasAudio: true,
      sampleRate: targetRate
    };
  }

  /**
   * Build the structured Agent 1 `/api/listen-analyze` request payload from clips and extracted audio signals.
   */
  function buildListenAnalyzePayload(clips, audioResult, options) {
    const opts = options && typeof options === "object" ? options : {};
    const ar = audioResult && typeof audioResult === "object" ? audioResult : {};
    const offsets = ar.audioOffsets instanceof Map ? ar.audioOffsets : new Map();
    const speechMap = ar.speechSegmentsByClip instanceof Map ? ar.speechSegmentsByClip : new Map();
    const silenceMap = ar.silenceGapsByClip instanceof Map ? ar.silenceGapsByClip : new Map();
    const spikeMap = ar.energySpikesByClip instanceof Map ? ar.energySpikesByClip : new Map();

    const clipsManifest = (Array.isArray(clips) ? clips : []).map((c) => ({
      clipId: c.clipId,
      fileName: c.fileName,
      durationSec: c.durationSec,
      width: c.width || 1080,
      height: c.height || 1920,
      audioOffsetSec: offsets.get(c.clipId) || 0,
      speechSegments: speechMap.get(c.clipId) || c.speechSegments || [],
      silenceGaps: silenceMap.get(c.clipId) || c.silenceGaps || [],
      energySpikes: spikeMap.get(c.clipId) || c.energySpikes || []
    }));

    return {
      clipsManifest,
      audioBase64: ar.audioBase64 || null,
      audioMimeType: ar.audioMimeType || "audio/wav",
      audioSampleRate: ar.sampleRate || 16000,
      audioDurationSec: ar.totalAudioDurationSec || null,
      aspectRatio: opts.aspectRatio || "9:16",
      clientAudioSignals: {
        silenceGaps: Array.isArray(ar.combinedSilenceGaps) ? ar.combinedSilenceGaps : [],
        energySpikes: Array.isArray(ar.combinedEnergySpikes) ? ar.combinedEnergySpikes : [],
        audioStats: ar.audioStats || null
      }
    };
  }

  /* --------------------------------------------------------------------------
     Agent 5 — Continuity & Sound Surgeon
     Deterministic beat/pause cut-snapping (±0.08s), J/L audio overlap metadata
     (0.15s–0.35s for FFmpeg acrossfade/adelay), and -14 LUFS sidechain ducking
     -------------------------------------------------------------------------- */
  function snapTimeToTargets(timeSec, targets, maxDeltaSec) {
    const tol = clamp(Number(maxDeltaSec) || CUT_SNAP_TOLERANCE_SEC, 0.005, CUT_SNAP_TOLERANCE_SEC);
    let bestTime = timeSec;
    let bestDist = tol + 1e-6;
    let bestKind = null;

    for (const item of targets) {
      if (!item || !Number.isFinite(item.time)) continue;
      const dist = Math.abs(item.time - timeSec);
      if (dist <= tol + 1e-9) {
        if (dist < bestDist - 1e-6 || (Math.abs(dist - bestDist) <= 1e-6 && item.priority > (bestKind === "silence" ? 1 : 0))) {
          bestDist = dist;
          bestTime = item.time;
          bestKind = item.kind || "beat";
        }
      }
    }

    const snapped = Math.abs(bestTime - timeSec) > 0.001 && bestDist <= tol + 1e-9;
    return {
      time: round3(bestTime),
      snapped,
      delta: snapped ? round3(bestTime - timeSec) : 0,
      kind: snapped ? bestKind : null
    };
  }

  function collectClipSnapTargets(clip, clipDur, signals, audioOffsetSec, musicBpm, beatSync) {
    const inTargets = [];
    const outTargets = [];
    const offset = Math.max(0, Number(audioOffsetSec) || 0);

    const addGap = (g, fromGlobal) => {
      if (!g) return;
      const rawS = Number(g.startSec);
      const rawE = Number(g.endSec);
      if (!Number.isFinite(rawS) || !Number.isFinite(rawE)) return;
      const s = fromGlobal ? rawS - offset : rawS;
      const e = fromGlobal ? rawE - offset : rawE;
      if (e >= 0 && e <= clipDur) {
        inTargets.push({ time: round3(e), kind: "silence", priority: 2 });
      }
      if (s >= 0 && s <= clipDur) {
        outTargets.push({ time: round3(s), kind: "silence", priority: 2 });
      }
    };

    const addSpike = (sp, fromGlobal) => {
      if (!sp) return;
      const rawT = Number(sp.timeSec);
      if (!Number.isFinite(rawT)) return;
      const t = fromGlobal ? rawT - offset : rawT;
      if (t >= 0 && t <= clipDur) {
        inTargets.push({ time: round3(t), kind: "peak", priority: 1 });
        outTargets.push({ time: round3(t), kind: "peak", priority: 1 });
      }
    };

    if (clip) {
      for (const g of Array.isArray(clip.silenceGaps) ? clip.silenceGaps : []) addGap(g, false);
      for (const sp of Array.isArray(clip.energySpikes) ? clip.energySpikes : []) addSpike(sp, false);
    }

    if (signals && typeof signals === "object") {
      for (const g of Array.isArray(signals.silenceGaps) ? signals.silenceGaps : []) {
        if (!g || (clip && g.clipId && g.clipId !== clip.clipId)) continue;
        addGap(g, offset > 0);
      }
      for (const sp of Array.isArray(signals.energySpikes) ? signals.energySpikes : []) {
        if (!sp || (clip && sp.clipId && sp.clipId !== clip.clipId)) continue;
        addSpike(sp, offset > 0);
      }
    }

    const bpm = Number(musicBpm);
    if (beatSync !== false && Number.isFinite(bpm) && bpm >= 55 && bpm <= 190) {
      const beatPeriod = 60 / bpm;
      for (let t = beatPeriod; t < clipDur - 0.05; t += beatPeriod) {
        const rounded = round3(t);
        inTargets.push({ time: rounded, kind: "beat", priority: 0 });
        outTargets.push({ time: rounded, kind: "beat", priority: 0 });
      }
    }

    return { inTargets, outTargets };
  }

  function snapCutsToBeatsAndPauses(cuts, clipsMap, signals, options) {
    if (!Array.isArray(cuts)) return { cuts: [], snappedCount: 0, snapDetails: [] };
    const map = clipsMap instanceof Map ? clipsMap : new Map();
    const opts = options && typeof options === "object" ? options : {};
    const tol = clamp(Number(opts.snapToleranceSec) || CUT_SNAP_TOLERANCE_SEC, 0.005, CUT_SNAP_TOLERANCE_SEC);
    const beatSync = opts.beatSync !== false;
    const musicBpm = Number(opts.musicBpm || signals?.musicBpm) || 0;
    const offsets =
      signals && signals.audioOffsets instanceof Map
        ? signals.audioOffsets
        : signals && signals.audioOffsets && typeof signals.audioOffsets === "object"
        ? new Map(Object.entries(signals.audioOffsets))
        : new Map();

    let cursor = 0;
    let snappedCount = 0;
    const snapDetails = [];

    const snappedCuts = cuts.map((cut, idx) => {
      const clip = map.get(cut.clipId);
      const clipDur = clip ? Math.max(MIN_CUT_SEC, Number(clip.durationSec) || cut.endSec) : Math.max(MIN_CUT_SEC, Number(cut.endSec) || 5);
      const speed = clamp(Number(cut.speed) || 1.0, 0.65, 1.75);

      if (cut.userLocked) {
        const dur = round3((cut.endSec - cut.startSec) / speed);
        const editedStart = round3(cursor);
        const editedEnd = round3(cursor + dur);
        cursor = editedEnd;
        return { ...cut, duration: dur, editedStart, editedEnd };
      }

      const audioOffsetSec = offsets.get(cut.clipId) || 0;
      const { inTargets, outTargets } = collectClipSnapTargets(clip, clipDur, signals, audioOffsetSec, musicBpm, beatSync);

      let nextIn = clamp(Number(cut.startSec) || 0, 0, Math.max(0, clipDur - MIN_CUT_SEC));
      let nextOut = clamp(Number(cut.endSec) || clipDur, nextIn + MIN_CUT_SEC, clipDur);

      const inCandidate = snapTimeToTargets(
        nextIn,
        nextIn <= 0.01 ? inTargets.filter((t) => t.kind === "silence" && t.time > 0.01 && t.time <= tol) : inTargets,
        tol
      );
      if (inCandidate.snapped && nextOut - inCandidate.time >= MIN_CUT_SEC) {
        nextIn = inCandidate.time;
        snappedCount++;
        snapDetails.push({ cutIndex: idx, edge: "in", deltaSec: inCandidate.delta, kind: inCandidate.kind });
      }

      const outCandidate = snapTimeToTargets(
        nextOut,
        nextOut >= clipDur - 0.01
          ? outTargets.filter((t) => t.kind === "silence" && t.time < clipDur - 0.01 && clipDur - t.time <= tol)
          : outTargets,
        tol
      );
      if (outCandidate.snapped && outCandidate.time - nextIn >= MIN_CUT_SEC) {
        nextOut = outCandidate.time;
        snappedCount++;
        snapDetails.push({ cutIndex: idx, edge: "out", deltaSec: outCandidate.delta, kind: outCandidate.kind });
      }

      const dur = round3((nextOut - nextIn) / speed);
      const editedStart = round3(cursor);
      const editedEnd = round3(cursor + dur);
      cursor = editedEnd;

      return {
        ...cut,
        startSec: round3(nextIn),
        endSec: round3(nextOut),
        inSec: round3(nextIn),
        outSec: round3(nextOut),
        start: round3(nextIn),
        end: round3(nextOut),
        duration: dur,
        editedStart,
        editedEnd
      };
    });

    return { cuts: snappedCuts, snappedCount, snapDetails };
  }

  function computeAudioOverlapMetadata(cuts, clipsMap) {
    if (!Array.isArray(cuts)) return { cuts: [], overlaps: [] };
    const map = clipsMap instanceof Map ? clipsMap : new Map();
    const overlaps = [];

    const enriched = cuts.map((cut, idx) => {
      if (cut.userLocked && cut.audioOverlap) {
        const lockedOv = sanitizeAudioOverlap(cut.audioOverlap);
        if (lockedOv && lockedOv.mode !== "none") overlaps.push({ cutIndex: idx, ...lockedOv });
        return { ...cut, audioOverlap: lockedOv };
      }

      if (idx === 0) {
        const noneOv = { mode: "none", crossfadeSec: 0, preLapSec: 0, postLapSec: 0, adelayMs: 0, ffmpegFilter: "none" };
        return { ...cut, audioOverlap: noneOv };
      }

      const prevCut = cuts[idx - 1];
      const prevDur = Math.max(0.1, Number(prevCut?.duration) || 1);
      const currDur = Math.max(0.1, Number(cut.duration) || 1);
      if (prevDur < 0.7 || currDur < 0.7) {
        const noneOv = { mode: "none", crossfadeSec: 0, preLapSec: 0, postLapSec: 0, adelayMs: 0, ffmpegFilter: "none" };
        return { ...cut, audioOverlap: noneOv };
      }

      const maxSafe = clamp(Math.min(prevDur, currDur) * 0.25, AUDIO_OVERLAP_MIN_SEC, AUDIO_OVERLAP_MAX_SEC);
      const trans = String(cut.transition || "cut").toLowerCase();
      const prevClip = map.get(prevCut?.clipId);
      const prevClipDur = prevClip ? Number(prevClip.durationSec) || prevCut.endSec : prevCut.endSec;

      let ov;
      if (trans === "dissolve" || trans === "whip_pan") {
        const cf = round3(clamp(0.24, AUDIO_OVERLAP_MIN_SEC, maxSafe));
        ov = {
          mode: "crossfade",
          crossfadeSec: cf,
          preLapSec: 0,
          postLapSec: 0,
          adelayMs: 0,
          ffmpegFilter: "acrossfade"
        };
      } else if (cut.clipId !== prevCut.clipId || cut.startSec >= 0.25) {
        const pre = round3(clamp(Math.min(0.24, cut.startSec >= 0.15 ? cut.startSec : 0.2), AUDIO_OVERLAP_MIN_SEC, maxSafe));
        const cf = round3(clamp(pre * 0.85, AUDIO_OVERLAP_MIN_SEC, maxSafe));
        const adelayMs = Math.max(0, Math.round((Math.max(0, Number(cut.editedStart) || 0) - pre) * 1000));
        ov = {
          mode: "j_cut",
          crossfadeSec: cf,
          preLapSec: pre,
          postLapSec: 0,
          adelayMs,
          ffmpegFilter: "adelay+acrossfade"
        };
      } else if (prevCut.endSec < prevClipDur - 0.2 && idx % 2 === 1) {
        const post = round3(clamp(0.2, AUDIO_OVERLAP_MIN_SEC, maxSafe));
        ov = {
          mode: "l_cut",
          crossfadeSec: post,
          preLapSec: 0,
          postLapSec: post,
          adelayMs: Math.max(0, Math.round((Number(cut.editedStart) || 0) * 1000)),
          ffmpegFilter: "acrossfade"
        };
      } else {
        const cf = round3(clamp(0.18, AUDIO_OVERLAP_MIN_SEC, maxSafe));
        ov = {
          mode: "crossfade",
          crossfadeSec: cf,
          preLapSec: 0,
          postLapSec: 0,
          adelayMs: 0,
          ffmpegFilter: "acrossfade"
        };
      }

      overlaps.push({ cutIndex: idx, ...ov });
      return { ...cut, audioOverlap: ov };
    });

    return { cuts: enriched, overlaps };
  }

  function buildSpeechDuckWindows(cuts, captions, clipsMap, duckDb) {
    const map = clipsMap instanceof Map ? clipsMap : new Map();
    const rawWindows = [];

    for (const cut of Array.isArray(cuts) ? cuts : []) {
      const clip = map.get(cut.clipId);
      const segs = clip && Array.isArray(clip.speechSegments) ? clip.speechSegments : [];
      const speed = clamp(Number(cut.speed) || 1.0, 0.65, 1.75);
      for (const seg of segs) {
        const s = Math.max(cut.startSec, Number(seg.startSec) || 0);
        const e = Math.min(cut.endSec, Number(seg.endSec) || 0);
        if (e - s >= 0.15) {
          rawWindows.push({
            startSec: round3(cut.editedStart + (s - cut.startSec) / speed),
            endSec: round3(cut.editedStart + (e - cut.startSec) / speed),
            duckDb
          });
        }
      }
    }

    if (rawWindows.length === 0 && Array.isArray(captions)) {
      for (const cap of captions) {
        if (!cap || !Number.isFinite(Number(cap.startSec)) || !Number.isFinite(Number(cap.endSec))) continue;
        if (cap.endSec - cap.startSec >= 0.15) {
          rawWindows.push({
            startSec: round3(cap.startSec),
            endSec: round3(cap.endSec),
            duckDb
          });
        }
      }
    }

    rawWindows.sort((a, b) => a.startSec - b.startSec);
    const merged = [];
    for (const w of rawWindows) {
      const prev = merged[merged.length - 1];
      if (prev && w.startSec - prev.endSec <= 0.14) {
        prev.endSec = round3(Math.max(prev.endSec, w.endSec));
      } else {
        merged.push({ ...w });
      }
    }
    return merged.slice(0, 60);
  }

  function buildAudioMasteringPlan(edl, clipsMap, existingPlan) {
    const src = edl && typeof edl === "object" ? edl : {};
    const prev = existingPlan && typeof existingPlan === "object" ? existingPlan : {};
    const duckingDb = clamp(Number(src.musicDuckingDb ?? prev?.sidechainDucking?.duckingDb) || -14, -24, -4);
    const musicGainLinear = round3(clamp(Math.pow(10, duckingDb / 20) * 1.4, 0.08, 0.45));
    const speechDuckWindows = buildSpeechDuckWindows(src.cuts, src.captions, clipsMap, duckingDb);
    const overlaps = (Array.isArray(src.cuts) ? src.cuts : [])
      .map((c, idx) => (c && c.audioOverlap && c.audioOverlap.mode !== "none" ? { cutIndex: idx, ...c.audioOverlap } : null))
      .filter(Boolean);

    return {
      targetIntegratedLufs: TARGET_INTEGRATED_LUFS,
      truePeakDbtp: TRUE_PEAK_DBTP,
      loudnessRangeLu: LRA_LU,
      loudnormFilter: `loudnorm=I=${TARGET_INTEGRATED_LUFS}:TP=${TRUE_PEAK_DBTP}:LRA=${LRA_LU}`,
      vocalChain: {
        highpassHz: 75,
        compressorThresholdDb: -20,
        compressorRatio: 3,
        attackMs: 8,
        releaseMs: 140,
        makeupDb: 2,
        ffmpegFilter: "aresample=48000,highpass=f=75,acompressor=threshold=-20dB:ratio=3:attack=8:release=140:makeup=2"
      },
      sidechainDucking: {
        enabled: Boolean(src.musicTrack || src.beatSync !== false),
        duckingDb,
        threshold: 0.025,
        ratio: 6,
        attackMs: 15,
        releaseMs: 260,
        musicGainLinear,
        ffmpegFilter: "sidechaincompress=threshold=0.025:ratio=6:attack=15:release=260",
        speechDuckWindows
      },
      overlaps
    };
  }

  function applyContinuityAndSoundSurgeon(rawEdl, clipsMap, options) {
    const map = clipsMap instanceof Map ? clipsMap : new Map();
    const opts = options && typeof options === "object" ? options : {};
    const base = normalizeEdl(rawEdl, map, { ensureFullCoverage: Boolean(opts.ensureFullCoverage) });

    const signals = {
      silenceGaps: Array.isArray(opts.listenAnalysis?.silenceGaps) ? opts.listenAnalysis.silenceGaps : [],
      energySpikes: Array.isArray(opts.listenAnalysis?.energySpikes) ? opts.listenAnalysis.energySpikes : [],
      audioOffsets: opts.audioOffsets || null,
      musicBpm: Number(opts.musicBpm || base.musicTrack?.bpm) || 0
    };

    const snapResult = snapCutsToBeatsAndPauses(base.cuts, map, signals, {
      snapToleranceSec: opts.snapToleranceSec || CUT_SNAP_TOLERANCE_SEC,
      beatSync: base.beatSync !== false,
      musicBpm: signals.musicBpm
    });

    const overlapResult = computeAudioOverlapMetadata(snapResult.cuts, map);
    const updated = normalizeEdl(
      {
        ...base,
        cuts: overlapResult.cuts
      },
      map,
      { ensureFullCoverage: Boolean(opts.ensureFullCoverage) }
    );

    const overlapCount = overlapResult.overlaps.length;
    const summary = `Agent 5 Sound Surgeon: ${snapResult.snappedCount} cut edge${snapResult.snappedCount === 1 ? "" : "s"} snapped (±0.08s), ${overlapCount} J/L audio overlap${overlapCount === 1 ? "" : "s"}, ${TARGET_INTEGRATED_LUFS} LUFS sidechain ducking`;

    return {
      agent: "agent-5-continuity-sound-surgeon",
      edl: updated,
      snappedCount: snapResult.snappedCount,
      snapDetails: snapResult.snapDetails,
      overlapCount,
      overlaps: overlapResult.overlaps,
      audioMastering: updated.audioMastering,
      summary
    };
  }

  /* --------------------------------------------------------------------------
     Interactive Cut Trim & Frame-Accurate Split Helpers (RQ-06)
     -------------------------------------------------------------------------- */
  function snapToGrid(sec, stepSec) {
    const step = Math.max(0.01, Number(stepSec) || TRIM_SNAP_STEP_SEC);
    return round3(Math.round((Number(sec) || 0) / step) * step);
  }

  function resolveClipAudioOffset(clipId, audioOffsets) {
    if (!clipId || !audioOffsets) return 0;
    if (audioOffsets instanceof Map) {
      return Math.max(0, Number(audioOffsets.get(clipId)) || 0);
    }
    if (typeof audioOffsets === "object" && Object.prototype.hasOwnProperty.call(audioOffsets, clipId)) {
      return Math.max(0, Number(audioOffsets[clipId]) || 0);
    }
    return 0;
  }

  function collectClipSilenceGaps(clipId, clipsMap, silenceGaps, audioOffsets) {
    const map = clipsMap instanceof Map ? clipsMap : new Map();
    const clip = map.get(clipId) || null;
    const clipDur = clip ? Math.max(0.1, Number(clip.durationSec) || 5) : Infinity;
    const offset = resolveClipAudioOffset(clipId, audioOffsets);
    const gaps = [];

    const pushGap = (sRaw, eRaw, fromGlobal) => {
      const s0 = Number(sRaw);
      const e0 = Number(eRaw);
      if (!Number.isFinite(s0) || !Number.isFinite(e0)) return;
      const s = round3(clamp(fromGlobal ? s0 - offset : s0, 0, clipDur));
      const e = round3(clamp(fromGlobal ? e0 - offset : e0, 0, clipDur));
      if (e - s < 0.05) return;
      const duplicate = gaps.some((ex) => Math.abs(ex.startSec - s) <= 0.03 && Math.abs(ex.endSec - e) <= 0.03);
      if (!duplicate) {
        gaps.push({ startSec: s, endSec: e, durationSec: round3(e - s) });
      }
    };

    if (clip && Array.isArray(clip.silenceGaps)) {
      for (const g of clip.silenceGaps) {
        if (g) pushGap(g.startSec, g.endSec, false);
      }
    }

    if (Array.isArray(silenceGaps)) {
      for (const g of silenceGaps) {
        if (!g) continue;
        if (g.clipId && g.clipId !== clipId) continue;
        if (!g.clipId && Number.isFinite(clipDur)) {
          const s0 = Number(g.startSec);
          const e0 = Number(g.endSec);
          if (!Number.isFinite(s0) || !Number.isFinite(e0)) continue;
          if (e0 <= offset || s0 >= offset + clipDur) continue;
        }
        pushGap(g.startSec, g.endSec, true);
      }
    }

    gaps.sort((a, b) => a.startSec - b.startSec);
    return gaps;
  }

  function collectClipSilenceBoundaries(clipId, clipsMap, silenceGaps, audioOffsets) {
    const gaps = collectClipSilenceGaps(clipId, clipsMap, silenceGaps, audioOffsets);
    const boundaries = [];
    for (const g of gaps) {
      boundaries.push({ time: g.startSec, edge: "start", gapStartSec: g.startSec, gapEndSec: g.endSec });
      boundaries.push({ time: g.endSec, edge: "end", gapStartSec: g.startSec, gapEndSec: g.endSec });
    }
    boundaries.sort((a, b) => a.time - b.time);
    const deduped = [];
    for (const b of boundaries) {
      const prev = deduped[deduped.length - 1];
      if (!prev || Math.abs(prev.time - b.time) > 0.02) {
        deduped.push(b);
      }
    }
    return deduped;
  }

  function snapSourceTimeWithSilence(targetSec, minBound, maxBound, silenceBoundaries, options) {
    const opts = options && typeof options === "object" ? options : {};
    const lo = Math.min(minBound, maxBound);
    const hi = Math.max(minBound, maxBound);
    const clamped = clamp(Number(targetSec) || 0, lo, hi);
    const snapStep = Math.max(0.01, Number(opts.snapStepSec) || TRIM_SNAP_STEP_SEC);
    const magnetic = opts.magneticSilenceSnap !== false;
    const silenceTol = clamp(
      Number(opts.silenceToleranceSec) || SILENCE_MAGNETIC_TOLERANCE_SEC,
      0.02,
      0.4
    );

    if (magnetic && Array.isArray(silenceBoundaries) && silenceBoundaries.length > 0) {
      let bestBoundary = null;
      let bestDist = silenceTol + 1e-6;
      for (const b of silenceBoundaries) {
        if (!b || !Number.isFinite(Number(b.time))) continue;
        const bt = Number(b.time);
        if (bt < lo - 0.001 || bt > hi + 0.001) continue;
        const dist = Math.abs(bt - clamped);
        if (dist <= silenceTol + 1e-9 && dist < bestDist) {
          bestDist = dist;
          bestBoundary = b;
        }
      }
      if (bestBoundary) {
        return {
          time: round3(clamp(bestBoundary.time, lo, hi)),
          snappedToSilence: true,
          silenceBoundary: bestBoundary
        };
      }
    }

    const snapped = round3(clamp(snapToGrid(clamped, snapStep), lo, hi));
    return {
      time: snapped,
      snappedToSilence: false,
      silenceBoundary: null
    };
  }

  function trimCutEdge(rawEdl, cutIndex, edge, rawTargetSourceSec, clipsMap, options) {
    const src = rawEdl && typeof rawEdl === "object" ? rawEdl : null;
    const cuts = src && Array.isArray(src.cuts) ? src.cuts : [];
    const idx = Number(cutIndex);
    if (!src || !Number.isInteger(idx) || idx < 0 || idx >= cuts.length) {
      return { ok: false, reason: "Invalid cut selection." };
    }
    if (edge !== "left" && edge !== "right") {
      return { ok: false, reason: "Invalid trim edge." };
    }

    const map = clipsMap instanceof Map ? clipsMap : new Map();
    const opts = options && typeof options === "object" ? options : {};
    const cut = cuts[idx];
    const clip = map.get(cut.clipId);
    const clipDur = clip ? Math.max(0.1, Number(clip.durationSec) || cut.endSec) : Math.max(0.1, Number(cut.endSec) || 5);
    const minCut = Math.min(MIN_CUT_SEC, clipDur);

    const curIn = round3(clamp(Number(cut.startSec) || 0, 0, Math.max(0, clipDur - minCut)));
    const curOut = round3(clamp(Number(cut.endSec) || clipDur, curIn + minCut, clipDur));

    const minBound = edge === "left" ? 0 : round3(Math.min(clipDur, curIn + minCut));
    const maxBound = edge === "left" ? round3(Math.max(0, curOut - minCut)) : round3(clipDur);

    const boundaries = collectClipSilenceBoundaries(cut.clipId, map, opts.silenceGaps, opts.audioOffsets);
    const snapped = snapSourceTimeWithSilence(rawTargetSourceSec, minBound, maxBound, boundaries, opts);

    const nextIn = edge === "left" ? snapped.time : curIn;
    const nextOut = edge === "right" ? snapped.time : curOut;
    const changed = Math.abs(nextIn - curIn) > 0.001 || Math.abs(nextOut - curOut) > 0.001;

    const nextCuts = cuts.map((c, ci) => {
      if (ci !== idx) return { ...c };
      return {
        ...c,
        startSec: nextIn,
        endSec: nextOut,
        inSec: nextIn,
        outSec: nextOut,
        start: nextIn,
        end: nextOut,
        userLocked: true
      };
    });

    const normalized = normalizeEdl({ ...serializeEdlForApi(src), cuts: nextCuts }, map, {
      ensureFullCoverage: false
    });

    return {
      ok: true,
      edl: normalized,
      cutIndex: idx,
      edge,
      sourceTime: snapped.time,
      snappedToSilence: snapped.snappedToSilence,
      silenceBoundary: snapped.silenceBoundary,
      changed
    };
  }

  function resolveCutSplitContext(rawEdl, playheadSec, clipsMap) {
    const src = rawEdl && typeof rawEdl === "object" ? rawEdl : null;
    const cuts = src && Array.isArray(src.cuts) ? src.cuts : [];
    if (!src || cuts.length === 0) {
      return { ok: false, reason: "Add clips to your timeline before splitting." };
    }

    const map = clipsMap instanceof Map ? clipsMap : new Map();
    const t = clamp(Number(playheadSec) || 0, 0, Math.max(0, Number(src.totalDuration) || 0));

    let chosenIdx = -1;
    for (let i = 0; i < cuts.length; i++) {
      const c = cuts[i];
      const isLast = i === cuts.length - 1;
      if (t >= c.editedStart - 0.0005 && (t < c.editedEnd || isLast)) {
        chosenIdx = i;
        break;
      }
    }
    if (chosenIdx < 0) chosenIdx = 0;

    const cut = cuts[chosenIdx];
    const clip = map.get(cut.clipId);
    const clipDur = clip ? Math.max(0.1, Number(clip.durationSec) || cut.endSec) : Math.max(0.1, Number(cut.endSec) || 5);
    const minCut = Math.min(MIN_CUT_SEC, clipDur);
    const sourceSpan = Math.max(0, cut.endSec - cut.startSec);

    if (sourceSpan < minCut * 2 - 0.001) {
      return {
        ok: false,
        cutIndex: chosenIdx,
        reason: `Cut ${chosenIdx + 1} is too short to split (minimum ${(minCut * 2).toFixed(2)}s required).`
      };
    }

    const cutDur = Math.max(0.001, Number(cut.duration) || sourceSpan);
    const localTime = clamp(t - cut.editedStart, 0, cutDur);
    const localProgress = clamp(localTime / cutDur, 0, 1);
    const rawSplitSource = cut.startSec + localProgress * sourceSpan;

    const minSplit = round3(cut.startSec + minCut);
    const maxSplit = round3(cut.endSec - minCut);

    if (rawSplitSource < minSplit - 0.06 || rawSplitSource > maxSplit + 0.06) {
      return {
        ok: false,
        cutIndex: chosenIdx,
        reason: `Move playhead inside Cut ${chosenIdx + 1} (at least ${minCut.toFixed(2)}s from cut edges) to split.`
      };
    }

    return {
      ok: true,
      cutIndex: chosenIdx,
      cut,
      rawSplitSource,
      minSplit,
      maxSplit,
      minCut
    };
  }

  function canSplitCutAtPlayhead(rawEdl, playheadSec, clipsMap) {
    return resolveCutSplitContext(rawEdl, playheadSec, clipsMap);
  }

  function splitCutAtPlayhead(rawEdl, playheadSec, clipsMap, options) {
    const ctx = resolveCutSplitContext(rawEdl, playheadSec, clipsMap);
    if (!ctx.ok) return ctx;

    const map = clipsMap instanceof Map ? clipsMap : new Map();
    const opts = options && typeof options === "object" ? options : {};
    const { cutIndex, cut, rawSplitSource, minSplit, maxSplit } = ctx;

    const boundaries = collectClipSilenceBoundaries(cut.clipId, map, opts.silenceGaps, opts.audioOffsets);
    const snapped = snapSourceTimeWithSilence(rawSplitSource, minSplit, maxSplit, boundaries, opts);
    const splitSourceSec = snapped.time;

    const firstCut = {
      ...cut,
      startSec: round3(cut.startSec),
      endSec: splitSourceSec,
      inSec: round3(cut.startSec),
      outSec: splitSourceSec,
      start: round3(cut.startSec),
      end: splitSourceSec,
      userLocked: true
    };
    const secondCut = {
      ...cut,
      startSec: splitSourceSec,
      endSec: round3(cut.endSec),
      inSec: splitSourceSec,
      outSec: round3(cut.endSec),
      start: splitSourceSec,
      end: round3(cut.endSec),
      zoomPunch: false,
      transition: "cut",
      userLocked: true
    };
    delete secondCut.audioOverlap;

    const serialized = serializeEdlForApi(rawEdl);
    const nextCuts = [];
    for (let i = 0; i < serialized.cuts.length; i++) {
      if (i === cutIndex) {
        nextCuts.push(firstCut, secondCut);
      } else {
        nextCuts.push(serialized.cuts[i]);
      }
    }

    const normalized = normalizeEdl({ ...serialized, cuts: nextCuts }, map, {
      ensureFullCoverage: false
    });

    return {
      ok: true,
      edl: normalized,
      cutIndex,
      newCutIndex: cutIndex + 1,
      splitSourceSec,
      splitEditedSec: normalized.cuts[cutIndex] ? normalized.cuts[cutIndex].editedEnd : round3(playheadSec),
      snappedToSilence: snapped.snappedToSilence,
      silenceBoundary: snapped.silenceBoundary
    };
  }

  /* --------------------------------------------------------------------------
     Interactive B-Roll & Logo Overlay Timeline Lane Helpers (RQ-08)
     -------------------------------------------------------------------------- */
  function hasAudioOffsetEntries(audioOffsets) {
    if (!audioOffsets) return false;
    if (audioOffsets instanceof Map) return audioOffsets.size > 0;
    return typeof audioOffsets === "object" && Object.keys(audioOffsets).length > 0;
  }

  function collectBrollEntityWindows(rawEdl, listenAnalysis, options) {
    const src = rawEdl && typeof rawEdl === "object" ? rawEdl : null;
    const total = Math.max(0, Number(src && src.totalDuration) || 0);
    const triggers = listenAnalysis && Array.isArray(listenAnalysis.entityTriggers)
      ? listenAnalysis.entityTriggers
      : [];
    if (!src || total <= 0 || triggers.length === 0) return [];

    const opts = options && typeof options === "object" ? options : {};
    const cuts = Array.isArray(src.cuts) ? src.cuts : [];
    const offsets = opts.audioOffsets || null;
    const useOffsets = hasAudioOffsetEntries(offsets) && cuts.length > 0;
    const windows = [];

    const pushWindow = (s, e, trig) => {
      const ws = round3(clamp(s, 0, total));
      const we = round3(clamp(e, 0, total));
      if (we - ws < 0.15) return;
      const dup = windows.some((w) => Math.abs(w.startSec - ws) <= 0.03 && Math.abs(w.endSec - we) <= 0.03);
      if (!dup) {
        windows.push({
          startSec: ws,
          endSec: we,
          text: String(trig.text || "Entity").trim().slice(0, 60),
          category: String(trig.category || "entity"),
          suggestedOverlay: String(trig.suggestedOverlay || "callout_2d")
        });
      }
    };

    for (const trig of triggers) {
      if (!trig || !Number.isFinite(Number(trig.startSec))) continue;
      const gStart = Math.max(0, Number(trig.startSec));
      const gEnd = Number.isFinite(Number(trig.endSec)) && Number(trig.endSec) > gStart + 0.1
        ? Number(trig.endSec)
        : gStart + 1.8;

      if (useOffsets) {
        for (const cut of cuts) {
          if (!cut) continue;
          const offset = resolveClipAudioOffset(cut.clipId, offsets);
          const cutAudioStart = offset + (Number(cut.startSec) || 0);
          const cutAudioEnd = offset + (Number(cut.endSec) || 0);
          if (gEnd <= cutAudioStart + 0.02 || gStart >= cutAudioEnd - 0.02) continue;

          const speed = clamp(Number(cut.speed) || 1.0, 0.65, 1.75);
          const localStart = Math.max(Number(cut.startSec) || 0, gStart - offset);
          const localEnd = Math.min(Number(cut.endSec) || 0, gEnd - offset);
          const edStart = (Number(cut.editedStart) || 0) + (localStart - (Number(cut.startSec) || 0)) / speed;
          const edEnd = (Number(cut.editedStart) || 0) + (localEnd - (Number(cut.startSec) || 0)) / speed;
          pushWindow(edStart, edEnd, trig);
        }
      } else {
        pushWindow(gStart, gEnd, trig);
      }
    }

    windows.sort((a, b) => a.startSec - b.startSec);
    return windows;
  }

  function collectBrollSnapTargets(rawEdl, listenAnalysis, options) {
    const src = rawEdl && typeof rawEdl === "object" ? rawEdl : null;
    const total = Math.max(0, Number(src && src.totalDuration) || 0);
    const cuts = src && Array.isArray(src.cuts) ? src.cuts : [];
    const cutSeams = [];
    const targets = [];

    if (total > 0) {
      const addSeam = (time, label, cutIndex) => {
        const t = round3(clamp(time, 0, total));
        if (!cutSeams.some((s) => Math.abs(s.time - t) <= 0.02)) {
          cutSeams.push({ time: t, kind: "cut_seam", label, cutIndex });
        }
        targets.push({ time: t, kind: "cut_seam", label, priority: 2 });
      };

      addSeam(0, "Timeline start", 0);
      for (let i = 0; i < cuts.length; i++) {
        const cut = cuts[i];
        if (!cut) continue;
        addSeam(Number(cut.editedStart) || 0, `Cut ${i + 1} start`, i);
        addSeam(Number(cut.editedEnd) || 0, `Cut ${i + 1} seam`, i);
      }
      addSeam(total, "Timeline end", Math.max(0, cuts.length - 1));
    }

    const entityWindows = collectBrollEntityWindows(src, listenAnalysis, options);
    for (const win of entityWindows) {
      targets.push({
        time: win.startSec,
        kind: "entity_start",
        label: `Entity: ${win.text}`,
        text: win.text,
        priority: 1
      });
      targets.push({
        time: win.endSec,
        kind: "entity_end",
        label: `Entity end: ${win.text}`,
        text: win.text,
        priority: 1
      });
    }

    targets.sort((a, b) => a.time - b.time || b.priority - a.priority);
    const deduped = [];
    for (const t of targets) {
      const existing = deduped.find((d) => Math.abs(d.time - t.time) <= 0.02);
      if (!existing) {
        deduped.push(t);
      } else if (t.priority > existing.priority) {
        existing.time = t.time;
        existing.kind = t.kind;
        existing.label = t.label;
        existing.priority = t.priority;
      }
    }

    return { targets: deduped, cutSeams, entityWindows };
  }

  function snapBrollTime(targetSec, minBound, maxBound, snapTargets, options) {
    const opts = options && typeof options === "object" ? options : {};
    const lo = Math.min(minBound, maxBound);
    const hi = Math.max(minBound, maxBound);
    const clamped = clamp(Number(targetSec) || 0, lo, hi);
    const snapStep = Math.max(0.01, Number(opts.snapStepSec) || TRIM_SNAP_STEP_SEC);
    const magnetic = opts.magneticSnap !== false;
    const tol = clamp(
      Number(opts.snapToleranceSec) || BROLL_SNAP_TOLERANCE_SEC,
      0.02,
      0.4
    );

    if (magnetic && Array.isArray(snapTargets) && snapTargets.length > 0) {
      let best = null;
      let bestDist = tol + 1e-6;
      for (const t of snapTargets) {
        if (!t || !Number.isFinite(Number(t.time))) continue;
        const tt = Number(t.time);
        if (tt < lo - 0.001 || tt > hi + 0.001) continue;
        const dist = Math.abs(tt - clamped);
        if (dist <= tol + 1e-9 && (dist < bestDist - 0.005 || (Math.abs(dist - bestDist) <= 0.005 && best && (t.priority || 0) > (best.priority || 0)))) {
          bestDist = dist;
          best = t;
        }
      }
      if (best) {
        return {
          time: round3(clamp(best.time, lo, hi)),
          snapped: true,
          snapKind: best.kind || "cut_seam",
          snapLabel: best.label || "Snap",
          dist: bestDist
        };
      }
    }

    const snapped = round3(clamp(snapToGrid(clamped, snapStep), lo, hi));
    return {
      time: snapped,
      snapped: false,
      snapKind: "grid",
      snapLabel: `${snapStep.toFixed(2)}s grid`,
      dist: Math.abs(snapped - clamped)
    };
  }

  function updateBrollAssetTiming(rawEdl, assetIndex, mode, params, clipsMap, options) {
    const src = rawEdl && typeof rawEdl === "object" ? rawEdl : null;
    const brolls = src && Array.isArray(src.brollAssets) ? src.brollAssets : [];
    const idx = Number(assetIndex);
    if (!src || !Number.isInteger(idx) || idx < 0 || idx >= brolls.length) {
      return { ok: false, reason: "Invalid B-roll or logo overlay selection." };
    }
    if (!["trim_left", "trim_right", "move", "set"].includes(mode)) {
      return { ok: false, reason: "Invalid B-roll timing edit mode." };
    }

    const map = clipsMap instanceof Map ? clipsMap : new Map();
    const opts = options && typeof options === "object" ? options : {};
    const total = Math.max(0, Number(src.totalDuration) || 0);
    if (total <= 0.05) {
      return { ok: false, reason: "Timeline has no duration to adjust B-roll timing." };
    }

    const minBroll = Math.min(MIN_BROLL_SEC, Math.max(0.1, total));
    const item = brolls[idx];
    const curStart = round3(clamp(Number(item.startSec) || 0, 0, Math.max(0, total - minBroll)));
    const curEnd = round3(clamp(Number(item.endSec) || Math.min(total, curStart + 2.8), Math.min(total, curStart + minBroll), total));
    const p = params && typeof params === "object" ? params : {};

    const { targets } = collectBrollSnapTargets(src, opts.listenAnalysis || null, {
      audioOffsets: opts.audioOffsets || null
    });

    let nextStart = curStart;
    let nextEnd = curEnd;
    let snapped = false;
    let snapKind = "grid";
    let snapLabel = "0.05s grid";
    let snapTime = null;

    if (mode === "trim_left") {
      const rawStart = Number.isFinite(Number(p.startSec)) ? Number(p.startSec) : Number(p.targetSec);
      const maxStart = round3(Math.max(0, curEnd - minBroll));
      const res = snapBrollTime(rawStart, 0, maxStart, targets, opts);
      nextStart = res.time;
      nextEnd = curEnd;
      snapped = res.snapped;
      snapKind = res.snapKind;
      snapLabel = res.snapLabel;
      snapTime = snapped ? nextStart : null;
    } else if (mode === "trim_right") {
      const rawEnd = Number.isFinite(Number(p.endSec)) ? Number(p.endSec) : Number(p.targetSec);
      const minEnd = round3(Math.min(total, curStart + minBroll));
      const res = snapBrollTime(rawEnd, minEnd, total, targets, opts);
      nextStart = curStart;
      nextEnd = res.time;
      snapped = res.snapped;
      snapKind = res.snapKind;
      snapLabel = res.snapLabel;
      snapTime = snapped ? nextEnd : null;
    } else if (mode === "move") {
      const dur = round3(clamp(curEnd - curStart, minBroll, total));
      const maxStart = round3(Math.max(0, total - dur));
      const rawStart = clamp(Number(p.startSec) || 0, 0, maxStart);
      const rawEnd = clamp(rawStart + dur, dur, total);

      const startRes = snapBrollTime(rawStart, 0, maxStart, targets, opts);
      const endRes = snapBrollTime(rawEnd, dur, total, targets, opts);

      if (startRes.snapped && (!endRes.snapped || startRes.dist <= endRes.dist)) {
        nextStart = startRes.time;
        snapped = true;
        snapKind = startRes.snapKind;
        snapLabel = startRes.snapLabel;
        snapTime = nextStart;
      } else if (endRes.snapped) {
        nextStart = round3(clamp(endRes.time - dur, 0, maxStart));
        snapped = true;
        snapKind = endRes.snapKind;
        snapLabel = endRes.snapLabel;
        snapTime = endRes.time;
      } else {
        nextStart = startRes.time;
      }
      nextEnd = round3(clamp(nextStart + dur, Math.min(total, nextStart + minBroll), total));
    } else {
      nextStart = round3(clamp(Number.isFinite(Number(p.startSec)) ? Number(p.startSec) : curStart, 0, Math.max(0, total - minBroll)));
      nextEnd = round3(clamp(Number.isFinite(Number(p.endSec)) ? Number(p.endSec) : curEnd, Math.min(total, nextStart + minBroll), total));
    }

    const changed = Math.abs(nextStart - curStart) > 0.001 || Math.abs(nextEnd - curEnd) > 0.001;
    const nextBrolls = brolls.map((b, bi) => {
      if (bi !== idx) return { ...b };
      return {
        ...b,
        startSec: nextStart,
        endSec: nextEnd,
        userLocked: true
      };
    });

    const normalized = normalizeEdl({ ...serializeEdlForApi(src), brollAssets: nextBrolls }, map, {
      ensureFullCoverage: false
    });
    const updated = normalized.brollAssets[idx] || { startSec: nextStart, endSec: nextEnd };

    return {
      ok: true,
      edl: normalized,
      assetIndex: idx,
      mode,
      startSec: updated.startSec,
      endSec: updated.endSec,
      snapped,
      snapKind,
      snapLabel,
      snapTime,
      changed
    };
  }

  /* --------------------------------------------------------------------------
     Word-Level Caption Timing, Whisper 2-4 Word Chunking & Safe-Zone Helpers (RQ-09)
     -------------------------------------------------------------------------- */
  function hasDevanagariText(text) {
    return DEVANAGARI_REGEX.test(String(text || ""));
  }

  function detectCaptionScript(text) {
    const s = String(text || "");
    const hasDeva = hasDevanagariText(s);
    const hasLatin = /[A-Za-z]/.test(s);
    if (hasDeva && hasLatin) return "mixed";
    if (hasDeva) return "devanagari";
    return "latin";
  }

  function clampCaptionOptions(rawCapOpts, aspectRatio) {
    const raw = rawCapOpts && typeof rawCapOpts === "object" ? rawCapOpts : {};
    const ratio = String(aspectRatio || "9:16");
    const isPortrait916 = ratio === "9:16";
    const maxYPct = isPortrait916 ? CAPTION_SAFE_Y_MAX_916 : CAPTION_SAFE_Y_MAX_DEFAULT;
    const rawY = Number(raw.yPct);
    const rawScale = Number(raw.scale);
    const yPct = clamp(Number.isFinite(rawY) ? rawY : 76, CAPTION_SAFE_Y_MIN, maxYPct);
    const scale = round3(clamp(Number.isFinite(rawScale) ? rawScale : 1.0, 0.7, 1.4));
    return {
      captionOptions: {
        theme: String(raw.theme || "kinetic_pop"),
        yPct,
        scale
      },
      isPortrait916,
      maxYPct,
      repairedY: Number.isFinite(rawY) && (rawY < CAPTION_SAFE_Y_MIN || rawY > maxYPct),
      repairedScale: Number.isFinite(rawScale) && (rawScale < 0.7 || rawScale > 1.4)
    };
  }

  function isAutoPowerWordToken(word) {
    if (!word) return false;
    if (word.isPowerWord || word.isEntity) return true;
    const txt = String(word.text || "").trim();
    return /[₹$%\d]/.test(txt);
  }

  /**
   * Group word-level timestamps into 2–4 word active-speaker phrases matching
   * Modal `_transcribe_timeline_audio` (max 4 words, <= 1.8s span, >= 0.35s pause split,
   * plus orphan-word rebalancing so trailing 1-word tails merge cleanly into 3+2).
   */
  function chunkWordsToActiveSpeakerPhrases(rawWords, options) {
    if (!Array.isArray(rawWords) || rawWords.length === 0) return [];
    const opts = options && typeof options === "object" ? options : {};
    const maxWords = clamp(Math.round(Number(opts.maxWords) || WHISPER_CHUNK_MAX_WORDS), 2, 4);
    const minWords = clamp(Math.round(Number(opts.minWords) || WHISPER_CHUNK_MIN_WORDS), 1, maxWords);
    const maxDurSec = Math.max(0.6, Number(opts.maxPhraseDurSec) || WHISPER_CHUNK_MAX_DUR_SEC);
    const pauseSplitSec = Math.max(0.12, Number(opts.pauseSplitSec) || WHISPER_PAUSE_SPLIT_SEC);
    const maxTimelineSec = Number.isFinite(Number(opts.maxTimelineSec)) ? Math.max(MIN_CAPTION_SEC, Number(opts.maxTimelineSec)) : Infinity;

    const cleanWords = rawWords
      .filter((w) => w && String(w.text || "").trim())
      .map((w) => {
        const s = round3(Math.max(0, Number.isFinite(Number(w.startSec)) ? Number(w.startSec) : 0));
        const rawEnd = Number.isFinite(Number(w.endSec)) ? Number(w.endSec) : s + 0.28;
        const e = round3(Math.max(s + MIN_WORD_SEC, rawEnd));
        return {
          text: String(w.text).trim(),
          startSec: s,
          endSec: e,
          highlight: Boolean(w.highlight),
          isPowerWord: Boolean(w.isPowerWord),
          isEntity: Boolean(w.isEntity)
        };
      })
      .sort((a, b) => a.startSec - b.startSec);

    if (!cleanWords.length) return [];

    const chunks = [];
    let current = [];
    for (const w of cleanWords) {
      if (current.length > 0) {
        const prev = current[current.length - 1];
        const gap = w.startSec - prev.endSec;
        if (gap >= pauseSplitSec && current.length >= minWords) {
          chunks.push(current);
          current = [];
        } else if (gap >= pauseSplitSec * 1.6) {
          chunks.push(current);
          current = [];
        }
      }
      current.push(w);
      const span = current[current.length - 1].endSec - current[0].startSec;
      if (current.length >= maxWords || span >= maxDurSec) {
        chunks.push(current);
        current = [];
      }
    }
    if (current.length > 0) chunks.push(current);

    // Rebalance 1-word orphan tail (e.g. 4 + 1 -> 3 + 2) when continuous speech allows
    for (let i = 1; i < chunks.length; i++) {
      if (chunks[i].length === 1 && chunks[i - 1].length >= 3 && minWords >= 2) {
        const prevChunk = chunks[i - 1];
        const donor = prevChunk[prevChunk.length - 1];
        const gap = chunks[i][0].startSec - donor.endSec;
        const mergedSpan = chunks[i][0].endSec - donor.startSec;
        if (gap < pauseSplitSec * 1.4 && mergedSpan <= maxDurSec * 1.25) {
          chunks[i].unshift(prevChunk.pop());
        }
      }
    }

    return chunks
      .filter((ch) => ch.length > 0)
      .map((ch) => {
        const capStart = round3(clamp(ch[0].startSec, 0, Math.max(0, maxTimelineSec - MIN_CAPTION_SEC)));
        const rawCapEnd = Math.max(ch[ch.length - 1].endSec, capStart + MIN_CAPTION_SEC);
        const capEnd = round3(clamp(rawCapEnd, capStart + MIN_CAPTION_SEC, maxTimelineSec));
        const anyHighlighted = ch.some((w) => w.highlight);
        const autoHiIdx = ch.findIndex((w) => isAutoPowerWordToken(w));
        const flagged = ch.map((w, idx) => ({
          ...w,
          highlight: anyHighlighted ? w.highlight : autoHiIdx >= 0 ? idx === autoHiIdx : idx === 0
        }));
        return {
          startSec: capStart,
          endSec: capEnd,
          userLocked: Boolean(opts.userLocked),
          words: distributeWordTimings(flagged, capStart, capEnd, 1)
        };
      });
  }

  function buildCaptionsFromListenAnalysis(listenAnalysis, cuts, audioOffsets, options) {
    const srcWords = listenAnalysis && Array.isArray(listenAnalysis.words) ? listenAnalysis.words : [];
    const cutList = Array.isArray(cuts) ? cuts : [];
    if (!srcWords.length || !cutList.length) return [];
    const opts = options && typeof options === "object" ? options : {};
    const offsets = audioOffsets && typeof audioOffsets === "object" ? audioOffsets : {};
    const totalDur = cutList.reduce((acc, c) => Math.max(acc, Number(c.editedEnd) || 0), 0);

    const projected = [];
    for (const cut of cutList) {
      const clipOffset = Number(offsets[cut.clipId]) || 0;
      const speed = clamp(Number(cut.speed) || 1.0, 0.65, 1.75);
      const cutRawStart = clipOffset + Number(cut.startSec || 0);
      const cutRawEnd = clipOffset + Number(cut.endSec || 0);
      for (const w of srcWords) {
        const ws = Number(w.startSec);
        const we = Number(w.endSec);
        if (!Number.isFinite(ws) || !Number.isFinite(we)) continue;
        if (we <= cutRawStart + 0.02 || ws >= cutRawEnd - 0.02) continue;
        const clampedS = clamp(ws, cutRawStart, cutRawEnd);
        const clampedE = Math.max(clampedS + MIN_WORD_SEC, clamp(we, cutRawStart, cutRawEnd));
        const edStart = round3(cut.editedStart + (clampedS - cutRawStart) / speed);
        const edEnd = round3(Math.max(edStart + MIN_WORD_SEC, cut.editedStart + (clampedE - cutRawStart) / speed));
        projected.push({
          text: String(w.text || "").trim(),
          startSec: edStart,
          endSec: edEnd,
          highlight: Boolean(w.highlight || w.isPowerWord || w.isEntity),
          isPowerWord: Boolean(w.isPowerWord),
          isEntity: Boolean(w.isEntity)
        });
      }
    }

    const generated = chunkWordsToActiveSpeakerPhrases(projected, {
      ...opts,
      maxTimelineSec: totalDur > 0 ? totalDur : Infinity
    });
    const locked = Array.isArray(opts.preserveLockedCaptions)
      ? opts.preserveLockedCaptions.filter((c) => c && c.userLocked)
      : [];
    if (!locked.length) return generated;

    const nonOverlapping = generated.filter(
      (g) => !locked.some((l) => g.endSec > l.startSec + 0.05 && g.startSec < l.endSec - 0.05)
    );
    return [...nonOverlapping, ...locked].sort((a, b) => a.startSec - b.startSec);
  }

  function rechunkCaptionToActiveSpeaker(edl, captionIndex, clipsMap, options) {
    if (!edl || !Array.isArray(edl.captions)) return { ok: false, error: "Invalid EDL" };
    const idx = Number(captionIndex);
    if (!Number.isInteger(idx) || idx < 0 || idx >= edl.captions.length) {
      return { ok: false, error: "Caption index out of range" };
    }
    const next = serializeEdlForApi(edl);
    const target = next.captions[idx];
    if (!target || !Array.isArray(target.words) || target.words.length <= WHISPER_CHUNK_MAX_WORDS) {
      return { ok: false, error: "Caption already within 2–4 word Whisper chunk size" };
    }
    const opts = options && typeof options === "object" ? options : {};
    const chunks = chunkWordsToActiveSpeakerPhrases(target.words, {
      userLocked: opts.userLocked !== undefined ? Boolean(opts.userLocked) : true,
      maxTimelineSec: Math.max(MIN_CAPTION_SEC, Number(edl.totalDuration) || target.endSec)
    });
    if (chunks.length <= 1) {
      return { ok: false, error: "Caption could not be split further" };
    }
    next.captions.splice(idx, 1, ...chunks);
    const normalized = normalizeEdl(next, clipsMap, { ensureFullCoverage: false });
    return {
      ok: true,
      edl: normalized,
      insertedCount: chunks.length
    };
  }

  function toggleCaptionWordHighlight(edl, captionIndex, wordIndex, clipsMap) {
    if (!edl || !Array.isArray(edl.captions)) return { ok: false, error: "Invalid EDL" };
    const ci = Number(captionIndex);
    const wi = Number(wordIndex);
    if (!Number.isInteger(ci) || ci < 0 || ci >= edl.captions.length) {
      return { ok: false, error: "Caption index out of range" };
    }
    const next = serializeEdlForApi(edl);
    const cap = next.captions[ci];
    if (!cap || !Array.isArray(cap.words) || !cap.words.length) {
      return { ok: false, error: "Caption has no words" };
    }

    let targetWi = wi;
    if (!Number.isInteger(targetWi) || targetWi < 0 || targetWi >= cap.words.length) {
      // Phrase-level toggle: if any word is highlighted, clear all; otherwise highlight power/longest word
      const hasAny = cap.words.some((w) => Boolean(w.highlight));
      if (hasAny) {
        cap.words.forEach((w) => {
          w.highlight = false;
        });
        targetWi = -1;
      } else {
        let bestIdx = 0;
        let bestScore = -1;
        cap.words.forEach((w, idx) => {
          const score = (isAutoPowerWordToken(w) ? 100 : 0) + String(w.text || "").length;
          if (score > bestScore) {
            bestScore = score;
            bestIdx = idx;
          }
        });
        cap.words[bestIdx].highlight = true;
        targetWi = bestIdx;
      }
    } else {
      cap.words[targetWi].highlight = !cap.words[targetWi].highlight;
    }

    cap.userLocked = true;
    const normalized = normalizeEdl(next, clipsMap, { ensureFullCoverage: false });
    return {
      ok: true,
      edl: normalized,
      captionIndex: ci,
      wordIndex: targetWi,
      highlight: targetWi >= 0 ? Boolean(normalized.captions[ci]?.words?.[targetWi]?.highlight) : false
    };
  }

  function nudgeCaptionTiming(edl, captionIndex, field, deltaSec, clipsMap) {
    if (!edl || !Array.isArray(edl.captions)) return { ok: false, error: "Invalid EDL" };
    const idx = Number(captionIndex);
    if (!Number.isInteger(idx) || idx < 0 || idx >= edl.captions.length) {
      return { ok: false, error: "Caption index out of range" };
    }
    if (field !== "startSec" && field !== "endSec") {
      return { ok: false, error: "Invalid caption timing field" };
    }
    const delta = Number(deltaSec);
    if (!Number.isFinite(delta) || delta === 0) {
      return { ok: false, error: "Invalid delta" };
    }

    const next = serializeEdlForApi(edl);
    const cap = next.captions[idx];
    const totalDur = Math.max(MIN_CAPTION_SEC, Number(edl.totalDuration) || cap.endSec || 1);

    if (field === "startSec") {
      const maxStart = Math.max(0, cap.endSec - MIN_CAPTION_SEC);
      cap.startSec = round3(clamp(cap.startSec + delta, 0, maxStart));
    } else {
      const minEnd = Math.min(totalDur, cap.startSec + MIN_CAPTION_SEC);
      cap.endSec = round3(clamp(cap.endSec + delta, minEnd, totalDur));
    }

    cap.words = distributeWordTimings(cap.words, cap.startSec, cap.endSec, 1);
    cap.userLocked = true;

    const normalized = normalizeEdl(next, clipsMap, { ensureFullCoverage: false });
    const updatedCap = normalized.captions[idx];
    return {
      ok: true,
      edl: normalized,
      captionIndex: idx,
      startSec: updatedCap ? updatedCap.startSec : cap.startSec,
      endSec: updatedCap ? updatedCap.endSec : cap.endSec
    };
  }

  function nudgeCaptionWordTiming(edl, captionIndex, wordIndex, field, deltaSec, clipsMap) {
    if (!edl || !Array.isArray(edl.captions)) return { ok: false, error: "Invalid EDL" };
    const ci = Number(captionIndex);
    const wi = Number(wordIndex);
    if (!Number.isInteger(ci) || ci < 0 || ci >= edl.captions.length) {
      return { ok: false, error: "Caption index out of range" };
    }
    if (field !== "startSec" && field !== "endSec") {
      return { ok: false, error: "Invalid word timing field" };
    }
    const delta = Number(deltaSec);
    if (!Number.isFinite(delta) || delta === 0) {
      return { ok: false, error: "Invalid delta" };
    }

    const next = serializeEdlForApi(edl);
    const cap = next.captions[ci];
    if (!cap || !Array.isArray(cap.words) || !cap.words[wi]) {
      return { ok: false, error: "Word index out of range" };
    }

    const totalDur = Math.max(MIN_CAPTION_SEC, Number(edl.totalDuration) || cap.endSec || 1);
    const word = cap.words[wi];
    const prevWord = wi > 0 ? cap.words[wi - 1] : null;
    const nextWord = wi < cap.words.length - 1 ? cap.words[wi + 1] : null;

    if (field === "startSec") {
      const minStart = prevWord ? prevWord.endSec : 0;
      const maxStart = Math.max(minStart, word.endSec - MIN_WORD_SEC);
      word.startSec = round3(clamp(word.startSec + delta, minStart, maxStart));
      if (wi === 0) {
        cap.startSec = round3(clamp(word.startSec, 0, Math.max(0, cap.endSec - MIN_CAPTION_SEC)));
      }
    } else {
      const maxEnd = nextWord ? nextWord.startSec : totalDur;
      const minEnd = Math.min(maxEnd, word.startSec + MIN_WORD_SEC);
      word.endSec = round3(clamp(word.endSec + delta, minEnd, maxEnd));
      if (wi === cap.words.length - 1) {
        cap.endSec = round3(clamp(word.endSec, Math.min(totalDur, cap.startSec + MIN_CAPTION_SEC), totalDur));
      }
    }

    cap.userLocked = true;
    const normalized = normalizeEdl(next, clipsMap, { ensureFullCoverage: false });
    const updatedWord = normalized.captions[ci]?.words?.[wi];
    return {
      ok: true,
      edl: normalized,
      captionIndex: ci,
      wordIndex: wi,
      startSec: updatedWord ? updatedWord.startSec : word.startSec,
      endSec: updatedWord ? updatedWord.endSec : word.endSec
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
    MIN_BROLL_SEC,
    MIN_CAPTION_SEC,
    MIN_WORD_SEC,
    CAPTION_STEP_SEC,
    WHISPER_CHUNK_MIN_WORDS,
    WHISPER_CHUNK_MAX_WORDS,
    WHISPER_CHUNK_MAX_DUR_SEC,
    WHISPER_PAUSE_SPLIT_SEC,
    CAPTION_SAFE_Y_MIN,
    CAPTION_SAFE_Y_MAX_916,
    CAPTION_SAFE_Y_MAX_DEFAULT,
    TRIM_SNAP_STEP_SEC,
    SILENCE_MAGNETIC_TOLERANCE_SEC,
    BROLL_SNAP_TOLERANCE_SEC,
    CUT_SNAP_TOLERANCE_SEC,
    AUDIO_OVERLAP_MIN_SEC,
    AUDIO_OVERLAP_MAX_SEC,
    TARGET_INTEGRATED_LUFS,
    ZOOM_PUNCH_BASE_SCALE,
    ZOOM_PUNCH_MAX_SCALE,
    ZOOM_PUNCH_RAMP_SEC,
    TRANSITION_DURATION_SEC,
    XFADE_TRANSITION_MAP,
    VALID_OVERLAY_TYPES,
    PRESET_PROMPTS,
    clamp,
    round3,
    snapToGrid,
    formatTimecode,
    formatShortTime,
    normalizeEdl,
    runEveryTurnCrossCheck,
    reviewAndRepairEdit,
    buildDefaultEdl,
    buildDemoEdl,
    mapEditedTimeToSource,
    getZoomScale,
    getActiveCaption,
    getActiveOverlays,
    serializeEdlForApi,
    mergeUserLockedItems,
    collectClipSilenceGaps,
    collectClipSilenceBoundaries,
    snapSourceTimeWithSilence,
    trimCutEdge,
    canSplitCutAtPlayhead,
    splitCutAtPlayhead,
    collectBrollEntityWindows,
    collectBrollSnapTargets,
    snapBrollTime,
    updateBrollAssetTiming,
    hasDevanagariText,
    detectCaptionScript,
    clampCaptionOptions,
    distributeWordTimings,
    chunkWordsToActiveSpeakerPhrases,
    buildCaptionsFromListenAnalysis,
    rechunkCaptionToActiveSpeaker,
    toggleCaptionWordHighlight,
    nudgeCaptionTiming,
    nudgeCaptionWordTiming,
    detectSpeechSegments,
    analyzeMonoPcmSignals,
    extractConcatenatedAudioWav,
    buildListenAnalyzePayload,
    snapTimeToTargets,
    snapCutsToBeatsAndPauses,
    computeAudioOverlapMetadata,
    buildAudioMasteringPlan,
    applyContinuityAndSoundSurgeon,
    HistoryStack
  };
})(window);
