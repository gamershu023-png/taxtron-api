/**
 * Belvoid Library — shared content core (`edit/content-core.js`, copied to `desktop/` by
 * `node scripts/sync-shared.mjs`). No imports, no DOM: runs in the web editor, the desktop app,
 * the Vercel API and Node tests.
 *
 * Every piece of library content (stickers, lower thirds, titles and text animations, callouts,
 * animated backgrounds, transition wipes and 3D objects) is a Belvoid Asset Spec: plain JSON
 * that DESCRIBES layers and motion. It is never code. The AI writes specs, `validateSpec`
 * rebuilds them key by key from a whitelist (unknown keys dropped, numbers clamped, colours and
 * text checked), and `drawSpec` is the only thing that ever turns one into pixels. So nothing an
 * AI or another user writes can run as a script, load a URL or reach the user's files.
 *
 *   validateSpec(raw)            -> { ok, spec, errors[], warnings[] }
 *   qualityCheck(spec)           -> { score, issues[], fixed }   (fixed = auto-repaired copy)
 *   moderateText(text)           -> { ok, reason }
 *   drawSpec(ctx, spec, t, W, H, { values, images })  draw one frame into a 2D canvas context
 *   isAnimated(spec), frameTimes(spec), specHash(spec), searchTokens(text), rankItems(items, q)
 *   starterCatalog()             -> built-in items (the library is never empty, even offline)
 *   proceduralFromPrompt(prompt, kind) -> a spec made on this device, no AI, no credits
 *   assembleApng(pngFrames, { fps }) -> Uint8Array animated PNG (frames from canvas.toBlob)
 *   aiSystemPrompt(), AI_SPEC_GUIDE  the brief the AI gets (server and Your-own-AI on desktop)
 */
