/**
 * Belvoid AI task specs (`edit/ai-task-specs.js`): the prompts, request shapes and answer
 * cleaners for every AI action, in ONE place.
 *
 * Used by the server (api/_lib/ai-tools.js and voice-tools.js, on Belvoid credits) and by
 * Belvoid Studio for PC (desktop/own-ai-tasks.js, on the user's own OpenRouter / Claude / Gemini
 * account after the ₹150 unlock). Same prompts, same cleaning, so both paths give the same result.
 * Exact copy in desktop/ai-task-specs.js (`node scripts/sync-shared.mjs`). Pure, no imports.
 */

export const TASK_SPECS_VERSION = "tasks/1";

// ------------------------------------------------------------------ transcription

export const SCRIPT_RULES = Object.freeze({
  auto: "Write each word in the script it is normally written in: English words in Latin letters, Hindi words in Devanagari. For Hinglish keep that mix exactly as spoken.",
  latin: "Write EVERYTHING in Latin letters. Hindi and other Indian-language words must be written in simple Roman spelling the way Indian creators type (Hinglish), e.g. 'kya baat hai'. Never use Devanagari.",
  devanagari: "Write Hindi words in Devanagari. Keep English words that were spoken in English in Latin letters."
});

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

export const transcribeUserText = (durSec) => `This audio is ${Number(durSec).toFixed(2)} seconds long. Return the JSON transcript.`;

/** Plain JSON schema (Gemini REST `responseJsonSchema`). */
export const TRANSCRIBE_JSON_SCHEMA = Object.freeze({
  type: "object",
  properties: {
    language: { type: "string", description: "Main spoken language code: en, hi, hinglish, mr, ta, te, bn, gu, pa, or multi." },
    words: {
      type: "array",
      description: "Every spoken word in order with start and end times in seconds from the start of this audio.",
      items: {
        type: "object",
        properties: {
          t: { type: "string", description: "The word exactly as spoken (attach punctuation to the word before it)." },
          s: { type: "number", description: "Start time in seconds, 2 decimals." },
          e: { type: "number", description: "End time in seconds, 2 decimals." }
        },
        required: ["t", "s", "e"]
      }
    }
  },
  required: ["language", "words"]
});

export const transcribeMaxTokens = (durSec) => Math.min(65536, 6000 + Math.ceil(Number(durSec) * 90));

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

// ------------------------------------------------------------------ best clips

export const HIGHLIGHTS_SYSTEM = `You are a senior short-form video producer. You find the moments in a long video that will work as standalone Reels / Shorts / TikToks.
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

/** Parse + clamp the clip-finder options exactly like the server does. */
export function highlightsOptions(body = {}) {
  const count = Math.max(1, Math.min(10, Math.round(Number(body.count) || 5)));
  const maxSec = Math.max(10, Math.min(180, Number(body.maxSec) || 60));
  const minSec = Math.max(5, Math.min(maxSec - 3, Number(body.minSec) || 15));
  const notes = String(body.notes || "").slice(0, 300);
  return { count, minSec, maxSec, notes };
}

export function highlightsUserPrompt({ sentences, count, minSec, maxSec, notes }) {
  const listing = sentences.map((s) => `[${s.i}] (${fmtTime(s.ts)}-${fmtTime(s.te)}, ${(s.te - s.ts).toFixed(1)}s) ${s.text}`).join("\n");
  return [`Find up to ${count} clips, each between ${minSec} and ${maxSec} seconds long.`, notes ? `Creator's notes: ${notes}` : "", "TRANSCRIPT SENTENCES:", listing]
    .filter(Boolean)
    .join("\n\n");
}

// ------------------------------------------------------------------ smart reframe

export const REFRAME_SYSTEM = `You track the main subject of a video for vertical reframing.
For each numbered frame return the bounding box of the subject a camera operator would keep in frame:
the person who is speaking or the main person (prefer their face and upper body); if there is no person, the main object of interest.
Use box_2d = [ymin, xmin, ymax, xmax] on a 0-1000 scale. Keep the same subject across frames unless it clearly changes.
Set found=false only when the frame is blank or has no clear subject.`;

export const REFRAME_JSON_SCHEMA = Object.freeze({
  type: "object",
  properties: {
    frames: {
      type: "array",
      items: {
        type: "object",
        properties: {
          i: { type: "integer" },
          found: { type: "boolean" },
          box_2d: { type: "array", items: { type: "integer" }, description: "[ymin, xmin, ymax, xmax] scaled 0-1000" }
        },
        required: ["i", "found"]
      }
    }
  },
  required: ["frames"]
});

export const reframeAsk = (n) => `Return the subject box for each of the ${n} frames.`;
export const REFRAME_CLAUDE_FORMAT = 'Return JSON: {"frames":[{"i":int,"found":bool,"box_2d":[ymin,xmin,ymax,xmax]}]} on a 0-1000 scale.';

/** Clean the frames the app sent (max 30, JPEG base64 under 200 KB each). */
export function sanitizeFrames(list) {
  return (Array.isArray(list) ? list : [])
    .slice(0, 30)
    .map((f) => ({ t: Number(f?.t) || 0, data: String(f?.jpegBase64 || f?.data || "").replace(/^data:[^,]+,/, "") }))
    .filter((f) => f.data && f.data.length < 200_000);
}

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

