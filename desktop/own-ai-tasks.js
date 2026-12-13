/**
 * Belvoid Studio — single-call AI actions on the user's OWN AI account (`desktop/own-ai-tasks.js`).
 * Plan "Your own AI" (3 months or Lifetime). Pure and testable in Node.
 *
 * Same prompts and answer cleaning as Belvoid's server (shared file ai-task-specs.js), but the
 * request goes from this PC straight to OpenRouter / Anthropic / Google through the Tauri
 * command `byok_call`, which adds the saved key. Belvoid never sees the key or the money.
 *
 *   buildOwnRequest(task, input, {provider, model})  -> { body, format }
 *   parseOwnReply(task, {provider, model, status, body}, input) -> server-shaped result + cost
 *
 * The result has the same fields as /api/ai-assist and /api/transcribe answers, so Studio's
 * panels don't care who ran it. Every result carries `cost` (₹ and $, from the token counts the
 * provider reported × the published price in ai-prices.js; OpenRouter's own cost when it sends one).
 */

import {
  transcribeSystemPrompt,
  transcribeUserText,
  transcribeMaxTokens,
  TRANSCRIBE_JSON_SCHEMA,
  sanitizeChunkWords,
  HIGHLIGHTS_SYSTEM,
  sanitizeSentenceInput,
  highlightsOptions,
  highlightsUserPrompt,
  REFRAME_SYSTEM,
  REFRAME_JSON_SCHEMA,
  REFRAME_CLAUDE_FORMAT,
  reframeAsk,
  sanitizeFrames,
  framesToPoints,
  translatePrompt,
  translateUser,
  SCRIPT_SYSTEM,
  scriptUser,
  TEXT_JSON_SCHEMA,
  ttsPrompt,
  parseVoiceoverInput,
  parseTranslateInput,
  parseScriptInput,
  parseJsonLoose
} from "./ai-task-specs.js";
import { costFromUsage, OWN_AI_TASKS, PROVIDER_FORMAT } from "./ai-prices.js";

export const OWN_TASKS = Object.freeze(Object.keys(OWN_AI_TASKS).filter((t) => t !== "copilot"));

/** Can this provider do this task with the user's own key? */
export function ownCanRun(task, provider) {
  return Boolean(OWN_AI_TASKS[task]?.providers?.includes(provider));
}

function err(status, message, code) {
  return Object.assign(new Error(message), { status, code });
}

const JSON_ONLY = "\nReply with ONLY the JSON object, no other text.";

function anthropicBody({ model, system, content, maxTokens = 16000 }) {
  const body = { model, max_tokens: maxTokens, system, messages: [{ role: "user", content }] };
  // Claude 5.5 models think adaptively; keep it light for these one-shot jobs.
  if (/claude/i.test(model)) body.output_config = { effort: "low" };
  return body;
}

function geminiBody({ system, parts, schema = null, maxTokens = 16000, temperature = 0.3 }) {
  const generationConfig = { maxOutputTokens: maxTokens, temperature, responseMimeType: "application/json" };
  if (schema) generationConfig.responseJsonSchema = schema;
  return { systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts }], generationConfig };
}

/**
 * Normalise what the app sends to the server into what a task needs (same checks as the server).
 */
