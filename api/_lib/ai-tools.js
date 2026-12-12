/**
 * Belvoid AI tools: word-by-word transcription, best-clip finder, smart reframe.
 * Lives in `api/_lib/` (helper, not its own serverless function: the Hobby plan allows 12).
 * Served through `api/listen-analyze.js` (`?action=transcribe` / `?action=assist`), with the
 * friendly paths `/api/transcribe` and `/api/ai-assist` set up as rewrites in `vercel.json`.
 *
 * Every action needs a verified sign-in, reserves its credits first and refunds them in full
 * if the AI call fails. Prices live in AI_TOOL_PRICES and are shown on every button in the app.
 */
import crypto from "node:crypto";
import { SchemaType } from "@google/generative-ai";
import { TIER1_MODELS } from "../../lib/gemini-models.js";
import { callGeminiJson, callAnthropicJson, DEFAULT_CLAUDE_SONNET_MODEL } from "./ai-router.js";
import { getAdminDb, resolveVerifiedUid } from "./firebase-admin.js";
import { enforceRateLimit } from "./security.js";
import { billAction, billingFields, meter, aiChoice } from "./ai-billing.js";
import { priceTable } from "../../edit/ai-prices.js";
import { plansPayload } from "./byok-pass.js";
import {
  SCRIPT_RULES,
  transcribeSystemPrompt,
  transcribeUserText,
  transcribeMaxTokens,
  sanitizeChunkWords,
  HIGHLIGHTS_SYSTEM,
  sanitizeSentenceInput,
  highlightsOptions,
  highlightsUserPrompt,
  REFRAME_SYSTEM,
  reframeAsk,
  REFRAME_CLAUDE_FORMAT,
  sanitizeFrames,
  framesToPoints
} from "../../edit/ai-task-specs.js";

export { SCRIPT_RULES, transcribeSystemPrompt, sanitizeChunkWords, sanitizeSentenceInput, framesToPoints };
import { handleCopilot, COPILOT_MODES } from "./copilot.js";
import { runWithFallback, providerKey, describeFallbacks } from "./ai-fallback.js";
import { splitAudio } from "./audio-split.js";
import {
  VOICE_PRICES,
  voiceoverCost,
  voiceOptions,
  parseVoiceoverInput,
  parseTranslateInput,
  parseScriptInput,
  runVoiceover,
  runTranslate,
  runVoiceScript,
  sarvamChatJson,
  sarvamTranscribe
} from "./voice-tools.js";

export const AI_TOOL_PRICES = Object.freeze({
  transcribePerMin: 1,
  highlightsPer20Min: 3,
  reframePerBatch: 1
});

const MAX_AUDIO_B64 = 4_300_000; // keeps the request under Vercel's 4.5 MB body limit
const MAX_CHUNK_SEC = 185;
const TRANSCRIBE_CACHE = globalThis.__BELVOID_TRANSCRIBE_CACHE__ || new Map();
globalThis.__BELVOID_TRANSCRIBE_CACHE__ = TRANSCRIBE_CACHE;

/** Credits for one audio chunk (the 2 s overlap between chunks is free). Mirrors desktop/transcript-core.js. */
/** Seconds a transcription is billed for: the claimed length, never less than the bytes prove. */
export function transcribeBillSec(claimed, base64Len) {
  const c = Math.max(0, Number(claimed) || 0);
  if (!(c > 0)) return 0;
  return Math.max(c, Math.min(MAX_CHUNK_SEC, Math.floor((Number(base64Len) * 3) / 4 / 48000)));
}

export function transcribeChunkCost(durSec) {
  return Math.max(1, Math.ceil((Math.max(0, Number(durSec) || 0) - 2.5) / 60)) * AI_TOOL_PRICES.transcribePerMin;
}

export function highlightsCost(totalSec) {
  return Math.max(1, Math.ceil((Math.max(0, Number(totalSec) || 0)) / 1200)) * AI_TOOL_PRICES.highlightsPer20Min;
}

function httpError(status, message, extra = {}) {
  const err = new Error(message);
  err.status = status;
  err.statusCode = status;
  Object.assign(err, extra);
  return err;
}

