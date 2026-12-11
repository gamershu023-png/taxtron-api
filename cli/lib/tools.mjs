/**
 * The Belvoid agent tools, shared by the `belvoid` command and the `belvoid-mcp` server.
 * Each tool takes one plain object and returns JSON-ready data. Look tools never change a
 * project; edit tools go through Belvoid Edit Ops v1 (same validator as Copilot); output
 * tools render with the desktop app's own engine. Only `transcribe` spends credits.
 */
import path from "node:path";
import vm from "node:vm";
import { promises as fs, readFileSync, existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ASPECT_PRESETS } from "../../desktop/edl-store.js";
import { LOOK_PRESETS } from "../../desktop/color-fx.js";
import { captionsToSrt } from "../../desktop/captions-engine.js";
import { timelineWords } from "../../desktop/transcript-core.js";
import { runEngine } from "./engine.mjs";
import {
  readProject,
  writeProject,
  createProject,
  addMedia,
  renderPayload,
  renderLength,
  setAspect,
  aspectDimensions,
  CLI_VERSION
} from "./project.mjs";
import { findPreset, PLATFORM_PRESETS, BITRATE_PRESETS } from "./presets.mjs";
import { transcribeProject, transcriptEstimate, readTranscript } from "./transcribe.mjs";
import { loadEditOps, runPlan, variantEdl, listVariants } from "./ops.mjs";
import { mediaEntry } from "./project.mjs";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const round3 = (n) => Math.round(Number(n) * 1000) / 1000;

function need(v, what) {
  if (v === undefined || v === null || v === "") throw new Error(`Missing ${what}.`);
  return v;
}

async function readJsonArg(v, what) {
  if (v && typeof v === "object") return v;
  const s = String(need(v, what)).trim();
  if (s.startsWith("{") || s.startsWith("[")) return JSON.parse(s);
  return JSON.parse(await fs.readFile(path.resolve(s), "utf8"));
}

function defaultOut(project, suffix) {
  const base = path.resolve(project).replace(/\.belvoid$/i, "");
  return `${base}${suffix}`;
}

// ------------------------------------------------------------------ shared data files

let templateData = null;
/** The template library (edit/template-library-data.js is a browser script; run it in a sandbox). */
export function templateLibrary() {
  if (templateData) return templateData;
  const file = existsSync(path.join(REPO, "desktop", "template-library-data.js"))
    ? path.join(REPO, "desktop", "template-library-data.js")
    : path.join(REPO, "edit", "template-library-data.js");
  const sandbox = {};
  vm.runInNewContext(readFileSync(file, "utf8"), { window: sandbox }, { filename: file });
  templateData = sandbox.BelvoidTemplateData || { TEMPLATES: [], TEXT_PACKS: [], CATEGORIES: [] };
  return templateData;
}

let recipesApi = null;
/** Thread E's shared recipes (edit/belvoid-recipes.js), or null when this build has none. */
export async function recipes() {
  if (recipesApi) return recipesApi;
  for (const rel of ["desktop/belvoid-recipes.js", "edit/belvoid-recipes.js"]) {
    const file = path.join(REPO, rel);
    if (!existsSync(file)) continue;
    const sandbox = { console };
    vm.runInNewContext(readFileSync(file, "utf8"), { window: sandbox, globalThis: sandbox, console }, { filename: file });
    recipesApi = sandbox.BelvoidRecipes || null;
    if (!recipesApi) {
      await import(pathToFileURL(file).href);
      recipesApi = globalThis.BelvoidRecipes || null;
    }
    if (recipesApi) return recipesApi;
  }
  throw new Error("The recipes file (edit/belvoid-recipes.js) is not in this Belvoid build yet.");
}

// ------------------------------------------------------------------ look

export async function version() {
  let engine = null;
  try {
    engine = await runEngine(["version"]);
  } catch (e) {
    engine = { error: e.message };
  }
  let editOps = false;
  try {
    editOps = Boolean(await loadEditOps());
  } catch {
    editOps = false;
  }
  return { cli: CLI_VERSION, node: process.version, engine, editOps };
}

export async function probe({ media }) {
  return runEngine(["probe", path.resolve(need(media, "media file"))]);
}

