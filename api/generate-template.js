import crypto from "node:crypto";
import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import {
  getTemplateModelChain,
  getAgentGenerationConfig,
  sanitizeModelId,
  TIER1_MODELS
} from "../lib/gemini-models.js";
import { setCors } from "./_lib/cors.js";
import { getAdminDb, resolveVerifiedUid } from "./_lib/firebase-admin.js";
import { handleLibrary } from "./_lib/content-library.js";
import { getStyleProfile, updateStyleProfile } from "./_lib/wallet.js";
import { enforceRateLimit } from "./_lib/security.js";
import { guardAnonymousSpend } from "./_lib/abuse.js";
import {
  normalizeTier,
  runRoutedAgentJson,
  extractCreatorDnaFromTemplate
} from "./_lib/ai-router.js";
import { createJobCostLedger, estimateTokensFromParts } from "./_lib/cost-controller.js";

const ADMIN_UID = "VxlPIeqMleUaw0cXuFM9TBbuhqt2";
const MAX_STYLE_PACK_BYTES = 14500; // Strictly under Firestore 15 KB compact doc limit
const STYLE_PACK_CACHE = globalThis.__TAXTRON_STYLE_PACK_CACHE__ || new Map();
globalThis.__TAXTRON_STYLE_PACK_CACHE__ = STYLE_PACK_CACHE;
const STYLE_PACK_CACHE_TTL_MS = 30 * 60 * 1000;

const SAFE_OVERLAY_TYPES = [
  "brand_pr_badge",
  "callout_2d",
  "card_3d",
  "plate_3d",
  "number_counter",
  "headline_wall",
  "glass_card"
];

const SAFE_CAPTION_THEMES = [
  "kinetic_pop",
  "depth_3d",
  "brand_clean",
  "vlog_natural",
  "claude_clean",
  "gold_bold"
];

const SAFE_CATEGORIES = ["brand", "vlog", "2d", "3d_captions", "3d_graphics"];
const SAFE_ZOOM_POLICIES = ["hook_and_climax", "conversational", "rhythmic", "emphasis", "showcase"];
const SAFE_COLOR_GRADES = [
  "none",
  "cinema_teal",
  "warm_vlog",
  "punchy_brand",
  "noir_contrast",
  "clean_studio",
  "film_grain"
];
const SAFE_TRANSITIONS = ["cut", "whip_pan", "zoom_in", "glitch", "dissolve", "shake"];

const TEMPLATE_SCHEMA = {
  type: SchemaType.OBJECT,
  properties: {
    id: {
      type: SchemaType.STRING,
      description: "URL-safe lowercase kebab-case slug unique to this template (e.g. car-detailing-brand-pr)"
    },
    name: {
      type: SchemaType.STRING,
      description: "Clean human-readable template name (2-5 words)"
    },
    category: {
      type: SchemaType.STRING,
      format: "enum",
      enum: SAFE_CATEGORIES,
      description: "Template family category"
    },
    description: {
      type: SchemaType.STRING,
      description: "Concise 1-sentence description of visual look and pacing"
    },
    tags: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
      description: "4-7 lowercase topic/niche tags for matching user prompts"
    },
    palette: {
      type: SchemaType.OBJECT,
      properties: {
        primary: { type: SchemaType.STRING, description: "Primary accent hex color (e.g. #38d6c4)" },
        secondary: { type: SchemaType.STRING, description: "Secondary accent hex color (e.g. #f5a524)" },
        surface: { type: SchemaType.STRING, description: "Translucent dark card tint hex (e.g. #0b1426)" },
        text: { type: SchemaType.STRING, description: "Primary high-contrast text hex (e.g. #eef4fc)" }
      },
      required: ["primary", "secondary", "surface", "text"]
    },
    captionStyle: {
      type: SchemaType.OBJECT,
      properties: {
        theme: {
          type: SchemaType.STRING,
          format: "enum",
          enum: SAFE_CAPTION_THEMES,
          description: "Caption theme including 2D kinetic and 3D depth options"
        },
        yPct: { type: SchemaType.NUMBER, description: "Vertical caption position percentage strictly inside 20-88 (default 76)" },
        scale: { type: SchemaType.NUMBER, description: "Caption scale multiplier strictly inside 0.75-1.35 (default 1.0)" },
        depth3d: { type: SchemaType.BOOLEAN, description: "True when using 3D depth-extruded captions" },
        uppercase: { type: SchemaType.BOOLEAN, description: "True for punchy uppercase kinetic captions" }
      },
      required: ["theme", "yPct", "scale", "depth3d", "uppercase"]
    },
    motionPreset: {
      type: SchemaType.OBJECT,
      properties: {
        preferredOverlays: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.STRING,
            format: "enum",
            enum: SAFE_OVERLAY_TYPES
          },
          description: "2-3 safe transparent overlay types (NEVER full-screen opaque walls)"
        },
        zoomPolicy: {
          type: SchemaType.STRING,
          format: "enum",
          enum: SAFE_ZOOM_POLICIES,
          description: "Cut zoom-punch cadence"
        },
        cubicBezier: {
          type: SchemaType.ARRAY,
          items: { type: SchemaType.NUMBER },
          description: "4-number cubic-bezier overlay entrance curve [x1, y1, x2, y2], e.g. [0.22, 1, 0.36, 1]"
        },
        exitBezier: {
          type: SchemaType.ARRAY,
          items: { type: SchemaType.NUMBER },
          description: "4-number cubic-bezier overlay exit curve [x1, y1, x2, y2], e.g. [0.4, 0, 0.2, 1]"
        },
        transitionStyle: {
          type: SchemaType.STRING,
          format: "enum",
          enum: SAFE_TRANSITIONS,
          description: "Default cut transition effect matching this style pack"
        },
        showBrandCorner: { type: SchemaType.BOOLEAN, description: "True to display a subtle top-left corner pill badge" },
        cornerLabel: { type: SchemaType.STRING, description: "Short subtle corner badge text when showBrandCorner is true" },
        defaultOverlayTitle: { type: SchemaType.STRING, description: "Sample headline title for live preview" },
        defaultOverlaySubtitle: { type: SchemaType.STRING, description: "Sample subtitle for live preview" }
      },
      required: ["preferredOverlays", "zoomPolicy", "showBrandCorner", "defaultOverlayTitle", "defaultOverlaySubtitle"]
    },
    colorGrade: {
      type: SchemaType.STRING,
      format: "enum",
      enum: SAFE_COLOR_GRADES,
      description: "Declarative LUT color grade preset"
    },
    vignette: {
      type: SchemaType.BOOLEAN,
      description: "True to apply subtle edge vignette recipe"
    },
    pacingRule: {
      type: SchemaType.OBJECT,
      properties: {
        avgCutSec: { type: SchemaType.NUMBER, description: "Target average cut length in seconds (1.5 - 6.0)" },
        cutStyle: { type: SchemaType.STRING, description: "Short description of cut rhythm (e.g. Fast Hook + Speech Cuts)" },
        introHookSec: { type: SchemaType.NUMBER, description: "Opening hook window in seconds (1.5 - 3.5)" }
      },
      required: ["avgCutSec", "cutStyle", "introHookSec"]
    },
    musicMood: {
      type: SchemaType.OBJECT,
      properties: {
        mood: { type: SchemaType.STRING, description: "Recommended background music mood (e.g. upbeat-corporate, lofi-chill, phonk-energy)" },
        bpmMin: { type: SchemaType.NUMBER, description: "Minimum BPM (60-160)" },
        bpmMax: { type: SchemaType.NUMBER, description: "Maximum BPM (70-180)" },
        targetBpm: { type: SchemaType.NUMBER, description: "Target procedural synth BPM (60-180)" },
        proceduralPreset: { type: SchemaType.STRING, description: "Procedural audio loop preset mood identifier" },
        energy: { type: SchemaType.STRING, description: "low, medium, or high" }
      },
      required: ["mood", "bpmMin", "bpmMax", "energy"]
    },
    brollHooks: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
      description: "1-4 concise visual B-roll search keyword cues matching the topic"
    },
    captionHooks: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
      description: "2-4 punchy hook phrase cues or power keywords for kinetic captions"
    },
    prompt: {
      type: SchemaType.STRING,
      description: "Complete AI Video Director instruction prompt describing how to cut, caption, and composite reels in this template"
    }
  },
  required: [
    "id",
    "name",
    "category",
    "description",
    "tags",
    "palette",
    "captionStyle",
    "motionPreset",
    "colorGrade",
    "vignette",
    "pacingRule",
    "musicMood",
    "brollHooks",
    "captionHooks",
    "prompt"
  ]
};

