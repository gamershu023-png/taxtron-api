import crypto from "node:crypto";
import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { getAgentModelChain, getAgentGenerationConfig, TIER1_MODELS } from "../lib/gemini-models.js";
import { setCors } from "./_lib/cors.js";
import { enforceRateLimit } from "./_lib/security.js";
import { guardAnonymousSpend } from "./_lib/abuse.js";
import { createJobCostLedger, estimateTokensFromParts, extractTokenUsage } from "./_lib/cost-controller.js";
import { handleTranscribe, handleAssist } from "./_lib/ai-tools.js";

const LISTEN_CACHE = globalThis.__TAXTRON_LISTEN_CACHE__ || new Map();
globalThis.__TAXTRON_LISTEN_CACHE__ = LISTEN_CACHE;
const LISTEN_CACHE_TTL_MS = 30 * 60 * 1000;

const SAFE_ENTITY_CATEGORIES = [
  "currency",
  "percentage",
  "statistic",
  "brand",
  "person",
  "product",
  "date",
  "location",
  "cta"
];

const SAFE_OVERLAY_SUGGESTIONS = [
  "number_counter",
  "brand_pr_badge",
  "callout_2d",
  "headline_wall",
  "card_3d",
  "plate_3d",
  "glass_card"
];

const SAFE_TONES = ["high_energy", "conversational", "authoritative", "calm", "dramatic"];
const SAFE_SCRIPTS = ["latin", "devanagari", "mixed"];

const LISTEN_RESPONSE_SCHEMA = {
  type: SchemaType.OBJECT,
  properties: {
    transcript: {
      type: SchemaType.STRING,
      description: "Full verbatim transcript of spoken audio across all clips in chronological order."
    },
    language: {
      type: SchemaType.STRING,
      description: "Primary spoken language code such as en, hi, hinglish, mr, ta, te, or multi."
    },
    script: {
      type: SchemaType.STRING,
      format: "enum",
      enum: SAFE_SCRIPTS,
      description: "Writing script of transcript: latin, devanagari, or mixed."
    },
    topic: {
      type: SchemaType.STRING,
      description: "Concise 1-2 word topic category (e.g. finance, brand, tech, vlog, gaming, devotional, documentary, fitness, education)."
    },
    tone: {
      type: SchemaType.STRING,
      format: "enum",
      enum: SAFE_TONES,
      description: "Overall speaking delivery tone."
    },
    wordsPerMinute: {
      type: SchemaType.NUMBER,
      description: "Estimated speaking cadence in words per minute (0 if silent)."
    },
    summary: {
      type: SchemaType.STRING,
      description: "Concise 1-sentence summary of the clip content and hook."
    },
    words: {
      type: SchemaType.ARRAY,
      description: "Word-level spoken words with approximate startSec/endSec on the concatenated timeline.",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          text: { type: SchemaType.STRING },
          startSec: { type: SchemaType.NUMBER },
          endSec: { type: SchemaType.NUMBER },
          isEntity: { type: SchemaType.BOOLEAN },
          isPowerWord: { type: SchemaType.BOOLEAN }
        },
        required: ["text", "startSec", "endSec"]
      }
    },
    phrases: {
      type: SchemaType.ARRAY,
      description: "2-5 word caption-ready phrases across the full audio.",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          text: { type: SchemaType.STRING },
          startSec: { type: SchemaType.NUMBER },
          endSec: { type: SchemaType.NUMBER },
          highlightWords: {
            type: SchemaType.ARRAY,
            items: { type: SchemaType.STRING }
          }
        },
        required: ["text", "startSec", "endSec"]
      }
    },
    silenceGaps: {
      type: SchemaType.ARRAY,
      description: "Detected dead-air or long pause intervals >= 0.35s.",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          startSec: { type: SchemaType.NUMBER },
          endSec: { type: SchemaType.NUMBER },
          durationSec: { type: SchemaType.NUMBER }
        },
        required: ["startSec", "endSec"]
      }
    },
    energySpikes: {
      type: SchemaType.ARRAY,
      description: "Vocal emphasis peaks or high-energy hook moments.",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          timeSec: { type: SchemaType.NUMBER },
          intensity: { type: SchemaType.NUMBER },
          reason: { type: SchemaType.STRING }
        },
        required: ["timeSec", "intensity"]
      }
    },
    entityTriggers: {
      type: SchemaType.ARRAY,
      description: "Named or numeric triggers suited for on-screen motion graphics.",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          text: { type: SchemaType.STRING },
          category: {
            type: SchemaType.STRING,
            format: "enum",
            enum: SAFE_ENTITY_CATEGORIES
          },
          startSec: { type: SchemaType.NUMBER },
          endSec: { type: SchemaType.NUMBER },
          suggestedOverlay: {
            type: SchemaType.STRING,
            format: "enum",
            enum: SAFE_OVERLAY_SUGGESTIONS
          },
          numericValue: { type: SchemaType.NUMBER, nullable: true },
          prefix: { type: SchemaType.STRING },
          suffix: { type: SchemaType.STRING }
        },
        required: ["text", "category", "startSec", "endSec", "suggestedOverlay"]
      }
    },
    brollHooks: {
      type: SchemaType.ARRAY,
      description: "1-4 visual B-roll cutaway keyword cues derived from spoken topics.",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          startSec: { type: SchemaType.NUMBER },
          endSec: { type: SchemaType.NUMBER },
          keywordPrompt: { type: SchemaType.STRING },
          reason: { type: SchemaType.STRING }
        },
        required: ["startSec", "endSec", "keywordPrompt"]
      }
    }
  },
  required: ["transcript", "language", "script", "topic", "tone", "wordsPerMinute", "summary", "words", "entityTriggers", "brollHooks"]
};