/** get_project: Edit Ops' projectSummary (the ids and times Copilot sees) plus the media pool and variants. */
export async function summarize(proj) {
  const ed = await loadEditOps();
  const transcripts = proj.edl.transcripts || {};
  return {
    project: proj.file || "",
    ...ed.projectSummary(proj.edl),
    width: proj.edl.width,
    height: proj.edl.height,
    exportLengthSec: renderLength(proj.edl),
    media: proj.media.map((m) => ({ id: m.id, name: m.name, kind: m.kind, durationSec: m.durationSec, width: m.width, height: m.height, hasAudio: m.hasAudio, transcribed: Boolean(transcripts[m.id]?.words?.length), sourcePath: m.sourcePath })),
    variants: listVariants(proj.edl).map(({ index, name, ranges }) => ({ index, name, ranges })),
    timeNote: "startSec/endSec are timeline seconds; inSec/outSec are seconds of the source file. Plans use timeline seconds of this version of the project."
  };
}

export async function getProject({ project }) {
  return summarize(await readProject(need(project, "project")));
}

/** Silences per V1 clip, in timeline seconds (what remove_pauses and the recipes use) and source seconds. */
export async function findSilences({ project, thresholdDb = -35, minSec = 0.5 }) {
  const proj = await readProject(need(project, "project"));
  const bySource = new Map();
  const out = [];
  const v1 = proj.edl.videoClips.filter((c) => c.track === "V1" && !c.freeze && c.hasAudio !== false && !c.muteAudio).sort((a, b) => a.timelineStartSec - b.timelineStartSec);
  for (const c of v1) {
    if (!bySource.has(c.sourcePath)) {
      const r = await runEngine(["silence", c.sourcePath, "--threshold-db", String(thresholdDb), "--min-sec", String(minSec)]);
      bySource.set(c.sourcePath, r.silences || []);
    }
    const sp = Math.max(0.25, c.speed || 1);
    for (const s of bySource.get(c.sourcePath)) {
      const a = Math.max(s.startSec, c.startSec);
      const b = Math.min(s.endSec, c.endSec);
      if (b - a < 0.05) continue;
      out.push({ ts: round3(c.timelineStartSec + (a - c.startSec) / sp), te: round3(c.timelineStartSec + (b - c.startSec) / sp), clipId: c.id, sourceStartSec: round3(a), sourceEndSec: round3(b) });
    }
  }
  const total = out.reduce((n, s) => n + (s.te - s.ts), 0);
  return { thresholdDb, minSilenceSec: minSec, silences: out, totalSilenceSec: round3(total), timelineSec: renderLength(proj.edl) };
}

export async function getTranscript({ project, fromSec = 0, toSec = Infinity, maxWords = 4000 }) {
  const proj = await readProject(need(project, "project"));
  const have = Object.keys(proj.edl.transcripts || {}).length;
  if (!have) {
    const est = transcriptEstimate(proj);
    return { wordCount: 0, text: "", words: [], note: `No transcript yet. Run transcribe (about ${est.credits} credits; cached after the first time).`, estimatedCredits: est.credits };
  }
  return readTranscript(proj, { fromSec: Number(fromSec) || 0, toSec: Number.isFinite(Number(toSec)) ? Number(toSec) : Infinity, maxWords: Number(maxWords) || 4000 });
}

export async function listTemplates({ category = "" } = {}) {
  const lib = templateLibrary();
  return {
    categories: lib.CATEGORIES || [],
    templates: (lib.TEMPLATES || [])
      .filter((t) => !category || t.cat === category)
      .map((t) => ({ id: t.id, name: t.name, category: t.cat, aspect: t.aspect, does: t.does, fields: (t.fields || []).map((f) => ({ key: f.key, label: f.label, example: f.ph || f.placeholder || f.def || "" })) })),
    textPacks: (lib.TEXT_PACKS || []).map((p) => ({ id: p.id, name: p.name || p.label, category: p.cat || "" }))
  };
}

export function listLooks() {
  return { looks: Object.entries(LOOK_PRESETS).map(([id, l]) => ({ id, label: l.label, grade: l.grade, adjust: l.adj })) };
}

export function listPresets() {
  return { presets: PLATFORM_PRESETS.map((p) => ({ id: p.id, label: p.label, sub: p.sub, aspect: p.aspect || "same as project", res: p.res, fps: p.fps, bitrate: BITRATE_PRESETS[p.bitrate].label })) };
}

export async function listRecipes() {
  return { recipes: (await recipes()).listRecipes() };
}

// ------------------------------------------------------------------ edit

export async function newProject({ media, output = "", aspect = "", title = "" }) {
  const files = (Array.isArray(media) ? media : [media]).filter(Boolean);
  if (!files.length) throw new Error("Give at least one media file.");
  const out = output || path.resolve(files[0]).replace(/\.[^.\\/]+$/, "") + ".belvoid";
  if (existsSync(out)) throw new Error(`${out} already exists. Pick another output name (projects are never overwritten by new_project).`);
  const { edl, media: pool } = await createProject(files, { aspect, title });
  const saved = await writeProject(out, { edl, media: pool });
  return summarize({ file: saved, edl, media: pool });
}

