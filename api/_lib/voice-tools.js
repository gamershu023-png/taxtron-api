/**
 * Belvoid AI voice tools (2.9.0): AI voiceover, translation and Hinglish script, and a short
 * voiceover script writer. Served by /api/ai-assist (tasks "voiceover", "translate",
 * "voice_script"); sign-in required, credits reserved first and refunded in full if every
 * provider fails.
 *
 * Providers and stand-ins (see ai-fallback.js and docs/ai-fallback.md):
 *   voiceover     Sarvam Bulbul v3  ->  Gemini Flash TTS
 *   translate     Sarvam Mayura     ->  Claude Sonnet  ->  Gemini Flash
 *   voice_script  Claude Sonnet     ->  Sarvam 105B    ->  Gemini Flash
 *
 * Prices (credits, 1 credit ~ Rs 1) live in VOICE_PRICES and are mirrored in
 * desktop/voice-core.js; the app shows the price before anything runs.
 */
import { TIER1_MODELS } from "../../lib/gemini-models.js";
import { callAnthropicJson, callGeminiJson, DEFAULT_CLAUDE_SONNET_MODEL } from "./ai-router.js";
import { runWithFallback, providerKey } from "./ai-fallback.js";
import { meter } from "./ai-billing.js";
import {
  VOICE_LANGS,
  VOICES,
  VOICEOVER_MAX_CHARS,
  TRANSLATE_MAX_CHARS,
  TRANSLATE_TARGETS as TARGETS,
  translatePrompt,
  translateUser,
  SCRIPT_SYSTEM,
  scriptUser,
  ttsPrompt,
  parseVoiceoverInput,
  parseTranslateInput,
  parseScriptInput
} from "../../edit/ai-task-specs.js";

export { VOICE_LANGS, VOICES, VOICEOVER_MAX_CHARS, TRANSLATE_MAX_CHARS, parseVoiceoverInput, parseTranslateInput, parseScriptInput };

export const VOICE_PRICES = Object.freeze({
  voiceoverCharsPerCredit: 300, // one part of up to 600 characters costs 2 credits
  translatePerRun: 1,
  scriptPerRun: 1
});

export function voiceoverCost(text) {
  const n = String(text || "").trim().length;
  return Math.max(1, Math.ceil(n / VOICE_PRICES.voiceoverCharsPerCredit));
}

function userError(message, status = 400) {
  const err = new Error(message);
  err.status = status;
  err.statusCode = status;
  err.userError = true;
  return err;
}

function providerError(message, status = 502) {
  const err = new Error(message);
  err.status = status;
  err.statusCode = status;
  return err;
}

async function fetchJson(fetchImpl, url, { headers, body, timeoutMs = 30_000 }) {
  const res = await fetchImpl(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(timeoutMs) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || data?.message || (typeof data?.error === "string" ? data.error : "") || `HTTP ${res.status}`;
    throw providerError(String(msg).slice(0, 200), res.status >= 500 || res.status === 429 ? 503 : 502);
  }
  return data;
}

// ---------------------------------------------------------------- audio helpers

