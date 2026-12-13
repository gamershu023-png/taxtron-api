import crypto from "node:crypto";
import { SchemaType } from "@google/generative-ai";
import { sanitizeTemplateSpec } from "./generate-template.js";
import { setCors } from "./_lib/cors.js";
import { getAdminDb, resolveVerifiedUid } from "./_lib/firebase-admin.js";
import { enforceRateLimit } from "./_lib/security.js";
import { guardAnonymousSpend } from "./_lib/abuse.js";
import {
  reserveCredits,
  settleOrRefundRun,
  getStyleProfile,
  updateStyleProfile,
  normalizeWalletTier
} from "./_lib/wallet.js";
import {
  runRoutedAgentJson,
  callGeminiJson,
  extractCreatorDnaFromEdl
} from "./_lib/ai-router.js";
import { TIER1_MODELS } from "../lib/gemini-models.js";
import { getPassStatus } from "./_lib/byok-pass.js";
import { holdAiCost, settleAiCost, releaseAiHold } from "./_lib/ai-balance.js";
import { meterCost } from "./_lib/ai-billing.js";
import { AUTO_CUT_CAP_INR } from "../edit/ai-prices.js";
import {
  createJobCostLedger,
  estimateTokensFromParts,
  persistJobAgentTelemetryAdmin
} from "./_lib/cost-controller.js";

const EDL_CACHE = globalThis.__TAXTRON_EDL_CACHE__ || new Map();
globalThis.__TAXTRON_EDL_CACHE__ = EDL_CACHE;
const EDL_CACHE_TTL_MS = 30 * 60 * 1000;

const SAFE_OVERLAY_ENUM = [
  "number_counter",
  "headline_wall",
  "glass_card",
  "brand_pr_badge",
  "callout_2d",
  "card_3d",
  "plate_3d"
];

const SAFE_TRANSITIONS = ["cut", "whip_pan", "zoom_in", "glitch", "dissolve", "shake"];
const SAFE_COLOR_GRADES = ["none", "cinema_teal", "warm_vlog", "punchy_brand", "noir_contrast", "clean_studio", "film_grain"];

const EDL_RESPONSE_SCHEMA = {
  type: SchemaType.OBJECT,
  properties: {
    projectTitle: {
      type: SchemaType.STRING,
      description: "Punchy short title for this Reel/Short edit project"
    },
    stylePreset: {
      type: SchemaType.STRING,
      description: "Active editing style preset name"
    },
    colorGrade: {
      type: SchemaType.STRING,
      format: "enum",
      enum: SAFE_COLOR_GRADES,
      description: "Optional cinematic LUT color grade preset matching the clip mood"
    },
    beatSync: {
      type: SchemaType.BOOLEAN,
      description: "True when cuts and emphasis pulses should snap to background music beats"
    },
    musicDuckingDb: {
      type: SchemaType.NUMBER,
      description: "Background music attenuation during speech in dB (typically -14 to -10)"
    },
    matchedTemplateId: {
      type: SchemaType.STRING,
      description: "ID of the best matching template from availableTemplates, or empty string if synthesizing a new template"
    },
    matchedMusicId: {
      type: SchemaType.STRING,
      description: "ID of the best matching background music track from availableMusic, or empty string if none matches"
    },
    synthesizedTemplate: {
      type: SchemaType.OBJECT,
      nullable: true,
      description: "Populate ONLY when no existing template in availableTemplates fits the clip topic/request well. Produces a reusable, transparent, schema-validated template.",
      properties: {
        id: { type: SchemaType.STRING, description: "URL-safe lowercase kebab-case slug" },
        name: { type: SchemaType.STRING, description: "Clean 2-5 word template name" },
        category: {
          type: SchemaType.STRING,
          format: "enum",
          enum: ["brand", "vlog", "2d", "3d_captions", "3d_graphics"]
        },
        description: { type: SchemaType.STRING },
        tags: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
        palette: {
          type: SchemaType.OBJECT,
          properties: {
            primary: { type: SchemaType.STRING },
            secondary: { type: SchemaType.STRING },
            surface: { type: SchemaType.STRING },
            text: { type: SchemaType.STRING }
          },
          required: ["primary", "secondary", "surface", "text"]
        },
        captionStyle: {
          type: SchemaType.OBJECT,
          properties: {
            theme: {
              type: SchemaType.STRING,
              format: "enum",
              enum: ["kinetic_pop", "depth_3d", "brand_clean", "vlog_natural", "claude_clean", "gold_bold"]
            },
            yPct: { type: SchemaType.NUMBER },
            scale: { type: SchemaType.NUMBER },
            depth3d: { type: SchemaType.BOOLEAN },
            uppercase: { type: SchemaType.BOOLEAN }
          },
          required: ["theme", "yPct", "scale", "depth3d", "uppercase"]
        },
        motionPreset: {
          type: SchemaType.OBJECT,
          properties: {
            preferredOverlays: {
              type: SchemaType.ARRAY,
              items: { type: SchemaType.STRING, format: "enum", enum: SAFE_OVERLAY_ENUM }
            },
            zoomPolicy: {
              type: SchemaType.STRING,
              format: "enum",
              enum: ["hook_and_climax", "conversational", "rhythmic", "emphasis", "showcase"]
            },
            showBrandCorner: { type: SchemaType.BOOLEAN },
            cornerLabel: { type: SchemaType.STRING },
            defaultOverlayTitle: { type: SchemaType.STRING },
            defaultOverlaySubtitle: { type: SchemaType.STRING }
          },
          required: ["preferredOverlays", "zoomPolicy", "showBrandCorner", "defaultOverlayTitle", "defaultOverlaySubtitle"]
        },
        pacingRule: {
          type: SchemaType.OBJECT,
          properties: {
            avgCutSec: { type: SchemaType.NUMBER },
            cutStyle: { type: SchemaType.STRING },
            introHookSec: { type: SchemaType.NUMBER }
          },
          required: ["avgCutSec", "cutStyle", "introHookSec"]
        },
        musicMood: {
          type: SchemaType.OBJECT,
          properties: {
            mood: { type: SchemaType.STRING },
            bpmMin: { type: SchemaType.NUMBER },
            bpmMax: { type: SchemaType.NUMBER },
            energy: { type: SchemaType.STRING }
          },
          required: ["mood", "bpmMin", "bpmMax", "energy"]
        },
        prompt: { type: SchemaType.STRING }
      },
      required: ["id", "name", "category", "tags", "palette", "captionStyle", "motionPreset", "pacingRule", "musicMood", "prompt"]
    },
    cuts: {
      type: SchemaType.ARRAY,
      description: "Ordered list of video clip segments to stitch sequentially into the edited timeline",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          clipId: { type: SchemaType.STRING, description: "Exact clipId from clipsManifest" },
          startSec: { type: SchemaType.NUMBER, description: "Start time inside source clip in seconds (>= 0)" },
          endSec: { type: SchemaType.NUMBER, description: "End time inside source clip in seconds (<= clip.durationSec)" },
          zoomPunch: { type: SchemaType.BOOLEAN, description: "True to apply viral 1.0x -> 1.18x smooth zoom punch on hook/emphasis beats" },
          speed: { type: SchemaType.NUMBER, description: "Playback speed multiplier (0.75 to 1.5; default 1.0)" },
          transition: {
            type: SchemaType.STRING,
            format: "enum",
            enum: SAFE_TRANSITIONS,
            description: "Transition entering this cut"
          },
          userLocked: {
            type: SchemaType.BOOLEAN,
            description: "True if this cut was manually locked by the user and must be preserved unchanged"
          }
        },
        required: ["clipId", "startSec", "endSec", "zoomPunch"]
      }
    },
    captions: {
      type: SchemaType.ARRAY,
      description: "Kinetic caption phrases of 2-4 words synced to the EDITED timeline timestamps",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          startSec: { type: SchemaType.NUMBER, description: "Phrase start time on the edited timeline in seconds" },
          endSec: { type: SchemaType.NUMBER, description: "Phrase end time on the edited timeline in seconds" },
          userLocked: {
            type: SchemaType.BOOLEAN,
            description: "True if this caption phrase was manually locked by the user and must be preserved unchanged"
          },
          words: {
            type: SchemaType.ARRAY,
            items: {
              type: SchemaType.OBJECT,
              properties: {
                text: { type: SchemaType.STRING, description: "Single word (UPPERCASE for punchy kinetic style)" },
                startSec: { type: SchemaType.NUMBER, description: "Word start time on edited timeline in seconds" },
                endSec: { type: SchemaType.NUMBER, description: "Word end time on edited timeline in seconds" },
                highlight: { type: SchemaType.BOOLEAN, description: "True for key power words, numbers, or hook words" }
              },
              required: ["text", "startSec", "endSec", "highlight"]
            }
          }
        },
        required: ["startSec", "endSec", "words"]
      }
    },
    overlays: {
      type: SchemaType.ARRAY,
      description: "Motion graphic overlays synced to key moments on the edited timeline",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          type: {
            type: SchemaType.STRING,
            format: "enum",
            enum: SAFE_OVERLAY_ENUM,
            description: "Safe transparent 2D/3D motion graphic overlay type"
          },
          startSec: { type: SchemaType.NUMBER, description: "Overlay start time on edited timeline in seconds" },
          endSec: { type: SchemaType.NUMBER, description: "Overlay end time on edited timeline in seconds" },
          title: { type: SchemaType.STRING, description: "Headline or badge title" },
          subtitle: { type: SchemaType.STRING, description: "Supporting subtitle text" },
          bullets: {
            type: SchemaType.ARRAY,
            items: { type: SchemaType.STRING },
            description: "Up to 3 concise bullet points (used for glass_card)"
          },
          fromValue: { type: SchemaType.NUMBER, description: "Counter starting value (used for number_counter or card_3d)" },
          toValue: { type: SchemaType.NUMBER, description: "Counter target value (used for number_counter or card_3d)" },
          prefix: { type: SchemaType.STRING, description: "Numeric prefix such as ₹, $, +" },
          suffix: { type: SchemaType.STRING, description: "Numeric suffix such as %, +, K, L" },
          accentColor: { type: SchemaType.STRING, description: "Hex color e.g. #38d6c4 or #f5a524" },
          userLocked: {
            type: SchemaType.BOOLEAN,
            description: "True if this overlay was manually locked by the user and must be preserved unchanged"
          }
        },
        required: ["type", "startSec", "endSec", "title", "accentColor"]
      }
    },
    brollSuggestions: {
      type: SchemaType.ARRAY,
      description: "Optional 1-3 suggested AI B-roll visual insertion cues with Ken Burns motion",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          startSec: { type: SchemaType.NUMBER },
          endSec: { type: SchemaType.NUMBER },
          prompt: { type: SchemaType.STRING },
          kenBurns: { type: SchemaType.STRING }
        },
        required: ["startSec", "endSec", "prompt"]
      }
    },
    directorNotes: {
      type: SchemaType.STRING,
      description: "Concise 2-3 sentence explanation of pacing, cuts, captions, template choice, transitions, and motion graphics"
    }
  },
  required: ["projectTitle", "stylePreset", "cuts", "captions", "overlays", "directorNotes"]
};

const MAX_STATIC_SHOT_SEC = 4.5;
const SAFE_CAPTION_Y_MIN = 20;
const SAFE_CAPTION_Y_MAX = 88;
const REELS_SAFE_CAPTION_Y_MAX = 84;
const MAX_QA_SURGICAL_RETRIES = 1;
const REVIEWER_MODELS = [
  TIER1_MODELS.FLASH,
  TIER1_MODELS.FLASH_LITE,
  TIER1_MODELS.FLASH_LITE_FALLBACK
];
const MID_LOWER_OVERLAY_TYPES = new Set(["number_counter", "card_3d", "glass_card"]);
const TOP_OVERLAY_TYPES = new Set(["brand_pr_badge", "callout_2d", "headline_wall", "plate_3d"]);