(function (root) {
  "use strict";

  const SPEC_VERSION = 1;

  const KINDS = Object.freeze({
    sticker: { label: "Stickers", place: "center", scale: 0.32, dur: [0.5, 8], def: 3 },
    lower_third: { label: "Lower thirds", place: "lower", scale: 0.9, dur: [1, 10], def: 4 },
    title: { label: "Titles & text", place: "center", scale: 0.86, dur: [0.8, 10], def: 3 },
    callout: { label: "Callouts", place: "top", scale: 0.6, dur: [0.6, 8], def: 3 },
    background: { label: "Backgrounds", place: "full", scale: 1, dur: [1, 12], def: 6 },
    transition: { label: "Transitions", place: "full", scale: 1, dur: [0.3, 2], def: 0.8 },
    object3d: { label: "3D", place: "center", scale: 0.45, dur: [1, 10], def: 4 }
  });
  const KIND_IDS = Object.freeze(Object.keys(KINDS));
  const PLACES = ["center", "lower", "top", "full", "corner"];

  const LAYER_TYPES = ["rect", "ellipse", "ring", "poly", "star", "line", "path", "text", "particles", "grid", "mesh3d", "text3d", "image"];
  const MESHES = ["cube", "pyramid", "prism", "octa", "diamond", "cylinder", "coin", "sphere", "torus"];
  const FONTS = Object.freeze({
    Inter: "'Inter','Segoe UI',Arial,sans-serif",
    Poppins: "'Poppins','Segoe UI',Arial,sans-serif",
    Montserrat: "'Montserrat','Segoe UI',Arial,sans-serif",
    Bebas: "'Bebas Neue','Oswald','Impact','Arial Narrow',sans-serif",
    Impact: "Impact,'Anton','Arial Black',sans-serif",
    Serif: "'Playfair Display',Georgia,'Times New Roman',serif",
    Mono: "'JetBrains Mono',Consolas,'Courier New',monospace",
    Hindi: "'Noto Sans Devanagari','Nirmala UI','Mangal',sans-serif",
    Hand: "'Segoe Print','Comic Sans MS','Bradley Hand',cursive"
  });
  const EMOJI_STACK = "'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji'";
  const EASES = ["linear", "in", "out", "inOut", "back", "elastic", "bounce"];
  const ENTERS = ["none", "pop", "fade", "slide_up", "slide_down", "slide_left", "slide_right", "zoom", "typewriter", "wipe", "spin", "bounce", "flip", "drop"];
  const LOOPS = ["none", "pulse", "float", "spin", "shake", "wiggle", "blink", "glow", "sway"];
  const BLENDS = { normal: "source-over", add: "lighter", screen: "screen", multiply: "multiply", overlay: "overlay" };
  const ANIM_PROPS = ["x", "y", "sx", "sy", "scale", "rot", "opacity", "rx", "ry", "rz", "reveal"];
  const MOTIONS = ["rise", "fall", "drift", "burst", "twinkle", "orbit", "snow"];
  const PARTICLE_SHAPES = ["dot", "square", "star", "confetti", "heart", "spark"];

  const LIMITS = Object.freeze({ layers: 40, points: 64, pathChars: 3000, text: 140, particles: 220, keys: 16, fields: 6, title: 60, tags: 12 });

  // ------------------------------------------------------------------ small helpers
  const num = (v, lo, hi, def) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return def;
    return Math.max(lo, Math.min(hi, n));
  };
  const round = (v, p = 4) => Math.round(v * 10 ** p) / 10 ** p;
  const pick = (v, list, def) => (list.includes(v) ? v : def);
  const COLOR_RE = /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
  const RGBA_RE = /^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*(?:,\s*(?:0|1|0?\.\d+)\s*)?\)$/i;
  const cleanColor = (c, def = null) => {
    const s = String(c ?? "").trim();
    if (COLOR_RE.test(s) || RGBA_RE.test(s) || s === "transparent") return s;
    return def;
  };
  // Text: no control characters, no markup, short.
  const cleanText = (s, max = LIMITS.text) =>
    String(s ?? "")
      .replace(/[\u0000-\u0009\u000b-\u001f\u007f<>]/g, "")
      .replace(/\s{3,}/g, "  ")
      .slice(0, max);

  function hexToRgb(c) {
    const s = String(c || "");
    if (s.startsWith("#")) {
      let h = s.slice(1);
      if (h.length === 3 || h.length === 4) h = h.split("").map((x) => x + x).join("");
      return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
    }
    const m = s.match(/rgba?\(([^)]+)\)/i);
    if (m) {
      const p = m[1].split(",").map((x) => Number(x.trim()));
      return { r: p[0] || 0, g: p[1] || 0, b: p[2] || 0, a: Number.isFinite(p[3]) ? p[3] : 1 };
    }
    return { r: 0, g: 0, b: 0, a: s === "transparent" ? 0 : 1 };
  }
  const rgbStr = ({ r, g, b, a = 1 }) => `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${round(a, 3)})`;
  function shade(c, k) {
    const x = hexToRgb(c);
    const f = (v) => Math.max(0, Math.min(255, k >= 0 ? v + (255 - v) * k : v * (1 + k)));
    return rgbStr({ r: f(x.r), g: f(x.g), b: f(x.b), a: x.a });
  }
  function luminance(c) {
    const { r, g, b } = hexToRgb(c);
    const ch = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
  }
  function contrast(a, b) {
    const la = luminance(a);
    const lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }
  function fnv(str, seed = 0x811c9dc5) {
    let h = seed >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }
  function stable(v) {
    if (Array.isArray(v)) return `[${v.map(stable).join(",")}]`;
    if (v && typeof v === "object") return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable(v[k])}`).join(",")}}`;
    return JSON.stringify(v);
  }
  /** Same picture = same hash, whatever the title, tags or key order. Used to skip duplicates. */
  function specHash(spec) {
    const base = { k: spec?.kind, w: spec?.w, h: spec?.h, d: spec?.dur, l: spec?.layers };
    // the words often live in field defaults: two pills that say different things are different designs
    const f = (Array.isArray(spec?.fields) ? spec.fields : []).map((x) => [x?.key, x?.def]);
    if (f.length) base.f = f;
    const core = stable(base);
    return fnv(core).toString(16).padStart(8, "0") + fnv(core, 0x01234567).toString(16).padStart(8, "0");
  }
  function rng(seed) {
    let s = (Number(seed) >>> 0) || 1;
    return () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // ------------------------------------------------------------------ moderation
  // A short, plain list. Server-side the AI is also told to refuse; this catches the obvious.
  const BLOCK_WORDS = [
    "porn", "porno", "nude", "nudes", "naked", "sex", "sexy", "xxx", "nsfw", "boobs", "dick", "pussy", "fuck", "fucking", "bitch", "slut", "whore",
    "nigger", "nigga", "faggot", "retard", "chutiya", "madarchod", "bhenchod", "behenchod", "randi", "gaand", "lund",
    "nazi", "swastika", "hitler", "isis", "terrorist", "jihad", "kill yourself", "suicide", "gore", "beheading", "bomb making",
    "cocaine", "heroin", "meth"
  ];
  // Other companies' logos and characters: the library must not hand these out.
  const BRAND_WORDS = [
    "nike", "adidas", "coca cola", "coca-cola", "pepsi", "apple logo", "google logo", "youtube logo", "instagram logo", "facebook logo", "tiktok logo",
    "netflix", "disney", "marvel", "pixar", "mickey", "spiderman", "spider-man", "batman", "superman", "pokemon", "pikachu", "mcdonald", "starbucks",
    "louis vuitton", "gucci", "chanel", "ferrari", "lamborghini", "tesla logo", "bmw logo", "mercedes logo", "canva", "capcut", "adobe"
  ];
  function moderateText(text) {
    const s = ` ${String(text || "").toLowerCase().replace(/[^a-z0-9ऀ-ॿ\s-]/g, " ").replace(/\s+/g, " ")} `;
    for (const w of BLOCK_WORDS) if (s.includes(` ${w} `) || s.includes(` ${w}s `)) return { ok: false, reason: "This can't go in the Belvoid library (adult, hateful or harmful words)." };
    for (const w of BRAND_WORDS) if (s.includes(` ${w} `) || s.includes(` ${w}s `)) return { ok: false, reason: "The library can't copy another company's logo, brand or characters. Describe your own design instead." };
    return { ok: true, reason: "" };
  }
  function specText(spec) {
    const out = [spec?.title, ...(spec?.tags || [])];
    for (const f of spec?.fields || []) out.push(f.label, f.def);
    for (const l of spec?.layers || []) if (l.text) out.push(l.text);
    return out.filter(Boolean).join(" \n ");
  }

  // ------------------------------------------------------------------ search
  const STOP = new Set("a an the and or of for to in on with my your our me i is are be it this that some any make made create want need add new video please".split(" "));
  const SYN = {
    subscribe: ["youtube", "button", "cta"], like: ["thumb", "button", "cta"], cta: ["button", "subscribe"],
    diwali: ["festival", "diya", "gold", "lights"], holi: ["festival", "colour", "color"], eid: ["festival", "moon"], christmas: ["festival", "snow", "xmas"],
    xmas: ["christmas", "snow"], wedding: ["shaadi", "love"], shaadi: ["wedding"], birthday: ["party", "confetti"], sale: ["offer", "discount", "tag"],
    offer: ["sale", "discount"], discount: ["sale", "offer"], name: ["lower_third", "title"], intro: ["title", "opener"], outro: ["end", "endcard"],
    "3d": ["object3d", "cube", "rotate"], rotating: ["spin", "3d"], spinning: ["spin", "3d"], logo: ["brand", "3d"], glitch: ["transition", "tech"],
    wipe: ["transition"], swipe: ["transition", "wipe"], background: ["bg", "loop"], bg: ["background"], particles: ["sparkle", "dust"],
    sparkle: ["particles", "glitter"], fire: ["flame", "hot"], arrow: ["pointer"], neon: ["glow", "tech"], cricket: ["sports", "ipl"],
    rangoli: ["festival", "diwali"], lower: ["lower_third"], third: ["lower_third"], text: ["title"], heading: ["title"]
  };
  function stem(w) {
    if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  }
  /** Lower-case search words (with a few Indian-creator synonyms), max 24. */
  function searchTokens(text, { expand = true } = {}) {
    const words = String(text || "")
      .toLowerCase()
      .replace(/lower[\s-]third/g, "lower_third")
      .replace(/[^a-z0-9_ऀ-ॿ\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w && !STOP.has(w))
      .map(stem);
    const out = new Set(words);
    if (expand) for (const w of words) for (const s of SYN[w] || []) out.add(s);
    return [...out].slice(0, 24);
  }
  /** Score library items for a query. items: [{title, tags, kind, uses}] -> sorted copies with `score`. */
  function rankItems(items, query, { kind = "" } = {}) {
    const q = searchTokens(query);
    const direct = new Set(searchTokens(query, { expand: false }));
    return (Array.isArray(items) ? items : [])
      .filter((it) => !kind || it.kind === kind)
      .map((it) => {
        const hay = new Set([...searchTokens(it.title, { expand: false }), ...(it.tags || []).map((t) => stem(String(t).toLowerCase())), it.kind]);
        let score = 0;
        for (const w of q) if (hay.has(w)) score += direct.has(w) ? 3 : 1;
        if (!q.length) score = 1;
        score += Math.min(2, Math.log10(1 + (Number(it.uses) || 0)) / 2);
        return { ...it, score: round(score, 3) };
      })
      .filter((it) => it.score >= (q.length ? 2.5 : 0))
      .sort((a, b) => b.score - a.score);
  }

  // ------------------------------------------------------------------ validation
  function cleanFill(f) {
    if (f && typeof f === "object" && !Array.isArray(f)) {
      const type = pick(f.type, ["linear", "radial"], "linear");
      const stops = (Array.isArray(f.stops) ? f.stops : [])
        .slice(0, 6)
        .map((s) => (Array.isArray(s) ? [round(num(s[0], 0, 1, 0)), cleanColor(s[1])] : null))
        .filter((s) => s && s[1]);
      if (stops.length < 2) return stops[0]?.[1] || null;
      return { type, angle: round(num(f.angle, -360, 360, 90), 2), stops };
    }
    return cleanColor(f);
  }
  function cleanKeys(list) {
    return (Array.isArray(list) ? list : [])
      .slice(0, LIMITS.keys)
      .map((k) => (Array.isArray(k) ? [round(num(k[0], 0, 30, 0), 3), round(num(k[1], -1e4, 1e4, 0), 4), pick(k[2], EASES, "inOut")] : null))
      .filter(Boolean)
      .sort((a, b) => a[0] - b[0]);
  }
  const PATH_RE = /^[MmLlHhVvCcQqSsTtZzAa0-9eE.,\-\s]+$/;

  function cleanLayer(raw, errors, idx) {
    if (!raw || typeof raw !== "object") return null;
    const type = String(raw.type || "");
    if (!LAYER_TYPES.includes(type)) {
      errors.push(`layer ${idx}: unknown type "${type.slice(0, 20)}"`);
      return null;
    }
    const L = {
      type,
      x: round(num(raw.x, -1, 2, 0.5)),
      y: round(num(raw.y, -1, 2, 0.5)),
      w: round(num(raw.w, 0, 3, 0.3)),
      h: round(num(raw.h, 0, 3, 0.3)),
      rot: round(num(raw.rot, -3600, 3600, 0), 2),
      opacity: round(num(raw.opacity, 0, 1, 1), 3)
    };
    const fill = cleanFill(raw.fill);
    if (fill) L.fill = fill;
    const stroke = cleanColor(raw.stroke);
    if (stroke) {
      L.stroke = stroke;
      L.sw = round(num(raw.sw, 0.001, 0.2, 0.01));
    }
    if (raw.r != null) L.r = round(num(raw.r, 0, 0.5, 0));
    if (raw.blend && BLENDS[raw.blend] && raw.blend !== "normal") L.blend = raw.blend;
    if (raw.shadow && typeof raw.shadow === "object") {
      const c = cleanColor(raw.shadow.color, "rgba(0,0,0,0.5)");
      L.shadow = { color: c, blur: round(num(raw.shadow.blur, 0, 0.2, 0.02)), x: round(num(raw.shadow.x, -0.1, 0.1, 0)), y: round(num(raw.shadow.y, -0.1, 0.1, 0.01)) };
    }
    if (raw.glow != null) L.glow = round(num(raw.glow, 0, 0.2, 0.03));
    if (raw.dash != null) L.dash = round(num(raw.dash, 0, 0.5, 0));

    if (type === "ring") L.thick = round(num(raw.thick, 0.005, 0.5, 0.08));
    if (type === "star") {
      L.n = Math.round(num(raw.n, 3, 24, 5));
      L.inner = round(num(raw.inner, 0.1, 0.95, 0.5));
    }
    if (type === "poly" || type === "line") {
      const pts = (Array.isArray(raw.pts) ? raw.pts : []).slice(0, LIMITS.points).map((p) => (Array.isArray(p) ? [round(num(p[0], -2, 2, 0)), round(num(p[1], -2, 2, 0))] : null)).filter(Boolean);
      if (pts.length < 2) {
        errors.push(`layer ${idx}: ${type} needs at least 2 points`);
        return null;
      }
      L.pts = pts;
      if (type === "line") {
        L.sw = round(num(raw.sw, 0.001, 0.2, L.sw || 0.01));
        if (!L.stroke) L.stroke = typeof L.fill === "string" ? L.fill : "#ffffff";
        L.cap = pick(raw.cap, ["round", "butt", "square"], "round");
      }
    }
    if (type === "path") {
      const d = String(raw.d || "").slice(0, LIMITS.pathChars);
      if (!d || !PATH_RE.test(d)) {
        errors.push(`layer ${idx}: path data has characters that are not allowed`);
        return null;
      }
      L.d = d;
    }
    if (type === "text" || type === "text3d") {
      L.text = cleanText(raw.text);
      if (!L.text) {
        errors.push(`layer ${idx}: text is empty`);
        return null;
      }
      L.font = FONTS[raw.font] ? raw.font : "Inter";
      L.weight = Math.round(num(raw.weight, 100, 900, 800) / 100) * 100;
      L.size = round(num(raw.size, 0.02, 0.9, 0.12));
      L.align = pick(raw.align, ["center", "left", "right"], "center");
      if (raw.upper) L.upper = true;
      if (raw.italic) L.italic = true;
      if (raw.ls != null) L.ls = round(num(raw.ls, -0.1, 0.5, 0));
      if (raw.outline && typeof raw.outline === "object") {
        const c = cleanColor(raw.outline.color);
        if (c) L.outline = { color: c, w: round(num(raw.outline.w, 0.002, 0.08, 0.012)) };
      }
      if (!L.fill) L.fill = "#ffffff";
    }
    if (type === "text3d" || type === "mesh3d") {
      L.depth = round(num(raw.depth, 0, 1, type === "text3d" ? 0.18 : 0.5));
      if (cleanColor(raw.side)) L.side = cleanColor(raw.side);
      L.rx = round(num(raw.rx, -720, 720, type === "mesh3d" ? -20 : 0), 2);
      L.ry = round(num(raw.ry, -720, 720, type === "mesh3d" ? 30 : 0), 2);
      L.rz = round(num(raw.rz, -720, 720, 0), 2);
    }
    if (raw.spin && typeof raw.spin === "object") {
      const sp = raw.spin;
      const spin = { x: round(num(sp.x, -2, 2, 0), 3), y: round(num(sp.y, -2, 2, 0), 3), z: round(num(sp.z, -2, 2, 0), 3) };
      if (spin.x || spin.y || spin.z) L.spin = spin; // turns per second (exact turns per loop when the asset loops)
    }
    if (type === "mesh3d") {
      L.shape = pick(raw.shape, MESHES, "cube");
      L.colors = (Array.isArray(raw.colors) ? raw.colors : []).slice(0, 8).map((c) => cleanColor(c)).filter(Boolean);
      if (!L.fill && !L.colors.length) L.fill = "#38d6c4";
      if (raw.wire) L.wire = true;
      L.light = round(num(raw.light, 0, 1, 0.7));
    }
    if (type === "particles") {
      L.count = Math.round(num(raw.count, 1, LIMITS.particles, 40));
      L.seed = Math.round(num(raw.seed, 1, 1e6, 7));
      L.psize = round(num(raw.psize, 0.002, 0.15, 0.015));
      L.speed = round(num(raw.speed, 0, 3, 0.5), 3);
      L.motion = pick(raw.motion, MOTIONS, "drift");
      L.shape = pick(raw.shape, PARTICLE_SHAPES, "dot");
      L.colors = (Array.isArray(raw.colors) ? raw.colors : []).slice(0, 8).map((c) => cleanColor(c)).filter(Boolean);
      if (!L.colors.length) L.colors = [typeof L.fill === "string" ? L.fill : "#ffffff"];
      if (raw.w == null) L.w = 1;
      if (raw.h == null) L.h = 1;
    }
    if (type === "grid") {
      L.cells = Math.round(num(raw.cells, 2, 40, 12));
      L.persp = raw.persp !== false;
      L.speed = round(num(raw.speed, 0, 3, 0.5), 3);
      if (!L.stroke) {
        L.stroke = typeof L.fill === "string" ? L.fill : "#ff3df5";
        L.sw = 0.004;
      }
    }
    if (type === "image") {
      const src = String(raw.src || "");
      if (!/^slot:(logo|photo)$/.test(src)) {
        errors.push(`layer ${idx}: images can only use slot:logo or slot:photo`);
        return null;
      }
      L.src = src;
    }
    // Motion
    if (raw.anim && typeof raw.anim === "object") {
      const anim = {};
      for (const p of ANIM_PROPS) {
        const k = cleanKeys(raw.anim[p]);
        if (k.length) anim[p] = k;
      }
      if (Object.keys(anim).length) L.anim = anim;
    }
    if (raw.enter && raw.enter !== "none" && ENTERS.includes(raw.enter)) {
      L.enter = raw.enter;
      L.enterDur = round(num(raw.enterDur, 0.05, 4, 0.5), 3);
    }
    if (raw.exit && raw.exit !== "none" && ENTERS.includes(raw.exit)) {
      L.exit = raw.exit;
      L.exitDur = round(num(raw.exitDur, 0.05, 4, 0.4), 3);
    }
    if (raw.delay != null) L.delay = round(num(raw.delay, 0, 20, 0), 3);
    if (raw.loopFx && raw.loopFx !== "none" && LOOPS.includes(raw.loopFx)) {
      L.loopFx = raw.loopFx;
      L.loopSpeed = round(num(raw.loopSpeed, 0.1, 6, 1), 3);
      L.loopAmt = round(num(raw.loopAmt, 0, 2, 1), 3);
    }
    return L;
  }

  /** Rebuild a spec from untrusted JSON. Never throws. */
  function validateSpec(raw) {
    const errors = [];
    const warnings = [];
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { ok: false, spec: null, errors: ["not an object"], warnings };
    const kind = KIND_IDS.includes(raw.kind) ? raw.kind : null;
    if (!kind) errors.push(`unknown kind "${String(raw.kind).slice(0, 20)}"`);
    const K = KINDS[kind || "sticker"];
    const spec = {
      v: SPEC_VERSION,
      kind: kind || "sticker",
      title: cleanText(raw.title || "Untitled", LIMITS.title).trim() || "Untitled",
      tags: [...new Set((Array.isArray(raw.tags) ? raw.tags : []).map((t) => cleanText(t, 24).toLowerCase().trim()).filter(Boolean))].slice(0, LIMITS.tags),
      w: Math.round(num(raw.w, 64, 1920, K.place === "full" ? 1920 : 1080)),
      h: Math.round(num(raw.h, 64, 1920, K.place === "full" ? 1080 : 1080)),
      dur: round(num(raw.dur, K.dur[0], K.dur[1], K.def), 3),
      loop: raw.loop == null ? kind === "background" || kind === "object3d" : Boolean(raw.loop),
      place: pick(raw.place, PLACES, K.place),
      scale: round(num(raw.scale, 0.05, 1, K.scale), 3),
      fields: [],
      layers: []
    };
    if (cleanColor(raw.bg)) spec.bg = cleanColor(raw.bg);
    const seen = new Set();
    for (const f of (Array.isArray(raw.fields) ? raw.fields : []).slice(0, LIMITS.fields)) {
      const key = String(f?.key || "");
      if (!/^[a-z][a-z0-9_]{0,23}$/.test(key) || seen.has(key)) continue;
      seen.add(key);
      spec.fields.push({ key, label: cleanText(f.label || key, 30) || key, def: cleanText(f.def ?? "", 80), max: Math.round(num(f.max, 1, 120, 40)) });
    }
    const layers = Array.isArray(raw.layers) ? raw.layers : [];
    if (layers.length > LIMITS.layers) warnings.push(`only the first ${LIMITS.layers} layers were kept`);
    layers.slice(0, LIMITS.layers).forEach((l, i) => {
      const L = cleanLayer(l, errors, i);
      if (L) spec.layers.push(L);
    });
    // Unknown {{fields}} in text become plain text.
    for (const L of spec.layers) {
      if (!L.text) continue;
      L.text = L.text.replace(/\{\{\s*([a-z][a-z0-9_]*)\s*\}\}/g, (m, k) => (seen.has(k) ? `{{${k}}}` : k));
    }
    let particles = 0;
    for (const L of spec.layers) if (L.type === "particles") particles += L.count;
    if (particles > LIMITS.particles * 2) errors.push("too many particles");
    if (!spec.layers.length) errors.push("no drawable layers");
    if (!spec.layers.some((L) => L.opacity > 0.02)) errors.push("every layer is invisible");
    const mod = moderateText(specText(spec));
    if (!mod.ok) errors.push(mod.reason);
    return { ok: errors.length === 0, spec, errors, warnings };
  }

  // ------------------------------------------------------------------ timing / motion
  function easeFn(name, p) {
    const x = Math.max(0, Math.min(1, p));
    switch (name) {
      case "linear": return x;
      case "in": return x * x * x;
      case "out": return 1 - Math.pow(1 - x, 3);
      case "back": { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }
      case "elastic": return x === 0 || x === 1 ? x : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1;
      case "bounce": {
        const n = 7.5625, d = 2.75;
        let y = x;
        if (y < 1 / d) return n * y * y;
        if (y < 2 / d) return n * (y -= 1.5 / d) * y + 0.75;
        if (y < 2.5 / d) return n * (y -= 2.25 / d) * y + 0.9375;
        return n * (y -= 2.625 / d) * y + 0.984375;
      }
      default: return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    }
  }
  function evalKeys(keys, t, fallback) {
    if (!keys || !keys.length) return fallback;
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i];
      const b = keys[i + 1];
      if (t < b[0]) return a[1] + (b[1] - a[1]) * easeFn(a[2], (t - a[0]) / Math.max(1e-3, b[0] - a[0]));
    }
    return keys[keys.length - 1][1];
  }
  /** Loop frequency that repeats a whole number of times per asset, so a looping asset never jumps. */
  function loopFreq(spec, speed) {
    if (!spec.loop) return speed;
    return Math.max(1, Math.round(speed * spec.dur)) / spec.dur;
  }

  /** Where a layer is at time t: { x, y, sx, sy, rot, opacity, rx, ry, rz, reveal, glow } */
  function layerState(spec, L, t) {
    const a = L.anim || {};
    const s = {
      x: evalKeys(a.x, t, L.x),
      y: evalKeys(a.y, t, L.y),
      sx: evalKeys(a.sx, t, 1) * evalKeys(a.scale, t, 1),
      sy: evalKeys(a.sy, t, 1) * evalKeys(a.scale, t, 1),
      rot: evalKeys(a.rot, t, L.rot || 0),
      opacity: evalKeys(a.opacity, t, L.opacity),
      rx: evalKeys(a.rx, t, L.rx || 0),
      ry: evalKeys(a.ry, t, L.ry || 0),
      rz: evalKeys(a.rz, t, L.rz || 0),
      reveal: evalKeys(a.reveal, t, 1),
      glow: L.glow || 0
    };
    const delay = L.delay || 0;
    if (L.enter) {
      const p = (t - delay) / L.enterDur;
      if (p < 0) s.opacity = 0;
      else if (p < 1) applyMove(s, L.enter, p, 1);
    } else if (t < delay) s.opacity = 0;
    if (L.exit) {
      const start = spec.dur - L.exitDur;
      if (t > start) applyMove(s, L.exit, 1 - (t - start) / L.exitDur, -1);
    }
    if (L.spin) {
      const turns = (v) => (spec.loop ? Math.round(v * spec.dur) / spec.dur || 0 : v);
      s.rx += 360 * turns(L.spin.x) * t;
      s.ry += 360 * turns(L.spin.y) * t;
      s.rz += 360 * turns(L.spin.z) * t;
    }
    if (L.loopFx) {
      const f = loopFreq(spec, L.loopSpeed);
      const ph = 2 * Math.PI * f * (t - delay);
      const amt = L.loopAmt ?? 1;
      switch (L.loopFx) {
        case "pulse": { const k = 1 + 0.06 * amt * Math.sin(ph); s.sx *= k; s.sy *= k; break; }
        case "float": s.y += 0.015 * amt * Math.sin(ph); break;
        case "sway": s.x += 0.015 * amt * Math.sin(ph); break;
        case "spin": s.rot += 360 * f * (t - delay) * (amt >= 0 ? 1 : -1); break;
        case "shake": s.x += 0.006 * amt * Math.sin(ph * 7.3); s.y += 0.006 * amt * Math.cos(ph * 5.1); break;
        case "wiggle": s.rot += 5 * amt * Math.sin(ph); break;
        case "blink": s.opacity *= Math.sin(ph) > -0.35 ? 1 : 0.25; break;
        case "glow": s.glow = (L.glow || 0.03) * (1 + 0.8 * amt * Math.sin(ph)); break;
        default: break;
      }
    }
    s.opacity = Math.max(0, Math.min(1, s.opacity));
    return s;
  }
  // p: 0 = hidden, 1 = settled. dir +1 enter, -1 exit
  function applyMove(s, move, p, dir) {
    const e = easeFn(move === "pop" || move === "spin" ? "back" : move === "bounce" || move === "drop" ? "bounce" : "out", p);
    const lin = Math.max(0, Math.min(1, p));
    switch (move) {
      case "pop": s.sx *= Math.max(0, e); s.sy *= Math.max(0, e); s.opacity *= Math.min(1, lin * 3); break;
      case "fade": s.opacity *= lin; break;
      case "slide_up": s.y += 0.18 * (1 - e) * dir; s.opacity *= Math.min(1, lin * 2); break;
      case "slide_down": s.y -= 0.18 * (1 - e) * dir; s.opacity *= Math.min(1, lin * 2); break;
      case "slide_left": s.x += 0.3 * (1 - e) * dir; s.opacity *= Math.min(1, lin * 2); break;
      case "slide_right": s.x -= 0.3 * (1 - e) * dir; s.opacity *= Math.min(1, lin * 2); break;
      case "zoom": { const k = 1 + 0.6 * (1 - e); s.sx *= k; s.sy *= k; s.opacity *= lin; break; }
      case "typewriter": s.reveal = Math.min(s.reveal, lin); break;
      case "wipe": s.reveal = Math.min(s.reveal, e); break;
      case "spin": s.rot -= 200 * (1 - e) * dir; s.sx *= Math.max(0.05, e); s.sy *= Math.max(0.05, e); s.opacity *= Math.min(1, lin * 2); break;
      case "bounce": s.y -= 0.25 * (1 - e) * dir; s.opacity *= Math.min(1, lin * 4); break;
      case "drop": s.y -= 0.6 * (1 - e) * dir; break;
      case "flip": s.ry += 90 * (1 - e) * dir; s.opacity *= Math.min(1, lin * 3); break;
      default: break;
    }
  }

  function isAnimated(spec) {
    return (spec?.layers || []).some((L) => L.anim || L.enter || L.exit || L.loopFx || L.spin || L.type === "particles" || (L.type === "grid" && L.speed));
  }
  /** Frame times for an export: whole frames over the asset's length. */
  function frameTimes(spec, fps = 30) {
    const n = Math.max(1, Math.round(spec.dur * fps));
    return Array.from({ length: n }, (_, i) => round(i / fps, 5));
  }
  /** Fill {{field}} placeholders. */
  function fillText(text, spec, values = {}) {
    return String(text || "").replace(/\{\{([a-z][a-z0-9_]*)\}\}/g, (m, k) => {
      const f = (spec.fields || []).find((x) => x.key === k);
      const v = values && values[k] != null && String(values[k]).trim() !== "" ? values[k] : f?.def ?? "";
      return cleanText(v, f?.max || 80);
    });
  }

  // ------------------------------------------------------------------ 3D meshes
  const MESH_CACHE = new Map();
  function meshOf(shape) {
    if (MESH_CACHE.has(shape)) return MESH_CACHE.get(shape);
    let V = [];
    let F = [];
    const ring = (n, y, r = 1, off = 0) => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * 2 * Math.PI + off) * r, y, Math.sin((i / n) * 2 * Math.PI + off) * r]);
    if (shape === "cube") {
      V = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map((v) => v.map((c) => c * 0.62));
      F = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [0, 4, 7, 3]];
    } else if (shape === "pyramid") {
      V = [[0, -0.9, 0], ...ring(4, 0.6, 0.9, Math.PI / 4)];
      F = [[1, 2, 3, 4].reverse(), [0, 2, 1], [0, 3, 2], [0, 4, 3], [0, 1, 4]];
    } else if (shape === "prism") {
      V = [...ring(3, -0.7, 0.85), ...ring(3, 0.7, 0.85)];
      F = [[0, 1, 2], [5, 4, 3], [0, 3, 4, 1], [1, 4, 5, 2], [2, 5, 3, 0]];
    } else if (shape === "octa" || shape === "diamond") {
      const top = shape === "diamond" ? -0.45 : -1;
      const n = shape === "diamond" ? 8 : 4;
      V = [[0, top, 0], [0, 1, 0], ...ring(n, 0, shape === "diamond" ? 0.95 : 0.9)];
      for (let i = 0; i < n; i++) {
        const a = 2 + i;
        const b = 2 + ((i + 1) % n);
        F.push([0, b, a], [1, a, b]);
      }
      if (shape === "diamond") {
        V[0] = [0, -0.45, 0];
        // flat table on top
        const top8 = ring(8, -0.45, 0.55);
        const base = V.length;
        V.push(...top8);
        F = [];
        for (let i = 0; i < 8; i++) {
          const a = 2 + i, b = 2 + ((i + 1) % 8), ta = base + i, tb = base + ((i + 1) % 8);
          F.push([ta, tb, b, a], [1, a, b]);
        }
        F.push(Array.from({ length: 8 }, (_, i) => base + i).reverse());
      }
    } else if (shape === "cylinder" || shape === "coin") {
      const n = shape === "coin" ? 36 : 24;
      const hh = shape === "coin" ? 0.14 : 0.75;
      const r = shape === "coin" ? 1 : 0.75;
      V = [...ring(n, -hh, r), ...ring(n, hh, r)];
      for (let i = 0; i < n; i++) F.push([i, n + i, n + ((i + 1) % n), (i + 1) % n]);
      F.push(Array.from({ length: n }, (_, i) => i), Array.from({ length: n }, (_, i) => 2 * n - 1 - i));
      if (shape === "coin") {
        // the coin faces the camera
        V = V.map(([x, y, z]) => [x, z, y]);
        F = F.map((f) => f.slice().reverse());
      }
    } else if (shape === "sphere") {
      const lat = 10, lon = 18;
      for (let i = 0; i <= lat; i++) {
        const th = (i / lat) * Math.PI;
        for (let j = 0; j < lon; j++) {
          const ph = (j / lon) * 2 * Math.PI;
          V.push([Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)].map((c) => c * 0.9));
        }
      }
      for (let i = 0; i < lat; i++) for (let j = 0; j < lon; j++) {
        const a = i * lon + j, b = i * lon + ((j + 1) % lon), c = (i + 1) * lon + ((j + 1) % lon), d = (i + 1) * lon + j;
        F.push([a, b, c, d]);
      }
    } else if (shape === "torus") {
      const R = 0.68, r = 0.28, n = 22, m = 12;
      for (let i = 0; i < n; i++) {
        const u = (i / n) * 2 * Math.PI;
        for (let j = 0; j < m; j++) {
          const v = (j / m) * 2 * Math.PI;
          V.push([(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)]);
        }
      }
      for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
        const a = i * m + j, b = ((i + 1) % n) * m + j, c = ((i + 1) % n) * m + ((j + 1) % m), d = i * m + ((j + 1) % m);
        F.push([a, d, c, b]);
      }
    }
    const mesh = { V, F };
    MESH_CACHE.set(shape, mesh);
    return mesh;
  }
  function rot3([x, y, z], rx, ry, rz) {
    const [cx, sx, cy, sy, cz, sz] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)];
    let y1 = y * cx - z * sx, z1 = y * sx + z * cx;
    let x2 = x * cy + z1 * sy, z2 = -x * sy + z1 * cy;
    return [x2 * cz - y1 * sz, x2 * sz + y1 * cz, z2];
  }

  // ------------------------------------------------------------------ drawing
  function makeFill(ctx, fill, bw, bh) {
    if (!fill || typeof fill === "string") return fill || "#ffffff";
    let g;
    if (fill.type === "radial") g = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(bw, bh) / 2);
    else {
      const a = (fill.angle * Math.PI) / 180;
      const dx = (Math.cos(a) * bw) / 2, dy = (Math.sin(a) * bh) / 2;
      g = ctx.createLinearGradient(-dx, -dy, dx, dy);
    }
    for (const [o, c] of fill.stops) g.addColorStop(o, c);
    return g;
  }
  function firstColor(fill, def = "#ffffff") {
    if (!fill) return def;
    return typeof fill === "string" ? fill : fill.stops?.[0]?.[1] || def;
  }
  function rr(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function particleShape(ctx, shape, x, y, s, a) {
    ctx.beginPath();
    if (shape === "square" || shape === "confetti") {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.rect(-s, -s * (shape === "confetti" ? 0.45 : 1), s * 2, s * (shape === "confetti" ? 0.9 : 2));
      ctx.restore();
    } else if (shape === "star" || shape === "spark") {
      const n = shape === "spark" ? 4 : 5;
      const inner = shape === "spark" ? 0.25 : 0.45;
      for (let i = 0; i < n * 2; i++) {
        const r = i % 2 ? s * inner : s;
        const ang = a + (i * Math.PI) / n;
        ctx[i ? "lineTo" : "moveTo"](x + Math.cos(ang) * r, y + Math.sin(ang) * r);
      }
      ctx.closePath();
    } else if (shape === "heart") {
      ctx.moveTo(x, y + s * 0.8);
      ctx.bezierCurveTo(x - s * 1.4, y - s * 0.2, x - s * 0.6, y - s * 1.2, x, y - s * 0.4);
      ctx.bezierCurveTo(x + s * 0.6, y - s * 1.2, x + s * 1.4, y - s * 0.2, x, y + s * 0.8);
    } else ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.fill();
  }

  /**
   * Draw `spec` at time `t` (seconds) into ctx over the box (0,0,W,H).
   * opts.values fills {{fields}}; opts.images = { logo, photo } CanvasImageSources for image slots.
   */
  function drawSpec(ctx, spec, t, W, H, opts = {}) {
    if (!spec || !ctx) return;
    const values = opts.values || {};
    const images = opts.images || {};
    const tt = spec.loop ? ((t % spec.dur) + spec.dur) % spec.dur : Math.max(0, Math.min(spec.dur, t));
    const U = Math.min(W, H);
    ctx.save();
    if (spec.bg) {
      ctx.fillStyle = spec.bg;
      ctx.fillRect(0, 0, W, H);
    }
    for (const L of spec.layers) {
      const s = layerState(spec, L, tt);
      if (s.opacity <= 0.003 || s.reveal <= 0) continue;
      const bw = L.w * W;
      const bh = L.h * H;
      ctx.save();
      ctx.globalAlpha = s.opacity;
      ctx.globalCompositeOperation = BLENDS[L.blend] || "source-over";
      ctx.translate(s.x * W, s.y * H);
      ctx.rotate((s.rot * Math.PI) / 180);
      // Flat layers fake a Y/X turn by squashing (cards flipping, logo spins).
      const flatTurn = L.type !== "mesh3d" && L.type !== "text3d" ? Math.cos((s.ry * Math.PI) / 180) : 1;
      const flatTurnX = L.type !== "mesh3d" && L.type !== "text3d" ? Math.cos((s.rx * Math.PI) / 180) : 1;
      ctx.scale(s.sx * flatTurn || 0.0001, s.sy * flatTurnX || 0.0001);
      if (L.shadow) {
        ctx.shadowColor = L.shadow.color;
        ctx.shadowBlur = L.shadow.blur * U;
        ctx.shadowOffsetX = L.shadow.x * U;
        ctx.shadowOffsetY = L.shadow.y * U;
      }
      if (s.glow > 0) {
        ctx.shadowColor = firstColor(L.fill, L.stroke || "#ffffff");
        ctx.shadowBlur = s.glow * U;
      }
      // Wipe reveal (left to right) for anything but text (text types out instead).
      if (s.reveal < 1 && L.type !== "text" && L.type !== "text3d") {
        ctx.beginPath();
        const span = Math.max(bw, bh, U) * 1.6;
        ctx.rect(-span / 2, -span / 2, span * s.reveal, span);
        ctx.clip();
      }
      ctx.fillStyle = makeFill(ctx, L.fill, bw, bh);
      if (L.stroke) {
        ctx.strokeStyle = L.stroke;
        ctx.lineWidth = (L.sw || 0.01) * U;
        if (L.dash) ctx.setLineDash([L.dash * U, L.dash * U * 0.8]);
      }
      drawLayer(ctx, spec, L, s, tt, W, H, U, bw, bh, values, images);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawLayer(ctx, spec, L, s, t, W, H, U, bw, bh, values, images) {
    const doFill = L.fill != null;
    switch (L.type) {
      case "rect":
        rr(ctx, -bw / 2, -bh / 2, bw, bh, (L.r || 0) * Math.min(bw, bh) * 2);
        if (doFill) ctx.fill();
        if (L.stroke) ctx.stroke();
        break;
      case "ellipse":
        ctx.beginPath();
        ctx.ellipse(0, 0, Math.max(0.1, bw / 2), Math.max(0.1, bh / 2), 0, 0, Math.PI * 2);
        if (doFill) ctx.fill();
        if (L.stroke) ctx.stroke();
        break;
      case "ring": {
        ctx.beginPath();
        const r = Math.min(bw, bh) / 2;
        const th = Math.max(1, L.thick * U);
        ctx.lineWidth = th;
        ctx.strokeStyle = typeof L.fill === "string" ? L.fill : makeFill(ctx, L.fill, bw, bh);
        const reveal = s.reveal < 1 ? s.reveal : 1;
        ctx.arc(0, 0, Math.max(0.5, r - th / 2), -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * reveal);
        if (L.dash) ctx.setLineDash([L.dash * U, L.dash * U * 0.8]);
        ctx.stroke();
        break;
      }
      case "star": {
        ctx.beginPath();
        for (let i = 0; i < L.n * 2; i++) {
          const k = i % 2 ? L.inner : 1;
          const a = -Math.PI / 2 + (i * Math.PI) / L.n;
          ctx[i ? "lineTo" : "moveTo"]((Math.cos(a) * bw * k) / 2, (Math.sin(a) * bh * k) / 2);
        }
        ctx.closePath();
        if (doFill) ctx.fill();
        if (L.stroke) ctx.stroke();
        break;
      }
      case "poly":
      case "line": {
        ctx.beginPath();
        L.pts.forEach(([px, py], i) => ctx[i ? "lineTo" : "moveTo"](px * bw, py * bh));
        if (L.type === "poly") {
          ctx.closePath();
          if (doFill) ctx.fill();
          if (L.stroke) ctx.stroke();
        } else {
          ctx.lineCap = L.cap || "round";
          ctx.lineJoin = "round";
          ctx.lineWidth = L.sw * U;
          ctx.strokeStyle = L.stroke;
          ctx.stroke();
        }
        break;
      }
      case "path": {
        if (typeof Path2D === "undefined") break;
        ctx.save();
        ctx.translate(-bw / 2, -bh / 2);
        ctx.scale(bw / 100, bh / 100);
        const p = new Path2D(L.d);
        if (doFill) ctx.fill(p);
        if (L.stroke) {
          ctx.lineWidth = ((L.sw || 0.01) * U * 100) / Math.max(1, bw);
          ctx.stroke(p);
        }
        ctx.restore();
        break;
      }
      case "text":
        drawText(ctx, spec, L, s, H, U, bw, values);
        break;
      case "text3d":
        drawText3d(ctx, spec, L, s, H, U, bw, values);
        break;
      case "particles":
        drawParticles(ctx, spec, L, t, W, H, U, bw, bh);
        break;
      case "grid":
        drawGrid(ctx, spec, L, t, bw, bh, U);
        break;
      case "mesh3d":
        drawMesh(ctx, L, s, U);
        break;
      case "image": {
        const img = images[L.src.slice(5)];
        const iw = img?.naturalWidth || img?.videoWidth || img?.width || 0;
        const ih = img?.naturalHeight || img?.videoHeight || img?.height || 0;
        if (img && iw && ih) {
          const k = Math.min(bw / iw, bh / ih);
          ctx.drawImage(img, (-iw * k) / 2, (-ih * k) / 2, iw * k, ih * k);
        } else {
          rr(ctx, -bw / 2, -bh / 2, bw, bh, Math.min(bw, bh) * 0.18);
          ctx.fillStyle = "rgba(255,255,255,0.16)";
          ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.font = `800 ${Math.round(Math.min(bw, bh) * 0.24)}px ${FONTS.Inter}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(L.src === "slot:logo" ? "LOGO" : "PHOTO", 0, 0);
        }
        break;
      }
      default:
        break;
    }
  }

  function textLines(ctx, spec, L, s, H, U, bw, values) {
    let text = fillText(L.text, spec, values);
    if (L.upper) text = text.toUpperCase();
    const chars = [...text];
    if (s.reveal < 1) text = chars.slice(0, Math.floor(chars.length * Math.max(0, s.reveal) + 1e-6)).join("");
    let size = L.size * H;
    const fam = /\p{Extended_Pictographic}/u.test(text) ? `${FONTS[L.font]},${EMOJI_STACK}` : FONTS[L.font];
    const font = (sz) => `${L.italic ? "italic " : ""}${L.weight} ${Math.max(1, Math.round(sz))}px ${fam}`;
    ctx.font = font(size);
    const full = fillText(L.text, spec, values);
    const fullLines = (L.upper ? full.toUpperCase() : full).split("\n");
    const maxW = bw > 4 ? bw : Infinity;
    // Shrink to fit the layer box (down to 40%), using the FULL text so typing doesn't jump.
    if (Number.isFinite(maxW) && ctx.measureText) {
      const widest = Math.max(...fullLines.map((l) => ctx.measureText(l).width + (L.ls || 0) * size * l.length));
      if (widest > maxW) size = Math.max(size * 0.4, (size * maxW) / widest);
      ctx.font = font(size);
    }
    if ("letterSpacing" in ctx && L.ls) ctx.letterSpacing = `${Math.round(L.ls * size)}px`;
    return { lines: text.split("\n"), size, total: fullLines.length };
  }
  function drawText(ctx, spec, L, s, H, U, bw, values) {
    const { lines, size, total } = textLines(ctx, spec, L, s, H, U, bw, values);
    ctx.textAlign = L.align;
    ctx.textBaseline = "middle";
    const lh = size * 1.12;
    const x0 = L.align === "left" ? -bw / 2 : L.align === "right" ? bw / 2 : 0;
    lines.forEach((line, i) => {
      const y = (i - (total - 1) / 2) * lh;
      if (L.outline) {
        ctx.save();
        ctx.lineJoin = "round";
        ctx.lineWidth = L.outline.w * U * 2;
        ctx.strokeStyle = L.outline.color;
        ctx.strokeText(line, x0, y);
        ctx.restore();
      }
      ctx.fillText(line, x0, y);
    });
  }
  function drawText3d(ctx, spec, L, s, H, U, bw, values) {
    const { lines, size, total } = textLines(ctx, spec, L, s, H, U, bw, values);
    const ry = (s.ry * Math.PI) / 180;
    const rx = (s.rx * Math.PI) / 180;
    ctx.rotate((s.rz * Math.PI) / 180);
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    const steps = Math.max(2, Math.round(L.depth * 40));
    const dz = (L.depth * size) / steps;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const lh = size * 1.12;
    const side = L.side || shade(firstColor(L.fill), -0.45);
    const front = makeFill(ctx, L.fill, bw, size);
    const back = cy < 0; // seen from behind: draw mirrored, so it reads as the back of the letters
    for (let k = steps; k >= 0; k--) {
      ctx.save();
      ctx.translate(sy * dz * k, -sx * dz * k);
      ctx.scale(cy || 0.0001, cx || 0.0001);
      ctx.fillStyle = k === 0 ? front : k === steps ? shade(side, -0.25) : side;
      lines.forEach((line, i) => ctx.fillText(line, 0, (i - (total - 1) / 2) * lh));
      if (k === 0 && L.outline) {
        ctx.lineWidth = L.outline.w * U * 2;
        ctx.strokeStyle = L.outline.color;
        lines.forEach((line, i) => ctx.strokeText(line, 0, (i - (total - 1) / 2) * lh));
      }
      ctx.restore();
      if (back && k === 0) break;
    }
  }
  function drawParticles(ctx, spec, L, t, W, H, U, bw, bh) {
    const R = rng(L.seed);
    const period = spec.loop ? spec.dur : Math.max(spec.dur, 4);
    ctx.shadowBlur = 0;
    for (let i = 0; i < L.count; i++) {
      const px = R() - 0.5, py = R() - 0.5, ph = R(), sz = (0.4 + R() * 0.9) * L.psize * U, c = L.colors[i % L.colors.length], spin = R() * 6;
      const cycles = spec.loop ? Math.max(1, Math.round(L.speed * period)) || 1 : L.speed * period;
      const u = (((t / period) * Math.max(0.0001, cycles) + ph) % 1 + 1) % 1; // 0..1 along the particle's life
      let x = px * bw, y = py * bh, alpha = 1;
      switch (L.motion) {
        case "rise": y = (0.5 - u) * bh; x += Math.sin(u * 6.28 + ph * 9) * bw * 0.02; alpha = Math.sin(u * Math.PI); break;
        case "fall":
        case "snow": y = (u - 0.5) * bh; x += Math.sin(u * 6.28 * (L.motion === "snow" ? 2 : 1) + ph * 9) * bw * 0.03; alpha = Math.min(1, Math.sin(u * Math.PI) * 2); break;
        case "burst": { const a = ph * 6.283, d = u * 0.5 * (0.5 + R()); x = Math.cos(a) * d * bw; y = Math.sin(a) * d * bh + u * u * bh * 0.2; alpha = 1 - u; break; }
        case "twinkle": alpha = 0.15 + 0.85 * Math.abs(Math.sin((u + ph) * Math.PI)); break;
        case "orbit": { const a = (u + ph) * 6.283, d = 0.2 + Math.abs(px) * 0.6; x = Math.cos(a) * d * bw; y = Math.sin(a) * d * bh * 0.4; alpha = 0.6 + 0.4 * Math.sin(a); break; }
        default: x += Math.sin((u + ph) * 6.283) * bw * 0.05; y += Math.cos((u + ph) * 6.283) * bh * 0.05; alpha = 0.4 + 0.6 * Math.abs(Math.sin((u + ph) * 3.14));
      }
      ctx.globalAlpha *= 1;
      ctx.save();
      ctx.globalAlpha = ctx.globalAlpha * Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = c;
      particleShape(ctx, L.shape, x, y, sz, spin + u * 6.283 * (L.shape === "confetti" ? 3 : 1));
      ctx.restore();
    }
  }
  function drawGrid(ctx, spec, L, t, bw, bh, U) {
    const n = L.cells;
    const shift = spec.loop ? (t / spec.dur) * Math.max(1, Math.round(L.speed * spec.dur)) : t * L.speed;
    ctx.lineWidth = (L.sw || 0.004) * U;
    ctx.beginPath();
    if (L.persp) {
      // Retro floor: lines run to a vanishing point at the top centre of the box.
      for (let i = -n; i <= n; i++) {
        ctx.moveTo((i / n) * bw * 0.04, -bh / 2);
        ctx.lineTo((i / n) * bw * 1.6, bh / 2);
      }
      for (let j = 0; j < n; j++) {
        const z = ((j + (shift % 1)) / n);
        const y = -bh / 2 + bh * Math.pow(z, 2.2);
        ctx.moveTo(-bw * 0.8, y);
        ctx.lineTo(bw * 0.8, y);
      }
    } else {
      const off = (shift % 1) * (bw / n);
      for (let i = 0; i <= n; i++) {
        const x = -bw / 2 + (i * bw) / n + off;
        ctx.moveTo(x, -bh / 2);
        ctx.lineTo(x, bh / 2);
      }
      for (let i = 0; i <= n; i++) {
        const y = -bh / 2 + (i * bh) / n;
        ctx.moveTo(-bw / 2, y);
        ctx.lineTo(bw / 2, y);
      }
    }
    ctx.stroke();
  }
  function drawMesh(ctx, L, s, U) {
    const { V, F } = meshOf(L.shape);
    const rx = (s.rx * Math.PI) / 180, ry = (s.ry * Math.PI) / 180, rz = (s.rz * Math.PI) / 180;
    const size = (Math.min(L.w, L.h) || 0.4) * U * 0.5;
    const P = V.map((v) => rot3(v, rx, ry, rz));
    const persp = (p) => {
      const k = 3.2 / (3.2 + p[2]);
      return [p[0] * size * k, p[1] * size * k];
    };
    const light = [-0.4, -0.7, -0.6];
    const ln = Math.hypot(...light);
    const faces = [];
    F.forEach((f, i) => {
      const pts = f.map((k) => P[k]);
      const a = pts[0], b = pts[1], c = pts[2];
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const nl = Math.hypot(...n) || 1;
      // No back-face culling: faces are painted far to near, so winding order never matters.
      const lit = Math.abs(n[0] * light[0] + n[1] * light[1] + n[2] * light[2]) / (nl * ln);
      const z = pts.reduce((acc, p) => acc + p[2], 0) / pts.length;
      faces.push({ pts: pts.map(persp), z, lit, i });
    });
    faces.sort((a, b) => b.z - a.z);
    const amb = 1 - L.light;
    for (const f of faces) {
      ctx.beginPath();
      f.pts.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](x, y));
      ctx.closePath();
      const base = L.colors?.length ? L.colors[f.i % L.colors.length] : firstColor(L.fill, "#38d6c4");
      const k = amb + L.light * f.lit;
      if (!L.wire) {
        ctx.fillStyle = shade(base, Math.min(0.5, (k - 0.75) * 1.2));
        ctx.fill();
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      if (L.stroke || L.wire) {
        ctx.strokeStyle = L.stroke || base;
        ctx.lineWidth = (L.sw || 0.004) * U;
        ctx.stroke();
      }
    }
  }

  // ------------------------------------------------------------------ quality
  /** Rough box of a layer at time t, in 0..1 frame units. */
  function layerBox(spec, L, t) {
    const s = layerState(spec, L, t);
    let w = L.w * Math.abs(s.sx);
    let h = L.h * Math.abs(s.sy);
    if (L.type === "text" || L.type === "text3d") {
      const lines = fillText(L.text, spec).split("\n");
      const longest = Math.max(...lines.map((l) => l.length));
      const tw = Math.min(L.w > 0.01 ? L.w : 9, (longest * L.size * 0.58 * spec.h) / spec.w);
      w = tw * Math.abs(s.sx);
      h = L.size * 1.12 * lines.length * Math.abs(s.sy);
    }
    if (L.type === "mesh3d") w = h = Math.min(L.w, L.h);
    return { x0: s.x - w / 2, x1: s.x + w / 2, y0: s.y - h / 2, y1: s.y + h / 2, opacity: s.opacity };
  }
  const overlaps = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;

  /**
   * Checks a spec looks right on a video and repairs what it safely can.
   * Returns { score 0-100, issues:[...], fixed } where `fixed` is the repaired spec.
   */
  function qualityCheck(spec) {
    const fixed = JSON.parse(JSON.stringify(spec));
    const issues = [];
    let score = 100;
    const mid = spec.dur * 0.6;
    const boxes = fixed.layers.map((L) => layerBox(fixed, L, mid));
    // 1. Something is visible in the middle of the asset.
    const visible = boxes.filter((b) => b.opacity > 0.05 && b.x1 > 0 && b.x0 < 1 && b.y1 > 0 && b.y0 < 1);
    if (!visible.length) {
      issues.push("nothing is visible in the middle of the animation");
      score -= 60;
    }
    // 2. Layers parked fully off-frame for the whole asset.
    fixed.layers.forEach((L, i) => {
      if (L.type === "particles" || L.type === "grid") return;
      const times = [0.25, 0.5, 0.75, 0.95].map((k) => k * spec.dur);
      const everIn = times.some((tt) => {
        const b = layerBox(fixed, L, tt);
        return b.opacity > 0.02 && b.x1 > 0 && b.x0 < 1 && b.y1 > 0 && b.y0 < 1;
      });
      if (!everIn) {
        issues.push(`layer ${i} (${L.type}) is never on screen`);
        score -= 8;
      }
    });
    // 3. Text is big enough and readable on any footage.
    fixed.layers.forEach((L, i) => {
      if (L.type !== "text" && L.type !== "text3d") return;
      if (L.size * spec.h < 18 || (spec.place !== "full" && L.size * spec.h * spec.scale < 14)) {
        issues.push(`text "${L.text.slice(0, 20)}" is too small`);
        L.size = round(Math.max(L.size, 24 / spec.h), 4);
        score -= 6;
      }
      if (L.type === "text3d") return;
      const box = boxes[i];
      const color = firstColor(L.fill);
      const behind = fixed.layers
        .slice(0, i)
        .map((B, j) => ({ B, b: boxes[j] }))
        .filter(({ B, b }) => ["rect", "ellipse", "poly", "star", "path"].includes(B.type) && B.fill && b.opacity > 0.5 && B.opacity > 0.6 && overlaps(b, box));
      const backing = behind.length ? firstColor(behind[behind.length - 1].B.fill) : spec.bg || null;
      const hasEdge = Boolean(L.outline || L.shadow || (L.glow && L.glow > 0.01));
      if (backing && hexToRgb(backing).a > 0.6) {
        if (contrast(color, backing) < 3) {
          issues.push(`text "${L.text.slice(0, 20)}" has low contrast on its background`);
          L.fill = luminance(backing) > 0.4 ? "#0b1020" : "#ffffff";
          score -= 8;
        }
      } else if (!hasEdge && spec.place !== "full") {
        issues.push(`text "${L.text.slice(0, 20)}" has no outline or shadow, so it can vanish on bright footage`);
        L.shadow = { color: "rgba(0,0,0,0.65)", blur: 0.02, x: 0, y: 0.006 };
        L.outline = { color: luminance(color) > 0.5 ? "#0b1020" : "#ffffff", w: 0.006 };
        score -= 5;
      }
    });
    // 4. Full-frame kinds must cover the frame; transitions must clear by the end.
    if (spec.kind === "background") {
      const covers = Boolean(spec.bg) || fixed.layers.some((L, i) => ["rect", "ellipse"].includes(L.type) && L.fill && boxes[i].x0 <= 0.01 && boxes[i].x1 >= 0.99 && boxes[i].y0 <= 0.01 && boxes[i].y1 >= 0.99 && L.opacity > 0.9);
      if (!covers) {
        issues.push("background does not cover the whole frame");
        fixed.bg = "#0b1020";
        score -= 6;
      }
    }
    if (spec.kind === "transition") {
      const end = fixed.layers.map((L) => layerBox(fixed, L, spec.dur * 0.999)).filter((b) => b.opacity > 0.05 && b.x1 > 0 && b.x0 < 1 && b.y1 > 0 && b.y0 < 1 && (b.x1 - b.x0) * (b.y1 - b.y0) > 0.25);
      if (end.length) {
        issues.push("transition still covers the picture at its end");
        score -= 10;
      }
      if (fixed.bg) {
        delete fixed.bg;
        issues.push("transition had a solid background (it would hide the cut)");
        score -= 10;
      }
    }
    if (fixed.layers.length > 30) {
      issues.push("very many layers (slow to export)");
      score -= 5;
    }
    return { score: Math.max(0, score), issues, fixed };
  }

  // ------------------------------------------------------------------ APNG (animated PNG with transparency)
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  function readChunks(png) {
    const sig = [137, 80, 78, 71, 13, 10, 26, 10];
    for (let i = 0; i < 8; i++) if (png[i] !== sig[i]) throw new Error("not a PNG");
    const dv = new DataView(png.buffer, png.byteOffset, png.byteLength);
    const out = [];
    let p = 8;
    while (p + 8 <= png.length) {
      const len = dv.getUint32(p);
      const type = String.fromCharCode(png[p + 4], png[p + 5], png[p + 6], png[p + 7]);
      out.push({ type, data: png.subarray(p + 8, p + 8 + len) });
      p += 12 + len;
      if (type === "IEND") break;
    }
    return out;
  }
  function chunk(type, data) {
    const out = new Uint8Array(12 + data.length);
    const dv = new DataView(out.buffer);
    dv.setUint32(0, data.length);
    for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
    out.set(data, 8);
    dv.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
    return out;
  }
  /**
   * Join same-size PNG frames into one looping animated PNG. FFmpeg reads it with transparency
   * and browsers play it in an <img>. Throws if frames differ in size or colour type.
   */
  function assembleApng(frames, { fps = 30, plays = 0 } = {}) {
    if (!frames?.length) throw new Error("no frames");
    const parsed = frames.map((f) => readChunks(f instanceof Uint8Array ? f : new Uint8Array(f)));
    const ihdr = parsed[0].find((c) => c.type === "IHDR").data;
    const key = Array.from(ihdr).join(",");
    for (const p of parsed) if (Array.from(p.find((c) => c.type === "IHDR").data).join(",") !== key) throw new Error("frames differ in size or colour type");
    const dvI = new DataView(ihdr.buffer, ihdr.byteOffset, ihdr.byteLength);
    const w = dvI.getUint32(0), h = dvI.getUint32(4);
    const parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr)];
    const actl = new Uint8Array(8);
    new DataView(actl.buffer).setUint32(0, frames.length);
    new DataView(actl.buffer).setUint32(4, plays);
    parts.push(chunk("acTL", actl));
    // Colour chunks before the first image data must come from the first frame.
    for (const c of parsed[0]) if (["PLTE", "tRNS", "sRGB", "gAMA", "cHRM", "iCCP"].includes(c.type)) parts.splice(parts.length - 1, 0, chunk(c.type, c.data));
    let seq = 0;
    const den = Math.max(1, Math.round(fps));
    parsed.forEach((p, i) => {
      const fc = new Uint8Array(26);
      const dv = new DataView(fc.buffer);
      dv.setUint32(0, seq++);
      dv.setUint32(4, w);
      dv.setUint32(8, h);
      dv.setUint32(12, 0);
      dv.setUint32(16, 0);
      dv.setUint16(20, 1);
      dv.setUint16(22, den);
      fc[24] = 0; // dispose: none (every frame is a full frame)
      fc[25] = 0; // blend: source (replace, keeps transparency)
      parts.push(chunk("fcTL", fc));
      for (const c of p) {
        if (c.type !== "IDAT") continue;
        if (i === 0) parts.push(chunk("IDAT", c.data));
        else {
          const fd = new Uint8Array(4 + c.data.length);
          new DataView(fd.buffer).setUint32(0, seq++);
          fd.set(c.data, 4);
          parts.push(chunk("fdAT", fd));
        }
      }
    });
    parts.push(chunk("IEND", new Uint8Array(0)));
    const total = parts.reduce((a, b) => a + b.length, 0);
    const out = new Uint8Array(total);
    let o = 0;
    for (const p of parts) {
      out.set(p, o);
      o += p.length;
    }
    return out;
  }

  // ------------------------------------------------------------------ palettes + procedural maker
  const PALETTES = {
    belvoid: ["#38d6c4", "#0b1020", "#ffffff", "#f5a524"],
    gold: ["#f5c542", "#1a1206", "#fff4d6", "#ff8a00"],
    diwali: ["#ffb300", "#3b0a45", "#fff3c4", "#ff5722"],
    holi: ["#ff3df5", "#1d9bf0", "#ffde2e", "#22c55e"],
    neon: ["#ff3df5", "#0a0420", "#00e5ff", "#fffb00"],
    fire: ["#ff4d00", "#1a0500", "#ffd000", "#ff1f3d"],
    ocean: ["#1d9bf0", "#03132b", "#e0f7ff", "#38d6c4"],
    nature: ["#22c55e", "#062012", "#eaffef", "#a3e635"],
    love: ["#ff3d7f", "#2a0414", "#ffe1ea", "#ff9eb5"],
    mono: ["#ffffff", "#0b0b0f", "#d4d4d8", "#ff1f3d"],
    sale: ["#ff1f3d", "#ffffff", "#0b1020", "#ffde2e"],
    tech: ["#7c5cff", "#070b1a", "#38d6c4", "#e2e8f0"],
    royal: ["#7c3aed", "#14072b", "#f5c542", "#f5f3ff"],
    xmas: ["#e11d48", "#052e16", "#ffffff", "#22c55e"]
  };
  const PALETTE_WORDS = {
    gold: ["gold", "golden", "luxury", "premium", "royal gold"], diwali: ["diwali", "diya", "deepavali", "festival", "lights", "dhanteras"], holi: ["holi", "colour", "color", "colorful", "colourful", "rainbow"],
    neon: ["neon", "cyber", "synthwave", "retro", "glow", "80s"], fire: ["fire", "flame", "hot", "burn", "lit"], ocean: ["ocean", "blue", "sea", "water", "sky"],
    nature: ["green", "nature", "eco", "leaf", "plant"], love: ["love", "valentine", "heart", "pink", "wedding", "shaadi", "romantic"], mono: ["minimal", "clean", "black", "white", "mono"],
    sale: ["sale", "offer", "discount", "deal", "price", "red"], tech: ["tech", "ai", "startup", "purple", "future", "digital", "gaming"], royal: ["royal", "king", "queen", "purple gold"], xmas: ["christmas", "xmas", "santa", "snow"]
  };
  const PALETTE_WORD_SET = new Set(Object.values(PALETTE_WORDS).flat().filter((w) => !w.includes(" ")).concat(["by", "from", "about", "at"]));
  function paletteFor(text, fallback = "belvoid") {
    const s = ` ${String(text || "").toLowerCase()} `;
    for (const [k, words] of Object.entries(PALETTE_WORDS)) if (words.some((w) => s.includes(` ${w} `) || s.includes(` ${w}`))) return { id: k, c: PALETTES[k] };
    return { id: fallback, c: PALETTES[fallback] };
  }
  /** Quoted text in a prompt is the text to show; otherwise a short title from the prompt words. */
  function textFromPrompt(prompt, def) {
    const q = String(prompt || "").match(/["“']([^"”']{1,40})["”']/);
    if (q) return q[1].trim();
    const words = String(prompt || "")
      .replace(/[^\p{L}\p{N}\s!?₹%]/gu, " ")
      .split(/\s+/)
      .filter((w) => w && !STOP.has(w.toLowerCase()) && !PALETTE_WORD_SET.has(w.toLowerCase()) && !/^(sticker|lower|third|title|text|animation|animated|background|transition|3d|effect|overlay|callout|style|with|for|cool|nice|rotating|spinning|logo)$/i.test(w))
      .slice(0, 3);
    return words.length ? words.join(" ").toUpperCase() : def;
  }

  // Families: each returns a raw spec. `c` = palette [main, dark, light, accent].
  const FAMILIES = {
    sticker: {
      burst: (c, text) => ({ kind: "sticker", w: 600, h: 600, title: `${text} burst`, tags: ["burst", "badge"], layers: [
        { type: "star", x: 0.5, y: 0.5, w: 0.92, h: 0.92, n: 14, inner: 0.78, fill: c[0], stroke: c[1], sw: 0.012, enter: "pop", enterDur: 0.45, loopFx: "wiggle", loopSpeed: 1.2 },
        { type: "text", x: 0.5, y: 0.5, w: 0.66, h: 0.3, text, size: 0.2, fill: c[1], weight: 900, font: "Impact", upper: true, enter: "pop", enterDur: 0.5, delay: 0.1 }] }),
      pill: (c, text) => ({ kind: "sticker", w: 900, h: 260, title: `${text} button`, tags: ["button", "cta"], layers: [
        { type: "rect", x: 0.5, y: 0.5, w: 0.96, h: 0.8, r: 0.5, fill: c[0], shadow: { color: "rgba(0,0,0,0.35)", blur: 0.06, y: 0.02 }, enter: "pop", enterDur: 0.45, loopFx: "pulse", loopSpeed: 1.4 },
        { type: "text", x: 0.5, y: 0.52, w: 0.84, h: 0.6, text, size: 0.36, fill: luminance(c[0]) > 0.5 ? "#0b1020" : "#ffffff", weight: 900, upper: true, enter: "pop", enterDur: 0.5, delay: 0.08 }] }),
      bubble: (c, text) => ({ kind: "sticker", w: 900, h: 420, title: `${text} speech bubble`, tags: ["bubble", "speech", "comic"], layers: [
        { type: "rect", x: 0.5, y: 0.42, w: 0.94, h: 0.7, r: 0.2, fill: "#ffffff", stroke: c[1], sw: 0.01, enter: "pop", enterDur: 0.4 },
        { type: "poly", x: 0.3, y: 0.85, w: 0.12, h: 0.22, pts: [[-0.5, -0.5], [0.5, -0.5], [-0.3, 0.5]], fill: "#ffffff", enter: "pop", enterDur: 0.4 },
        { type: "text", x: 0.5, y: 0.42, w: 0.84, h: 0.5, text, size: 0.2, fill: "#0b1020", weight: 900, font: "Hand", enter: "typewriter", enterDur: 0.8, delay: 0.25 }] }),
      tag: (c, text) => ({ kind: "sticker", w: 800, h: 400, title: `${text} tag`, tags: ["tag", "sale", "price"], layers: [
        { type: "poly", x: 0.5, y: 0.5, w: 0.96, h: 0.86, pts: [[-0.5, -0.5], [0.35, -0.5], [0.5, 0], [0.35, 0.5], [-0.5, 0.5]], fill: c[0], shadow: { color: "rgba(0,0,0,0.35)", blur: 0.04, y: 0.02 }, enter: "slide_left", enterDur: 0.45, loopFx: "sway", loopSpeed: 0.8, loopAmt: 0.4 },
        { type: "ellipse", x: 0.84, y: 0.5, w: 0.05, h: 0.1, fill: c[1], enter: "slide_left", enterDur: 0.45 },
        { type: "text", x: 0.43, y: 0.5, w: 0.7, h: 0.6, text, size: 0.3, fill: luminance(c[0]) > 0.5 ? "#0b1020" : "#ffffff", weight: 900, font: "Bebas", upper: true, enter: "slide_left", enterDur: 0.5, delay: 0.05 }] }),
      arrow: (c) => ({ kind: "sticker", w: 700, h: 360, title: "Pointing arrow", tags: ["arrow", "pointer"], layers: [
        { type: "poly", x: 0.5, y: 0.5, w: 0.9, h: 0.8, pts: [[-0.5, -0.18], [0.12, -0.18], [0.12, -0.5], [0.5, 0], [0.12, 0.5], [0.12, 0.18], [-0.5, 0.18]], fill: c[0], stroke: c[1], sw: 0.012, enter: "slide_right", enterDur: 0.4, loopFx: "sway", loopSpeed: 1.6, loopAmt: 1.2 }] }),
      sparkle: (c) => ({ kind: "sticker", w: 600, h: 600, title: "Sparkle", tags: ["sparkle", "shine", "star"], layers: [
        { type: "star", x: 0.5, y: 0.5, w: 0.7, h: 0.7, n: 4, inner: 0.18, fill: c[2], glow: 0.05, enter: "spin", enterDur: 0.5, loopFx: "pulse", loopSpeed: 1.5, loopAmt: 2 },
        { type: "star", x: 0.78, y: 0.25, w: 0.22, h: 0.22, n: 4, inner: 0.2, fill: c[3], glow: 0.03, enter: "pop", enterDur: 0.4, delay: 0.2, loopFx: "blink", loopSpeed: 1.2 },
        { type: "star", x: 0.24, y: 0.76, w: 0.16, h: 0.16, n: 4, inner: 0.2, fill: c[0], glow: 0.03, enter: "pop", enterDur: 0.4, delay: 0.3, loopFx: "blink", loopSpeed: 0.9 }] }),
      heart: (c, text) => ({ kind: "sticker", w: 600, h: 600, title: `${text || "Love"} heart`, tags: ["heart", "love", "like"], layers: [
        { type: "path", x: 0.5, y: 0.5, w: 0.86, h: 0.8, d: "M50 90 C10 60 0 35 15 18 C30 2 48 12 50 28 C52 12 70 2 85 18 C100 35 90 60 50 90 Z", fill: { type: "linear", angle: 90, stops: [[0, c[0]], [1, shade(c[0], -0.3)]] }, enter: "pop", enterDur: 0.5, loopFx: "pulse", loopSpeed: 1.6, loopAmt: 1.5 }] })
    },
    lower_third: {
      bar: (c, text) => ({ kind: "lower_third", w: 1920, h: 300, title: `${text} lower third bar`, tags: ["name", "lower_third", "bar"], fields: [{ key: "name", label: "Name", def: text }, { key: "role", label: "Role", def: "Creator" }], layers: [
        { type: "rect", x: 0.3, y: 0.42, w: 0.56, h: 0.42, fill: c[1], opacity: 0.92, enter: "wipe", enterDur: 0.5, exit: "wipe", exitDur: 0.35 },
        { type: "rect", x: 0.03, y: 0.5, w: 0.012, h: 0.6, fill: c[0], enter: "slide_up", enterDur: 0.4 },
        { type: "text", x: 0.3, y: 0.38, w: 0.5, h: 0.3, text: "{{name}}", size: 0.26, fill: "#ffffff", weight: 800, align: "left", enter: "slide_right", enterDur: 0.45, delay: 0.2, exit: "fade", exitDur: 0.3 },
        { type: "rect", x: 0.2, y: 0.76, w: 0.36, h: 0.2, fill: c[0], enter: "wipe", enterDur: 0.4, delay: 0.35, exit: "fade", exitDur: 0.3 },
        { type: "text", x: 0.2, y: 0.76, w: 0.33, h: 0.18, text: "{{role}}", size: 0.13, fill: luminance(c[0]) > 0.5 ? "#0b1020" : "#ffffff", weight: 700, upper: true, ls: 0.08, enter: "fade", enterDur: 0.3, delay: 0.5, exit: "fade", exitDur: 0.3 }] }),
      glass: (c, text) => ({ kind: "lower_third", w: 1920, h: 300, title: `${text} glass lower third`, tags: ["name", "glass", "modern"], fields: [{ key: "name", label: "Name", def: text }, { key: "role", label: "Role", def: "Founder" }], layers: [
        { type: "rect", x: 0.26, y: 0.5, w: 0.46, h: 0.7, r: 0.2, fill: "rgba(255,255,255,0.16)", stroke: "rgba(255,255,255,0.45)", sw: 0.004, enter: "slide_up", enterDur: 0.5, exit: "slide_down", exitDur: 0.35 },
        { type: "ellipse", x: 0.08, y: 0.5, w: 0.05, h: 0.32, fill: { type: "linear", angle: 90, stops: [[0, c[0]], [1, c[3]]] }, enter: "pop", enterDur: 0.5, delay: 0.15, exit: "fade", exitDur: 0.3 },
        { type: "text", x: 0.27, y: 0.4, w: 0.32, h: 0.3, text: "{{name}}", size: 0.22, fill: "#ffffff", weight: 800, align: "left", shadow: { color: "rgba(0,0,0,0.5)", blur: 0.02, y: 0.005 }, enter: "fade", enterDur: 0.4, delay: 0.2, exit: "fade", exitDur: 0.3 },
        { type: "text", x: 0.27, y: 0.66, w: 0.32, h: 0.2, text: "{{role}}", size: 0.13, fill: c[2], weight: 600, align: "left", shadow: { color: "rgba(0,0,0,0.5)", blur: 0.02, y: 0.005 }, enter: "fade", enterDur: 0.4, delay: 0.35, exit: "fade", exitDur: 0.3 }] }),
      underline: (c, text) => ({ kind: "lower_third", w: 1920, h: 300, title: `${text} underline name`, tags: ["name", "minimal", "clean"], fields: [{ key: "name", label: "Name", def: text }, { key: "role", label: "Role", def: "Speaker" }], layers: [
        { type: "text", x: 0.25, y: 0.38, w: 0.45, h: 0.34, text: "{{name}}", size: 0.28, fill: "#ffffff", weight: 900, align: "left", outline: { color: "#0b1020", w: 0.006 }, enter: "typewriter", enterDur: 0.6, exit: "fade", exitDur: 0.3 },
        { type: "line", x: 0.25, y: 0.62, w: 0.45, h: 0.02, pts: [[-0.5, 0], [0.5, 0]], stroke: c[0], sw: 0.03, enter: "wipe", enterDur: 0.5, delay: 0.2, exit: "wipe", exitDur: 0.3 },
        { type: "text", x: 0.25, y: 0.8, w: 0.45, h: 0.2, text: "{{role}}", size: 0.13, fill: c[0], weight: 700, align: "left", upper: true, ls: 0.1, outline: { color: "#0b1020", w: 0.004 }, enter: "fade", enterDur: 0.4, delay: 0.5, exit: "fade", exitDur: 0.3 }] })
    },
    title: {
      pop: (c, text) => ({ kind: "title", w: 1600, h: 600, title: `${text} pop title`, tags: ["title", "intro", "bold"], fields: [{ key: "title", label: "Title", def: text }], layers: [
        { type: "text", x: 0.5, y: 0.5, w: 0.94, h: 0.6, text: "{{title}}", size: 0.3, fill: c[2], weight: 900, font: "Impact", upper: true, outline: { color: c[1], w: 0.012 }, shadow: { color: c[0], blur: 0, x: 0.012, y: 0.012 }, enter: "pop", enterDur: 0.5, exit: "zoom", exitDur: 0.3, loopFx: "pulse", loopSpeed: 0.8, loopAmt: 0.4 }] }),
      type: (c, text) => ({ kind: "title", w: 1600, h: 500, title: `${text} typewriter`, tags: ["typewriter", "text", "minimal"], fields: [{ key: "title", label: "Text", def: text }], layers: [
        { type: "rect", x: 0.5, y: 0.5, w: 0.9, h: 0.5, r: 0.1, fill: c[1], opacity: 0.85, enter: "fade", enterDur: 0.3, exit: "fade", exitDur: 0.3 },
        { type: "text", x: 0.5, y: 0.5, w: 0.84, h: 0.4, text: "{{title}}", size: 0.22, fill: c[2], weight: 700, font: "Mono", enter: "typewriter", enterDur: 1.2, delay: 0.2, exit: "fade", exitDur: 0.3 }] }),
      neon: (c, text) => ({ kind: "title", w: 1600, h: 600, title: `${text} neon sign`, tags: ["neon", "glow", "night"], fields: [{ key: "title", label: "Text", def: text }], layers: [
        { type: "text", x: 0.5, y: 0.5, w: 0.92, h: 0.6, text: "{{title}}", size: 0.28, fill: "#ffffff", weight: 800, font: "Hand", glow: 0.04, outline: { color: c[0], w: 0.01 }, enter: "fade", enterDur: 0.4, loopFx: "glow", loopSpeed: 1.3, exit: "fade", exitDur: 0.3 },
        { type: "rect", x: 0.5, y: 0.5, w: 0.96, h: 0.86, r: 0.12, stroke: c[3], sw: 0.008, glow: 0.03, enter: "wipe", enterDur: 0.8, exit: "fade", exitDur: 0.3, loopFx: "blink", loopSpeed: 0.6 }] }),
      stack: (c, text) => { const [top, big] = String(text).includes("|") ? String(text).split("|") : ["THE TRUTH ABOUT", text]; const name = String(text).includes("|") ? `${top} ${big}` : big; text = big; return { kind: "title", w: 1600, h: 700, title: `${name} stacked title`, tags: ["title", "stacked", "headline"], fields: [{ key: "top", label: "Small line", def: top }, { key: "title", label: "Big line", def: text }], layers: [
        { type: "text", x: 0.5, y: 0.32, w: 0.8, h: 0.2, text: "{{top}}", size: 0.1, fill: c[0], weight: 800, ls: 0.15, upper: true, outline: { color: c[1], w: 0.004 }, enter: "slide_down", enterDur: 0.4, exit: "fade", exitDur: 0.3 },
        { type: "rect", x: 0.5, y: 0.58, w: 0.9, h: 0.34, fill: c[0], enter: "wipe", enterDur: 0.45, delay: 0.15, exit: "wipe", exitDur: 0.3 },
        { type: "text", x: 0.5, y: 0.58, w: 0.86, h: 0.32, text: "{{title}}", size: 0.22, fill: luminance(c[0]) > 0.5 ? "#0b1020" : "#ffffff", weight: 900, font: "Bebas", upper: true, enter: "slide_up", enterDur: 0.45, delay: 0.3, exit: "fade", exitDur: 0.3 }] }; }
    },
    callout: {
      circle: (c) => ({ kind: "callout", w: 700, h: 700, title: "Hand-drawn circle", tags: ["circle", "highlight", "callout"], layers: [
        { type: "ring", x: 0.5, y: 0.5, w: 0.9, h: 0.9, thick: 0.035, fill: c[0], enter: "wipe", enterDur: 0.6, exit: "fade", exitDur: 0.3, loopFx: "wiggle", loopSpeed: 1, loopAmt: 0.3 }] }),
      box: (c, text) => ({ kind: "callout", w: 1000, h: 400, title: `${text} info box`, tags: ["info", "box", "callout"], fields: [{ key: "text", label: "Text", def: text }], layers: [
        { type: "rect", x: 0.5, y: 0.5, w: 0.94, h: 0.7, r: 0.16, fill: c[2], stroke: c[0], sw: 0.012, shadow: { color: "rgba(0,0,0,0.35)", blur: 0.04, y: 0.015 }, enter: "pop", enterDur: 0.45, exit: "fade", exitDur: 0.3 },
        { type: "ellipse", x: 0.13, y: 0.5, w: 0.12, h: 0.3, fill: c[0], enter: "pop", enterDur: 0.45, delay: 0.1, exit: "fade", exitDur: 0.3 },
        { type: "text", x: 0.13, y: 0.5, w: 0.1, h: 0.3, text: "!", size: 0.2, fill: "#ffffff", weight: 900, enter: "pop", enterDur: 0.4, delay: 0.15, exit: "fade", exitDur: 0.3 },
        { type: "text", x: 0.56, y: 0.5, w: 0.66, h: 0.5, text: "{{text}}", size: 0.16, fill: "#0b1020", weight: 800, align: "left", enter: "typewriter", enterDur: 0.7, delay: 0.25, exit: "fade", exitDur: 0.3 }] }),
      pointer: (c, text) => ({ kind: "callout", w: 1000, h: 500, title: `${text} pointer label`, tags: ["arrow", "label", "pointer"], fields: [{ key: "text", label: "Label", def: text }], layers: [
        { type: "line", x: 0.3, y: 0.62, w: 0.4, h: 0.4, pts: [[-0.5, 0.5], [0, -0.1], [0.5, -0.1]], stroke: c[0], sw: 0.012, enter: "wipe", enterDur: 0.45, exit: "fade", exitDur: 0.3 },
        { type: "ellipse", x: 0.1, y: 0.82, w: 0.04, h: 0.08, fill: c[0], enter: "pop", enterDur: 0.3, exit: "fade", exitDur: 0.3, loopFx: "pulse", loopSpeed: 1.5, loopAmt: 2 },
        { type: "rect", x: 0.72, y: 0.58, w: 0.48, h: 0.26, r: 0.3, fill: c[0], enter: "pop", enterDur: 0.4, delay: 0.3, exit: "fade", exitDur: 0.3 },
        { type: "text", x: 0.72, y: 0.58, w: 0.42, h: 0.22, text: "{{text}}", size: 0.12, fill: luminance(c[0]) > 0.5 ? "#0b1020" : "#ffffff", weight: 800, upper: true, enter: "fade", enterDur: 0.3, delay: 0.45, exit: "fade", exitDur: 0.3 }] })
    },
    background: {
      gradient: (c) => ({ kind: "background", w: 1920, h: 1080, title: "Flowing gradient", tags: ["gradient", "loop", "smooth"], loop: true, dur: 6, bg: c[1], layers: [
        { type: "ellipse", x: 0.3, y: 0.4, w: 1.1, h: 1.3, fill: { type: "radial", stops: [[0, c[0]], [1, "rgba(0,0,0,0)"]] }, opacity: 0.85, loopFx: "float", loopSpeed: 0.17, loopAmt: 6 },
        { type: "ellipse", x: 0.75, y: 0.65, w: 1.0, h: 1.2, fill: { type: "radial", stops: [[0, c[3]], [1, "rgba(0,0,0,0)"]] }, opacity: 0.7, loopFx: "sway", loopSpeed: 0.17, loopAmt: 7 },
        { type: "particles", x: 0.5, y: 0.5, count: 40, psize: 0.004, motion: "twinkle", speed: 0.34, colors: [c[2]], opacity: 0.6, seed: 11 }] }),
      particles: (c) => ({ kind: "background", w: 1920, h: 1080, title: "Rising sparkles", tags: ["particles", "sparkle", "dust"], loop: true, dur: 6, bg: c[1], layers: [
        { type: "rect", x: 0.5, y: 0.5, w: 1, h: 1, fill: { type: "linear", angle: 90, stops: [[0, c[1]], [1, shade(c[0], -0.6)]] } },
        { type: "particles", x: 0.5, y: 0.5, count: 120, psize: 0.006, motion: "rise", speed: 0.34, colors: [c[0], c[2], c[3]], shape: "dot", seed: 5, glow: 0.01 }] }),
      synth: (c) => ({ kind: "background", w: 1920, h: 1080, title: "Retro neon grid", tags: ["retro", "synthwave", "grid", "neon"], loop: true, dur: 4, bg: "#0a0420", layers: [
        { type: "rect", x: 0.5, y: 0.3, w: 1, h: 0.6, fill: { type: "linear", angle: 90, stops: [[0, "#0a0420"], [1, shade(c[0], -0.4)]] } },
        { type: "ellipse", x: 0.5, y: 0.52, w: 0.34, h: 0.6, fill: { type: "linear", angle: 90, stops: [[0, c[3]], [1, c[0]]] }, glow: 0.05 },
        { type: "rect", x: 0.5, y: 0.8, w: 1, h: 0.4, fill: "#0a0420" },
        { type: "grid", x: 0.5, y: 0.8, w: 1, h: 0.4, cells: 14, stroke: c[0], sw: 0.004, speed: 0.5, glow: 0.01 }] }),
      confetti: (c) => ({ kind: "background", w: 1920, h: 1080, title: "Confetti party", tags: ["confetti", "party", "birthday", "celebration"], loop: true, dur: 5, bg: c[1], layers: [
        { type: "particles", x: 0.5, y: 0.5, count: 160, psize: 0.01, motion: "fall", speed: 0.4, colors: PALETTES.holi.concat([c[0]]), shape: "confetti", seed: 9 }] }),
      snow: (c) => ({ kind: "background", w: 1920, h: 1080, title: "Soft snowfall", tags: ["snow", "winter", "christmas"], loop: true, dur: 6, bg: "#0b1a2e", layers: [
        { type: "rect", x: 0.5, y: 0.5, w: 1, h: 1, fill: { type: "linear", angle: 90, stops: [[0, "#0b1a2e"], [1, "#24415f"]] } },
        { type: "particles", x: 0.5, y: 0.5, count: 140, psize: 0.005, motion: "snow", speed: 0.17, colors: ["#ffffff", "#dbeafe"], seed: 3 }] }),
      diyas: (c) => ({ kind: "background", w: 1920, h: 1080, title: "Festival lights", tags: ["diwali", "festival", "lights", "bokeh"], loop: true, dur: 6, bg: "#1a0a24", layers: [
        { type: "particles", x: 0.5, y: 0.5, count: 60, psize: 0.04, motion: "twinkle", speed: 0.17, colors: [c[0], c[3], "#fff3c4"], opacity: 0.5, seed: 21 },
        { type: "particles", x: 0.5, y: 0.5, count: 80, psize: 0.006, motion: "rise", speed: 0.17, colors: ["#ffd27a"], glow: 0.01, seed: 4 }] })
    },
    transition: {
      bars: (c) => ({ kind: "transition", w: 1920, h: 1080, title: "Colour bars wipe", tags: ["wipe", "bars", "swipe"], dur: 0.8, loop: false, layers: [0, 1, 2, 3].map((i) => ({
        type: "rect", x: 0.5, y: 0.125 + i * 0.25, w: 1.02, h: 0.26, fill: [c[0], c[3], c[2], c[1]][i],
        anim: { x: [[0.04 * i, -0.55, "inOut"], [0.36 + 0.04 * i, 0.5, "inOut"], [0.44 + 0.04 * i, 0.5, "inOut"], [0.78, 1.55, "linear"]] } })) }),
      circle: (c) => ({ kind: "transition", w: 1920, h: 1080, title: "Circle zoom", tags: ["circle", "zoom", "reveal"], dur: 0.8, loop: false, layers: [
        { type: "ellipse", x: 0.5, y: 0.5, w: 2.4, h: 4.2, fill: c[0], anim: { scale: [[0, 0, "in"], [0.38, 1, "linear"], [0.42, 1, "out"], [0.8, 0, "linear"]] } },
        { type: "ellipse", x: 0.5, y: 0.5, w: 2.4, h: 4.2, fill: c[1], anim: { scale: [[0.08, 0, "in"], [0.38, 0.92, "linear"], [0.46, 0.92, "out"], [0.72, 0, "linear"]] } }] }),
      flash: () => ({ kind: "transition", w: 1920, h: 1080, title: "White flash", tags: ["flash", "light", "quick"], dur: 0.5, loop: false, layers: [
        { type: "rect", x: 0.5, y: 0.5, w: 1.05, h: 1.05, fill: "#ffffff", anim: { opacity: [[0, 0, "out"], [0.18, 1, "in"], [0.5, 0, "linear"]] } }] }),
      diagonal: (c) => ({ kind: "transition", w: 1920, h: 1080, title: "Diagonal swipe", tags: ["diagonal", "swipe", "wipe"], dur: 0.7, loop: false, layers: [
        { type: "rect", x: 0.5, y: 0.5, w: 0.9, h: 2.2, rot: 24, fill: c[0], anim: { x: [[0, -0.6, "inOut"], [0.35, 0.5, "inOut"], [0.7, 1.6, "linear"]] } },
        { type: "rect", x: 0.5, y: 0.5, w: 0.18, h: 2.2, rot: 24, fill: c[2], anim: { x: [[0, -0.9, "inOut"], [0.35, 0.02, "inOut"], [0.7, 1.9, "linear"]] } }] }),
      glitch: (c) => ({ kind: "transition", w: 1920, h: 1080, title: "Glitch slices", tags: ["glitch", "tech", "digital"], dur: 0.6, loop: false, layers: Array.from({ length: 7 }, (_, i) => ({
        type: "rect", x: 0.5, y: (i + 0.5) / 7, w: 1.1, h: 1 / 7 + 0.005, fill: i % 2 ? c[0] : c[3], blend: i % 3 ? "normal" : "screen",
        anim: { x: [[0, i % 2 ? -0.6 : 1.6, "out"], [0.22 + i * 0.01, 0.5 + (i % 3 - 1) * 0.03, "linear"], [0.3 + i * 0.01, 0.5, "in"], [0.6, i % 2 ? 1.7 : -0.7, "linear"]] } })) })
    },
    object3d: {
      cube: (c) => ({ kind: "object3d", w: 800, h: 800, title: "Spinning cube", tags: ["cube", "3d", "spin"], loop: true, dur: 4, layers: [
        { type: "mesh3d", x: 0.5, y: 0.5, w: 0.8, h: 0.8, shape: "cube", colors: [c[0], c[3], c[2]], rx: -22, ry: 30, spin: { y: 0.25, x: 0.25 }, enter: "pop", enterDur: 0.5 }] }),
      gem: (c) => ({ kind: "object3d", w: 800, h: 800, title: "Rotating gem", tags: ["diamond", "gem", "3d", "luxury"], loop: true, dur: 4, layers: [
        { type: "mesh3d", x: 0.5, y: 0.5, w: 0.8, h: 0.8, shape: "diamond", fill: c[0], light: 0.85, rx: -12, spin: { y: 0.25 }, glow: 0.02, enter: "pop", enterDur: 0.5 },
        { type: "particles", x: 0.5, y: 0.5, w: 0.9, h: 0.9, count: 18, psize: 0.02, motion: "twinkle", speed: 0.5, shape: "spark", colors: ["#ffffff"], seed: 8 }] }),
      coin: (c, text) => ({ kind: "object3d", w: 800, h: 800, title: "Gold coin spin", tags: ["coin", "money", "3d", "rupee"], loop: true, dur: 3, layers: [
        { type: "mesh3d", x: 0.5, y: 0.5, w: 0.8, h: 0.8, shape: "coin", fill: "#f5c542", light: 0.6, spin: { y: 0.334 }, enter: "pop", enterDur: 0.5 },
        { type: "text", x: 0.5, y: 0.5, w: 0.5, h: 0.5, text: "₹", size: 0.42, fill: "#a86b00", weight: 900, spin: { y: 0.334 }, enter: "pop", enterDur: 0.5 }] }),
      torus: (c) => ({ kind: "object3d", w: 800, h: 800, title: "Floating ring", tags: ["torus", "ring", "3d", "abstract"], loop: true, dur: 4, layers: [
        { type: "mesh3d", x: 0.5, y: 0.5, w: 0.85, h: 0.85, shape: "torus", fill: c[0], rx: -50, spin: { y: 0.25, z: 0.25 }, loopFx: "float", loopSpeed: 0.5, enter: "pop", enterDur: 0.5 }] }),
      pyramid: (c) => ({ kind: "object3d", w: 800, h: 800, title: "Pyramid spin", tags: ["pyramid", "3d", "triangle"], loop: true, dur: 4, layers: [
        { type: "mesh3d", x: 0.5, y: 0.52, w: 0.8, h: 0.8, shape: "pyramid", colors: [c[0], c[3]], rx: -15, spin: { y: 0.25 }, enter: "pop", enterDur: 0.5 }] }),
      text3d: (c, text) => ({ kind: "object3d", w: 1400, h: 600, title: `${text} 3D text`, tags: ["3d", "text", "title", "extruded"], loop: true, dur: 4, fields: [{ key: "title", label: "Text", def: text }], layers: [
        { type: "text3d", x: 0.5, y: 0.5, w: 0.9, h: 0.6, text: "{{title}}", size: 0.3, fill: { type: "linear", angle: 90, stops: [[0, c[2]], [1, c[0]]] }, side: shade(c[0], -0.5), depth: 0.22, weight: 900, font: "Impact", upper: true, ry: -25, rx: 12, anim: { ry: [[0, -25, "inOut"], [2, 25, "inOut"], [4, -25, "inOut"]] }, enter: "pop", enterDur: 0.5 }] }),
      logo: (c) => ({ kind: "object3d", w: 800, h: 800, title: "Your logo spin", tags: ["logo", "brand", "3d", "spin"], loop: true, dur: 3, layers: [
        { type: "ellipse", x: 0.5, y: 0.9, w: 0.5, h: 0.06, fill: "rgba(0,0,0,0.35)", loopFx: "pulse", loopSpeed: 0.667 },
        { type: "image", src: "slot:logo", x: 0.5, y: 0.48, w: 0.7, h: 0.7, spin: { y: 0.334 }, glow: 0.02 }] })
    }
  };

  /** A spec made on this device from the user's words. No AI and no credits; good as a start. */
  function proceduralFromPrompt(prompt, kind = "", variant = 0) {
    const text0 = String(prompt || "");
    let k = KIND_IDS.includes(kind) ? kind : null;
    const low = text0.toLowerCase();
    if (!k) {
      if (/\b3d\b|rotat|spin|cube|coin|gem|diamond|torus|pyramid|extrud/.test(low)) k = "object3d";
      else if (/lower[\s-]?third|name tag|name card|nameplate/.test(low)) k = "lower_third";
      else if (/transition|wipe|swipe|flash|glitch/.test(low)) k = "transition";
      else if (/background|\bbg\b|backdrop|loop|wallpaper|particles|confetti|snow/.test(low)) k = "background";
      else if (/callout|circle|highlight|pointer|box|label/.test(low)) k = "callout";
      else if (/title|heading|text|intro|headline|typewriter|neon sign/.test(low)) k = "title";
      else k = "sticker";
    }
    const fams = FAMILIES[k];
    const names = Object.keys(fams);
    // Choose the family whose name or tags match the prompt, else rotate by `variant`.
    let fam = names.find((n) => low.includes(n));
    if (!fam) {
      // The family whose tags share the most words with the prompt.
      const words = new Set(searchTokens(low));
      let best = 0;
      for (const n of names) {
        const hits = (fams[n](PALETTES.belvoid, "X").tags || []).filter((tg) => words.has(tg)).length;
        if (hits > best) {
          best = hits;
          fam = n;
        }
      }
    }
    const defText = { sticker: "WOW", lower_third: "Your Name", title: "BIG NEWS", callout: "Look here", background: "", transition: "", object3d: "BELVOID" }[k];
    const text = textFromPrompt(text0, defText);
    if (!fam) {
      // Asked for words ("HAPPY HOLI")? Rotate only among designs that show text, so the words are never dropped.
      const wantsText = Boolean(text) && text !== defText;
      const shows = wantsText ? names.filter((n) => JSON.stringify(fams[n](PALETTES.belvoid, "QZXTEXTQZ")).includes("QZXTEXTQZ")) : [];
      const pool = shows.length ? shows : names;
      fam = pool[(fnv(low) + variant) % pool.length];
    }
    const pal = paletteFor(low);
    const raw = fams[fam](pal.c, text);
    raw.tags = [...new Set([...(raw.tags || []), ...searchTokens(low, { expand: false }).slice(0, 6), pal.id])];
    const v = validateSpec(raw);
    return qualityCheck(v.spec).fixed;
  }

  /**
   * Indian creator pack (2.15.0): festivals, shop offers, Reels prompts and Hinglish lines, made
   * from the same families with words and palettes chosen for India. [kind, family, palette, text, extra tags]
   */
  const INDIA_PACK = [
    ["sticker", "burst", "diwali", "HAPPY DIWALI", ["diwali", "festival", "deepavali"]],
    ["title", "neon", "diwali", "शुभ दीपावली", ["diwali", "hindi", "festival"]],
    ["sticker", "pill", "diwali", "DHANTERAS OFFER", ["dhanteras", "offer", "festival", "sale"]],
    ["sticker", "bubble", "holi", "HOLI HAI!", ["holi", "festival", "colour"]],
    ["title", "pop", "holi", "HAPPY HOLI", ["holi", "festival"]],
    ["sticker", "burst", "nature", "EID MUBARAK", ["eid", "festival", "ramzan"]],
    ["title", "type", "royal", "Navratri ki shubhkamnayein", ["navratri", "garba", "festival", "hinglish"]],
    ["sticker", "tag", "fire", "GARBA NIGHT", ["garba", "navratri", "dandiya", "event"]],
    ["title", "stack", "gold", "GANPATI|BAPPA MORYA", ["ganesh", "ganpati", "chaturthi", "festival"]],
    ["sticker", "pill", "love", "HAPPY RAKHI", ["rakhi", "raksha bandhan", "festival", "sister"]],
    ["title", "pop", "fire", "HAPPY INDEPENDENCE DAY", ["independence", "15 august", "india", "tiranga"]],
    ["title", "stack", "royal", "HAPPY|REPUBLIC DAY", ["republic", "26 january", "india"]],
    ["sticker", "pill", "nature", "HAPPY PONGAL", ["pongal", "sankranti", "festival", "tamil"]],
    ["sticker", "burst", "gold", "HAPPY ONAM", ["onam", "kerala", "festival"]],
    ["sticker", "bubble", "fire", "LOHRI DI LAKH LAKH VADHAIYAN", ["lohri", "punjabi", "festival"]],
    ["title", "neon", "xmas", "MERRY CHRISTMAS", ["christmas", "xmas", "festival"]],
    ["title", "pop", "neon", "HAPPY NEW YEAR", ["new year", "party", "celebration"]],
    ["sticker", "bubble", "love", "SHAADI SEASON", ["wedding", "shaadi", "season"]],
    ["sticker", "tag", "sale", "50% OFF", ["sale", "offer", "discount", "shop"]],
    ["sticker", "tag", "sale", "BUY 1 GET 1", ["sale", "offer", "bogo", "shop"]],
    ["sticker", "pill", "nature", "FREE DELIVERY", ["delivery", "shop", "offer"]],
    ["sticker", "pill", "ocean", "COD AVAILABLE", ["cod", "cash on delivery", "shop"]],
    ["sticker", "burst", "fire", "LIMITED STOCK", ["stock", "hurry", "shop", "urgency"]],
    ["sticker", "burst", "gold", "NEW ARRIVAL", ["new", "arrival", "shop", "launch"]],
    ["callout", "box", "sale", "Order on WhatsApp", ["whatsapp", "order", "shop", "contact"]],
    ["callout", "pointer", "gold", "Link in bio", ["link", "bio", "instagram", "reels"]],
    ["callout", "pointer", "belvoid", "Price ₹499 only", ["price", "rupee", "shop", "offer"]],
    ["lower_third", "bar", "sale", "Sharma Sweets", ["shop", "business", "name", "local"]],
    ["lower_third", "glass", "royal", "Your Name", ["creator", "name", "intro"]],
    ["lower_third", "underline", "gold", "Chef Riya", ["food", "chef", "recipe", "name"]],
    ["sticker", "pill", "fire", "SUBSCRIBE", ["subscribe", "youtube", "cta"]],
    ["sticker", "bubble", "belvoid", "LIKE & SHARE", ["like", "share", "cta", "reels"]],
    ["sticker", "bubble", "neon", "FOLLOW FOR PART 2", ["follow", "part 2", "reels", "cta"]],
    ["title", "type", "mono", "Wait for it...", ["wait", "hook", "reels"]],
    ["title", "pop", "fire", "RUKO ZARA!", ["hinglish", "hook", "wait", "reels"]],
    ["sticker", "bubble", "holi", "Kya baat hai!", ["hinglish", "reaction", "wow"]],
    ["sticker", "bubble", "fire", "Bilkul sahi!", ["hinglish", "reaction", "correct"]],
    ["title", "neon", "neon", "Dekho kya hua", ["hinglish", "hook", "story"]],
    ["sticker", "burst", "neon", "OMG!", ["omg", "reaction", "wow"]],
    ["title", "stack", "tech", "PAISA|KAISE BACHAYE?", ["finance", "money", "hinglish", "tips"]],
    ["title", "stack", "nature", "SAVE THIS|3 TIPS", ["tips", "list", "education"]],
    ["title", "type", "ocean", "Recipe in 60 seconds", ["recipe", "food", "cooking"]],
    ["callout", "box", "ocean", "Save this for later", ["save", "tip", "reels"]],
    ["sticker", "tag", "gold", "₹ PRICE DROP", ["price", "drop", "sale", "rupee"]],
    ["object3d", "text3d", "diwali", "DIWALI SALE", ["diwali", "sale", "3d", "festival"]],
    ["object3d", "text3d", "fire", "SALE", ["sale", "3d", "offer"]],
    ["object3d", "text3d", "gold", "₹99", ["price", "rupee", "3d", "offer"]],
    ["object3d", "text3d", "tech", "PART 2", ["part 2", "series", "3d"]]
  ];

  /** The built-in starter library: every family in a few palettes. Never empty, works offline. */
  function starterCatalog() {
    const out = [];
    const pals = ["belvoid", "gold", "neon", "sale", "diwali", "love", "tech"];
    const words = { sticker: ["WOW", "SALE", "NEW", "OMG"], lower_third: ["Your Name"], title: ["BIG NEWS", "Wait for it"], callout: ["Look here"], background: [""], transition: [""], object3d: ["BELVOID"] };
    let n = 0;
    const hashes = new Set();
    for (const kind of KIND_IDS) {
      for (const [fam, make] of Object.entries(FAMILIES[kind])) {
        const usePals = kind === "transition" || kind === "background" || kind === "object3d" ? pals.slice(0, 3) : pals.slice(0, 2);
        usePals.forEach((p, i) => {
          const text = words[kind][(n + i) % words[kind].length];
          const v = validateSpec(make(PALETTES[p], text));
          if (!v.ok) return;
          const spec = qualityCheck(v.spec).fixed;
          const h = specHash(spec);
          if (hashes.has(h)) return; // some designs ignore the palette: keep one
          hashes.add(h);
          spec.tags = [...new Set([...spec.tags, p])];
          out.push({ id: `starter_${kind}_${fam}_${p}`, kind, title: spec.title.replace(/^\s*$/, fam), tags: spec.tags, tier: "free", source: "starter", uses: 0, spec });
        });
        n++;
      }
    }
    INDIA_PACK.forEach(([kind, fam, p, text, tags], i) => {
      const make = FAMILIES[kind] && FAMILIES[kind][fam];
      if (!make || !PALETTES[p]) return;
      const v = validateSpec(make(PALETTES[p], text));
      if (!v.ok) return;
      const spec = qualityCheck(v.spec).fixed;
      const h = specHash(spec);
      if (hashes.has(h)) return;
      hashes.add(h);
      spec.tags = [...new Set([...spec.tags, ...tags, p, "india"])].slice(0, 12);
      out.push({ id: `starter_in_${String(i + 1).padStart(2, "0")}`, kind, title: spec.title, tags: spec.tags, tier: "free", source: "starter", uses: 0, spec });
    });
    return out;
  }

  // ------------------------------------------------------------------ the AI brief
  const AI_SPEC_GUIDE = `You design video graphics for Belvoid Studio as Belvoid Asset Spec JSON (never code, never SVG, never URLs).
Return ONE JSON object: {"spec": {...}} or, if the request is adult, hateful, violent, a real company's logo/brand/character, or a real person's likeness: {"refuse": "short reason"}.

spec = {
 "kind": one of ${KIND_IDS.join(" | ")},
 "title": short name (<= 40 chars), "tags": 3-8 lowercase search words,
 "w","h": canvas px (stickers 600x600, lower_third 1920x300, title 1600x600, callout 1000x500, background/transition 1920x1080, object3d 800x800),
 "dur": seconds (sticker 3, lower_third 4, title 3, background 4-6, transition 0.5-1, object3d 3-4),
 "loop": true for backgrounds and 3D objects (motion must repeat seamlessly), false otherwise,
 "bg": optional solid colour (backgrounds only; never for stickers, titles, transitions),
 "fields": optional editable text, e.g. [{"key":"name","label":"Name","def":"Riya Sharma","max":30}], use as "{{name}}" in text,
 "layers": [ ... drawn first to last, at most 30 ]
}
layer common keys: "type", "x","y" centre (0-1 of canvas), "w","h" size (0-1 of canvas), "rot" degrees, "opacity" 0-1,
 "fill": "#rrggbb" or {"type":"linear","angle":90,"stops":[[0,"#..."],[1,"#..."]]} or {"type":"radial","stops":[...]},
 "stroke": colour, "sw": stroke width (0-0.2 of canvas), "r": corner radius 0-0.5, "blend": normal|add|screen|multiply|overlay,
 "shadow": {"color","blur","x","y"} (0-0.2), "glow": 0-0.2, "dash": 0-0.5,
 "enter": ${ENTERS.filter((e) => e !== "none").join("|")}, "enterDur", "delay", "exit": same names, "exitDur",
 "loopFx": ${LOOPS.filter((e) => e !== "none").join("|")}, "loopSpeed" (per second), "loopAmt" (0-2),
 "anim": keyframes per property {"x"|"y"|"scale"|"sx"|"sy"|"rot"|"opacity"|"rx"|"ry"|"rz"|"reveal": [[time, value, ease], ...]}, ease: ${EASES.join("|")}.
types:
 rect (r for rounded), ellipse, ring ("thick"), star ("n","inner"), poly ("pts": [[x,y]...] in -0.5..0.5 of the layer box),
 line ("pts", "stroke", "sw", "cap"), path ("d": SVG path letters/numbers only, coordinates in a 0-100 box),
 text ("text", "font": ${Object.keys(FONTS).join("|")}, "weight" 100-900, "size" (0-0.9 of canvas height), "align", "upper", "ls", "outline": {"color","w"}),
 particles ("count" <= 200, "psize", "speed", "motion": ${MOTIONS.join("|")}, "shape": ${PARTICLE_SHAPES.join("|")}, "colors", "seed"),
 grid ("cells", "persp", "speed"), mesh3d ("shape": ${MESHES.join("|")}, "colors" or "fill", "rx","ry","rz" start angles, "spin": {"x","y","z"} turns per second, "light" 0-1, "wire"),
 text3d (text keys + "depth" 0-1, "side" colour, "rx","ry","rz", "spin"), image ("src": "slot:logo" or "slot:photo" only, the user's own logo/photo is filled in later).
Rules: transparent background for everything except kind background. Text must stay inside the canvas and be readable on any video:
 add an outline or shadow, or put it on a solid shape. Keep motion smooth and short; transitions must cover the frame in the middle
 and be fully gone at the end. Use 2-4 harmonious colours. Make it look premium, like a top creator tool.`;

  function aiSystemPrompt() {
    return AI_SPEC_GUIDE;
  }
  function aiUserPrompt(prompt, kind = "") {
    return `Make: ${String(prompt || "").slice(0, 400)}${kind ? `\nKind: ${kind}` : ""}\nReturn only the JSON object.`;
  }

  const api = {
    SPEC_VERSION, KINDS, KIND_IDS, LAYER_TYPES, MESHES, FONTS, EASES, ENTERS, LOOPS, LIMITS, PALETTES,
    validateSpec, qualityCheck, moderateText, specText, drawSpec, layerState, isAnimated, frameTimes, fillText, specHash,
    searchTokens, rankItems, starterCatalog, proceduralFromPrompt, paletteFor, assembleApng, crc32, readChunks,
    aiSystemPrompt, aiUserPrompt, AI_SPEC_GUIDE, contrast, meshOf
  };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.BelvoidContentCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