function sendError(res, err) {
  const status = Number(err?.statusCode || err?.status) || 500;
  const body = { error: plainAiError(err, status) };
  if (status === 402 && err?.code === "AI_BALANCE_LOW") {
    body.code = "AI_BALANCE_LOW";
    body.neededInr = err.neededInr;
    body.balanceInr = err.balanceInr;
  } else if (status === 402) {
    body.code = "INSUFFICIENT_CREDITS";
    body.required = err.required;
    body.balance = err.balance;
  }
  return res.status(status).json(body);
}

export function plainAiError(err, status = 500) {
  if (status === 401) return "Please sign in to use this AI tool.";
  if (status === 402 && err?.code === "AI_BALANCE_LOW") return String(err.message);
  if (status === 402) return `Not enough credits: this needs ${err?.required ?? "more"} credits and you have ${err?.balance ?? 0}.`;
  if (status === 400 || status === 413) return String(err?.message || "That request was not valid.");
  if (status === 409) return String(err?.message || "Please try again.");
  return "The AI service is busy right now. Nothing was charged. Please try again in a minute.";
}

async function requireUser(req) {
  const { uid } = await resolveVerifiedUid(req);
  if (!uid) throw httpError(401, "Please sign in to use this AI tool.");
  const db = await getAdminDb(req);
  if (!db) throw httpError(503, "Credits service is not configured.");
  return { uid, db };
}

function cleanRunId(raw, prefix) {
  const id = String(raw || "").replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 100);
  return `${prefix}_${id || `${Date.now().toString(36)}${crypto.randomBytes(3).toString("hex")}`}`;
}

// ---------------------------------------------------------------- transcription

const TRANSCRIBE_SCHEMA = {
  type: SchemaType.OBJECT,
  properties: {
    language: { type: SchemaType.STRING, description: "Main spoken language code: en, hi, hinglish, mr, ta, te, bn, gu, pa, or multi." },
    words: {
      type: SchemaType.ARRAY,
      description: "Every spoken word in order with start and end times in seconds from the start of this audio.",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          t: { type: SchemaType.STRING, description: "The word exactly as spoken (attach punctuation to the word before it)." },
          s: { type: SchemaType.NUMBER, description: "Start time in seconds, 2 decimals." },
          e: { type: SchemaType.NUMBER, description: "End time in seconds, 2 decimals." }
        },
        required: ["t", "s", "e"]
      }
    }
  },
  required: ["language", "words"]
};