const SYSTEM_INSTRUCTION = `You are the Taxtron Template Architect for Taxtron AI Video Studio by Belvoid (belvoid.com/edit).
Given a topic, niche, or visual style request, design a studio-grade, production-ready short-form video template JSON.

STRICT COMPOSITOR & SAFETY RULES:
1. Underlying user video MUST remain clearly visible at all times. NEVER specify full-screen opaque dark walls or slates in preferredOverlays.
2. Only choose overlay types from: brand_pr_badge, callout_2d, card_3d, plate_3d, number_counter, headline_wall, glass_card.
3. For 3D caption topics, choose captionStyle.theme = "depth_3d" and depth3d = true. For 3D graphic topics, include "card_3d" and/or "plate_3d".
4. For brand/PR/product/finance topics, include "brand_pr_badge" and "number_counter" (with ₹ / % value callouts) and subtle showBrandCorner = true.
5. For vlog/lifestyle/travel topics, use "vlog_natural" captions, "conversational" zoomPolicy, and lightweight "callout_2d" markers so the vlogger is never obscured.
6. Clamp captionStyle.yPct strictly inside [20, 88] and captionStyle.scale inside [0.75, 1.35].
7. Use clean, high-contrast hex colors (#RRGGBB) that harmonize over dark or bright video footage.
8. Express only lightweight declarative Layer 3 parameters (cubicBezier, colorGrade, vignette, musicMood, brollHooks, captionHooks) — zero heavy per-frame 3D or AI video-generation overhead.
9. Return strictly valid JSON conforming to the response schema.`;

