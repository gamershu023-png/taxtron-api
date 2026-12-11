/**
 * Belvoid Studio — Copilot core (`desktop/copilot-core.js`)
 *
 * Pure logic for the Copilot panel, testable in Node:
 *  - recipe chips and the credit estimate shown before anything is spent
 *  - the read-only "look" tools the server's agent loop asks the app to run
 *  - plan normalisation, a fallback Edit Ops applier/validator (used only until the shared
 *    `edit-ops.js` from Edit Ops v1 is present), and the preview diff (red removed / gold added)
 *
 * Nothing here touches the real edit store: every edit runs on a deep copy.
 */

import { EdlStore, normalizeEdl, nextId, cloneEdlForHistory } from "./edl-store.js";
import { timelineWords, findFillerIndexes, removalRangesForWords, pauseRanges, keepRangesFromRemovals, buildCaptions, transcriptText } from "./transcript-core.js";
import { peakSilenceRanges } from "./silence-remover.js";
import { LOOK_PRESETS } from "./color-fx.js";
import { CAPTION_PRESETS } from "./captions-engine.js";
import { MG_TEMPLATES } from "./transitions-mg.js";

const round3 = (v) => Math.round((Number(v) || 0) * 1000) / 1000;
const clipSpeed = (c) => Math.max(0.25, Number(c?.speed) || 1);
const clipDur = (c) => Math.max(0.05, (c.endSec - c.startSec) / clipSpeed(c));

// ---------------------------------------------------------------- prices and modes

/** Mirrors the server (task "copilot"): quick = Haiku (free, 100/day), plan = Sonnet, pro = Opus. */
export const COPILOT_MODES = Object.freeze({
  quick: { label: "Quick", credits: 0, model: "Claude Haiku 5.5", note: "free, up to 100 a day" },
  plan: { label: "Plan", credits: 20, model: "Claude Sonnet 5.5", note: "20 credits" },
  pro: { label: "Pro plan", credits: 60, model: "Claude Opus 5.5", note: "60 credits, for long videos and many outputs" }
});

/** One-tap recipes (the same recipes ship as skills for Claude Code / Antigravity). */
export const RECIPES = Object.freeze([
  {
    id: "shorts",
    label: "Make Shorts",
    hint: "शॉर्ट्स बनाओ",
    mode: "plan",
    needsTranscript: true,
    prompt: "Make 3 Shorts from this video: find the best self-contained moments (20 to 60 seconds each, strong hook), reframe to 9:16 and add word-pop captions."
  },
  {
    id: "clean",
    label: "Clean my video",
    hint: "वीडियो साफ़ करो",
    mode: "plan",
    needsTranscript: true,
    prompt: "Clean up my talking-head video: remove long pauses and filler words (um, uh), keep every sentence that has content, and add a light clean look."
  },
  {
    id: "hinglish",
    label: "Hinglish captions",
    hint: "Hinglish captions",
    mode: "quick",
    needsTranscript: true,
    prompt: "Add Hinglish captions (Roman script) in the Creator Pop style, timed to the voice."
  },
  {
    id: "festival",
    label: "Festival offer",
    hint: "त्योहार ऑफ़र",
    mode: "plan",
    needsTranscript: false,
    prompt: "Make a festival offer video for my shop: pick a festival template, write a short offer title and a closing call to action."
  }
]);

const QUICK_RX =
  /^(.{0,12})(caption|captions|subtitle|look|colou?r|speed|title|cut the (first|last)|remove the (first|last)|trim|mute|louder|quieter|marker|chapter|sticker|b&w|black and white|warm|cool)/i;

/** Guess the cheapest mode that fits a free-text request. The server has the final say. */
export function guessMode(request, { pro = false } = {}) {
  if (pro) return "pro";
  const t = String(request || "").trim();
  if (t.length <= 80 && QUICK_RX.test(t) && !/\b(shorts?|reels?|clips|podcast|story|best moments)\b/i.test(t)) return "quick";
  return "plan";
}