const SYSTEM_INSTRUCTION = `You are Agent 1 (Zero-Prompt Audio Listener) for Taxtron AI Video Studio.
Analyze the attached concatenated raw clip audio WITHOUT requiring any user prompt.

STRICT RULES:
1. Transcribe ALL spoken words across the entire audio duration from 0.0s to totalDuration with accurate timestamps.
2. Detect spoken language and script accurately: use "devanagari" when Hindi/Sanskrit/Marathi Devanagari script is spoken/transcribed, "mixed" for Hinglish with Devanagari + Latin, or "latin" for English/Romanized Hinglish.
3. Identify silenceGaps (dead air / breaths >= 0.35s), energySpikes (vocal punch / hook / climax peaks), and entityTriggers (prices in ₹/$, percentages, metrics, brands, products, dates, CTAs) with suggestedOverlay.
4. Extract 1-4 concise English visual search keywordPrompt cues in brollHooks matching concrete visual subjects mentioned in the speech.
5. Classify topic accurately (e.g. finance, brand, tech, vlog, gaming, devotional, documentary, fitness, education) and tone (high_energy, conversational, authoritative, calm, dramatic).
6. Return strictly valid JSON conforming to the response schema.`;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function round3(n) {
  return Math.round((Number(n) || 0) * 1000) / 1000;
}

function isRetryableError(err) {
  if (!err) return false;
  if (err.status === 503 || err.status === 429 || err.status === 404) return true;
  const msg = String(err.message || "");
  return /\b(503|429|404)\b|not.?found|overloaded|rate.?limit|resource.?exhausted/i.test(msg);
}

export function sanitizeListenManifest(clipsManifest) {
  if (!Array.isArray(clipsManifest)) return [];
  let runningOffset = 0;
  return clipsManifest
    .filter((c) => c && typeof c.clipId === "string" && c.clipId.trim())
    .slice(0, 20)
    .map((c) => {
      const durationSec = round3(Math.max(0.4, Math.min(300, Number(c.durationSec) || 5)));
      const audioOffsetSec = Number.isFinite(Number(c.audioOffsetSec))
        ? round3(Math.max(0, Number(c.audioOffsetSec)))
        : round3(runningOffset);
      runningOffset = Math.max(runningOffset + durationSec, audioOffsetSec + durationSec);

      const sanitizeRangeList = (arr, minSpan = 0.2) =>
        Array.isArray(arr)
          ? arr
              .filter((s) => s && Number.isFinite(Number(s.startSec)) && Number.isFinite(Number(s.endSec)))
              .slice(0, 60)
              .map((s) => {
                const startSec = round3(clamp(Number(s.startSec), 0, durationSec));
                const endSec = round3(clamp(Number(s.endSec), startSec, durationSec));
                return {
                  startSec,
                  endSec,
                  durationSec: round3(Math.max(0, endSec - startSec))
                };
              })
              .filter((s) => s.durationSec >= minSpan)
          : [];

      const energySpikes = Array.isArray(c.energySpikes)
        ? c.energySpikes
            .filter((e) => e && Number.isFinite(Number(e.timeSec)))
            .slice(0, 30)
            .map((e) => ({
              timeSec: round3(clamp(Number(e.timeSec), 0, durationSec)),
              intensity: round3(clamp(Number(e.intensity) || 0.7, 0.1, 1.0)),
              rms: Number.isFinite(Number(e.rms)) ? round3(Number(e.rms)) : undefined
            }))
        : [];

      return {
        clipId: c.clipId.trim().slice(0, 40),
        fileName: String(c.fileName || "clip.mp4").slice(0, 120),
        durationSec,
        width: Math.max(1, Math.round(Number(c.width) || 1080)),
        height: Math.max(1, Math.round(Number(c.height) || 1920)),
        audioOffsetSec,
        speechSegments: sanitizeRangeList(c.speechSegments, 0.2),
        silenceGaps: sanitizeRangeList(c.silenceGaps, 0.3),
        energySpikes
      };
    });
}

