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
import { reserveCreditAmount, settleOrRefundRun } from "./wallet.js";
import { handleCopilot, COPILOT_MODES } from "./copilot.js";
import { runWithFallback, providerKey, describeFallbacks } from "./ai-fallback.js";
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
  sarvamChatJson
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
  if (status === 402) {
    body.code = "INSUFFICIENT_CREDITS";
    body.required = err.required;
    body.balance = err.balance;
  }
  return res.status(status).json(body);
}

export function plainAiError(err, status = 500) {
  if (status === 401) return "Please sign in to use this AI tool.";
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

async function withCredits({ db, uid, amount, runId, kind }, work) {
  const reservation = amount > 0 ? await reserveCreditAmount(db, uid, amount, runId, kind) : null;
  try {
    const result = await work();
    return { result, reservation };
  } catch (err) {
    if (reservation) {
      try {
        await settleOrRefundRun(db, uid, reservation.runId, 0, 1);
      } catch (refundErr) {
        console.error(`[ai-tools] refund failed for ${reservation.runId}:`, refundErr?.message || refundErr);
      }
    }
    throw err;
  }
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

const SCRIPT_RULES = {
  auto: "Write each word in the script it is normally written in: English words in Latin letters, Hindi words in Devanagari. For Hinglish keep that mix exactly as spoken.",
  latin: "Write EVERYTHING in Latin letters. Hindi and other Indian-language words must be written in simple Roman spelling the way Indian creators type (Hinglish), e.g. 'kya baat hai'. Never use Devanagari.",
  devanagari: "Write Hindi words in Devanagari. Keep English words that were spoken in English in Latin letters."
};

export function transcribeSystemPrompt(scriptPref = "auto", vocab = "") {
  return [
    "You are a professional subtitle transcriber for Indian and global video creators.",
    "Transcribe the attached audio verbatim, word by word, with precise timestamps.",
    "RULES:",
    "1. Include every spoken word, including fillers such as um, uh, hmm, matlab, and repeated words. Do not clean up, translate or summarise.",
    "2. One entry per word. Times are seconds from the start of THIS audio clip; s is when the word starts being heard and e when it ends. Words never overlap and stay in order.",
    "3. Put sentence punctuation (. , ? !) or the Hindi danda (।) on the last word of a sentence so captions break naturally.",
    `4. ${SCRIPT_RULES[scriptPref] || SCRIPT_RULES.auto}`,
    "5. If there is music or silence with no speech, return an empty words list. Never invent words.",
    vocab ? `6. Names and terms that may appear (spell them exactly like this): ${vocab}` : ""
  ]
    .filter(Boolean)
    .join("\n");
}

/** Clean and clamp provider words for one chunk (chunk-relative seconds). */
export function sanitizeChunkWords(raw, durSec) {
  const words = Array.isArray(raw) ? raw : [];
  const out = [];
  let last = 0;
  for (const w of words) {
    const t = String(w?.t ?? w?.text ?? "").replace(/\s+/g, " ").trim().slice(0, 48);
    let s = Number(w?.s ?? w?.startSec);
    let e = Number(w?.e ?? w?.endSec);
    if (!t || !Number.isFinite(s)) continue;
    // Some replies use milliseconds; detect and convert.
    if (s > durSec * 5 && s / 1000 <= durSec + 1) {
      s /= 1000;
      e /= 1000;
    }
    if (!Number.isFinite(e) || e <= s) e = s + Math.min(0.6, 0.1 + t.length * 0.055);
    s = Math.max(last, Math.min(durSec, s));
    e = Math.max(s + 0.03, Math.min(durSec + 0.3, e));
    if (s >= durSec + 0.2) continue;
    out.push({ t, s: Math.round(s * 1000) / 1000, e: Math.round(e * 1000) / 1000 });
    last = s;
    if (out.length >= 1500) break;
  }
  return out;
}

export async function handleTranscribe(req, res) {
  const body = req.body || {};
  const audio = String(body.audioBase64 || "").replace(/^data:[^,]+,/, "");
  const mime = ["audio/mpeg", "audio/mp3", "audio/wav", "audio/webm", "audio/ogg", "audio/mp4"].includes(body.audioMimeType) ? body.audioMimeType : "audio/mpeg";
  const durSec = Math.max(0, Number(body.durationSec) || 0);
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

    const apiKey = String(process.env.GEMINI_API_KEY || "").trim();
    if (!apiKey && !req._genAI) throw httpError(503, "AI is not configured.");

    const amount = transcribeChunkCost(durSec);
    const runId = cleanRunId(body.runId, "tr");
    const { result, reservation } = await withCredits({ db, uid, amount, runId, kind: "transcribe" }, async () => {
      const ai = await callGeminiJson({
        apiKey,
        genAI: req._genAI || null,
        models: [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE],
        agentKey: "agent2",
        systemInstruction: transcribeSystemPrompt(scriptPref, vocab),
        parts: [
          { inlineData: { data: audio, mimeType: mime === "audio/mp3" ? "audio/mpeg" : mime } },
          { text: `This audio is ${durSec.toFixed(2)} seconds long. Return the JSON transcript.` }
        ],
        responseSchema: TRANSCRIBE_SCHEMA,
        temperature: 0.1,
        maxOutputTokens: Math.min(65536, 6000 + Math.ceil(durSec * 90)),
        allowJsonRepair: true
      });
      const words = sanitizeChunkWords(ai.parsed?.words, durSec);
      return {
        words,
        language: String(ai.parsed?.language || "").slice(0, 16) || "unknown",
        model: ai.model,
        repaired: Boolean(ai.repaired)
      };
    });

    const payload = {
      ok: true,
      words: result.words,
      language: result.language,
      scriptPref,
      model: result.model,
      durationSec: durSec
    };
    TRANSCRIBE_CACHE.set(cacheKey, { ts: Date.now(), payload });
    if (TRANSCRIBE_CACHE.size > 120) TRANSCRIBE_CACHE.delete(TRANSCRIBE_CACHE.keys().next().value);
    return res.status(200).json({ ...payload, creditsCharged: reservation?.required || 0, balanceAfter: reservation?.balanceAfter });
  } catch (err) {
    if (!(Number(err?.status) < 500)) console.error("[transcribe] failed:", err?.message || err);
    return sendError(res, err);
  }
}

// ---------------------------------------------------------------- best clips (highlights)

const HIGHLIGHTS_SYSTEM = `You are a senior short-form video producer. You find the moments in a long video that will work as standalone Reels / Shorts / TikToks.
A great clip:
- opens with a hook in its first sentence (a bold claim, a question, a number, a surprising fact or emotion) — never mid-thought,
- is self-contained: a viewer who saw nothing else understands it,
- has a payoff or ending line, and does not stop mid-sentence,
- stays inside the requested length.
Score each clip 0-100 for how likely it is to hold attention and be shared. Prefer fewer, better clips over many average ones.
Titles are short and catchy, in the language the speaker uses (Hinglish stays Hinglish).
Return JSON: {"clips":[{"startSentence":int,"endSentence":int,"title":string,"hook":string,"reason":string,"score":int}]}.
startSentence/endSentence are the [index] numbers of the transcript sentences, inclusive.`;

export function sanitizeSentenceInput(list) {
  return (Array.isArray(list) ? list : [])
    .slice(0, 1600)
    .map((s, i) => ({
      i,
      text: String(s?.text || "").replace(/\s+/g, " ").trim().slice(0, 400),
      ts: Math.max(0, Number(s?.ts) || 0),
      te: Math.max(0, Number(s?.te) || 0)
    }))
    .filter((s) => s.text);
}

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

async function runHighlights(req, { sentences, count, minSec, maxSec, notes }) {
  const listing = sentences.map((s) => `[${s.i}] (${fmtTime(s.ts)}-${fmtTime(s.te)}, ${(s.te - s.ts).toFixed(1)}s) ${s.text}`).join("\n");
  const userPrompt = [
    `Find up to ${count} clips, each between ${minSec} and ${maxSec} seconds long.`,
    notes ? `Creator's notes: ${notes}` : "",
    "TRANSCRIPT SENTENCES:",
    listing
  ]
    .filter(Boolean)
    .join("\n\n");

  // Claude Sonnet first, then Gemini Flash, then Sarvam 105B (see ai-fallback.js).
  const runners = {
    claude: async () => {
      const r = await callAnthropicJson({
        apiKey: providerKey("claude"),
        model: String(process.env.ANTHROPIC_SONNET_MODEL || DEFAULT_CLAUDE_SONNET_MODEL),
        systemInstruction: HIGHLIGHTS_SYSTEM,
        userPrompt,
        maxOutputTokens: 16000,
        effort: "low",
        timeoutMs: 50000,
        fetchImpl: req._fetch || globalThis.fetch
      });
      if (!Array.isArray(r.parsed?.clips) || !r.parsed.clips.length) throw httpError(502, "Claude found no clips.");
      return { clips: r.parsed.clips, model: r.model };
    },
    gemini: async () => {
      const g = await callGeminiJson({
        apiKey: providerKey("gemini"),
        genAI: req._genAI || null,
        models: [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE],
        agentKey: "agent1",
        systemInstruction: HIGHLIGHTS_SYSTEM,
        parts: [{ text: userPrompt }],
        temperature: 0.4,
        maxOutputTokens: 12000
      });
      if (!Array.isArray(g.parsed?.clips) || !g.parsed.clips.length) throw httpError(502, "Gemini found no clips.");
      return { clips: g.parsed.clips, model: g.model };
    },
    sarvam: async () => {
      const p = await sarvamChatJson({ system: HIGHLIGHTS_SYSTEM, user: userPrompt, apiKey: providerKey("sarvam"), fetchImpl: req._fetch || globalThis.fetch });
      if (!Array.isArray(p?.clips) || !p.clips.length) throw httpError(502, "Sarvam found no clips.");
      return { clips: p.clips, model: "sarvam-105b" };
    }
  };
  const out = await runWithFallback("highlights", runners, { keys: geminiKeys(req) });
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

const REFRAME_SYSTEM = `You track the main subject of a video for vertical reframing.
For each numbered frame return the bounding box of the subject a camera operator would keep in frame:
the person who is speaking or the main person (prefer their face and upper body); if there is no person, the main object of interest.
Use box_2d = [ymin, xmin, ymax, xmax] on a 0-1000 scale. Keep the same subject across frames unless it clearly changes.
Set found=false only when the frame is blank or has no clear subject.`;

export function framesToPoints(frames, parsedFrames) {
  const byI = new Map((Array.isArray(parsedFrames) ? parsedFrames : []).map((f) => [Number(f?.i), f]));
  return frames.map((f, i) => {
    const hit = byI.get(i);
    const box = Array.isArray(hit?.box_2d) ? hit.box_2d.map(Number) : null;
    if (!hit || hit.found === false || !box || box.length !== 4 || box.some((v) => !Number.isFinite(v))) return { t: f.t, x: null, y: null };
    const [ymin, xmin, ymax, xmax] = box;
    // Bias toward the top third of a person box: that's where the face is.
    const x = Math.max(0, Math.min(1, (xmin + xmax) / 2000));
    const y = Math.max(0, Math.min(1, (ymin + (ymax - ymin) * 0.3) / 1000));
    return { t: f.t, x: Math.round(x * 1000) / 1000, y: Math.round(y * 1000) / 1000 };
  });
}

// ---------------------------------------------------------------- dispatcher

export async function handleAssist(req, res) {
  const body = req.body || {};
  const task = String(body.task || "");
  try {
    if (task === "prices") {
      const copilot = Object.fromEntries(Object.entries(COPILOT_MODES).map(([k, v]) => [k, v.credits]));
      return res.status(200).json({ ok: true, prices: AI_TOOL_PRICES, copilot, voice: voiceOptions(), fallbacks: describeFallbacks() });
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
      const { result, reservation } = await withCredits(
        { db, uid, amount, runId: cleanRunId(body.runId, task === "voiceover" ? "vo" : task === "translate" ? "tl" : "vs"), kind: task },
        () => run(req, voiceInput)
      );
      if (result.fellBack?.length) console.warn(`[ai-assist:${task}] ${result.provider} stood in for ${result.fellBack.join(", ")}`);
      return res.status(200).json({ ok: true, ...result, creditsCharged: reservation?.required || 0, balanceAfter: reservation?.balanceAfter });
    }

    if (task === "highlights") {
      const sentences = sanitizeSentenceInput(body.sentences);
      if (sentences.length < 3) throw httpError(400, "Transcribe the video first. The clip finder needs at least a few sentences of speech.");
      const totalSec = sentences[sentences.length - 1].te - sentences[0].ts;
      const count = Math.max(1, Math.min(10, Math.round(Number(body.count) || 5)));
      const maxSec = Math.max(10, Math.min(180, Number(body.maxSec) || 60));
      const minSec = Math.max(5, Math.min(maxSec - 3, Number(body.minSec) || 15));
      const notes = String(body.notes || "").slice(0, 300);
      const amount = highlightsCost(totalSec);
      const { result, reservation } = await withCredits(
        { db, uid, amount, runId: cleanRunId(body.runId, "hl"), kind: "highlights" },
        async () => {
          return runHighlights(req, { sentences, count, minSec, maxSec, notes });
        }
      );
      return res.status(200).json({
        ok: true,
        clips: result.clips.slice(0, count * 2),
        model: result.model,
        creditsCharged: reservation?.required || 0,
        balanceAfter: reservation?.balanceAfter
      });
    }

    // reframe
    const frames = (Array.isArray(body.frames) ? body.frames : [])
      .slice(0, 30)
      .map((f) => ({ t: Number(f?.t) || 0, data: String(f?.jpegBase64 || "").replace(/^data:[^,]+,/, "") }))
      .filter((f) => f.data && f.data.length < 200_000);
    if (!frames.length) throw httpError(400, "No video frames were sent.");
    const { result, reservation } = await withCredits(
      { db, uid, amount: AI_TOOL_PRICES.reframePerBatch, runId: cleanRunId(body.runId, "rf"), kind: "reframe" },
      async () => {
        const ask = `Return the subject box for each of the ${frames.length} frames.`;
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
              models: [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE],
              agentKey: "agent3",
              systemInstruction: REFRAME_SYSTEM,
              parts,
              responseSchema: REFRAME_SCHEMA,
              temperature: 0.1,
              maxOutputTokens: 8000
            });
            return { points: framesToPoints(frames, g.parsed?.frames), model: g.model };
          },
          claude: async () => {
            const content = [];
            frames.forEach((f, i) => {
              content.push({ type: "text", text: `Frame ${i}:` });
              content.push({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: f.data } });
            });
            content.push({ type: "text", text: `${ask} Return JSON: {"frames":[{"i":int,"found":bool,"box_2d":[ymin,xmin,ymax,xmax]}]} on a 0-1000 scale.` });
            const r = await callAnthropicJson({
              apiKey: providerKey("claude"),
              model: String(process.env.ANTHROPIC_SONNET_MODEL || DEFAULT_CLAUDE_SONNET_MODEL),
              systemInstruction: REFRAME_SYSTEM,
              userContent: content,
              maxOutputTokens: 16000,
              effort: "low",
              timeoutMs: 50000,
              fetchImpl: req._fetch || globalThis.fetch
            });
            return { points: framesToPoints(frames, r.parsed?.frames), model: r.model };
          }
        };
        const out = await runWithFallback("reframe", runners, { keys: geminiKeys(req) });
        return { ...out.result, provider: out.provider };
      }
    );
    return res.status(200).json({
      ok: true,
      points: result.points,
      model: result.model,
      creditsCharged: reservation?.required || 0,
      balanceAfter: reservation?.balanceAfter
    });
  } catch (err) {
    if (!(Number(err?.status) < 500)) console.error(`[ai-assist:${task}] failed:`, err?.message || err);
    return sendError(res, err);
  }
}
