/**
 * Bridge to Belvoid Edit Ops v1 (desktop/edit-ops.js, the same file Copilot uses in the app).
 * The CLI never edits a project any other way, so the validator (clip exists, times inside the
 * media, no locked tracks, at most 40% removed unless allowed) guards agents exactly like it
 * guards Copilot.
 */
import path from "node:path";
import vm from "node:vm";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
let api = null;

export async function loadEditOps() {
  if (api) return api;
  for (const rel of ["desktop/edit-ops.js", "edit/edit-ops.js"]) {
    const file = path.join(REPO, rel);
    if (!existsSync(file)) continue;
    let mod = {};
    try {
      mod = await import(pathToFileURL(file).href);
    } catch {
      mod = {};
    }
    const fromGlobal = globalThis.BelvoidEditOps;
    let cand = typeof mod.applyOps === "function" ? mod : typeof mod.default?.applyOps === "function" ? mod.default : fromGlobal;
    if (!cand) {
      // Classic browser script: run it with a private window object.
      const sandbox = { console };
      vm.runInNewContext(readFileSync(file, "utf8"), { window: sandbox, globalThis: sandbox, console, structuredClone }, { filename: file });
      cand = sandbox.BelvoidEditOps;
    }
    if (cand && typeof cand.applyOps === "function") {
      api = cand;
      return api;
    }
  }
  const err = new Error("This Belvoid build has no Edit Ops engine (desktop/edit-ops.js). Update to Belvoid Studio 2.6.0.");
  err.code = "NO_EDIT_OPS";
  throw err;
}

/** Accept a recipe plan ({steps}), a Copilot plan ({ops} or {steps}), or a bare list of ops. */
export function normalizePlan(plan) {
  const list = Array.isArray(plan) ? plan : Array.isArray(plan?.steps) ? plan.steps : Array.isArray(plan?.ops) ? plan.ops : null;
  if (!list) throw new Error("A plan is a list of steps: {\"steps\":[{\"op\":\"cut_range\",\"args\":{...},\"why\":\"...\"}]} or [{\"op\":...}].");
  if (!list.length) throw new Error("The plan has no steps.");
  return list.map((s, i) => {
    if (!s || typeof s !== "object") throw new Error(`Step ${i + 1} is not an object.`);
    // Copilot server steps are {id, text, reason, op:{op, ...}}; recipes are {op, args, why}.
    if (s.op && typeof s.op === "object") return { ...s.op, why: s.why || s.reason || s.text || "" };
    if (typeof s.op !== "string") throw new Error(`Step ${i + 1} has no op name.`);
    return s;
  });
}

export async function validatePlan(edl, ops, ctx) {
  const ed = await loadEditOps();
  const r = (await ed.validatePlan(edl, ops, ctx)) || {};
  const errors = (r.errors || []).map((e) => (typeof e === "string" ? e : e.message || JSON.stringify(e)));
  const warnings = (r.warnings || []).map((e) => (typeof e === "string" ? e : e.message || JSON.stringify(e)));
  return { ok: r.ok !== false && errors.length === 0, errors, warnings, removedFraction: r.removedFraction ?? null, ...(r.needsConfirm ? { needsConfirm: r.needsConfirm } : {}) };
}

export async function applyPlan(edl, ops, ctx) {
  const ed = await loadEditOps();
  const out = await ed.applyOps(JSON.parse(JSON.stringify(edl)), ops, ctx);
  const next = out && Array.isArray(out.videoClips) ? out : out?.edl;
  if (!next || !Array.isArray(next.videoClips)) throw new Error("The Edit Ops engine did not return a project.");
  return next;
}

export function listVariants(edl) {
  return (Array.isArray(edl?.variants) ? edl.variants : []).map((v, i) => ({ index: i + 1, id: v.id || "", name: v.name || `Variant ${i + 1}`, range: v.range || null }));
}

/** The EDL of one variant (by 1-based number, id or name): the variant's steps applied to a copy. */
export async function variantEdl(edl, which, ctx) {
  const list = Array.isArray(edl?.variants) ? edl.variants : [];
  const idx = list.findIndex((v, i) => String(i + 1) === String(which) || (v.id && v.id === which) || v.name === which);
  if (idx < 0) throw new Error(list.length ? `No variant ${which}. This project has: ${listVariants(edl).map((v) => `${v.index} "${v.name}"`).join(", ")}.` : "This project has no variants. Apply a plan with a make_variants step first.");
  const ed = await loadEditOps();
  if (typeof ed.materializeVariant === "function") {
    const out = await ed.materializeVariant(JSON.parse(JSON.stringify(edl)), idx, ctx);
    return out?.edl || out;
  }
  const base = JSON.parse(JSON.stringify(edl));
  delete base.variants;
  return applyPlan(base, normalizePlan(list[idx].steps || []), ctx);
}