export const REVIEWER_RESPONSE_SCHEMA = {
  type: SchemaType.OBJECT,
  properties: {
    approved: {
      type: SchemaType.BOOLEAN,
      description: "True ONLY if userLocked preservation, <= 4.5s pattern-interrupt pacing, safe-zone clearance, and entity-overlay alignment all pass cleanly."
    },
    qaScore: {
      type: SchemaType.NUMBER,
      description: "Overall retention & QA compliance score from 0 to 100."
    },
    userLockedPreserved: {
      type: SchemaType.BOOLEAN,
      description: "True if every userLocked cut, caption, and overlay from existingEdl is preserved verbatim."
    },
    pacingOk: {
      type: SchemaType.BOOLEAN,
      description: "True if no static shot exceeds 4.5 seconds without a cut, zoomPunch, overlay, or B-roll pattern interrupt."
    },
    safeZonesOk: {
      type: SchemaType.BOOLEAN,
      description: "True if overlays never overlap simultaneously, no unauthorized fullscreen boxes exist, and 9:16 caption/overlay safe zones have zero collisions."
    },
    entityAlignmentOk: {
      type: SchemaType.BOOLEAN,
      description: "True if spoken numeric/brand entity triggers have aligned overlays within +/-1.5s on the edited timeline."
    },
    defects: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          category: {
            type: SchemaType.STRING,
            format: "enum",
            enum: ["user_locked", "pacing_4_5s", "safe_zone", "entity_alignment", "coverage"]
          },
          severity: {
            type: SchemaType.STRING,
            format: "enum",
            enum: ["critical", "major", "minor"]
          },
          timeSec: { type: SchemaType.NUMBER },
          description: { type: SchemaType.STRING },
          surgicalFixInstruction: { type: SchemaType.STRING }
        },
        required: ["category", "severity", "description", "surgicalFixInstruction"]
      }
    },
    surgicalPatchPrompt: {
      type: SchemaType.STRING,
      description: "Single concise targeted instruction list for patching ONLY the flagged defects if approved is false."
    },
    reviewerSummary: {
      type: SchemaType.STRING,
      description: "Concise 1-sentence QA verdict."
    }
  },
  required: [
    "approved",
    "qaScore",
    "userLockedPreserved",
    "pacingOk",
    "safeZonesOk",
    "entityAlignmentOk",
    "defects",
    "surgicalPatchPrompt",
    "reviewerSummary"
  ]
};

const SYSTEM_INSTRUCTION = `You are Agent 4 (Taxtron Brutal AI Video Director) — an elite short-form Reels/Shorts retention editor specializing in high-velocity pacing and 2D/3D motion graphics edits.

STRICT RULES:
1. Only reference clipId values that exist verbatim in clipsManifest.
2. Every cut's startSec and endSec MUST lie strictly inside [0, clip.durationSec], with (endSec - startSec) >= 0.4 seconds.
3. DEAD-AIR JUMP CUTS & HOOK: Cut dead air, pauses, filler words ("um", "uh"), and slow intros. Start immediately with a high-energy 0-3s hook (set zoomPunch: true on the hook and emphasis cuts).
4. PATTERN-INTERRUPT PACING (<= 4.5s STATIC SHOT LIMIT — CRITICAL):
   - NEVER leave any shot static or uninterrupted for more than 4.5 seconds!
   - Keep individual cuts brisk (1.6s-4.0s) or break up longer spoken segments with jump cuts, non-"cut" transitions (whip_pan, zoom_in, dissolve, glitch), brollSuggestions cutaways, or compact Motion FX overlays every <= 4.5s.
5. ALL caption and overlay timestamps MUST be relative to the FINAL EDITED TIMELINE (starting at 0.0 and ending at the exact sum of all cut durations = totalEditedDuration).
6. FULL-TIMELINE COVERAGE (CRITICAL):
   - NEVER stop captions or Motion FX early. Transcribe and caption ALL spoken segments across EVERY cut (0.0s through totalEditedDuration, at least 90% coverage), using crisp 2-4 word kinetic phrases with word-level startSec/endSec and highlight: true on power words/numbers.
7. SAFE-ZONE & ENTITY-ALIGNED OVERLAYS:
   - Align overlays directly to spoken entity triggers (e.g. "number_counter" or "card_3d" with exact fromValue/toValue/prefix/suffix for ₹/$/%/stats; "brand_pr_badge" or "callout_2d" for brands/products/CTAs; "headline_wall" for hooks; "glass_card" for 2-3 bullet takeaways; "plate_3d" for depth callouts).
   - Overlays MUST stay transparent (never fullscreen/opaque) and NEVER overlap simultaneously in time or collide with 9:16 caption safe zones (yPct 20-84).
8. AUTONOMOUS TEMPLATE MATCHING & SYNTHESIS:
   - Review availableTemplates (loaded from Taxtron's Firestore template library).
   - If an existing template closely matches the clip topic & prompt, set matchedTemplateId to its exact id and leave synthesizedTemplate null.
   - If NO existing template fits well, synthesize a reusable transparent template in synthesizedTemplate (safe yPct 20-88, scale 0.75-1.35) and apply its palette & overlay style to this EDL.
   - If availableMusic is provided, set matchedMusicId to the best matching track id (or "" if none fits).
9. USER-LOCKED OVERRIDES (RQ-01): If existingEdl is provided, preserve everything the user didn't ask to change. Any cut, caption, or overlay in existingEdl with "userLocked": true is an explicit manual override — preserve its exact clipId, timing (startSec/endSec), speed, transition, zoomPunch, words/highlights, overlay fields, and "userLocked": true without altering or deleting it.
10. Return strictly valid JSON conforming to the response schema.`;

const REVIEWER_SYSTEM_INSTRUCTION = `You are Agent 6 (Taxtron Ruthless QA Reviewer) — a strict automated EDL auditor for short-form Reels/Shorts.
Inspect the Director's candidate EDL and deterministic pre-audit findings against FOUR mandatory gates:
1. userLocked Preservation (RQ-01): Every cut, caption, and overlay marked "userLocked": true in existingEdl MUST be preserved verbatim.
2. Pattern-Interrupt Pacing (<= 4.5s Static Shot Limit): No static visual span may exceed 4.5 seconds without a cut, zoomPunch/transition/B-roll cutaway, or Motion FX overlay interrupt.
3. Safe-Zone Collisions (9:16 & multi-aspect): No simultaneous overlapping overlays, no unauthorized fullscreen/opaque overlays, no caption phrases > 5 words overflowing margins, and no vertical collision between captions and lower/mid overlays.
4. Entity-Overlay Alignment: Spoken numeric, currency, percentage, brand, or CTA entity triggers in kept cuts should have an aligned Motion FX overlay within +/-1.5s on the edited timeline.

Be ruthless: set approved: false whenever any critical or major violation exists, and output exact surgicalFixInstruction entries + a concise surgicalPatchPrompt so a single Gemini 3.8 Flash surgical retry can fix ONLY those defects. Return strictly valid JSON.`;

const SURGICAL_PATCH_SYSTEM_INSTRUCTION = `You are executing a SINGLE surgical QA repair pass on an existing EDL JSON using Agent 6's audit findings.
STRICT SURGICAL RULES:
1. Fix ONLY the specific defects listed (<= 4.5s static shot breaks, safe-zone/overlay overlaps, entity-overlay alignment, or missing userLocked items).
2. Preserve all valid cuts, captions, directorNotes, projectTitle, stylePreset, and matchedTemplateId/matchedMusicId that were NOT flagged.
3. Every cut, caption, or overlay with "userLocked": true MUST remain 100% unchanged.
4. Keep all timestamps strictly inside [0, totalEditedDuration] and all cut bounds inside [0, clip.durationSec].
5. Return the complete repaired EDL JSON conforming strictly to the EDL response schema.`;

function sanitizeManifest(clipsManifest) {
  if (!Array.isArray(clipsManifest)) return [];
  return clipsManifest
    .filter((c) => c && typeof c.clipId === "string" && c.clipId.trim())
    .slice(0, 20)
    .map((c) => ({
      clipId: c.clipId.trim(),
      fileName: String(c.fileName || "clip.mp4").slice(0, 120),
      durationSec: Math.max(0.4, Math.min(300, Number(c.durationSec) || 5)),
      width: Math.max(1, Math.round(Number(c.width) || 1080)),
      height: Math.max(1, Math.round(Number(c.height) || 1920)),
      audioOffsetSec: Math.max(0, Number(c.audioOffsetSec) || 0),
      speechSegments: Array.isArray(c.speechSegments)
        ? c.speechSegments
            .filter((s) => s && Number.isFinite(Number(s.startSec)) && Number.isFinite(Number(s.endSec)))
            .slice(0, 60)
            .map((s) => ({
              startSec: Math.max(0, Number(s.startSec)),
              endSec: Math.max(0, Number(s.endSec))
            }))
        : []
    }));
}

function sanitizeAvailableTemplates(list, aspectRatio = "9:16") {
  if (!Array.isArray(list)) return [];
  const mapped = list
    .filter((t) => t && typeof t === "object" && t.id)
    .map((t) => {
      const exportsCount = Number(t.exportsCount || t.exportsCompleted || t.metrics?.exportsCompleted || 0);
      const keptWithoutEditRatio = Number(
        t.keptWithoutEditRatio ?? t.keepRate ?? t.metrics?.keepRate ?? 0.8
      );
      const userRating = Number(t.userRating ?? t.metrics?.userRating ?? 4.5);
      const tplAspect = String(t.aspectRatio || "");
      const aspectBonus = tplAspect && tplAspect === aspectRatio ? 1.2 : 1.0;
      const evolutionScore = Number(
        ((Math.log2(exportsCount + 2) * 0.45 + keptWithoutEditRatio * 3.0 + (userRating / 5.0) * 2.5) * aspectBonus).toFixed(2)
      );
      return {
        id: String(t.id).slice(0, 60),
        name: String(t.name || t.label || t.id).slice(0, 60),
        category: String(t.category || "2d").slice(0, 24),
        aspectRatio: tplAspect || aspectRatio,
        tags: Array.isArray(t.tags) ? t.tags.slice(0, 8).map((x) => String(x).slice(0, 24)) : [],
        captionTheme: t.captionStyle?.theme || t.captionOptions?.theme || "kinetic_pop",
        colorGrade: String(t.colorGrade || "none").slice(0, 24),
        exportsCount,
        keptWithoutEditRatio: Number(keptWithoutEditRatio.toFixed(2)),
        userRating: Number(userRating.toFixed(2)),
        evolutionScore,
        overlays: Array.isArray(t.motionPreset?.preferredOverlays)
          ? t.motionPreset.preferredOverlays.slice(0, 3)
          : Array.isArray(t.preferredOverlays)
          ? t.preferredOverlays.slice(0, 3)
          : []
      };
    });
  mapped.sort((a, b) => b.evolutionScore - a.evolutionScore);
  return mapped.slice(0, 20);
}

function sanitizeAvailableMusic(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((m) => m && typeof m === "object" && m.id)
    .slice(0, 20)
    .map((m) => ({
      id: String(m.id).slice(0, 60),
      title: String(m.title || "Track").slice(0, 64),
      mood: String(m.mood || "").slice(0, 32),
      bpm: Number(m.bpm) || 110,
      tags: Array.isArray(m.tags) ? m.tags.slice(0, 6).map((x) => String(x).slice(0, 24)) : []
    }));
}