export async function handleTranscribe(req, res) {
  const body = req.body || {};
  const audio = String(body.audioBase64 || "").replace(/^data:[^,]+,/, "");
  const mime = ["audio/mpeg", "audio/mp3", "audio/wav", "audio/webm", "audio/ogg", "audio/mp4"].includes(body.audioMimeType) ? body.audioMimeType : "audio/mpeg";
  // The app says how long the piece is; the bytes set a floor (no real format carries a second of
  // audio in more than 48 kB), so a short claimed length can't buy a long transcription cheaply.
  const durSec = transcribeBillSec(body.durationSec, audio.length);
  const scriptPref = ["auto", "latin", "devanagari"].includes(body.scriptPref) ? body.scriptPref : "auto";
  const vocab = String(body.vocabulary || "").replace(/[\r\n]+/g, ", ").slice(0, 300);

  try {
    if (!audio) throw httpError(400, "No audio was sent.");
    if (audio.length > MAX_AUDIO_B64) throw httpError(413, "This audio piece is too large. Please update Belvoid Studio and try again.");
    if (!(durSec > 0) || durSec > MAX_CHUNK_SEC) throw httpError(400, "Audio pieces must be between 0 and 3 minutes long.");

    const { uid, db } = await requireUser(req);
    if (
      await enforceRateLimit(req, res, [
        { name: "transcribe-user", key: `uid:${uid}`, limit: 90, windowSec: 600 },
        { name: "transcribe-user-day", key: `uid:${uid}`, limit: 600, windowSec: 86400 }
      ])
    ) return;

    const cacheKey = crypto.createHash("sha256").update(`${scriptPref}|${vocab}|${audio}`).digest("hex");
    const cached = TRANSCRIBE_CACHE.get(cacheKey);
    if (cached && Date.now() - cached.ts < 6 * 3600 * 1000) {
      return res.status(200).json({ ...cached.payload, cached: true, creditsCharged: 0 });
    }

    const env = req._env || process.env;
    const apiKey = String(env.GEMINI_API_KEY || "").trim();
    const keys = { gemini: Boolean(apiKey || req._genAI), sarvam: providerKey("sarvam", env) };
    if (!keys.gemini && !keys.sarvam) throw httpError(503, "AI is not configured.");

    const amount = transcribeChunkCost(durSec);
    const runId = cleanRunId(body.runId, "tr");
    const choice = aiChoice(body, "transcribe");
    const models = choice.provider === "gemini" ? [...new Set([choice.model, TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE])] : [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE];
    const { result, billing } = await billAction({ req, db, uid, task: "transcribe", estimateInput: { durationSec: durSec }, credits: amount, runId, kind: "transcribe", model: models[0] }, async () => {
      // Gemini first (word timings for the whole chunk in one call); Sarvam saaras:v4 takes over
      // when Gemini is down or has no key, on pieces of up to 25 s. Same credits either way.
      const runners = {
        gemini: async () => {
          const ai = await callGeminiJson({
            apiKey,
            genAI: req._genAI || null,
            models,
            agentKey: "agent2",
            systemInstruction: transcribeSystemPrompt(scriptPref, vocab),
            parts: [
              { inlineData: { data: audio, mimeType: mime === "audio/mp3" ? "audio/mpeg" : mime } },
              { text: transcribeUserText(durSec) }
            ],
            responseSchema: TRANSCRIBE_SCHEMA,
            temperature: 0.1,
            maxOutputTokens: transcribeMaxTokens(durSec),
            allowJsonRepair: true
          }).catch((err) => {
            // Gemini says the audio itself is bad: Sarvam would refuse it too, so don't fall back.
            if (Number(err?.status) === 400) err.userError = true;
            throw err;
          });
          meter(req, { provider: "gemini", model: ai.model, usage: ai.usage, audioSec: durSec });
          return { words: ai.parsed?.words, language: ai.parsed?.language, model: ai.model, repaired: Boolean(ai.repaired) };
        },
        sarvam: async () => {
          const pieces = splitAudio(Buffer.from(audio, "base64"), mime, { maxSec: 25, durationSec: durSec });
          const r = await sarvamTranscribe({ pieces, mime, scriptPref, vocab, apiKey: providerKey("sarvam", env), fetchImpl: req._fetch || globalThis.fetch, onUsage: (u) => meter(req, u) });
          return { ...r, repaired: false };
        }
      };
      const out = await runWithFallback("transcribe", runners, { env, keys, prefer: choice.provider === "sarvam" ? "sarvam" : "" });
      const r = out.result;
      return {
        words: sanitizeChunkWords(r.words, durSec),
        language: String(r.language || "").slice(0, 16) || "unknown",
        model: r.model,
        provider: out.provider,
        repaired: Boolean(r.repaired)
      };
    });

    const payload = {
      ok: true,
      words: result.words,
      language: result.language,
      scriptPref,
      model: result.model,
      provider: result.provider,
      durationSec: durSec
    };
    TRANSCRIBE_CACHE.set(cacheKey, { ts: Date.now(), payload });
    if (TRANSCRIBE_CACHE.size > 120) TRANSCRIBE_CACHE.delete(TRANSCRIBE_CACHE.keys().next().value);
    return res.status(200).json({ ...payload, ...billingFields(billing) });
  } catch (err) {
    if (!(Number(err?.status) < 500)) console.error("[transcribe] failed:", err?.message || err);
    return sendError(res, err);
  }
}

// ---------------------------------------------------------------- best clips (highlights)