// ------------------------------------------------------------------ voice: languages, translate, script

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

export const VOICEOVER_MAX_CHARS = 600;
export const TRANSLATE_MAX_CHARS = 2000;

export const TRANSLATE_TARGETS = Object.freeze({
  hinglish: { code: "hi-IN", label: "Hinglish (Hindi written in English letters, natural code-mixed like Indian creators type)" },
  ...Object.fromEntries(Object.entries(VOICE_LANGS).map(([code, label]) => [code, { code, label: code === "hi-IN" ? "Hindi (Devanagari script)" : label }]))
});

export function translatePrompt(target) {
  const t = TRANSLATE_TARGETS[target] || TRANSLATE_TARGETS.hinglish;
  return [
    "You translate short video voiceover scripts for Indian creators.",
    `Rewrite the script in ${t.label}.`,
    "Keep the meaning, tone and length. Keep brand names, numbers, prices and @handles as they are.",
    "Write it so it sounds natural when spoken aloud, not like a word-by-word translation.",
    'Return JSON: {"text": string}.'
  ].join("\n");
}
export const translateUser = (text) => `SCRIPT:\n${text}`;

export const SCRIPT_SYSTEM = `You write short voiceover scripts for Indian creators' Reels, Shorts and ads.
Open with a hook in the first line, keep sentences short and easy to say aloud, end with a clear call to action.
Write in the language the creator asks for (Hinglish = Hindi in English letters, mixed naturally with English).
Never invent prices, offers, phone numbers or claims the creator did not give.
Return JSON: {"text": string}.`;

export function scriptUser({ brief, seconds, language }) {
  const words = Math.round(seconds * 2.4);
  return `Video: ${brief}\nLanguage: ${language}\nLength: about ${seconds} seconds spoken (~${words} words).`;
}

export const TEXT_JSON_SCHEMA = Object.freeze({ type: "object", properties: { text: { type: "string" } }, required: ["text"] });

function inputError(message) {
  const err = new Error(message);
  err.status = 400;
  err.statusCode = 400;
  return err;
}

/** Validate a voiceover request before any money moves. */
export function parseVoiceoverInput(body = {}) {
  const text = String(body.text || "").replace(/\s+/g, " ").trim();
  if (!text) throw inputError("Type the voiceover script first.");
  if (text.length > VOICEOVER_MAX_CHARS) throw inputError(`One voiceover part can be up to ${VOICEOVER_MAX_CHARS} characters. Belvoid Studio splits longer scripts for you; please update the app.`);
  const language = VOICE_LANGS[body.language] ? body.language : /[ऀ-ॿ]/.test(text) ? "hi-IN" : "en-IN";
  const voice = VOICES.find((v) => v.id === body.voice) || VOICES[0];
  const pace = Math.max(0.6, Math.min(1.6, Number(body.pace) || 1));
  const style = String(body.style || "").replace(/[\r\n]+/g, " ").slice(0, 80);
  return { text, language, voice, pace, style };
}

export function parseTranslateInput(body = {}) {
  const text = String(body.text || "").trim();
  if (!text) throw inputError("Type the script to translate first.");
  if (text.length > TRANSLATE_MAX_CHARS) throw inputError(`Translate up to ${TRANSLATE_MAX_CHARS} characters at a time.`);
  const target = TRANSLATE_TARGETS[body.target] ? body.target : "hinglish";
  return { text, target };
}

export function parseScriptInput(body = {}) {
  const brief = String(body.brief || "").replace(/\s+/g, " ").trim().slice(0, 600);
  if (brief.length < 4) throw inputError("Tell the AI what the video is about first.");
  const seconds = Math.max(5, Math.min(90, Math.round(Number(body.seconds) || 30)));
  const language = String(body.language || "hinglish").slice(0, 20);
  return { brief, seconds, language };
}

/** The instruction Gemini TTS reads before the script. */
export function ttsPrompt({ text, language, pace, style = "" }) {
  const speed = pace >= 1.15 ? "a little fast, energetic" : pace <= 0.9 ? "slow and calm" : "natural";
  const how = [style, `pace ${speed}`, `language ${VOICE_LANGS[language] || "as written"}`].filter(Boolean).join("; ");
  return `Read this voiceover aloud exactly as written (${how}):\n\n${text}`;
}

// ------------------------------------------------------------------ JSON out of a model answer

/** First JSON object in a model's text (handles ```json fences and chatter around it). */
export function parseJsonLoose(text) {
  const s = String(text || "").trim();
  if (!s) return null;
  try {
    return JSON.parse(s);
  } catch {
    // fall through
  }
  const fenced = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) {
    try {
      return JSON.parse(fenced[1]);
    } catch {
      // fall through
    }
  }
  const start = s.indexOf("{");
  const end = s.lastIndexOf("}");
  if (start >= 0 && end > start) {
    try {
      return JSON.parse(s.slice(start, end + 1));
    } catch {
      return null;
    }
  }
  return null;
}