export function preserveUserLockedItems(existingEdl, aiEdl) {
  if (!existingEdl || typeof existingEdl !== "object") return aiEdl;
  if (!aiEdl || typeof aiEdl !== "object") return aiEdl;

  const result = {
    ...aiEdl,
    cuts: Array.isArray(aiEdl.cuts) ? aiEdl.cuts.map((c) => ({ ...c })) : [],
    captions: Array.isArray(aiEdl.captions)
      ? aiEdl.captions.map((cap) => ({
          ...cap,
          words: Array.isArray(cap.words) ? cap.words.map((w) => ({ ...w })) : []
        }))
      : [],
    overlays: Array.isArray(aiEdl.overlays)
      ? aiEdl.overlays.map((ov) => ({
          ...ov,
          bullets: Array.isArray(ov.bullets) ? [...ov.bullets] : []
        }))
      : []
  };

  const overlapsWindow = (aStart, aEnd, bStart, bEnd, tol) =>
    Math.min(Number(aEnd) || 0, Number(bEnd) || 0) - Math.max(Number(aStart) || 0, Number(bStart) || 0) > tol;

  const prevCuts = Array.isArray(existingEdl.cuts) ? existingEdl.cuts : [];
  prevCuts.forEach((cut, idx) => {
    if (!cut || !cut.userLocked) return;
    const lockedCut = {
      clipId: cut.clipId,
      startSec: Number(cut.startSec) || 0,
      endSec: Number(cut.endSec) || 0,
      speed: Number(cut.speed) || 1.0,
      transition: SAFE_TRANSITIONS.includes(cut.transition) ? cut.transition : "cut",
      zoomPunch: Boolean(cut.zoomPunch),
      userLocked: true,
      ...(cut.audioOverlap ? { audioOverlap: cut.audioOverlap } : {})
    };
    if (idx < result.cuts.length) {
      result.cuts[idx] = lockedCut;
    } else {
      result.cuts.push(lockedCut);
    }
  });

  const prevCaptions = Array.isArray(existingEdl.captions) ? existingEdl.captions : [];
  const lockedCaptions = prevCaptions.filter((cap) => Boolean(cap && cap.userLocked));
  if (lockedCaptions.length > 0) {
    const unlockedAiCaptions = result.captions.filter(
      (cand) =>
        !lockedCaptions.some((locked) =>
          overlapsWindow(cand.startSec, cand.endSec, locked.startSec, locked.endSec, 0.08)
        )
    );
    const preservedCaptions = lockedCaptions.map((cap) => ({
      startSec: Number(cap.startSec) || 0,
      endSec: Number(cap.endSec) || 0,
      userLocked: true,
      words: Array.isArray(cap.words)
        ? cap.words.map((w) => ({
            text: String(w.text || ""),
            startSec: Number(w.startSec) || 0,
            endSec: Number(w.endSec) || 0,
            highlight: Boolean(w.highlight)
          }))
        : []
    }));
    result.captions = [...unlockedAiCaptions, ...preservedCaptions].sort(
      (a, b) => (Number(a.startSec) || 0) - (Number(b.startSec) || 0)
    );
  }

  const prevOverlays = Array.isArray(existingEdl.overlays) ? existingEdl.overlays : [];
  const lockedOverlays = prevOverlays.filter((ov) => Boolean(ov && ov.userLocked));
  if (lockedOverlays.length > 0) {
    const unlockedAiOverlays = result.overlays.filter(
      (cand) =>
        !lockedOverlays.some((locked) =>
          overlapsWindow(cand.startSec, cand.endSec, locked.startSec, locked.endSec, 0.08)
        )
    );
    const preservedOverlays = lockedOverlays.map((ov) => ({
      ...ov,
      bullets: Array.isArray(ov.bullets) ? [...ov.bullets] : [],
      fullscreen: Boolean(ov.fullscreen && (ov.type === "slate" || ov.type === "end_card")),
      userLocked: true
    }));
    result.overlays = [...unlockedAiOverlays, ...preservedOverlays].sort(
      (a, b) => (Number(a.startSec) || 0) - (Number(b.startSec) || 0)
    );
  }

  return result;
}

function round3(n) {
  return Math.round((Number(n) || 0) * 1000) / 1000;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Word-timed transcript sent by Belvoid Studio (`[{ clipId, words: [[text, startSec, endSec]] }]`,
 * source seconds per clip) as compact lines the director can cut on: "clipId 12.40-15.10: words…".
 */
export function formatTimedTranscript(raw, maxChars = 14000) {
  if (!Array.isArray(raw)) return "";
  const lines = [];
  let used = 0;
  for (const entry of raw.slice(0, 12)) {
    const clipId = String(entry?.clipId || "").replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 64);
    const words = Array.isArray(entry?.words) ? entry.words : [];
    if (!clipId || !words.length) continue;
    let cur = [];
    const flush = () => {
      if (!cur.length) return;
      const line = `${clipId} ${cur[0][1].toFixed(2)}-${cur[cur.length - 1][2].toFixed(2)}: ${cur.map((w) => w[0]).join(" ")}`;
      cur = [];
      if (used + line.length > maxChars) return;
      used += line.length + 1;
      lines.push(line);
    };
    for (const w of words.slice(0, 4000)) {
      if (!Array.isArray(w)) continue;
      const t = String(w[0] || "").slice(0, 40);
      const st = Number(w[1]);
      const en = Number(w[2]);
      if (!t || !Number.isFinite(st) || !Number.isFinite(en)) continue;
      const prev = cur[cur.length - 1];
      if (prev && (st - prev[2] > 0.6 || cur.length >= 14)) flush();
      cur.push([t, st, en]);
      if (/[.?!।]$/.test(t)) flush();
    }
    flush();
  }
  return lines.join("\n");
}

export function sanitizeListenAnalysisForDirector(listenAnalysis) {
  if (!listenAnalysis || typeof listenAnalysis !== "object") return null;
  const silenceGaps = Array.isArray(listenAnalysis.silenceGaps)
    ? listenAnalysis.silenceGaps
        .filter((g) => g && Number.isFinite(Number(g.startSec)) && Number.isFinite(Number(g.endSec)))
        .slice(0, 30)
        .map((g) => ({
          startSec: round3(Math.max(0, Number(g.startSec))),
          endSec: round3(Math.max(0, Number(g.endSec))),
          durationSec: round3(Math.max(0, Number(g.durationSec ?? g.endSec - g.startSec)))
        }))
    : [];
  const energySpikes = Array.isArray(listenAnalysis.energySpikes)
    ? listenAnalysis.energySpikes
        .filter((e) => e && Number.isFinite(Number(e.timeSec)))
        .slice(0, 20)
        .map((e) => ({
          timeSec: round3(Math.max(0, Number(e.timeSec))),
          intensity: round3(clamp(Number(e.intensity) || 0.7, 0.1, 1.0)),
          reason: String(e.reason || "").slice(0, 60)
        }))
    : [];
  const entityTriggers = Array.isArray(listenAnalysis.entityTriggers)
    ? listenAnalysis.entityTriggers
        .filter((t) => t && typeof t.text === "string" && t.text.trim())
        .slice(0, 12)
        .map((t) => ({
          text: t.text.trim().slice(0, 48),
          category: String(t.category || "statistic").slice(0, 24),
          startSec: round3(Math.max(0, Number(t.startSec) || 0)),
          endSec: round3(Math.max(Number(t.startSec) || 0, Number(t.endSec) || Number(t.startSec) || 0)),
          suggestedOverlay: SAFE_OVERLAY_ENUM.includes(t.suggestedOverlay) ? t.suggestedOverlay : "callout_2d",
          numericValue: Number.isFinite(Number(t.numericValue)) ? Number(t.numericValue) : null,
          prefix: String(t.prefix || "").slice(0, 8),
          suffix: String(t.suffix || "").slice(0, 8)
        }))
    : [];
  const brollHooks = Array.isArray(listenAnalysis.brollHooks)
    ? listenAnalysis.brollHooks
        .filter((b) => b && typeof b.keywordPrompt === "string" && b.keywordPrompt.trim())
        .slice(0, 6)
        .map((b) => ({
          startSec: round3(Math.max(0, Number(b.startSec) || 0)),
          endSec: round3(Math.max(Number(b.startSec) || 0, Number(b.endSec) || 0)),
          keywordPrompt: b.keywordPrompt.trim().slice(0, 100),
          reason: String(b.reason || "").slice(0, 80)
        }))
    : [];

  const timedTranscript = formatTimedTranscript(listenAnalysis.timedTranscript);

  return {
    ...(timedTranscript ? { timedTranscript } : {}),
    topic: String(listenAnalysis.topic || "general").slice(0, 40),
    tone: String(listenAnalysis.tone || "conversational").slice(0, 32),
    script: String(listenAnalysis.script || "latin").slice(0, 24),
    language: String(listenAnalysis.language || "en").slice(0, 24),
    wordsPerMinute: Math.max(0, Math.min(350, Number(listenAnalysis.wordsPerMinute) || 0)),
    summary: String(listenAnalysis.summary || "").slice(0, 220),
    silenceGaps,
    energySpikes,
    entityTriggers,
    brollHooks
  };
}

function computeEditedCutsTimeline(cuts, clipsManifest = []) {
  const offsetMap = new Map();
  let runningAudioOffset = 0;
  for (const clip of Array.isArray(clipsManifest) ? clipsManifest : []) {
    if (!clip || !clip.clipId) continue;
    const offset = Number.isFinite(Number(clip.audioOffsetSec)) ? Number(clip.audioOffsetSec) : runningAudioOffset;
    offsetMap.set(clip.clipId, Math.max(0, offset));
    runningAudioOffset = Math.max(runningAudioOffset + (Number(clip.durationSec) || 0), offset + (Number(clip.durationSec) || 0));
  }

  let cursor = 0;
  const editedCuts = [];
  for (let i = 0; i < (Array.isArray(cuts) ? cuts.length : 0); i++) {
    const cut = cuts[i];
    if (!cut || typeof cut !== "object") continue;
    const startSec = Math.max(0, Number(cut.startSec) || 0);
    const endSec = Math.max(startSec, Number(cut.endSec) || startSec);
    const speed = clamp(Number(cut.speed) || 1.0, 0.5, 2.0);
    const editedDuration = round3((endSec - startSec) / speed);
    const editedStart = round3(cursor);
    const editedEnd = round3(cursor + editedDuration);
    const clipOffset = offsetMap.get(cut.clipId) ?? 0;

    editedCuts.push({
      index: i,
      clipId: String(cut.clipId || ""),
      startSec: round3(startSec),
      endSec: round3(endSec),
      speed: round3(speed),
      editedStart,
      editedEnd,
      editedDuration,
      rawAudioStart: round3(clipOffset + startSec),
      rawAudioEnd: round3(clipOffset + endSec),
      zoomPunch: Boolean(cut.zoomPunch),
      transition: String(cut.transition || "cut"),
      userLocked: Boolean(cut.userLocked)
    });
    cursor = editedEnd;
  }

  return { editedCuts, totalEditedDuration: round3(cursor) };
}

function auditUserLockedPreservation(existingEdl, candidateEdl) {
  if (!existingEdl || typeof existingEdl !== "object") {
    return { ok: true, expectedLockedCount: 0, violations: [] };
  }
  const violations = [];
  let expectedLockedCount = 0;
  const candCuts = Array.isArray(candidateEdl?.cuts) ? candidateEdl.cuts : [];
  const candCaps = Array.isArray(candidateEdl?.captions) ? candidateEdl.captions : [];
  const candOverlays = Array.isArray(candidateEdl?.overlays) ? candidateEdl.overlays : [];

  const prevCuts = Array.isArray(existingEdl.cuts) ? existingEdl.cuts : [];
  prevCuts.forEach((cut, idx) => {
    if (!cut || !cut.userLocked) return;
    expectedLockedCount++;
    const cand = candCuts[idx];
    const matches =
      cand &&
      cand.userLocked === true &&
      String(cand.clipId || "") === String(cut.clipId || "") &&
      Math.abs((Number(cand.startSec) || 0) - (Number(cut.startSec) || 0)) <= 0.02 &&
      Math.abs((Number(cand.endSec) || 0) - (Number(cut.endSec) || 0)) <= 0.02 &&
      Math.abs((Number(cand.speed) || 1) - (Number(cut.speed) || 1)) <= 0.02 &&
      Boolean(cand.zoomPunch) === Boolean(cut.zoomPunch) &&
      String(cand.transition || "cut") === String(cut.transition || "cut");
    if (!matches) {
      violations.push({
        kind: "cut",
        index: idx,
        reason: `Locked cut #${idx + 1} (${cut.clipId} ${cut.startSec}-${cut.endSec}s) was altered or dropped`
      });
    }
  });

  const joinWords = (cap) =>
    (Array.isArray(cap?.words) ? cap.words : [])
      .map((w) => String(w?.text || "").trim())
      .join(" ")
      .trim()
      .toLowerCase();

  const prevCaps = Array.isArray(existingEdl.captions) ? existingEdl.captions : [];
  prevCaps.forEach((cap, idx) => {
    if (!cap || !cap.userLocked) return;
    expectedLockedCount++;
    const targetText = joinWords(cap);
    const matches = candCaps.some(
      (cand) =>
        cand &&
        cand.userLocked === true &&
        Math.abs((Number(cand.startSec) || 0) - (Number(cap.startSec) || 0)) <= 0.03 &&
        Math.abs((Number(cand.endSec) || 0) - (Number(cap.endSec) || 0)) <= 0.03 &&
        (!targetText || joinWords(cand) === targetText)
    );
    if (!matches) {
      violations.push({
        kind: "caption",
        index: idx,
        reason: `Locked caption at ${Number(cap.startSec || 0).toFixed(2)}s was altered or dropped`
      });
    }
  });

  const prevOverlays = Array.isArray(existingEdl.overlays) ? existingEdl.overlays : [];
  prevOverlays.forEach((ov, idx) => {
    if (!ov || !ov.userLocked) return;
    expectedLockedCount++;
    const matches = candOverlays.some(
      (cand) =>
        cand &&
        cand.userLocked === true &&
        Math.abs((Number(cand.startSec) || 0) - (Number(ov.startSec) || 0)) <= 0.03 &&
        Math.abs((Number(cand.endSec) || 0) - (Number(ov.endSec) || 0)) <= 0.03 &&
        String(cand.type || "") === String(ov.type || "") &&
        String(cand.title || "").trim() === String(ov.title || "").trim()
    );
    if (!matches) {
      violations.push({
        kind: "overlay",
        index: idx,
        reason: `Locked overlay "${ov.title || ov.type}" at ${Number(ov.startSec || 0).toFixed(2)}s was altered or dropped`
      });
    }
  });

  return {
    ok: violations.length === 0,
    expectedLockedCount,
    violations
  };
}