/** Minutes of V1 speech that still need a transcript (1 credit per started minute, as AI Studio). */
export function transcriptMinutesNeeded(edl, mediaPool, transcripts = {}) {
  const seen = new Set();
  let sec = 0;
  for (const c of edl?.videoClips || []) {
    if (c.track !== "V1" || seen.has(c.mediaId)) continue;
    seen.add(c.mediaId);
    const m = mediaPool?.get?.(c.mediaId) || mediaPool?.[c.mediaId];
    if (!m || m.kind === "image" || m.hasAudio === false) continue;
    if (transcripts?.[c.mediaId]) continue;
    sec += Number(m.durationSec || m.duration) || c.endSec || 0;
  }
  return sec > 0 ? Math.ceil(sec / 60) : 0;
}

/**
 * The estimate shown under Send. `server` is the reply of action "estimate" when we have it.
 * Returns { credits, planCredits, transcriptCredits, free, text }.
 */
export function estimateCredits({ mode = "plan", transcriptMinutes = 0, server = null, firstPlanFree = false } = {}) {
  const m = COPILOT_MODES[mode] || COPILOT_MODES.plan;
  const free = Boolean(server ? server.free : firstPlanFree && mode === "plan");
  const planCredits = free ? 0 : Number.isFinite(Number(server?.credits)) ? Number(server.credits) : m.credits;
  const transcriptCredits = Math.max(0, Math.ceil(transcriptMinutes));
  const credits = planCredits + transcriptCredits;
  const parts = [];
  if (free && mode === "plan") parts.push("your first plan is free");
  else if (mode === "quick") parts.push("quick command, free");
  else parts.push(`${planCredits} for the plan`);
  if (transcriptCredits) parts.push(`${transcriptCredits} to listen to ${transcriptMinutes} min of speech`);
  const head = credits === 0 ? "Free" : `About ${credits} credit${credits === 1 ? "" : "s"}`;
  return { credits, planCredits, transcriptCredits, free, mode, text: `${head} · ${parts.join(" + ")}` };
}

// ---------------------------------------------------------------- look tools

function trackOf(c) {
  return c.track || "V1";
}

/** Compact project snapshot for the model (get_project). Small enough to send every run. */
export function projectSummary(edl, mediaPool, transcripts = {}) {
  const pool = (id) => mediaPool?.get?.(id) || mediaPool?.[id] || null;
  const clipRow = (c, kind) => ({
    id: c.id,
    kind,
    track: trackOf(c),
    mediaId: c.mediaId,
    name: pool(c.mediaId)?.name || c.mediaId,
    timelineStartSec: round3(c.timelineStartSec),
    durationSec: round3(clipDur(c)),
    sourceInSec: round3(c.startSec),
    sourceOutSec: round3(c.endSec),
    ...(clipSpeed(c) !== 1 ? { speed: clipSpeed(c) } : {}),
    ...(c.freeze ? { freeze: true } : {}),
    ...(c.muteAudio ? { muted: true } : {})
  });
  const total = Math.max(
    0,
    ...[...(edl.videoClips || []), ...(edl.audioClips || [])].map((c) => (Number(c.timelineStartSec) || 0) + clipDur(c))
  );
  const media = new Map();
  for (const c of [...(edl.videoClips || []), ...(edl.audioClips || [])]) {
    const m = pool(c.mediaId);
    if (m && !media.has(c.mediaId)) media.set(c.mediaId, { id: c.mediaId, name: m.name, kind: m.kind, durationSec: round3(m.durationSec || m.duration), transcribed: Boolean(transcripts?.[c.mediaId]) });
  }
  return {
    title: edl.projectTitle || "Untitled",
    aspectRatio: edl.aspectRatio,
    fps: edl.fps,
    durationSec: round3(total),
    lockedTracks: Object.entries(edl.tracks || {}).filter(([, t]) => t?.locked).map(([k]) => k),
    media: [...media.values()],
    videoClips: (edl.videoClips || []).map((c) => clipRow(c, "video")),
    audioClips: (edl.audioClips || []).map((c) => clipRow(c, "audio")),
    captions: { count: (edl.captions || []).length, style: edl.captionStyle?.preset || "classic", burnIn: edl.burnCaptions !== false },
    graphics: (edl.motionGraphics || []).map((g) => ({ id: g.id, type: g.type, text: g.text, startSec: round3(g.startSec), endSec: round3(g.endSec) })),
    look: edl.colorGrade || "none",
    markers: (edl.markers || []).map((m) => ({ t: round3(m.t), label: m.label }))
  };
}

