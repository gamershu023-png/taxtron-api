/**
 * Belvoid Edit Ops v1: server-side shape check for Copilot plan steps.
 *
 * The real validator (clip exists, times inside the media, locked tracks, the 40% removal guard)
 * runs in the app against the edit store, because only the app has the project. This file only
 * makes sure every step the model returns is a known op with sane field types, so the app never
 * receives junk, and it rejects ops that must stay a user's click (export, upload).
 *
 * Keep the op names in step with docs/edit-ops-v1.md (thread A). Unknown extra fields are kept,
 * so a newer app validator can use fields this file does not know yet.
 */

const MAX_SEC = 6 * 3600;
const ID_RX = /^[A-Za-z0-9_.:-]{1,80}$/;

const num = (min = 0, max = MAX_SEC) => ({ type: "number", min, max });
const id = () => ({ type: "id" });
const str = (max = 200) => ({ type: "string", max });
const ranges = () => ({ type: "ranges" });

/** field -> spec; a leading "?" marks an optional field. */
export const EDIT_OPS_V1 = Object.freeze({
  keep_ranges: { clipId: id(), ranges: ranges() },
  cut_range: { "?clipId": id(), startSec: num(), endSec: num() },
  remove_fillers: { "?clipId": id(), "?words": { type: "strings", max: 40 } },
  remove_pauses: { "?clipId": id(), "?minSec": num(0.1, 10) },
  split_at: { clipId: id(), atSec: num() },
  delete_clip: { clipId: id() },
  move_clip: { clipId: id(), toSec: num(), "?track": str(40) },
  set_speed: { clipId: id(), speed: num(0.1, 16) },
  freeze_frame: { clipId: id(), atSec: num(), durationSec: num(0.1, 60) },
  add_captions: { "?style": str(60), "?language": str(20), "?script": str(20), "?position": str(20) },
  add_title: { text: str(300), atSec: num(), "?durationSec": num(0.1, 600), "?style": str(60) },
  apply_template: { templateId: id(), "?fields": { type: "object" } },
  add_sticker: { stickerId: id(), atSec: num(), "?durationSec": num(0.1, 600) },
  set_look: { lookId: id(), "?clipId": id(), "?intensity": num(0, 1) },
  add_music: { "?trackId": id(), "?mood": str(60), "?duck": { type: "boolean" }, "?volume": num(0, 2) },
  add_voiceover_tts: { text: str(3000), "?voice": str(60), "?language": str(20), "?atSec": num() },
  add_broll: { query: str(120), atSec: num(), durationSec: num(0.5, 120) },
  reframe: { aspect: { type: "enum", values: ["9:16", "1:1", "16:9", "4:5"] }, "?smart": { type: "boolean" } },
  add_chapters: { chapters: { type: "chapters" } },
  make_variants: { variants: { type: "variants" } }
});

/** Ops a plan may never contain: these stay behind a button the user presses. */
export const FORBIDDEN_PLAN_OPS = Object.freeze(["export", "export_captions", "upload", "publish", "delete_project"]);

export const EDIT_OP_NAMES = Object.freeze(Object.keys(EDIT_OPS_V1));

function isNum(v) {
  return typeof v === "number" && Number.isFinite(v);
}

function checkRanges(v) {
  if (!Array.isArray(v) || v.length === 0 || v.length > 400) return "must be a list of [startSec, endSec] pairs";
  for (const r of v) {
    if (!Array.isArray(r) || r.length !== 2 || !isNum(r[0]) || !isNum(r[1])) return "each range must be [startSec, endSec]";
    if (r[0] < 0 || r[1] > MAX_SEC || r[1] <= r[0]) return "each range must have 0 <= start < end";
  }
  return null;
}

function checkField(spec, v) {
  switch (spec.type) {
    case "number":
      if (!isNum(v)) return "must be a number";
      if (v < spec.min || v > spec.max) return `must be between ${spec.min} and ${spec.max}`;
      return null;
    case "id":
      return typeof v === "string" && ID_RX.test(v) ? null : "must be a short id from the project";
    case "string":
      if (typeof v !== "string" || !v.trim()) return "must be text";
      return v.length > spec.max ? `must be at most ${spec.max} characters` : null;
    case "strings":
      return Array.isArray(v) && v.length <= spec.max && v.every((s) => typeof s === "string" && s.length <= 40) ? null : "must be a short list of words";
    case "boolean":
      return typeof v === "boolean" ? null : "must be true or false";
    case "object":
      return v && typeof v === "object" && !Array.isArray(v) && JSON.stringify(v).length <= 4000 ? null : "must be a small object";
    case "enum":
      return spec.values.includes(v) ? null : `must be one of ${spec.values.join(", ")}`;
    case "ranges":
      return checkRanges(v);
    case "chapters":
      if (!Array.isArray(v) || !v.length || v.length > 100) return "must be a list of {atSec, title}";
      return v.every((c) => c && isNum(c.atSec) && c.atSec >= 0 && typeof c.title === "string" && c.title.trim() && c.title.length <= 100)
        ? null
        : "each chapter needs atSec and a title";
    case "variants":
      if (!Array.isArray(v) || !v.length || v.length > 10) return "must be a list of 1 to 10 variants";
      for (const x of v) {
        if (!x || typeof x.title !== "string" || !x.title.trim() || x.title.length > 120) return "each variant needs a title";
        const err = checkRanges(x.ranges);
        if (err) return `variant ranges ${err}`;
      }
      return null;
    default:
      return "unknown field type";
  }
}

/** Check one Edit Op object. Returns { ok, op, error }. */
export function validateEditOp(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { ok: false, error: "op must be an object" };
  const name = String(raw.op || "");
  if (FORBIDDEN_PLAN_OPS.includes(name)) return { ok: false, error: `${name} is not allowed in a plan; the user starts it with a button` };
  const spec = EDIT_OPS_V1[name];
  if (!spec) return { ok: false, error: `unknown op "${name}"` };
  for (const [key, fieldSpec] of Object.entries(spec)) {
    const optional = key.startsWith("?");
    const field = optional ? key.slice(1) : key;
    const v = raw[field];
    if (v === undefined || v === null) {
      if (optional) continue;
      return { ok: false, error: `${name}.${field} is missing` };
    }
    const err = checkField(fieldSpec, v);
    if (err) return { ok: false, error: `${name}.${field} ${err}` };
  }
  if (name === "cut_range" && !(raw.endSec > raw.startSec)) return { ok: false, error: "cut_range.endSec must be after startSec" };
  const op = JSON.parse(JSON.stringify(raw));
  if (JSON.stringify(op).length > 20000) return { ok: false, error: `${name} is too large` };
  return { ok: true, op };
}

/**
 * Check a whole plan from the model's submit_plan call.
 * Returns { ok, plan, errors } where plan = { title, summary, steps:[{id, text, reason, op}], warnings }.
 */
export function validatePlan(input) {
  const errors = [];
  const src = input && typeof input === "object" ? input : {};
  const title = String(src.title || "").trim().slice(0, 120);
  const summary = String(src.summary || "").trim().slice(0, 1200);
  const rawSteps = Array.isArray(src.steps) ? src.steps : [];
  if (!title) errors.push("title is missing");
  if (!rawSteps.length) errors.push("steps is empty");
  if (rawSteps.length > 60) errors.push("a plan can have at most 60 steps");
  const steps = [];
  rawSteps.slice(0, 60).forEach((s, i) => {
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
  return { ok: true, plan: { title, summary, steps, warnings } };
}