function auditPatternInterruptPacing(edl, clipsManifest = []) {
  const { editedCuts, totalEditedDuration } = computeEditedCutsTimeline(edl?.cuts, clipsManifest);
  if (editedCuts.length === 0 || totalEditedDuration <= 0.1) {
    return {
      ok: false,
      maxStaticShotLimitSec: MAX_STATIC_SHOT_SEC,
      longestStaticSpanSec: 0,
      violations: [{ cutIndex: 0, startSec: 0, endSec: 0, durationSec: 0, reason: "Timeline contains no valid cuts" }]
    };
  }

  const breakpoints = [0, totalEditedDuration];
  for (let i = 1; i < editedCuts.length; i++) {
    const prev = editedCuts[i - 1];
    const curr = editedCuts[i];
    const isVisualBreak =
      curr.clipId !== prev.clipId ||
      Math.abs(curr.startSec - prev.endSec) >= 0.08 ||
      (curr.transition && curr.transition !== "cut") ||
      curr.zoomPunch;
    if (isVisualBreak) {
      breakpoints.push(curr.editedStart);
    }
  }

  for (const ov of Array.isArray(edl?.overlays) ? edl.overlays : []) {
    if (!ov) continue;
    const s = clamp(Number(ov.startSec) || 0, 0, totalEditedDuration);
    const e = clamp(Number(ov.endSec) || 0, 0, totalEditedDuration);
    if (e - s >= 0.3) {
      breakpoints.push(s, e);
    }
  }

  for (const b of Array.isArray(edl?.brollSuggestions) ? edl.brollSuggestions : []) {
    if (!b) continue;
    const s = clamp(Number(b.startSec) || 0, 0, totalEditedDuration);
    const e = clamp(Number(b.endSec) || 0, 0, totalEditedDuration);
    if (e - s >= 0.3) {
      breakpoints.push(s, e);
    }
  }

  breakpoints.sort((a, b) => a - b);
  const deduped = [];
  for (const bp of breakpoints) {
    if (deduped.length === 0 || bp - deduped[deduped.length - 1] > 0.05) {
      deduped.push(round3(bp));
    }
  }

  const violations = [];
  let longestStaticSpanSec = 0;
  for (let k = 0; k < deduped.length - 1; k++) {
    const a = deduped[k];
    const b = deduped[k + 1];
    const span = round3(b - a);
    if (span > longestStaticSpanSec) longestStaticSpanSec = span;
    if (span > MAX_STATIC_SHOT_SEC + 0.05) {
      const mid = (a + b) / 2;
      const cutMatch = editedCuts.find((c) => mid >= c.editedStart && mid <= c.editedEnd) || editedCuts[0];
      violations.push({
        cutIndex: cutMatch ? cutMatch.index : 0,
        startSec: a,
        endSec: b,
        durationSec: span,
        reason: `Static visual span ${a.toFixed(2)}s-${b.toFixed(2)}s (${span.toFixed(2)}s) exceeds ${MAX_STATIC_SHOT_SEC}s pattern-interrupt limit`
      });
    }
  }

  return {
    ok: violations.length === 0,
    maxStaticShotLimitSec: MAX_STATIC_SHOT_SEC,
    longestStaticSpanSec,
    violations
  };
}

function auditSafeZones(edl, options = {}) {
  const aspectRatio = String(options.aspectRatio || "9:16");
  const isVertical = aspectRatio === "9:16";
  const rawYPct =
    options.captionOptions?.yPct ??
    options.synthesizedTemplate?.captionStyle?.yPct ??
    edl?.captionStyle?.yPct ??
    76;
  const captionYPct = Number.isFinite(Number(rawYPct)) ? Number(rawYPct) : 76;
  const violations = [];

  if (captionYPct < SAFE_CAPTION_Y_MIN || captionYPct > (isVertical ? REELS_SAFE_CAPTION_Y_MAX : SAFE_CAPTION_Y_MAX)) {
    violations.push({
      kind: "caption_safe_zone",
      startSec: 0,
      endSec: 0,
      detail: `Caption yPct (${captionYPct}%) leaves ${aspectRatio} safe zone (${SAFE_CAPTION_Y_MIN}-${isVertical ? REELS_SAFE_CAPTION_Y_MAX : SAFE_CAPTION_Y_MAX}%)`
    });
  }

  const sortedOverlays = [...(Array.isArray(edl?.overlays) ? edl.overlays : [])]
    .filter((o) => o && typeof o === "object")
    .sort((a, b) => (Number(a.startSec) || 0) - (Number(b.startSec) || 0));

  for (let i = 0; i < sortedOverlays.length; i++) {
    const ov = sortedOverlays[i];
    const s = Number(ov.startSec) || 0;
    const e = Number(ov.endSec) || 0;
    if (ov.fullscreen === true || ov.type === "slate" || ov.type === "end_card") {
      if (!(ov.userLocked && (ov.type === "slate" || ov.type === "end_card"))) {
        violations.push({
          kind: "fullscreen_obscure",
          startSec: round3(s),
          endSec: round3(e),
          detail: `Overlay "${ov.title || ov.type}" uses unauthorized fullscreen/opaque style`
        });
      }
    }
    if (i > 0) {
      const prev = sortedOverlays[i - 1];
      const prevEnd = Number(prev.endSec) || 0;
      if (s < prevEnd - 0.05) {
        violations.push({
          kind: "overlay_overlap",
          startSec: round3(s),
          endSec: round3(Math.min(e, prevEnd)),
          detail: `Overlays "${prev.title || prev.type}" and "${ov.title || ov.type}" overlap simultaneously (${s.toFixed(2)}s < ${prevEnd.toFixed(2)}s)`
        });
      }
    }
  }

  const sortedCaps = [...(Array.isArray(edl?.captions) ? edl.captions : [])]
    .filter((c) => c && typeof c === "object")
    .sort((a, b) => (Number(a.startSec) || 0) - (Number(b.startSec) || 0));

  for (let i = 0; i < sortedCaps.length; i++) {
    const cap = sortedCaps[i];
    const cs = Number(cap.startSec) || 0;
    const ce = Number(cap.endSec) || 0;
    const words = Array.isArray(cap.words) ? cap.words : [];
    if (words.length > 6) {
      violations.push({
        kind: "caption_overflow",
        startSec: round3(cs),
        endSec: round3(ce),
        detail: `Caption phrase at ${cs.toFixed(2)}s has ${words.length} words (> 6 max for safe margins)`
      });
    }
    if (i > 0) {
      const prevCap = sortedCaps[i - 1];
      const prevEnd = Number(prevCap.endSec) || 0;
      if (cs < prevEnd - 0.05) {
        violations.push({
          kind: "caption_overlap",
          startSec: round3(cs),
          endSec: round3(Math.min(ce, prevEnd)),
          detail: `Captions overlap at ${cs.toFixed(2)}s-${prevEnd.toFixed(2)}s`
        });
      }
    }
    // Check vertical safe-zone collision between caption band and simultaneous overlay band
    for (const ov of sortedOverlays) {
      const os = Number(ov.startSec) || 0;
      const oe = Number(ov.endSec) || 0;
      if (Math.min(ce, oe) - Math.max(cs, os) <= 0.05) continue;
      if (MID_LOWER_OVERLAY_TYPES.has(ov.type) && captionYPct >= 42 && captionYPct <= 72) {
        violations.push({
          kind: "caption_overlay_collision",
          startSec: round3(Math.max(cs, os)),
          endSec: round3(Math.min(ce, oe)),
          detail: `Caption yPct (${captionYPct}%) collides with ${ov.type} lower-third zone (42-72%)`
        });
      } else if (TOP_OVERLAY_TYPES.has(ov.type) && captionYPct <= 30) {
        violations.push({
          kind: "caption_overlay_collision",
          startSec: round3(Math.max(cs, os)),
          endSec: round3(Math.min(ce, oe)),
          detail: `Caption yPct (${captionYPct}%) collides with ${ov.type} top zone (<= 30%)`
        });
      }
    }
  }

  for (const b of Array.isArray(edl?.brollAssets) ? edl.brollAssets : []) {
    const isOverlayAsset = b && (b.layerMode === "overlay" || b.mode === "overlay");
    if (!isOverlayAsset) continue;
    const xPct = Number(b.xPct) || 50;
    const yPct = Number(b.yPct) || 50;
    if (isVertical && (xPct > 84 || yPct < 13 || yPct > 82)) {
      violations.push({
        kind: "broll_safe_zone",
        startSec: round3(Number(b.startSec) || 0),
        endSec: round3(Number(b.endSec) || 0),
        detail: `Overlay asset (${xPct}%, ${yPct}%) enters 9:16 Reels HUD danger zone`
      });
    }
  }

  return {
    ok: violations.length === 0,
    aspectRatio,
    captionYPct,
    violations
  };
}

function resolveEntityWindowsOnEditedTimeline(edl, clipsManifest = [], listenAnalysis = null) {
  const { editedCuts, totalEditedDuration } = computeEditedCutsTimeline(edl?.cuts, clipsManifest);
  const captions = Array.isArray(edl?.captions) ? edl.captions : [];
  const normalizeTxt = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9\u0900-\u097F₹$%]+/g, " ").trim();
  const candidates = [];

  const triggers = Array.isArray(listenAnalysis?.entityTriggers) ? listenAnalysis.entityTriggers : [];
  for (const trig of triggers) {
    if (!trig || !trig.text) continue;
    const rawT = Number(trig.startSec) || 0;
    let editedTimeSec = null;

    const matchingCut = editedCuts.find((c) => rawT >= c.rawAudioStart - 0.15 && rawT <= c.rawAudioEnd + 0.15);
    if (matchingCut) {
      const clampedRaw = clamp(rawT, matchingCut.rawAudioStart, matchingCut.rawAudioEnd);
      editedTimeSec = round3(matchingCut.editedStart + (clampedRaw - matchingCut.rawAudioStart) / matchingCut.speed);
    } else {
      const normTrig = normalizeTxt(trig.text);
      if (normTrig) {
        const capMatch = captions.find((cap) => {
          const joined = normalizeTxt((cap.words || []).map((w) => w?.text || "").join(" "));
          return joined.includes(normTrig);
        });
        if (capMatch) {
          editedTimeSec = round3(Number(capMatch.startSec) || 0);
        }
      }
    }

    if (editedTimeSec !== null && editedTimeSec >= 0 && editedTimeSec <= totalEditedDuration + 0.1) {
      candidates.push({
        text: trig.text,
        category: trig.category || "statistic",
        editedTimeSec: clamp(editedTimeSec, 0, totalEditedDuration),
        suggestedOverlay: trig.suggestedOverlay || "callout_2d",
        numericValue: Number.isFinite(Number(trig.numericValue)) ? Number(trig.numericValue) : null,
        prefix: trig.prefix || "",
        suffix: trig.suffix || ""
      });
    }
  }

  // Fallback: detect strong numeric/currency/percentage tokens in captions if no explicit listenAnalysis triggers matched
  if (candidates.length === 0 && captions.length > 0) {
    for (const cap of captions) {
      for (const w of Array.isArray(cap.words) ? cap.words : []) {
        const rawText = String(w?.text || "").trim();
        const m = rawText.match(/^([₹$+]?)(\d[\d,.]*)([%KkLlMmBb+xX]?)$/);
        if (m && (m[1] || m[3] || Number(m[2].replace(/,/g, "")) >= 10)) {
          const val = Number(m[2].replace(/,/g, ""));
          candidates.push({
            text: rawText,
            category: m[1] === "₹" || m[1] === "$" ? "currency" : m[3] === "%" ? "percentage" : "statistic",
            editedTimeSec: round3(clamp(Number(w.startSec ?? cap.startSec) || 0, 0, totalEditedDuration)),
            suggestedOverlay: "number_counter",
            numericValue: Number.isFinite(val) ? val : null,
            prefix: m[1] || "",
            suffix: m[3] || ""
          });
          break;
        }
      }
      if (candidates.length >= 4) break;
    }
  }

  // Deduplicate entities spaced < 1.2s apart
  candidates.sort((a, b) => a.editedTimeSec - b.editedTimeSec);
  const deduped = [];
  for (const item of candidates) {
    if (deduped.length === 0 || item.editedTimeSec - deduped[deduped.length - 1].editedTimeSec >= 1.2) {
      deduped.push(item);
    }
  }
  return deduped.slice(0, 6);
}