const AGENT3_SYSTEM_INSTRUCTION = `You are Agent 3 (Dynamic Style-Pack Synthesizer) for Taxtron AI Video Studio by Belvoid (belvoid.com/edit).
Agent 2 found no existing Layer 3 Style Pack above confidence threshold for this clip's audio/topic signals.
Synthesize a fresh, cohesive, compact (< 15 KB) declarative Layer 3 Style Pack JSON tailored to the detected topic, speaking cadence (WPM), script/language, tone, and entity triggers.

STRICT RULES:
1. Never cover the underlying footage with full-screen opaque blocks. Use only safe overlays: brand_pr_badge, callout_2d, card_3d, plate_3d, number_counter, headline_wall, glass_card.
2. Choose a 2D or 3D-style kinetic caption theme: for Devanagari ("devanagari"/"mixed") prefer clean readable "brand_clean", "vlog_natural", or "kinetic_pop" with safe yPct (72-84) and scale (0.92-1.08); for bold high-energy English hooks allow "depth_3d" or "gold_bold".
3. Provide a declarative cubic-bezier overlay entrance curve in motionPreset.cubicBezier (e.g. [0.22, 1, 0.36, 1] or snappy [0.16, 1, 0.3, 1]), exitBezier ([0.4, 0, 0.2, 1]), and transitionStyle from cut/whip_pan/zoom_in/glitch/dissolve/shake.
4. Provide a LUT/vignette recipe (colorGrade from none/cinema_teal/warm_vlog/punchy_brand/noir_contrast/clean_studio/film_grain + vignette boolean).
5. Provide a procedural BPM mood (musicMood with mood, bpmMin, bpmMax, targetBpm, proceduralPreset, energy) matching the clip's WPM and tone.
6. Provide concise brollHooks (1-4 visual cutaway search cues) and captionHooks (2-4 punchy hook cues).
7. Keep output compact (< 15 KB) and purely declarative — no heavy per-frame 3D meshes or AI video generation.
8. Return strictly valid JSON matching the schema.`;

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function sanitizeHex(hex, fallback) {
  if (typeof hex === "string" && /^#[0-9a-fA-F]{6}$/.test(hex.trim())) {
    return hex.trim();
  }
  if (typeof hex === "string" && /^#[0-9a-fA-F]{3}$/.test(hex.trim())) {
    const s = hex.trim();
    return `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`;
  }
  return fallback;
}

function slugifyId(str) {
  const cleaned = String(str || "custom-template")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return cleaned || `tpl-${Date.now().toString(36)}`;
}

function sanitizeCubicBezier(arr, fallback = [0.22, 1, 0.36, 1]) {
  if (!Array.isArray(arr) || arr.length < 4) return [...fallback];
  const nums = arr.slice(0, 4).map((v) => Number(v));
  if (nums.some((n) => !Number.isFinite(n))) return [...fallback];
  return [
    Math.round(clamp(nums[0], 0, 1) * 1000) / 1000,
    Math.round(clamp(nums[1], -0.5, 1.5) * 1000) / 1000,
    Math.round(clamp(nums[2], 0, 1) * 1000) / 1000,
    Math.round(clamp(nums[3], -0.5, 1.5) * 1000) / 1000
  ];
}

export function enforceStylePackByteBudget(pack, maxBytes = MAX_STYLE_PACK_BYTES) {
  const copy = { ...pack };
  let bytes = Buffer.byteLength(JSON.stringify(copy), "utf8");
  if (bytes <= maxBytes) return { pack: copy, byteSize: bytes };

  if (Array.isArray(copy.tags)) copy.tags = copy.tags.slice(0, 5);
  if (Array.isArray(copy.brollHooks)) copy.brollHooks = copy.brollHooks.slice(0, 2);
  if (Array.isArray(copy.captionHooks)) copy.captionHooks = copy.captionHooks.slice(0, 2);
  copy.description = String(copy.description || "").slice(0, 140);
  copy.prompt = String(copy.prompt || "").slice(0, 420);
  bytes = Buffer.byteLength(JSON.stringify(copy), "utf8");

  if (bytes > maxBytes) {
    copy.brollHooks = [];
    copy.captionHooks = [];
    copy.prompt = String(copy.prompt || "").slice(0, 220);
    bytes = Buffer.byteLength(JSON.stringify(copy), "utf8");
  }
  return { pack: copy, byteSize: bytes };
}

