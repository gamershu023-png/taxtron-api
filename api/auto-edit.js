import crypto from "node:crypto";
import { SchemaType } from "@google/generative-ai";
import { sanitizeTemplateSpec } from "./generate-template.js";
import { setCors } from "./_lib/cors.js";
import { getAdminDb, resolveVerifiedUid } from "./_lib/firebase-admin.js";
import {
  reserveCredits,
  settleOrRefundRun,
  getStyleProfile,
  updateStyleProfile,
  normalizeWalletTier
} from "./_lib/wallet.js";
import {
  runRoutedAgentJson,
  extractCreatorDnaFromEdl
} from "./_lib/ai-router.js";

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
const SAFE_COLOR_GRADES = ["none", "cinema_teal", "warm_vlog", "punchy_brand", "noir_contrast", "film_grain"];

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

const SYSTEM_INSTRUCTION = `You are the Taxtron AI Video Director — an elite short-form Reels/Shorts editor specializing in viral, high-retention 2D/3D motion graphics edits.

STRICT RULES:
1. Only reference clipId values that exist verbatim in clipsManifest.
2. Every cut's startSec and endSec MUST lie strictly inside [0, clip.durationSec], with (endSec - startSec) >= 0.4 seconds.
3. Cut dead air, pauses, filler words ("um", "uh"), and slow intros. Start immediately with a high-energy 0-3s hook (set zoomPunch: true on the hook and emphasis cuts).
4. ALL caption and overlay timestamps MUST be relative to the FINAL EDITED TIMELINE (starting at 0.0 and ending at the exact sum of all cut durations = totalEditedDuration).
5. FULL-TIMELINE COVERAGE (CRITICAL):
   - NEVER stop captions or Motion FX early (e.g. at 12-14s on a 35-45s timeline).
   - Transcribe and caption ALL spoken segments across EVERY single cut (Cut 1 through Cut N), spanning continuously from 0.0s right up to the final cut's end (at least 90% of totalEditedDuration).
   - For a 25-60s edit, generate crisp 2-4 word kinetic caption phrases across the ENTIRE duration (~1 phrase every 1.5-2.8s) and place at least 1 Motion FX overlay per cut (or every 6-10s) spanning from the opening hook through the final cut.
6. Group kinetic captions into crisp 2 to 4 word phrases. Give every word accurate sequential startSec/endSec inside its phrase, and mark high-impact keywords/numbers with highlight: true.
7. Place compact, transparent motion-graphic overlays across ALL cuts so they NEVER overlap simultaneously and NEVER cover the video with an opaque full-screen box:
   - "brand_pr_badge": Brand/product callout pill.
   - "callout_2d": Lightweight 2D marker for vlogs and story beats.
   - "card_3d": Tilted 3D metric/stat counter card.
   - "plate_3d": Angled 3D depth callout plate.
   - "number_counter": Animated ₹/percentage/stat counter.
   - "headline_wall": Compact floating editorial headline banner (1.8s - 3.0s).
   - "glass_card": Translucent 2-3 point takeaway card (2.8s - 4.5s).
8. AUTONOMOUS TEMPLATE MATCHING & SYNTHESIS:
   - Review availableTemplates (loaded from Taxtron's Firestore template library).
   - If an existing template closely matches the user's clip topic & prompt, set matchedTemplateId to its exact id and leave synthesizedTemplate null.
   - If NO existing template fits the user's clip topic/request well, synthesize a brand-new, high-craft reusable template in synthesizedTemplate (transparent overlays only, safe yPct 20-88, scale 0.75-1.35) and apply its palette & overlay style to this EDL!
   - If availableMusic is provided, set matchedMusicId to the best matching track id (or "" if none fits).
9. If existingEdl is provided, treat the user prompt as an iterative refinement: preserve everything the user didn't ask to change and apply their requested tweaks cleanly. Any cut, caption, or overlay in existingEdl with "userLocked": true is an explicit manual override — preserve its exact clipId, timing (startSec/endSec), speed, transition, zoomPunch, words/highlights, overlay fields, and "userLocked": true without silently altering or deleting it.
10. Return strictly valid JSON conforming to the response schema.`;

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
      userLocked: true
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

