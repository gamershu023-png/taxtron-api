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

export const VOICE_PRICES = Object.freeze({
  voiceoverCharsPerCredit: 300, // one part of up to 600 characters costs 2 credits
  translatePerRun: 1,
  scriptPerRun: 1
});

export const VOICEOVER_MAX_CHARS = 600; // per request: keeps the WAV reply under Vercel's 4.5 MB limit
export const TRANSLATE_MAX_CHARS = 2000;

export const VOICE_LANGS = Object.freeze({
  "hi-IN": "Hindi / Hinglish",
  "en-IN": "English (India)",
  "bn-IN": "Bengali",
  "gu-IN": "Gujarati",
  "kn-IN": "Kannada",
  "ml-IN": "Malayalam",
  "mr-IN": "Marathi",
  "od-IN": "Odia",
  "pa-IN": "Punjabi",
  "ta-IN": "Tamil",
  "te-IN": "Telugu"
});

/** One voice choice in the app maps to a Sarvam speaker and a similar Gemini voice. */
export const VOICES = Object.freeze([
  { id: "priya", label: "Priya (female, warm)", sarvam: "priya", gemini: "Kore" },
  { id: "shubh", label: "Shubh (male, clear)", sarvam: "shubh", gemini: "Puck" },
  { id: "ritu", label: "Ritu (female, bright)", sarvam: "ritu", gemini: "Aoede" },
  { id: "aditya", label: "Aditya (male, deep)", sarvam: "aditya", gemini: "Charon" },
  { id: "kavya", label: "Kavya (female, soft)", sarvam: "kavya", gemini: "Leda" },
  { id: "rahul", label: "Rahul (male, energetic)", sarvam: "rahul", gemini: "Fenrir" }
]);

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

export async function sarvamSpeak({ text, language, voice, pace, apiKey, fetchImpl = globalThis.fetch }) {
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
  return { audioBase64: String(audio), mimeType: "audio/mpeg", model: "sarvam-bulbul" };
}

export const GEMINI_TTS_MODELS = Object.freeze(["gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts"]);

