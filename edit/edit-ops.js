/**
 * Belvoid Edit Ops v1 (`edit/edit-ops.js`)
 *
 * One shared list of edit operations used by Belvoid Copilot (server + desktop panel), the
 * `belvoid` CLI and the `belvoid-mcp` server. Spec: docs/edit-ops-v1.md.
 *
 * The SAME file runs in the web editor (edit/), the desktop app (desktop/edit-ops.js is an exact
 * copy, made by `node scripts/sync-shared.mjs`), the Vercel server and Node (CLI / MCP).
 * It has no imports and never touches the DOM. It is an ES module and also sets
 * `globalThis.BelvoidEditOps`.
 *
 * The rules that matter:
 *  - Every time in a plan is a BASE time: timeline seconds of the project as it was when the plan
 *    was made. The applier keeps a time map, so later steps still land where the plan meant even
 *    after earlier steps cut or inserted time.
 *  - Clip ids refer to clips of the base project.
 *  - validatePlan() is the gate: unknown ops, bad args, missing clips, locked tracks, times outside
 *    the video and removing more than 40% of the video (unless the plan says the user agreed).
 *  - applyPlan() never changes its input; applyPlanInPlace() is for EdlStore.commit (one Undo).
 *  - Export, render and upload are never ops.
 */

export const EDIT_OPS_VERSION = "belvoid-edit-ops/1";
export const MAX_REMOVAL_FRACTION = 0.4;
export const MAX_STEPS = 400;

const VIDEO_TRACKS = ["V1", "V2", "V3", "V4", "V5", "V6"];
const AUDIO_TRACKS = ["A1", "A2", "A3", "A4", "A5", "A6"];
const OVERLAY_TRACKS = VIDEO_TRACKS.slice(1);
const ASPECTS = {
  "16:9": { width: 1920, height: 1080 },
  "9:16": { width: 1080, height: 1920 },
  "1:1": { width: 1080, height: 1080 },
  "4:5": { width: 1080, height: 1350 }
};
const TRANSITIONS = ["cut", "dissolve", "dip", "whip", "slide", "zoom"];
const TITLE_TYPES = ["intro", "callout", "lowerthird", "list", "counter", "endcard", "progress"];
const TITLE_POSITIONS = ["top", "center", "bottom", "top-left", "top-right", "bottom-left", "bottom-right"];
const CAPTION_PRESETS = ["classic", "pop", "lowerthird", "typewriter"];
const FIT_MODES = ["fill", "fit", "blur"];

/** Named looks. Must match LOOK_PRESETS in desktop/color-fx.js (tests/edit-ops.test.mjs checks). */
export const LOOKS = Object.freeze({
  neutral: { grade: "none", adj: {} },
  teal_orange: { grade: "cinema_teal", adj: { exposure: 0.05, contrast: 1.12, saturation: 1.08, temperature: 0.18, tint: -0.04, vignette: 0.25, sharpen: 0.15 } },
  moody_film: { grade: "film_grain", adj: { exposure: -0.2, contrast: 1.18, saturation: 0.82, temperature: -0.1, vignette: 0.45, sharpen: 0.1 } },
  clean_bright: { grade: "punchy_brand", adj: { exposure: 0.25, contrast: 1.04, saturation: 1.1, temperature: 0.05, sharpen: 0.25 } },
  golden_hour: { grade: "warm_vlog", adj: { exposure: 0.1, contrast: 1.06, saturation: 1.15, temperature: 0.45, tint: 0.06, vignette: 0.2 } },
  vintage_fade: { grade: "none", adj: { exposure: 0.1, contrast: 0.82, saturation: 0.75, temperature: 0.25, tint: 0.1, vignette: 0.35 } },
  bw_punch: { grade: "noir_contrast", adj: { exposure: 0.05, contrast: 1.2, saturation: 0, vignette: 0.3, sharpen: 0.3 } },
  cool_tech: { grade: "none", adj: { exposure: 0, contrast: 1.1, saturation: 0.95, temperature: -0.35, tint: -0.05, sharpen: 0.2 } }
});
const COLOR_KEYS = ["brightness", "contrast", "saturation", "exposure", "temperature", "tint", "vignette", "sharpen"];

/** Filler words removed by remove_fillers when the plan does not list its own. */
export const DEFAULT_FILLERS = Object.freeze(["um", "umm", "uh", "uhh", "uhm", "erm", "er", "ah", "hmm", "mm", "हम्म", "अं", "उम्म"]);

// ------------------------------------------------------------------------------ op specs
// Param types: number, integer, string, boolean, enum, ranges ([[a,b],...]), array, object.
// `media: true` ops need a mediaId; without one the app (or CLI) must resolve them first.

const T = (desc, extra = {}) => ({ type: "number", min: 0, desc, ...extra });
const CLIP = { type: "string", desc: "Id of a clip in the project (from get_project)." };

export const OP_SPECS = Object.freeze({
  // ---- cuts (count toward the 40% removal guard)
  cut_range: {
    group: "cut",
    desc: "Remove a span of the video on every unlocked track and close the gap. Music beds are not cut; they are trimmed to the new end.",
    params: { startSec: T("Start of the span to remove (timeline seconds).", { required: true }), endSec: T("End of the span to remove.", { required: true }) }
  },
  keep_ranges: {
    group: "cut",
    desc: "Keep only these spans and remove the rest. Without clipId the ranges are timeline seconds over the whole video; with clipId they are SOURCE seconds of that V1 clip and only that clip is trimmed.",
    params: { ranges: { type: "ranges", required: true, desc: "[[startSec, endSec], ...] to keep." }, clipId: { ...CLIP, desc: "Optional V1 clip whose source seconds the ranges use." } }
  },
  remove_fillers: {
    group: "cut",
    desc: "Cut filler words (um, uh, hmm ...) found in the project's transcript.",
    params: {
      words: { type: "array", items: "string", desc: "Filler words to remove. Default: the built-in list." },
      padSec: T("Breath kept around each cut. Default 0.04.", { max: 0.5 })
    }
  },
  remove_pauses: {
    group: "cut",
    desc: "Shorten every pause between spoken words longer than minSec down to keepSec, using the transcript.",
    params: { minSec: T("Pauses at least this long are shortened. Default 0.7.", { min: 0.2, max: 10 }), keepSec: T("Pause left in place. Default 0.3.", { max: 2 }) }
  },
  // ---- clips
  split_at: {
    group: "clip",
    desc: "Split the clip(s) under a time. With clipId only that clip; otherwise every unlocked clip on `track` (default V1).",
    params: { atSec: T("Where to split.", { required: true }), clipId: CLIP, track: { type: "enum", values: [...VIDEO_TRACKS, ...AUDIO_TRACKS], desc: "Track to split. Default V1." } }
  },
  delete_clip: {
    group: "clip",
    desc: "Delete a clip, caption, graphic or marker. Deleting a V1 clip removes its span from the video (like cut_range); other items are removed without moving anything.",
    params: { clipId: { ...CLIP, required: true, desc: "Id of the item to delete." } }
  },
  move_clip: {
    group: "clip",
    desc: "Move an overlay (V2-V6) or audio clip to another time and/or track of the same kind. It overwrites what it lands on. V1 clips cannot be moved.",
    params: { clipId: { ...CLIP, required: true }, toSec: T("New start time."), track: { type: "enum", values: [...OVERLAY_TRACKS, ...AUDIO_TRACKS], desc: "New track." } }
  },
  set_speed: {
    group: "clip",
    desc: "Change a clip's speed (0.25 to 4). Everything after it moves with it.",
    params: { clipId: { ...CLIP, required: true }, speed: { type: "number", min: 0.25, max: 4, required: true, desc: "1 = normal, 2 = twice as fast." } }
  },
  freeze_frame: {
    group: "clip",
    desc: "Hold the V1 frame at atSec for durationSec seconds (inserts time).",
    params: { atSec: T("Frame to hold.", { required: true }), durationSec: T("How long to hold. Default 2.", { min: 0.2, max: 10 }), clipId: CLIP }
  },
  set_clip: {
    group: "clip",
    desc: "Change a clip's settings: volume, opacity, fit, zoom, position, flips, fades.",
    params: {
      clipId: { ...CLIP, required: true },
      gainDb: { type: "number", min: -60, max: 24 },
      opacity: { type: "number", min: 0, max: 1 },
      fitMode: { type: "enum", values: FIT_MODES },
      scale: { type: "number", min: 0.05, max: 8 },
      posX: { type: "number", min: -4000, max: 4000, desc: "Pixels from centre." },
      posY: { type: "number", min: -4000, max: 4000, desc: "Pixels from centre." },
      rotation: { type: "number", min: -360, max: 360 },
      flipH: { type: "boolean" },
      flipV: { type: "boolean" },
      fadeInSec: { type: "number", min: 0, max: 10 },
      fadeOutSec: { type: "number", min: 0, max: 10 },
      muteAudio: { type: "boolean", desc: "Video clips: mute their own sound." },
      zoomPunch: { type: "boolean" }
    }
  },
  add_zoom_punches: {
    group: "clip",
    desc: "Auto zoom: quick punch-in zooms on the main video to keep viewers watching (Shorts/Reels style). Give atSecs, or leave it out and the app picks sentence starts from the transcript (or every everySec seconds). Each punch zooms in fast, holds, and eases back.",
    params: {
      atSecs: { type: "array", items: "number", desc: "Timeline seconds to punch in at (max 40). Leave out to pick automatically." },
      everySec: { type: "number", min: 2, max: 30, desc: "Gap between automatic punches. Default 5." },
      strength: { type: "number", min: 1.03, max: 1.4, desc: "How far to zoom. Default 1.15 (15%)." },
      holdSec: { type: "number", min: 0.3, max: 4, desc: "How long each punch holds. Default 1.2." }
    }
  },
  set_transition: {
    group: "clip",
    desc: "Set the transition INTO a V1 clip. Without clipId it is set on every cut of V1.",
    params: { type: { type: "enum", values: TRANSITIONS, required: true }, clipId: CLIP, durationSec: T("Default 0.5.", { min: 0.1, max: 2 }) }
  },
  add_clip: {
    group: "clip",
    desc: "Place media from the project's media pool on an overlay track (V2-V6) or an audio track (A1-A6). Overwrites what is under it.",
    media: true,
    params: {
      mediaId: { type: "string", required: true, desc: "Media id (from get_media_info)." },
      track: { type: "enum", values: [...OVERLAY_TRACKS, ...AUDIO_TRACKS], required: true },
      atSec: T("Timeline start.", { required: true }),
      inSec: T("Source in point. Default 0."),
      outSec: T("Source out point. Default the end of the media."),
      durationSec: T("Timeline length, for images. Default 3.", { min: 0.1 }),
      gainDb: { type: "number", min: -60, max: 24 },
      fitMode: { type: "enum", values: FIT_MODES },
      scale: { type: "number", min: 0.05, max: 8 },
      posX: { type: "number", min: -4000, max: 4000 },
      posY: { type: "number", min: -4000, max: 4000 }
    }
  },
  // ---- text and graphics
  add_captions: {
    group: "text",
    desc: "Add captions. Without `captions` they are built from the transcript with real word timing. Existing captions are replaced unless keepExisting is true.",
    params: {
      captions: { type: "array", items: "caption", desc: "[{startSec, endSec, text}] in timeline seconds." },
      style: { type: "enum", values: CAPTION_PRESETS, desc: "Caption style preset." },
      maxWords: { type: "integer", min: 1, max: 12, desc: "Words per line. Default 3 for vertical, 7 for wide." },
      language: { type: "string", desc: "Language tag of the captions text, e.g. hi, en, hi-Latn." },
      script: { type: "enum", values: ["native", "latin"], desc: "latin = Roman-script Hinglish. The text must already be in that script (the caption tool writes it)." },
      keepExisting: { type: "boolean" }
    }
  },
  set_caption_style: {
    group: "text",
    desc: "Change how captions look.",
    params: {
      preset: { type: "enum", values: CAPTION_PRESETS },
      fontName: { type: "string" },
      fontSize: { type: "number", min: 16, max: 200 },
      primaryColor: { type: "color" },
      highlightColor: { type: "color" },
      outlineColor: { type: "color" },
      yPct: { type: "number", min: 5, max: 95, desc: "Vertical position, % from top." },
      uppercase: { type: "boolean" },
      bold: { type: "boolean" },
      bgPill: { type: "boolean" },
      bgColor: { type: "color" },
      bgOpacity: { type: "number", min: 0, max: 1 }
    }
  },
  add_title: {
    group: "text",
    desc: "Add a motion title: intro, callout, lower third, list, counter, end card or progress bar.",
    params: {
      type: { type: "enum", values: TITLE_TYPES, required: true },
      text: { type: "string", required: true, maxLength: 120 },
      subtext: { type: "string", maxLength: 160 },
      atSec: T("Start.", { required: true }),
      durationSec: T("Length. Default 3 (progress: whole video).", { min: 0.3, max: 600 }),
      position: { type: "enum", values: TITLE_POSITIONS },
      color: { type: "color" },
      accent: { type: "color" },
      bullets: { type: "array", items: "string", desc: "list type: up to 6 lines." },
      fromValue: { type: "number" },
      toValue: { type: "number" },
      prefix: { type: "string", maxLength: 8 },
      suffix: { type: "string", maxLength: 8 }
    }
  },
  apply_template: {
    group: "text",
    desc: "Apply one of Studio's 42 templates (look, captions, titles) and fill its text fields.",
    needs: "applyTemplate",
    params: { templateId: { type: "string", required: true, desc: "From list_templates." }, fields: { type: "object", desc: "Template field values, e.g. {brand, offer}." } }
  },
  // ---- look and sound
  set_look: {
    group: "look",
    desc: "Apply a colour look to the whole video (lookId), and/or fine-tune colour sliders.",
    params: {
      lookId: { type: "enum", values: Object.keys(LOOKS) },
      adjust: { type: "object", desc: `Any of ${COLOR_KEYS.join(", ")}.` }
    }
  },
  set_audio: {
    group: "look",
    desc: "Audio clean-up for the whole video: loudness target, noise gate, de-hum, clear voice (noise reduction), music ducking.",
    params: {
      targetLufs: { type: "number", min: -30, max: -8, desc: "-14 for YouTube/Instagram." },
      loudnorm: { type: "boolean" },
      noiseGate: { type: "boolean" },
      noiseGateDb: { type: "number", min: -80, max: -20 },
      deHum: { type: "boolean" },
      humFreq: { type: "enum", values: [50, 60] },
      clearVoice: { type: "integer", min: 0, max: 3, desc: "Remove steady background noise (fan, AC, traffic) under speech: 0 off, 1 light, 2 medium, 3 strong." },
      duck: { type: "boolean", desc: "Lower music under speech." },
      duckingDb: { type: "number", min: -30, max: 0 }
    }
  },
  add_music: {
    group: "look",
    desc: "Add a music bed on A3 under the whole video, trimmed and faded at the end. Give mediaId, or mood for the app to pick a track.",
    media: true,
    params: {
      mediaId: { type: "string" },
      mood: { type: "string", desc: "e.g. upbeat, calm, festive. Used when there is no mediaId." },
      gainDb: { type: "number", min: -40, max: 6, desc: "Default -8." },
      duck: { type: "boolean", desc: "Lower under speech. Default true." },
      atSec: T("Start. Default 0."),
      fadeOutSec: T("Default 1.5.", { max: 10 })
    }
  },
  add_voiceover_tts: {
    group: "look",
    desc: "Add a spoken voiceover (stock voices, Indian languages) on A2. The app generates it before applying.",
    media: true,
    params: {
      text: { type: "string", required: true, maxLength: 2000 },
      atSec: T("Start.", { required: true }),
      voice: { type: "string" },
      language: { type: "string", desc: "e.g. hi-IN, en-IN, ta-IN." },
      mediaId: { type: "string", desc: "Filled in by the app once generated." }
    }
  },
  add_broll: {
    group: "look",
    desc: "Cover part of the video with B-roll on V2. Give mediaId, or query for the app to find stock footage.",
    media: true,
    params: {
      atSec: T("Start.", { required: true }),
      durationSec: T("Length.", { required: true, min: 0.3, max: 60 }),
      query: { type: "string", maxLength: 120 },
      mediaId: { type: "string" }
    }
  },
  add_sticker: {
    group: "look",
    desc: "Pop a sticker in on a free overlay track.",
    media: true,
    params: {
      atSec: T("Start.", { required: true }),
      durationSec: T("Default 3.", { min: 0.3, max: 30 }),
      stickerId: { type: "string", desc: "From list_stickers." },
      libraryId: { type: "string", desc: "From search_library: a Belvoid Library item (sticker, lower third, title, callout, 3D…)." },
      values: { type: "object", desc: "Fill-in text for a library item's fields, by key (from search_library)." },
      mediaId: { type: "string", desc: "Filled in by the app once drawn." },
      scale: { type: "number", min: 0.05, max: 2 },
      posX: { type: "number", min: -4000, max: 4000 },
      posY: { type: "number", min: -4000, max: 4000 }
    }
  },
  // ---- format and structure
  reframe: {
    group: "format",
    desc: "Change the video shape (9:16, 1:1, 16:9, 4:5). Optional per-clip pan keyframes from Smart Reframe.",
    params: {
      aspect: { type: "enum", values: Object.keys(ASPECTS), required: true },
      fit: { type: "enum", values: FIT_MODES, desc: "How V1 fills the new frame. Default fill." },
      keyframes: { type: "object", desc: "{clipId: [{t, posX, posY?}]} with t in seconds from the clip start." }
    }
  },
  add_marker: {
    group: "format",
    desc: "Add a timeline marker.",
    params: { atSec: T("Where.", { required: true }), label: { type: "string", maxLength: 80 } }
  },
  add_chapters: {
    group: "format",
    desc: "Add YouTube chapter markers. The first chapter should start at 0.",
    params: { chapters: { type: "array", items: "chapter", required: true, desc: "[{atSec, title}]" } }
  },
  make_variants: {
    group: "output",
    desc: "Make several separate videos (e.g. 3 Shorts) from this project. They are stored on the project; the main edit is not changed by this step. Each variant is built from the main edit (after the plan's other steps) by keeping its ranges (base timeline seconds) and then applying its own steps, whose times are seconds of the variant (0 = its first frame). One make_variants step per plan.",
    params: { variants: { type: "array", items: "variant", required: true, desc: "[{title, ranges:[[startSec,endSec],...]}], 1 to 10 variants." } }
  }
});

