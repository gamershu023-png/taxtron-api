/**
 * Belvoid Studio — Copilot core (`desktop/copilot-core.js`)
 *
 * Pure logic for the Copilot panel, testable in Node:
 *  - recipe chips and the credit estimate shown before anything is spent
 *  - the read-only "look" tools the server's agent loop asks the app to run
 *  - plan normalisation, and the check + preview of a plan through the shared Belvoid Edit Ops v1
 *    (`edit-ops.js`): per-step errors, the 40% guard, red removed / gold added
 *
 * Nothing here touches the real edit store: every edit runs on a copy.
 */

import * as Ops from "./edit-ops.js";
import { timelineWords, transcriptText } from "./transcript-core.js";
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
    case "get_project": {
      // Same summary the CLI / MCP give (Edit Ops v1), plus what only the app knows.
      const mine = projectSummary(edl, mediaPool, transcripts);
      return { ...Ops.projectSummary(edl), media: mine.media, captionStyle: mine.captions.style, captionStyles: captionStylesForTool(), titleTypes: Object.keys(MG_TEMPLATES) };
    }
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
    case "search_library":
      return { items: await libraryForTool(ctx, input) };
    case "list_caption_styles":
      return { styles: captionStylesForTool() };
    default:
      throw new Error(`Unknown tool ${name}.`);
  }
}

/**
 * search_library: the app's own library search (cloud + starter items, offline-safe) when the panel
 * gives one, else the built-in starter catalogue. Items need no brand-kit logo here.
 */
export async function libraryForTool(ctx, input = {}) {
  const q = String(input.q || "").slice(0, 80);
  const kind = String(input.kind || "");
  let items = [];
  if (typeof ctx.searchLibrary === "function") {
    try {
      items = (await ctx.searchLibrary(q, kind)) || [];
    } catch {
      items = [];
    }
  }
  const C = globalThis.BelvoidContentCore;
  if (!items.length && C) items = C.rankItems(C.starterCatalog(), q, { kind });
  return items
    .filter((it) => it && it.spec)
    .slice(0, 12)
    .map((it) => ({
      libraryId: it.id,
      title: it.title || it.spec.title,
      kind: it.kind || it.spec.kind,
      seconds: round3(it.spec.dur),
      place: it.spec.place,
      pro: Boolean(it.spec.preview || it.tier === "pro"),
      fields: (it.spec.fields || []).map((f) => ({ key: f.key, label: f.label, default: f.def }))
    }));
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
    allowLargeRemoval: p.allowLargeRemoval === true
  };
}

/** Plain words for an op when the server sent none. */
export function describeOp(op) {
  if (!op || typeof op !== "object") return "";
  try {
    const { op: name, ...args } = op;
    return Ops.describeStep({ op: name, args });
  } catch {
    return String(op.op || "").replace(/_/g, " ");
  }
}

// ---------------------------------------------------------------- Edit Ops v1 (shared)

/** The server's plan (enabled steps only) as a Belvoid Edit Ops v1 plan. */
export function toEditPlan(plan, { allowLargeRemoval = false, skip = [] } = {}) {
  const skipSet = new Set(skip);
  return {
    version: Ops.EDIT_OPS_VERSION,
    title: plan?.title || "Copilot plan",
    allowLargeRemoval: Boolean(allowLargeRemoval),
    steps: (plan?.steps || []).filter((s) => s.enabled && s.op && !skipSet.has(s.id)).map((s) => ({ id: s.id, text: s.text, reason: s.reason, op: s.op }))
  };
}

const SETTING_WORDS = {
  colorGrade: "New colour look",
  colorAdjust: "New colour look",
  captionStyle: "Caption style",
  aspectRatio: "New video shape",
  width: "New video shape",
  height: "New video shape",
  targetLufs: "Sound clean-up",
  enableLoudnorm: "Sound clean-up",
  noiseGate: "Sound clean-up",
  deHum: "Sound clean-up",
  enableSidechainDucking: "Music ducking",
  musicDuckingDb: "Music ducking",
  variants: "Separate videos to export",
  burnCaptions: null
};