async function runHighlights(req, { sentences, count, minSec, maxSec, notes, choice = {} }) {
  const userPrompt = highlightsUserPrompt({ sentences, count, minSec, maxSec, notes });

  // Claude Sonnet first, then Gemini Flash, then Sarvam 105B (see ai-fallback.js).
  const runners = {
    claude: async () => {
      const r = await callAnthropicJson({
        apiKey: providerKey("claude"),
        model: choice.provider === "claude" ? choice.model : String(process.env.ANTHROPIC_SONNET_MODEL || DEFAULT_CLAUDE_SONNET_MODEL),
        systemInstruction: HIGHLIGHTS_SYSTEM,
        userPrompt,
        maxOutputTokens: 16000,
        effort: "low",
        timeoutMs: 50000,
        fetchImpl: req._fetch || globalThis.fetch
      });
      meter(req, { provider: "claude", model: r.model, usage: r.usage });
      if (!Array.isArray(r.parsed?.clips) || !r.parsed.clips.length) throw httpError(502, "Claude found no clips.");
      return { clips: r.parsed.clips, model: r.model };
    },
    gemini: async () => {
      const g = await callGeminiJson({
        apiKey: providerKey("gemini"),
        genAI: req._genAI || null,
        models: choice.provider === "gemini" ? [...new Set([choice.model, TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE])] : [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE],
        agentKey: "agent1",
        systemInstruction: HIGHLIGHTS_SYSTEM,
        parts: [{ text: userPrompt }],
        temperature: 0.4,
        maxOutputTokens: 12000
      });
      meter(req, { provider: "gemini", model: g.model, usage: g.usage });
      if (!Array.isArray(g.parsed?.clips) || !g.parsed.clips.length) throw httpError(502, "Gemini found no clips.");
      return { clips: g.parsed.clips, model: g.model };
    },
    sarvam: async () => {
      const p = await sarvamChatJson({ system: HIGHLIGHTS_SYSTEM, user: userPrompt, apiKey: providerKey("sarvam"), fetchImpl: req._fetch || globalThis.fetch, onUsage: (entry) => meter(req, entry) });
      if (!Array.isArray(p?.clips) || !p.clips.length) throw httpError(502, "Sarvam found no clips.");
      return { clips: p.clips, model: "sarvam-105b" };
    }
  };
  const out = await runWithFallback("highlights", runners, { keys: geminiKeys(req), prefer: choice.provider });
  return { ...out.result, provider: out.provider };
}

/** Tests inject a fake Gemini client instead of a key; count it as "configured". */
function geminiKeys(req) {
  if (!req?._genAI) return null;
  return { gemini: true, claude: providerKey("claude"), sarvam: providerKey("sarvam") };
}

// ---------------------------------------------------------------- smart reframe

const REFRAME_SCHEMA = {
  type: SchemaType.OBJECT,
  properties: {
    frames: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          i: { type: SchemaType.INTEGER },
          found: { type: SchemaType.BOOLEAN },
          box_2d: { type: SchemaType.ARRAY, items: { type: SchemaType.INTEGER }, description: "[ymin, xmin, ymax, xmax] scaled 0-1000" }
        },
        required: ["i", "found"]
      }
    }
  },
  required: ["frames"]
};

// ---------------------------------------------------------------- dispatcher