export const OP_NAMES = Object.freeze(Object.keys(OP_SPECS));
/** Ops a plan may never contain (they are buttons the user presses). */
export const REFUSED_OPS = Object.freeze(["export", "export_captions", "render", "upload", "publish", "delete_project"]);

// ------------------------------------------------------------------------------ JSON Schema

function paramSchema(p) {
  const s = {};
  switch (p.type) {
    case "number":
    case "integer":
      s.type = p.type;
      if (p.min !== undefined) s.minimum = p.min;
      if (p.max !== undefined) s.maximum = p.max;
      break;
    case "enum":
      if (p.values.every((v) => typeof v === "number")) s.type = "number";
      else s.type = "string";
      s.enum = [...p.values];
      break;
    case "color":
      s.type = "string";
      s.pattern = "^#[0-9A-Fa-f]{6}$";
      break;
    case "ranges":
      s.type = "array";
      s.items = { type: "array", items: { type: "number", minimum: 0 }, minItems: 2, maxItems: 2 };
      s.minItems = 1;
      break;
    case "array":
      s.type = "array";
      if (p.items === "string") s.items = { type: "string" };
      else if (p.items === "caption")
        s.items = { type: "object", properties: { startSec: { type: "number" }, endSec: { type: "number" }, text: { type: "string" } }, required: ["startSec", "endSec", "text"] };
      else if (p.items === "chapter") s.items = { type: "object", properties: { atSec: { type: "number" }, title: { type: "string" } }, required: ["atSec", "title"] };
      else if (p.items === "variant")
        s.items = {
          type: "object",
          properties: { title: { type: "string" }, ranges: paramSchema({ type: "ranges" }) },
          required: ["ranges"]
        };
      break;
    default:
      s.type = p.type;
  }
  if (p.maxLength) s.maxLength = p.maxLength;
  if (p.desc) s.description = p.desc;
  return s;
}

/** JSON Schema for one op's args. */
export function argsSchema(op) {
  const spec = OP_SPECS[op];
  if (!spec) return null;
  const properties = {};
  const required = [];
  for (const [k, p] of Object.entries(spec.params)) {
    properties[k] = paramSchema(p);
    if (p.required) required.push(k);
  }
  return { type: "object", properties, required, additionalProperties: false };
}

/**
 * Tool definitions (Anthropic / MCP shape) for edit ops: [{name, description, input_schema}].
 * Each tool's input is the op's args plus an optional `say` (one plain-language reason).
 */
export function toolDefinitions({ ops = OP_NAMES } = {}) {
  return ops
    .filter((op) => OP_SPECS[op])
    .map((op) => {
      const schema = argsSchema(op);
      schema.properties.say = { type: "string", description: "One short plain-language reason shown to the user." };
      return { name: op, description: OP_SPECS[op].desc, input_schema: schema };
    });
}

/** JSON Schema for a whole plan. */
export function planSchema() {
  return {
    $id: "https://belvoid.app/schemas/edit-ops-v1.json",
    type: "object",
    required: ["version", "steps"],
    properties: {
      version: { const: EDIT_OPS_VERSION },
      title: { type: "string" },
      allowLargeRemoval: { type: "boolean", description: "True only after the user agreed to remove more than 40%." },
      steps: {
        type: "array",
        maxItems: MAX_STEPS,
        items: {
          oneOf: OP_NAMES.map((op) => ({
            type: "object",
            required: ["op", "args"],
            properties: { id: { type: "string" }, say: { type: "string" }, op: { const: op }, args: argsSchema(op) }
          }))
        }
      }
    }
  };
}

// ------------------------------------------------------------------------------ plan shape

export class EditOpsError extends Error {
  constructor(message, errors = []) {
    super(message);
    this.name = "EditOpsError";
    this.errors = errors;
  }
}

/**
 * Accept the shapes producers use and return `{version, title, allowLargeRemoval, steps:[{id, say, op, args}]}`:
 *  - a plan object, or a bare array of steps
 *  - step as {op, args}, flat {op, ...args}, or {op: {op, ...args}} (Copilot server)
 *  - `text` / `reason` are folded into `say`.
 */
export function normalizePlan(input) {
  const raw = Array.isArray(input) ? { steps: input } : input && typeof input === "object" ? input : { steps: [] };
  const steps = (Array.isArray(raw.steps) ? raw.steps : Array.isArray(raw.ops) ? raw.ops : []).map((s, i) => {
    const st = s && typeof s === "object" ? s : {};
    let op = st.op;
    let args;
    if (op && typeof op === "object") {
      const { op: name, ...rest } = op;
      op = name;
      args = rest;
    } else if (st.args && typeof st.args === "object") {
      args = { ...st.args };
    } else {
      const { op: _o, id: _i, say: _s, text: _t, reason: _r, why: _w, ...rest } = st;
      args = rest;
    }
    if (op === "make_variants" && Array.isArray(args.variants)) args = { ...args, variants: args.variants.map(normalizeVariant) };
    const sayParts = [st.say, st.text, st.reason, st.why].filter((x) => typeof x === "string" && x.trim());
    return { id: String(st.id || `s${i + 1}`), say: sayParts.length ? [...new Set(sayParts)].join(" — ") : "", op: String(op || ""), args: args || {} };
  });
  return {
    version: raw.version || EDIT_OPS_VERSION,
    title: typeof raw.title === "string" ? raw.title : "",
    allowLargeRemoval: raw.allowLargeRemoval === true,
    steps
  };
}