export async function geminiSpeak({ text, language, voice, pace, style = "", apiKey, fetchImpl = globalThis.fetch }) {
  const models = String(process.env.GEMINI_TTS_MODELS || "").split(",").map((s) => s.trim()).filter(Boolean);
  const chain = models.length ? models : GEMINI_TTS_MODELS;
  const speed = pace >= 1.15 ? "a little fast, energetic" : pace <= 0.9 ? "slow and calm" : "natural";
  const how = [style, `pace ${speed}`, `language ${VOICE_LANGS[language] || "as written"}`].filter(Boolean).join("; ");
  let lastErr = null;
  for (const model of chain) {
    // Newer docs use voiceConfig.voice; older ones prebuiltVoiceConfig.voiceName. Try both.
    for (const voiceConfig of [{ voice: voice.gemini }, { prebuiltVoiceConfig: { voiceName: voice.gemini } }]) {
      try {
        const data = await fetchJson(fetchImpl, `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
          headers: { "x-goog-api-key": apiKey },
          timeoutMs: 45_000,
          body: {
            contents: [{ role: "user", parts: [{ text: `Read this voiceover aloud exactly as written (${how}):\n\n${text}` }] }],
            generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig } }
          }
        });
        const part = (data?.candidates?.[0]?.content?.parts || []).find((p) => p?.inlineData || p?.inline_data);
        return { ...normalizeGeminiAudio(part), model };
      } catch (err) {
        lastErr = err;
        if (!/voice|invalid|unknown|field/i.test(String(err?.message || ""))) break; // only retry the other voice shape on a schema complaint
      }
    }
  }
  throw lastErr || providerError("Gemini speech failed.");
}

// ---------------------------------------------------------------- providers: translate / Hinglish

const TARGETS = Object.freeze({
  hinglish: { code: "hi-IN", label: "Hinglish (Hindi written in English letters, natural code-mixed like Indian creators type)" },
  ...Object.fromEntries(Object.entries(VOICE_LANGS).map(([code, label]) => [code, { code, label: code === "hi-IN" ? "Hindi (Devanagari script)" : label }]))
});

export function translateTargets() {
  return Object.keys(TARGETS);
}

export async function sarvamTranslate({ text, target, apiKey, fetchImpl = globalThis.fetch }) {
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
  return { text: out };
}

function translatePrompt(target) {
  const t = TARGETS[target];
  return [
    "You translate short video voiceover scripts for Indian creators.",
    `Rewrite the script in ${t.label}.`,
    "Keep the meaning, tone and length. Keep brand names, numbers, prices and @handles as they are.",
    "Write it so it sounds natural when spoken aloud, not like a word-by-word translation.",
    'Return JSON: {"text": string}.'
  ].join("\n");
}

async function claudeTextJson({ system, user, apiKey, fetchImpl }) {
  const r = await callAnthropicJson({
    apiKey,
    model: String(process.env.ANTHROPIC_SONNET_MODEL || DEFAULT_CLAUDE_SONNET_MODEL),
    systemInstruction: system,
    userPrompt: user,
    maxOutputTokens: 16000,
    effort: "low",
    timeoutMs: 40_000,
    fetchImpl
  });
  return r.parsed || {};
}

async function geminiTextJson({ system, user, apiKey, genAI }) {
  const g = await callGeminiJson({
    apiKey,
    genAI,
    models: [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE],
    agentKey: "agent1",
    systemInstruction: system,
    parts: [{ text: user }],
    temperature: 0.5,
    maxOutputTokens: 6000
  });
  return g.parsed || {};
}

export async function sarvamChatJson({ system, user, apiKey, fetchImpl = globalThis.fetch }) {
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
  return { fetchImpl: req?._fetch || globalThis.fetch, genAI: req?._genAI || null };
}

/** Validate a voiceover request before any credits move. */
export function parseVoiceoverInput(body = {}) {
  const text = String(body.text || "").replace(/\s+/g, " ").trim();
  if (!text) throw userError("Type the voiceover script first.");
  if (text.length > VOICEOVER_MAX_CHARS) throw userError(`One voiceover part can be up to ${VOICEOVER_MAX_CHARS} characters. Belvoid Studio splits longer scripts for you; please update the app.`);
  const language = VOICE_LANGS[body.language] ? body.language : /[ऀ-ॿ]/.test(text) ? "hi-IN" : "en-IN";
  const voice = VOICES.find((v) => v.id === body.voice) || VOICES[0];
  const pace = Math.max(0.6, Math.min(1.6, Number(body.pace) || 1));
  const style = String(body.style || "").replace(/[\r\n]+/g, " ").slice(0, 80);
  return { text, language, voice, pace, style };
}

export async function runVoiceover(req, input, { env = process.env } = {}) {
  const { fetchImpl } = ctx(req);
  const runners = {
    sarvam: () => sarvamSpeak({ ...input, apiKey: providerKey("sarvam", env), fetchImpl }),
    gemini: () => geminiSpeak({ ...input, apiKey: providerKey("gemini", env), fetchImpl })
  };
  const out = await runWithFallback("voiceover", runners, { env });
  return { ...out.result, provider: out.provider, fellBack: out.tried.map((t) => t.provider) };
}

export function parseTranslateInput(body = {}) {
  const text = String(body.text || "").trim();
  if (!text) throw userError("Type the script to translate first.");
  if (text.length > TRANSLATE_MAX_CHARS) throw userError(`Translate up to ${TRANSLATE_MAX_CHARS} characters at a time.`);
  const target = TARGETS[body.target] ? body.target : "hinglish";
  return { text, target };
}

export async function runTranslate(req, input, { env = process.env } = {}) {
  const { fetchImpl, genAI } = ctx(req);
  const task = input.target === "hinglish" ? "hinglish" : "translate";
  const system = translatePrompt(input.target);
  const user = `SCRIPT:\n${input.text}`;
  const runners = {
    sarvam: () => sarvamTranslate({ ...input, apiKey: providerKey("sarvam", env), fetchImpl }),
    claude: async () => ({ text: needText(await claudeTextJson({ system, user, apiKey: providerKey("claude", env), fetchImpl }), "translation") }),
    gemini: async () => ({ text: needText(await geminiTextJson({ system, user, apiKey: providerKey("gemini", env), genAI }), "translation") })
  };
  const keys = genAI ? { gemini: true, sarvam: providerKey("sarvam", env), claude: providerKey("claude", env) } : null;
  const out = await runWithFallback(task, runners, { env, keys });
  return { text: out.result.text, target: input.target, provider: out.provider, fellBack: out.tried.map((t) => t.provider) };
}

const SCRIPT_SYSTEM = `You write short voiceover scripts for Indian creators' Reels, Shorts and ads.
Open with a hook in the first line, keep sentences short and easy to say aloud, end with a clear call to action.
Write in the language the creator asks for (Hinglish = Hindi in English letters, mixed naturally with English).
Never invent prices, offers, phone numbers or claims the creator did not give.
Return JSON: {"text": string}.`;

export function parseScriptInput(body = {}) {
  const brief = String(body.brief || "").replace(/\s+/g, " ").trim().slice(0, 600);
  if (brief.length < 4) throw userError("Tell the AI what the video is about first.");
  const seconds = Math.max(5, Math.min(90, Math.round(Number(body.seconds) || 30)));
  const language = String(body.language || "hinglish").slice(0, 20);
  return { brief, seconds, language };
}

export async function runVoiceScript(req, input, { env = process.env } = {}) {
  const { fetchImpl, genAI } = ctx(req);
  const words = Math.round(input.seconds * 2.4);
  const user = `Video: ${input.brief}\nLanguage: ${input.language}\nLength: about ${input.seconds} seconds spoken (~${words} words).`;
  const runners = {
    claude: async () => ({ text: needText(await claudeTextJson({ system: SCRIPT_SYSTEM, user, apiKey: providerKey("claude", env), fetchImpl }), "script") }),
    sarvam: async () => ({ text: needText(await sarvamChatJson({ system: SCRIPT_SYSTEM, user, apiKey: providerKey("sarvam", env), fetchImpl }), "script") }),
    gemini: async () => ({ text: needText(await geminiTextJson({ system: SCRIPT_SYSTEM, user, apiKey: providerKey("gemini", env), genAI }), "script") })
  };
  const keys = genAI ? { gemini: true, sarvam: providerKey("sarvam", env), claude: providerKey("claude", env) } : null;
  const out = await runWithFallback("voice_script", runners, { env, keys });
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