/** get_transcript: timeline-timed words as compact text, optionally one clip / a window. */
export function transcriptForTool(edl, transcripts, { clipId = null, fromSec = 0, toSec = Infinity, maxChars = 60000 } = {}) {
  let words = timelineWords(edl, transcripts);
  if (clipId) words = words.filter((w) => w.clipId === clipId);
  words = words.filter((w) => w.te > (Number(fromSec) || 0) && w.ts < (Number.isFinite(Number(toSec)) ? Number(toSec) : Infinity));
  if (!words.length) return { words: 0, text: "", note: "No transcript for this range yet." };
  // [12.40] marks every few seconds so the model can quote exact timeline times.
  const parts = [];
  let lastStamp = -Infinity;
  for (const w of words) {
    if (w.ts - lastStamp >= 4) {
      parts.push(`[${w.ts.toFixed(2)}]`);
      lastStamp = w.ts;
    }
    parts.push(w.t);
  }
  let text = parts.join(" ");
  const truncated = text.length > maxChars;
  if (truncated) text = text.slice(0, maxChars);
  return { words: words.length, fromSec: words[0].ts, toSec: words[words.length - 1].te, truncated, text, plain: truncated ? undefined : transcriptText(words, { stampEverySec: 30 }).slice(0, 2000) };
}

/** find_silences: from word gaps when transcribed, else from waveform peaks. Timeline seconds. */
export function silencesForTool(edl, mediaPool, transcripts, { minSec = 0.7, clipId = null } = {}) {
  const min = Math.max(0.2, Number(minSec) || 0.7);
  const out = [];
  const words = timelineWords(edl, transcripts);
  const v1 = (edl.videoClips || []).filter((c) => c.track === "V1" && (!clipId || c.id === clipId));
  for (const clip of v1) {
    const t0 = Number(clip.timelineStartSec) || 0;
    const sp = clipSpeed(clip);
    const cw = words.filter((w) => w.clipId === clip.id);
    if (cw.length) {
      let prevEnd = t0;
      for (const w of cw) {
        if (w.ts - prevEnd >= min) out.push({ clipId: clip.id, startSec: round3(prevEnd), endSec: round3(w.ts), source: "transcript" });
        prevEnd = w.te;
      }
      const end = t0 + clipDur(clip);
      if (end - prevEnd >= min) out.push({ clipId: clip.id, startSec: round3(prevEnd), endSec: round3(end), source: "transcript" });
      continue;
    }
    const m = mediaPool?.get?.(clip.mediaId) || mediaPool?.[clip.mediaId];
    const dur = Number(m?.durationSec || m?.duration) || 0;
    for (const r of peakSilenceRanges(m?.peaks, dur, -38, min)) {
      const a = Math.max(r.startSec, clip.startSec);
      const b = Math.min(r.endSec, clip.endSec);
      if (b - a >= min) out.push({ clipId: clip.id, startSec: round3(t0 + (a - clip.startSec) / sp), endSec: round3(t0 + (b - clip.startSec) / sp), source: "waveform" });
    }
  }
  return { count: out.length, totalSec: round3(out.reduce((s, r) => s + r.endSec - r.startSec, 0)), silences: out.slice(0, 400) };
}

export function looksForTool() {
  return Object.entries(LOOK_PRESETS).map(([id, l]) => ({ id, label: l.label }));
}

export function captionStylesForTool() {
  return Object.entries(CAPTION_PRESETS).map(([id, p]) => ({ id, label: p.label }));
}

export function templatesForTool(data, { category = null } = {}) {
  const list = data?.TEMPLATES || [];
  return list
    .filter((t) => !category || t.category === category)
    .map((t) => ({ id: t.id, name: t.name || t.title, category: t.category, aspect: t.aspect || t.aspectRatio, fields: (t.fields || []).map((f) => f.key || f.id || f.name) }));
}