export function prepareInput(task, body = {}) {
  switch (task) {
    case "transcribe": {
      const audio = String(body.audioBase64 || "").replace(/^data:[^,]+,/, "");
      const durSec = Math.max(0, Number(body.durationSec) || 0);
      if (!audio) throw err(400, "No audio was sent.");
      if (!(durSec > 0) || durSec > 185) throw err(400, "Audio pieces must be between 0 and 3 minutes long.");
      const mime = ["audio/mpeg", "audio/mp3", "audio/wav", "audio/webm", "audio/ogg", "audio/mp4"].includes(body.audioMimeType) ? body.audioMimeType : "audio/mpeg";
      return {
        audio,
        mime: mime === "audio/mp3" ? "audio/mpeg" : mime,
        durSec,
        scriptPref: ["auto", "latin", "devanagari"].includes(body.scriptPref) ? body.scriptPref : "auto",
        vocab: String(body.vocabulary || "").replace(/[\r\n]+/g, ", ").slice(0, 300)
      };
    }
    case "highlights": {
      const sentences = sanitizeSentenceInput(body.sentences);
      if (sentences.length < 3) throw err(400, "Transcribe the video first. The clip finder needs at least a few sentences of speech.");
      return { sentences, ...highlightsOptions(body) };
    }
    case "reframe": {
      const frames = sanitizeFrames(body.frames);
      if (!frames.length) throw err(400, "No video frames were sent.");
      return { frames };
    }
    case "translate":
      return parseTranslateInput(body);
    case "voice_script":
      return parseScriptInput(body);
    case "voiceover":
      return parseVoiceoverInput(body);
    default:
      throw err(400, "This AI action can't run on your own account.");
  }
}

/** Provider request for one task. `input` comes from prepareInput. */
export function buildOwnRequest(task, input, { provider, model }) {
  const format = PROVIDER_FORMAT[provider];
  if (!format) throw err(400, "Pick OpenRouter, Claude or Gemini.");
  if (!ownCanRun(task, provider)) throw err(400, `${task} can't run on this provider.`, "OWN_AI_UNSUPPORTED");
  if (task === "transcribe") {
    return {
      format,
      body: geminiBody({
        system: transcribeSystemPrompt(input.scriptPref, input.vocab),
        parts: [{ inlineData: { data: input.audio, mimeType: input.mime } }, { text: transcribeUserText(input.durSec) }],
        schema: TRANSCRIBE_JSON_SCHEMA,
        maxTokens: transcribeMaxTokens(input.durSec),
        temperature: 0.1
      })
    };
  }
  if (task === "voiceover") {
    return {
      format,
      body: {
        contents: [{ role: "user", parts: [{ text: ttsPrompt(input) }] }],
        generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: input.voice.gemini } } } }
      }
    };
  }
  let system;
  let user;
  let schema = TEXT_JSON_SCHEMA;
  if (task === "highlights") {
    system = HIGHLIGHTS_SYSTEM;
    user = highlightsUserPrompt(input);
    schema = null;
  } else if (task === "translate") {
    system = translatePrompt(input.target);
    user = translateUser(input.text);
  } else if (task === "voice_script") {
    system = SCRIPT_SYSTEM;
    user = scriptUser(input);
  } else if (task === "reframe") {
    if (format === "gemini") {
      const parts = [];
      input.frames.forEach((f, i) => {
        parts.push({ text: `Frame ${i}:` });
        parts.push({ inlineData: { data: f.data, mimeType: "image/jpeg" } });
      });
      parts.push({ text: reframeAsk(input.frames.length) });
      return { format, body: geminiBody({ system: REFRAME_SYSTEM, parts, schema: REFRAME_JSON_SCHEMA, maxTokens: 8000, temperature: 0.1 }) };
    }
    const content = [];
    input.frames.forEach((f, i) => {
      content.push({ type: "text", text: `Frame ${i}:` });
      content.push({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: f.data } });
    });
    content.push({ type: "text", text: `${reframeAsk(input.frames.length)} ${REFRAME_CLAUDE_FORMAT}` });
    return { format, body: anthropicBody({ model, system: REFRAME_SYSTEM + JSON_ONLY, content }) };
  }
  if (format === "gemini") return { format, body: geminiBody({ system, parts: [{ text: user }], schema, temperature: task === "highlights" ? 0.4 : 0.5 }) };
  return { format, body: anthropicBody({ model, system: system + JSON_ONLY, content: [{ type: "text", text: user }] }) };
}

function providerName(provider) {
  return provider === "openrouter" ? "OpenRouter" : provider === "anthropic" ? "Claude" : "Gemini";
}

