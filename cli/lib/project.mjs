/**
 * Belvoid project files (`.belvoid`, format "belvoid-project", schema 1) for the CLI and MCP
 * server. Uses the desktop app's own EdlStore, so a project made or edited here opens in
 * Belvoid Studio exactly as if it had been edited by hand, and renders through the same
 * `toRustRenderPayload` the app's Export button uses.
 */
import { promises as fs, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { EdlStore, normalizeEdl, ASPECT_PRESETS, nextId } from "../../desktop/edl-store.js";
import { runEngine } from "./engine.mjs";

export const PROJECT_FORMAT = "belvoid-project";
export const PROJECT_SCHEMA = 1;
export const CLI_VERSION = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;

const IMAGE_EXT = /\.(png|jpe?g|webp|bmp|gif)$/i;
const AUDIO_EXT = /\.(mp3|wav|m4a|aac|ogg|flac|opus)$/i;
const round3 = (n) => Math.round(Number(n) * 1000) / 1000;

export function classifyKind(file, probe = {}) {
  if (IMAGE_EXT.test(file) || probe.isImage) return "image";
  if (AUDIO_EXT.test(file) || (probe.hasAudio && !probe.hasVideo)) return "audio";
  return "video";
}

/** Shape of the first video decides the canvas when the caller doesn't pick one. */
export function aspectForSize(w, h) {
  if (!(w > 0 && h > 0)) return "9:16";
  const r = w / h;
  if (r > 1.2) return "16:9";
  if (r < 0.7) return "9:16";
  if (r < 0.9) return "4:5";
  return "1:1";
}

/** Same rule as the app's getAspectDimensions: `res` is the frame's short side. */
export function aspectDimensions(aspect, res = 1080) {
  const h = Number(res) || 1080;
  const even = (n) => Math.round(n / 2) * 2;
  if (aspect === "16:9") return { width: even((h * 16) / 9), height: h };
  if (aspect === "1:1") return { width: h, height: h };
  if (aspect === "4:5") return { width: h, height: even((h * 5) / 4) };
  return { width: h, height: even((h * 16) / 9) };
}

export async function readProject(file) {
  const abs = path.resolve(file);
  let text;
  try {
    text = await fs.readFile(abs, "utf8");
  } catch (e) {
    throw new Error(`Could not open the project ${abs}: ${e.code === "ENOENT" ? "file not found" : e.message}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (e) {
    throw new Error(`Not a valid project file (${e.message}).`);
  }
  if (parsed?.format !== PROJECT_FORMAT || !parsed.edl) throw new Error("This file is not a Belvoid Studio project.");
  return { file: abs, doc: parsed, edl: normalizeEdl(parsed.edl), media: Array.isArray(parsed.media) ? parsed.media : [] };
}

async function atomicWrite(target, text) {
  const tmp = `${target}.tmp-${process.pid}`;
  await fs.writeFile(tmp, text, "utf8");
  await fs.rename(tmp, target);
}

/** Save like the app: JSON with media list, previous good save kept as `<name>.belvoid.bak`. */
export async function writeProject(file, { edl, media, doc = {} }) {
  let target = path.resolve(file);
  if (!/\.belvoid$/i.test(target)) target += ".belvoid";
  const cleanEdl = JSON.parse(JSON.stringify(edl));
  for (const c of [...cleanEdl.videoClips, ...cleanEdl.audioClips]) {
    delete c.peaks;
    delete c.playbackUrl;
  }
  const text = JSON.stringify({
    format: PROJECT_FORMAT,
    schema: PROJECT_SCHEMA,
    app: "Belvoid CLI",
    appVersion: CLI_VERSION,
    savedAt: new Date().toISOString(),
    edl: cleanEdl,
    media,
    ui: doc.ui || { pxPerSec: 60, playheadSec: 0, uiMode: "pro" }
  });
  if (text.length > 64 * 1024 * 1024) throw new Error("Project is larger than 64 MB; refusing to save.");
  await fs.mkdir(path.dirname(target), { recursive: true });
  if (existsSync(target)) {
    try {
      const prev = await fs.readFile(target, "utf8");
      if (JSON.parse(prev)?.format === PROJECT_FORMAT) await atomicWrite(`${target}.bak`, prev);
    } catch {
      /* an unreadable old file is simply replaced */
    }
  }
  await atomicWrite(target, text);
  return target;
}

export async function probeMedia(file) {
  return runEngine(["probe", path.resolve(file)]);
}

/** One media-pool entry, the same fields the app saves. */
export async function mediaEntry(file, { id = null } = {}) {
  const abs = path.resolve(file);
  if (!existsSync(abs)) throw new Error(`Media file not found: ${abs}`);
  const probe = await probeMedia(abs);
  const kind = classifyKind(abs, probe);
  return {
    id: id || nextId("media"),
    name: path.basename(abs),
    kind,
    sourcePath: abs,
    durationSec: round3(kind === "image" ? 5 : probe.durationSec || 0),
    width: probe.width || 0,
    height: probe.height || 0,
    hasAudio: kind !== "image" && Boolean(probe.hasAudio),
    licenseTag: "",
    attribution: "",
    peaks: [],
    fps: probe.fps || 0
  };
}

/** Make a new project from media files: videos and images in order on V1, audio on A3 (music). */
export async function createProject(files, { aspect = "", title = "" } = {}) {
  if (!files.length) throw new Error("Give at least one video, image or audio file.");
  const media = [];
  for (const f of files) media.push(await mediaEntry(f));
  const store = new EdlStore();
  const firstVisual = media.find((m) => m.kind === "video") || media.find((m) => m.kind === "image");
  const ar = ASPECT_PRESETS[aspect] ? aspect : aspectForSize(firstVisual?.width, firstVisual?.height);
  store.commit((d) => {
    d.projectTitle = title || path.basename(files[0]).replace(/\.[^.]+$/, "") || "Untitled Belvoid Cut";
    d.aspectRatio = ar;
    d.width = ASPECT_PRESETS[ar].width;
    d.height = ASPECT_PRESETS[ar].height;
  });
  for (const m of media) {
    store.addMediaToTimeline({ ...m, durationProbed: true }, m.kind === "audio" ? "A3" : "V1");
  }
  return { edl: normalizeEdl(store.edl), media };
}

/** Add more media to an existing project (appended on V1 / A3, or a given track). */
export async function addMedia(proj, files, { track = null } = {}) {
  const store = new EdlStore();
  store.edl = proj.edl;
  const added = [];
  for (const f of files) {
    const m = await mediaEntry(f);
    proj.media.push(m);
    const clipId = store.addMediaToTimeline({ ...m, durationProbed: true }, track || (m.kind === "audio" ? "A3" : "V1"));
    added.push({ mediaId: m.id, clipId, name: m.name, kind: m.kind, durationSec: m.durationSec });
  }
  proj.edl = store.edl;
  return added;
}

export function totalDuration(edl) {
  const store = new EdlStore();
  store.edl = edl;
  return store.getTotalDuration();
}

/** Length of the exported video: the app's renderer ends with the last V1 clip. */
export function renderLength(edl) {
  let end = 0;
  for (const c of edl.videoClips) {
    if (c.track !== "V1") continue;
    end = Math.max(end, (Number(c.timelineStartSec) || 0) + (c.endSec - c.startSec) / Math.max(0.25, c.speed || 1));
  }
  return round3(end || totalDuration(edl));
}

/** Compact, agent-friendly description of a project (ids, times, what is on each track). */
export function projectSummary(proj) {
  const { edl, media } = proj;
  const clip = (c, audio) => ({
    id: c.id,
    track: c.track,
    mediaId: c.mediaId,
    name: c.name || path.basename(c.sourcePath || ""),
    timelineStartSec: round3(c.timelineStartSec || 0),
    timelineEndSec: round3((c.timelineStartSec || 0) + (c.endSec - c.startSec) / Math.max(0.25, c.speed || 1)),
    sourceStartSec: round3(c.startSec),
    sourceEndSec: round3(c.endSec),
    ...(c.speed && c.speed !== 1 ? { speed: c.speed } : {}),
    ...(audio ? { role: c.role, gainDb: c.gainDb || 0 } : { ...(c.fitMode && c.fitMode !== "fill" ? { fitMode: c.fitMode } : {}), ...(c.freeze ? { freeze: true } : {}), ...(c.muteAudio ? { muteAudio: true } : {}) })
  });
  const transcripts = edl.transcripts || {};
  return {
    file: proj.file || "",
    title: edl.projectTitle,
    aspectRatio: edl.aspectRatio,
    width: edl.width,
    height: edl.height,
    fps: edl.fps,
    durationSec: totalDuration(edl),
    exportLengthSec: renderLength(edl),
    look: { colorGrade: edl.colorGrade, colorAdjust: edl.colorAdjust },
    audio: { targetLufs: edl.targetLufs, loudnorm: edl.enableLoudnorm, musicDuckingDb: edl.musicDuckingDb, noiseGate: Boolean(edl.noiseGate), deHum: Boolean(edl.deHum) },
    media: media.map((m) => ({ id: m.id, name: m.name, kind: m.kind, durationSec: m.durationSec, width: m.width, height: m.height, hasAudio: m.hasAudio, sourcePath: m.sourcePath, transcribed: Boolean(transcripts[m.id]?.words?.length) })),
    videoClips: [...edl.videoClips].sort((a, b) => (a.track > b.track ? 1 : a.track < b.track ? -1 : a.timelineStartSec - b.timelineStartSec)).map((c) => clip(c, false)),
    audioClips: [...edl.audioClips].sort((a, b) => a.timelineStartSec - b.timelineStartSec).map((c) => clip(c, true)),
    captions: { count: edl.captions.length, burnIn: edl.burnCaptions !== false, preset: edl.captionStyle?.preset || "", first: edl.captions.slice(0, 3).map((c) => ({ startSec: c.startSec, endSec: c.endSec, text: c.text })) },
    motionGraphics: (edl.motionGraphics || []).map((m) => ({ id: m.id, type: m.type, text: m.text, startSec: m.startSec, endSec: m.endSec })),
    markers: edl.markers || [],
    lockedTracks: Object.entries(edl.tracks || {}).filter(([, t]) => t?.locked).map(([k]) => k)
  };
}

/** Change the canvas shape the way the app's aspect picker does. */
export function setAspect(edl, aspect) {
  if (!ASPECT_PRESETS[aspect]) throw new Error(`Unknown aspect ${aspect}. Use one of ${Object.keys(ASPECT_PRESETS).join(", ")}.`);
  const dims = aspectDimensions(aspect, 1080);
  edl.aspectRatio = aspect;
  edl.width = dims.width;
  edl.height = dims.height;
  return edl;
}

/** The exact JSON the app's Export button sends to the renderer. */
export function renderPayload(edl, { width, height, fps, videoBitrateKbps = 0, burnCaptions } = {}) {
  const store = new EdlStore();
  store.edl = edl;
  return store.toRustRenderPayload({ width, height, fps, videoBitrateKbps, ...(burnCaptions === undefined ? {} : { burnCaptions }) });
}

/** media id -> source duration, for validators. */
export function mediaDurations(proj) {
  const byId = new Map(proj.media.map((m) => [m.id, Number(m.durationSec) || Infinity]));
  const byPath = new Map(proj.media.map((m) => [m.sourcePath, Number(m.durationSec) || Infinity]));
  return (key) => byId.get(key) ?? byPath.get(key) ?? Infinity;
}
