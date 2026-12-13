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
import { applyPlanInPlace, validatePlan } from "./edit-ops.js";
import { normalizeBgKey } from "./bg-key-core.js";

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

/**
 * The web editor, the cloud AI and the shared templates name transitions differently
 * (whip_pan, zoom_in, glitch, shake). Map them onto the desktop set instead of dropping
 * them to a hard cut.
 */
const TRANSITION_ALIASES = { whip_pan: "whip", whippan: "whip", zoom_in: "zoom", zoomin: "zoom", glitch: "zoom", shake: "zoom", crossfade: "dissolve", fade: "dissolve" };
export function desktopTransition(name) {
  const key = String(name || "cut").toLowerCase().trim();
  if (TRANSITION_TYPES.includes(key)) return key;
  return TRANSITION_ALIASES[key] || "cut";
}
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
    voiceDenoise: 0,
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
    captions: [],
    markers: []
  };
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Undo snapshot clone: a full copy of the EDL except waveform `peaks` arrays, which are shared by
 * reference (they are never changed in place). Keeps 100 undo steps cheap on long projects where
 * every clip carries thousands of waveform buckets.
 */
export function cloneEdlForHistory(value, key = "") {
  if (key === "peaks") return value;
  // Transcripts are never changed in place (a new transcript replaces the entry), so Undo steps
  // share them: a 1-hour talk's words were copied into every one of the 100 steps before.
  if (key === "transcripts" && value && typeof value === "object" && !Array.isArray(value)) return { ...value };
  if (Array.isArray(value)) return value.map((v) => cloneEdlForHistory(v));
  if (value && typeof value === "object") {
    const out = {};
    for (const k of Object.keys(value)) {
      const v = value[k];
      if (v !== undefined && typeof v !== "function") out[k] = cloneEdlForHistory(v, k);
    }
    return out;
  }
  return value;
}

/**
 * Edits that arrive as a stream (slider drags, typing a title) are merged into one Undo step
 * when the same kind of edit repeats within this window with nothing else in between.
 */
export const COALESCE_WINDOW_MS = 1200;
const CONTINUOUS_REASONS = new Set([
  "mixer-gain",
  "ducking-db",
  "color-adj",
  "color-adjust",
  "caption-style",
  "title",
  "inspector",
  "caption-edit",
  "clip-prop"
]);

/** Snap seconds to the nearest frame boundary of `fps` (kept to microseconds). */
export function snapToFrame(sec, fps = 30) {
  const f = Math.max(1, Number(fps) || 30);
  const t = Math.max(0, Number(sec) || 0);
  return Math.round(Math.round(t * f) / f * 1e6) / 1e6;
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
  transitionDur: 0.5,
  flipH: false,
  flipV: false,
  fitMode: "fill",
  freeze: false
};

export const FIT_MODES = ["fill", "fit", "blur"];