/** Read-only tools the server may ask for. Returns the tool output (JSON-able) or throws. */
export async function runLookTool(name, input = {}, ctx) {
  const { edl, mediaPool, transcripts = {} } = ctx;
  switch (name) {
    case "get_project":
      return { ...projectSummary(edl, mediaPool, transcripts), captionStyles: captionStylesForTool(), titleTypes: Object.keys(MG_TEMPLATES) };
    case "get_media_info": {
      const m = mediaPool?.get?.(input.mediaId) || mediaPool?.[input.mediaId];
      if (!m) throw new Error(`No media with id ${input.mediaId}.`);
      return { id: input.mediaId, name: m.name, kind: m.kind, durationSec: round3(m.durationSec || m.duration), width: m.width, height: m.height, fps: m.fps, hasAudio: m.hasAudio !== false, transcribed: Boolean(transcripts[input.mediaId]) };
    }
    case "get_transcript": {
      if (ctx.ensureTranscript && !timelineWords(edl, transcripts).length) {
        const ok = await ctx.ensureTranscript();
        if (ok) return transcriptForTool(ctx.edlNow(), ctx.transcriptsNow(), input);
      }
      return transcriptForTool(edl, transcripts, input);
    }
    case "find_silences":
      return silencesForTool(edl, mediaPool, transcripts, input);
    case "list_templates":
      return { templates: templatesForTool(ctx.templateData, input) };
    case "list_looks":
      return { looks: looksForTool() };
    case "list_stickers":
      return { stickers: (ctx.stickers || []).map((s) => ({ id: s.id, label: s.label, group: s.group })) };
    case "list_caption_styles":
      return { styles: captionStylesForTool() };
    default:
      throw new Error(`Unknown tool ${name}.`);
  }
}

// ---------------------------------------------------------------- plans

/** Make the server's plan safe to render: ids, text, reasons, ops, all steps ticked. */
export function normalizePlan(raw) {
  const p = raw && typeof raw === "object" ? raw : {};
  const steps = (Array.isArray(p.steps) ? p.steps : [])
    .slice(0, 60)
    .map((s, i) => ({
      id: String(s?.id || `s${i + 1}`),
      text: String(s?.text || s?.title || describeOp(s?.op) || `Step ${i + 1}`).slice(0, 300),
      reason: String(s?.reason || "").slice(0, 300),
      op: s?.op && typeof s.op === "object" ? s.op : null,
      enabled: s?.enabled !== false
    }));
  return {
    title: String(p.title || "Copilot plan").slice(0, 120),
    summary: String(p.summary || "").slice(0, 600),
    steps,
    warnings: (Array.isArray(p.warnings) ? p.warnings : []).map((w) => String(w).slice(0, 300)).slice(0, 10),
    results: Array.isArray(p.results) ? p.results.slice(0, 12) : []
  };
}

const fmtT = (s) => {
  const v = Math.max(0, Number(s) || 0);
  return `${Math.floor(v / 60)}:${(v % 60).toFixed(1).padStart(4, "0")}`;
};

/** Plain words for an op when the server sent none. */
export function describeOp(op) {
  if (!op || typeof op !== "object") return "";
  switch (op.op) {
    case "cut_range":
      return `Cut ${fmtT(op.startSec)} to ${fmtT(op.endSec)}`;
    case "keep_ranges":
      return `Keep ${(op.ranges || []).length} part${(op.ranges || []).length === 1 ? "" : "s"} of the video`;
    case "remove_fillers":
      return "Remove filler words (um, uh)";
    case "remove_pauses":
      return "Shorten long pauses";
    case "add_captions":
      return `Add captions${op.style ? ` (${op.style})` : ""}`;
    case "add_title":
      return `Add title "${op.text || ""}"`;
    case "set_look":
      return `Apply the ${LOOK_PRESETS[op.look]?.label || op.look} look`;
    case "add_chapters":
      return `Add ${(op.chapters || []).length} chapters`;
    default:
      return String(op.op || "").replace(/_/g, " ");
  }
}

// ---------------------------------------------------------------- fallback Edit Ops (v1 subset)

