import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

const ADMIN_UID = "VxlPIeqMleUaw0cXuFM9TBbuhqt2";

// STRICT ZERO-BLEED: Gemini API Free Tier models only (never paid Pro/Image/Argon models)
const MODEL_FALLBACKS = {
  "gemini-3.8-flash": ["gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"],
  "gemini-3.5-flash-lite": ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.8-flash"],
  "gemini-3.1-flash-lite": ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-3.8-flash"]
};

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
        showBrandCorner: { type: SchemaType.BOOLEAN, description: "True to display a subtle top-left corner pill badge" },
        cornerLabel: { type: SchemaType.STRING, description: "Short subtle corner badge text when showBrandCorner is true" },
        defaultOverlayTitle: { type: SchemaType.STRING, description: "Sample headline title for live preview" },
        defaultOverlaySubtitle: { type: SchemaType.STRING, description: "Sample subtitle for live preview" }
      },
      required: ["preferredOverlays", "zoomPolicy", "showBrandCorner", "defaultOverlayTitle", "defaultOverlaySubtitle"]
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
        energy: { type: SchemaType.STRING, description: "low, medium, or high" }
      },
      required: ["mood", "bpmMin", "bpmMax", "energy"]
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
    "pacingRule",
    "musicMood",
    "prompt"
  ]
};

const SYSTEM_INSTRUCTION = `You are the Taxtron Template Architect for Taxtron AI Video Studio (taxtron.in/edit).
Given a topic, niche, or visual style request, design a studio-grade, production-ready short-form video template JSON.

STRICT COMPOSITOR & SAFETY RULES:
1. Underlying user video MUST remain clearly visible at all times. NEVER specify full-screen opaque dark walls or slates in preferredOverlays.
2. Only choose overlay types from: brand_pr_badge, callout_2d, card_3d, plate_3d, number_counter, headline_wall, glass_card.
3. For 3D caption topics, choose captionStyle.theme = "depth_3d" and depth3d = true. For 3D graphic topics, include "card_3d" and/or "plate_3d".
4. For brand/PR/product/finance topics, include "brand_pr_badge" and "number_counter" (with ₹ / % value callouts) and subtle showBrandCorner = true.
5. For vlog/lifestyle/travel topics, use "vlog_natural" captions, "conversational" zoomPolicy, and lightweight "callout_2d" markers so the vlogger is never obscured.
6. Clamp captionStyle.yPct strictly inside [20, 88] and captionStyle.scale inside [0.75, 1.35].
7. Use clean, high-contrast hex colors (#RRGGBB) that harmonize over dark or bright video footage.
8. Return strictly valid JSON conforming to the response schema.`;

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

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

  const motionPreset = {
    preferredOverlays,
    zoomPolicy: SAFE_ZOOM_POLICIES.includes(rawMotion.zoomPolicy) ? rawMotion.zoomPolicy : "rhythmic",
    showBrandCorner: Boolean(rawMotion.showBrandCorner || category === "brand"),
    cornerLabel: String(rawMotion.cornerLabel || src.name || "TAXTRON").slice(0, 26),
    defaultOverlayTitle: String(rawMotion.defaultOverlayTitle || src.name || "KEY HIGHLIGHT").slice(0, 42),
    defaultOverlaySubtitle: String(rawMotion.defaultOverlaySubtitle || "Taxtron AI Studio").slice(0, 56),
    allowFullscreen: false
  };

  const rawPacing = src.pacingRule && typeof src.pacingRule === "object" ? src.pacingRule : {};
  const pacingRule = {
    avgCutSec: Math.round(clamp(Number(rawPacing.avgCutSec) || 3.0, 1.2, 8.0) * 10) / 10,
    cutStyle: String(rawPacing.cutStyle || "Speech-Synced Rhythmic Cuts").slice(0, 64),
    introHookSec: Math.round(clamp(Number(rawPacing.introHookSec) || 2.4, 1.0, 4.5) * 10) / 10
  };

  const rawMusic = src.musicMood && typeof src.musicMood === "object" ? src.musicMood : {};
  const bpmMin = Math.round(clamp(Number(rawMusic.bpmMin) || 95, 55, 170));
  const bpmMax = Math.round(clamp(Number(rawMusic.bpmMax) || Math.max(bpmMin + 20, 125), bpmMin, 190));
  const energy = ["low", "medium", "high"].includes(String(rawMusic.energy || "").toLowerCase())
    ? String(rawMusic.energy).toLowerCase()
    : "medium";
  const musicMood = {
    mood: String(rawMusic.mood || "modern-clean").slice(0, 40),
    bpmMin,
    bpmMax,
    energy
  };

  const tags = Array.isArray(src.tags)
    ? [...new Set(src.tags.map((t) => String(t || "").toLowerCase().trim().slice(0, 28)).filter(Boolean))].slice(0, 10)
    : [];

  return {
    id: slugifyId(src.id || src.name),
    name: String(src.name || "Custom Studio Template").trim().slice(0, 60),
    category,
    description: String(src.description || "Custom transparent template for Taxtron AI Video Studio.").slice(0, 180),
    tags,
    palette,
    captionStyle,
    motionPreset,
    pacingRule,
    musicMood,
    prompt: String(
      src.prompt ||
        `Apply the ${String(src.name || "custom")} template with tight cuts, synced captions across 100% of the timeline, and transparent 2D/3D overlays keeping video clearly visible.`
    ).slice(0, 700),
    source: sourceLabel || "admin-bhilai",
    status: "active"
  };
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

export default async function handler(req, res) {
  setCors(res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY is missing in Vercel environment settings." });
    }

    const {
      topic = "",
      categoryHint = "",
      modelTier = "gemini-3.8-flash",
      styleNotes = "",
      adminUid = ""
    } = req.body || {};

    // Admin UID gate matching /bhilai
    if (String(adminUid || "").trim() !== ADMIN_UID) {
      return res.status(403).json({ error: "Forbidden: Admin UID required." });
    }

    const cleanTopic = String(topic || "").trim();
    if (!cleanTopic || cleanTopic.length < 3) {
      return res.status(400).json({ error: "Please enter a topic or niche (at least 3 characters)." });
    }

    const chosenTier = MODEL_FALLBACKS[modelTier] ? modelTier : "gemini-3.8-flash";
    const candidates = MODEL_FALLBACKS[chosenTier];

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

    const genAI = new GoogleGenerativeAI(apiKey);
    let lastErr = null;

    for (const modelName of candidates) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction: SYSTEM_INSTRUCTION,
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: TEMPLATE_SCHEMA,
            temperature: 0.45,
            maxOutputTokens: 2048
          }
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
    return res.status(err.status || 500).json({
      error: "[Template Generator Error]: " + (err.message || "Unexpected server error")
    });
  }
}