/** Edit Ops diff + validation -> what the panel draws (red removed, gold added, plain-word tags). */
export function panelDiff(before, after, opsDiff, validation) {
  const d = opsDiff || Ops.diffEdl(before, after);
  const changes = [];
  for (const k of d.settings || []) {
    const w = SETTING_WORDS[k];
    if (w && !changes.includes(w)) changes.push(w);
  }
  const capsAdded = (after.captions || []).filter((c) => (d.addedIds || []).includes(c.id)).length;
  if (capsAdded) changes.push(`${capsAdded} caption line${capsAdded === 1 ? "" : "s"}`);
  const mk = (after.markers || []).length - (before.markers || []).length;
  if (mk > 0) changes.push(`${mk} chapter marker${mk === 1 ? "" : "s"}`);
  const beforeSec = Number(d.durationBefore) || 0;
  const afterSec = Number(d.durationAfter) || 0;
  const removedSec = Number.isFinite(Number(validation?.removedSec))
    ? Number(validation.removedSec)
    : (d.removed || []).filter((r) => r.track === "V1").reduce((s, r) => s + r.tlEnd - r.tlStart, 0);
  // Pieces of a clip that a cut split in two are not "new": only truly added items turn gold.
  const beforeClips = [...(before.videoClips || []), ...(before.audioClips || [])];
  const afterClips = new Map([...(after.videoClips || []), ...(after.audioClips || [])].map((c) => [c.id, c]));
  const addedIds = (d.addedIds || []).filter((id) => {
    const x = afterClips.get(id);
    if (!x) return true;
    const mid = (Number(x.startSec) + Number(x.endSec)) / 2;
    return !beforeClips.some((c) => c.mediaId === x.mediaId && c.track === x.track && mid >= c.startSec && mid <= c.endSec);
  });
  return {
    removed: (d.removed || []).map((r) => ({ track: r.track, tlStart: r.tlStart, tlEnd: r.tlEnd, itemId: r.clipId })),
    removedItemIds: d.removedIds || [],
    addedIds,
    changedIds: d.changedIds || [],
    removedSec: round3(removedSec),
    beforeSec: round3(beforeSec),
    afterSec: round3(afterSec),
    removedFraction: Number.isFinite(Number(validation?.removedFraction)) ? Number(validation.removedFraction) : beforeSec > 0 ? Math.min(1, removedSec / beforeSec) : 0,
    changes
  };
}

/**
 * Check a plan against the project and build the preview, in one call.
 * Steps with errors are shown red and left out, so one bad step doesn't block the rest.
 * The 40% guard never blocks the PREVIEW (the user must see it to decide); it blocks Apply.
 * Returns { ok, editPlan, result, diff, stepErrors, planErrors, warnings, needsConfirm, unresolved, variants }.
 */
export function checkPlan(edl, plan, ctx = {}, { allowLargeRemoval = false } = {}) {
  const pctx = { ...ctx, allowUnresolved: true };
  const first = Ops.validatePlan(edl, toEditPlan(plan, { allowLargeRemoval: true }), pctx);
  const stepErrors = {};
  const planErrors = [];
  for (const e of first.errors || []) {
    if (e.stepId) stepErrors[e.stepId] = stepErrors[e.stepId] ? `${stepErrors[e.stepId]} ${e.message}` : e.message;
    else planErrors.push(e.message);
  }
  const editPlan = toEditPlan(plan, { allowLargeRemoval: true, skip: Object.keys(stepErrors) });
  const guard = Ops.validatePlan(edl, { ...editPlan, allowLargeRemoval: false }, pctx);
  const needsConfirm = Boolean(guard.needsConfirm || (guard.errors || []).some((e) => e.code === "REMOVAL_GUARD"));
  const empty = { ok: false, editPlan, result: edl, diff: panelDiff(edl, edl, null, null), stepErrors, planErrors, warnings: [], needsConfirm: false, unresolved: [], variants: [] };
  if (!editPlan.steps.length) return { ...empty, planErrors: planErrors.length ? planErrors : ["None of the ticked steps can be done."] };
  let pv;
  try {
    pv = Ops.previewPlan(edl, editPlan, pctx);
  } catch (err) {
    return { ...empty, planErrors: [...planErrors, String(err?.message || err)] };
  }
  if (!pv.ok) return { ...empty, planErrors: [...planErrors, ...(pv.validation?.errors || []).map((e) => e.message)] };
  return {
    ok: true,
    editPlan: { ...editPlan, allowLargeRemoval: Boolean(allowLargeRemoval) },
    result: pv.edl,
    diff: panelDiff(edl, pv.edl, pv.diff, pv.validation),
    stepErrors,
    planErrors,
    warnings: (pv.validation?.warnings || []).filter((w) => w.code !== "EXTRA_ARG").map((w) => w.message),
    needsConfirm,
    unresolved: (pv.validation?.unresolved || []).map((u) => u.stepId || u.id || u),
    variants: Array.isArray(pv.edl?.variants) ? pv.edl.variants.map((v, i) => ({ index: i, id: v.id, name: v.name, ranges: v.ranges || [], startSec: (v.ranges?.[0] || [0])[0], durationSec: round3((v.ranges || []).reduce((s, [a, b]) => s + (b - a), 0)) })) : []
  };
}

export const REMOVAL_GUARD = Ops.MAX_REMOVAL_FRACTION;