function auditEntityOverlayAlignment(edl, clipsManifest = [], listenAnalysis = null) {
  const entities = resolveEntityWindowsOnEditedTimeline(edl, clipsManifest, listenAnalysis);
  const overlays = Array.isArray(edl?.overlays) ? edl.overlays : [];
  if (entities.length === 0) {
    return { ok: true, totalEntitiesInEdit: 0, alignedCount: 0, misaligned: [] };
  }

  const misaligned = [];
  let alignedCount = 0;
  for (const ent of entities) {
    const match = overlays.find((ov) => {
      if (!ov) return false;
      const os = Number(ov.startSec) || 0;
      const oe = Number(ov.endSec) || 0;
      return ent.editedTimeSec >= os - 1.5 && ent.editedTimeSec <= oe + 1.5;
    });
    if (!match) {
      misaligned.push({
        text: ent.text,
        category: ent.category,
        editedTimeSec: ent.editedTimeSec,
        suggestedOverlay: ent.suggestedOverlay,
        reason: `Entity "${ent.text}" at ${ent.editedTimeSec.toFixed(2)}s has no aligned overlay within +/-1.5s`
      });
    } else {
      alignedCount++;
    }
  }

  return {
    ok: misaligned.length === 0,
    totalEntitiesInEdit: entities.length,
    alignedCount,
    misaligned
  };
}

export function auditEdlDeterministically({
  edl,
  existingEdl = null,
  clipsManifest = [],
  listenAnalysis = null,
  aspectRatio = "9:16",
  synthesizedTemplate = null,
  captionOptions = null
}) {
  const { totalEditedDuration } = computeEditedCutsTimeline(edl?.cuts, clipsManifest);
  const userLockedAudit = auditUserLockedPreservation(existingEdl, edl);
  const pacingAudit = auditPatternInterruptPacing(edl, clipsManifest);
  const safeZoneAudit = auditSafeZones(edl, { aspectRatio, synthesizedTemplate, captionOptions });
  const entityAlignmentAudit = auditEntityOverlayAlignment(edl, clipsManifest, listenAnalysis);

  const issues = [];
  for (const v of userLockedAudit.violations) {
    issues.push({ code: "user_locked", severity: "critical", message: v.reason });
  }
  for (const v of pacingAudit.violations) {
    issues.push({ code: "pacing_4_5s", severity: "major", message: v.reason });
  }
  for (const v of safeZoneAudit.violations) {
    issues.push({ code: "safe_zone", severity: v.kind === "fullscreen_obscure" ? "critical" : "major", message: v.detail });
  }
  for (const v of entityAlignmentAudit.misaligned) {
    issues.push({ code: "entity_alignment", severity: "major", message: v.reason });
  }

  const penalty =
    userLockedAudit.violations.length * 30 +
    pacingAudit.violations.length * 18 +
    safeZoneAudit.violations.length * 16 +
    entityAlignmentAudit.misaligned.length * 10;
  const score = Math.max(0, Math.min(100, Math.round(100 - penalty)));
  const passed = issues.length === 0;

  return {
    passed,
    score,
    totalEditedDuration,
    checks: {
      userLockedPreserved: userLockedAudit.ok,
      pacingCompliant: pacingAudit.ok,
      safeZoneCompliant: safeZoneAudit.ok,
      entityOverlayAligned: entityAlignmentAudit.ok
    },
    userLockedAudit,
    pacingAudit,
    safeZoneAudit,
    entityAlignmentAudit,
    issues
  };
}

export function enforceDeterministicSafetyCleanup(
  edl,
  {
    existingEdl = null,
    clipsManifest = [],
    listenAnalysis = null,
    aspectRatio = "9:16",
    synthesizedTemplate = null,
    captionOptions = null
  } = {}
) {
  let working = existingEdl ? preserveUserLockedItems(existingEdl, edl) : {
    ...edl,
    cuts: Array.isArray(edl?.cuts) ? edl.cuts.map((c) => ({ ...c })) : [],
    captions: Array.isArray(edl?.captions) ? edl.captions.map((c) => ({ ...c, words: Array.isArray(c.words) ? c.words.map((w) => ({ ...w })) : [] })) : [],
    overlays: Array.isArray(edl?.overlays) ? edl.overlays.map((o) => ({ ...o, bullets: Array.isArray(o.bullets) ? [...o.bullets] : [] })) : []
  };

  // 1. Force safe overlay types & zero unauthorized fullscreen boxes
  working.overlays = (Array.isArray(working.overlays) ? working.overlays : []).map((ov) => ({
    ...ov,
    type: ov?.userLocked && ov?.type ? ov.type : SAFE_OVERLAY_ENUM.includes(ov?.type) ? ov.type : "headline_wall",
    fullscreen: Boolean(ov?.userLocked && ov?.fullscreen && (ov.type === "slate" || ov.type === "end_card"))
  }));

  // 2. Resolve simultaneous overlay overlaps (respecting userLocked overlays)
  const lockedOverlays = working.overlays.filter((o) => Boolean(o && o.userLocked));
  const unlockedOverlays = working.overlays
    .filter((o) => o && !o.userLocked)
    .sort((a, b) => (Number(a.startSec) || 0) - (Number(b.startSec) || 0));

  const cleanedUnlocked = [];
  for (const ov of unlockedOverlays) {
    let s = Math.max(0, Number(ov.startSec) || 0);
    let e = Math.max(s, Number(ov.endSec) || s);
    // Avoid overlapping locked overlays
    for (const locked of lockedOverlays) {
      const ls = Number(locked.startSec) || 0;
      const le = Number(locked.endSec) || 0;
      if (s < le + 0.05 && e > ls - 0.05) {
        if (s < ls) e = Math.min(e, ls - 0.06);
        else s = Math.max(s, le + 0.06);
      }
    }
    // Avoid overlapping prior unlocked overlays
    if (cleanedUnlocked.length > 0) {
      const prev = cleanedUnlocked[cleanedUnlocked.length - 1];
      if (s < prev.endSec + 0.05) {
        s = round3(prev.endSec + 0.06);
      }
    }
    if (e - s >= 0.7) {
      cleanedUnlocked.push({ ...ov, startSec: round3(s), endSec: round3(e) });
    }
  }
  working.overlays = [...lockedOverlays, ...cleanedUnlocked].sort(
    (a, b) => (Number(a.startSec) || 0) - (Number(b.startSec) || 0)
  );

  // 3. Break up any remaining > 4.5s static shot spans cleanly
  let pacing = auditPatternInterruptPacing(working, clipsManifest);
  if (!pacing.ok) {
    const { totalEditedDuration } = computeEditedCutsTimeline(working.cuts, clipsManifest);
    const orderedViolations = [...pacing.violations].sort((a, b) => (b.cutIndex || 0) - (a.cutIndex || 0));
    const splitCutIndices = new Set();
    for (const v of orderedViolations) {
      const cut = working.cuts[v.cutIndex];
      const hasLockedCutAtOrAfter = (existingEdl?.cuts || []).some((c, idx) => c && c.userLocked && idx >= v.cutIndex);
      if (cut && !cut.userLocked && !splitCutIndices.has(v.cutIndex) && v.durationSec > MAX_STATIC_SHOT_SEC + 0.05) {
        const speed = clamp(Number(cut.speed) || 1.0, 0.5, 2.0);
        const cutEditedDur = (Number(cut.endSec) - Number(cut.startSec)) / speed;
        if (cutEditedDur > MAX_STATIC_SHOT_SEC + 0.05 && !hasLockedCutAtOrAfter) {
          // Split unlocked long cut into <= 4.0s sub-cuts with a zoom punch
          const segments = Math.ceil(cutEditedDur / 3.8);
          const rawSpan = Number(cut.endSec) - Number(cut.startSec);
          const step = rawSpan / segments;
          const replacements = [];
          for (let segIdx = 0; segIdx < segments; segIdx++) {
            const s = round3(Number(cut.startSec) + segIdx * step);
            const e = segIdx === segments - 1 ? round3(Number(cut.endSec)) : round3(Number(cut.startSec) + (segIdx + 1) * step);
            replacements.push({
              clipId: cut.clipId,
              startSec: s,
              endSec: e,
              speed,
              zoomPunch: segIdx % 2 === 0 ? true : Boolean(cut.zoomPunch),
              transition: segIdx === 0 ? cut.transition || "cut" : "zoom_in"
            });
          }
          working.cuts.splice(v.cutIndex, 1, ...replacements);
          splitCutIndices.add(v.cutIndex);
          continue;
        }
      }
      // Fallback if cut is locked or spans contiguous locked cuts: insert non-overlapping pattern-interrupt overlay
      const mid = round3(clamp((v.startSec + v.endSec) / 2, 0.2, Math.max(0.4, totalEditedDuration - 0.2)));
      const ovStart = round3(Math.max(0, mid - 1.1));
      const ovEnd = round3(Math.min(totalEditedDuration, ovStart + 2.2));
      const collides = working.overlays.some((o) => ovStart < Number(o.endSec) + 0.06 && ovEnd > Number(o.startSec) - 0.06);
      if (!collides && ovEnd - ovStart >= 0.8) {
        working.overlays.push({
          type: "callout_2d",
          startSec: ovStart,
          endSec: ovEnd,
          title: working.projectTitle ? String(working.projectTitle).slice(0, 26) : "KEY POINT",
          subtitle: "PATTERN INTERRUPT",
          accentColor: "#38d6c4",
          fullscreen: false
        });
      }
    }
    working.overlays.sort((a, b) => (Number(a.startSec) || 0) - (Number(b.startSec) || 0));
  }

  // 3b. Clamp 9:16 brollAssets overlay coordinates out of Reels HUD danger zones
  if (aspectRatio === "9:16" && Array.isArray(working.brollAssets)) {
    working.brollAssets = working.brollAssets.map((b) => {
      if (!b || (b.layerMode !== "overlay" && b.mode !== "overlay")) return b;
      return {
        ...b,
        xPct: clamp(Number(b.xPct) || 50, 10, 84),
        yPct: clamp(Number(b.yPct) || 50, 14, 82)
      };
    });
  }

  // 4. Align up to 2 unaligned entity triggers if free overlay slots exist
  const entityAudit = auditEntityOverlayAlignment(working, clipsManifest, listenAnalysis);
  if (!entityAudit.ok) {
    const { totalEditedDuration } = computeEditedCutsTimeline(working.cuts, clipsManifest);
    for (const miss of entityAudit.misaligned.slice(0, 2)) {
      const ovStart = round3(clamp(miss.editedTimeSec - 0.2, 0, Math.max(0, totalEditedDuration - 1.2)));
      const ovEnd = round3(Math.min(totalEditedDuration, ovStart + 2.2));
      if (ovEnd - ovStart < 0.8) continue;
      const collides = working.overlays.some((o) => ovStart < Number(o.endSec) + 0.08 && ovEnd > Number(o.startSec) - 0.08);
      if (collides) continue;
      const numMatch = String(miss.text || "").match(/([₹$+]?)(\d[\d,.]*)([%KkLlMmBb+]?)/);
      const isCounter = Boolean(numMatch) && (miss.suggestedOverlay === "number_counter" || miss.suggestedOverlay === "card_3d");
      working.overlays.push({
        type: isCounter ? miss.suggestedOverlay : SAFE_OVERLAY_ENUM.includes(miss.suggestedOverlay) ? miss.suggestedOverlay : "callout_2d",
        startSec: ovStart,
        endSec: ovEnd,
        title: String(miss.text || "KEY METRIC").slice(0, 30),
        subtitle: String(miss.category || "SPOTLIGHT").toUpperCase(),
        ...(isCounter && numMatch
          ? {
              fromValue: 0,
              toValue: Number(numMatch[2].replace(/,/g, "")) || 100,
              prefix: numMatch[1] || "",
              suffix: numMatch[3] || ""
            }
          : {}),
        accentColor: isCounter ? "#f5a524" : "#38d6c4",
        fullscreen: false
      });
    }
    working.overlays.sort((a, b) => (Number(a.startSec) || 0) - (Number(b.startSec) || 0));
  }

  // 5. Final RQ-01 userLocked preservation guarantee
  if (existingEdl) {
    working = preserveUserLockedItems(existingEdl, working);
  }
  return working;
}