/** Variant shapes: {title|name, ranges:[[s,e]] | range:{start|startSec, end|endSec}, why?, steps?} */
function normalizeVariant(v, i) {
  const o = v && typeof v === "object" ? v : {};
  let ranges = o.ranges;
  if (!ranges && o.range && typeof o.range === "object") {
    const a = o.range.startSec ?? o.range.start;
    const b = o.range.endSec ?? o.range.end;
    ranges = [[a, b]];
  } else if (!ranges && Array.isArray(o.range)) ranges = [o.range];
  const out = { title: String(o.title || o.name || `Variant ${i + 1}`), ranges };
  if (o.id) out.id = String(o.id);
  if (o.why || o.say) out.say = String(o.why || o.say);
  if (Array.isArray(o.steps)) out.steps = normalizePlan({ steps: o.steps }).steps;
  return out;
}

// ------------------------------------------------------------------------------ helpers

const r3 = (n) => Math.round(Number(n) * 1000) / 1000;
const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);
const speedOf = (c) => Math.max(0.25, num(c.speed, 1) || 1);
const startOf = (c) => num(c.timelineStartSec);
export const clipDuration = (c) => Math.max(0.01, (num(c.endSec) - num(c.startSec)) / speedOf(c));
const endOf = (c) => startOf(c) + clipDuration(c);
const clone = (o) => (o === undefined ? o : JSON.parse(JSON.stringify(o)));
const EPS = 0.001;
const MIN_PIECE = 0.04;

let idSeq = 0;
function newId(prefix) {
  idSeq += 1;
  return `${prefix}_${Date.now().toString(36)}_op${idSeq}`;
}

/** Copy an EDL; waveform `peaks` arrays are shared, not copied. */
export function cloneEdl(edl) {
  const walk = (v, key) => {
    if (key === "peaks" && Array.isArray(v)) return v;
    if (Array.isArray(v)) return v.map((x) => walk(x, ""));
    if (v && typeof v === "object") {
      const o = {};
      for (const k of Object.keys(v)) o[k] = walk(v[k], k);
      return o;
    }
    return v;
  };
  const out = walk(edl || {}, "");
  for (const k of ["videoClips", "audioClips", "captions", "motionGraphics", "markers"]) if (!Array.isArray(out[k])) out[k] = [];
  if (!out.tracks || typeof out.tracks !== "object") out.tracks = {};
  return out;
}

/** Program length: the end of the last V1 clip (what export renders). Falls back to all clips. */
export function videoDuration(edl) {
  let v1 = 0;
  let any = 0;
  for (const c of edl?.videoClips || []) {
    any = Math.max(any, endOf(c));
    if (c.track === "V1") v1 = Math.max(v1, endOf(c));
  }
  for (const c of edl?.audioClips || []) any = Math.max(any, endOf(c));
  return r3(v1 || any);
}

const isLocked = (edl, track) => Boolean(edl?.tracks?.[track]?.locked);
const isMusicTrack = (edl, track) => (edl?.tracks?.[track]?.role || "") === "music" && String(track).startsWith("A");

function findAny(edl, id) {
  for (const [key, kind] of [["videoClips", "video"], ["audioClips", "audio"], ["captions", "caption"], ["motionGraphics", "graphic"], ["markers", "marker"]]) {
    const item = (edl[key] || []).find((x) => x && x.id === id);
    if (item) return { kind, key, item };
  }
  return null;
}

/** Merge and sort [a,b] ranges. */
export function mergeRanges(ranges) {
  const rs = (ranges || [])
    .map(([a, b]) => [Math.min(a, b), Math.max(a, b)])
    .filter(([a, b]) => b - a > EPS)
    .sort((x, y) => x[0] - y[0]);
  const out = [];
  for (const r of rs) {
    const last = out[out.length - 1];
    if (last && r[0] <= last[1] + EPS) last[1] = Math.max(last[1], r[1]);
    else out.push([r[0], r[1]]);
  }
  return out;
}
const rangesLength = (rs) => rs.reduce((n, [a, b]) => n + (b - a), 0);

/** Complement of keep ranges inside [0, total]. */
function complement(keeps, total) {
  const ks = mergeRanges(keeps.map(([a, b]) => [Math.max(0, a), Math.min(total, b)]));
  const out = [];
  let cur = 0;
  for (const [a, b] of ks) {
    if (a > cur + EPS) out.push([cur, a]);
    cur = Math.max(cur, b);
  }
  if (total > cur + EPS) out.push([cur, total]);
  return out;
}

// ------------------------------------------------------------------------------ transcript words

/**
 * Words heard on V1 in timeline seconds, from `edl.transcripts` (source time, per media id):
 * `[{text, ts, te, clipId}]`. Same rule as desktop/transcript-core.js timelineWords.
 */
export function transcriptWords(edl, transcripts = edl?.transcripts) {
  const v1 = (edl?.videoClips || []).filter((c) => c.track === "V1" && !c.freeze && !c.muteAudio).sort((a, b) => startOf(a) - startOf(b));
  const out = [];
  for (const clip of v1) {
    const tr = transcripts?.[clip.mediaId];
    if (!tr || !Array.isArray(tr.words)) continue;
    const sp = speedOf(clip);
    for (const w of tr.words) {
      const mid = (num(w.s) + num(w.e)) / 2;
      if (mid < clip.startSec || mid >= clip.endSec) continue;
      const s = Math.max(num(w.s), clip.startSec);
      const e = Math.min(num(w.e), clip.endSec);
      out.push({ text: String(w.t ?? w.text ?? ""), ts: r3(startOf(clip) + (s - clip.startSec) / sp), te: r3(startOf(clip) + (e - clip.startSec) / sp), clipId: clip.id });
    }
  }
  return out;
}
const hasTranscript = (edl) => transcriptWords(edl).length > 0;

/**
 * Auto zoom punch-ins as `scale` keyframes on V1 clips (times = current timeline seconds).
 * Without explicit times: sentence starts from the transcript, at least `everySec` apart, else
 * a steady rhythm. Clips that already have scale keyframes near a moment are left alone.
 * Returns how many punches were added.
 */
export function zoomPunchMoments(edl, { everySec = 5, transcripts } = {}) {
  const gap = Math.max(2, num(everySec, 5));
  const dur = videoDuration(edl);
  const words = transcriptWords(edl, transcripts || edl?.transcripts);
  const out = [];
  if (words.length) {
    let last = -Infinity;
    for (let i = 0; i < words.length; i++) {
      const prev = words[i - 1];
      const starts = !prev || /[.!?।]$/.test(prev.text.trim()) || words[i].ts - prev.te > 0.6;
      if (!starts || words[i].ts < 0.4 || words[i].ts - last < gap) continue;
      out.push(words[i].ts);
      last = words[i].ts;
    }
  }
  // Fill long stretches with no sentence start (or no transcript) with a steady rhythm.
  for (let t = 1; t < dur - 1; t += gap) {
    if (!out.some((x) => Math.abs(x - t) < gap * 0.75)) out.push(r3(t));
  }
  return out.sort((x, y) => x - y).slice(0, 40);
}