export async function addMediaTool({ project, media, track = null }) {
  const proj = await readProject(need(project, "project"));
  const added = await addMedia(proj, (Array.isArray(media) ? media : [media]).filter(Boolean), { track });
  await writeProject(proj.file, proj);
  return { project: proj.file, added };
}

/** Look results the recipes and validators may need, from what the project already has (free). */
async function lookContext(proj, { highlights = null, chapters = null, silences = null } = {}) {
  const words = timelineWords(proj.edl, proj.edl.transcripts || {});
  return {
    edl: proj.edl,
    durationSec: renderLength(proj.edl),
    words: words.map((w) => ({ t: w.t, ts: w.ts, te: w.te, clipId: w.clipId })),
    hasTranscript: words.length > 0,
    highlights: Array.isArray(highlights) ? highlights : [],
    chapters: Array.isArray(chapters) ? chapters : [],
    silences: Array.isArray(silences) ? silences : [],
  };
}

export async function planRecipe({ recipe, project, params = {}, highlights = null, chapters = null, findSilencesFirst = true }) {
  const api = await recipes();
  const proj = await readProject(need(project, "project"));
  const id = need(recipe, "recipe id");
  const r = api.listRecipes().find((x) => x.id === id);
  if (!r) throw new Error(`Unknown recipe ${id}. Try one of: ${api.listRecipes().map((x) => x.id).join(", ")}`);
  let silences = null;
  if (findSilencesFirst && r.needs.includes("silences")) silences = (await findSilences({ project })).silences;
  const ctx = await lookContext(proj, { highlights, chapters, silences });
  const plan = api.buildPlan(id, ctx, params, { via: "agent" });
  if (r.needs.includes("transcript") && !ctx.hasTranscript) {
    plan.notes = [...(plan.notes || []), "This project has no transcript yet, so the plan used rough guesses. Run transcribe first for a real edit."];
  }
  return plan;
}

function validationReport(v) {
  return {
    ok: v.ok,
    errors: v.errors || [],
    warnings: v.warnings || [],
    ...(v.needsConfirm ? { needsConfirm: true, note: "This plan removes more than 40% of the video. Ask the user; if they agree, run it again with allowLargeRemoval." } : {}),
    removedSec: v.removedSec,
    removedFraction: v.removedFraction,
    lengthBeforeSec: v.baseDurationSec,
    lengthAfterSec: v.newDurationSec,
    unresolved: v.unresolved || [],
    steps: v.steps
  };
}

export async function validatePlanTool({ project, plan, allowLargeRemoval = false }) {
  const proj = await readProject(need(project, "project"));
  const { validation } = await runPlan(proj, await readJsonArg(plan, "plan"), { allowLargeRemoval, probeFile: mediaEntry });
  return validationReport(validation);
}

/**
 * Validate and apply an Edit Plan as one change. The old file is kept as `<name>.belvoid.bak`.
 * `output` saves to a new project instead of changing this one.
 */
export async function applyPlanTool({ project, plan, allowLargeRemoval = false, dryRun = false, output = "" }) {
  const proj = await readProject(need(project, "project"));
  const r = await runPlan(proj, await readJsonArg(plan, "plan"), { allowLargeRemoval, apply: !dryRun, probeFile: mediaEntry });
  const report = validationReport(r.validation);
  if (!r.validation.ok) return { applied: false, ...report };
  if (dryRun) return { applied: false, dryRun: true, ...report };
  const before = renderLength(proj.edl);
  proj.edl = r.edl;
  const saved = await writeProject(output || proj.file, proj);
  return {
    applied: true,
    project: saved,
    steps: r.plan.steps.length,
    warnings: report.warnings,
    removedSec: report.removedSec,
    removedFraction: report.removedFraction,
    lengthBeforeSec: before,
    lengthAfterSec: renderLength(proj.edl),
    addedIds: r.report?.addedIds || [],
    skipped: r.report?.skipped || [],
    variants: listVariants(proj.edl).map(({ index, name }) => ({ index, name })),
    undo: output ? "The original project was not changed." : `The previous version is saved next to it as ${path.basename(saved)}.bak (open it in Studio to go back).`
  };
}