export const config = {
  maxDuration: 120
};

export default async function handler(req, res) {
  setCors(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  let db = null;
  let uid = "";
  let tier = "essential";
  let runId = "";
  let totalAgents = 8;
  let agentsSucceeded = 0;
  let reservation = null;
  let settled = false;
  // Plan holders (any active plan) pay the real token cost from their AI balance instead of credits.
  let aiHold = null;

  try {
    const {
      clipsManifest,
      prompt,
      existingEdl = null,
      audioBase64 = null,
      audioMimeType = "audio/wav",
      audioSampleRate = 16000,
      audioDurationSec = null,
      stylePreset = "",
      aspectRatio = "9:16",
      availableTemplates = [],
      availableMusic = [],
      allowAutoTemplateSynthesis = true,
      listenAnalysis = null,
      captionOptions = null,
      tier: rawTier = "",
      runId: rawRunId = "",
      jobId: rawJobId = "",
      agent = "agent8",
      totalAgents: rawTotalAgents = 8,
      priorAgentsSucceeded = 0,
      styleProfile: clientStyleProfile = null,
      priorCostTelemetry = null,
      directorModel: requestedDirectorModel = "",
      isRetry: clientIsRetry = false,
      bypassCache = false
    } = req.body || {};

    tier = normalizeWalletTier(rawTier || req.headers?.["x-taxtron-tier"] || "essential");
    const jobId = String(rawJobId || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
    runId =
      String(rawRunId || req.headers?.["x-taxtron-run-id"] || "")
        .trim()
        .replace(/[^a-zA-Z0-9_.:-]/g, "")
        .slice(0, 128) ||
      `run_${Date.now().toString(36)}_${crypto.randomBytes(4).toString("hex")}`;
    totalAgents = Math.max(1, Math.min(16, Math.floor(Number(rawTotalAgents) || 8)));
    agentsSucceeded = Math.max(0, Math.min(totalAgents - 1, Math.floor(Number(priorAgentsSucceeded) || 0)));

    const geminiApiKey = String(process.env.GEMINI_API_KEY || "").trim();
    const anthropicApiKey = String(process.env.ANTHROPIC_API_KEY || "").trim();
    const canRunAnthropicOnly =
      !audioBase64 && (tier === "pro" || tier === "ultra") && Boolean(anthropicApiKey);
    if (!geminiApiKey && !canRunAnthropicOnly && !req._genAI) {
      return res.status(500).json({ error: "GEMINI_API_KEY is missing in Vercel environment settings." });
    }

    const cleanManifest = sanitizeManifest(clipsManifest);
    if (!cleanManifest.length) {
      return res.status(400).json({ error: "clipsManifest must contain at least one valid video clip." });
    }

    const totalRawDuration = cleanManifest.reduce((acc, c) => acc + c.durationSec, 0);
    if (totalRawDuration > 305) {
      return res.status(400).json({ error: "Raw footage exceeds the 5-minute Reel tier cap (300s)." });
    }

    const authInfo = await resolveVerifiedUid(req);
    uid = authInfo.uid;
    db = await getAdminDb(req);

    if ((tier === "pro" || tier === "ultra") && !uid) {
      return res.status(401).json({
        error: `Authentication is required to run the "${tier}" AI tier.`
      });
    }

    // Abuse guard: anonymous runs are free, so cap them per IP; signed-in runs also pay credits.
    if (
      await enforceRateLimit(
        req,
        res,
        uid
          ? [{ name: "auto-edit-user", key: `uid:${uid}`, limit: 20, windowSec: 600 }]
          : [
              { name: "auto-edit-anon", limit: 6, windowSec: 600 },
              { name: "auto-edit-anon-day", limit: 25, windowSec: 86400 }
            ]
      )
    ) return;
    if (!uid && (await guardAnonymousSpend(req, res, "auto-edit"))) return;

    const cleanTemplates = sanitizeAvailableTemplates(availableTemplates, String(aspectRatio || "9:16"));
    const cleanMusic = sanitizeAvailableMusic(availableMusic);
    const cleanListen = sanitizeListenAnalysisForDirector(listenAnalysis);

    const rawUserPrompt = String(prompt || "").trim();
    const zeroPromptMode = !rawUserPrompt;
    const userPrompt = rawUserPrompt || (
      stylePreset
        ? `Zero-prompt Auto-Direct: apply the "${stylePreset}" style pack with tight dead-air jump cuts, <=4.5s pattern interrupts, kinetic captions across 100% of speech, and entity-aligned overlays.`
        : "Zero-prompt Auto-Direct: cut pauses, start with a punchy zoom hook, add energetic kinetic captions across 100% of speech, and insert entity-aligned motion-graphic overlays."
    );

    const parts = [];

    if (audioBase64 && typeof audioBase64 === "string") {
      const cleanBase64 = audioBase64.includes(",") ? audioBase64.split(",")[1] : audioBase64;
      if (cleanBase64.length > 0 && cleanBase64.length <= 4_500_000) {
        const allowedMimes = ["audio/wav", "audio/ogg", "audio/webm", "audio/mpeg", "audio/mp4"];
        const safeMime = allowedMimes.includes(audioMimeType) ? audioMimeType : "audio/wav";
        parts.push({
          inlineData: {
            data: cleanBase64,
            mimeType: safeMime
          }
        });
      }
    }

    const effectiveAudioDur = Number.isFinite(Number(audioDurationSec)) && Number(audioDurationSec) > 0
      ? Number(audioDurationSec)
      : totalRawDuration;

    const lockedCutsCount = existingEdl && Array.isArray(existingEdl.cuts)
      ? existingEdl.cuts.filter((c) => c && c.userLocked).length
      : 0;
    const lockedCapsCount = existingEdl && Array.isArray(existingEdl.captions)
      ? existingEdl.captions.filter((c) => c && c.userLocked).length
      : 0;
    const lockedOverlaysCount = existingEdl && Array.isArray(existingEdl.overlays)
      ? existingEdl.overlays.filter((o) => o && o.userLocked).length
      : 0;
    const hasLockedOverrides = lockedCutsCount + lockedCapsCount + lockedOverlaysCount > 0;

    const directorBrief = [
      `CLIPS MANIFEST (${cleanManifest.length} clips, total raw duration: ${totalRawDuration.toFixed(2)}s):`,
      JSON.stringify(cleanManifest, null, 2),
      audioBase64
        ? `AUDIO NOTE: The attached ${Math.round(Number(audioSampleRate) || 16000)}Hz mono audio track (${effectiveAudioDur.toFixed(2)}s total) concatenates ALL clips in exact manifest order (each clip begins at its audioOffsetSec, and speechSegments show detected voiced ranges inside each clip). Listen to the ENTIRE audio from 0.0s to ${effectiveAudioDur.toFixed(2)}s — transcribe and caption EVERY cut all the way to the end of the stitched timeline without stopping early.`
        : `AUDIO NOTE: Clips have no extracted audio track (silent or visual B-roll, total duration ${totalRawDuration.toFixed(2)}s). Design rhythmic visual cuts, high-impact hook captions, and Motion FX spanning 100% of the stitched timeline from 0.0s to the final cut's end.`,
      `COVERAGE & PACING REQUIREMENT: Ensure captions and Motion FX overlays span ALL cuts from 0.0s through the final second of the stitched timeline (sum of all cut durations). NEVER exceed ${MAX_STATIC_SHOT_SEC}s on any static shot without a cut, zoomPunch/transition, overlay, or B-roll pattern interrupt. Aspect Ratio: ${aspectRatio}.`,
      cleanListen
        ? `AGENT 1 AUDIO LISTENER SIGNALS (USE FOR JUMP CUTS, HOOKS & ENTITY-ALIGNED OVERLAYS):\n${JSON.stringify({ ...cleanListen, timedTranscript: undefined })}`
        : "",
      cleanListen?.timedTranscript
        ? `EXACT WORD-TIMED TRANSCRIPT (source seconds inside each clipId, measured from the real audio). Cut ONLY at the gaps between these lines/words so no word is clipped; drop fillers, repeats and dead air; start on the strongest hook line:\n${cleanListen.timedTranscript}`
        : "",
      cleanTemplates.length > 0
        ? `AVAILABLE TEMPLATES LIBRARY (${cleanTemplates.length}):\n${JSON.stringify(cleanTemplates)}`
        : "AVAILABLE TEMPLATES LIBRARY: [] (No custom Firestore templates loaded yet.)",
      allowAutoTemplateSynthesis
        ? "TEMPLATE SYNTHESIS RULE: If an existing template in AVAILABLE TEMPLATES LIBRARY strongly matches the clip topic & prompt, set matchedTemplateId to its id and set synthesizedTemplate to null. Otherwise, synthesize a brand-new, reusable transparent template in synthesizedTemplate (source: auto-director) tailored to this niche and apply it cleanly to this edit."
        : "TEMPLATE SYNTHESIS RULE: Set synthesizedTemplate to null.",
      cleanMusic.length > 0
        ? `AVAILABLE BACKGROUND MUSIC TRACKS (${cleanMusic.length}):\n${JSON.stringify(cleanMusic)}`
        : "",
      stylePreset ? `SELECTED STYLE PRESET: ${stylePreset}` : "",
      hasLockedOverrides
        ? `USER-LOCKED OVERRIDES (MUST PRESERVE VERBATIM): ${lockedCutsCount} locked cut(s), ${lockedCapsCount} locked caption(s), ${lockedOverlaysCount} locked overlay(s). Keep every item with "userLocked": true unchanged in timing, text, and fields.`
        : "",
      existingEdl ? `EXISTING EDL TO REFINE:\n${JSON.stringify(existingEdl)}` : "",
      `USER DIRECTION:\n${userPrompt}`
    ].filter(Boolean).join("\n\n");

    parts.push({ text: directorBrief });

    // SHA-256 EDL Cache: identical clip manifest + prompt + preset + tier avoids burning quota/credits
    const existingEdlLockDigest = existingEdl
      ? crypto
          .createHash("md5")
          .update(
            JSON.stringify({
              lockedCuts: (existingEdl.cuts || []).filter((c) => c && c.userLocked),
              lockedCaps: (existingEdl.captions || []).filter((c) => c && c.userLocked),
              lockedOverlays: (existingEdl.overlays || []).filter((o) => o && o.userLocked)
            })
          )
          .digest("hex")
      : "";

    const listenDigest = cleanListen
      ? crypto
          .createHash("md5")
          .update(
            JSON.stringify({
              topic: cleanListen.topic,
              entityTriggers: cleanListen.entityTriggers.map((e) => `${e.text}@${e.startSec}`),
              silenceCount: cleanListen.silenceGaps.length
            })
          )
          .digest("hex")
      : "";

    const cacheKey = crypto
      .createHash("sha256")
      .update(
        JSON.stringify({
          tier,
          aspectRatio: String(aspectRatio || "9:16"),
          captionYPct: captionOptions && Number.isFinite(Number(captionOptions.yPct)) ? Number(captionOptions.yPct) : null,
          uid: tier === "ultra" ? uid : "",
          clips: cleanManifest,
          prompt: userPrompt,
          stylePreset,
          listenDigest,
          existingEdl: existingEdl
            ? { cuts: existingEdl.cuts?.length, title: existingEdl.projectTitle, lockDigest: existingEdlLockDigest }
            : null,
          hasAudio: Boolean(audioBase64),
          audioHash: audioBase64 ? crypto.createHash("md5").update(String(audioBase64).slice(0, 64000)).digest("hex") : ""
        })
      )
      .digest("hex");

    const costLedger = createJobCostLedger({
      jobId,
      runId,
      priorCostTelemetry
    });

    if (!bypassCache) {
      const cachedEntry = EDL_CACHE.get(cacheKey);
      if (cachedEntry && Date.now() - cachedEntry.ts < EDL_CACHE_TTL_MS) {
        costLedger.recordCall({
          agent: "agent4",
          stage: "director",
          model: cachedEntry.payload?.model || TIER1_MODELS.FLASH,
          provider: cachedEntry.payload?.provider || "gemini",
          cached: true,
          reason: "SHA-256 EDL cache hit ($0)"
        });
        return res.status(200).json({
          ...cachedEntry.payload,
          cached: true,
          costControl: costLedger.getSummary()
        });
      }
    }

    // Pay for the run BEFORE AI execution: plan holders hold the cost controller's ceiling on their
    // AI balance (settled to the real token cost afterwards); everyone else reserves credits.
    const ledgerStart = costLedger.getSummary().entries.length;
    if (db && uid) {
      const plan = await getPassStatus(db, uid).catch(() => ({ atCost: false }));
      if (plan.atCost) {
        aiHold = await holdAiCost(db, uid, { runId: `autocut_${runId}`, holdInr: AUTO_CUT_CAP_INR, kind: `auto_cut_${tier}` });
      } else {
        reservation = await reserveCredits(db, uid, tier, runId);
      }
    }

    // Load Creator DNA (`users/{uid}/wallet/main.styleProfile`) for Ultra tier
    let styleProfile = null;
    if (tier === "ultra") {
      if (reservation?.styleProfile && Object.keys(reservation.styleProfile).length > 0) {
        styleProfile = reservation.styleProfile;
      } else if (db && uid) {
        styleProfile = await getStyleProfile(db, uid);
      } else if (clientStyleProfile && typeof clientStyleProfile === "object") {
        styleProfile = clientStyleProfile;
      }
    }

    // Agent 7 Cost Controller: selective Director planning (Hydrogen/Pro) vs Flash, hard ₹28 ceiling
    const estDirectorIn = estimateTokensFromParts(parts, SYSTEM_INSTRUCTION);
    const directorDecision = costLedger.selectDirectorModelChain({
      tier,
      clipsCount: cleanManifest.length,
      totalDurationSec: totalRawDuration,
      entityCount: cleanListen?.entityTriggers?.length || 0,
      hasLockedOverrides,
      hasAudio: Boolean(audioBase64),
      requestedDirectorModel,
      estInputTokens: estDirectorIn,
      estOutputTokens: 2200,
      isRetry: Boolean(clientIsRetry)
    });

    let aiResult;
    if (directorDecision.blocked) {
      const fallbackCuts =
        existingEdl && Array.isArray(existingEdl.cuts) && existingEdl.cuts.length > 0
          ? existingEdl.cuts
          : cleanManifest.map((c, idx) => ({
              clipId: c.clipId,
              startSec: 0,
              endSec: c.durationSec,
              zoomPunch: idx === 0,
              transition: idx === 0 ? "cut" : "zoom_in"
            }));
      aiResult = {
        parsed: {
          projectTitle: existingEdl?.projectTitle || "Taxtron Auto-Direct Reel",
          stylePreset: stylePreset || "2D Kinetic Motion",
          colorGrade: existingEdl?.colorGrade || "clean_studio",
          beatSync: true,
          musicDuckingDb: -14,
          matchedTemplateId: cleanTemplates[0]?.id || "",
          matchedMusicId: cleanMusic[0]?.id || "",
          synthesizedTemplate: null,
          cuts: fallbackCuts,
          captions: existingEdl?.captions || [],
          overlays: existingEdl?.overlays || [],
          directorNotes: "Agent 7 Cost Controller enforced ₹28 hard ceiling using deterministic timeline safety cleanup."
        },
        model: "deterministic-budget-cap",
        provider: "cost_controller",
        modelsUsed: ["deterministic-budget-cap"],
        usage: { inputTokens: 0, outputTokens: 0 },
        downgradedToFlash: true,
        usedCreatorDna: false
      };
      costLedger.recordCall({
        agent: "agent4",
        stage: "director",
        model: "deterministic-fallback",
        provider: "cost_controller",
        inputTokens: 0,
        outputTokens: 0,
        downgraded: true,
        reason: directorDecision.reason
      });
    } else {
      aiResult = await runRoutedAgentJson({
        tier,
        agent,
        systemInstruction: SYSTEM_INSTRUCTION,
        userPrompt: directorBrief,
        parts,
        responseSchema: EDL_RESPONSE_SCHEMA,
        temperature: 0.35,
        // Room for thinking + a long EDL. A cut-off plan is retried once with double.
        maxOutputTokens: 16384,
        allowJsonRepair: true,
        styleProfile,
        overrideGeminiModels: directorDecision.models,
        allowClaude: Boolean(directorDecision.allowClaude),
        geminiApiKey,
        anthropicApiKey,
        genAI: req._genAI || null,
        fetchImpl: req._fetchImpl || globalThis.fetch,
        validateParsed: (candidate) => {
          if (!candidate || !Array.isArray(candidate.cuts)) {
            throw new Error("AI Director response missing required cuts array.");
          }
        }
      });
      costLedger.recordCall({
        agent: "agent4",
        stage: "director",
        model: aiResult.model || directorDecision.selectedPrimary || TIER1_MODELS.FLASH,
        provider: aiResult.provider || "gemini",
        inputTokens: aiResult.usage?.inputTokens ?? estDirectorIn,
        outputTokens: aiResult.usage?.outputTokens ?? 1600,
        downgraded: Boolean(directorDecision.downgraded || aiResult.downgradedToFlash),
        reason: directorDecision.reason
      });
    }

    let parsed = aiResult.parsed;

    let cleanSynthesizedTemplate = null;
    if (allowAutoTemplateSynthesis && parsed.synthesizedTemplate && typeof parsed.synthesizedTemplate === "object") {
      cleanSynthesizedTemplate = sanitizeTemplateSpec(parsed.synthesizedTemplate, "auto-director");
    }

    const matchedTemplateId = cleanSynthesizedTemplate
      ? cleanSynthesizedTemplate.id
      : typeof parsed.matchedTemplateId === "string"
      ? parsed.matchedTemplateId.trim()
      : "";

    const matchedMusicId =
      typeof parsed.matchedMusicId === "string" && cleanMusic.some((m) => m.id === parsed.matchedMusicId.trim())
        ? parsed.matchedMusicId.trim()
        : "";

    // Agent 6 · Ruthless QA Reviewer Loop (Gemini 3.8 Flash + at most 1 surgical retry patch)
    if (cleanSynthesizedTemplate?.captionStyle && String(aspectRatio || "9:16") === "9:16") {
      cleanSynthesizedTemplate.captionStyle.yPct = clamp(
        Number(cleanSynthesizedTemplate.captionStyle.yPct) || 76,
        SAFE_CAPTION_Y_MIN,
        REELS_SAFE_CAPTION_Y_MAX
      );
    }

    const preAudit = auditEdlDeterministically({
      edl: parsed,
      existingEdl,
      clipsManifest: cleanManifest,
      listenAnalysis: cleanListen,
      aspectRatio: String(aspectRatio || "9:16"),
      synthesizedTemplate: cleanSynthesizedTemplate,
      captionOptions
    });

    const lockedSummary = existingEdl
      ? {
          cuts: (existingEdl.cuts || [])
            .map((c, idx) => (c && c.userLocked ? { index: idx, ...c } : null))
            .filter(Boolean),
          captions: (existingEdl.captions || []).filter((c) => c && c.userLocked),
          overlays: (existingEdl.overlays || []).filter((o) => o && o.userLocked)
        }
      : { cuts: [], captions: [], overlays: [] };

    let reviewerOutput = null;
    let reviewerModelUsed = null;
    let reviewerSource = "deterministic-fallback";
    const modelsUsedSet = new Set(Array.isArray(aiResult.modelsUsed) ? aiResult.modelsUsed : [aiResult.model].filter(Boolean));

    const canCallGeminiReviewer = Boolean(geminiApiKey || req._genAI) && !directorDecision.blocked;
    if (canCallGeminiReviewer) {
      try {
        const reviewerBrief = [
          `ASPECT RATIO: ${String(aspectRatio || "9:16")}`,
          `CLIPS MANIFEST:\n${JSON.stringify(cleanManifest)}`,
          cleanListen
            ? `AGENT 1 AUDIO LISTENER ENTITY TRIGGERS & SIGNALS:\n${JSON.stringify({
                entityTriggers: cleanListen.entityTriggers,
                silenceGaps: cleanListen.silenceGaps.slice(0, 12),
                energySpikes: cleanListen.energySpikes.slice(0, 10)
              })}`
            : "AGENT 1 AUDIO LISTENER ENTITY TRIGGERS: []",
          hasLockedOverrides
            ? `USER-LOCKED OVERRIDES FROM EXISTING EDL (RQ-01):\n${JSON.stringify(lockedSummary)}`
            : "USER-LOCKED OVERRIDES: None",
          `DETERMINISTIC PRE-AUDIT FINDINGS:\n${JSON.stringify(preAudit)}`,
          `DIRECTOR CANDIDATE EDL:\n${JSON.stringify(parsed)}`
        ].join("\n\n");

        const estRevIn = estimateTokensFromParts([{ text: reviewerBrief }], REVIEWER_SYSTEM_INSTRUCTION);
        const reviewerDecision = costLedger.selectFlashOnlyModelChain({
          stage: "qa_review",
          estInputTokens: estRevIn,
          estOutputTokens: 900
        });

        if (!reviewerDecision.blocked) {
          const revRes = await callGeminiJson({
            apiKey: geminiApiKey,
            genAI: req._genAI || null,
            models: reviewerDecision.models,
            agentKey: "agent6",
            systemInstruction: REVIEWER_SYSTEM_INSTRUCTION,
            parts: [{ text: reviewerBrief }],
            responseSchema: REVIEWER_RESPONSE_SCHEMA,
            temperature: 0.15,
            maxOutputTokens: 4096
          });

          costLedger.recordCall({
            agent: "agent6",
            stage: "qa_review",
            model: revRes?.model || reviewerDecision.selectedPrimary || TIER1_MODELS.FLASH,
            provider: "gemini",
            inputTokens: revRes?.usage?.inputTokens ?? estRevIn,
            outputTokens: revRes?.usage?.outputTokens ?? 600,
            reason: reviewerDecision.reason
          });

          if (revRes && revRes.parsed && typeof revRes.parsed.approved === "boolean") {
            reviewerOutput = revRes.parsed;
            reviewerModelUsed = revRes.model || TIER1_MODELS.FLASH;
            reviewerSource = "gemini-3.8-flash";
            modelsUsedSet.add(reviewerModelUsed);
          }
        }
      } catch (revErr) {
        console.warn("[auto-edit] Agent 6 Reviewer fallback to deterministic audit:", revErr?.message || revErr);
      }
    }

    const llmDefects = Array.isArray(reviewerOutput?.defects) ? reviewerOutput.defects : [];
    const needsSurgicalRetry =
      !preAudit.passed || (reviewerOutput ? reviewerOutput.approved === false : false);

    let surgicalRetryUsed = false;
    let surgicalRetryCount = 0;
    let patchModelUsed = null;

    if (needsSurgicalRetry && canCallGeminiReviewer && surgicalRetryCount < MAX_QA_SURGICAL_RETRIES) {
      const combinedDefects = [
        ...preAudit.issues.map((i) => ({
          category: i.code,
          severity: i.severity,
          description: i.message,
          surgicalFixInstruction: i.message
        })),
        ...llmDefects
      ];

      const patchBrief = [
        `ASPECT RATIO: ${String(aspectRatio || "9:16")}`,
        `CLIPS MANIFEST:\n${JSON.stringify(cleanManifest)}`,
        hasLockedOverrides
          ? `USER-LOCKED OVERRIDES (DO NOT ALTER):\n${JSON.stringify(lockedSummary)}`
          : "",
        cleanListen?.entityTriggers?.length
          ? `ENTITY TRIGGERS TO ALIGN:\n${JSON.stringify(cleanListen.entityTriggers)}`
          : "",
        `AGENT 6 DEFECTS TO FIX SURGICALLY:\n${JSON.stringify(combinedDefects.slice(0, 12))}`,
        reviewerOutput?.surgicalPatchPrompt
          ? `SURGICAL PATCH INSTRUCTION:\n${reviewerOutput.surgicalPatchPrompt}`
          : "",
        `CURRENT DRAFT EDL:\n${JSON.stringify(parsed)}`
      ]
        .filter(Boolean)
        .join("\n\n");

      const estPatchIn = estimateTokensFromParts([{ text: patchBrief }], SURGICAL_PATCH_SYSTEM_INSTRUCTION);
      const patchDecision = costLedger.selectFlashOnlyModelChain({
        stage: "surgical_patch_retry",
        estInputTokens: estPatchIn,
        estOutputTokens: 2000
      });

      if (!patchDecision.blocked) {
        surgicalRetryCount = 1;
        try {
          const patchRes = await callGeminiJson({
            apiKey: geminiApiKey,
            genAI: req._genAI || null,
            models: patchDecision.models,
            agentKey: "agent6",
            systemInstruction: SURGICAL_PATCH_SYSTEM_INSTRUCTION,
            parts: [{ text: patchBrief }],
            responseSchema: EDL_RESPONSE_SCHEMA,
            temperature: 0.2,
            maxOutputTokens: 16384
          });

          costLedger.recordCall({
            agent: "agent6",
            stage: "surgical_patch_retry",
            model: patchRes?.model || patchDecision.selectedPrimary || TIER1_MODELS.FLASH,
            provider: "gemini",
            inputTokens: patchRes?.usage?.inputTokens ?? estPatchIn,
            outputTokens: patchRes?.usage?.outputTokens ?? 1400,
            downgraded: true,
            reason: "Surgical QA retry strictly routed to Gemini 3.8 Flash"
          });

          if (patchRes?.parsed && Array.isArray(patchRes.parsed.cuts) && patchRes.parsed.cuts.length > 0) {
            const candidatePatched = {
              ...parsed,
              ...patchRes.parsed,
              matchedTemplateId: patchRes.parsed.matchedTemplateId || parsed.matchedTemplateId || matchedTemplateId,
              matchedMusicId: patchRes.parsed.matchedMusicId || parsed.matchedMusicId || matchedMusicId,
              synthesizedTemplate: parsed.synthesizedTemplate || patchRes.parsed.synthesizedTemplate || null
            };
            const patchAudit = auditEdlDeterministically({
              edl: candidatePatched,
              existingEdl,
              clipsManifest: cleanManifest,
              listenAnalysis: cleanListen,
              aspectRatio: String(aspectRatio || "9:16"),
              synthesizedTemplate: cleanSynthesizedTemplate,
              captionOptions
            });
            if (patchAudit.score >= preAudit.score - 5 || candidatePatched.cuts.length >= parsed.cuts.length) {
              parsed = candidatePatched;
              patchModelUsed = patchRes.model || TIER1_MODELS.FLASH;
              surgicalRetryUsed = true;
              modelsUsedSet.add(patchModelUsed);
            }
          }
        } catch (patchErr) {
          console.warn("[auto-edit] Agent 6 surgical retry fallback to deterministic cleanup:", patchErr?.message || patchErr);
        }
      }
    }

    if (Array.isArray(parsed.overlays)) {
      parsed.overlays = parsed.overlays.map((ov) => ({
        ...ov,
        type: SAFE_OVERLAY_ENUM.includes(ov?.type) ? ov.type : "headline_wall",
        fullscreen: false
      }));
    }

    const finalEdl = enforceDeterministicSafetyCleanup(parsed, {
      existingEdl,
      clipsManifest: cleanManifest,
      listenAnalysis: cleanListen,
      aspectRatio: String(aspectRatio || "9:16"),
      synthesizedTemplate: cleanSynthesizedTemplate,
      captionOptions
    });

    const finalAudit = auditEdlDeterministically({
      edl: finalEdl,
      existingEdl,
      clipsManifest: cleanManifest,
      listenAnalysis: cleanListen,
      aspectRatio: String(aspectRatio || "9:16"),
      synthesizedTemplate: cleanSynthesizedTemplate,
      captionOptions
    });

    const qaReview = {
      reviewerModel: reviewerModelUsed,
      reviewerSource,
      approved: finalAudit.passed,
      approvedOnFirstPass: !surgicalRetryUsed && finalAudit.passed,
      surgicalRetryUsed,
      surgicalRetryCount,
      maxSurgicalRetries: MAX_QA_SURGICAL_RETRIES,
      patchModel: patchModelUsed,
      qaScore: finalAudit.score,
      checks: {
        userLockedPreserved: finalAudit.userLockedAudit.ok,
        pacingOk: finalAudit.pacingAudit.ok,
        maxStaticShotLimitSec: MAX_STATIC_SHOT_SEC,
        longestStaticSpanSec: finalAudit.pacingAudit.longestStaticSpanSec,
        safeZonesOk: finalAudit.safeZoneAudit.ok,
        entityAlignmentOk: finalAudit.entityAlignmentAudit.ok
      },
      initialDefectsCount: preAudit.issues.length + llmDefects.length,
      remainingIssues: finalAudit.issues.map((i) => i.message),
      summary: surgicalRetryUsed
        ? finalAudit.passed
          ? `QA passed (${finalAudit.score}/100, 1 surgical patch applied)`
          : `QA patched (${finalAudit.score}/100, ${finalAudit.issues.length} note(s))`
        : reviewerOutput?.reviewerSummary ||
          (finalAudit.passed
            ? `QA passed (${finalAudit.score}/100)`
            : `QA completed (${finalAudit.score}/100, ${finalAudit.issues.length} note(s))`)
    };

    agentsSucceeded = totalAgents;

    // Persist evolved Creator DNA (including desktop NLE manual edit-delta summary) on Ultra runs
    let updatedStyleProfile = null;
    if (tier === "ultra" && db && uid) {
      try {
        const dnaUpdate = extractCreatorDnaFromEdl(finalEdl, cleanSynthesizedTemplate) || {};
        const rawDelta = req.body?.editDeltaSummary;
        if (rawDelta && typeof rawDelta === "object") {
          dnaUpdate.editDeltaSummary = {
            manualEditsCount: Number(rawDelta.manualEditsCount) || 0,
            cutsSplit: Number(rawDelta.cutsSplit) || 0,
            cutsDeleted: Number(rawDelta.cutsDeleted) || 0,
            avgCutSecDelta: Number(rawDelta.avgCutSecDelta) || 0,
            preferredColorGrade: String(rawDelta.preferredColorGrade || "").slice(0, 32) || undefined,
            captionFontSize: Number(rawDelta.captionFontSize) || undefined,
            captionYPct: Number(rawDelta.captionYPct) || undefined,
            musicDuckingDb: Number(rawDelta.musicDuckingDb) || undefined,
            capturedAt: String(rawDelta.capturedAt || new Date().toISOString()).slice(0, 40)
          };
          if (dnaUpdate.editDeltaSummary.preferredColorGrade && dnaUpdate.editDeltaSummary.preferredColorGrade !== "none") {
            dnaUpdate.colorGrade = dnaUpdate.editDeltaSummary.preferredColorGrade;
          }
        }
        updatedStyleProfile = await updateStyleProfile(db, uid, dnaUpdate);
      } catch (profileErr) {
        console.warn("[auto-edit] Non-fatal styleProfile update error:", profileErr.message);
      }
    }

    // Settle reserved credits after successful AI execution
    let settlement = null;
    if (reservation && db && uid) {
      settlement = await settleOrRefundRun(db, uid, runId, agentsSucceeded, totalAgents);
      settled = true;
    }
    // Plan holders: charge the real cost of the calls this run made (not earlier agents' telemetry).
    let atCost = null;
    if (aiHold && db && uid) {
      const runEntries = costLedger.getSummary().entries.slice(ledgerStart).filter((e) => !e.cached);
      const cost = meterCost(
        runEntries.map((e) => ({
          provider: /claude/i.test(e.model) ? "claude" : "gemini",
          model: e.model,
          usage: { inputTokens: e.inputTokens, outputTokens: e.outputTokens }
        }))
      );
      const done = await settleAiCost(db, uid, aiHold.holdId, cost);
      settled = true;
      atCost = { cost, aiBalanceInr: done.balanceAfterInr, absorbedInr: done.absorbedInr || 0 };
    }

    const costControl = costLedger.getSummary();
    const agentTelemetry = {
      jobId: jobId || runId,
      runId,
      zeroPromptMode,
      directorModel: aiResult.model || directorDecision.selectedPrimary || TIER1_MODELS.FLASH,
      directorSelectionReason: directorDecision.reason,
      reviewerModel: reviewerModelUsed || "deterministic-fallback",
      patchModel: patchModelUsed || null,
      surgicalRetryUsed,
      qaScore: finalAudit.score,
      templateId: matchedTemplateId || cleanTemplates[0]?.id || "",
      synthesizedTemplate: Boolean(cleanSynthesizedTemplate),
      costControl
    };

    if (db && uid && jobId) {
      await persistJobAgentTelemetryAdmin(db, {
        jobId,
        uid,
        projectTitle: finalEdl.projectTitle || "Taxtron Reel",
        templateId: agentTelemetry.templateId,
        zeroPromptMode,
        qaScore: finalAudit.score,
        costControl,
        agentTelemetry
      });
    }

    const responsePayload = {
      edl: finalEdl,
      model: aiResult.model,
      provider: aiResult.provider,
      modelsUsed: [...modelsUsedSet],
      tier,
      runId,
      jobId: jobId || "",
      zeroPromptMode,
      usedCreatorDna: aiResult.usedCreatorDna,
      matchedTemplateId,
      matchedMusicId,
      synthesizedTemplate: cleanSynthesizedTemplate,
      qaReview,
      costControl,
      agentTelemetry,
      ...(updatedStyleProfile ? { styleProfile: updatedStyleProfile } : {}),
      ...(atCost
        ? {
            billing: "at_cost",
            creditsCharged: 0,
            cost: atCost.cost,
            aiBalanceInr: atCost.aiBalanceInr,
            ...(atCost.absorbedInr ? { belvoidCoveredInr: atCost.absorbedInr } : {})
          }
        : {}),
      ...(settlement
        ? {
            wallet: {
              runId,
              tier,
              reserved: settlement.reservedCredits,
              charged: settlement.settledCredits,
              refunded: settlement.refundedCredits,
              balance: settlement.balanceAfter,
              status: settlement.status
            }
          }
        : {})
    };

    EDL_CACHE.set(cacheKey, { ts: Date.now(), payload: responsePayload });
    if (EDL_CACHE.size > 150) {
      const oldestKey = EDL_CACHE.keys().next().value;
      if (oldestKey) EDL_CACHE.delete(oldestKey);
    }

    return res.status(200).json(responsePayload);
  } catch (err) {
    // Automatically refund unexecuted credits if a reservation was made before failure
    if (reservation && db && uid && !settled) {
      try {
        await settleOrRefundRun(db, uid, runId, agentsSucceeded, totalAgents);
        settled = true;
      } catch (refundErr) {
        console.error("[auto-edit] Failed to refund reserved credits:", refundErr);
      }
    }

    if (aiHold && db && uid && !settled) {
      try {
        await releaseAiHold(db, uid, aiHold.holdId);
        settled = true;
      } catch (releaseErr) {
        console.error("[auto-edit] Failed to release AI balance hold:", releaseErr);
      }
    }

    const status = err.statusCode || err.status || 500;
    if (status === 402 && err.code === "AI_BALANCE_LOW") {
      return res.status(402).json({ error: err.message, code: err.code, neededInr: err.neededInr, balanceInr: err.balanceInr, tier });
    }
    if (status === 402) {
      return res.status(402).json({
        error: err.message || "Insufficient credits.",
        code: err.code || "INSUFFICIENT_CREDITS",
        tier: err.tier || tier,
        required: err.required,
        balance: err.balance
      });
    }

    console.error("[auto-edit] Error:", err);
    return res.status(status).json({
      error: friendlyAutoEditError(err, status),
      code: err.code || "AUTO_EDIT_FAILED",
      detail: String(err.message || "Unexpected server error").slice(0, 300)
    });
  }
}

/**
 * Plain-language message for the Studio. The technical reason stays in `detail`
 * and the server log.
 */
export function friendlyAutoEditError(err, status = 500) {
  const msg = String(err?.message || "");
  if (err?.code === "RUN_ID_REUSED" || status === 401) return msg;
  if (err?.code === "AI_BAD_JSON" || err?.name === "SyntaxError" || /JSON|cut off|missing required cuts/i.test(msg)) {
    return "The AI couldn't finish planning this edit. Please run Auto-Cut again. Any unused credits go back to your wallet.";
  }
  if (status === 429 || /rate.?limit|resource.?exhausted|overloaded|quota/i.test(msg)) {
    return "The AI is busy right now. Please wait a minute and run Auto-Cut again. Any unused credits go back to your wallet.";
  }
  if (status === 400) {
    return msg || "Auto-Cut couldn't read this project. Please check your clips and try again.";
  }
  return "Auto-Cut ran into a problem on our side. Please try again in a moment. Any unused credits go back to your wallet.";
}