export function sanitizeTemplateSpec(raw, sourceLabel) {
  const src = raw && typeof raw === "object" ? raw : {};
  const category = SAFE_CATEGORIES.includes(src.category) ? src.category : "2d";

  const rawPalette = src.palette && typeof src.palette === "object" ? src.palette : {};
  const palette = {
    primary: sanitizeHex(rawPalette.primary, category === "brand" ? "#f5a524" : "#38d6c4"),
    secondary: sanitizeHex(rawPalette.secondary, category === "brand" ? "#38d6c4" : "#f5a524"),
    surface: sanitizeHex(rawPalette.surface, "#0b1426"),
    text: sanitizeHex(rawPalette.text, "#eef4fc")
  };

  const rawCap = src.captionStyle && typeof src.captionStyle === "object" ? src.captionStyle : {};
  const capTheme = SAFE_CAPTION_THEMES.includes(rawCap.theme)
    ? rawCap.theme
    : category === "3d_captions" || category === "3d_graphics"
    ? "depth_3d"
    : category === "brand"
    ? "brand_clean"
    : category === "vlog"
    ? "vlog_natural"
    : "kinetic_pop";

  const captionStyle = {
    theme: capTheme,
    yPct: Math.round(clamp(Number(rawCap.yPct) || 76, 20, 88)),
    scale: Math.round(clamp(Number(rawCap.scale) || 1.0, 0.75, 1.35) * 100) / 100,
    depth3d: Boolean(rawCap.depth3d || capTheme === "depth_3d"),
    uppercase: rawCap.uppercase !== false
  };

  const rawMotion = src.motionPreset && typeof src.motionPreset === "object" ? src.motionPreset : {};
  const preferredOverlays = Array.isArray(rawMotion.preferredOverlays)
    ? [...new Set(rawMotion.preferredOverlays.filter((t) => SAFE_OVERLAY_TYPES.includes(t)))].slice(0, 3)
    : [];
  if (preferredOverlays.length === 0) {
    preferredOverlays.push(
      category === "brand"
        ? "brand_pr_badge"
        : category === "3d_graphics"
        ? "card_3d"
        : category === "3d_captions"
        ? "plate_3d"
        : "callout_2d"
    );
  }

  const transitionStyle = SAFE_TRANSITIONS.includes(String(rawMotion.transitionStyle || "").toLowerCase())
    ? String(rawMotion.transitionStyle).toLowerCase()
    : category === "vlog"
    ? "dissolve"
    : category === "brand"
    ? "whip_pan"
    : "cut";

  const motionPreset = {
    preferredOverlays,
    zoomPolicy: SAFE_ZOOM_POLICIES.includes(rawMotion.zoomPolicy) ? rawMotion.zoomPolicy : "rhythmic",
    cubicBezier: sanitizeCubicBezier(rawMotion.cubicBezier, [0.22, 1, 0.36, 1]),
    exitBezier: sanitizeCubicBezier(rawMotion.exitBezier, [0.4, 0, 0.2, 1]),
    transitionStyle,
    showBrandCorner: Boolean(rawMotion.showBrandCorner || category === "brand"),
    cornerLabel: String(rawMotion.cornerLabel || src.name || "TAXTRON").slice(0, 26),
    defaultOverlayTitle: String(rawMotion.defaultOverlayTitle || src.name || "KEY HIGHLIGHT").slice(0, 42),
    defaultOverlaySubtitle: String(rawMotion.defaultOverlaySubtitle || "Taxtron AI Studio").slice(0, 56),
    allowFullscreen: false
  };

  const colorGrade = SAFE_COLOR_GRADES.includes(String(src.colorGrade || "").toLowerCase())
    ? String(src.colorGrade).toLowerCase()
    : category === "vlog"
    ? "warm_vlog"
    : category === "brand"
    ? "punchy_brand"
    : "clean_studio";

  const vignette = Boolean(src.vignette);

  const rawPacing = src.pacingRule && typeof src.pacingRule === "object" ? src.pacingRule : {};
  const pacingRule = {
    avgCutSec: Math.round(clamp(Number(rawPacing.avgCutSec) || 3.0, 1.2, 8.0) * 10) / 10,
    cutStyle: String(rawPacing.cutStyle || "Speech-Synced Rhythmic Cuts").slice(0, 64),
    introHookSec: Math.round(clamp(Number(rawPacing.introHookSec) || 2.4, 1.0, 4.5) * 10) / 10
  };

  const rawMusic = src.musicMood && typeof src.musicMood === "object" ? src.musicMood : {};
  const bpmMin = Math.round(clamp(Number(rawMusic.bpmMin) || 95, 55, 170));
  const bpmMax = Math.round(clamp(Number(rawMusic.bpmMax) || Math.max(bpmMin + 20, 125), bpmMin, 190));
  const targetBpm = Math.round(clamp(Number(rawMusic.targetBpm) || Math.round((bpmMin + bpmMax) / 2), bpmMin, bpmMax));
  const energy = ["low", "medium", "high"].includes(String(rawMusic.energy || "").toLowerCase())
    ? String(rawMusic.energy).toLowerCase()
    : "medium";
  const musicMood = {
    mood: String(rawMusic.mood || "modern-clean").slice(0, 40),
    bpmMin,
    bpmMax,
    targetBpm,
    proceduralPreset: String(rawMusic.proceduralPreset || rawMusic.mood || "modern-clean").slice(0, 40),
    energy
  };

  const tags = Array.isArray(src.tags)
    ? [...new Set(src.tags.map((t) => String(t || "").toLowerCase().trim().slice(0, 28)).filter(Boolean))].slice(0, 10)
    : [];

  const brollHooks = Array.isArray(src.brollHooks)
    ? [
        ...new Set(
          src.brollHooks
            .map((h) => (typeof h === "string" ? h : h?.keywordPrompt || ""))
            .map((s) => String(s).trim().slice(0, 100))
            .filter(Boolean)
        )
      ].slice(0, 4)
    : [];

  const captionHooks = Array.isArray(src.captionHooks)
    ? [
        ...new Set(
          src.captionHooks
            .map((h) => String(h || "").trim().slice(0, 48))
            .filter(Boolean)
        )
      ].slice(0, 4)
    : [];

  const spec = {
    id: slugifyId(src.id || src.name),
    name: String(src.name || "Custom Studio Template").trim().slice(0, 60),
    category,
    description: String(src.description || "Custom transparent template for Taxtron AI Video Studio.").slice(0, 180),
    tags,
    palette,
    captionStyle,
    motionPreset,
    colorGrade,
    vignette,
    pacingRule,
    musicMood,
    brollHooks,
    captionHooks,
    prompt: String(
      src.prompt ||
        `Apply the ${String(src.name || "custom")} template with tight cuts, synced captions across 100% of the timeline, and transparent 2D/3D overlays keeping video clearly visible.`
    ).slice(0, 700),
    source: sourceLabel || "admin-bhilai",
    status: "active"
  };

  if (src.synthesizedBy) {
    spec.synthesizedBy = String(src.synthesizedBy).slice(0, 40);
  }

  return enforceStylePackByteBudget(spec).pack;
}

