/**
 * Belvoid Studio (Taxtron Engine) — Single-Source JSON EDL Store (`desktop/edl-store.js`)
 *
 * - Non-destructive multi-track EDL with keyframes, transitions, fades, speed ramps,
 *   motion graphics, kinetic caption styles and audio clean-up settings
 * - `normalizeEdl()` upgrades older snapshots / `.belvoid` projects to the current schema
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

export const ASPECT_PRESETS = {
  "16:9": { width: 1920, height: 1080, label: "16:9 Landscape" },
  "9:16": { width: 1080, height: 1920, label: "9:16 Shorts / Reels" },
  "1:1": { width: 1080, height: 1080, label: "1:1 Square" },
  "4:5": { width: 1080, height: 1350, label: "4:5 Feed Portrait" }
};

export const TRANSITION_TYPES = ["cut", "dissolve", "dip", "whip", "slide", "zoom"];
export const KEYFRAME_PROPS = ["posX", "posY", "scale", "rotation", "opacity", "cropL", "cropR", "cropT", "cropB"];

export function createInitialEdl() {
  return {
    projectTitle: "Untitled Belvoid Cut",
    aspectRatio: "9:16",
    width: 1080,
    height: 1920,
    fps: 60,
    colorGrade: "none",
    colorAdjust: {
      brightness: 0,
      contrast: 1.0,
      saturation: 1.0,
      exposure: 0,
      temperature: 0,
      tint: 0,
      vignette: 0,
      sharpen: 0
    },
    musicDuckingDb: -14,
    targetLufs: -14,
    enableLoudnorm: true,
    enableSidechainDucking: true,
    noiseGate: false,
    noiseGateDb: -42,
    deHum: false,
    humFreq: 50,
    rippleEdit: true,
    snapping: true,
    burnCaptions: true,
    captionStyle: {
      fontName: "Arial",
      fontSize: 64,
      primaryColor: "#FFFFFF",
      highlightColor: "#38D6C4",
      outlineColor: "#0B1426",
      yPct: 78,
      uppercase: true,
      bold: true,
      preset: "classic",
      strokeWidth: 4,
      shadow: 2,
      bgPill: false,
      bgColor: "#000000",
      bgOpacity: 0.6
    },
    motionGraphics: [],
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

const CLIP_DEFAULTS = {
  speed: 1.0,
  scale: 1.0,
  posX: 0,
  posY: 0,
  opacity: 1.0,
  rotation: 0,
  cropL: 0,
  cropR: 0,
  cropT: 0,
  cropB: 0,
  gainDb: 0,
  fadeInSec: 0,
  fadeOutSec: 0,
  preservePitch: true,
  transition: "cut",
  transitionDur: 0.5
};

function normalizeClip(clip, isAudio) {
  for (const [k, v] of Object.entries(CLIP_DEFAULTS)) {
    if (isAudio && ["scale", "posX", "posY", "opacity", "rotation", "cropL", "cropR", "cropT", "cropB", "transition", "transitionDur"].includes(k)) continue;
    if (clip[k] === undefined || clip[k] === null || (typeof v === "number" && !Number.isFinite(Number(clip[k])))) {
      clip[k] = v;
    }
  }
  if (!isAudio && (!clip.keyframes || typeof clip.keyframes !== "object")) clip.keyframes = {};
  if (!isAudio && !TRANSITION_TYPES.includes(clip.transition)) clip.transition = "cut";
  clip.speed = Math.max(0.25, Math.min(4, Number(clip.speed) || 1));
  return clip;
}

/**
 * Fill any missing fields so older autosaves, AI EDLs and `.belvoid` projects load safely.
 */
export function normalizeEdl(raw) {
  const base = createInitialEdl();
  const edl = raw && typeof raw === "object" ? deepClone(raw) : base;
  for (const [k, v] of Object.entries(base)) {
    if (edl[k] === undefined || edl[k] === null) edl[k] = deepClone(v);
  }
  edl.colorAdjust = { ...base.colorAdjust, ...(edl.colorAdjust || {}) };
  edl.captionStyle = { ...base.captionStyle, ...(edl.captionStyle || {}) };
  for (const [k, v] of Object.entries(base.tracks)) {
    edl.tracks[k] = { ...v, ...(edl.tracks[k] || {}) };
    if (typeof edl.tracks[k].solo !== "boolean") edl.tracks[k].solo = false;
  }
  if (!ASPECT_PRESETS[edl.aspectRatio]) edl.aspectRatio = "9:16";
  const dims = ASPECT_PRESETS[edl.aspectRatio];
  edl.width = dims.width;
  edl.height = dims.height;
  edl.videoClips = (Array.isArray(edl.videoClips) ? edl.videoClips : []).map((c) => normalizeClip(c, false));
  edl.audioClips = (Array.isArray(edl.audioClips) ? edl.audioClips : []).map((c) => normalizeClip(c, true));
  edl.captions = Array.isArray(edl.captions) ? edl.captions : [];
  edl.motionGraphics = Array.isArray(edl.motionGraphics) ? edl.motionGraphics : [];
  return edl;
}