function normalizeClip(clip, isAudio) {
  for (const [k, v] of Object.entries(CLIP_DEFAULTS)) {
    if (isAudio && ["scale", "posX", "posY", "opacity", "rotation", "cropL", "cropR", "cropT", "cropB", "transition", "transitionDur", "flipH", "flipV", "fitMode", "freeze"].includes(k)) continue;
    if (clip[k] === undefined || clip[k] === null || (typeof v === "number" && !Number.isFinite(Number(clip[k])))) {
      clip[k] = v;
    }
  }
  if (!isAudio && (!clip.keyframes || typeof clip.keyframes !== "object")) clip.keyframes = {};
  if (!isAudio) clip.transition = desktopTransition(clip.transition);
  if (!isAudio && !FIT_MODES.includes(clip.fitMode)) clip.fitMode = "fill";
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
  edl.markers = (Array.isArray(edl.markers) ? edl.markers : [])
    .filter((m) => m && Number.isFinite(Number(m.t)))
    .map((m) => ({ id: m.id || nextId("mk"), t: Math.max(0, Number(m.t)), label: String(m.label || ""), ...(m.beat ? { beat: true } : {}) }))
    .sort((a, b) => a.t - b.t);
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
    this.undoStack.push(cloneEdlForHistory(this.edl));
    if (this.undoStack.length > MAX_UNDO_STEPS) {
      this.undoStack.shift();
    }
    this.redoStack.length = 0;
    this._coalesce = null;
  }

  /**
   * Start a mouse gesture (drag, trim, fade handle). The EDL may be changed live while the mouse
   * moves; `endGesture(true)` turns the whole gesture into exactly one Undo step, and a click
   * that changed nothing leaves the Undo / Redo history untouched.
   */
  beginGesture() {
    if (this._gesture) return;
    this._gesture = { before: cloneEdlForHistory(this.edl), at: Date.now() };
  }

  get gestureActive() {
    return Boolean(this._gesture);
  }

  endGesture(changed, { mutator = null, reason = "drag", trackManualAction = null } = {}) {
    const g = this._gesture;
    this._gesture = null;
    if (!g) return false;
    if (!changed) return false;
    this.undoStack.push(g.before);
    if (this.undoStack.length > MAX_UNDO_STEPS) this.undoStack.shift();
    this.redoStack.length = 0;
    this._coalesce = null;
    this.commit(mutator || (() => {}), { reason, trackManualAction, skipUndo: true });
    return true;
  }

  /** Abort a gesture (Esc): put the EDL back exactly as it was when the gesture started. */
  cancelGesture() {
    const g = this._gesture;
    this._gesture = null;
    if (!g) return false;
    this.edl = g.before;
    this.revision += 1;
    this.emit("gesture-cancel");
    return true;
  }

  commit(mutator, { reason = "edit", trackManualAction = null, skipUndo = false, markDirty = true, coalesce = null } = {}) {
    const key = coalesce === true ? reason : coalesce || (CONTINUOUS_REASONS.has(reason) ? reason : null);
    const now = Date.now();
    // A gesture whose mouse-up never arrived (lost focus, error) must not swallow later Undo steps
    if (this._gesture && now - this._gesture.at > 120000) this._gesture = null;
    const c = this._coalesce;
    const merge =
      Boolean(key) && c && c.key === key && c.rev === this.revision && now - c.at < COALESCE_WINDOW_MS && this.undoStack.length > 0;
    if (!skipUndo && !merge && !this._gesture) {
      this.snapshotForUndo();
    }
    mutator(this.edl);
    for (const c of this.edl.videoClips) normalizeClip(c, false);
    for (const c of this.edl.audioClips) normalizeClip(c, true);
    if (!Array.isArray(this.edl.motionGraphics)) this.edl.motionGraphics = [];
    this.compactMagneticV1();
    if (markDirty) this.dirty = true;
    this.revision += 1;
    if (key && !skipUndo) this._coalesce = { key, at: now, rev: this.revision };
    else if (skipUndo && this._coalesce) this._coalesce.rev = this.revision; // background syncs don't break a merge
    else this._coalesce = null;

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
    this._gesture = null;
    this._coalesce = null;
    this.redoStack.push(cloneEdlForHistory(this.edl));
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
    this._gesture = null;
    this._coalesce = null;
    this.undoStack.push(cloneEdlForHistory(this.edl));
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
    if (this.isItemLocked(clipId)) return null;
    timelineSec = this.frame(timelineSec);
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
          if (clip.freeze) {
            // Both halves keep holding the same frame
            right.startSec = clip.startSec;
            right.endSec = Math.round((clip.startSec + (tlDur - relTl) * speed) * 1000) / 1000;
          }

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
    if (this.isItemLocked(itemId)) return false;
    this.commit(
      (edl) => {
        edl.videoClips = edl.videoClips.filter((c) => c.id !== itemId);
        edl.audioClips = edl.audioClips.filter((c) => c.id !== itemId);
        edl.captions = edl.captions.filter((c) => c.id !== itemId);
        edl.motionGraphics = (edl.motionGraphics || []).filter((m) => m.id !== itemId);
      },
      { reason: "delete-item", trackManualAction: "cutsDeleted" }
    );
    return true;
  }

  /**
   * Ripple delete: remove the item and close the gap it leaves on its own track
   * (V1 is magnetic already; captions/graphics shift with their lane).
   */
  rippleDeleteItem(itemId) {
    let removed = false;
    if (this.isItemLocked(itemId)) return false;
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
    if (this.isItemLocked(clipId)) return;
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

  /** Find a clip, caption or graphic by id: `{ kind, list, item }` on the live EDL. */
  findItem(itemId, edl = this.edl) {
    for (const [kind, list] of [["video", edl.videoClips], ["audio", edl.audioClips], ["caption", edl.captions], ["graphic", edl.motionGraphics || []]]) {
      const item = list.find((x) => x.id === itemId);
      if (item) return { kind, list, item };
    }
    return null;
  }

  /**
   * Put copies of items (from `copyItems`) on the timeline at `atSec`, keeping their spacing.
   * V1 copies are inserted at the playhead (the V1 clip under it is split); other tracks overlay.
   * Returns the new ids.
   */
  pasteItems(items, atSec, { reason = "paste" } = {}) {
    const newIds = [];
    if (!Array.isArray(items) || !items.length) return newIds;
    const startOf = (x) => (x.kind === "caption" || x.kind === "graphic" ? Number(x.item.startSec) : Number(x.item.timelineStartSec)) || 0;
    const base = Math.min(...items.map(startOf));
    const at = Math.max(0, Number(atSec) || 0);
    // Split V1 under the playhead first so V1 copies land exactly there.
    const hasV1 = items.some((x) => x.kind === "video" && x.item.track === "V1");
    let didSplit = false;
    if (hasV1) {
      const under = this.edl.videoClips.find((c) => c.track === "V1" && at > (c.timelineStartSec || 0) + 0.12 && at < (c.timelineStartSec || 0) + clipTimelineDur(c) - 0.12);
      if (under) didSplit = Boolean(this.bladeSplitClip(under.id, at));
    }
    this.commit(
      (edl) => {
        // V1 is magnetic: copies go in between existing clips at the playhead, pushing later clips right.
        let v1Insert = at;
        const v1Copies = items.filter((x) => x.kind === "video" && x.item.track === "V1");
        const v1Len = v1Copies.reduce((sum, x) => sum + clipTimelineDur(x.item), 0);
        if (v1Copies.length) {
          for (const c of edl.videoClips) {
            if (c.track === "V1" && (c.timelineStartSec || 0) >= at - 0.001) c.timelineStartSec = (c.timelineStartSec || 0) + v1Len + 0.001;
          }
        }
        for (const x of items) {
          const copy = deepClone(x.item);
          const offset = startOf(x) - base;
          if (x.kind === "video" || x.kind === "audio") {
            copy.id = nextId(x.kind === "video" ? "vclip" : "aclip");
            copy.userLocked = true;
            if (x.kind === "video" && copy.track === "V1") {
              copy.timelineStartSec = Math.round(v1Insert * 1000) / 1000;
              v1Insert += clipTimelineDur(copy);
              copy.transition = "cut";
            } else {
              copy.timelineStartSec = Math.round((at + offset) * 1000) / 1000;
            }
            (x.kind === "video" ? edl.videoClips : edl.audioClips).push(copy);
          } else {
            const d = Math.max(0.1, Number(copy.endSec) - Number(copy.startSec));
            const delta = at + offset - Number(copy.startSec);
            copy.id = nextId(x.kind === "caption" ? "cap" : "mg");
            copy.startSec = Math.round((at + offset) * 1000) / 1000;
            copy.endSec = Math.round((copy.startSec + d) * 1000) / 1000;
            if (Array.isArray(copy.words)) {
              for (const w of copy.words) {
                if (Number.isFinite(Number(w.startSec))) w.startSec = Number(w.startSec) + delta;
                if (Number.isFinite(Number(w.endSec))) w.endSec = Number(w.endSec) + delta;
              }
            }
            (x.kind === "caption" ? edl.captions : edl.motionGraphics).push(copy);
          }
          newIds.push(copy.id);
        }
      },
      { reason, trackManualAction: "cutsTrimmed" }
    );
    // One Undo removes the paste and the split it needed
    if (didSplit) this.undoStack.pop();
    return newIds;
  }

  /** Deep copies of items for the clipboard (`{ kind, item }`). */
  copyItems(itemIds) {
    return itemIds
      .map((id) => this.findItem(id))
      .filter(Boolean)
      .map((f) => ({ kind: f.kind, item: deepClone(f.item) }));
  }

  /** Duplicate an item right after itself. Returns the copy's id. */
  duplicateItem(itemId) {
    const found = this.findItem(itemId);
    if (!found) return null;
    const { kind, item } = found;
    const end = kind === "caption" || kind === "graphic" ? Number(item.endSec) || 0 : (Number(item.timelineStartSec) || 0) + clipTimelineDur(item);
    const ids = this.pasteItems([{ kind, item: deepClone(item) }], end, { reason: "duplicate" });
    return ids[0] || null;
  }

  /**
   * Freeze frame: hold the frame of video clip `clipId` that is under `timelineSec` for `holdSec`.
   * V1: the clip is split and the still is inserted between the halves. Returns the still's id.
   */
  insertFreezeFrame(clipId, timelineSec, holdSec = 2) {
    const found = this.findItem(clipId);
    if (!found || found.kind !== "video" || found.item.kind === "image") return null;
    const clip = found.item;
    const t0 = clip.timelineStartSec || 0;
    const speed = Math.max(0.25, clip.speed || 1);
    const rel = Math.max(0, Math.min(clipTimelineDur(clip) - 0.001, timelineSec - t0));
    const srcSec = clip.freeze ? clip.startSec : clip.startSec + rel * speed;
    const still = deepClone(clip);
    Object.assign(still, {
      startSec: Math.round(srcSec * 1000) / 1000,
      endSec: Math.round((srcSec + holdSec) * 1000) / 1000,
      speed: 1,
      freeze: true,
      muteAudio: true,
      transition: "cut",
      fadeInSec: 0,
      fadeOutSec: 0,
      keyframes: {},
      name: `${String(clip.name || "Clip").replace(/ \(freeze\)$/, "")} (freeze)`
    });
    if (clip.track === "V1") {
      const ids = this.pasteItems([{ kind: "video", item: still }], t0 + rel, { reason: "freeze-frame" });
      return ids[0] || null;
    }
    // Overlay tracks: split, push the rest of the track later by the hold, and put the still in the gap
    const at = Math.round((t0 + rel) * 1000) / 1000;
    const didSplit = rel > 0.12 && rel < clipTimelineDur(clip) - 0.12 && Boolean(this.bladeSplitClip(clip.id, at));
    still.id = nextId("vclip");
    still.timelineStartSec = at;
    still.userLocked = true;
    this.commit(
      (edl) => {
        for (const c of edl.videoClips) {
          if (c.track === clip.track && (c.timelineStartSec || 0) >= at - 0.001) c.timelineStartSec = Math.round(((c.timelineStartSec || 0) + holdSec) * 1000) / 1000;
        }
        edl.videoClips.push(still);
      },
      { reason: "freeze-frame", trackManualAction: "cutsTrimmed" }
    );
    if (didSplit) this.undoStack.pop();
    return still.id;
  }

  /**
   * Detach audio: move a video clip's sound to its own clip on an audio track (A1 for the main video)
   * and mute the picture's own audio. `audioMediaId` is the media id the new audio clip plays from.
   */
  detachAudio(clipId, audioMediaId) {
    const found = this.findItem(clipId);
    if (!found || found.kind !== "video" || found.item.muteAudio || found.item.freeze) return null;
    let newId = null;
    this.commit(
      (edl) => {
        const c = edl.videoClips.find((x) => x.id === clipId);
        if (!c) return;
        const track = c.track === "V1" ? "A1" : "A2";
        newId = nextId("aclip");
        edl.audioClips.push({
          id: newId,
          mediaId: audioMediaId || c.mediaId,
          name: `${c.name} (audio)`,
          sourcePath: c.sourcePath,
          playbackUrl: c.playbackUrl,
          track,
          role: "dialogue",
          startSec: c.startSec,
          endSec: c.endSec,
          timelineStartSec: c.timelineStartSec || 0,
          speed: c.speed || 1,
          gainDb: Number(c.gainDb) || 0,
          mute: false,
          peaks: c.peaks || [],
          userLocked: true,
          fadeInSec: Number(c.fadeInSec) || 0,
          fadeOutSec: Number(c.fadeOutSec) || 0,
          preservePitch: c.preservePitch !== false
        });
        c.muteAudio = true;
        c.userLocked = true;
      },
      { reason: "detach-audio", trackManualAction: "audioEdits" }
    );
    return newId;
  }

  /** Trim (and fade out) music / ambience clips that run past the end of the video. Returns how many changed. */
  fitMusicToVideo(fadeOutSec = 1.5) {
    const videoEnd = this.edl.videoClips.reduce((m, c) => Math.max(m, (c.timelineStartSec || 0) + clipTimelineDur(c)), 0);
    if (videoEnd <= 0) return 0;
    let changed = 0;
    this.commit(
      (edl) => {
        edl.audioClips = edl.audioClips.filter((a) => {
          const role = edl.tracks[a.track]?.role || a.role;
          if (role === "dialogue") return true;
          const t0 = a.timelineStartSec || 0;
          if (t0 >= videoEnd - 0.05) {
            changed += 1;
            return false;
          }
          const end = t0 + clipTimelineDur(a);
          if (end > videoEnd + 0.01) {
            const speed = Math.max(0.25, a.speed || 1);
            a.endSec = Math.round((a.startSec + (videoEnd - t0) * speed) * 1000) / 1000;
            a.fadeOutSec = Math.min(fadeOutSec, (videoEnd - t0) / 2);
            changed += 1;
          }
          return true;
        });
      },
      { reason: "fit-music", trackManualAction: "audioEdits" }
    );
    return changed;
  }

  /** Add a marker at `t` (seconds). An existing marker within 0.05s is reused. Returns its id. */
  addMarker(t, label = "") {
    const at = Math.max(0, Math.round(Number(t) * 1000) / 1000);
    const near = (this.edl.markers || []).find((m) => Math.abs(m.t - at) < 0.05);
    if (near) return near.id;
    const id = nextId("mk");
    this.commit(
      (edl) => {
        edl.markers = [...(edl.markers || []), { id, t: at, label: String(label || "") }].sort((a, b) => a.t - b.t);
      },
      { reason: "marker-add" }
    );
    return id;
  }

  updateMarker(id, patch) {
    this.commit(
      (edl) => {
        const m = (edl.markers || []).find((x) => x.id === id);
        if (!m) return;
        if (patch.label !== undefined) m.label = String(patch.label).slice(0, 80);
        if (patch.t !== undefined && Number.isFinite(Number(patch.t))) m.t = Math.max(0, Math.round(Number(patch.t) * 1000) / 1000);
        edl.markers.sort((a, b) => a.t - b.t);
      },
      { reason: "marker-edit" }
    );
  }

  removeMarker(id) {
    this.commit(
      (edl) => {
        edl.markers = (edl.markers || []).filter((m) => m.id !== id);
      },
      { reason: "marker-remove" }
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


  // ------------------------------------------------------------ pro edit engine (2.3)

  isTrackLocked(track) {
    return Boolean(this.edl.tracks?.[track]?.locked);
  }

  /** True when the clip sits on a locked track (captions and graphics are never locked). */
  isItemLocked(itemId) {
    const f = this.findItem(itemId);
    return Boolean(f && (f.kind === "video" || f.kind === "audio") && this.isTrackLocked(f.item.track));
  }

  /** Snap seconds to this project's frame grid. */
  frame(sec) {
    return snapToFrame(sec, this.edl.fps);
  }

  /**
   * Overwrite edit: after clip `clipId` was moved / trimmed / pasted onto an overlay or audio track,
   * cut away whatever it now covers on that track (trim, split around it, or remove), the way pro
   * editors do. V1 is magnetic and never overlaps. Works on `edl` (pass the draft inside a commit).
   */
  resolveOverlaps(clipId, edl = this.edl) {
    for (const key of ["videoClips", "audioClips"]) {
      const winner = edl[key].find((c) => c.id === clipId);
      if (!winner) continue;
      if (winner.track === "V1") return 0;
      const before = edl[key].length;
      edl[key] = carveTrack(edl[key], winner, key === "videoClips" ? "vclip" : "aclip");
      return Math.abs(edl[key].length - before);
    }
    return 0;
  }

  /** Move a clip to another track of the same kind at `timelineStartSec` (one Undo step). */
  moveClip(clipId, { track, timelineStartSec } = {}) {
    const f = this.findItem(clipId);
    if (!f || (f.kind !== "video" && f.kind !== "audio")) return false;
    const allowed = f.kind === "video" ? VIDEO_TRACKS : AUDIO_TRACKS;
    const to = track && allowed.includes(track) ? track : f.item.track;
    if (this.isTrackLocked(f.item.track) || this.isTrackLocked(to)) return false;
    this.commit(
      (edl) => {
        const c = this.findItem(clipId, edl)?.item;
        if (!c) return;
        c.track = to;
        if (Number.isFinite(Number(timelineStartSec))) c.timelineStartSec = Math.round(this.frame(timelineStartSec) * 1000) / 1000;
        c.userLocked = true;
        if (to === "V1") {
          c.transition = desktopTransition(c.transition);
        }
        this.resolveOverlaps(clipId, edl);
      },
      { reason: "move-clip", trackManualAction: "cutsTrimmed" }
    );
    return true;
  }

  /**
   * Roll edit: move the cut between two touching clips by `deltaSec` (timeline seconds) — the left
   * clip's out point and the right clip's in point change together, total length stays the same.
   * Returns the delta actually applied (clamped to media and minimum-length limits).
   */
  rollEdit(leftId, rightId, deltaSec, mediaDurOf = () => Infinity) {
    let applied = 0;
    this.commit(
      (edl) => {
        applied = rollInPlace(edl, leftId, rightId, deltaSec, mediaDurOf);
      },
      { reason: "roll-edit", trackManualAction: "cutsTrimmed" }
    );
    if (!applied) this._dropNoopStep();
    return applied;
  }

  /**
   * Slide edit on V1: move a clip earlier / later between its neighbours without changing its own
   * content or the program length (the left neighbour's out and right neighbour's in absorb it).
   */
  slideClip(clipId, deltaSec, mediaDurOf = () => Infinity) {
    let applied = 0;
    this.commit(
      (edl) => {
        applied = slideInPlace(edl, clipId, deltaSec, mediaDurOf);
      },
      { reason: "slide-edit", trackManualAction: "cutsTrimmed" }
    );
    if (!applied) this._dropNoopStep();
    return applied;
  }

  /**
   * Nudge items by whole frames (Alt+← / Alt+→). Overlay/audio clips, captions and graphics move;
   * a V1 clip slides between its neighbours. Locked tracks are skipped. Returns how many moved.
   */
  nudgeItems(itemIds, frames, mediaDurOf = () => Infinity) {
    const fps = Math.max(1, Number(this.edl.fps) || 30);
    const delta = (Number(frames) || 0) / fps;
    if (!delta || !Array.isArray(itemIds) || !itemIds.length) return 0;
    let moved = 0;
    this.commit(
      (edl) => {
        for (const id of itemIds) {
          const f = this.findItem(id, edl);
          if (!f) continue;
          const { kind, item } = f;
          if (kind === "caption" || kind === "graphic") {
            const d = Math.max(-(Number(item.startSec) || 0), delta);
            if (!d) continue;
            item.startSec = Math.round(((Number(item.startSec) || 0) + d) * 1000) / 1000;
            item.endSec = Math.round(((Number(item.endSec) || 0) + d) * 1000) / 1000;
            if (Array.isArray(item.words)) {
              for (const w of item.words) {
                if (Number.isFinite(Number(w.startSec))) w.startSec = Math.round((Number(w.startSec) + d) * 1000) / 1000;
                if (Number.isFinite(Number(w.endSec))) w.endSec = Math.round((Number(w.endSec) + d) * 1000) / 1000;
              }
            }
            moved += 1;
            continue;
          }
          if (this.isTrackLocked(item.track)) continue;
          if (item.track === "V1") {
            if (slideInPlace(edl, id, delta, mediaDurOf)) moved += 1;
            continue;
          }
          const t0 = Number(item.timelineStartSec) || 0;
          const next = Math.max(0, t0 + delta);
          if (Math.abs(next - t0) < 1e-6) continue;
          item.timelineStartSec = Math.round(next * 1000) / 1000;
          item.userLocked = true;
          this.resolveOverlaps(id, edl);
          moved += 1;
        }
      },
      { reason: "nudge", trackManualAction: "cutsTrimmed", coalesce: "nudge" }
    );
    if (!moved) this._dropNoopStep();
    return moved;
  }

  /**
   * Split every unlocked clip under the playhead on all tracks (Ctrl+Shift+K) as one Undo step.
   * Returns the ids of the new right-hand pieces.
   */
  splitAllAt(timelineSec) {
    const t = this.frame(timelineSec);
    const targets = [...this.edl.videoClips, ...this.edl.audioClips]
      .filter((c) => !this.isTrackLocked(c.track))
      .filter((c) => {
        const t0 = Number(c.timelineStartSec) || 0;
        return t > t0 + 0.12 && t < t0 + clipTimelineDur(c) - 0.12;
      })
      .map((c) => c.id);
    if (!targets.length) return [];
    const depth = this.undoStack.length;
    const ids = [];
    for (const id of targets) {
      const r = this.bladeSplitClip(id, t);
      if (r) ids.push(r);
    }
    // Keep only the first snapshot so one Undo restores every track
    if (this.undoStack.length > depth + 1) this.undoStack.length = depth + 1;
    return ids;
  }

  /**
   * Belvoid Edit Ops v1 (Copilot / CLI / MCP): validate a plan, then apply ALL its steps as ONE
   * Undo step. Returns `{ok, validation, report}`; nothing changes when validation fails.
   * `ctx` is passed to edit-ops (media pool, applyTemplate, allowUnresolved ...).
   */
  applyEditPlan(plan, ctx = {}, { reason = "copilot-apply" } = {}) {
    const validation = validatePlan(this.edl, plan, ctx);
    if (!validation.ok) return { ok: false, validation, report: null };
    let report = null;
    this.commit(
      (edl) => {
        report = applyPlanInPlace(edl, plan, { ...ctx, _skipValidate: true });
      },
      { reason, trackManualAction: null }
    );
    return { ok: true, validation, report };
  }

  /** Remove the Undo step a commit just pushed when that commit turned out to change nothing. */
  _dropNoopStep() {
    if (this.undoStack.length) this.undoStack.pop();
    this._coalesce = null;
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
          const prevFxByMedia = new Map(prevV1.map((c) => [c.mediaId, { bgRemoval: Boolean(c.bgRemoval), faceMask: Boolean(c.faceMask), bgKey: normalizeBgKey(c.bgKey) }]));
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
              ...(prevFx.bgKey ? { bgKey: { ...prevFx.bgKey } } : {}),
              peaks: media.peaks || [],
              transition: desktopTransition(cut.transition),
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
      voiceDenoise: Math.max(0, Math.min(3, Math.round(Number(edl.voiceDenoise) || 0))),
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
        position: m.position || "center",
        bullets: Array.isArray(m.bullets) ? m.bullets.map((b) => String(b || "")).filter((b) => b.trim()).slice(0, 5) : [],
        fromValue: Number(m.fromValue) || 0,
        toValue: Number(m.toValue) || 0,
        prefix: String(m.prefix || ""),
        suffix: String(m.suffix || "")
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
          faceMask: Boolean(c.faceMask),
          flipH: Boolean(c.flipH),
          flipV: Boolean(c.flipV),
          fitMode: FIT_MODES.includes(c.fitMode) ? c.fitMode : "fill",
          freeze: Boolean(c.freeze),
          bgKey: normalizeBgKey(c.bgKey)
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


const EDGE_EPS = 0.001;
const MIN_CLIP_TL = 0.1;
const r3 = (n) => Math.round(Number(n) * 1000) / 1000;
const clipSpeed = (c) => Math.max(0.25, Number(c.speed) || 1);
const clipStartTl = (c) => Number(c.timelineStartSec) || 0;

/** Shift a clip's keyframes by `-cutTl` (keys before the new start are dropped). */
function shiftKeyframesForHeadTrim(clip, cutTl) {
  if (!clip.keyframes || typeof clip.keyframes !== "object") return;
  const out = {};
  for (const [prop, keys] of Object.entries(clip.keyframes)) {
    if (!Array.isArray(keys)) continue;
    const moved = keys.map((k) => ({ ...k, t: r3((Number(k.t) || 0) - cutTl) })).filter((k) => k.t >= -EDGE_EPS);
    if (moved.length) out[prop] = moved.map((k) => ({ ...k, t: Math.max(0, k.t) }));
  }
  clip.keyframes = out;
}

/**
 * Remove (`cutTl` > 0) or restore (`cutTl` < 0) timeline seconds at the head of a clip, keeping its
 * content in place on the timeline. Freeze clips keep their held frame and only get shorter/longer.
 */
export function trimClipHead(clip, cutTl) {
  const speed = clipSpeed(clip);
  if (clip.freeze) clip.endSec = r3(clip.endSec - cutTl * speed);
  else clip.startSec = r3(clip.startSec + cutTl * speed);
  clip.timelineStartSec = r3(clipStartTl(clip) + cutTl);
  if (cutTl) shiftKeyframesForHeadTrim(clip, cutTl);
  clip.fadeInSec = Math.min(Number(clip.fadeInSec) || 0, clipTimelineDur(clip) / 2);
}

/** Make a clip `keepTl` timeline seconds long by moving its out point. */
export function trimClipTail(clip, keepTl) {
  const speed = clipSpeed(clip);
  clip.endSec = r3(clip.startSec + Math.max(MIN_CLIP_TL / 2, keepTl) * speed);
  clip.fadeOutSec = Math.min(Number(clip.fadeOutSec) || 0, clipTimelineDur(clip) / 2);
}

/** Cut whatever `winner` covers on its own track out of the other clips of `list` (overwrite edit). */
export function carveTrack(list, winner, idPrefix = "clip") {
  const a = clipStartTl(winner);
  const b = a + clipTimelineDur(winner);
  const out = [];
  for (const c of list) {
    if (c === winner || c.id === winner.id || c.track !== winner.track) {
      out.push(c);
      continue;
    }
    const s = clipStartTl(c);
    const e = s + clipTimelineDur(c);
    if (e <= a + EDGE_EPS || s >= b - EDGE_EPS) {
      out.push(c);
      continue;
    }
    if (s >= a - EDGE_EPS && e <= b + EDGE_EPS) continue; // fully covered: removed
    if (s < a && e > b) {
      const right = cloneEdlForHistory(c);
      right.id = nextId(idPrefix);
      trimClipTail(c, a - s);
      c.fadeOutSec = 0;
      trimClipHead(right, b - s);
      right.fadeInSec = 0;
      if (right.transition !== undefined) right.transition = "cut";
      out.push(c, right);
      continue;
    }
    if (s < a) trimClipTail(c, a - s);
    else trimClipHead(c, b - s);
    out.push(c);
  }
  return out;
}

function findClipIn(edl, id) {
  return edl.videoClips.find((c) => c.id === id) || edl.audioClips.find((c) => c.id === id) || null;
}

/** Allowed timeline-delta range for extending `clip`'s tail by d (d>0 grows it). */
function tailLimits(clip, mediaDur) {
  const speed = clipSpeed(clip);
  const min = -(clipTimelineDur(clip) - MIN_CLIP_TL);
  const max = clip.freeze || !Number.isFinite(mediaDur) ? 3600 : (mediaDur - clip.endSec) / speed;
  return [Math.min(0, min), Math.max(0, max)];
}

/** Allowed timeline-delta range for trimming `clip`'s head by d (d>0 shortens, d<0 reveals earlier source). */
function headLimits(clip) {
  const speed = clipSpeed(clip);
  const max = clipTimelineDur(clip) - MIN_CLIP_TL;
  const min = clip.freeze ? -3600 : -(Number(clip.startSec) || 0) / speed;
  return [Math.min(0, min), Math.max(0, max)];
}

const clampTo = (v, [lo, hi]) => Math.max(lo, Math.min(hi, v));

export function rollInPlace(edl, leftId, rightId, deltaSec, mediaDurOf = () => Infinity) {
  const left = findClipIn(edl, leftId);
  const right = findClipIn(edl, rightId);
  if (!left || !right || left.track !== right.track) return 0;
  if (edl.tracks?.[left.track]?.locked) return 0;
  const leftEnd = clipStartTl(left) + clipTimelineDur(left);
  if (Math.abs(leftEnd - clipStartTl(right)) > 0.02) return 0; // only touching clips roll
  const [tl0, tl1] = tailLimits(left, Number(mediaDurOf(left)));
  const [hl0, hl1] = headLimits(right);
  const d = clampTo(clampTo(Number(deltaSec) || 0, [tl0, tl1]), [hl0, hl1]);
  if (Math.abs(d) < 1e-4) return 0;
  trimClipTail(left, clipTimelineDur(left) + d);
  trimClipHead(right, d);
  left.userLocked = true;
  right.userLocked = true;
  return r3(d);
}

export function slideInPlace(edl, clipId, deltaSec, mediaDurOf = () => Infinity) {
  const clip = findClipIn(edl, clipId);
  if (!clip || clip.track !== "V1" || edl.tracks?.V1?.locked) return 0;
  const v1 = edl.videoClips.filter((c) => c.track === "V1").sort((a, b) => clipStartTl(a) - clipStartTl(b));
  const i = v1.findIndex((c) => c.id === clipId);
  const prev = v1[i - 1];
  const next = v1[i + 1];
  if (!prev || !next) return 0; // the first / last clip has nothing to slide against
  let d = Number(deltaSec) || 0;
  d = clampTo(d, tailLimits(prev, Number(mediaDurOf(prev))));
  d = clampTo(d, headLimits(next));
  if (Math.abs(d) < 1e-4) return 0;
  trimClipTail(prev, clipTimelineDur(prev) + d);
  trimClipHead(next, d);
  clip.timelineStartSec = r3(clipStartTl(clip) + d);
  prev.userLocked = true;
  next.userLocked = true;
  clip.userLocked = true;
  return r3(d);
}