/** Timeline range [a,b) on V1 -> source removal ranges per clip. */
function v1RemovalsForTimelineRange(edl, a, b) {
  const byClip = {};
  for (const clip of edl.videoClips.filter((c) => c.track === "V1")) {
    const t0 = Number(clip.timelineStartSec) || 0;
    const t1 = t0 + clipDur(clip);
    const lo = Math.max(a, t0);
    const hi = Math.min(b, t1);
    if (hi - lo < 0.03) continue;
    const sp = clipSpeed(clip);
    (byClip[clip.id] ||= []).push([round3(clip.startSec + (lo - t0) * sp), round3(clip.startSec + (hi - t0) * sp)]);
  }
  return byClip;
}

function applyRemovals(tmp, byClip) {
  for (const [clipId, removals] of Object.entries(byClip)) {
    const clip = tmp.edl.videoClips.find((c) => c.id === clipId) || tmp.edl.audioClips.find((c) => c.id === clipId);
    if (!clip) continue;
    const keeps = keepRangesFromRemovals(clip, removals);
    if (!keeps.length) {
      tmp.edl.videoClips = tmp.edl.videoClips.filter((c) => c.id !== clipId);
      tmp.edl.audioClips = tmp.edl.audioClips.filter((c) => c.id !== clipId);
      tmp.compactMagneticV1();
    } else tmp.applyKeepRanges(clipId, keeps, { skipUndo: true });
  }
}

/** Apply several timeline-range cuts at once (latest first, so earlier times stay valid). */
function cutTimelineRanges(tmp, ranges) {
  const sorted = [...ranges].map(([a, b]) => [Math.min(a, b), Math.max(a, b)]).sort((x, y) => y[0] - x[0]);
  for (const [a, b] of sorted) applyRemovals(tmp, v1RemovalsForTimelineRange(tmp.edl, a, b));
}

function opsCtxWords(tmp, ctx) {
  return timelineWords(tmp.edl, { ...(ctx.transcripts || {}), ...(tmp.edl.transcripts || {}) });
}

function applyOneFallback(tmp, op, ctx) {
  switch (op.op) {
    case "cut_range":
      cutTimelineRanges(tmp, [[Number(op.startSec), Number(op.endSec)]]);
      return;
    case "keep_ranges": {
      const total = tmp.getTotalDuration();
      const keep = (op.ranges || []).map((r) => (Array.isArray(r) ? r : [r.startSec, r.endSec])).map(([a, b]) => [Number(a), Number(b)]).sort((x, y) => x[0] - y[0]);
      const cuts = [];
      let cur = 0;
      for (const [a, b] of keep) {
        if (a > cur + 0.03) cuts.push([cur, a]);
        cur = Math.max(cur, b);
      }
      if (total > cur + 0.03) cuts.push([cur, total]);
      cutTimelineRanges(tmp, cuts);
      return;
    }
    case "remove_fillers": {
      const words = opsCtxWords(tmp, ctx);
      const idx = findFillerIndexes(words, { soft: Boolean(op.soft) });
      applyRemovals(tmp, removalRangesForWords(words, idx, tmp.edl));
      return;
    }
    case "remove_pauses": {
      const words = opsCtxWords(tmp, ctx);
      applyRemovals(tmp, pauseRanges(words, tmp.edl, { minPauseSec: Number(op.minPauseSec) || 0.7, keepSec: Number(op.keepSec) || 0.3 }));
      return;
    }
    case "add_captions": {
      const words = opsCtxWords(tmp, ctx);
      const caps = buildCaptions(words, { aspectRatio: tmp.edl.aspectRatio });
      const preset = CAPTION_PRESETS[op.style] || null;
      const e = tmp.edl;
      const locked = (e.captions || []).filter((c) => c.userLocked);
      e.captions = [...locked, ...caps.map((c) => ({ id: nextId("cap"), ...c, userLocked: false, fromTranscript: true }))].sort((a, b) => a.startSec - b.startSec);
      e.burnCaptions = true;
      if (preset) e.captionStyle = { ...e.captionStyle, ...preset.style };
      return;
    }
    case "add_title": {
      const type = MG_TEMPLATES[op.type] ? op.type : "intro";
      const tpl = MG_TEMPLATES[type];
      const start = Math.max(0, Number(op.atSec ?? op.startSec) || 0);
      tmp.edl.motionGraphics.push({
        id: nextId("mg"),
        type,
        text: String(op.text ?? tpl.text).slice(0, 120),
        subtext: String(op.subtext ?? tpl.subtext ?? "").slice(0, 120),
        startSec: round3(start),
        endSec: round3(start + (Number(op.durSec) || tpl.dur || 2.5)),
        color: tpl.color,
        accent: tpl.accent,
        position: tpl.position,
        copilot: true
      });
      return;
    }
    case "set_look": {
      const look = LOOK_PRESETS[op.look];
      if (!look) throw new Error(`Unknown look ${op.look}.`);
      tmp.edl.colorGrade = look.grade;
      tmp.edl.colorAdjust = { ...tmp.edl.colorAdjust, ...look.adj };
      return;
    }
    case "add_chapters":
    case "add_markers":
      for (const ch of op.chapters || op.markers || []) {
        tmp.edl.markers.push({ id: nextId("mk"), t: round3(ch.t ?? ch.atSec), label: String(ch.label || ch.title || "").slice(0, 80) });
      }
      tmp.edl.markers.sort((a, b) => a.t - b.t);
      return;
    case "set_speed": {
      const c = tmp.edl.videoClips.find((x) => x.id === op.clipId) || tmp.edl.audioClips.find((x) => x.id === op.clipId);
      if (!c) throw new Error(`No clip ${op.clipId}.`);
      c.speed = Math.max(0.25, Math.min(4, Number(op.speed) || 1));
      tmp.compactMagneticV1();
      return;
    }
    case "delete_clip":
      tmp.edl.videoClips = tmp.edl.videoClips.filter((c) => c.id !== op.clipId);
      tmp.edl.audioClips = tmp.edl.audioClips.filter((c) => c.id !== op.clipId);
      tmp.compactMagneticV1();
      return;
    default:
      throw new Error(`This version of Studio can't do "${op.op}" yet.`);
  }
}