function clipTimelineDur(c) {
  return Math.max(0.05, (c.endSec - c.startSec) / Math.max(0.25, c.speed || 1));
}

export class EdlStore {
  constructor() {
    this.edl = normalizeEdl(createInitialEdl());
    this.dirty = false;
    this.revision = 0;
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

  commit(mutator, { reason = "edit", trackManualAction = null, skipUndo = false, markDirty = true } = {}) {
    if (!skipUndo) {
      this.snapshotForUndo();
    }
    mutator(this.edl);
    for (const c of this.edl.videoClips) normalizeClip(c, false);
    for (const c of this.edl.audioClips) normalizeClip(c, true);
    if (!Array.isArray(this.edl.motionGraphics)) this.edl.motionGraphics = [];
    this.compactMagneticV1();
    if (markDirty) this.dirty = true;
    this.revision += 1;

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
    this.dirty = true;
    this.revision += 1;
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
    this.dirty = true;
    this.revision += 1;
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
    for (const mg of this.edl.motionGraphics || []) {
      maxEnd = Math.max(maxEnd, Number(mg.endSec) || 0);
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
            userLocked: false,
            fadeInSec: 0,
            fadeOutSec: 0,
            preservePitch: true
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
            transitionDur: 0.5,
            rotation: 0,
            cropL: 0,
            cropR: 0,
            cropT: 0,
            cropB: 0,
            fadeInSec: 0,
            fadeOutSec: 0,
            preservePitch: true,
            keyframes: {},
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
          splitKeyframes(clip, right, relTl);
          right.transition = "cut";
          right.fadeInSec = 0;
          clip.fadeOutSec = 0;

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
          right.fadeInSec = 0;
          clip.fadeOutSec = 0;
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
        edl.motionGraphics = (edl.motionGraphics || []).filter((m) => m.id !== itemId);
      },
      { reason: "delete-item", trackManualAction: "cutsDeleted" }
    );
  }

  /**
   * Ripple delete: remove the item and close the gap it leaves on its own track
   * (V1 is magnetic already; captions/graphics shift with their lane).
   */
  rippleDeleteItem(itemId) {
    let removed = false;
    this.commit(
      (edl) => {
        const rippleList = (list, getStart, getDur, setStart, filterFn) => {
          const target = list.find((c) => c.id === itemId);
          if (!target) return list;
          removed = true;
          const t0 = getStart(target);
          const gap = getDur(target);
          return list
            .filter((c) => c.id !== itemId)
            .map((c) => {
              if (filterFn(c, target) && getStart(c) >= t0 - 0.001) setStart(c, Math.max(0, getStart(c) - gap));
              return c;
            });
        };
        const clipStart = (c) => Number(c.timelineStartSec) || 0;
        const setClipStart = (c, v) => {
          c.timelineStartSec = Math.round(v * 1000) / 1000;
        };
        const sameTrack = (c, t) => c.track === t.track;
        edl.videoClips = rippleList(edl.videoClips, clipStart, clipTimelineDur, setClipStart, sameTrack);
        edl.audioClips = rippleList(edl.audioClips, clipStart, clipTimelineDur, setClipStart, sameTrack);
        const spanStart = (c) => Number(c.startSec) || 0;
        const spanDur = (c) => Math.max(0, (Number(c.endSec) || 0) - (Number(c.startSec) || 0));
        const shiftSpan = (c, v) => {
          const d = spanDur(c);
          c.startSec = Math.round(v * 1000) / 1000;
          c.endSec = Math.round((v + d) * 1000) / 1000;
          if (Array.isArray(c.words)) {
            const delta = c.startSec - (c._prevStart ?? c.startSec);
            delete c._prevStart;
            if (delta) c.words.forEach((w) => { w.startSec += delta; w.endSec += delta; });
          }
        };
        const shiftCaption = (c, v) => {
          c._prevStart = Number(c.startSec) || 0;
          shiftSpan(c, v);
        };
        edl.captions = rippleList(edl.captions, spanStart, spanDur, shiftCaption, () => true);
        edl.motionGraphics = rippleList(edl.motionGraphics || [], spanStart, spanDur, shiftSpan, () => true);
      },
      { reason: "ripple-delete", trackManualAction: "cutsDeleted" }
    );
    return removed;
  }

