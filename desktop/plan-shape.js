/**
 * Shape check for Copilot plan steps (shared: the server's Copilot loop and the desktop's
 * bring-your-own-AI loop both use it; edit this file, then run scripts/sync-shared.mjs), built on the shared Belvoid Edit Ops v1 spec
 * (edit/edit-ops.js, docs/edit-ops-v1.md). One op list for Copilot, the app, the CLI and MCP.
 *
 * The full validator (clip exists, times inside the media, locked tracks, the 40% removal guard)
 * runs in the app with the project's EDL. Here we only check that every step is a known op with
 * the right field types, so a bad step goes straight back to the model to fix, and we refuse ops
 * that must stay a button the user presses (export, upload).
 */
import { OP_SPECS, OP_NAMES, REFUSED_OPS, MAX_STEPS } from "./edit-ops.js";

export { OP_SPECS };
export const EDIT_OP_NAMES = OP_NAMES;
export const FORBIDDEN_PLAN_OPS = REFUSED_OPS;

const COLOR_RX = /^#[0-9A-Fa-f]{6}$/;
const SAFE_ID_RX = /^[A-Za-z0-9_.:-]{1,120}$/;
const MAX_SEC = 6 * 3600;
const PLAN_STEP_LIMIT = Math.min(60, MAX_STEPS);

const isNum = (v) => typeof v === "number" && Number.isFinite(v);

function checkRanges(v) {
  if (!Array.isArray(v) || v.length === 0 || v.length > 400) return "must be a list of [startSec, endSec] pairs";
  for (const r of v) {
    if (!Array.isArray(r) || r.length !== 2 || !isNum(r[0]) || !isNum(r[1])) return "each range must be [startSec, endSec]";
    if (r[0] < 0 || r[1] > MAX_SEC || r[1] <= r[0]) return "each range must have 0 <= start < end";
  }
  return null;
}

function checkArrayItem(kind, x) {
  switch (kind) {
    case "string":
      return typeof x === "string" && x.length <= 200 ? null : "items must be short text";
    case "number":
      return typeof x === "number" && Number.isFinite(x) && x >= 0 && x <= MAX_SEC ? null : "items must be seconds (0 or more)";
    case "caption":
      return x && isNum(x.startSec) && isNum(x.endSec) && x.endSec > x.startSec && typeof x.text === "string" ? null : "items need startSec < endSec and text";
    case "chapter":
      return x && isNum(x.atSec) && x.atSec >= 0 && typeof x.title === "string" && x.title.trim() ? null : "items need atSec and title";
    case "variant": {
      if (!x || typeof x !== "object") return "items must be objects";
      if (!(typeof x.title === "string" && x.title.trim()) && !(typeof x.name === "string" && x.name.trim())) return "each variant needs a title";
      if (x.ranges !== undefined) return checkRanges(x.ranges);
      if (x.range && typeof x.range === "object") {
        const a = x.range.startSec ?? x.range.start;
        const b = x.range.endSec ?? x.range.end;
        return isNum(a) && isNum(b) && b > a && a >= 0 ? null : "variant range must have start < end";
      }
      return "each variant needs ranges";
    }
    default:
      return null;
  }
}

function checkParam(p, v) {
  switch (p.type) {
    case "number":
    case "integer":
      if (!isNum(v)) return "must be a number";
      if (p.type === "integer" && !Number.isInteger(v)) return "must be a whole number";
      if (p.min !== undefined && v < p.min) return `must be at least ${p.min}`;
      if (p.max !== undefined && v > p.max) return `must be at most ${p.max}`;
      if (v > MAX_SEC * 10) return "is too large";
      return null;
    case "string":
      if (typeof v !== "string") return "must be text";
      return v.length > (p.maxLength || 4000) ? `must be at most ${p.maxLength || 4000} characters` : null;
    case "boolean":
      return typeof v === "boolean" ? null : "must be true or false";
    case "enum":
      return p.values.includes(v) ? null : `must be one of ${p.values.join(", ")}`;
    case "color":
      return typeof v === "string" && COLOR_RX.test(v) ? null : "must be a colour like #FFD400";
    case "ranges":
      return checkRanges(v);
    case "array": {
      if (!Array.isArray(v) || v.length > 2000) return "must be a list";
      if (p.items === "variant" && (v.length < 1 || v.length > 10)) return "must have 1 to 10 variants";
      for (const x of v) {
        const err = checkArrayItem(p.items, x);
        if (err) return err;
      }
      return null;
    }
    case "object":
      return v && typeof v === "object" && !Array.isArray(v) && JSON.stringify(v).length <= 20000 ? null : "must be a small object";
    default:
      return null;
  }
}

