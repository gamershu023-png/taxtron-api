/* ============================================================================
   Taxtron AI Video Studio — EDL Engine & Audio Extraction Pipeline
   ============================================================================ */

(function (global) {
  "use strict";

  const MAX_CLIPS = 20;
  const MAX_RAW_DURATION_SEC = 300;
  const MAX_BASE64_LEN = 4_200_000; // Safely under backend's 4,500,000 char guard
  const MIN_CUT_SEC = 0.4;
  const VALID_OVERLAY_TYPES = [
    "number_counter",
    "headline_wall",
    "glass_card",
    "brand_pr_badge",
    "slate",
    "end_card"
  ];

  const PRESET_PROMPTS = {
    "Brand & PR (Viral + Finance)":
      "Create a viral Brand & PR + Finance/Value product reel. Cut dead air and open immediately with a 1.18x zoom-punch hook. Add a sleek Brand PR headline badge (headline_wall) introducing the product/brand, kinetic 2-4 word power captions with highlighted value/brand words paced smoothly across the full timeline, an animated ₹/value number_counter highlighting price, savings, ROI, or key metric, and a translucent 3-bullet glass_card summarizing top specs or value takeaways. Keep all overlays compact, non-overlapping, and timed cleanly across the entire cut duration so the product footage stays visible underneath."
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

      const duration = round3(endSec - startSec);
      const editedStart = round3(cursor);
      const editedEnd = round3(cursor + duration);

      cuts.push({
        clipId: clip.clipId,
        startSec: round3(startSec),
        endSec: round3(endSec),
        inSec: round3(startSec),
        outSec: round3(endSec),
        start: round3(startSec),
        end: round3(endSec),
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
          duration: dur,
          editedStart,
          editedEnd
        });
        cursor = editedEnd;
      }
    }

    const totalDuration = round3(cursor);

    // ------------------------------------------------------------------------
    // Normalize kinetic captions: prevent out-of-range cutoffs, overlaps, or start bunching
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
      parsedCaps.push({ rawStart: s, rawEnd: e, rawWords });
    }
    parsedCaps.sort((a, b) => a.rawStart - b.rawStart);

    const captions = [];
    if (parsedCaps.length > 0 && totalDuration > 0.2) {
      const maxRawCapEnd = Math.max(...parsedCaps.map((c) => c.rawEnd));
      const minRawCapStart = Math.min(...parsedCaps.map((c) => c.rawStart));

      // Detect if AI bunched captions tightly at the start (e.g. 3+ phrases squeezed into <35% of timeline)
      // or had severe overlap across most phrases.
      let overlapCount = 0;
      for (let i = 1; i < parsedCaps.length; i++) {
        if (parsedCaps[i].rawStart < parsedCaps[i - 1].rawEnd - 0.08) overlapCount++;
      }
      const isBunchedAtStart =
        parsedCaps.length >= 3 &&
        totalDuration >= 5.0 &&
        maxRawCapEnd < totalDuration * 0.38 &&
        minRawCapStart < totalDuration * 0.15;
      const isHeavilyOverlapping = parsedCaps.length >= 2 && overlapCount >= Math.ceil(parsedCaps.length * 0.6);

      if (isBunchedAtStart || isHeavilyOverlapping) {
        // Cleanly pace every phrase across [pad, totalDuration - pad] weighted by word count
        const pad = Math.min(0.15, totalDuration * 0.03);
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
            words: distributeWordTimings(item.rawWords, capStart, Math.max(capStart + 0.15, capEnd), 1)
          });
        }
      } else {
        // Rescale proportionally if captions overflow totalDuration (e.g. raw clip timestamps)
        const scale = maxRawCapEnd > totalDuration * 1.02 ? (totalDuration - 0.05) / maxRawCapEnd : 1;
        let prevEnd = 0;

        for (let i = 0; i < parsedCaps.length; i++) {
          const item = parsedCaps[i];
          const remainingPhrases = parsedCaps.length - i;
          const minNeededTail = (remainingPhrases - 1) * 0.35;
          const maxAllowedStart = Math.max(0, totalDuration - minNeededTail - 0.3);

          let capStart = clamp(item.rawStart * scale, prevEnd, maxAllowedStart);
          const desiredDur = Math.max(0.35, (item.rawEnd - item.rawStart) * scale);
          const maxAllowedEnd = Math.max(capStart + 0.25, totalDuration - minNeededTail);
          let capEnd = clamp(capStart + desiredDur, capStart + 0.25, maxAllowedEnd);

          // Avoid clipping final phrase prematurely when room remains
          if (i === parsedCaps.length - 1 && capEnd > totalDuration) {
            capEnd = totalDuration;
          }
          if (capEnd <= capStart + 0.1) continue;

          prevEnd = capEnd + 0.02;
          captions.push({
            startSec: round3(capStart),
            endSec: round3(capEnd),
            words: distributeWordTimings(item.rawWords, capStart, capEnd, scale)
          });
        }
      }
    }

    // ------------------------------------------------------------------------
    // Normalize motion-graphic overlays: clamp to timeline and prevent stacking overlaps
    // ------------------------------------------------------------------------
    const rawOverlays = Array.isArray(src.overlays) ? src.overlays : [];
    const parsedOverlays = [];
    for (const ov of rawOverlays) {
      if (!ov || typeof ov !== "object") continue;
      const type = VALID_OVERLAY_TYPES.includes(ov.type) ? ov.type : "headline_wall";
      const s = Math.max(0, Number.isFinite(Number(ov.startSec)) ? Number(ov.startSec) : 0);
      const defaultDur = type === "glass_card" ? 3.2 : 2.2;
      const e = Number.isFinite(Number(ov.endSec)) && Number(ov.endSec) > s ? Number(ov.endSec) : s + defaultDur;
      parsedOverlays.push({ ov, type, rawStart: s, rawEnd: e });
    }
    parsedOverlays.sort((a, b) => a.rawStart - b.rawStart);

    const overlays = [];
    if (parsedOverlays.length > 0 && totalDuration > 0.4) {
      const maxRawOvEnd = Math.max(...parsedOverlays.map((o) => o.rawEnd));
      const ovScale = maxRawOvEnd > totalDuration * 1.02 ? (totalDuration - 0.1) / maxRawOvEnd : 1;

      let prevOvEnd = 0;
      const minOvDur = Math.min(1.1, totalDuration / Math.max(1, parsedOverlays.length) * 0.75);

      for (let i = 0; i < parsedOverlays.length; i++) {
        const { ov, type, rawStart, rawEnd } = parsedOverlays[i];
        const remaining = parsedOverlays.length - i;
        const tailReserve = (remaining - 1) * (minOvDur + 0.1);
        const maxStart = Math.max(0, totalDuration - tailReserve - minOvDur);

        let startSec = clamp(rawStart * ovScale, prevOvEnd, maxStart);
        const desiredDur = Math.max(minOvDur, (rawEnd - rawStart) * ovScale);
        const maxEnd = Math.max(startSec + 0.4, totalDuration - tailReserve);
        let endSec = clamp(startSec + desiredDur, startSec + 0.4, Math.min(totalDuration, maxEnd));

        if (endSec - startSec < 0.35) continue;
        prevOvEnd = endSec + 0.08;

        overlays.push({
          type,
          fullscreen: Boolean(ov.fullscreen || type === "slate" || type === "end_card"),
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
    }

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
    PRESET_PROMPTS,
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