/** Turn a non-2xx provider answer into a plain message. */
export function ownProviderError(provider, status, bodyText = "") {
  const name = providerName(provider);
  if (status === 401 || status === 403) return err(401, `${name} refused your key. Check it in AI & costs.`, "BYOK_KEY");
  if (status === 402) return err(402, `Your ${name} account is out of credit or hit the spend limit you set there.`, "BYOK_NO_CREDIT");
  if (status === 429) return err(429, `${name} says you're sending too much right now${provider === "gemini" ? " (free-tier limits are low)" : ""}. Wait a minute and try again.`, "BYOK_RATE");
  if (status === 404) return err(400, `${name} doesn't know that model. Pick another one in AI & costs.`, "BYOK_MODEL");
  if (status >= 500) return err(502, `${name} had a problem. Please try again.`, "AI_FAILED");
  let msg = "";
  try {
    const j = JSON.parse(bodyText || "{}");
    msg = j?.error?.message || "";
  } catch {
    msg = "";
  }
  return err(400, `${name} didn't accept the request${msg ? `: ${String(msg).slice(0, 160)}` : "."}`, "BYOK_BAD_REQUEST");
}

function textOf(format, data) {
  if (format === "gemini") {
    const parts = data?.candidates?.[0]?.content?.parts || [];
    return parts
      .filter((p) => typeof p?.text === "string" && !p.thought)
      .map((p) => p.text)
      .join("");
  }
  return (Array.isArray(data?.content) ? data.content : [])
    .filter((b) => b?.type === "text")
    .map((b) => b.text)
    .join("\n");
}

const b64Chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function b64ToBytes(b64) {
  const clean = String(b64 || "").replace(/[^A-Za-z0-9+/]/g, "");
  const out = new Uint8Array(Math.floor((clean.length * 3) / 4));
  let o = 0;
  for (let i = 0; i < clean.length; i += 4) {
    const n = (b64Chars.indexOf(clean[i]) << 18) | (b64Chars.indexOf(clean[i + 1]) << 12) | ((b64Chars.indexOf(clean[i + 2]) & 63) << 6) | (b64Chars.indexOf(clean[i + 3]) & 63);
    if (o < out.length) out[o++] = (n >> 16) & 255;
    if (o < out.length && clean[i + 2] !== undefined) out[o++] = (n >> 8) & 255;
    if (o < out.length && clean[i + 3] !== undefined) out[o++] = n & 255;
  }
  return out;
}
function bytesToB64(bytes) {
  let s = "";
  let i = 0;
  for (; i + 2 < bytes.length; i += 3) {
    const n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
    s += b64Chars[(n >> 18) & 63] + b64Chars[(n >> 12) & 63] + b64Chars[(n >> 6) & 63] + b64Chars[n & 63];
  }
  if (i < bytes.length) {
    const n = (bytes[i] << 16) | ((bytes[i + 1] || 0) << 8);
    s += b64Chars[(n >> 18) & 63] + b64Chars[(n >> 12) & 63] + (i + 1 < bytes.length ? b64Chars[(n >> 6) & 63] : "=") + "=";
  }
  return s;
}

/** Headerless 16-bit PCM (what Gemini TTS sends) -> WAV, as base64. */
export function pcmToWavBase64(pcmB64, rate = 24000) {
  const pcm = b64ToBytes(pcmB64);
  if (pcm[0] === 0x52 && pcm[1] === 0x49 && pcm[2] === 0x46 && pcm[3] === 0x46) return pcmB64; // already RIFF
  const out = new Uint8Array(44 + pcm.length);
  const dv = new DataView(out.buffer);
  const w = (o, str) => [...str].forEach((c, i) => (out[o + i] = c.charCodeAt(0)));
  w(0, "RIFF");
  dv.setUint32(4, 36 + pcm.length, true);
  w(8, "WAVE");
  w(12, "fmt ");
  dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true);
  dv.setUint16(22, 1, true);
  dv.setUint32(24, rate, true);
  dv.setUint32(28, rate * 2, true);
  dv.setUint16(32, 2, true);
  dv.setUint16(34, 16, true);
  w(36, "data");
  dv.setUint32(40, pcm.length, true);
  out.set(pcm, 44);
  return bytesToB64(out);
}