  /**
   * Slip edit: move the source in/out window under a clip without changing its timeline slot.
   */
  slipClip(clipId, deltaSourceSec, mediaDurationSec = Infinity) {
    this.commit(
      (edl) => {
        const c = edl.videoClips.find((x) => x.id === clipId) || edl.audioClips.find((x) => x.id === clipId);
        if (!c) return;
        const len = c.endSec - c.startSec;
        const maxStart = Math.max(0, (Number.isFinite(mediaDurationSec) ? mediaDurationSec : c.endSec + 3600) - len);
        const nextStart = Math.max(0, Math.min(maxStart, c.startSec + deltaSourceSec));
        c.startSec = Math.round(nextStart * 1000) / 1000;
        c.endSec = Math.round((nextStart + len) * 1000) / 1000;
        c.userLocked = true;
      },
      { reason: "slip", trackManualAction: "cutsTrimmed" }
    );
  }

  /**
   * Apply keep-ranges (source seconds) to a clip: splits it into consecutive pieces and,
   * on non-magnetic tracks, packs them back-to-back from the clip's original start.
   * Returns the number of removed ranges.
   */
  applyKeepRanges(clipId, keepRanges, { skipUndo = false } = {}) {
    let removedCount = 0;
    this.commit(
      (edl) => {
        for (const listKey of ["videoClips", "audioClips"]) {
          const list = edl[listKey];
          const idx = list.findIndex((c) => c.id === clipId);
          if (idx === -1) continue;
          const clip = list[idx];
          const ranges = keepRanges
            .map((r) => [Math.max(clip.startSec, r[0]), Math.min(clip.endSec, r[1])])
            .filter(([a, b]) => b - a >= 0.08);
          if (!ranges.length) return;
          const speed = Math.max(0.25, clip.speed || 1);
          const origLen = clipTimelineDur(clip);
          let cursor = Number(clip.timelineStartSec) || 0;
          const pieces = ranges.map(([a, b], i) => {
            const piece = deepClone(clip);
            piece.id = i === 0 ? clip.id : nextId(listKey === "videoClips" ? "vclip" : "aclip");
            piece.startSec = Math.round(a * 1000) / 1000;
            piece.endSec = Math.round(b * 1000) / 1000;
            piece.timelineStartSec = Math.round(cursor * 1000) / 1000;
            piece.userLocked = true;
            if (i > 0) {
              piece.transition = "cut";
              piece.fadeInSec = 0;
              if (piece.keyframes) piece.keyframes = {};
            }
            if (i < ranges.length - 1) piece.fadeOutSec = 0;
            cursor += (b - a) / speed;
            return piece;
          });
          list.splice(idx, 1, ...pieces);
          // Ripple later clips on the same (non-magnetic) track left by the removed time.
          const removedTl = origLen - (cursor - (Number(clip.timelineStartSec) || 0));
          if (clip.track !== "V1" && removedTl > 0.001) {
            const endOrig = (Number(clip.timelineStartSec) || 0) + origLen;
            for (const other of list) {
              if (other.track === clip.track && !pieces.includes(other) && (other.timelineStartSec || 0) >= endOrig - 0.001) {
                other.timelineStartSec = Math.max(0, Math.round(((other.timelineStartSec || 0) - removedTl) * 1000) / 1000);
              }
            }
          }
          removedCount = ranges.length - 1 + (ranges[0][0] > clip.startSec + 0.01 ? 1 : 0) + (ranges[ranges.length - 1][1] < clip.endSec - 0.01 ? 1 : 0);
          return;
        }
      },
      { reason: "silence-remove", trackManualAction: "cutsDeleted", skipUndo }
    );
    return removedCount;
  }

  /**
   * Replace the whole EDL (open project / crash recovery). Clears history.
   */
  replaceEdl(nextEdl, { markClean = true } = {}) {
    this.edl = normalizeEdl(nextEdl);
    this.undoStack.length = 0;
    this.redoStack.length = 0;
    this.aiBaseline = null;
    this.dirty = !markClean;
    this.revision += 1;
    this.emit("replace");
  }

