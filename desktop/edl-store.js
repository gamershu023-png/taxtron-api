/**
 * Taxtron Desktop NLE — Single-Source JSON EDL Store (`desktop/edl-store.js`)
 *
 * - Multi-track video (V1-V6) & audio (A1-A6) magnetic timeline state
 * - 100-step Undo / Redo history over deep-cloned JSON EDL snapshots
 * - Manual post-AI edit-delta tracking for Ultra Creator DNA (`styleProfile`) learning
 */

export const VIDEO_TRACKS = ["V1", "V2", "V3", "V4", "V5", "V6"];
export const AUDIO_TRACKS = ["A1", "A2", "A3", "A4", "A5", "A6"];
export const MAX_UNDO_STEPS = 100;

let idCounter = 1;
export function nextId(prefix = "id") {
  idCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${idCounter}`;
}

export function createInitialEdl() {
  return {
    projectTitle: "Untitled Taxtron Cut",
    aspectRatio: "9:16",
    width: 1080,
    height: 1920,
    fps: 60,
    colorGrade: "none",
    colorAdjust: {
      brightness: 0,
      contrast: 1.0,
      saturation: 1.0
    },
    musicDuckingDb: -14,
    targetLufs: -14,
    enableLoudnorm: true,
    enableSidechainDucking: true,
    burnCaptions: true,
    captionStyle: {
      fontName: "Arial",
      fontSize: 64,
      primaryColor: "#FFFFFF",
      highlightColor: "#38D6C4",
      outlineColor: "#0B1426",
      yPct: 78,
      uppercase: true,
      bold: true
    },
    tracks: {
      V1: { muted: false, locked: false, label: "Main Video" },
      V2: { muted: false, locked: false, label: "B-Roll / PiP" },
      V3: { muted: false, locked: false, label: "Overlay 3" },
      V4: { muted: false, locked: false, label: "Overlay 4" },
      V5: { muted: false, locked: false, label: "GFX 5" },
      V6: { muted: false, locked: false, label: "Logo / Top" },
      A1: { muted: false, locked: false, gainDb: 0, role: "dialogue", label: "Dialogue" },
      A2: { muted: false, locked: false, gainDb: 0, role: "dialogue", label: "Voiceover" },
      A3: { muted: false, locked: false, gainDb: -8, role: "music", label: "Music" },
      A4: { muted: false, locked: false, gainDb: -10, role: "music", label: "Bed / Amb" },
      A5: { muted: false, locked: false, gainDb: -2, role: "sfx", label: "SFX 1" },
      A6: { muted: false, locked: false, gainDb: -2, role: "sfx", label: "SFX 2" }
    },
    videoClips: [],
    audioClips: [],
    captions: []
  };
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export class EdlStore {
  constructor() {
    this.edl = createInitialEdl();
    this.undoStack = [];
    this.redoStack = [];
    this.listeners = new Set();

    // Baseline captured immediately after an AI Director run so manual user edits
    // can be summarized as a compact JSON edit-delta and synced back on Ultra runs.
    this.aiBaseline = null;
    this.manualDeltaCounters = {
      manualEditsCount: 0,
      cutsSplit: 0,
      cutsDeleted: 0,
      cutsTrimmed: 0,
      transformEdits: 0,
      speedEdits: 0,
      audioEdits: 0,
      captionEdits: 0,
      colorEdits: 0
    };
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit(reason = "update") {
    for (const fn of this.listeners) {
      try {
        fn(this.edl, reason);
      } catch (err) {
        console.error("[EdlStore] Listener error:", err);
      }
    }
  }

  snapshotForUndo() {
    this.undoStack.push(deepClone(this.edl));
    if (this.undoStack.length > MAX_UNDO_STEPS) {
      this.undoStack.shift();
    }
    this.redoStack.length = 0;
  }

  commit(mutator, { reason = "edit", trackManualAction = null, skipUndo = false } = {}) {
    if (!skipUndo) {
      this.snapshotForUndo();
    }
    mutator(this.edl);
    this.compactMagneticV1();

    if (this.aiBaseline && trackManualAction) {
      this.manualDeltaCounters.manualEditsCount += 1;
      if (Object.prototype.hasOwnProperty.call(this.manualDeltaCounters, trackManualAction)) {
        this.manualDeltaCounters[trackManualAction] += 1;
      }
    }
    this.emit(reason);
  }

  canUndo() {
    return this.undoStack.length > 0;
  }

  canRedo() {
    return this.redoStack.length > 0;
  }

  undo() {
    if (!this.undoStack.length) return false;
    this.redoStack.push(deepClone(this.edl));
    if (this.redoStack.length > MAX_UNDO_STEPS) {
      this.redoStack.shift();
    }
    this.edl = this.undoStack.pop();
    this.emit("undo");
    return true;
  }

  redo() {
    if (!this.redoStack.length) return false;
    this.undoStack.push(deepClone(this.edl));
    if (this.undoStack.length > MAX_UNDO_STEPS) {
      this.undoStack.shift();
    }
    this.edl = this.redoStack.pop();
    this.emit("redo");
    return true;
  }

  /**
   * Enforce magnetic sequential snapping on V1 so cuts stay tightly stitched with zero accidental black gaps.
   */
  compactMagneticV1() {
    const v1 = this.edl.videoClips
      .filter((c) => c.track === "V1")
      .sort((a, b) => (a.timelineStartSec || 0) - (b.timelineStartSec || 0));

    let cursor = 0;
    for (const clip of v1) {
      clip.timelineStartSec = Math.round(cursor * 1000) / 1000;
      const dur = Math.max(0.1, (clip.endSec - clip.startSec) / Math.max(0.25, clip.speed || 1));
      cursor += dur;
    }
  }

  getTotalDuration() {
    let maxEnd = 0;
    for (const c of this.edl.videoClips) {
      const dur = Math.max(0.1, (c.endSec - c.startSec) / Math.max(0.25, c.speed || 1));
      maxEnd = Math.max(maxEnd, (c.timelineStartSec || 0) + dur);
    }
    for (const a of this.edl.audioClips) {
      const dur = Math.max(0.1, (a.endSec - a.startSec) / Math.max(0.25, a.speed || 1));
      maxEnd = Math.max(maxEnd, (a.timelineStartSec || 0) + dur);
    }
    for (const cap of this.edl.captions) {
      maxEnd = Math.max(maxEnd, Number(cap.endSec) || 0);
    }
    return Math.round(maxEnd * 1000) / 1000;
  }

  addMediaToTimeline(mediaItem, targetTrack = null) {
    const isAudio = mediaItem.kind === "audio";
    const track = targetTrack || (isAudio ? "A3" : "V1");
    const dur = Math.max(0.5, Number(mediaItem.durationSec) || 5);

    let createdId = "";
    this.commit(
      (edl) => {
        if (isAudio || track.startsWith("A")) {
          const existing = edl.audioClips.filter((c) => c.track === track);
          const endPos = existing.reduce(
            (m, c) => Math.max(m, (c.timelineStartSec || 0) + (c.endSec - c.startSec) / (c.speed || 1)),
            0
          );
          createdId = nextId("aclip");
          edl.audioClips.push({
            id: createdId,
            mediaId: mediaItem.id,
            name: mediaItem.name,
            sourcePath: mediaItem.sourcePath,
            playbackUrl: mediaItem.playbackUrl,
            track,
            role: edl.tracks[track]?.role || "music",
            startSec: 0,
            endSec: dur,
            timelineStartSec: Math.round(endPos * 1000) / 1000,
            speed: 1.0,
            gainDb: edl.tracks[track]?.gainDb ?? 0,
            mute: false,
            peaks: mediaItem.peaks || [],
            provisionalDuration: !mediaItem.durationProbed,
            userLocked: false
          });
        } else {
          const existing = edl.videoClips.filter((c) => c.track === track);
          const endPos = existing.reduce(
            (m, c) => Math.max(m, (c.timelineStartSec || 0) + (c.endSec - c.startSec) / (c.speed || 1)),
            0
          );
          createdId = nextId("vclip");
          edl.videoClips.push({
            id: createdId,
            mediaId: mediaItem.id,
            name: mediaItem.name,
            sourcePath: mediaItem.sourcePath,
            proxyPath: mediaItem.proxyPath || "",
            playbackUrl: mediaItem.playbackUrl,
            kind: mediaItem.kind,
            track,
            startSec: 0,
            endSec: dur,
            timelineStartSec: Math.round(endPos * 1000) / 1000,
            speed: 1.0,
            zoomPunch: false,
            scale: 1.0,
            posX: 0,
            posY: 0,
            opacity: 1.0,
            gainDb: 0,
            muteAudio: false,
            hasAudio: Boolean(mediaItem.hasAudio),
            bgRemoval: false,
            faceMask: false,
            peaks: mediaItem.peaks || [],
            transition: "cut",
            provisionalDuration: !mediaItem.durationProbed,
            userLocked: false
          });
        }
      },
      { reason: "add-clip", trackManualAction: "cutsTrimmed" }
    );
    return createdId;
  }

  /**
   * Blade Cut (B tool): split the clip under `(clipId, timelineSec)` into two adjacent clips.
   */
  bladeSplitClip(clipId, timelineSec) {
    let rightId = null;
    this.commit(
      (edl) => {
        const vIdx = edl.videoClips.findIndex((c) => c.id === clipId);
        if (vIdx !== -1) {
          const clip = edl.videoClips[vIdx];
          const speed = Math.max(0.25, clip.speed || 1);
          const tlDur = (clip.endSec - clip.startSec) / speed;
          const relTl = timelineSec - (clip.timelineStartSec || 0);
          if (relTl <= 0.12 || relTl >= tlDur - 0.12) return;

          const splitSourceSec = clip.startSec + relTl * speed;
          const right = deepClone(clip);
          right.id = nextId("vclip");
          right.startSec = Math.round(splitSourceSec * 1000) / 1000;
          right.timelineStartSec = Math.round(timelineSec * 1000) / 1000;
          right.userLocked = true;

          clip.endSec = Math.round(splitSourceSec * 1000) / 1000;
          clip.userLocked = true;

          edl.videoClips.splice(vIdx + 1, 0, right);
          rightId = right.id;
          return;
        }

        const aIdx = edl.audioClips.findIndex((c) => c.id === clipId);
        if (aIdx !== -1) {
          const clip = edl.audioClips[aIdx];
          const speed = Math.max(0.25, clip.speed || 1);
          const tlDur = (clip.endSec - clip.startSec) / speed;
          const relTl = timelineSec - (clip.timelineStartSec || 0);
          if (relTl <= 0.12 || relTl >= tlDur - 0.12) return;

          const splitSourceSec = clip.startSec + relTl * speed;
          const right = deepClone(clip);
          right.id = nextId("aclip");
          right.startSec = Math.round(splitSourceSec * 1000) / 1000;
          right.timelineStartSec = Math.round(timelineSec * 1000) / 1000;
          clip.endSec = Math.round(splitSourceSec * 1000) / 1000;
          edl.audioClips.splice(aIdx + 1, 0, right);
          rightId = right.id;
        }
      },
      { reason: "blade-split", trackManualAction: "cutsSplit" }
    );
    return rightId;
  }

  deleteItem(itemId) {
    this.commit(
      (edl) => {
        edl.videoClips = edl.videoClips.filter((c) => c.id !== itemId);
        edl.audioClips = edl.audioClips.filter((c) => c.id !== itemId);
        edl.captions = edl.captions.filter((c) => c.id !== itemId);
      },
      { reason: "delete-item", trackManualAction: "cutsDeleted" }
    );
  }

  applyAiDirectorEdl(aiEdl, mediaPoolMap) {
    this.commit(
      (edl) => {
        if (aiEdl.projectTitle) edl.projectTitle = String(aiEdl.projectTitle).slice(0, 64);
        if (aiEdl.colorGrade) edl.colorGrade = String(aiEdl.colorGrade);
        if (Number.isFinite(Number(aiEdl.musicDuckingDb))) {
          edl.musicDuckingDb = Number(aiEdl.musicDuckingDb);
        }

        if (Array.isArray(aiEdl.cuts) && aiEdl.cuts.length > 0) {
          const prevV1 = edl.videoClips.filter((c) => c.track === "V1");
          const prevFxByMedia = new Map(prevV1.map((c) => [c.mediaId, { bgRemoval: Boolean(c.bgRemoval), faceMask: Boolean(c.faceMask) }]));
          const nonV1 = edl.videoClips.filter((c) => c.track !== "V1");
          const newV1 = [];
          let cursor = 0;
          for (const cut of aiEdl.cuts) {
            const media = mediaPoolMap.get(cut.clipId) || [...mediaPoolMap.values()].find((m) => m.kind === "video");
            if (!media) continue;
            const mediaDur = Math.max(0.5, Number(media.durationSec) || 5);
            const speed = Math.max(0.5, Math.min(2.0, Number(cut.speed) || 1.0));
            const rawStart = Math.max(0, Number(cut.startSec) || 0);
            const startSec = Math.min(rawStart, Math.max(0, mediaDur - 0.3));
            const rawEnd = Number.isFinite(Number(cut.endSec)) ? Number(cut.endSec) : mediaDur;
            const endSec = Math.max(startSec + 0.3, Math.min(mediaDur, rawEnd));
            const prevFx = prevFxByMedia.get(media.id) || { bgRemoval: false, faceMask: false };
            newV1.push({
              id: nextId("vclip"),
              mediaId: media.id,
              name: media.name,
              sourcePath: media.sourcePath,
              proxyPath: media.proxyPath || "",
              playbackUrl: media.playbackUrl,
              kind: media.kind,
              track: "V1",
              startSec,
              endSec,
              timelineStartSec: Math.round(cursor * 1000) / 1000,
              speed,
              zoomPunch: Boolean(cut.zoomPunch),
              scale: cut.zoomPunch ? 1.08 : 1.0,
              posX: 0,
              posY: 0,
              opacity: 1.0,
              gainDb: 0,
              muteAudio: false,
              hasAudio: Boolean(media.hasAudio),
              bgRemoval: Boolean(cut.bgRemoval ?? prevFx.bgRemoval),
              faceMask: Boolean(cut.faceMask ?? prevFx.faceMask),
              peaks: media.peaks || [],
              transition: cut.transition || "cut",
              provisionalDuration: false,
              userLocked: Boolean(cut.userLocked)
            });
            cursor += (endSec - startSec) / speed;
          }
          if (newV1.length > 0) {
            edl.videoClips = [...newV1, ...nonV1];
          }
        }

        if (Array.isArray(aiEdl.captions)) {
          edl.captions = aiEdl.captions
            .map((cap) => {
              const s = Math.max(0, Number(cap.startSec) || 0);
              const e = Math.max(s + 0.2, Number(cap.endSec) || s + 1.0);
              return {
                id: nextId("cap"),
                startSec: s,
                endSec: e,
                text:
                  Array.isArray(cap.words) && cap.words.length
                    ? cap.words.map((w) => w.text).join(" ")
                    : String(cap.text || ""),
                words: Array.isArray(cap.words)
                  ? cap.words.map((w) => ({
                      text: String(w.text || ""),
                      startSec: Number(w.startSec) || s,
                      endSec: Number(w.endSec) || e,
                      highlight: Boolean(w.highlight)
                    }))
                  : [],
                userLocked: Boolean(cap.userLocked)
              };
            })
            .sort((a, b) => a.startSec - b.startSec);
        }
      },
      { reason: "ai-apply" }
    );

    this.recordAiBaseline();
  }

  recordAiBaseline() {
    const v1 = this.edl.videoClips.filter((c) => c.track === "V1");
    const avgCutSec = v1.length
      ? v1.reduce((s, c) => s + (c.endSec - c.startSec) / Math.max(0.25, c.speed || 1), 0) / v1.length
      : 0;

    this.aiBaseline = {
      capturedAt: new Date().toISOString(),
      cutCount: v1.length,
      avgCutSec: Math.round(avgCutSec * 100) / 100,
      colorGrade: this.edl.colorGrade,
      musicDuckingDb: this.edl.musicDuckingDb,
      captionFontSize: this.edl.captionStyle.fontSize,
      captionYPct: this.edl.captionStyle.yPct
    };

    for (const k of Object.keys(this.manualDeltaCounters)) {
      this.manualDeltaCounters[k] = 0;
    }
  }

  /**
   * Compute a lightweight JSON summary of manual edits made after the latest AI run
   * to sync back into `users/{uid}/wallet/main.styleProfile` on `Ultra` runs.
   */
  computeEditDeltaSummary() {
    const v1 = this.edl.videoClips.filter((c) => c.track === "V1");
    const currentAvgCutSec = v1.length
      ? Math.round(
          (v1.reduce((s, c) => s + (c.endSec - c.startSec) / Math.max(0.25, c.speed || 1), 0) / v1.length) * 100
        ) / 100
      : 0;

    const baseAvg = this.aiBaseline ? this.aiBaseline.avgCutSec : currentAvgCutSec;
    return {
      hasBaseline: Boolean(this.aiBaseline),
      ...this.manualDeltaCounters,
      cutCountDelta: this.aiBaseline ? v1.length - this.aiBaseline.cutCount : 0,
      avgCutSec: currentAvgCutSec,
      avgCutSecDelta: Math.round((currentAvgCutSec - baseAvg) * 100) / 100,
      preferredColorGrade: this.edl.colorGrade,
      captionFontSize: this.edl.captionStyle.fontSize,
      captionYPct: this.edl.captionStyle.yPct,
      musicDuckingDb: this.edl.musicDuckingDb,
      capturedAt: new Date().toISOString()
    };
  }

  /**
   * Export EDL JSON matching the exact schema expected by Rust `render_timeline_edl`.
   */
  toRustRenderPayload(overrideOpts = {}) {
    const edl = this.edl;
    const trackGains = edl.tracks || {};
    return {
      projectTitle: edl.projectTitle,
      width: overrideOpts.width || edl.width,
      height: overrideOpts.height || edl.height,
      fps: overrideOpts.fps || edl.fps,
      colorGrade: edl.colorGrade,
      colorAdjust: edl.colorAdjust,
      musicDuckingDb: edl.musicDuckingDb,
      targetLufs: edl.targetLufs,
      enableLoudnorm: edl.enableLoudnorm,
      enableSidechainDucking: edl.enableSidechainDucking,
      burnCaptions: edl.burnCaptions,
      captionStyle: edl.captionStyle,
      videoClips: edl.videoClips
        .filter((c) => !trackGains[c.track]?.muted)
        .map((c) => ({
          sourcePath: c.sourcePath,
          track: c.track,
          startSec: c.startSec,
          endSec: c.endSec,
          timelineStartSec: c.timelineStartSec,
          speed: c.speed,
          zoomPunch: c.zoomPunch,
          scale: c.scale,
          posX: c.posX,
          posY: c.posY,
          opacity: c.opacity,
          gainDb: (c.gainDb || 0) + (trackGains.A1?.gainDb || 0),
          muteAudio: Boolean(c.muteAudio || trackGains.A1?.muted),
          hasAudio: c.hasAudio,
          bgRemoval: Boolean(c.bgRemoval),
          faceMask: Boolean(c.faceMask)
        })),
      audioClips: edl.audioClips
        .filter((a) => !a.mute && !trackGains[a.track]?.muted)
        .map((a) => ({
          sourcePath: a.sourcePath,
          track: a.track,
          role: a.role || trackGains[a.track]?.role || "music",
          startSec: a.startSec,
          endSec: a.endSec,
          timelineStartSec: a.timelineStartSec,
          speed: a.speed,
          gainDb: (a.gainDb || 0) + (trackGains[a.track]?.gainDb || 0),
          mute: false
        })),
      captions: edl.captions.map((cap) => ({
        startSec: cap.startSec,
        endSec: cap.endSec,
        text: cap.text,
        words: cap.words || []
      }))
    };
  }
}