/** RIFF/WAVE header around 16-bit mono PCM (Gemini can return headerless L16). */
export function pcm16ToWav(pcm, rate = 24000) {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(rate, 24);
  header.writeUInt32LE(rate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

function normalizeGeminiAudio(part) {
  const data = String(part?.inlineData?.data || part?.inline_data?.data || "");
  const mime = String(part?.inlineData?.mimeType || part?.inline_data?.mime_type || "").toLowerCase();
  if (!data) throw providerError("Gemini returned no audio.");
  const bytes = Buffer.from(data, "base64");
  if (bytes.subarray(0, 4).toString("latin1") === "RIFF") return { audioBase64: data, mimeType: "audio/wav" };
  if (/l16|pcm/.test(mime) || !mime) {
    const rate = Number((mime.match(/rate=(\d+)/) || [])[1]) || 24000;
    return { audioBase64: pcm16ToWav(bytes, rate).toString("base64"), mimeType: "audio/wav" };
  }
  return { audioBase64: data, mimeType: mime.startsWith("audio/") ? mime : "audio/wav" };
}

// ---------------------------------------------------------------- providers: voiceover

export async function sarvamSpeak({ text, language, voice, pace, apiKey, fetchImpl = globalThis.fetch, onUsage = null }) {
  const data = await fetchJson(fetchImpl, "https://api.sarvam.ai/text-to-speech", {
    headers: { "api-subscription-key": apiKey },
    body: {
      text,
      language_code: language,
      model: String(process.env.SARVAM_TTS_MODEL || "bulbul:v3"),
      speaker: voice.sarvam,
      pace,
      speech_sample_rate: 24000,
      output_audio_codec: "mp3",
      enable_preprocessing: true
    }
  });
  const audio = Array.isArray(data.audios) ? data.audios[0] : data.audio;
  if (!audio) throw providerError("Sarvam returned no audio.");
  onUsage?.({ provider: "sarvam", kind: "tts", chars: text.length });
  return { audioBase64: String(audio), mimeType: "audio/mpeg", model: "sarvam-bulbul" };
}

export const GEMINI_TTS_MODELS = Object.freeze(["gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts"]);

export async function geminiSpeak({ text, language, voice, pace, style = "", apiKey, fetchImpl = globalThis.fetch, onUsage = null, model: wanted = "" }) {
  const models = String(process.env.GEMINI_TTS_MODELS || "").split(",").map((s) => s.trim()).filter(Boolean);
  const base = models.length ? models : GEMINI_TTS_MODELS;
  const chain = GEMINI_TTS_MODELS.includes(wanted) ? [wanted, ...base.filter((m) => m !== wanted)] : base;
  let lastErr = null;
  for (const model of chain) {
    // Newer docs use voiceConfig.voice; older ones prebuiltVoiceConfig.voiceName. Try both.
    for (const voiceConfig of [{ voice: voice.gemini }, { prebuiltVoiceConfig: { voiceName: voice.gemini } }]) {
      try {
        const data = await fetchJson(fetchImpl, `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
          headers: { "x-goog-api-key": apiKey },
          timeoutMs: 45_000,
          body: {
            contents: [{ role: "user", parts: [{ text: ttsPrompt({ text, language, pace, style }) }] }],
            generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig } }
          }
        });
        const part = (data?.candidates?.[0]?.content?.parts || []).find((p) => p?.inlineData || p?.inline_data);
        const audio = normalizeGeminiAudio(part);
        onUsage?.({ provider: "gemini", model, usage: data?.usageMetadata || { inputTokens: Math.ceil(text.length / 4), outputTokens: Math.ceil((text.length / 15) * 25), estimated: true } });
        return { ...audio, model };
      } catch (err) {
        lastErr = err;
        if (!/voice|invalid|unknown|field/i.test(String(err?.message || ""))) break; // only retry the other voice shape on a schema complaint
      }
    }
  }
  throw lastErr || providerError("Gemini speech failed.");
}

// ---------------------------------------------------------------- providers: translate / Hinglish

export function translateTargets() {
  return Object.keys(TARGETS);
}

export async function sarvamTranslate({ text, target, apiKey, fetchImpl = globalThis.fetch, onUsage = null }) {
  const t = TARGETS[target];
  const hinglish = target === "hinglish";
  const useMayura = text.length <= 1000;
  if (!useMayura && hinglish) throw providerError("Sarvam Hinglish handles up to 1000 characters.");
  const body = {
    input: text,
    source_language_code: useMayura ? "auto" : "en-IN",
    target_language_code: t.code,
    model: useMayura ? "mayura:v1" : "sarvam-translate:v1",
    mode: useMayura ? (hinglish ? "code-mixed" : "modern-colloquial") : "formal"
  };
  if (hinglish) body.output_script = "roman";
  const data = await fetchJson(fetchImpl, "https://api.sarvam.ai/translate", { headers: { "api-subscription-key": apiKey }, body });
  const out = String(data?.translated_text || "").trim();
  if (!out) throw providerError("Sarvam returned no translation.");
  if (out === text.trim() && t.code !== "en-IN") throw providerError("Sarvam returned the text unchanged.");
  onUsage?.({ provider: "sarvam", kind: "translate", chars: text.length });
  return { text: out };
}

async function claudeTextJson({ system, user, apiKey, fetchImpl, onUsage = null, model = "" }) {
  const r = await callAnthropicJson({
    apiKey,
    model: /^claude-/.test(model) ? model : String(process.env.ANTHROPIC_SONNET_MODEL || DEFAULT_CLAUDE_SONNET_MODEL),
    systemInstruction: system,
    userPrompt: user,
    maxOutputTokens: 16000,
    effort: "low",
    timeoutMs: 40_000,
    fetchImpl
  });
  onUsage?.({ provider: "claude", model: r.model, usage: r.usage });
  return r.parsed || {};
}

async function geminiTextJson({ system, user, apiKey, genAI, onUsage = null, model = "" }) {
  const g = await callGeminiJson({
    apiKey,
    genAI,
    models: /^gemini-/.test(model) ? [...new Set([model, TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE])] : [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE],
    agentKey: "agent1",
    systemInstruction: system,
    parts: [{ text: user }],
    temperature: 0.5,
    maxOutputTokens: 6000
  });
  onUsage?.({ provider: "gemini", model: g.model, usage: g.usage });
  return g.parsed || {};
}

export async function sarvamChatJson({ system, user, apiKey, fetchImpl = globalThis.fetch, onUsage = null }) {
  const data = await fetchJson(fetchImpl, "https://api.sarvam.ai/v1/chat/completions", {
    headers: { Authorization: `Bearer ${apiKey}`, "api-subscription-key": apiKey },
    timeoutMs: 45_000,
    body: {
      model: String(process.env.SARVAM_CHAT_MODEL || "sarvam-105b"),
      messages: [
        { role: "system", content: `${system}\nReturn ONLY one valid JSON object.` },
        { role: "user", content: user }
      ],
      max_tokens: 4000,
      reasoning_effort: "low",
      response_format: { type: "json_object" }
    }
  });
  const raw = String(data?.choices?.[0]?.message?.content || "");
  const u = data?.usage || {};
  onUsage?.({ provider: "sarvam", model: "sarvam-105b", usage: { inputTokens: Number(u.prompt_tokens) || Math.ceil((system.length + user.length) / 4), outputTokens: Number(u.completion_tokens) || Math.ceil(raw.length / 4) } });
  const m = raw.match(/\{[\s\S]*\}/);
  if (!m) throw providerError("Sarvam returned no JSON.");
  try {
    return JSON.parse(m[0]);
  } catch {
    throw providerError("Sarvam returned bad JSON.");
  }
}

function needText(parsed, what) {
  const text = String(parsed?.text || "").trim();
  if (!text) throw providerError(`The AI returned an empty ${what}.`);
  return text;
}

// ---------------------------------------------------------------- task runners (used by ai-tools.js)

function ctx(req) {
  return { fetchImpl: req?._fetch || globalThis.fetch, genAI: req?._genAI || null, onUsage: (entry) => meter(req, entry) };
}

export async function runVoiceover(req, input, { env = process.env } = {}) {
  const { fetchImpl, onUsage } = ctx(req);
  const runners = {
    sarvam: () => sarvamSpeak({ ...input, apiKey: providerKey("sarvam", env), fetchImpl, onUsage }),
    gemini: () => geminiSpeak({ ...input, apiKey: providerKey("gemini", env), fetchImpl, onUsage, model: input.choice?.provider === "gemini" ? input.choice.model : "" })
  };
  const out = await runWithFallback("voiceover", runners, { env, prefer: input.choice?.provider });
  return { ...out.result, provider: out.provider, fellBack: out.tried.map((t) => t.provider) };
}

export async function runTranslate(req, input, { env = process.env } = {}) {
  const { fetchImpl, genAI, onUsage } = ctx(req);
  const task = input.target === "hinglish" ? "hinglish" : "translate";
  const system = translatePrompt(input.target);
  const user = translateUser(input.text);
  const runners = {
    sarvam: () => sarvamTranslate({ ...input, apiKey: providerKey("sarvam", env), fetchImpl, onUsage }),
    claude: async () => ({ text: needText(await claudeTextJson({ system, user, apiKey: providerKey("claude", env), fetchImpl, onUsage, model: input.choice?.model }), "translation") }),
    gemini: async () => ({ text: needText(await geminiTextJson({ system, user, apiKey: providerKey("gemini", env), genAI, onUsage, model: input.choice?.model }), "translation") })
  };
  const keys = genAI ? { gemini: true, sarvam: providerKey("sarvam", env), claude: providerKey("claude", env) } : null;
  const out = await runWithFallback(task, runners, { env, keys, prefer: input.choice?.provider });
  return { text: out.result.text, target: input.target, provider: out.provider, fellBack: out.tried.map((t) => t.provider) };
}

export async function runVoiceScript(req, input, { env = process.env } = {}) {
  const { fetchImpl, genAI, onUsage } = ctx(req);
  const user = scriptUser(input);
  const runners = {
    claude: async () => ({ text: needText(await claudeTextJson({ system: SCRIPT_SYSTEM, user, apiKey: providerKey("claude", env), fetchImpl, onUsage, model: input.choice?.model }), "script") }),
    sarvam: async () => ({ text: needText(await sarvamChatJson({ system: SCRIPT_SYSTEM, user, apiKey: providerKey("sarvam", env), fetchImpl, onUsage }), "script") }),
    gemini: async () => ({ text: needText(await geminiTextJson({ system: SCRIPT_SYSTEM, user, apiKey: providerKey("gemini", env), genAI, onUsage, model: input.choice?.model }), "script") })
  };
  const keys = genAI ? { gemini: true, sarvam: providerKey("sarvam", env), claude: providerKey("claude", env) } : null;
  const out = await runWithFallback("voice_script", runners, { env, keys, prefer: input.choice?.provider });
  return { text: out.result.text.slice(0, 2400), provider: out.provider, fellBack: out.tried.map((t) => t.provider) };
}

/** Public options for the app (no keys). */
export function voiceOptions() {
  return {
    prices: VOICE_PRICES,
    maxChars: VOICEOVER_MAX_CHARS,
    languages: VOICE_LANGS,
    voices: VOICES.map(({ id, label }) => ({ id, label })),
    targets: translateTargets()
  };
}

// ---------------------------------------------------------------- speech to text (transcribe fallback)

/** Sarvam STT modes for Studio's script choice: Hinglish in Latin letters, Devanagari, or mixed. */
export const SARVAM_STT_MODES = Object.freeze({ latin: "translit", devanagari: "transcribe", auto: "codemix" });
const LANG_SHORT = { "hi-IN": "hi", "en-IN": "en", "mr-IN": "mr", "ta-IN": "ta", "te-IN": "te", "bn-IN": "bn", "gu-IN": "gu", "pa-IN": "pa", "kn-IN": "kn", "ml-IN": "ml" };

/** Fill words without times (Sarvam marks a few as null) between their timed neighbours. */
export function fillWordTimes(words, durSec) {
  const out = words.map((w) => ({ t: String(w.text ?? w.t ?? "").trim(), s: Number.isFinite(w.start) ? w.start : null, e: Number.isFinite(w.end) ? w.end : null })).filter((w) => w.t);
  for (let i = 0; i < out.length; i++) {
    if (out[i].s != null && out[i].e != null) continue;
    let j = i;
    while (j < out.length && (out[j].s == null || out[j].e == null)) j++;
    const from = i > 0 ? out[i - 1].e : 0;
    const to = j < out.length ? out[j].s : durSec;
    const step = Math.max(0.01, (to - from) / (j - i));
    for (let k = i; k < j; k++) {
      out[k].s = Math.round((from + (k - i) * step) * 1000) / 1000;
      out[k].e = Math.round((from + (k - i + 1) * step) * 1000) / 1000;
    }
    i = j - 1;
  }
  return out;
}

/**
 * Word-timed transcript from Sarvam (saaras:v4, REST, pieces of at most 25 s run 3 at a time).
 * pieces: [{ buf, startSec, durSec }] from splitAudio(). Returns { words:[{t,s,e}], language, model }.
 */
export async function sarvamTranscribe({ pieces, mime = "audio/mpeg", scriptPref = "auto", vocab = "", apiKey, fetchImpl = globalThis.fetch, onUsage = null, timeoutMs = 45_000 }) {
  if (!pieces?.length) throw providerError("No audio for Sarvam.", 400);
  if (pieces.some((p) => p.durSec > 30.5)) throw providerError("Sarvam takes pieces of up to 30 s and this audio could not be split.", 502);
  const mode = SARVAM_STT_MODES[scriptPref] || "codemix";
  const terms = String(vocab || "").split(/\s*,\s*/).map((x) => x.trim().slice(0, 64)).filter(Boolean).slice(0, 50);
  const langs = [];
  async function one(piece) {
    const form = new FormData();
    form.append("file", new Blob([piece.buf], { type: mime === "audio/mp3" ? "audio/mpeg" : mime }), /wav/.test(mime) ? "audio.wav" : "audio.mp3");
    form.append("model", "saaras:v4");
    form.append("mode", mode);
    form.append("language_code", "unknown");
    form.append("timestamp_granularity", "word");
    if (terms.length) form.append("keyterms", JSON.stringify(terms));
    const res = await fetchImpl("https://api.sarvam.ai/speech-to-text", {
      method: "POST",
      headers: { "api-subscription-key": apiKey },
      body: form,
      signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(timeoutMs) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = data?.error?.message || data?.message || (typeof data?.error === "string" ? data.error : "") || `HTTP ${res.status}`;
      throw providerError(String(msg).slice(0, 200), res.status >= 500 || res.status === 429 ? 503 : 502);
    }
    onUsage?.({ provider: "sarvam", kind: "stt", audioSec: piece.durSec });
    if (data.language_code) langs.push(data.language_code);
    let words = Array.isArray(data.words) ? data.words : [];
    if (!words.length && data.timestamps?.words) words = data.timestamps.words.map((t, i) => ({ text: t, start: data.timestamps.start_time_seconds?.[i], end: data.timestamps.end_time_seconds?.[i] }));
    if (!words.length && data.transcript) words = String(data.transcript).split(/\s+/).map((text) => ({ text, start: null, end: null }));
    return fillWordTimes(words, piece.durSec).map((w) => ({ t: w.t, s: Math.round((w.s + piece.startSec) * 1000) / 1000, e: Math.round((w.e + piece.startSec) * 1000) / 1000 }));
  }
  const results = new Array(pieces.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(3, pieces.length) }, async () => {
      while (next < pieces.length) {
        const i = next++;
        results[i] = await one(pieces[i]);
      }
    })
  );
  const top = langs.sort((a, b) => langs.filter((x) => x === b).length - langs.filter((x) => x === a).length)[0] || "";
  let language = LANG_SHORT[top] || (top ? top.slice(0, 2) : "unknown");
  if (language === "hi" && mode !== "transcribe") language = "hinglish";
  return { words: results.flat(), language, model: "sarvam-saaras-v4" };
}