/** Fallback for Edit Ops v1: apply ops to a copy, return { edl, errors[] }. */
export function applyOpsFallback(edl, ops, ctx = {}) {
  const tmp = new EdlStore();
  tmp.edl = normalizeEdl(cloneEdlForHistory(edl));
  const errors = [];
  for (const op of ops) {
    try {
      applyOneFallback(tmp, op, ctx);
    } catch (err) {
      errors.push({ op: op?.op, message: String(err?.message || err) });
    }
  }
  return { edl: tmp.edl, errors };
}

const KNOWN_OPS = new Set(["cut_range", "keep_ranges", "remove_fillers", "remove_pauses", "add_captions", "add_title", "set_look", "add_chapters", "add_markers", "set_speed", "delete_clip"]);

/** Fallback validator: clip exists, times inside the video, locked tracks untouched. */
export function validateOpsFallback(edl, ops) {
  const errors = [];
  const total = Math.max(0, ...[...edl.videoClips, ...edl.audioClips].map((c) => (Number(c.timelineStartSec) || 0) + clipDur(c)));
  const byId = new Map([...edl.videoClips, ...edl.audioClips].map((c) => [c.id, c]));
  const locked = (track) => Boolean(edl.tracks?.[track]?.locked);
  ops.forEach((op, i) => {
    const at = `Step ${i + 1}`;
    if (!op || !KNOWN_OPS.has(op.op)) return errors.push(`${at}: Studio doesn't know "${op?.op}".`);
    if (op.clipId) {
      const c = byId.get(op.clipId);
      if (!c) errors.push(`${at}: that clip isn't in the project any more.`);
      else if (locked(c.track)) errors.push(`${at}: track ${c.track} is locked.`);
    }
    if (op.op === "cut_range") {
      if (!(Number(op.endSec) > Number(op.startSec))) errors.push(`${at}: the cut has no length.`);
      if (Number(op.startSec) < -0.01 || Number(op.endSec) > total + 0.5) errors.push(`${at}: the cut is outside the video.`);
    }
    if (["cut_range", "keep_ranges", "remove_fillers", "remove_pauses"].includes(op.op) && locked("V1")) errors.push(`${at}: track V1 is locked.`);
  });
  return { ok: errors.length === 0, errors };
}

