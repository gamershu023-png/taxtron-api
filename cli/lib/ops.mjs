/**
 * Bridge to Belvoid Edit Ops v1 (edit/edit-ops.js, the same file Copilot uses in the app; spec in
 * docs/edit-ops-v1.md). The CLI never edits a project any other way, so the validator (clip
 * exists, times inside the media, no locked tracks, at most 40% removed unless allowed) guards
 * agents exactly like it guards Copilot.
 */
import path from "node:path";
import vm from "node:vm";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { nextId } from "../../desktop/edl-store.js";
import { aspectDimensions } from "./project.mjs";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
let api = null;

export async function loadEditOps() {
  if (api) return api;
  for (const rel of ["edit/edit-ops.js", "desktop/edit-ops.js"]) {
    const file = path.join(REPO, rel);
    if (!existsSync(file)) continue;
    const mod = await import(pathToFileURL(file).href);
    const cand = typeof mod.applyPlan === "function" ? mod : mod.default;
    if (cand && typeof cand.applyPlan === "function") {
      api = cand;
      return api;
    }
  }
  const err = new Error("This Belvoid build has no Edit Ops engine (edit/edit-ops.js). Update to Belvoid Studio 2.6.0.");
  err.code = "NO_EDIT_OPS";
  throw err;
}

/** Any plan shape (recipe {steps:[{op,args,why}]}, Copilot {op:{...}}, flat, bare array) -> v1 plan. */
export async function normalizePlan(plan) {
  return (await loadEditOps()).normalizePlan(plan);
}

// ------------------------------------------------------------------ templates (apply_template)

let templateApplier = null;
/** The app's own applyTemplateToDraft, with the template data loaded the way the app loads it. */
async function loadTemplateApplier() {
  if (templateApplier) return templateApplier;
  if (typeof globalThis.window === "undefined") globalThis.window = globalThis;
  for (const f of ["template-library-data.js", "template-core.js"]) {
    if (f === "template-library-data.js" && globalThis.window.BelvoidTemplateData) continue;
    if (f === "template-core.js" && globalThis.window.BelvoidTemplateCore) continue;
    const file = path.join(REPO, "desktop", f);
    vm.runInThisContext(readFileSync(file, "utf8"), { filename: file });
  }
  const ts = await import(pathToFileURL(path.join(REPO, "desktop", "template-studio.js")).href);
  templateApplier = (draft, templateId, fields) => {
    const tpl = (globalThis.window.BelvoidTemplateData?.TEMPLATES || []).find((t) => t.id === templateId);
    if (!tpl) throw new Error(`No template ${templateId}. See belvoid templates.`);
    return ts.applyTemplateToDraft(draft, tpl, fields || {}, { getAspectDimensions: aspectDimensions });
  };
  return templateApplier;
}

// ------------------------------------------------------------------ context

/** Media ops can name a local file (`path`) instead of a mediaId; it joins the project's media pool. */
function fileResolver(proj, probeFile) {
  return async (args) => {
    const file = args.path || args.file || args.sourcePath;
    if (!file) return null;
    const abs = path.resolve(String(file));
    const existing = proj.media.find((m) => m.sourcePath === abs);
    if (existing) return { mediaId: existing.id, media: existing };
    const m = await probeFile(abs);
    m.id = m.id || nextId("media");
    proj.media.push(m);
    return { mediaId: m.id, media: m };
  };
}

export async function buildCtx(proj, { allowLargeRemoval = false, needsTemplates = false } = {}) {
  const media = Object.fromEntries(proj.media.map((m) => [m.id, { kind: m.kind, durationSec: m.durationSec, name: m.name, sourcePath: m.sourcePath, hasAudio: m.hasAudio, width: m.width, height: m.height }]));
  return {
    media,
    mediaDurOf: (id) => Number(media[id]?.durationSec) || Infinity,
    transcripts: proj.edl.transcripts || {},
    allowLargeRemoval: Boolean(allowLargeRemoval),
    ...(needsTemplates ? { applyTemplate: await loadTemplateApplier() } : {})
  };
}

const usesOp = (plan, op) => plan.steps.some((s) => s.op === op || (s.op === "make_variants" && (s.args.variants || []).some((v) => (v.steps || []).some((x) => x.op === op))));

/**
 * Validate (and with `apply`, apply) a plan against a project. Media ops that give a local
 * `path` are resolved first. Returns {plan, validation, edl?, report?}.
 */
export async function runPlan(proj, planInput, { allowLargeRemoval = false, apply = false, probeFile } = {}) {
  const ed = await loadEditOps();
  let plan = ed.normalizePlan(planInput);
  if (allowLargeRemoval) plan.allowLargeRemoval = true;
  const mediaOps = Object.entries(ed.OP_SPECS).filter(([, s]) => s.media).map(([k]) => k);
  if (probeFile && plan.steps.some((s) => mediaOps.includes(s.op))) {
    const r = fileResolver(proj, probeFile);
    plan = (await ed.resolvePlan(plan, Object.fromEntries(mediaOps.map((op) => [op, r])))).plan;
    for (const s of plan.steps) {
      if (s.args.mediaId) for (const k of ["path", "file", "sourcePath"]) delete s.args[k];
    }
  }
  const ctx = await buildCtx(proj, { allowLargeRemoval, needsTemplates: usesOp(plan, "apply_template") });
  const validation = ed.validatePlan(proj.edl, plan, ctx);
  if (!apply || !validation.ok) return { plan, validation };
  const { edl, report } = ed.applyPlan(proj.edl, plan, ctx);
  return { plan, validation, edl, report };
}

export function listVariants(edl) {
  return (Array.isArray(edl?.variants) ? edl.variants : []).map((v, i) => ({
    index: i + 1,
    id: v.id || "",
    name: v.name || v.title || `Variant ${i + 1}`,
    ranges: v.ranges || null,
    steps: Array.isArray(v.steps) ? v.steps.length : 0
  }));
}

/** The EDL of one variant (by 1-based number, id or name). */
export async function variantEdl(proj, which) {
  const list = listVariants(proj.edl);
  const hit = list.find((v) => String(v.index) === String(which) || (v.id && v.id === which) || v.name === which);
  if (!hit) {
    throw new Error(list.length ? `No variant ${which}. This project has: ${list.map((v) => `${v.index} "${v.name}"`).join(", ")}.` : "This project has no variants. Apply a plan with a make_variants step first.");
  }
  const ed = await loadEditOps();
  const needsTemplates = (proj.edl.variants[hit.index - 1].steps || []).some((s) => s.op === "apply_template");
  return ed.materializeVariant(proj.edl, hit.index - 1, await buildCtx(proj, { needsTemplates }));
}