export async function transcribe({ project, force = false, script = "auto", vocabulary = "", maxCredits = null, onProgress = null }) {
  const proj = await readProject(need(project, "project"));
  const est = transcriptEstimate(proj, { force });
  if (!est.media.length) return { transcribed: [], creditsCharged: 0, note: "Everything on the main track is already transcribed (free to reuse)." };
  const limit = maxCredits === null || maxCredits === undefined || maxCredits === "" ? null : Number(maxCredits);
  if (limit === null || !(est.credits <= limit)) {
    return {
      transcribed: [],
      creditsCharged: 0,
      needsConfirmation: true,
      estimatedCredits: est.credits,
      media: est.media,
      note: `Transcribing costs about ${est.credits} Belvoid credit${est.credits === 1 ? "" : "s"} (1 per minute). Ask the user, then call again with maxCredits >= ${est.credits}.`
    };
  }
  const result = await transcribeProject(proj, { force, scriptPref: ["auto", "latin", "devanagari"].includes(script) ? script : "auto", vocabulary: String(vocabulary || ""), onProgress });
  await writeProject(proj.file, proj);
  return { project: proj.file, ...result };
}

// ------------------------------------------------------------------ output

function outputSettings(edl, { preset = "", res = null, fps = null, bitrate = "" }) {
  const p = findPreset(preset);
  if (preset && !p) throw new Error(`Unknown preset ${preset}. Use one of: ${PLATFORM_PRESETS.map((x) => x.id).join(", ")}.`);
  const aspect = p?.aspect || edl.aspectRatio;
  const r = Number(res) || p?.res || 1080;
  const dims = aspectDimensions(aspect, r);
  const br = bitrate || p?.bitrate || "quality";
  const kbps = BITRATE_PRESETS[br]?.kbps?.[r] ?? 0;
  return { aspect, width: dims.width, height: dims.height, fps: Number(fps) || p?.fps || 30, videoBitrateKbps: kbps, preset: p?.id || "" };
}

async function edlForOutput(proj, { variant = null, preset = "", res = null, fps = null, bitrate = "", burnCaptions }) {
  let edl = proj.edl;
  if (variant !== null && variant !== undefined && variant !== "") edl = await variantEdl(proj, variant);
  edl = JSON.parse(JSON.stringify(edl));
  const s = outputSettings(edl, { preset, res, fps, bitrate });
  if (s.aspect !== edl.aspectRatio) setAspect(edl, s.aspect); // clips re-fit to the new shape, as in the app
  return { payload: renderPayload(edl, { width: s.width, height: s.height, fps: s.fps, videoBitrateKbps: s.videoBitrateKbps, burnCaptions }), settings: s, edl };
}

export async function render({ project, output = "", preset = "", res = null, fps = null, bitrate = "", variant = null, start = null, duration = null, encoder = "auto", burnCaptions, onProgress = null }) {
  const proj = await readProject(need(project, "project"));
  const { payload, settings } = await edlForOutput(proj, { variant, preset, res, fps, bitrate, burnCaptions });
  const vName = variant !== null && variant !== undefined && variant !== "" ? listVariants(proj.edl).find((v, i) => String(i + 1) === String(variant) || v.id === variant || v.name === variant)?.name : "";
  const safe = (s) => String(s || "").replace(/[\\/:*?"<>|]+/g, "").trim().slice(0, 60);
  const out = path.resolve(output || defaultOut(proj.file, `${vName ? ` - ${safe(vName)}` : ""}${settings.preset ? `_${settings.preset}` : ""}.mp4`));
  const args = ["render", "-", out, "--encoder", String(encoder || "auto")];
  if (start !== null && start !== undefined && start !== "") args.push("--start", String(start));
  if (duration !== null && duration !== undefined && duration !== "") args.push("--duration", String(duration));
  const result = await runEngine(args, { input: payload, onProgress });
  return { ...result, preset: settings.preset || null, variant: vName || null, aspect: settings.aspect };
}

export async function previewFrame({ project, atSec = 0, output = "", variant = null, maxWidth = 720, preset = "" }) {
  const proj = await readProject(need(project, "project"));
  const { payload } = await edlForOutput(proj, { variant, preset });
  const out = path.resolve(output || defaultOut(proj.file, `_frame_${String(round3(atSec)).replace(".", "_")}s.png`));
  return runEngine(["frame", "-", String(Number(atSec) || 0), out, "--max-width", String(maxWidth)], { input: payload });
}

export async function exportCaptions({ project, output = "", variant = null }) {
  const proj = await readProject(need(project, "project"));
  let edl = proj.edl;
  if (variant !== null && variant !== undefined && variant !== "") edl = await variantEdl(proj, variant);
  if (!edl.captions?.length) throw new Error("This project has no captions yet. Add them with an add_captions step first.");
  const out = path.resolve(output || defaultOut(proj.file, ".srt"));
  await fs.writeFile(out, captionsToSrt(edl.captions), "utf8");
  return { path: out, cues: edl.captions.length };
}

export const ASPECTS = Object.keys(ASPECT_PRESETS);