// ---------------------------------------------------------------- preview diff

function v1Total(edl) {
  return (edl.videoClips || []).filter((c) => c.track === "V1").reduce((s, c) => s + clipDur(c), 0);
}

function subtract(range, cover) {
  let parts = [range];
  for (const [a, b] of cover) {
    const next = [];
    for (const [x, y] of parts) {
      if (b <= x || a >= y) next.push([x, y]);
      else {
        if (a > x) next.push([x, a]);
        if (b < y) next.push([b, y]);
      }
    }
    parts = next;
  }
  return parts.filter(([x, y]) => y - x > 0.02);
}

/**
 * What changed between `before` and `after`:
 *  - removed: [{ track, tlStart, tlEnd, itemId }] in BEFORE timeline seconds (red stripes)
 *  - removedItemIds: captions / graphics / clips that are gone
 *  - addedIds: items that are new in AFTER (gold outline); split pieces of old clips don't count
 *  - removedSec, removedFraction (of V1), changes: plain-word notes (look, captions, chapters)
 */
export function diffEdl(before, after) {
  const removed = [];
  const removedItemIds = [];
  const addedIds = [];
  for (const key of ["videoClips", "audioClips"]) {
    const afterList = after[key] || [];
    for (const c of before[key] || []) {
      const cover = afterList
        .filter((x) => x.mediaId === c.mediaId && x.track === c.track)
        .map((x) => [Math.max(c.startSec, x.startSec), Math.min(c.endSec, x.endSec)])
        .filter(([a, b]) => b > a);
      const gone = subtract([c.startSec, c.endSec], cover);
      const t0 = Number(c.timelineStartSec) || 0;
      const sp = clipSpeed(c);
      for (const [a, b] of gone) removed.push({ track: c.track, itemId: c.id, tlStart: round3(t0 + (a - c.startSec) / sp), tlEnd: round3(t0 + (b - c.startSec) / sp) });
      if (!afterList.some((x) => x.id === c.id) && !cover.length) removedItemIds.push(c.id);
    }
    const beforeList = before[key] || [];
    for (const x of afterList) {
      if (beforeList.some((c) => c.id === x.id)) continue;
      const mid = (x.startSec + x.endSec) / 2;
      const piece = beforeList.some((c) => c.mediaId === x.mediaId && c.track === x.track && mid >= c.startSec && mid <= c.endSec);
      if (!piece) addedIds.push(x.id);
    }
  }
  for (const key of ["captions", "motionGraphics"]) {
    const a = new Set((after[key] || []).map((x) => x.id));
    const b = new Set((before[key] || []).map((x) => x.id));
    for (const x of before[key] || []) if (!a.has(x.id)) removedItemIds.push(x.id);
    for (const x of after[key] || []) if (!b.has(x.id)) addedIds.push(x.id);
  }
  const removedSec = round3(removed.filter((r) => r.track === "V1").reduce((s, r) => s + r.tlEnd - r.tlStart, 0));
  const base = v1Total(before);
  const changes = [];
  if ((before.colorGrade || "none") !== (after.colorGrade || "none") || JSON.stringify(before.colorAdjust) !== JSON.stringify(after.colorAdjust)) changes.push("New colour look");
  const capsAdded = (after.captions || []).filter((c) => addedIds.includes(c.id)).length;
  if (capsAdded) changes.push(`${capsAdded} caption line${capsAdded === 1 ? "" : "s"}`);
  const mk = (after.markers || []).length - (before.markers || []).length;
  if (mk > 0) changes.push(`${mk} chapter marker${mk === 1 ? "" : "s"}`);
  if (removedSec > 0) changes.push(`${removedSec.toFixed(1)} s removed`);
  if (before.aspectRatio !== after.aspectRatio) changes.push(`Shape ${before.aspectRatio} → ${after.aspectRatio}`);
  return {
    removed,
    removedItemIds,
    addedIds,
    removedSec,
    beforeSec: round3(base),
    afterSec: round3(v1Total(after)),
    removedFraction: base > 0 ? Math.min(1, removedSec / base) : 0,
    changes
  };
}

export const REMOVAL_GUARD = 0.4;