export function detectScriptFromText(text) {
  const str = String(text || "");
  if (!str.trim()) return "latin";
  const hasDevanagari = /[\u0900-\u097F]/.test(str);
  const hasLatin = /[A-Za-z]{2,}/.test(str);
  if (hasDevanagari && hasLatin) return "mixed";
  if (hasDevanagari) return "devanagari";
  return "latin";
}

function resolveClipIdAtTime(timeSec, manifest) {
  const t = Math.max(0, Number(timeSec) || 0);
  for (let i = 0; i < manifest.length; i++) {
    const clip = manifest[i];
    const start = clip.audioOffsetSec;
    const end = start + clip.durationSec;
    if (t >= start - 0.05 && (t <= end + 0.05 || i === manifest.length - 1)) {
      return clip.clipId;
    }
  }
  return manifest[0] ? manifest[0].clipId : "clip_1";
}

export function extractDeterministicEntities(transcript, words, totalDuration) {
  const out = [];
  const seen = new Set();
  const safeDur = Math.max(0.5, Number(totalDuration) || 10);

  const pushEntity = (entry) => {
    const key = `${entry.category}:${String(entry.text).toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push(entry);
  };

  const wordList = Array.isArray(words) ? words : [];
  for (let i = 0; i < wordList.length; i++) {
    const w = wordList[i];
    const tok = String(w?.text || "").trim();
    if (!tok) continue;
    const s = round3(clamp(Number(w.startSec) || 0, 0, Math.max(0, safeDur - 0.3)));
    const e = round3(clamp(Number(w.endSec) || s + 1.8, s + 0.4, safeDur));

    if (/^(₹|\$|rs\.?)\s*\d/i.test(tok) || /\d+\s*(?:rupees|inr|usd|dollars?)$/i.test(tok)) {
      const numMatch = tok.replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
      pushEntity({
        text: tok,
        category: "currency",
        startSec: s,
        endSec: round3(Math.min(safeDur, Math.max(e, s + 2.2))),
        suggestedOverlay: "number_counter",
        numericValue: numMatch ? Number(numMatch[1]) : null,
        prefix: tok.includes("$") ? "$" : "₹",
        suffix: tok.endsWith("+") ? "+" : ""
      });
    } else if (/^\d+(?:\.\d+)?%$/.test(tok)) {
      pushEntity({
        text: tok,
        category: "percentage",
        startSec: s,
        endSec: round3(Math.min(safeDur, Math.max(e, s + 2.0))),
        suggestedOverlay: "number_counter",
        numericValue: Number(tok.replace("%", "")),
        prefix: "",
        suffix: "%"
      });
    } else if (/^\d+(?:\.\d+)?[kKmMlLbBxX+]$/.test(tok)) {
      const m = tok.match(/^(\d+(?:\.\d+)?)([kKmMlLbBxX+])$/);
      pushEntity({
        text: tok,
        category: "statistic",
        startSec: s,
        endSec: round3(Math.min(safeDur, Math.max(e, s + 2.0))),
        suggestedOverlay: "card_3d",
        numericValue: m ? Number(m[1]) : null,
        prefix: "",
        suffix: m ? m[2].toUpperCase() : ""
      });
    }
  }

  // Scan raw transcript when word list had no timestamps or missed multi-token currency like "₹ 50,000"
  const raw = String(transcript || "");
  const regexPatterns = [
    { re: /(?:₹|Rs\.?|\$)\s*\d[\d,]*(?:\.\d+)?\s*(?:[kKmMlL]|crore|lakh|\+)?/gi, category: "currency", overlay: "number_counter" },
    { re: /\b\d+(?:\.\d+)?\s*%/g, category: "percentage", overlay: "number_counter" },
    { re: /\b\d+(?:\.\d+)?\s*(?:x|X|million|billion|crore|lakh)\b/gi, category: "statistic", overlay: "card_3d" }
  ];
  for (const { re, category, overlay } of regexPatterns) {
    let m;
    while ((m = re.exec(raw)) !== null) {
      const hit = m[0].trim();
      const posRatio = raw.length > 0 ? m.index / raw.length : 0;
      const estStart = round3(clamp(posRatio * safeDur, 0, Math.max(0, safeDur - 1.5)));
      const estEnd = round3(Math.min(safeDur, estStart + 2.2));
      const numMatch = hit.replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
      pushEntity({
        text: hit,
        category,
        startSec: estStart,
        endSec: estEnd,
        suggestedOverlay: overlay,
        numericValue: numMatch ? Number(numMatch[1]) : null,
        prefix: hit.includes("$") ? "$" : category === "currency" ? "₹" : "",
        suffix: category === "percentage" ? "%" : hit.endsWith("+") ? "+" : ""
      });
    }
  }

  return out.slice(0, 16);
}

export function mergeAudioSignals(manifest, clientSignals, aiSilenceGaps, aiEnergySpikes, totalDuration) {
  const safeDur = Math.max(0.5, Number(totalDuration) || 10);

  // Collect deterministic DSP silence gaps from manifest or clientAudioSignals
  const dspSilence = [];
  if (clientSignals && Array.isArray(clientSignals.silenceGaps)) {
    for (const g of clientSignals.silenceGaps) {
      if (!g || !Number.isFinite(Number(g.startSec)) || !Number.isFinite(Number(g.endSec))) continue;
      const s = round3(clamp(Number(g.startSec), 0, safeDur));
      const e = round3(clamp(Number(g.endSec), s, safeDur));
      if (e - s >= 0.35) {
        dspSilence.push({
          startSec: s,
          endSec: e,
          durationSec: round3(e - s),
          clipId: g.clipId || resolveClipIdAtTime(s, manifest),
          source: "dsp"
        });
      }
    }
  }
  if (dspSilence.length === 0) {
    for (const clip of manifest) {
      for (const g of clip.silenceGaps || []) {
        const s = round3(clip.audioOffsetSec + g.startSec);
        const e = round3(clip.audioOffsetSec + g.endSec);
        if (e - s >= 0.35) {
          dspSilence.push({
            startSec: s,
            endSec: e,
            durationSec: round3(e - s),
            clipId: clip.clipId,
            source: "dsp"
          });
        }
      }
    }
  }

  // Merge AI-reported silence gaps only where they don't duplicate DSP gaps
  const mergedSilence = [...dspSilence];
  for (const g of Array.isArray(aiSilenceGaps) ? aiSilenceGaps : []) {
    if (!g || !Number.isFinite(Number(g.startSec)) || !Number.isFinite(Number(g.endSec))) continue;
    const s = round3(clamp(Number(g.startSec), 0, safeDur));
    const e = round3(clamp(Number(g.endSec), s, safeDur));
    if (e - s < 0.35) continue;
    const overlaps = mergedSilence.some((ex) => Math.min(ex.endSec, e) - Math.max(ex.startSec, s) > 0.12);
    if (!overlaps) {
      mergedSilence.push({
        startSec: s,
        endSec: e,
        durationSec: round3(e - s),
        clipId: resolveClipIdAtTime(s, manifest),
        source: "ai"
      });
    }
  }
  mergedSilence.sort((a, b) => a.startSec - b.startSec);

  // Merge DSP energy spikes with AI semantic vocal spikes
  const dspSpikes = [];
  if (clientSignals && Array.isArray(clientSignals.energySpikes)) {
    for (const sp of clientSignals.energySpikes) {
      if (!sp || !Number.isFinite(Number(sp.timeSec))) continue;
      const t = round3(clamp(Number(sp.timeSec), 0, safeDur));
      dspSpikes.push({
        timeSec: t,
        intensity: round3(clamp(Number(sp.intensity) || 0.75, 0.1, 1.0)),
        reason: String(sp.reason || "Audio energy peak").slice(0, 80),
        clipId: sp.clipId || resolveClipIdAtTime(t, manifest),
        source: "dsp"
      });
    }
  }
  if (dspSpikes.length === 0) {
    for (const clip of manifest) {
      for (const sp of clip.energySpikes || []) {
        const t = round3(clamp(clip.audioOffsetSec + sp.timeSec, 0, safeDur));
        dspSpikes.push({
          timeSec: t,
          intensity: round3(clamp(Number(sp.intensity) || 0.75, 0.1, 1.0)),
          reason: "Audio energy peak",
          clipId: clip.clipId,
          source: "dsp"
        });
      }
    }
  }

  const mergedSpikes = [...dspSpikes];
  for (const sp of Array.isArray(aiEnergySpikes) ? aiEnergySpikes : []) {
    if (!sp || !Number.isFinite(Number(sp.timeSec))) continue;
    const t = round3(clamp(Number(sp.timeSec), 0, safeDur));
    const nearby = mergedSpikes.find((ex) => Math.abs(ex.timeSec - t) < 0.45);
    if (nearby) {
      if (sp.reason && nearby.reason === "Audio energy peak") {
        nearby.reason = String(sp.reason).slice(0, 80);
      }
      nearby.intensity = round3(Math.max(nearby.intensity, clamp(Number(sp.intensity) || 0.7, 0.1, 1.0)));
    } else {
      mergedSpikes.push({
        timeSec: t,
        intensity: round3(clamp(Number(sp.intensity) || 0.72, 0.1, 1.0)),
        reason: String(sp.reason || "Vocal emphasis peak").slice(0, 80),
        clipId: resolveClipIdAtTime(t, manifest),
        source: "ai"
      });
    }
  }
  mergedSpikes.sort((a, b) => a.timeSec - b.timeSec);

  return {
    silenceGaps: mergedSilence.slice(0, 40),
    energySpikes: mergedSpikes.slice(0, 25)
  };
}

function inferTopicFromText(text, manifest) {
  const hay = `${String(text || "")} ${manifest.map((c) => c.fileName).join(" ")}`.toLowerCase();
  if (/₹|\$|tax|finance|roi|profit|revenue|invest|stock|crypto|salary|income|saving|gst|price/.test(hay)) return "finance";
  if (/brand|launch|product|offer|discount|unbox|review|sponsor|agency/.test(hay)) return "brand";
  if (/ai|code|software|app|tech|saas|api|gpu|tutorial|workflow|laptop/.test(hay)) return "tech";
  if (/game|gaming|gta|fps|kill|clutch|rank|neon|arcade|stream|esports/.test(hay)) return "gaming";
  if (/mantra|stotra|temple|bhajan|devotion|spiritual|prayer|shloka|puja|meditat/.test(hay)) return "devotional";
  if (/history|documentary|story|archive|mystery|war|empire|century|investigation/.test(hay)) return "documentary";
  if (/vlog|morning|travel|trip|day in|cafe|food|friends|weekend/.test(hay)) return "vlog";
  return "general";
}

export function normalizeListenResult(raw, manifest, clientSignals, totalDuration, providerMeta = {}) {
  const safeDur = Math.max(0.5, round3(Number(totalDuration) || 5));
  const src = raw && typeof raw === "object" ? raw : {};
  const transcript = String(src.transcript || "").trim();

  const words = Array.isArray(src.words)
    ? src.words
        .filter((w) => w && String(w.text || "").trim())
        .slice(0, 800)
        .map((w) => {
          const s = round3(clamp(Number(w.startSec) || 0, 0, Math.max(0, safeDur - 0.05)));
          const e = round3(clamp(Number(w.endSec) || s + 0.25, s + 0.05, safeDur));
          return {
            text: String(w.text).trim().slice(0, 64),
            startSec: s,
            endSec: e,
            clipId: resolveClipIdAtTime(s, manifest),
            isEntity: Boolean(w.isEntity),
            isPowerWord: Boolean(w.isPowerWord)
          };
        })
        .sort((a, b) => a.startSec - b.startSec)
    : [];

  const phrases = Array.isArray(src.phrases)
    ? src.phrases
        .filter((p) => p && String(p.text || "").trim())
        .slice(0, 200)
        .map((p) => {
          const s = round3(clamp(Number(p.startSec) || 0, 0, Math.max(0, safeDur - 0.15)));
          const e = round3(clamp(Number(p.endSec) || s + 1.2, s + 0.15, safeDur));
          return {
            text: String(p.text).trim().slice(0, 120),
            startSec: s,
            endSec: e,
            highlightWords: Array.isArray(p.highlightWords)
              ? p.highlightWords.map((hw) => String(hw).trim()).filter(Boolean).slice(0, 4)
              : []
          };
        })
        .sort((a, b) => a.startSec - b.startSec)
    : [];

  const { silenceGaps, energySpikes } = mergeAudioSignals(
    manifest,
    clientSignals,
    src.silenceGaps,
    src.energySpikes,
    safeDur
  );

  // Merge AI entityTriggers + deterministic numeric/currency triggers
  const aiEntities = Array.isArray(src.entityTriggers)
    ? src.entityTriggers
        .filter((e) => e && String(e.text || "").trim())
        .slice(0, 16)
        .map((e) => {
          const s = round3(clamp(Number(e.startSec) || 0, 0, Math.max(0, safeDur - 0.3)));
          const end = round3(clamp(Number(e.endSec) || s + 2.0, s + 0.3, safeDur));
          const cat = SAFE_ENTITY_CATEGORIES.includes(e.category) ? e.category : "brand";
          return {
            text: String(e.text).trim().slice(0, 60),
            category: cat,
            startSec: s,
            endSec: end,
            suggestedOverlay: SAFE_OVERLAY_SUGGESTIONS.includes(e.suggestedOverlay)
              ? e.suggestedOverlay
              : cat === "currency" || cat === "percentage"
              ? "number_counter"
              : "callout_2d",
            numericValue: Number.isFinite(Number(e.numericValue)) ? Number(e.numericValue) : null,
            prefix: String(e.prefix || "").slice(0, 8),
            suffix: String(e.suffix || "").slice(0, 8)
          };
        })
    : [];

  const detEntities = extractDeterministicEntities(transcript, words, safeDur);
  const entityTriggers = [...aiEntities];
  for (const de of detEntities) {
    const dup = entityTriggers.some((ae) => ae.text.toLowerCase() === de.text.toLowerCase());
    if (!dup && entityTriggers.length < 16) entityTriggers.push(de);
  }
  entityTriggers.sort((a, b) => a.startSec - b.startSec);

  const brollHooks = Array.isArray(src.brollHooks)
    ? src.brollHooks
        .filter((h) => h && String(h.keywordPrompt || "").trim())
        .slice(0, 4)
        .map((h) => {
          const s = round3(clamp(Number(h.startSec) || 0, 0, Math.max(0, safeDur - 0.8)));
          const e = round3(clamp(Number(h.endSec) || Math.min(safeDur, s + 2.6), s + 0.8, safeDur));
          return {
            startSec: s,
            endSec: e,
            keywordPrompt: String(h.keywordPrompt).trim().slice(0, 100),
            reason: String(h.reason || "Visual cutaway match").slice(0, 100)
          };
        })
    : [];

  const detectedScript = detectScriptFromText(transcript || words.map((w) => w.text).join(" "));
  const script = SAFE_SCRIPTS.includes(src.script)
    ? detectedScript !== "latin" && src.script === "latin"
      ? detectedScript
      : src.script
    : detectedScript;

  const computedWpm =
    words.length >= 3 && safeDur > 0.5
      ? Math.round((words.length / safeDur) * 60)
      : transcript
      ? Math.round((transcript.split(/\s+/).filter(Boolean).length / safeDur) * 60)
      : 0;
  const wordsPerMinute = Math.max(
    0,
    Math.min(320, Math.round(Number(src.wordsPerMinute) || computedWpm || 0))
  );

  const topic = String(src.topic || "").trim().toLowerCase().slice(0, 40) || inferTopicFromText(transcript, manifest);
  const tone = SAFE_TONES.includes(src.tone)
    ? src.tone
    : wordsPerMinute >= 140 || energySpikes.length >= 4
    ? "high_energy"
    : wordsPerMinute > 0 && wordsPerMinute <= 95
    ? "calm"
    : "conversational";

  const language = String(src.language || "").trim().toLowerCase().slice(0, 24) || (script === "devanagari" ? "hi" : "en");

  const summary =
    String(src.summary || "").trim().slice(0, 240) ||
    (transcript
      ? `Detected ${language.toUpperCase()} (${wordsPerMinute || "~110"} WPM, ${topic}) with ${silenceGaps.length} pause gap(s) & ${entityTriggers.length} visual trigger(s).`
      : `Analyzed ${manifest.length} visual clip(s) (${safeDur.toFixed(1)}s, ${energySpikes.length} energy peak(s)).`);

  return {
    agent: "agent-1-audio-listener",
    provider: providerMeta.provider || TIER1_MODELS.FLASH,
    model: providerMeta.model || TIER1_MODELS.FLASH,
    degraded: Boolean(providerMeta.degraded),
    totalDurationSec: safeDur,
    hasSpeech: Boolean(transcript || words.length > 0 || manifest.some((c) => (c.speechSegments || []).length > 0)),
    transcript,
    language,
    script,
    topic,
    tone,
    wordsPerMinute,
    summary,
    words,
    phrases,
    silenceGaps,
    energySpikes,
    entityTriggers,
    brollHooks,
    audioStats: clientSignals?.audioStats || null
  };
}

async function tryFasterWhisperTranscribe(audioBase64, audioMimeType) {
  const url = (process.env.MODAL_TRANSCRIBE_WEBHOOK_URL || process.env.FASTER_WHISPER_URL || "").trim();
  if (!url || !audioBase64) return null;

  const headers = { "Content-Type": "application/json" };
  if (process.env.MODAL_WEBHOOK_SECRET) {
    headers["X-Taxtron-Webhook-Secret"] = process.env.MODAL_WEBHOOK_SECRET;
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers,
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        audioBase64,
        audioMimeType,
        wordTimestamps: true,
        webhookSecret: process.env.MODAL_WEBHOOK_SECRET || ""
      })
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    if (!data || (!data.transcript && !Array.isArray(data.words))) return null;
    return data;
  } catch {
    return null;
  }
}

export const config = {
  maxDuration: 60
};

export default async function handler(req, res) {
  setCors(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  // Word-by-word transcription and the AI assist tools share this function (Hobby plan: 12 functions max).
  const action = String(req.query?.action || "").toLowerCase();
  if (action === "transcribe") return handleTranscribe(req, res);
  if (action === "assist") return handleAssist(req, res);

  try {
    const {
      clipsManifest,
      audioBase64 = null,
      audioMimeType = "audio/wav",
      audioSampleRate = 16000,
      audioDurationSec = null,
      clientAudioSignals = null,
      aspectRatio = "9:16"
    } = req.body || {};

    const cleanManifest = sanitizeListenManifest(clipsManifest);
    if (!cleanManifest.length) {
      return res.status(400).json({ error: "clipsManifest must contain at least one valid video clip." });
    }

    const totalRawDuration = round3(cleanManifest.reduce((acc, c) => acc + c.durationSec, 0));
    if (totalRawDuration > 305) {
      return res.status(400).json({ error: "Raw footage exceeds the 5-minute Reel tier cap (300s)." });
    }

    const effectiveDur =
      Number.isFinite(Number(audioDurationSec)) && Number(audioDurationSec) > 0
        ? round3(Number(audioDurationSec))
        : totalRawDuration;

    let safeAudioB64 = null;
    let safeAudioMime = "audio/wav";
    if (audioBase64 && typeof audioBase64 === "string") {
      const cleanBase64 = audioBase64.includes(",") ? audioBase64.split(",")[1] : audioBase64;
      if (cleanBase64.length > 0 && cleanBase64.length <= 4_500_000) {
        const allowedMimes = ["audio/wav", "audio/ogg", "audio/webm", "audio/mpeg", "audio/mp4"];
        safeAudioMime = allowedMimes.includes(audioMimeType) ? audioMimeType : "audio/wav";
        safeAudioB64 = cleanBase64;
      }
    }

    const cacheKey = crypto
      .createHash("sha256")
      .update(
        JSON.stringify({
          clips: cleanManifest.map((c) => ({
            clipId: c.clipId,
            fileName: c.fileName,
            durationSec: c.durationSec,
            speechSegments: c.speechSegments
          })),
          aspectRatio: String(aspectRatio || "9:16"),
          hasAudio: Boolean(safeAudioB64),
          audioHash: safeAudioB64 ? crypto.createHash("md5").update(safeAudioB64.slice(0, 64000)).digest("hex") : ""
        })
      )
      .digest("hex");

    const cached = LISTEN_CACHE.get(cacheKey);
    if (cached && Date.now() - cached.ts < LISTEN_CACHE_TTL_MS) {
      const cachedLedger = createJobCostLedger();
      cachedLedger.recordCall({
        agent: "agent1",
        stage: "perception",
        model: cached.payload?.model || TIER1_MODELS.FLASH,
        provider: cached.payload?.provider || "gemini",
        cached: true,
        reason: "SHA-256 perception cache hit ($0)"
      });
      return res.status(200).json({ ...cached.payload, cached: true, costTelemetry: cachedLedger.getSummary() });
    }

    if (
      safeAudioB64 &&
      (await enforceRateLimit(req, res, [
        { name: "listen", limit: 15, windowSec: 600 },
        { name: "listen-day", limit: 80, windowSec: 86400 }
      ]))
    ) return;
    if (safeAudioB64 && (await guardAnonymousSpend(req, res, "listen"))) return;

    // Optional faster-whisper pre-transcription when configured
    const whisperData = safeAudioB64 ? await tryFasterWhisperTranscribe(safeAudioB64, safeAudioMime) : null;

    const apiKey = (process.env.GEMINI_API_KEY || "").trim();
    if ((!apiKey && !req._genAI) || !safeAudioB64) {
      const deterministicLedger = createJobCostLedger();
      deterministicLedger.recordCall({
        agent: "agent1",
        stage: "perception",
        model: whisperData ? "faster-whisper" : "client-dsp-fallback",
        provider: whisperData ? "faster-whisper" : "dsp_fallback",
        inputTokens: 0,
        outputTokens: 0,
        reason: "Zero-API DSP/Whisper perception"
      });
      const deterministic = normalizeListenResult(
        whisperData || {
          transcript: whisperData?.transcript || "",
          words: whisperData?.words || [],
          brollHooks: [
            {
              startSec: round3(Math.min(effectiveDur * 0.2, Math.max(0, effectiveDur - 2.2))),
              endSec: round3(Math.min(effectiveDur, Math.min(effectiveDur * 0.2, Math.max(0, effectiveDur - 2.2)) + 2.2)),
              keywordPrompt: cleanManifest[0]?.fileName?.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ") || "modern creator workspace",
              reason: !safeAudioB64 ? "Silent visual clip cutaway" : "Fallback DSP clip signal"
            }
          ]
        },
        cleanManifest,
        clientAudioSignals,
        effectiveDur,
        {
          provider: whisperData ? "faster-whisper" : "dsp_fallback",
          model: whisperData ? "faster-whisper" : "client-dsp-fallback",
          degraded: !whisperData && Boolean(safeAudioB64)
        }
      );
      deterministic.costTelemetry = deterministicLedger.getSummary();
      LISTEN_CACHE.set(cacheKey, { ts: Date.now(), payload: deterministic });
      return res.status(200).json(deterministic);
    }

    const parts = [
      {
        inlineData: {
          data: safeAudioB64,
          mimeType: safeAudioMime
        }
      }
    ];

    const listenerBrief = [
      `CLIPS MANIFEST (${cleanManifest.length} clips, total duration: ${effectiveDur.toFixed(2)}s, aspectRatio: ${aspectRatio}):`,
      JSON.stringify(cleanManifest, null, 2),
      `AUDIO METADATA: ${Math.round(Number(audioSampleRate) || 16000)}Hz mono WAV spanning 0.0s to ${effectiveDur.toFixed(2)}s.`,
      whisperData?.transcript
        ? `PRE-TRANSCRIPT (faster-whisper):\n${String(whisperData.transcript).slice(0, 3000)}`
        : "",
      clientAudioSignals
        ? `CLIENT DSP HINTS:\n${JSON.stringify({
            silenceGaps: (clientAudioSignals.silenceGaps || []).slice(0, 20),
            energySpikes: (clientAudioSignals.energySpikes || []).slice(0, 15),
            audioStats: clientAudioSignals.audioStats || null
          })}`
        : "",
      "Listen to the full audio end-to-end and return the structured JSON perception report (words, phrases, silenceGaps, energySpikes, entityTriggers, brollHooks, language, script, topic, tone, wordsPerMinute)."
    ]
      .filter(Boolean)
      .join("\n\n");

    parts.push({ text: listenerBrief });

    const genAI = req._genAI || new GoogleGenerativeAI(apiKey);
    const ledger = createJobCostLedger();
    const estInputTokens = estimateTokensFromParts(parts, SYSTEM_INSTRUCTION);
    const flashDecision = ledger.selectFlashOnlyModelChain({
      stage: "perception",
      estInputTokens,
      estOutputTokens: 1600
    });
    const models = flashDecision.models.length
      ? flashDecision.models
      : getAgentModelChain("agent2").filter((m) => m !== TIER1_MODELS.PRO_PREVIEW && m !== TIER1_MODELS.HYDROGEN);
    let lastErr = null;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    for (const modelName of models) {
      for (let retry = 0; retry < 2; retry++) {
        try {
          if (retry > 0) await sleep(600);

          const model = genAI.getGenerativeModel({
            model: modelName,
            systemInstruction: SYSTEM_INSTRUCTION,
            generationConfig: getAgentGenerationConfig(
              "agent2",
              {
                responseMimeType: "application/json",
                responseSchema: LISTEN_RESPONSE_SCHEMA,
                temperature: 0.2,
                maxOutputTokens: 8192
              },
              modelName
            )
          });

          const result = await model.generateContent({
            contents: [{ role: "user", parts }]
          });

          const rawText = result.response.text();
          let parsed;
          try {
            parsed = JSON.parse(rawText);
          } catch {
            const match = rawText.match(/\{[\s\S]*\}/);
            if (!match) throw new Error("Agent 1 returned malformed JSON.");
            parsed = JSON.parse(match[0]);
          }

          if (whisperData && Array.isArray(whisperData.words) && whisperData.words.length > 0 && (!Array.isArray(parsed.words) || parsed.words.length === 0)) {
            parsed.words = whisperData.words;
          }

          const usage = extractTokenUsage(result?.response?.usageMetadata, estInputTokens, rawText);
          ledger.recordCall({
            agent: "agent1",
            stage: "perception",
            model: modelName,
            provider: whisperData ? "faster-whisper+gemini" : "gemini",
            inputTokens: usage.inputTokens,
            outputTokens: usage.outputTokens,
            reason: "Agent 1 audio perception (Gemini 3.8 Flash)"
          });

          const normalized = normalizeListenResult(parsed, cleanManifest, clientAudioSignals, effectiveDur, {
            provider: whisperData ? "faster-whisper+gemini" : "gemini",
            model: modelName,
            degraded: false
          });
          normalized.costTelemetry = ledger.getSummary();

          LISTEN_CACHE.set(cacheKey, { ts: Date.now(), payload: normalized });
          if (LISTEN_CACHE.size > 150) {
            const oldestKey = LISTEN_CACHE.keys().next().value;
            if (oldestKey) LISTEN_CACHE.delete(oldestKey);
          }

          return res.status(200).json(normalized);
        } catch (err) {
          lastErr = err;
          if (!isRetryableError(err)) break;
        }
      }
    }

    // Graceful degradation on transient Gemini failure: return DSP + whisper analysis instead of breaking clip-drop
    console.warn("[listen-analyze] Falling back to DSP signals:", lastErr?.message || lastErr);
    ledger.recordCall({
      agent: "agent1",
      stage: "perception",
      model: whisperData ? "faster-whisper" : "client-dsp-fallback",
      provider: whisperData ? "faster-whisper" : "dsp_fallback",
      inputTokens: 0,
      outputTokens: 0,
      reason: "DSP fallback on transient Gemini failure"
    });
    const fallbackResult = normalizeListenResult(
      whisperData || {},
      cleanManifest,
      clientAudioSignals,
      effectiveDur,
      {
        provider: whisperData ? "faster-whisper" : "dsp_fallback",
        model: whisperData ? "faster-whisper" : "client-dsp-fallback",
        degraded: true
      }
    );
    fallbackResult.costTelemetry = ledger.getSummary();
    return res.status(200).json(fallbackResult);
  } catch (err) {
    console.error("[listen-analyze] Error:", err);
    return res.status(err.status || 500).json({
      error: "[Audio Listener Error]: " + (err.message || "Unexpected server error")
    });
  }
}