export async function handleAssist(req, res) {
  const body = req.body || {};
  const task = String(body.task || "");
  try {
    if (task === "prices") {
      const copilot = Object.fromEntries(Object.entries(COPILOT_MODES).map(([k, v]) => [k, v.credits]));
      return res.status(200).json({ ok: true, prices: AI_TOOL_PRICES, copilot, voice: voiceOptions(), fallbacks: describeFallbacks(), table: priceTable(), plans: plansPayload() });
    }
    // Belvoid Copilot (agent loop) has its own sign-in, credits and limits: see copilot.js.
    if (task === "copilot") return handleCopilot(req, res);
    if (!["highlights", "reframe", "voiceover", "translate", "voice_script"].includes(task)) throw httpError(400, "Unknown AI task.");
    // Check the input before anything is charged.
    const voiceInput =
      task === "voiceover" ? parseVoiceoverInput(body) : task === "translate" ? parseTranslateInput(body) : task === "voice_script" ? parseScriptInput(body) : null;
    const { uid, db } = await requireUser(req);
    const limits = { reframe: [120, 600], voiceover: [60, 400], translate: [40, 300], voice_script: [30, 200] }[task] || [20, 200];
    if (
      await enforceRateLimit(req, res, [
        { name: `assist-${task}`, key: `uid:${uid}`, limit: limits[0], windowSec: 600 },
        { name: `assist-${task}-day`, key: `uid:${uid}`, limit: limits[1], windowSec: 86400 }
      ])
    ) return;

    if (voiceInput) {
      const amount =
        task === "voiceover" ? voiceoverCost(voiceInput.text) : task === "translate" ? VOICE_PRICES.translatePerRun : VOICE_PRICES.scriptPerRun;
      const run = task === "voiceover" ? runVoiceover : task === "translate" ? runTranslate : runVoiceScript;
      const choice = aiChoice(body, task);
      voiceInput.choice = choice;
      const estimateInput = task === "voice_script" ? { seconds: voiceInput.seconds, brief: voiceInput.brief } : { text: voiceInput.text, chars: voiceInput.text.length };
      const { result, billing } = await billAction(
        { req, db, uid, task, estimateInput, credits: amount, runId: cleanRunId(body.runId, task === "voiceover" ? "vo" : task === "translate" ? "tl" : "vs"), kind: task, model: choice.model },
        () => run(req, voiceInput)
      );
      if (result.fellBack?.length) console.warn(`[ai-assist:${task}] ${result.provider} stood in for ${result.fellBack.join(", ")}`);
      return res.status(200).json({ ok: true, ...result, ...billingFields(billing) });
    }

    if (task === "highlights") {
      const sentences = sanitizeSentenceInput(body.sentences);
      if (sentences.length < 3) throw httpError(400, "Transcribe the video first. The clip finder needs at least a few sentences of speech.");
      const totalSec = sentences[sentences.length - 1].te - sentences[0].ts;
      const { count, maxSec, minSec, notes } = highlightsOptions(body);
      const amount = highlightsCost(totalSec);
      const choice = aiChoice(body, "highlights");
      const { result, billing } = await billAction(
        { req, db, uid, task: "highlights", estimateInput: { sentences, count }, credits: amount, runId: cleanRunId(body.runId, "hl"), kind: "highlights", model: choice.model },
        () => runHighlights(req, { sentences, count, minSec, maxSec, notes, choice })
      );
      return res.status(200).json({
        ok: true,
        clips: result.clips.slice(0, count * 2),
        model: result.model,
        ...billingFields(billing)
      });
    }

    // reframe
    const frames = sanitizeFrames(body.frames);
    if (!frames.length) throw httpError(400, "No video frames were sent.");
    const choice = aiChoice(body, "reframe");
    const { result, billing } = await billAction(
      { req, db, uid, task: "reframe", estimateInput: { frames: frames.length }, credits: AI_TOOL_PRICES.reframePerBatch, runId: cleanRunId(body.runId, "rf"), kind: "reframe", model: choice.model },
      async () => {
        const ask = reframeAsk(frames.length);
        const runners = {
          gemini: async () => {
            const parts = [];
            frames.forEach((f, i) => {
              parts.push({ text: `Frame ${i}:` });
              parts.push({ inlineData: { data: f.data, mimeType: "image/jpeg" } });
            });
            parts.push({ text: ask });
            const g = await callGeminiJson({
              apiKey: providerKey("gemini"),
              genAI: req._genAI || null,
              models: choice.provider === "gemini" ? [...new Set([choice.model, TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE])] : [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE],
              agentKey: "agent3",
              systemInstruction: REFRAME_SYSTEM,
              parts,
              responseSchema: REFRAME_SCHEMA,
              temperature: 0.1,
              maxOutputTokens: 8000
            });
            meter(req, { provider: "gemini", model: g.model, usage: g.usage });
            return { points: framesToPoints(frames, g.parsed?.frames), model: g.model };
          },
          claude: async () => {
            const content = [];
            frames.forEach((f, i) => {
              content.push({ type: "text", text: `Frame ${i}:` });
              content.push({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: f.data } });
            });
            content.push({ type: "text", text: `${ask} ${REFRAME_CLAUDE_FORMAT}` });
            const r = await callAnthropicJson({
              apiKey: providerKey("claude"),
              model: choice.provider === "claude" ? choice.model : String(process.env.ANTHROPIC_SONNET_MODEL || DEFAULT_CLAUDE_SONNET_MODEL),
              systemInstruction: REFRAME_SYSTEM,
              userContent: content,
              maxOutputTokens: 16000,
              effort: "low",
              timeoutMs: 50000,
              fetchImpl: req._fetch || globalThis.fetch
            });
            meter(req, { provider: "claude", model: r.model, usage: r.usage });
            return { points: framesToPoints(frames, r.parsed?.frames), model: r.model };
          }
        };
        const out = await runWithFallback("reframe", runners, { keys: geminiKeys(req), prefer: choice.provider });
        return { ...out.result, provider: out.provider };
      }
    );
    return res.status(200).json({
      ok: true,
      points: result.points,
      model: result.model,
      ...billingFields(billing)
    });
  } catch (err) {
    if (!(Number(err?.status) < 500)) console.error(`[ai-assist:${task}] failed:`, err?.message || err);
    return sendError(res, err);
  }
}