export const config = {
  maxDuration: 60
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
      tier: rawTier = "",
      runId: rawRunId = "",
      agent = "agent8",
      totalAgents: rawTotalAgents = 8,
      priorAgentsSucceeded = 0,
      styleProfile: clientStyleProfile = null,
      bypassCache = false
    } = req.body || {};

    tier = normalizeWalletTier(rawTier || req.headers?.["x-taxtron-tier"] || "essential");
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

    const cleanTemplates = sanitizeAvailableTemplates(availableTemplates, String(aspectRatio || "9:16"));
    const cleanMusic = sanitizeAvailableMusic(availableMusic);

    const userPrompt = String(prompt || "").trim() || (
      stylePreset
        ? `Apply the "${stylePreset}" style preset with tight pacing, kinetic captions, and impactful motion graphics.`
        : "Cut pauses, start with a punchy zoom hook, add energetic kinetic captions, and insert relevant motion-graphic overlays."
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
      `COVERAGE REQUIREMENT: Ensure captions and Motion FX overlays span ALL cuts from 0.0s through the final second of the stitched timeline (sum of all cut durations). Do NOT stop captions or overlays midway.`,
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

    const cacheKey = crypto
      .createHash("sha256")
      .update(
        JSON.stringify({
          tier,
          uid: tier === "ultra" ? uid : "",
          clips: cleanManifest,
          prompt: userPrompt,
          stylePreset,
          existingEdl: existingEdl
            ? { cuts: existingEdl.cuts?.length, title: existingEdl.projectTitle, lockDigest: existingEdlLockDigest }
            : null,
          hasAudio: Boolean(audioBase64),
          audioHash: audioBase64 ? crypto.createHash("md5").update(String(audioBase64).slice(0, 64000)).digest("hex") : ""
        })
      )
      .digest("hex");

    if (!bypassCache) {
      const cachedEntry = EDL_CACHE.get(cacheKey);
      if (cachedEntry && Date.now() - cachedEntry.ts < EDL_CACHE_TTL_MS) {
        return res.status(200).json({ ...cachedEntry.payload, cached: true });
      }
    }

    // Reserve prepaid credits atomically BEFORE AI execution
    if (db && uid) {
      reservation = await reserveCredits(db, uid, tier, runId);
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

    const aiResult = await runRoutedAgentJson({
      tier,
      agent,
      systemInstruction: SYSTEM_INSTRUCTION,
      userPrompt: directorBrief,
      parts,
      responseSchema: EDL_RESPONSE_SCHEMA,
      temperature: 0.35,
      maxOutputTokens: 8192,
      styleProfile,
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

    const parsed = aiResult.parsed;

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

    if (Array.isArray(parsed.overlays)) {
      parsed.overlays = parsed.overlays.map((ov) => ({
        ...ov,
        type: SAFE_OVERLAY_ENUM.includes(ov?.type) ? ov.type : "headline_wall",
        fullscreen: false
      }));
    }

    const finalEdl = existingEdl ? preserveUserLockedItems(existingEdl, parsed) : parsed;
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

    const responsePayload = {
      edl: finalEdl,
      model: aiResult.model,
      provider: aiResult.provider,
      modelsUsed: aiResult.modelsUsed,
      tier,
      runId,
      usedCreatorDna: aiResult.usedCreatorDna,
      matchedTemplateId,
      matchedMusicId,
      synthesizedTemplate: cleanSynthesizedTemplate,
      ...(updatedStyleProfile ? { styleProfile: updatedStyleProfile } : {}),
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

    const status = err.statusCode || err.status || 500;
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
      error: "[AI Director Error]: " + (err.message || "Unexpected server error")
    });
  }
}