export function buildDeterministicFallbackStylePack(listenAnalysis, options = {}) {
  const la = listenAnalysis && typeof listenAnalysis === "object" ? listenAnalysis : {};
  const topic = String(la.topic || "general").toLowerCase().trim() || "general";
  const tone = String(la.tone || "conversational").toLowerCase().trim();
  const script = String(la.script || "latin").toLowerCase().trim();
  const wpm = Math.max(0, Number(la.wordsPerMinute) || 120);
  const entities = Array.isArray(la.entityTriggers) ? la.entityTriggers : [];
  const rawBroll = Array.isArray(la.brollHooks) ? la.brollHooks : [];

  const isDevanagari = script === "devanagari" || script === "mixed";
  const isHighEnergy = tone === "high_energy" || tone === "dramatic" || wpm >= 145;
  const hasStats = entities.some((e) => ["currency", "percentage", "statistic"].includes(e?.category));

  let category = "2d";
  let theme = "kinetic_pop";
  let colorGrade = "clean_studio";
  let vignette = false;
  let preferredOverlays = ["callout_2d", "headline_wall"];
  let transitionStyle = "cut";
  let zoomPolicy = "rhythmic";
  let bpmMin = 108;
  let bpmMax = 124;
  let mood = "modern-clean";
  let energy = "medium";
  let palette = { primary: "#38d6c4", secondary: "#f5a524", surface: "#0b1426", text: "#eef4fc" };

  if (topic === "gaming" || topic === "fitness" || isHighEnergy) {
    category = isDevanagari ? "2d" : "3d_captions";
    theme = isDevanagari ? "kinetic_pop" : "depth_3d";
    colorGrade = "punchy_brand";
    preferredOverlays = ["plate_3d", "callout_2d"];
    transitionStyle = topic === "gaming" ? "glitch" : "whip_pan";
    zoomPolicy = "emphasis";
    bpmMin = 124;
    bpmMax = 138;
    mood = "phonk-energy";
    energy = "high";
    palette = { primary: "#38d6c4", secondary: "#ff4d8d", surface: "#0a0f1f", text: "#f8fafc" };
  } else if (topic === "devotional" || tone === "calm") {
    category = "vlog";
    theme = "vlog_natural";
    colorGrade = "warm_vlog";
    vignette = true;
    preferredOverlays = ["callout_2d", "headline_wall"];
    transitionStyle = "dissolve";
    zoomPolicy = "conversational";
    bpmMin = 84;
    bpmMax = 100;
    mood = "ambient-warm";
    energy = "low";
    palette = { primary: "#f5a524", secondary: "#fbbf24", surface: "#171109", text: "#fef3c7" };
  } else if (topic === "documentary") {
    category = "vlog";
    theme = "brand_clean";
    colorGrade = "cinema_teal";
    vignette = true;
    preferredOverlays = ["callout_2d", "glass_card"];
    transitionStyle = "dissolve";
    zoomPolicy = "conversational";
    bpmMin = 92;
    bpmMax = 108;
    mood = "cinematic-underscore";
    energy = "medium";
    palette = { primary: "#38d6c4", secondary: "#f5a524", surface: "#09111e", text: "#e2e8f0" };
  } else if (hasStats || topic === "finance" || topic === "brand") {
    category = "brand";
    theme = "brand_clean";
    colorGrade = "punchy_brand";
    preferredOverlays = ["brand_pr_badge", "number_counter", "glass_card"];
    transitionStyle = "whip_pan";
    zoomPolicy = "hook_and_climax";
    bpmMin = 112;
    bpmMax = 126;
    mood = "upbeat-corporate";
    energy = "high";
    palette = { primary: "#f5a524", secondary: "#38d6c4", surface: "#0b1426", text: "#eef4fc" };
  }

  const labelTopic = topic === "general" ? "Dynamic" : topic.charAt(0).toUpperCase() + topic.slice(1);
  const brollHooks = rawBroll
    .map((h) => (typeof h === "string" ? h : h?.keywordPrompt || ""))
    .filter(Boolean)
    .slice(0, 3);
  if (brollHooks.length === 0) {
    brollHooks.push(`${topic === "general" ? "creator studio" : topic} aesthetic cutaway`);
  }

  const captionHooks = entities
    .map((e) => String(e?.text || "").trim())
    .filter(Boolean)
    .slice(0, 3);
  if (captionHooks.length === 0) {
    captionHooks.push("KEY HOOK", "WATCH CLOSELY");
  }

  return sanitizeTemplateSpec(
    {
      id: `agent3-${topic}-${tone}`.replace(/[^a-z0-9-]+/g, "-").slice(0, 40),
      name: `${labelTopic} Auto Style`,
      category,
      description: `Agent 3 synthesized Layer 3 Style Pack for ${topic} (${tone}, ${wpm || 120} WPM).`,
      tags: [topic, tone, script, options.aspectRatio === "16:9" ? "widescreen" : "reels", "synthesized"],
      palette,
      captionStyle: {
        theme,
        yPct: isDevanagari ? 80 : 76,
        scale: isDevanagari ? 0.98 : 1.02,
        depth3d: theme === "depth_3d",
        uppercase: !isDevanagari
      },
      motionPreset: {
        preferredOverlays,
        zoomPolicy,
        cubicBezier: isHighEnergy ? [0.16, 1, 0.3, 1] : [0.22, 1, 0.36, 1],
        exitBezier: [0.4, 0, 0.2, 1],
        transitionStyle,
        showBrandCorner: category === "brand",
        cornerLabel: labelTopic.toUpperCase().slice(0, 18),
        defaultOverlayTitle: `${labelTopic.toUpperCase()} SPOTLIGHT`,
        defaultOverlaySubtitle: "Agent 3 Dynamic Style Pack"
      },
      colorGrade,
      vignette,
      pacingRule: {
        avgCutSec: isHighEnergy ? 2.2 : 3.2,
        cutStyle: isHighEnergy ? "Fast Hook + Beat Cuts" : "Speech-Synced Continuity Cuts",
        introHookSec: isHighEnergy ? 2.0 : 2.6
      },
      musicMood: {
        mood,
        bpmMin,
        bpmMax,
        targetBpm: Math.round((bpmMin + bpmMax) / 2),
        proceduralPreset: mood,
        energy
      },
      brollHooks,
      captionHooks,
      synthesizedBy: "agent-3-synthesizer",
      prompt: `Apply ${labelTopic} Auto Style: ${colorGrade} LUT${vignette ? " + subtle vignette" : ""}, ${theme} captions, ${transitionStyle} transitions, and transparent ${preferredOverlays.join("/")} overlays.`
    },
    "auto-director"
  );
}