function addZoomPunches(draft, a, at, transcripts) {
  const strength = Math.min(1.4, Math.max(1.03, num(a.strength, 1.15)));
  const hold = Math.min(4, Math.max(0.3, num(a.holdSec, 1.2)));
  const moments = (at || zoomPunchMoments(draft, { everySec: a.everySec, transcripts })).filter((t) => Number.isFinite(t)).sort((x, y) => x - y);
  const v1 = draft.videoClips.filter((c) => c.track === "V1" && !c.userLocked);
  let added = 0;
  for (const t of moments) {
    const c = v1.find((x) => t >= startOf(x) && t < endOf(x) - 0.4);
    if (!c) continue;
    const local = r3(t - startOf(c));
    const len = clipDuration(c);
    const inEnd = Math.min(local + 0.18, len);
    const holdEnd = Math.min(local + 0.18 + hold, len - 0.05);
    const outEnd = Math.min(holdEnd + 0.35, len);
    if (holdEnd <= inEnd) continue;
    c.keyframes = { ...(c.keyframes || {}) };
    const keys = Array.isArray(c.keyframes.scale) ? [...c.keyframes.scale] : [];
    if (keys.some((k) => num(k.t) > local - 0.3 && num(k.t) < outEnd + 0.3)) continue;
    const base = num(c.scale, 1) || 1;
    keys.push({ t: local, v: base, ease: "easeOut" }, { t: r3(inEnd), v: r3(base * strength), ease: "linear" }, { t: r3(holdEnd), v: r3(base * strength), ease: "easeOut" }, { t: r3(outEnd), v: base, ease: "linear" });
    c.keyframes.scale = keys.sort((x, y) => x.t - y.t);
    added += 1;
  }
  return added;
}
const normWord = (t) => String(t || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

function fillerRanges(words, fillers, padSec) {
  const set = new Set((fillers && fillers.length ? fillers : DEFAULT_FILLERS).map(normWord));
  const out = [];
  for (let i = 0; i < words.length; i++) {
    if (!set.has(normWord(words[i].text))) continue;
    const prev = words[i - 1];
    const next = words[i + 1];
    const a = prev && prev.clipId === words[i].clipId ? Math.max(prev.te + padSec, words[i].ts - 0.25) : words[i].ts;
    const b = next && next.clipId === words[i].clipId ? Math.max(words[i].te, next.ts - padSec) : words[i].te;
    if (b - a > 0.03) out.push([r3(Math.min(a, words[i].ts)), r3(b)]);
  }
  return mergeRanges(out);
}

function pauseRangesFromWords(words, minSec, keepSec) {
  const out = [];
  for (let i = 1; i < words.length; i++) {
    const a = words[i - 1];
    const b = words[i];
    if (a.clipId !== b.clipId) continue;
    if (b.ts - a.te < minSec) continue;
    out.push([r3(a.te + keepSec / 2), r3(b.ts - keepSec / 2)]);
  }
  return out;
}

function captionsFromWords(words, { vertical, maxWords }) {
  const mw = maxWords || (vertical ? 3 : 7);
  const mc = vertical ? 18 : 42;
  const lines = [];
  let cur = [];
  const flush = () => {
    if (cur.length) lines.push(cur);
    cur = [];
  };
  for (const w of words) {
    const prev = cur[cur.length - 1];
    const len = cur.reduce((n, x) => n + x.text.length + 1, 0) + w.text.length;
    if (prev && (w.ts - prev.te > 0.45 || cur.length >= mw || len > mc || prev.clipId !== w.clipId)) flush();
    cur.push(w);
    if (/[.?!।॥]$/.test(w.text)) flush();
  }
  flush();
  return lines.map((ws) => ({
    startSec: ws[0].ts,
    endSec: r3(Math.max(ws[ws.length - 1].te, ws[0].ts + 0.5)),
    text: ws.map((w) => w.text).join(" "),
    words: ws.map((w) => ({ text: w.text, startSec: w.ts, endSec: r3(Math.max(w.te, w.ts + 0.05)) }))
  }));
}

// ------------------------------------------------------------------------------ time map

/**
 * Base time -> current time. Each structural step pushes one piece:
 *  {kind:"cut", a, b}     current-time span removed
 *  {kind:"insert", at, len}
 *  {kind:"stretch", a, b, k}  span [a,b] now lasts (b-a)*k
 */
class TimeMap {
  constructor() {
    this.parts = [];
  }
  push(p) {
    this.parts.push(p);
  }
  map(t) {
    let x = t;
    for (const p of this.parts) {
      if (p.kind === "cut") x = x <= p.a ? x : x >= p.b ? x - (p.b - p.a) : p.a;
      else if (p.kind === "insert") x = x >= p.at - EPS ? x + p.len : x;
      else if (p.kind === "stretch") x = x <= p.a ? x : x >= p.b ? x + (p.b - p.a) * (p.k - 1) : p.a + (x - p.a) * p.k;
    }
    return r3(x);
  }
}

// ------------------------------------------------------------------------------ structural edits (current time)

function shiftKeyframes(clip, cutTl) {
  if (!clip.keyframes || typeof clip.keyframes !== "object") return;
  const out = {};
  for (const [prop, keys] of Object.entries(clip.keyframes)) {
    if (!Array.isArray(keys)) continue;
    const moved = keys.map((k) => ({ ...k, t: r3(num(k.t) - cutTl) })).filter((k) => k.t >= -EPS);
    if (moved.length) out[prop] = moved.map((k) => ({ ...k, t: Math.max(0, k.t) }));
  }
  clip.keyframes = out;
}
function dropKeyframesAfter(clip, tl) {
  if (!clip.keyframes || typeof clip.keyframes !== "object") return;
  for (const prop of Object.keys(clip.keyframes)) {
    if (Array.isArray(clip.keyframes[prop])) clip.keyframes[prop] = clip.keyframes[prop].filter((k) => num(k.t) <= tl + EPS);
  }
}

/** Remove the current-time span [a,b] from the project. Returns what changed. */
function cutSpan(edl, a, b, report) {
  if (b - a <= EPS) return;
  const len = b - a;
  for (const key of ["videoClips", "audioClips"]) {
    const prefix = key === "videoClips" ? "vclip" : "aclip";
    const out = [];
    for (const c of edl[key]) {
      if (isLocked(edl, c.track)) {
        out.push(c);
        continue;
      }
      if (key === "audioClips" && isMusicTrack(edl, c.track)) {
        // Music beds keep playing; only their start moves with the cut.
        const t0 = startOf(c);
        if (t0 >= b) c.timelineStartSec = r3(t0 - len);
        else if (t0 > a) c.timelineStartSec = r3(a);
        out.push(c);
        report.musicTouched = true;
        continue;
      }
      const orig = { startSec: c.startSec, endSec: c.endSec, timelineStartSec: c.timelineStartSec };
      const pieces = cutClipFromOrig(c, orig, a, b, prefix);
      if (!pieces.length) report.removedIds.push(c.id);
      out.push(...pieces);
    }
    edl[key] = out;
  }
  const mapSpan = (t) => (t <= a ? t : t >= b ? t - len : a);
  edl.captions = edl.captions
    .map((cap) => {
      const s = num(cap.startSec);
      const e = num(cap.endSec);
      if (e <= a + EPS) return cap;
      if (s >= b - EPS) return shiftSpan(cap, -len);
      if (s >= a - EPS && e <= b + EPS) return null;
      const out = { ...cap, startSec: r3(mapSpan(s)), endSec: r3(mapSpan(e)) };
      if (Array.isArray(cap.words)) {
        out.words = cap.words
          .filter((w) => {
            const m = (num(w.startSec) + num(w.endSec)) / 2;
            return m < a || m > b;
          })
          .map((w) => ({ ...w, startSec: r3(mapSpan(num(w.startSec))), endSec: r3(mapSpan(num(w.endSec))) }));
        if (!out.words.length) return null;
        out.text = out.words.map((w) => w.text).join(" ");
      }
      return out.endSec - out.startSec >= 0.15 ? out : null;
    })
    .filter(Boolean);
  edl.motionGraphics = edl.motionGraphics
    .map((g) => {
      const s = num(g.startSec);
      const e = num(g.endSec);
      if (e <= a + EPS) return g;
      if (s >= b - EPS) return shiftSpan(g, -len);
      if (s >= a - EPS && e <= b + EPS) return null;
      return { ...g, startSec: r3(mapSpan(s)), endSec: r3(mapSpan(e)) };
    })
    .filter((g) => g && g.endSec - g.startSec >= 0.2);
  edl.markers = edl.markers.map((m) => ({ ...m, t: r3(mapSpan(num(m.t))) }));
}

function cutClipFromOrig(c, orig, a, b, prefix) {
  const t0 = num(orig.timelineStartSec);
  const sp = speedOf(c);
  const t1 = t0 + Math.max(0.01, (orig.endSec - orig.startSec) / sp);
  const len = b - a;
  if (b <= t0 + EPS) {
    c.timelineStartSec = r3(t0 - len);
    return [c];
  }
  if (a >= t1 - EPS) return [c];
  const pieces = [];
  let right = null;
  if (t1 - b >= MIN_PIECE) {
    right = clone({ ...c, peaks: undefined });
    right.peaks = c.peaks;
    const cutTl = b - t0;
    if (c.freeze) {
      right.startSec = orig.startSec;
      right.endSec = r3(orig.startSec + (t1 - b) * sp);
    } else {
      right.startSec = r3(orig.startSec + cutTl * sp);
      right.endSec = orig.endSec;
    }
    right.timelineStartSec = r3(a);
    right.fadeInSec = 0;
    if (right.transition) right.transition = "cut";
    shiftKeyframes(right, cutTl);
  }
  if (a - t0 >= MIN_PIECE) {
    const keep = a - t0;
    c.endSec = r3(orig.startSec + keep * sp);
    c.fadeOutSec = 0;
    dropKeyframesAfter(c, keep);
    pieces.push(c);
    if (right) {
      right.id = newId(prefix);
      pieces.push(right);
    }
  } else if (right) {
    right.id = c.id; // the clip keeps its id when only its head was cut
    pieces.push(right);
  }
  return pieces;
}

function shiftSpan(item, d) {
  const out = { ...item, startSec: r3(Math.max(0, num(item.startSec) + d)), endSec: r3(Math.max(0, num(item.endSec) + d)) };
  if (Array.isArray(item.words)) out.words = item.words.map((w) => ({ ...w, startSec: r3(num(w.startSec) + d), endSec: r3(num(w.endSec) + d) }));
  return out;
}

/** Push everything that starts at/after `at` later by `len` (except ids in `skip`). */
function insertTime(edl, at, len, skip = new Set()) {
  for (const key of ["videoClips", "audioClips"]) {
    for (const c of edl[key]) {
      if (skip.has(c.id) || isLocked(edl, c.track)) continue;
      if (key === "audioClips" && isMusicTrack(edl, c.track)) continue;
      if (startOf(c) >= at - EPS) c.timelineStartSec = r3(startOf(c) + len);
    }
  }
  edl.captions = edl.captions.map((c) => (num(c.startSec) >= at - EPS ? shiftSpan(c, len) : c));
  edl.motionGraphics = edl.motionGraphics.map((g) => (num(g.startSec) >= at - EPS ? shiftSpan(g, len) : g));
  edl.markers = edl.markers.map((m) => (num(m.t) >= at - EPS ? { ...m, t: r3(num(m.t) + len) } : m));
}

/** Split one clip at current time t. Returns the right piece's id or null. */
function splitClip(edl, key, clip, t) {
  const t0 = startOf(clip);
  const rel = t - t0;
  if (rel < 0.05 || rel > clipDuration(clip) - 0.05) return null;
  const sp = speedOf(clip);
  const right = clone({ ...clip, peaks: undefined });
  right.peaks = clip.peaks;
  right.id = newId(key === "videoClips" ? "vclip" : "aclip");
  right.timelineStartSec = r3(t);
  if (clip.freeze) {
    right.endSec = r3(clip.startSec + (clipDuration(clip) - rel) * sp);
    clip.endSec = r3(clip.startSec + rel * sp);
  } else {
    right.startSec = r3(clip.startSec + rel * sp);
    clip.endSec = right.startSec;
  }
  right.transition = "cut";
  right.fadeInSec = 0;
  clip.fadeOutSec = 0;
  shiftKeyframes(right, rel);
  dropKeyframesAfter(clip, rel);
  clip.userLocked = true;
  right.userLocked = true;
  const list = edl[key];
  list.splice(list.indexOf(clip) + 1, 0, right);
  return right.id;
}

/** Overwrite: cut away what `winner` covers on its own track (never on V1). */
function carve(edl, key, winner) {
  if (winner.track === "V1") return;
  const a = startOf(winner);
  const b = endOf(winner);
  const out = [];
  for (const c of edl[key]) {
    if (c === winner || c.track !== winner.track || endOf(c) <= a + EPS || startOf(c) >= b - EPS) {
      out.push(c);
      continue;
    }
    const orig = { startSec: c.startSec, endSec: c.endSec, timelineStartSec: c.timelineStartSec };
    // cut [a,b] out of c without moving anything after it
    const pieces = cutClipFromOrig(c, orig, a, b, key === "videoClips" ? "vclip" : "aclip");
    for (const p of pieces) if (startOf(p) >= a - EPS && p !== c) p.timelineStartSec = r3(startOf(p) + (b - a));
    out.push(...pieces);
  }
  edl[key] = out;
}

function compactV1(edl) {
  const v1 = edl.videoClips.filter((c) => c.track === "V1").sort((x, y) => startOf(x) - startOf(y));
  let cur = 0;
  for (const c of v1) {
    c.timelineStartSec = r3(cur);
    cur += clipDuration(c);
  }
}

function sortAll(edl) {
  const byStart = (x, y) => startOf(x) - startOf(y);
  edl.videoClips.sort((x, y) => (x.track === y.track ? byStart(x, y) : x.track < y.track ? -1 : 1));
  edl.audioClips.sort((x, y) => (x.track === y.track ? byStart(x, y) : x.track < y.track ? -1 : 1));
  edl.captions.sort((x, y) => num(x.startSec) - num(y.startSec));
  edl.motionGraphics.sort((x, y) => num(x.startSec) - num(y.startSec));
  edl.markers.sort((x, y) => num(x.t) - num(y.t));
}

/** Trim music beds that now run past the end of the video, with a fade. */
function fitMusic(edl, fadeOutSec = 1.5) {
  const end = videoDuration(edl);
  if (end <= 0) return;
  edl.audioClips = edl.audioClips.filter((c) => {
    if (!isMusicTrack(edl, c.track) || isLocked(edl, c.track)) return true;
    if (startOf(c) >= end - 0.05) return false;
    if (endOf(c) > end + 0.01) {
      c.endSec = r3(c.startSec + (end - startOf(c)) * speedOf(c));
      c.fadeOutSec = Math.min(fadeOutSec, (end - startOf(c)) / 2);
    }
    return true;
  });
}

// ------------------------------------------------------------------------------ validation

function checkParam(name, p, v, errs, at) {
  const bad = (msg) => errs.push({ ...at, code: "BAD_ARG", message: `${name}: ${msg}` });
  switch (p.type) {
    case "number":
    case "integer": {
      if (typeof v !== "number" || !Number.isFinite(v)) return bad("must be a number");
      if (p.type === "integer" && !Number.isInteger(v)) return bad("must be a whole number");
      if (p.min !== undefined && v < p.min) return bad(`must be at least ${p.min}`);
      if (p.max !== undefined && v > p.max) return bad(`must be at most ${p.max}`);
      return;
    }
    case "string":
      if (typeof v !== "string") return bad("must be text");
      if (p.maxLength && v.length > p.maxLength) return bad(`is longer than ${p.maxLength} characters`);
      return;
    case "boolean":
      if (typeof v !== "boolean") bad("must be true or false");
      return;
    case "enum":
      if (!p.values.includes(v)) bad(`must be one of ${p.values.join(", ")}`);
      return;
    case "color":
      if (typeof v !== "string" || !/^#[0-9A-Fa-f]{6}$/.test(v)) bad("must be a colour like #FFD400");
      return;
    case "object":
      if (!v || typeof v !== "object" || Array.isArray(v)) bad("must be an object");
      return;
    case "ranges":
      if (!Array.isArray(v) || !v.length) return bad("must be a list of [startSec, endSec]");
      for (const r of v) {
        if (!Array.isArray(r) || r.length !== 2 || !r.every((x) => typeof x === "number" && Number.isFinite(x) && x >= 0) || r[1] <= r[0])
          return bad("each range must be [startSec, endSec] with endSec > startSec >= 0");
      }
      return;
    case "array": {
      if (!Array.isArray(v)) return bad("must be a list");
      for (const x of v) {
        if (p.items === "string" && typeof x !== "string") return bad("must be a list of text");
        if (p.items === "number" && !(typeof x === "number" && Number.isFinite(x) && x >= 0)) return bad("must be a list of seconds");
        if (p.items === "caption" && !(x && Number.isFinite(x.startSec) && Number.isFinite(x.endSec) && x.endSec > x.startSec && typeof x.text === "string"))
          return bad("each caption needs startSec < endSec and text");
        if (p.items === "chapter" && !(x && Number.isFinite(x.atSec) && x.atSec >= 0 && typeof x.title === "string" && x.title.trim()))
          return bad("each chapter needs atSec and title");
        if (p.items === "variant") {
          if (!x || typeof x !== "object") return bad("each variant needs ranges");
          checkParam(`${name}.ranges`, { type: "ranges" }, x.ranges, errs, at);
          if (x.steps !== undefined && !Array.isArray(x.steps)) return bad("variant steps must be a list");
        }
      }
      return;
    }
  }
}

const fmt = (s) => {
  const t = Math.max(0, num(s));
  const m = Math.floor(t / 60);
  return `${m}:${(t - m * 60).toFixed(1).padStart(4, "0")}`;
};

/**
 * Base-time spans each step removes from the video (for the 40% guard and the red preview).
 * Macro steps (remove_fillers / remove_pauses) are measured on the base transcript.
 */
function removalOf(step, base, words) {
  const a = step.args;
  const dur = videoDuration(base);
  switch (step.op) {
    case "cut_range":
      return [[Math.max(0, a.startSec), Math.min(dur, a.endSec)]];
    case "keep_ranges": {
      if (a.clipId) {
        const c = base.videoClips.find((x) => x.id === a.clipId);
        if (!c) return [];
        const keepsTl = a.ranges.map(([s, e]) => [startOf(c) + (Math.max(s, c.startSec) - c.startSec) / speedOf(c), startOf(c) + (Math.min(e, c.endSec) - c.startSec) / speedOf(c)]).filter(([s, e]) => e > s);
        return complement([[0, startOf(c)], ...keepsTl], endOf(c));
      }
      return complement(a.ranges, dur);
    }
    case "remove_fillers":
      return fillerRanges(words, a.words, a.padSec ?? 0.04);
    case "remove_pauses":
      return pauseRangesFromWords(words, a.minSec ?? 0.7, a.keepSec ?? 0.3);
    case "delete_clip": {
      const f = findAny(base, a.clipId);
      if (f && f.kind === "video" && f.item.track === "V1") return [[startOf(f.item), endOf(f.item)]];
      return [];
    }
    default:
      return [];
  }
}

/** The steps of one variant: its keep_ranges first, then every other step. */
export function planVariants(input) {
  const plan = normalizePlan(input);
  const vStep = plan.steps.find((s) => s.op === "make_variants");
  if (!vStep) return [plan];
  const rest = plan.steps.filter((s) => s.op !== "make_variants");
  return (vStep.args.variants || []).map((v, i) => ({
    ...plan,
    title: v.title || `${plan.title || "Variant"} ${i + 1}`,
    steps: [{ id: `${vStep.id}.v${i + 1}`, say: `Keep the parts for "${v.title || `variant ${i + 1}`}"`, op: "keep_ranges", args: { ranges: v.ranges } }, ...rest],
    then: v.steps || []
  }));
}

/**
 * Check a plan against a project before preview or apply.
 * Returns `{ok, errors, warnings, needsConfirm, removedSec, removedFraction, removedRanges,
 *           baseDurationSec, newDurationSec, unresolved, steps}`.
 * errors/warnings: `[{stepId, op, code, message}]`. `ok` is false when there is any error.
 * Removing more than 40% of the video is an error (REMOVAL_GUARD) unless `plan.allowLargeRemoval`
 * is true (set only after the user agreed) — then it is a warning.
 */
export function validatePlan(edl, input, ctx = {}) {
  const plan = normalizePlan(input);
  const base = cloneEdl(edl);
  const errors = [];
  const warnings = [];
  const unresolved = [];
  const dur = videoDuration(base);
  if (plan.version !== EDIT_OPS_VERSION) errors.push({ stepId: "", op: "", code: "BAD_VERSION", message: `Plan version must be ${EDIT_OPS_VERSION}.` });
  if (!plan.steps.length) errors.push({ stepId: "", op: "", code: "EMPTY_PLAN", message: "The plan has no steps." });
  if (plan.steps.length > MAX_STEPS) errors.push({ stepId: "", op: "", code: "TOO_MANY_STEPS", message: `A plan can have at most ${MAX_STEPS} steps.` });
  const ids = new Set();
  const words = transcriptWords(base, base.transcripts || ctx.transcripts);
  const allowLarge = plan.allowLargeRemoval || ctx.allowLargeRemoval === true;
  let removals = [];
  let variants = 0;

  for (const step of plan.steps) {
    const at = { stepId: step.id, op: step.op };
    const err = (code, message) => errors.push({ ...at, code, message });
    const warn = (code, message) => warnings.push({ ...at, code, message });
    if (ids.has(step.id)) err("DUPLICATE_ID", `Step id ${step.id} is used twice.`);
    ids.add(step.id);
    if (REFUSED_OPS.includes(step.op)) {
      err("REFUSED_OP", `${step.op} is never part of a plan; the user presses Export.`);
      continue;
    }
    const spec = OP_SPECS[step.op];
    if (!spec) {
      err("UNKNOWN_OP", `Unknown op "${step.op}".`);
      continue;
    }
    const a = step.args;
    for (const [k, p] of Object.entries(spec.params)) {
      if (a[k] === undefined || a[k] === null) {
        if (p.required) err("MISSING_ARG", `${k} is required.`);
        continue;
      }
      checkParam(k, p, a[k], errors, at);
    }
    for (const k of Object.keys(a)) if (!spec.params[k]) warn("EXTRA_ARG", `${k} is not used by ${step.op}.`);
    if (errors.some((e) => e.stepId === step.id)) continue;

    // --- project checks
    const clipCheck = (id, { kinds = ["video", "audio"], notLocked = true } = {}) => {
      const f = findAny(base, id);
      if (!f || !kinds.includes(f.kind)) {
        err("CLIP_NOT_FOUND", `No ${kinds.join("/")} item with id ${id}.`);
        return null;
      }
      if (notLocked && (f.kind === "video" || f.kind === "audio") && isLocked(base, f.item.track)) {
        err("LOCKED_TRACK", `Track ${f.item.track} is locked.`);
        return null;
      }
      return f;
    };
    const timeCheck = (k) => {
      if (a[k] !== undefined && a[k] > dur + 0.05) err("OUT_OF_RANGE", `${k} ${fmt(a[k])} is after the end of the video (${fmt(dur)}).`);
    };
    switch (step.op) {
      case "cut_range":
        if (a.endSec <= a.startSec) err("BAD_ARG", "endSec must be after startSec.");
        timeCheck("startSec");
        if (a.endSec > dur + 0.05) warn("CLAMPED", `endSec is past the end (${fmt(dur)}); the cut stops there.`);
        break;
      case "keep_ranges":
        if (a.clipId) {
          const f = clipCheck(a.clipId, { kinds: ["video"] });
          if (f && f.item.track !== "V1") err("BAD_ARG", "keep_ranges with clipId works on V1 clips.");
          if (f && a.ranges.every(([s, e]) => e <= f.item.startSec || s >= f.item.endSec)) err("OUT_OF_RANGE", "No range overlaps the clip's source.");
        } else if (a.ranges.every(([s]) => s >= dur)) err("OUT_OF_RANGE", "Every range starts after the end of the video.");
        break;
      case "remove_fillers":
      case "remove_pauses":
        if (!words.length) err("NO_TRANSCRIPT", "This needs a transcript. Run transcribe first.");
        break;
      case "split_at":
        timeCheck("atSec");
        if (a.clipId) clipCheck(a.clipId);
        else if (isLocked(base, a.track || "V1")) err("LOCKED_TRACK", `Track ${a.track || "V1"} is locked.`);
        break;
      case "delete_clip": {
        const f = clipCheck(a.clipId, { kinds: ["video", "audio", "caption", "graphic", "marker"] });
        if (f && f.kind === "video" && f.item.track === "V1" && base.videoClips.filter((c) => c.track === "V1").length === 1) warn("WHOLE_VIDEO", "This deletes the only clip on V1.");
        break;
      }
      case "move_clip": {
        const f = clipCheck(a.clipId);
        if (!f) break;
        if (f.item.track === "V1") err("BAD_ARG", "V1 clips cannot be moved; cut or keep ranges instead.");
        if (a.track) {
          const sameKind = f.kind === "video" ? OVERLAY_TRACKS.includes(a.track) : AUDIO_TRACKS.includes(a.track);
          if (!sameKind) err("BAD_ARG", `A ${f.kind} clip cannot go on ${a.track}.`);
          if (isLocked(base, a.track)) err("LOCKED_TRACK", `Track ${a.track} is locked.`);
        }
        if (a.toSec === undefined && !a.track) err("MISSING_ARG", "Give toSec and/or track.");
        break;
      }
      case "set_speed":
      case "set_clip":
        clipCheck(a.clipId);
        break;
      case "add_zoom_punches":
        if (a.atSecs && a.atSecs.length > 40) err("BAD_ARG", "Give at most 40 zoom moments.");
        if (a.atSecs && a.atSecs.every((t) => t >= dur)) err("OUT_OF_RANGE", "All zoom moments are after the end of the video.");
        if (!base.videoClips.some((c) => c.track === "V1")) err("NO_VIDEO", "Add a video first.");
        break;
      case "set_transition":
        if (a.clipId) {
          const f = clipCheck(a.clipId, { kinds: ["video"] });
          if (f && f.item.track !== "V1") err("BAD_ARG", "Transitions are set on V1 clips.");
        }
        break;
      case "freeze_frame": {
        timeCheck("atSec");
        if (a.clipId) {
          const f = clipCheck(a.clipId, { kinds: ["video"] });
          if (f && f.item.track !== "V1") err("BAD_ARG", "freeze_frame works on V1.");
        } else if (isLocked(base, "V1")) err("LOCKED_TRACK", "Track V1 is locked.");
        break;
      }
      case "add_clip": {
        if (isLocked(base, a.track)) err("LOCKED_TRACK", `Track ${a.track} is locked.`);
        if (!mediaInfo(base, ctx, a.mediaId)) err("MEDIA_UNKNOWN", `Media ${a.mediaId} is not in the project.`);
        if (a.outSec !== undefined && a.inSec !== undefined && a.outSec <= a.inSec) err("BAD_ARG", "outSec must be after inSec.");
        timeCheck("atSec");
        break;
      }
      case "add_captions":
        if (!a.captions && !words.length) err("NO_TRANSCRIPT", "Captions need a transcript (or a captions list). Run transcribe first.");
        if (a.script === "latin" && !a.captions) warn("SCRIPT", "Latin script needs caption text written by the caption tool; the transcript's own script is used.");
        break;
      case "add_title":
      case "add_marker":
        timeCheck("atSec");
        break;
      case "add_chapters": {
        const ch = [...a.chapters].sort((x, y) => x.atSec - y.atSec);
        if (ch.length && ch[0].atSec > 0.05) warn("CHAPTERS", "YouTube needs the first chapter at 0:00.");
        if (ch.some((c) => c.atSec > dur + 0.05)) err("OUT_OF_RANGE", "A chapter starts after the end of the video.");
        break;
      }
      case "apply_template":
        if (typeof ctx.applyTemplate !== "function") err("NEEDS_CONTEXT", "Templates can only be applied inside Studio or the CLI (no template engine here).");
        break;
      case "set_look":
        if (!a.lookId && !a.adjust) err("MISSING_ARG", "Give lookId and/or adjust.");
        if (a.adjust) for (const k of Object.keys(a.adjust)) if (!COLOR_KEYS.includes(k)) warn("EXTRA_ARG", `adjust.${k} is not a colour slider.`);
        break;
      case "add_music":
      case "add_voiceover_tts":
      case "add_broll":
      case "add_sticker":
        if (a.atSec !== undefined) timeCheck("atSec");
        if (!a.mediaId) {
          if (step.op === "add_broll" && !a.query) err("MISSING_ARG", "Give mediaId or query.");
          if (step.op === "add_sticker" && !a.stickerId && !a.libraryId) err("MISSING_ARG", "Give mediaId, stickerId or libraryId.");
          unresolved.push(step.id);
        } else if (!mediaInfo(base, ctx, a.mediaId)) err("MEDIA_UNKNOWN", `Media ${a.mediaId} is not in the project.`);
        break;
      case "reframe":
        if (a.keyframes) for (const id of Object.keys(a.keyframes)) if (!base.videoClips.some((c) => c.id === id)) err("CLIP_NOT_FOUND", `No video clip ${id} for keyframes.`);
        break;
      case "make_variants":
        variants += 1;
        if (a.variants.length < 1 || a.variants.length > 10) err("BAD_ARG", "Give 1 to 10 variants.");
        a.variants.forEach((v, i) => {
          if (v.ranges && v.ranges.every(([s]) => s >= dur)) err("OUT_OF_RANGE", `Variant ${i + 1} starts after the end of the video.`);
          for (const st of v.steps || []) {
            if (!OP_SPECS[st.op] || st.op === "make_variants") err("UNKNOWN_OP", `Variant ${i + 1}: op "${st.op}" is not allowed.`);
            else for (const [k, p] of Object.entries(OP_SPECS[st.op].params)) if (p.required && st.args[k] == null) err("MISSING_ARG", `Variant ${i + 1}, ${st.op}: ${k} is required.`);
          }
        });
        break;
    }
    const r = removalOf(step, base, words);
    if (r.length && step.op !== "make_variants") removals.push(...r.map(([s, e]) => [Math.max(0, s), Math.min(dur, e)]));
  }
  if (variants > 1) errors.push({ stepId: "", op: "make_variants", code: "BAD_ARG", message: "Only one make_variants step per plan." });

  // Removal guard: per variant when the plan makes variants (each keeps only its ranges, which is the point).
  removals = mergeRanges(removals);
  const removedSec = r3(rangesLength(removals));
  const removedFraction = dur > 0 ? Math.round((removedSec / dur) * 1000) / 1000 : 0;
  let needsConfirm = false;
  if (!variants && removedFraction > MAX_REMOVAL_FRACTION) {
    const message = `This plan removes ${Math.round(removedFraction * 100)}% of the video (${fmt(removedSec)} of ${fmt(dur)}). More than 40% needs the user's OK.`;
    if (allowLarge) warnings.push({ stepId: "", op: "", code: "LARGE_REMOVAL", message });
    else {
      needsConfirm = true;
      errors.push({ stepId: "", op: "", code: "REMOVAL_GUARD", message });
    }
  }
  if (dur > 0 && removedSec >= dur - 0.05 && !variants) errors.push({ stepId: "", op: "", code: "EMPTY_RESULT", message: "The plan removes the whole video." });
  if (!errors.length && ctx.dryRun !== false) {
    try {
      const { edl: after, report } = applyPlan(base, plan, { ...ctx, _skipValidate: true, _keepUnresolved: true });
      for (const w of report.warnings) warnings.push(w);
      for (let i = 0; i < (after.variants || []).length && variants; i++) materializeVariant(after, i, { ...ctx, _skipValidate: true, allowUnresolved: true });
    } catch (e) {
      errors.push({ stepId: e.stepId || "", op: e.op || "", code: "APPLY_FAILED", message: String(e.message || e) });
    }
  }
  return {
    ok: errors.length === 0,
    errors,
    warnings,
    needsConfirm,
    removedSec,
    removedFraction,
    removedRanges: removals.map(([s, e]) => [r3(s), r3(e)]),
    baseDurationSec: dur,
    newDurationSec: r3(Math.max(0, dur - removedSec)),
    unresolved,
    steps: plan.steps.map((s) => ({ id: s.id, op: s.op, say: s.say || describeStep(s) }))
  };
}

function mediaInfo(edl, ctx, mediaId) {
  if (!mediaId) return null;
  const m = ctx?.media && (ctx.media instanceof Map ? ctx.media.get(mediaId) : ctx.media[mediaId]);
  const durOf = (fallback) => (typeof ctx?.mediaDurOf === "function" ? num(ctx.mediaDurOf(mediaId), 0) || fallback : fallback);
  if (m) return { id: mediaId, ...m, durationSec: m.durationSec ?? durOf(undefined) };
  const c = [...edl.videoClips, ...edl.audioClips].find((x) => x.mediaId === mediaId);
  if (c) return { id: mediaId, durationSec: durOf(undefined), kind: c.kind || (edl.audioClips.includes(c) ? "audio" : "video"), name: c.name, sourcePath: c.sourcePath, playbackUrl: c.playbackUrl, proxyPath: c.proxyPath, hasAudio: c.hasAudio, peaks: c.peaks };
  return null;
}

/** A plain-language line for a step without its own `say`. */
export function describeStep(step) {
  const a = step.args || {};
  switch (step.op) {
    case "cut_range":
      return `Cut ${fmt(a.startSec)} to ${fmt(a.endSec)}`;
    case "keep_ranges":
      return `Keep ${a.ranges?.length || 0} part(s), remove the rest`;
    case "remove_fillers":
      return "Remove filler words (um, uh)";
    case "remove_pauses":
      return `Shorten pauses longer than ${a.minSec ?? 0.7}s`;
    case "split_at":
      return `Split at ${fmt(a.atSec)}`;
    case "delete_clip":
      return "Delete a clip";
    case "set_speed":
      return `Set speed to ${a.speed}x`;
    case "add_zoom_punches":
      return a.atSecs?.length ? `Add ${a.atSecs.length} zoom punch-ins` : "Add auto zoom punch-ins";
    case "freeze_frame":
      return `Freeze the frame at ${fmt(a.atSec)} for ${a.durationSec ?? 2}s`;
    case "add_captions":
      return "Add captions";
    case "add_title":
      return `Add ${a.type} title "${a.text}"`;
    case "apply_template":
      return `Apply template ${a.templateId}`;
    case "set_look":
      return `Apply the ${a.lookId || "custom"} look`;
    case "add_music":
      return "Add background music";
    case "add_voiceover_tts":
      return "Add a voiceover";
    case "add_broll":
      return `Add B-roll at ${fmt(a.atSec)}`;
    case "reframe":
      return `Change the shape to ${a.aspect}`;
    case "add_chapters":
      return `Add ${a.chapters?.length || 0} chapters`;
    default:
      return step.op.replace(/_/g, " ");
  }
}

// ------------------------------------------------------------------------------ apply

/**
 * Apply a plan to a copy of `edl`. Returns `{edl, report}`; throws EditOpsError when the plan is
 * invalid. report: {applied:[stepId], skipped:[{stepId, reason}], addedIds, removedIds,
 * removedRanges (base time), warnings}.
 * ctx: {media: {id: {kind, durationSec, name, sourcePath, hasAudio, width, height}},
 *       applyTemplate(draft, templateId, fields) -> number, allowUnresolved}
 */
export function applyPlan(edl, input, ctx = {}) {
  const draft = cloneEdl(edl);
  const report = applyPlanInPlace(draft, input, ctx);
  return { edl: draft, report };
}

/** C-panel shape: the new EDL only. */
export function applyOps(edl, input, ctx = {}) {
  return applyPlan(edl, input, ctx).edl;
}

/** Mutates `draft` (use inside EdlStore.commit for one Undo). Returns the report. */
export function applyPlanInPlace(draft, input, ctx = {}) {
  const plan = normalizePlan(input);
  if (!ctx._skipValidate) {
    const v = validatePlan(draft, plan, { ...ctx, dryRun: false });
    if (!v.ok) throw new EditOpsError(v.errors.map((e) => e.message).join(" "), v.errors);
    if (v.unresolved.length && !ctx.allowUnresolved) {
      throw new EditOpsError(`Steps ${v.unresolved.join(", ")} need media first (resolvePlan).`, v.unresolved.map((id) => ({ stepId: id, code: "UNRESOLVED", message: "Needs media." })));
    }
  }
  for (const k of ["videoClips", "audioClips", "captions", "motionGraphics", "markers"]) if (!Array.isArray(draft[k])) draft[k] = [];
  if (!draft.tracks) draft.tracks = {};

  const base = cloneEdl(draft);
  const baseDur = videoDuration(base);
  const words = transcriptWords(base, base.transcripts || ctx.transcripts);
  const tm = new TimeMap();
  const report = { applied: [], skipped: [], addedIds: [], removedIds: [], removedRanges: [], warnings: [], musicTouched: false };
  const before = new Set(allIds(draft));
  let anyCut = false;

  const cutBase = (s, e) => {
    const a = tm.map(Math.max(0, s));
    const b = tm.map(Math.min(baseDur, e));
    if (b - a > EPS) {
      cutSpan(draft, a, b, report);
      tm.push({ kind: "cut", a, b });
      anyCut = true;
    }
  };

  for (const step of plan.steps) {
    const a = step.args;
    const skip = (reason) => report.skipped.push({ stepId: step.id, reason });
    try {
      switch (step.op) {
        case "cut_range":
          cutBase(a.startSec, a.endSec);
          report.removedRanges.push([a.startSec, Math.min(baseDur, a.endSec)]);
          break;
        case "keep_ranges":
        case "remove_fillers":
        case "remove_pauses": {
          // Cut from the end backwards so each span maps cleanly
          const rs = mergeRanges(removalOf(step, base, words));
          for (let i = rs.length - 1; i >= 0; i--) cutBase(rs[i][0], rs[i][1]);
          report.removedRanges.push(...rs);
          if (!rs.length) skip("nothing to remove");
          break;
        }
        case "delete_clip": {
          const f = findAny(draft, a.clipId);
          if (!f) {
            skip("already gone");
            break;
          }
          if (f.kind === "video" && f.item.track === "V1") {
            const s = startOf(f.item);
            const e = endOf(f.item);
            cutSpan(draft, s, e, report);
            tm.push({ kind: "cut", a: s, b: e });
            anyCut = true;
            const bf = findAny(base, a.clipId);
            if (bf) report.removedRanges.push([startOf(bf.item), endOf(bf.item)]);
          } else {
            draft[f.key] = draft[f.key].filter((x) => x.id !== a.clipId);
            report.removedIds.push(a.clipId);
          }
          break;
        }
        case "split_at": {
          const t = tm.map(a.atSec);
          let n = 0;
          for (const key of ["videoClips", "audioClips"]) {
            for (const c of [...draft[key]]) {
              if (a.clipId ? c.id !== a.clipId : c.track !== (a.track || "V1")) continue;
              if (isLocked(draft, c.track)) continue;
              if (t > startOf(c) && t < endOf(c) && splitClip(draft, key, c, t)) n += 1;
            }
          }
          if (!n) skip("no clip under that time");
          break;
        }
        case "move_clip": {
          const f = findAny(draft, a.clipId);
          if (!f) {
            skip("clip not found");
            break;
          }
          if (a.track) f.item.track = a.track;
          if (a.toSec !== undefined) f.item.timelineStartSec = r3(tm.map(a.toSec));
          f.item.userLocked = true;
          carve(draft, f.key, f.item);
          break;
        }
        case "set_speed": {
          const f = findAny(draft, a.clipId);
          if (!f) {
            skip("clip not found");
            break;
          }
          const c = f.item;
          const t0 = startOf(c);
          const t1 = endOf(c);
          const k = speedOf(c) / a.speed;
          c.speed = a.speed;
          c.userLocked = true;
          if (c.track === "V1") {
            const delta = (t1 - t0) * (k - 1);
            const keep = new Set([c.id]);
            // move V1 and everything else after the clip; stretch items inside it
            if (Math.abs(delta) > EPS) {
              for (const key of ["videoClips", "audioClips"]) {
                for (const x of draft[key]) {
                  if (keep.has(x.id) || isLocked(draft, x.track) || (key === "audioClips" && isMusicTrack(draft, x.track))) continue;
                  const s = startOf(x);
                  if (s >= t1 - EPS) x.timelineStartSec = r3(s + delta);
                  else if (s > t0) x.timelineStartSec = r3(t0 + (s - t0) * k);
                }
              }
              const mapT = (t) => (t <= t0 ? t : t >= t1 ? t + delta : t0 + (t - t0) * k);
              const remap = (it) => {
                const o = { ...it, startSec: r3(mapT(num(it.startSec))), endSec: r3(mapT(num(it.endSec))) };
                if (Array.isArray(it.words)) o.words = it.words.map((w) => ({ ...w, startSec: r3(mapT(num(w.startSec))), endSec: r3(mapT(num(w.endSec))) }));
                return o;
              };
              draft.captions = draft.captions.map(remap);
              draft.motionGraphics = draft.motionGraphics.map(remap);
              draft.markers = draft.markers.map((m) => ({ ...m, t: r3(mapT(num(m.t))) }));
              tm.push({ kind: "stretch", a: t0, b: t1, k });
            }
          } else carve(draft, f.key, c);
          break;
        }
        case "freeze_frame": {
          const t = tm.map(a.atSec);
          const hold = a.durationSec ?? 2;
          const clip = a.clipId
            ? draft.videoClips.find((c) => c.id === a.clipId)
            : draft.videoClips.find((c) => c.track === "V1" && t >= startOf(c) - EPS && t < endOf(c) - EPS);
          if (!clip || clip.kind === "image") {
            skip("no video clip at that time");
            break;
          }
          const rel = Math.max(0, Math.min(clipDuration(clip) - 0.001, t - startOf(clip)));
          const at = r3(startOf(clip) + rel);
          const src = clip.freeze ? clip.startSec : r3(clip.startSec + rel * speedOf(clip));
          splitClip(draft, "videoClips", clip, at);
          insertTime(draft, at, hold);
          const still = clone({ ...clip, peaks: undefined });
          Object.assign(still, {
            id: newId("vclip"),
            startSec: src,
            endSec: r3(src + hold),
            speed: 1,
            freeze: true,
            muteAudio: true,
            transition: "cut",
            fadeInSec: 0,
            fadeOutSec: 0,
            keyframes: {},
            timelineStartSec: at,
            userLocked: true,
            name: `${String(clip.name || "Clip").replace(/ \(freeze\)$/, "")} (freeze)`
          });
          draft.videoClips.push(still);
          tm.push({ kind: "insert", at, len: hold });
          break;
        }
        case "set_clip": {
          const f = findAny(draft, a.clipId);
          if (!f) {
            skip("clip not found");
            break;
          }
          for (const [k, v] of Object.entries(a)) if (k !== "clipId" && OP_SPECS.set_clip.params[k]) f.item[k] = v;
          break;
        }
        case "add_zoom_punches": {
          const n = addZoomPunches(draft, a, a.atSecs ? a.atSecs.map((t) => tm.map(t)) : null, draft.transcripts || ctx.transcripts);
          if (!n) skip("no place to add a zoom");
          break;
        }
        case "set_transition": {
          const v1 = draft.videoClips.filter((c) => c.track === "V1").sort((x, y) => startOf(x) - startOf(y));
          const targets = a.clipId ? v1.filter((c) => c.id === a.clipId) : v1.slice(1);
          for (const c of targets) {
            c.transition = a.type;
            c.transitionDur = a.type === "cut" ? num(c.transitionDur, 0.5) || 0.5 : Math.min(a.durationSec ?? 0.5, clipDuration(c) / 2);
          }
          if (!targets.length) skip("no cut to set");
          break;
        }
        case "add_clip":
          addClip(draft, tm, ctx, report, a, a);
          break;
        case "add_captions": {
          const vertical = ["9:16", "4:5"].includes(draft.aspectRatio);
          // From the transcript: the words still heard NOW (after earlier cuts), already in current time.
          const fromWords = !a.captions;
          const lines = fromWords
            ? captionsFromWords(transcriptWords(draft, draft.transcripts || ctx.transcripts), { vertical, maxWords: a.maxWords })
            : a.captions.map((c) => ({ startSec: c.startSec, endSec: c.endSec, text: String(c.text) }));
          const at = fromWords ? (t) => r3(t) : (t) => tm.map(t);
          if (!a.keepExisting) draft.captions = [];
          for (const ln of lines) {
            const s = at(ln.startSec);
            const e = at(ln.endSec);
            if (e - s < 0.15) continue;
            const cap = { id: newId("cap"), startSec: s, endSec: e, text: ln.text };
            if (ln.words) cap.words = ln.words.map((w) => ({ ...w, startSec: at(w.startSec), endSec: at(w.endSec) })).filter((w) => w.endSec > w.startSec);
            if (a.language) cap.language = a.language;
            draft.captions.push(cap);
          }
          if (a.style) draft.captionStyle = { ...(draft.captionStyle || {}), preset: a.style };
          draft.burnCaptions = true;
          break;
        }
        case "set_caption_style": {
          const st = { ...(draft.captionStyle || {}) };
          for (const [k, v] of Object.entries(a)) if (OP_SPECS.set_caption_style.params[k]) st[k] = v;
          draft.captionStyle = st;
          break;
        }
        case "add_title": {
          const s = tm.map(a.atSec);
          const end = a.type === "progress" && a.durationSec === undefined ? videoDuration(draft) : tm.map(a.atSec + (a.durationSec ?? 3));
          const g = { id: newId("mg"), type: a.type, text: a.text, subtext: a.subtext || "", startSec: s, endSec: r3(Math.max(end, s + 0.3)), position: a.position || defaultPosition(a.type) };
          for (const k of ["color", "accent", "fromValue", "toValue", "prefix", "suffix"]) if (a[k] !== undefined) g[k] = a[k];
          if (a.bullets) g.bullets = a.bullets.slice(0, 6);
          g.color = g.color || "#FFFFFF";
          g.accent = g.accent || "#F5B700";
          draft.motionGraphics.push(g);
          break;
        }
        case "apply_template": {
          ctx.applyTemplate(draft, a.templateId, a.fields || {});
          break;
        }
        case "set_look": {
          if (a.lookId) {
            const look = LOOKS[a.lookId];
            draft.colorGrade = look.grade;
            draft.colorAdjust = { brightness: 0, contrast: 1, saturation: 1, exposure: 0, temperature: 0, tint: 0, vignette: 0, sharpen: 0, ...look.adj };
          }
          if (a.adjust) {
            draft.colorAdjust = { ...(draft.colorAdjust || {}) };
            for (const [k, v] of Object.entries(a.adjust)) if (COLOR_KEYS.includes(k) && Number.isFinite(Number(v))) draft.colorAdjust[k] = Number(v);
          }
          break;
        }
        case "set_audio": {
          const map = { targetLufs: "targetLufs", loudnorm: "enableLoudnorm", noiseGate: "noiseGate", noiseGateDb: "noiseGateDb", deHum: "deHum", humFreq: "humFreq", clearVoice: "voiceDenoise", duck: "enableSidechainDucking", duckingDb: "musicDuckingDb" };
          for (const [k, field] of Object.entries(map)) if (a[k] !== undefined) draft[field] = a[k];
          break;
        }
        case "add_music": {
          if (!a.mediaId) {
            if (ctx._keepUnresolved || ctx.allowUnresolved) skip("needs media");
            break;
          }
          const m = mediaInfo(draft, ctx, a.mediaId);
          const start = a.atSec ?? 0;
          const id = addClip(draft, tm, ctx, report, { mediaId: a.mediaId, track: "A3", atSec: start, gainDb: a.gainDb ?? -8 }, a, { role: "music", fadeOutSec: a.fadeOutSec ?? 1.5 });
          if (id) {
            const c = draft.audioClips.find((x) => x.id === id);
            const end = videoDuration(draft);
            if (c && endOf(c) > end + 0.01 && end > startOf(c)) {
              c.endSec = r3(c.startSec + (end - startOf(c)) * speedOf(c));
              c.fadeOutSec = Math.min(a.fadeOutSec ?? 1.5, (end - startOf(c)) / 2);
            }
            if (a.duck !== false) draft.enableSidechainDucking = true;
          }
          void m;
          break;
        }
        case "add_voiceover_tts":
          if (!a.mediaId) skip("needs media");
          else addClip(draft, tm, ctx, report, { mediaId: a.mediaId, track: "A2", atSec: a.atSec, gainDb: 0 }, a, { role: "dialogue" });
          break;
        case "add_broll":
          if (!a.mediaId) skip("needs media");
          else addClip(draft, tm, ctx, report, { mediaId: a.mediaId, track: "V2", atSec: a.atSec, durationSec: a.durationSec, fitMode: "fill" }, a, { exactDur: a.durationSec, muteAudio: true });
          break;
        case "add_sticker": {
          if (!a.mediaId) {
            skip("needs media");
            break;
          }
          const dur = a.durationSec ?? 3;
          const track = freeOverlayTrack(draft, tm.map(a.atSec), dur);
          const lib = mediaInfo(draft, ctx, a.mediaId)?.library;
          const full = lib?.spec?.place === "full";
          const cid = addClip(draft, tm, ctx, report, { mediaId: a.mediaId, track, atSec: a.atSec, durationSec: dur, fitMode: full ? "fill" : "fit", scale: a.scale ?? (full ? 1 : 0.3), posX: a.posX ?? 0, posY: a.posY ?? 0 }, a, { exactDur: dur, fadeOutSec: lib ? 0 : 0.25 });
          // A Belvoid Library item: the preview draws the exact frame from its spec.
          if (lib?.spec) {
            const c = draft.videoClips.find((x) => x.id === cid);
            if (c) c.libAsset = { id: String(lib.id || ""), title: String(lib.title || ""), spec: lib.spec, values: lib.values || {}, crop: lib.crop || null };
          }
          break;
        }
        case "reframe": {
          draft.aspectRatio = a.aspect;
          draft.width = ASPECTS[a.aspect].width;
          draft.height = ASPECTS[a.aspect].height;
          if (a.fit) for (const c of draft.videoClips) if (c.track === "V1") c.fitMode = a.fit;
          if (a.keyframes) {
            for (const [id, keys] of Object.entries(a.keyframes)) {
              const c = draft.videoClips.find((x) => x.id === id);
              if (!c || !Array.isArray(keys)) continue;
              c.keyframes = { ...(c.keyframes || {}) };
              for (const prop of ["posX", "posY"]) {
                const ks = keys.filter((k) => Number.isFinite(Number(k[prop])) && Number.isFinite(Number(k.t))).map((k) => ({ t: r3(k.t), v: Number(k[prop]), ease: "easeInOut" }));
                if (ks.length) c.keyframes[prop] = ks;
              }
            }
          }
          break;
        }
        case "make_variants": {
          // Stored on the project; the main edit is not changed. materializeVariant() builds each one.
          const list = Array.isArray(draft.variants) ? draft.variants.filter((x) => x && typeof x === "object") : [];
          for (const v of a.variants) {
            const ranges = v.ranges.map(([s, e]) => [tm.map(s), tm.map(Math.min(e, baseDur))]).filter(([s, e]) => e - s > 0.05);
            const entry = { id: v.id || newId("var"), name: v.title, ranges, steps: v.steps || [] };
            if (v.say) entry.say = v.say;
            const same = list.findIndex((x) => x.name === entry.name);
            if (same >= 0) list[same] = { ...entry, id: list[same].id };
            else list.push(entry);
          }
          draft.variants = list;
          break;
        }
        case "add_marker":
          draft.markers.push({ id: newId("mk"), t: tm.map(a.atSec), label: String(a.label || "").slice(0, 80) });
          break;
        case "add_chapters":
          for (const ch of [...a.chapters].sort((x, y) => x.atSec - y.atSec)) {
            const t = tm.map(ch.atSec);
            const near = draft.markers.find((m) => Math.abs(num(m.t) - t) < 0.05);
            if (near) near.label = String(ch.title).slice(0, 80);
            else draft.markers.push({ id: newId("mk"), t, label: String(ch.title).slice(0, 80) });
          }
          break;
        default:
          skip("not applied here");
      }
      if (!report.skipped.some((x) => x.stepId === step.id)) report.applied.push(step.id);
    } catch (e) {
      const err = e instanceof EditOpsError ? e : new EditOpsError(`Step ${step.id} (${step.op}) failed: ${e.message || e}`);
      err.stepId = step.id;
      err.op = step.op;
      throw err;
    }
  }
  compactV1(draft);
  if (anyCut) fitMusic(draft);
  sortAll(draft);
  report.removedRanges = mergeRanges(report.removedRanges).map(([s, e]) => [r3(s), r3(e)]);
  report.addedIds = allIds(draft).filter((id) => !before.has(id));
  if (!draft.videoClips.some((c) => c.track === "V1") && base.videoClips.some((c) => c.track === "V1")) report.warnings.push({ stepId: "", op: "", code: "EMPTY_RESULT", message: "No video is left on V1." });
  return report;
}

function defaultPosition(type) {
  return { intro: "center", callout: "top", lowerthird: "bottom-left", list: "center", counter: "center", endcard: "center", progress: "bottom" }[type] || "center";
}

function freeOverlayTrack(edl, t0, dur) {
  for (const tr of OVERLAY_TRACKS) {
    if (isLocked(edl, tr)) continue;
    if (!edl.videoClips.some((c) => c.track === tr && startOf(c) < t0 + dur && endOf(c) > t0)) return tr;
  }
  return "V6";
}

function addClip(draft, tm, ctx, report, a, _orig, extra = {}) {
  const m = mediaInfo(draft, ctx, a.mediaId);
  if (!m) throw new EditOpsError(`Media ${a.mediaId} is not in the project.`);
  const isAudio = String(a.track).startsWith("A");
  const isImage = m.kind === "image";
  const mediaDur = Number.isFinite(Number(m.durationSec)) && Number(m.durationSec) > 0 ? Number(m.durationSec) : null;
  const inSec = a.inSec ?? 0;
  let outSec = a.outSec ?? (isImage ? inSec + (a.durationSec ?? 3) : mediaDur ?? inSec + (a.durationSec ?? 5));
  if (extra.exactDur) outSec = inSec + (isImage || !mediaDur ? extra.exactDur : Math.min(extra.exactDur, mediaDur - inSec));
  if (mediaDur && !isImage) outSec = Math.min(outSec, mediaDur);
  if (outSec - inSec < 0.05) throw new EditOpsError("The clip would be empty.");
  const id = newId(isAudio ? "aclip" : "vclip");
  const clip = {
    id,
    mediaId: a.mediaId,
    name: m.name || a.mediaId,
    sourcePath: m.sourcePath || "",
    playbackUrl: m.playbackUrl,
    track: a.track,
    startSec: r3(inSec),
    endSec: r3(outSec),
    timelineStartSec: tm.map(a.atSec),
    speed: 1,
    gainDb: a.gainDb ?? 0,
    fadeInSec: 0,
    fadeOutSec: extra.fadeOutSec ?? 0,
    preservePitch: true,
    peaks: m.peaks || [],
    userLocked: true,
    aiAdded: true
  };
  if (isAudio) Object.assign(clip, { role: extra.role || draft.tracks?.[a.track]?.role || "music", mute: false });
  else
    Object.assign(clip, {
      kind: m.kind || "video",
      proxyPath: m.proxyPath || "",
      scale: a.scale ?? 1,
      posX: a.posX ?? 0,
      posY: a.posY ?? 0,
      opacity: 1,
      rotation: 0,
      cropL: 0,
      cropR: 0,
      cropT: 0,
      cropB: 0,
      muteAudio: extra.muteAudio ?? false,
      hasAudio: Boolean(m.hasAudio),
      transition: "cut",
      transitionDur: 0.5,
      fitMode: a.fitMode || "fill",
      keyframes: {}
    });
  const key = isAudio ? "audioClips" : "videoClips";
  draft[key].push(clip);
  carve(draft, key, clip);
  return id;
}

function allIds(edl) {
  const out = [];
  for (const k of ["videoClips", "audioClips", "captions", "motionGraphics", "markers"]) for (const x of edl[k] || []) if (x && x.id) out.push(x.id);
  return out;
}

/**
 * Build one stored variant (`edl.variants[indexOrId]`, by index, id or name) as its own EDL:
 * keep its ranges, then apply its own steps, whose times are seconds of the variant itself
 * (0 = its first frame). Returns a new EDL without `variants`; throws EditOpsError if invalid.
 */
export function materializeVariant(edl, indexOrId, ctx = {}) {
  const list = Array.isArray(edl?.variants) ? edl.variants : [];
  const v = typeof indexOrId === "number" ? list[indexOrId] : list.find((x) => x.id === indexOrId || x.name === indexOrId);
  if (!v) throw new EditOpsError(`No variant ${indexOrId}.`, [{ code: "NO_VARIANT", message: "Variant not found." }]);
  const src = cloneEdl(edl);
  delete src.variants;
  const keep = { version: EDIT_OPS_VERSION, allowLargeRemoval: true, steps: [{ id: "keep", op: "keep_ranges", args: { ranges: v.ranges } }] };
  let out = applyPlan(src, keep, { ...ctx, allowLargeRemoval: true }).edl;
  if (Array.isArray(v.steps) && v.steps.length) out = applyPlan(out, { version: EDIT_OPS_VERSION, steps: v.steps }, ctx).edl;
  out.projectTitle = `${edl.projectTitle || "Belvoid"} - ${v.name}`;
  return out;
}

// ------------------------------------------------------------------------------ resolve (async media)

/**
 * Fill in media for add_music / add_voiceover_tts / add_broll / add_sticker steps that have no
 * mediaId. `resolvers[op](args, step)` returns `{mediaId, media}` (media goes into ctx.media).
 * Returns `{plan, media}` — a new plan; the input is not changed.
 */
export async function resolvePlan(input, resolvers = {}, media = {}) {
  const plan = normalizePlan(input);
  const outMedia = { ...media };
  const steps = [];
  for (const s of plan.steps) {
    const spec = OP_SPECS[s.op];
    if (spec && spec.media && !s.args.mediaId && typeof resolvers[s.op] === "function") {
      const r = await resolvers[s.op]({ ...s.args }, s);
      if (r && r.mediaId) {
        outMedia[r.mediaId] = r.media || outMedia[r.mediaId] || {};
        steps.push({ ...s, args: { ...s.args, mediaId: r.mediaId } });
        continue;
      }
    }
    steps.push(s);
  }
  return { plan: { ...plan, steps }, media: outMedia };
}

// ------------------------------------------------------------------------------ preview diff

const stripPeaks = (x) => JSON.stringify({ ...x, peaks: undefined });

/**
 * What changed between two EDLs, for the timeline preview.
 * removed: spans of `before` whose source no longer plays — `[{track, tlStart, tlEnd}]` in BEFORE
 * timeline seconds (red stripes). addedIds: ids only in `after` (gold outline). changedIds: same id,
 * different settings.
 */
export function diffEdl(before, after) {
  const removed = [];
  for (const key of ["videoClips", "audioClips"]) {
    const afterList = after?.[key] || [];
    for (const c of before?.[key] || []) {
      if (c.freeze) {
        if (!afterList.some((x) => x.freeze && x.mediaId === c.mediaId && x.track === c.track && Math.abs(x.startSec - c.startSec) < EPS)) {
          if (!afterList.some((x) => x.id === c.id)) removed.push({ track: c.track, tlStart: r3(startOf(c)), tlEnd: r3(endOf(c)), clipId: c.id });
        }
        continue;
      }
      const kept = mergeRanges(afterList.filter((x) => !x.freeze && x.mediaId === c.mediaId && x.track === c.track).map((x) => [x.startSec, x.endSec]));
      // source parts of c not covered by any kept clip
      let gaps = [[c.startSec, c.endSec]];
      for (const [ka, kb] of kept) {
        gaps = gaps.flatMap(([ga, gb]) => {
          if (kb <= ga || ka >= gb) return [[ga, gb]];
          const out = [];
          if (ka > ga) out.push([ga, ka]);
          if (kb < gb) out.push([kb, gb]);
          return out;
        });
      }
      const sp = speedOf(c);
      for (const [ga, gb] of gaps) {
        if (gb - ga < 0.02) continue;
        removed.push({ track: c.track, tlStart: r3(startOf(c) + (ga - c.startSec) / sp), tlEnd: r3(startOf(c) + (gb - c.startSec) / sp), clipId: c.id });
      }
    }
  }
  const beforeMap = new Map();
  for (const k of ["videoClips", "audioClips", "captions", "motionGraphics", "markers"]) for (const x of before?.[k] || []) if (x?.id) beforeMap.set(x.id, x);
  const addedIds = [];
  const changedIds = [];
  for (const k of ["videoClips", "audioClips", "captions", "motionGraphics", "markers"]) {
    for (const x of after?.[k] || []) {
      if (!x?.id) continue;
      const b = beforeMap.get(x.id);
      if (!b) addedIds.push(x.id);
      else if (stripPeaks(b) !== stripPeaks(x)) changedIds.push(x.id);
    }
  }
  const afterIds = new Set(allIds(after || {}));
  const removedIds = [...beforeMap.keys()].filter((id) => !afterIds.has(id));
  const settings = [];
  for (const k of ["aspectRatio", "colorGrade", "colorAdjust", "captionStyle", "targetLufs", "enableLoudnorm", "noiseGate", "deHum", "enableSidechainDucking", "musicDuckingDb"]) {
    if (JSON.stringify(before?.[k]) !== JSON.stringify(after?.[k])) settings.push(k);
  }
  return { removed, addedIds, changedIds, removedIds, settings, durationBefore: videoDuration(before), durationAfter: videoDuration(after) };
}

/** Validate + apply to a copy + diff, in one call (for the preview). */
export function previewPlan(edl, input, ctx = {}) {
  const validation = validatePlan(edl, input, ctx);
  if (!validation.ok) return { ok: false, validation, edl: null, report: null, diff: null };
  const { edl: next, report } = applyPlan(edl, input, { ...ctx, _skipValidate: true, allowUnresolved: true });
  return { ok: true, validation, edl: next, report, diff: diffEdl(edl, next) };
}

/** A short text summary of the project for an AI (get_project). Times in seconds. */
export function projectSummary(edl) {
  const e = edl || {};
  const clip = (c) => ({
    id: c.id,
    track: c.track,
    mediaId: c.mediaId,
    name: c.name,
    startSec: r3(startOf(c)),
    endSec: r3(endOf(c)),
    inSec: r3(c.startSec),
    outSec: r3(c.endSec),
    speed: speedOf(c),
    ...(c.freeze ? { freeze: true } : {}),
    ...(c.kind === "image" ? { image: true } : {})
  });
  return {
    version: EDIT_OPS_VERSION,
    title: e.projectTitle || "",
    aspect: e.aspectRatio,
    fps: e.fps,
    durationSec: videoDuration(e),
    lockedTracks: Object.entries(e.tracks || {}).filter(([, t]) => t && t.locked).map(([k]) => k),
    hasTranscript: hasTranscript(e),
    look: e.colorGrade,
    video: (e.videoClips || []).map(clip),
    audio: (e.audioClips || []).map((c) => ({ ...clip(c), role: c.role || e.tracks?.[c.track]?.role })),
    captions: (e.captions || []).length,
    titles: (e.motionGraphics || []).map((g) => ({ id: g.id, type: g.type, text: g.text, startSec: g.startSec, endSec: g.endSec })),
    markers: (e.markers || []).map((m) => ({ id: m.id, atSec: m.t, label: m.label }))
  };
}

const api = {
  EDIT_OPS_VERSION,
  MAX_REMOVAL_FRACTION,
  MAX_STEPS,
  OP_SPECS,
  OP_NAMES,
  REFUSED_OPS,
  LOOKS,
  DEFAULT_FILLERS,
  EditOpsError,
  normalizePlan,
  validatePlan,
  applyPlan,
  applyOps,
  applyPlanInPlace,
  previewPlan,
  diffEdl,
  resolvePlan,
  planVariants,
  materializeVariant,
  describeStep,
  argsSchema,
  toolDefinitions,
  planSchema,
  projectSummary,
  transcriptWords,
  videoDuration,
  clipDuration,
  mergeRanges,
  cloneEdl
};
if (typeof globalThis !== "undefined") globalThis.BelvoidEditOps = Object.freeze(api);
export default api;