/**
 * Provider answer -> the same shape the Belvoid server returns, plus `cost` and `billing:"own_ai"`.
 * reply = { status, body } from byok_call.
 */
export function parseOwnReply(task, { provider, model, status, body }, input, { at = Date.now() } = {}) {
  if (!(status >= 200 && status < 300)) throw ownProviderError(provider, status, body);
  let data;
  try {
    data = JSON.parse(body);
  } catch {
    throw err(502, "The AI's answer could not be read. Please try again.", "AI_FAILED");
  }
  const format = PROVIDER_FORMAT[provider];
  if (format === "gemini" && data?.promptFeedback?.blockReason) throw err(422, "The AI can't help with that request.", "REFUSED");
  if (format !== "gemini" && data?.stop_reason === "refusal") throw err(422, "The AI can't help with that request.", "REFUSED");
  const usage = format === "gemini" ? data?.usageMetadata || {} : data?.usage || {};
  const c = costFromUsage({ format, model, usage, at });
  const cost = { inr: c.inr, usd: c.usd, model: c.model || model, provider, reported: Boolean(c.reported), tokens: { input: c.input + c.audioIn + c.cacheRead + c.cacheWrite, output: c.output } };
  const base = { ok: true, model, provider, billing: "own_ai", creditsCharged: 0, cost };

  if (task === "voiceover") {
    const part = (data?.candidates?.[0]?.content?.parts || []).find((p) => p?.inlineData || p?.inline_data);
    const raw = part?.inlineData?.data || part?.inline_data?.data;
    if (!raw) throw err(502, "Gemini returned no audio.", "AI_FAILED");
    const mime = String(part?.inlineData?.mimeType || part?.inline_data?.mime_type || "").toLowerCase();
    const rate = Number((mime.match(/rate=(\d+)/) || [])[1]) || 24000;
    const isWav = mime.includes("wav");
    return { ...base, audioBase64: isWav ? raw : pcmToWavBase64(raw, rate), mimeType: "audio/wav", fellBack: [] };
  }

  const text = textOf(format, data);
  if (format !== "gemini" && data?.stop_reason === "max_tokens") throw err(502, "The AI's answer was cut off. Try a shorter request.", "AI_CUT_OFF");
  const parsed = parseJsonLoose(text);
  if (!parsed) throw err(502, "The AI's answer was not in the expected format. Please try again.", "AI_BAD_JSON");

  switch (task) {
    case "transcribe": {
      const words = sanitizeChunkWords(parsed.words, input.durSec);
      return { ...base, words, language: String(parsed.language || "").slice(0, 16) || "unknown", scriptPref: input.scriptPref, durationSec: input.durSec };
    }
    case "highlights": {
      if (!Array.isArray(parsed.clips) || !parsed.clips.length) throw err(502, "The AI found no clips. Try again or change the length.", "AI_FAILED");
      return { ...base, clips: parsed.clips.slice(0, input.count * 2) };
    }
    case "reframe":
      return { ...base, points: framesToPoints(input.frames, parsed.frames) };
    case "translate": {
      const t = String(parsed.text || "").trim();
      if (!t) throw err(502, "The AI returned an empty translation.", "AI_FAILED");
      return { ...base, text: t, target: input.target, fellBack: [] };
    }
    case "voice_script": {
      const t = String(parsed.text || "").trim();
      if (!t) throw err(502, "The AI returned an empty script.", "AI_FAILED");
      return { ...base, text: t.slice(0, 2400), fellBack: [] };
    }
    default:
      throw err(400, "Unknown task.");
  }
}

/**
 * Run one task on the user's own account.
 * @param {(req:{provider,model,body:string})=>Promise<{status:number, body:string}>} transport
 */
export async function runOwnTask(task, body, { provider, model, transport, at } = {}) {
  const input = prepareInput(task, body);
  const req = buildOwnRequest(task, input, { provider, model });
  const reply = await transport({ provider, model, body: JSON.stringify(req.body) });
  return parseOwnReply(task, { provider, model, status: reply.status, body: reply.body }, input, { at });
}