function isRetryableError(err) {
  if (!err) return false;
  if (err.status === 503 || err.status === 429 || err.status === 404) return true;
  const msg = String(err.message || "");
  return /\b(503|429|404)\b|not.?found|overloaded|rate.?limit|resource.?exhausted/i.test(msg);
}

export const config = {
  maxDuration: 60
};

async function handleAgent3Synthesize(req, res) {
  const {
    listenAnalysis = null,
    aspectRatio = "9:16",
    existingCandidates = [],
    styleNotes = "",
    tier: rawTier = "",
    styleProfile: clientStyleProfile = null,
    priorCostTelemetry = null,
    bypassCache = false
  } = req.body || {};

  if (!listenAnalysis || typeof listenAnalysis !== "object") {
    return res.status(400).json({ error: "listenAnalysis object is required for Agent 3 style-pack synthesis." });
  }

  let tier = normalizeTier(rawTier || req.headers?.["x-taxtron-tier"] || "essential");

  // Pro / Ultra route to paid frontier models: only for signed-in users.
  let verifiedUid = "";
  try {
    verifiedUid = (await resolveVerifiedUid(req)).uid;
  } catch (authErr) {
    if (authErr?.statusCode === 401) return res.status(401).json({ error: authErr.message });
  }
  if (!verifiedUid && tier !== "essential") tier = "essential";

  if (
    await enforceRateLimit(
      req,
      res,
      verifiedUid
        ? [{ name: "style-pack-user", key: `uid:${verifiedUid}`, limit: 30, windowSec: 600 }]
        : [
            { name: "style-pack-anon", limit: 15, windowSec: 600 },
            { name: "style-pack-anon-day", limit: 80, windowSec: 86400 }
          ]
    )
  ) return;
  if (!verifiedUid && (await guardAnonymousSpend(req, res, "style-pack"))) return;

  const la = {
    topic: String(listenAnalysis.topic || "general").slice(0, 48),
    tone: String(listenAnalysis.tone || "conversational").slice(0, 32),
    script: String(listenAnalysis.script || "latin").slice(0, 24),
    language: String(listenAnalysis.language || "en").slice(0, 24),
    wordsPerMinute: Math.max(0, Math.min(320, Number(listenAnalysis.wordsPerMinute) || 0)),
    summary: String(listenAnalysis.summary || "").slice(0, 240),
    transcript: String(listenAnalysis.transcript || "").slice(0, 800),
    entityTriggers: Array.isArray(listenAnalysis.entityTriggers) ? listenAnalysis.entityTriggers.slice(0, 8) : [],
    brollHooks: Array.isArray(listenAnalysis.brollHooks) ? listenAnalysis.brollHooks.slice(0, 4) : []
  };

  let uid = "";
  let db = null;
  let styleProfile = null;
  if (tier === "ultra") {
    try {
      const authInfo = await resolveVerifiedUid(req);
      uid = authInfo.uid;
      db = await getAdminDb(req);
      if (db && uid) {
        styleProfile = await getStyleProfile(db, uid);
      } else if (clientStyleProfile && typeof clientStyleProfile === "object") {
        styleProfile = clientStyleProfile;
      }
    } catch (authErr) {
      if (authErr?.statusCode === 401) {
        return res.status(401).json({ error: authErr.message });
      }
    }
  }

  const cacheKey = crypto
    .createHash("sha256")
    .update(
      JSON.stringify({
        tier,
        uid: tier === "ultra" ? uid : "",
        topic: la.topic,
        tone: la.tone,
        script: la.script,
        language: la.language,
        wpmBucket: Math.round(la.wordsPerMinute / 15) * 15,
        aspectRatio: String(aspectRatio || "9:16"),
        entities: la.entityTriggers.map((e) => e?.category || ""),
        summary: la.summary.slice(0, 120)
      })
    )
    .digest("hex");

  if (!bypassCache) {
    const cached = STYLE_PACK_CACHE.get(cacheKey);
    if (cached && Date.now() - cached.ts < STYLE_PACK_CACHE_TTL_MS) {
      const cachedLedger = createJobCostLedger({ priorCostTelemetry });
      cachedLedger.recordCall({
        agent: "agent3",
        stage: "style_pack_synthesis",
        model: cached.payload?.model || TIER1_MODELS.FLASH,
        provider: cached.payload?.provider || "gemini",
        cached: true,
        reason: "Style Pack cache hit ($0)"
      });
      return res.status(200).json({ ...cached.payload, cached: true, costTelemetry: cachedLedger.getSummary() });
    }
  }

  const ledger = createJobCostLedger({ priorCostTelemetry });
  const estIn = estimateTokensFromParts([{ text: JSON.stringify(la) }], AGENT3_SYSTEM_INSTRUCTION);
  const flashDecision = ledger.selectFlashOnlyModelChain({
    stage: "style_pack_synthesis",
    estInputTokens: estIn,
    estOutputTokens: 1100
  });

  const geminiApiKey = (process.env.GEMINI_API_KEY || "").trim();
  const anthropicApiKey = (process.env.ANTHROPIC_API_KEY || "").trim();
  const hasAnyProvider =
    !flashDecision.blocked &&
    (Boolean(geminiApiKey) ||
      Boolean(req._genAI) ||
      ((tier === "pro" || tier === "ultra") && Boolean(anthropicApiKey)));

  if (!hasAnyProvider) {
    ledger.recordCall({
      agent: "agent3",
      stage: "style_pack_synthesis",
      model: "deterministic-fallback",
      provider: "deterministic_fallback",
      inputTokens: 0,
      outputTokens: 0,
      reason: flashDecision.blocked ? flashDecision.reason : "No API key -> deterministic Layer 3 pack"
    });
    const fallbackPack = buildDeterministicFallbackStylePack(la, { aspectRatio });
    const byteSize = Buffer.byteLength(JSON.stringify(fallbackPack), "utf8");
    const payload = {
      template: fallbackPack,
      stylePack: fallbackPack,
      model: "deterministic-fallback",
      provider: "deterministic_fallback",
      tier,
      degraded: true,
      cached: false,
      byteSize,
      synthesizedBy: "agent-3-synthesizer",
      costTelemetry: ledger.getSummary()
    };
    STYLE_PACK_CACHE.set(cacheKey, { ts: Date.now(), payload });
    return res.status(200).json(payload);
  }

  const synthBrief = [
    `AUDIO PERCEPTION REPORT (Agent 1):`,
    `- Topic: ${la.topic} | Tone: ${la.tone} | Language: ${la.language} (${la.script}) | Cadence: ${la.wordsPerMinute || 120} WPM`,
    `- Aspect Ratio: ${String(aspectRatio || "9:16")}`,
    la.summary ? `- Summary: ${la.summary}` : "",
    la.transcript ? `- Transcript Excerpt: ${la.transcript.slice(0, 500)}` : "",
    la.entityTriggers.length > 0
      ? `- Entity Triggers: ${JSON.stringify(la.entityTriggers.map((e) => ({ text: e.text, category: e.category, overlay: e.suggestedOverlay })))}`
      : "",
    la.brollHooks.length > 0
      ? `- Existing B-Roll Cues: ${JSON.stringify(la.brollHooks.map((h) => h.keywordPrompt || h))}`
      : "",
    Array.isArray(existingCandidates) && existingCandidates.length > 0
      ? `- Existing Low-Confidence Packs (differentiate cleanly): ${existingCandidates.slice(0, 5).map((c) => c?.id || c).join(", ")}`
      : "",
    styleNotes ? `- Extra Context: ${String(styleNotes).slice(0, 300)}` : "",
    "Synthesize a compact (< 15 KB) Layer 3 Style Pack JSON with 2D/3D kinetic caption theme, cubic-bezier overlay curve, LUT/vignette recipe, procedural BPM mood, and B-roll/caption hooks."
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const aiResult = await runRoutedAgentJson({
      tier,
      agent: "agent3",
      systemInstruction: AGENT3_SYSTEM_INSTRUCTION,
      userPrompt: synthBrief,
      responseSchema: TEMPLATE_SCHEMA,
      temperature: 0.4,
      maxOutputTokens: 2048,
      styleProfile,
      overrideGeminiModels: flashDecision.models,
      allowClaude: tier === "pro" || tier === "ultra",
      geminiApiKey,
      anthropicApiKey,
      genAI: req._genAI || null,
      fetchImpl: req._fetchImpl || globalThis.fetch
    });

    ledger.recordCall({
      agent: "agent3",
      stage: "style_pack_synthesis",
      model: aiResult.model || TIER1_MODELS.FLASH,
      provider: aiResult.provider || "gemini",
      inputTokens: aiResult.usage?.inputTokens ?? estIn,
      outputTokens: aiResult.usage?.outputTokens ?? 900,
      downgraded: Boolean(aiResult.downgradedToFlash),
      reason: flashDecision.reason
    });

    const pack = sanitizeTemplateSpec(
      {
        ...aiResult.parsed,
        synthesizedBy: "agent-3-synthesizer",
        aspectRatio: String(aspectRatio || "9:16")
      },
      "auto-director"
    );
    const { pack: budgetedPack, byteSize } = enforceStylePackByteBudget(pack);

    if (tier === "ultra" && db && uid) {
      try {
        const dnaUpdate = extractCreatorDnaFromTemplate(budgetedPack);
        if (dnaUpdate) {
          await updateStyleProfile(db, uid, dnaUpdate);
        }
      } catch (profileErr) {
        console.warn("[generate-template] Non-fatal styleProfile update error:", profileErr.message);
      }
    }

    const payload = {
      template: budgetedPack,
      stylePack: budgetedPack,
      model: aiResult.model,
      provider: aiResult.provider,
      modelsUsed: aiResult.modelsUsed,
      tier,
      usedCreatorDna: aiResult.usedCreatorDna,
      degraded: false,
      cached: false,
      byteSize,
      synthesizedBy: "agent-3-synthesizer",
      costTelemetry: ledger.getSummary()
    };

    STYLE_PACK_CACHE.set(cacheKey, { ts: Date.now(), payload });
    if (STYLE_PACK_CACHE.size > 150) {
      const oldestKey = STYLE_PACK_CACHE.keys().next().value;
      if (oldestKey) STYLE_PACK_CACHE.delete(oldestKey);
    }

    return res.status(200).json(payload);
  } catch (err) {
    console.warn("[generate-template] Agent 3 routed AI fallback:", err?.message || err);
    ledger.recordCall({
      agent: "agent3",
      stage: "style_pack_synthesis",
      model: "deterministic-fallback",
      provider: "deterministic_fallback",
      inputTokens: 0,
      outputTokens: 0,
      reason: "Deterministic fallback after AI error"
    });
    const fallbackPack = buildDeterministicFallbackStylePack(la, { aspectRatio });
    const byteSize = Buffer.byteLength(JSON.stringify(fallbackPack), "utf8");
    return res.status(200).json({
      template: fallbackPack,
      stylePack: fallbackPack,
      model: "deterministic-fallback",
      provider: "deterministic_fallback",
      tier,
      degraded: true,
      cached: false,
      byteSize,
      synthesizedBy: "agent-3-synthesizer",
      costTelemetry: ledger.getSummary()
    });
  }
}