  markSaved() {
    this.dirty = false;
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
    const anyVideoSolo = VIDEO_TRACKS.some((t) => trackGains[t]?.solo);
    const anyAudioSolo = AUDIO_TRACKS.some((t) => trackGains[t]?.solo);
    const videoTrackOn = (t) => !trackGains[t]?.muted && (!anyVideoSolo || trackGains[t]?.solo);
    const audioTrackOn = (t) => !trackGains[t]?.muted && (!anyAudioSolo || trackGains[t]?.solo);
    const roundKf = (kf) => {
      const out = {};
      for (const [prop, keys] of Object.entries(kf || {})) {
        if (!Array.isArray(keys) || keys.length < 2) continue;
        out[prop] = keys.map((k) => ({ t: Number(k.t) || 0, v: Number(k.v) || 0, ease: k.ease || "linear" }));
      }
      return out;
    };
    return {
      projectTitle: edl.projectTitle,
      width: overrideOpts.width || edl.width,
      height: overrideOpts.height || edl.height,
      fps: overrideOpts.fps || edl.fps,
      refWidth: edl.width,
      videoBitrateKbps: Math.max(0, Math.round(Number(overrideOpts.videoBitrateKbps) || 0)),
      videoCodec: overrideOpts.videoCodec || "",
      colorGrade: edl.colorGrade,
      colorAdjust: edl.colorAdjust,
      musicDuckingDb: edl.musicDuckingDb,
      targetLufs: edl.targetLufs,
      enableLoudnorm: edl.enableLoudnorm,
      enableSidechainDucking: edl.enableSidechainDucking,
      noiseGate: Boolean(edl.noiseGate),
      noiseGateDb: Number(edl.noiseGateDb) || -42,
      deHum: Boolean(edl.deHum),
      humFreq: Number(edl.humFreq) === 60 ? 60 : 50,
      burnCaptions: overrideOpts.burnCaptions ?? edl.burnCaptions,
      captionStyle: edl.captionStyle,
      motionGraphics: (edl.motionGraphics || []).map((m) => ({
        type: m.type,
        text: m.text || "",
        subtext: m.subtext || "",
        startSec: Number(m.startSec) || 0,
        endSec: Number(m.endSec) || 0,
        color: m.color || "#FFFFFF",
        accent: m.accent || "#38D6C4",
        position: m.position || "center"
      })),
      videoClips: edl.videoClips
        .filter((c) => videoTrackOn(c.track))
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
          rotation: Number(c.rotation) || 0,
          cropL: Number(c.cropL) || 0,
          cropR: Number(c.cropR) || 0,
          cropT: Number(c.cropT) || 0,
          cropB: Number(c.cropB) || 0,
          fadeInSec: Number(c.fadeInSec) || 0,
          fadeOutSec: Number(c.fadeOutSec) || 0,
          transition: c.transition || "cut",
          transitionDur: Number(c.transitionDur) || 0.5,
          preservePitch: c.preservePitch !== false,
          keyframes: roundKf(c.keyframes),
          gainDb: (c.gainDb || 0) + (c.track === "V1" ? trackGains.A1?.gainDb || 0 : 0),
          muteAudio: Boolean(c.muteAudio || (c.track === "V1" ? !audioTrackOn("A1") : false)),
          hasAudio: c.hasAudio,
          bgRemoval: Boolean(c.bgRemoval),
          faceMask: Boolean(c.faceMask)
        })),
      audioClips: edl.audioClips
        .filter((a) => !a.mute && audioTrackOn(a.track))
        .map((a) => ({
          sourcePath: a.sourcePath,
          track: a.track,
          role: a.role || trackGains[a.track]?.role || "music",
          startSec: a.startSec,
          endSec: a.endSec,
          timelineStartSec: a.timelineStartSec,
          speed: a.speed,
          gainDb: (a.gainDb || 0) + (trackGains[a.track]?.gainDb || 0),
          fadeInSec: Number(a.fadeInSec) || 0,
          fadeOutSec: Number(a.fadeOutSec) || 0,
          preservePitch: a.preservePitch !== false,
          mute: false
        })),
      captions: edl.captions.map((cap) => ({
        startSec: cap.startSec,
        endSec: cap.endSec,
        text: cap.text,
        words: (cap.words || []).map((w) => ({
          text: w.text,
          highlight: Boolean(w.highlight),
          startSec: Number.isFinite(Number(w.startSec)) ? Number(w.startSec) : null,
          endSec: Number.isFinite(Number(w.endSec)) ? Number(w.endSec) : null
        }))
      }))
    };
  }
}

/**
 * Split a clip's keyframes at `splitTl` seconds (relative to the clip start) so both halves
 * keep their animation in place after a blade cut.
 */
function splitKeyframes(left, right, splitTl) {
  const src = left.keyframes || {};
  const lk = {};
  const rk = {};
  for (const [prop, keys] of Object.entries(src)) {
    if (!Array.isArray(keys) || !keys.length) continue;
    lk[prop] = keys.filter((k) => k.t <= splitTl).map((k) => ({ ...k }));
    rk[prop] = keys.filter((k) => k.t >= splitTl).map((k) => ({ ...k, t: Math.round((k.t - splitTl) * 1000) / 1000 }));
  }
  left.keyframes = lk;
  right.keyframes = rk;
}