/** Check one Edit Op object {op, ...args}. Returns { ok, op, error }. */
export function validateEditOp(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { ok: false, error: "op must be an object" };
  const name = String(raw.op || "");
  if (REFUSED_OPS.includes(name)) return { ok: false, error: `${name} is not allowed in a plan; the user starts it with a button` };
  const spec = OP_SPECS[name];
  if (!spec) return { ok: false, error: `unknown op "${name}"` };
  const { op: _op, say: _say, ...args } = raw;
  for (const key of Object.keys(args)) {
    if (!spec.params[key]) return { ok: false, error: `${name} has no field "${key}" (fields: ${Object.keys(spec.params).join(", ")})` };
  }
  for (const [key, p] of Object.entries(spec.params)) {
    const v = args[key];
    if (v === undefined || v === null) {
      if (p.required) return { ok: false, error: `${name}.${key} is missing` };
      continue;
    }
    const err = checkParam(p, v);
    if (err) return { ok: false, error: `${name}.${key} ${err}` };
    if (key === "clipId" || key === "mediaId" || key === "templateId" || key === "stickerId") {
      if (!SAFE_ID_RX.test(v)) return { ok: false, error: `${name}.${key} must be an id from the project` };
    }
  }
  if (name === "cut_range" && !(args.endSec > args.startSec)) return { ok: false, error: "cut_range.endSec must be after startSec" };
  if (name === "add_sticker" && !args.stickerId && !args.mediaId) return { ok: false, error: "add_sticker needs stickerId" };
  if (name === "add_broll" && !args.query && !args.mediaId) return { ok: false, error: "add_broll needs query or mediaId" };
  if (name === "add_music" && !args.mood && !args.mediaId) return { ok: false, error: "add_music needs mood or mediaId" };
  const op = JSON.parse(JSON.stringify({ op: name, ...args }));
  if (JSON.stringify(op).length > 60000) return { ok: false, error: `${name} is too large` };
  return { ok: true, op };
}

/**
 * Check a whole plan from the model's submit_plan call.
 * Returns { ok, plan, errors } where plan = { title, summary, steps:[{id, text, reason, op}], warnings, allowLargeRemoval }.
 */
export function validatePlan(input) {
  const errors = [];
  const src = input && typeof input === "object" ? input : {};
  const title = String(src.title || "").trim().slice(0, 120);
  const summary = String(src.summary || "").trim().slice(0, 1200);
  const rawSteps = Array.isArray(src.steps) ? src.steps : [];
  if (!title) errors.push("title is missing");
  if (!rawSteps.length) errors.push("steps is empty");
  if (rawSteps.length > PLAN_STEP_LIMIT) errors.push(`a plan can have at most ${PLAN_STEP_LIMIT} steps`);
  const steps = [];
  rawSteps.slice(0, PLAN_STEP_LIMIT).forEach((s, i) => {
    const n = i + 1;
    const text = String(s?.text || "").trim();
    const reason = String(s?.reason ?? s?.why ?? "").trim();
    if (!text) errors.push(`step ${n}: text is missing`);
    if (!reason) errors.push(`step ${n}: reason is missing`);
    const checked = validateEditOp(s?.op);
    if (!checked.ok) errors.push(`step ${n}: ${checked.error}`);
    else steps.push({ id: `s${n}`, text: text.slice(0, 240), reason: reason.slice(0, 240), op: checked.op });
  });
  const warnings = (Array.isArray(src.warnings) ? src.warnings : [])
    .map((w) => String(w || "").trim().slice(0, 240))
    .filter(Boolean)
    .slice(0, 8);
  if (errors.length) return { ok: false, errors };
  return { ok: true, plan: { title, summary, steps, warnings, allowLargeRemoval: src.allowLargeRemoval === true } };
}

/** Op reference for the system prompt, generated from the shared spec (stable text, so it caches). */
export function describeOpsForPrompt() {
  return OP_NAMES.filter((n) => !REFUSED_OPS.includes(n))
    .map((name) => {
      const spec = OP_SPECS[name];
      const fields = Object.entries(spec.params).map(([k, p]) => {
        const type = p.type === "enum" ? p.values.join("|") : p.type === "array" ? `array of ${p.items}` : p.type;
        const range = p.min !== undefined || p.max !== undefined ? ` ${p.min ?? ""}..${p.max ?? ""}` : "";
        return `${k}${p.required ? "" : "?"}: ${type}${range}`;
      });
      return `- ${name} { ${fields.join(", ")} }: ${spec.desc}`;
    })
    .join("\n");
}