export default async function handler(req, res) {
  setCors(req, res);

  // Belvoid Library (/api/library): shared content catalog + AI generator. GET is allowed for search and the daily seed cron.
  if (String(req.query?.mode || "").toLowerCase() === "library") return handleLibrary(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const mode = String(req.body?.mode || req.query?.mode || "").toLowerCase().trim();
    if (mode === "synthesize-style-pack" || mode === "synthesize") {
      return await handleAgent3Synthesize(req, res);
    }

    const {
      topic = "",
      categoryHint = "",
      modelTier = TIER1_MODELS.FLASH,
      tier: rawTier = "",
      styleNotes = "",
      adminUid = ""
    } = req.body || {};

    // Admin gate for /bhilai: the admin uid is public, so it must come from a verified
    // Firebase ID token, never from the request body alone.
    let callerUid = "";
    try {
      callerUid = (await resolveVerifiedUid(req)).uid;
    } catch {
      callerUid = "";
    }
    if (callerUid !== ADMIN_UID || String(adminUid || ADMIN_UID).trim() !== ADMIN_UID) {
      return res.status(403).json({ error: "Forbidden: sign in with the admin account." });
    }

    const cleanTopic = String(topic || "").trim();
    if (!cleanTopic || cleanTopic.length < 3) {
      return res.status(400).json({ error: "Please enter a topic or niche (at least 3 characters)." });
    }

    const userBrief = [
      `TOPIC / NICHE: ${cleanTopic}`,
      categoryHint && SAFE_CATEGORIES.includes(categoryHint)
        ? `PREFERRED CATEGORY: ${categoryHint}`
        : "PREFERRED CATEGORY: Choose the strongest fit among brand, vlog, 2d, 3d_captions, 3d_graphics.",
      styleNotes ? `EXTRA NOTES: ${String(styleNotes).slice(0, 400)}` : "",
      "Generate a complete, validated Taxtron AI Video Studio template JSON ready for live 9:16 canvas rendering."
    ]
      .filter(Boolean)
      .join("\n");

    const requestedTier = rawTier ? normalizeTier(rawTier) : "";
    const geminiApiKey = String(process.env.GEMINI_API_KEY || "").trim();
    const anthropicApiKey = String(process.env.ANTHROPIC_API_KEY || "").trim();

    if (requestedTier === "pro" || requestedTier === "ultra") {
      if (!geminiApiKey && !anthropicApiKey && !req._genAI) {
        return res.status(500).json({ error: "AI API keys are missing in Vercel environment settings." });
      }
      const aiResult = await runRoutedAgentJson({
        tier: requestedTier,
        agent: "agent3",
        systemInstruction: SYSTEM_INSTRUCTION,
        userPrompt: userBrief,
        responseSchema: TEMPLATE_SCHEMA,
        temperature: 0.45,
        maxOutputTokens: 2048,
        geminiApiKey,
        anthropicApiKey,
        genAI: req._genAI || null,
        fetchImpl: req._fetchImpl || globalThis.fetch
      });
      const template = sanitizeTemplateSpec(aiResult.parsed, "admin-bhilai");
      return res.status(200).json({
        template,
        model: aiResult.model,
        provider: aiResult.provider,
        tier: requestedTier,
        requestedTier
      });
    }

    if (!geminiApiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY is missing in Vercel environment settings." });
    }

    const chosenTier = sanitizeModelId(modelTier, TIER1_MODELS.FLASH);
    const candidates = getTemplateModelChain(chosenTier);

    const genAI = new GoogleGenerativeAI(geminiApiKey);
    let lastErr = null;

    for (const modelName of candidates) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction: SYSTEM_INSTRUCTION,
          generationConfig: getAgentGenerationConfig(
            "agent7",
            {
              responseMimeType: "application/json",
              responseSchema: TEMPLATE_SCHEMA,
              temperature: 0.45,
              maxOutputTokens: 2048
            },
            modelName
          )
        });

        const result = await model.generateContent({
          contents: [{ role: "user", parts: [{ text: userBrief }] }]
        });

        const rawText = result.response.text();
        let parsed;
        try {
          parsed = JSON.parse(rawText);
        } catch {
          const m = rawText.match(/\{[\s\S]*\}/);
          if (!m) throw new Error("Template generator returned malformed JSON.");
          parsed = JSON.parse(m[0]);
        }

        const template = sanitizeTemplateSpec(parsed, "admin-bhilai");
        return res.status(200).json({
          template,
          model: modelName,
          provider: "gemini",
          requestedTier: chosenTier
        });
      } catch (err) {
        lastErr = err;
        if (!isRetryableError(err)) throw err;
      }
    }

    throw lastErr || new Error("All Gemini models failed to generate template.");
  } catch (err) {
    console.error("[generate-template] Error:", err);
    return res.status(err.statusCode || err.status || 500).json({
      error: "[Template Generator Error]: " + (err.message || "Unexpected server error")
    });
  }
}
