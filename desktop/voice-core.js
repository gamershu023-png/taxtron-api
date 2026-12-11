/**
 * Belvoid AI voiceover — pure helpers shared by the desktop panel and tests.
 * Prices, voices and languages mirror api/_lib/voice-tools.js (tests check they match).
 */

export const VOICE_PRICES = Object.freeze({
  voiceoverCharsPerCredit: 300,
  translatePerRun: 1,
  scriptPerRun: 1
});

export const VOICEOVER_MAX_CHARS = 600;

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

export const VOICES = Object.freeze([
  { id: "priya", label: "Priya (female, warm)" },
  { id: "shubh", label: "Shubh (male, clear)" },
  { id: "ritu", label: "Ritu (female, bright)" },
  { id: "aditya", label: "Aditya (male, deep)" },
  { id: "kavya", label: "Kavya (female, soft)" },
  { id: "rahul", label: "Rahul (male, energetic)" }
]);

export const TRANSLATE_TARGETS = Object.freeze([
  ["hinglish", "Hinglish (Roman letters)"],
  ["hi-IN", "Hindi (देवनागरी)"],
  ["en-IN", "English"],
  ["mr-IN", "Marathi"],
  ["bn-IN", "Bengali"],
  ["ta-IN", "Tamil"],
  ["te-IN", "Telugu"],
  ["gu-IN", "Gujarati"],
  ["kn-IN", "Kannada"],
  ["ml-IN", "Malayalam"],
  ["pa-IN", "Punjabi"],
  ["od-IN", "Odia"]
]);

export const PROVIDER_NAMES = Object.freeze({ sarvam: "Sarvam", gemini: "Gemini", claude: "Claude" });

export function voiceoverCost(text) {
  const n = String(text || "").trim().length;
  return Math.max(1, Math.ceil(n / VOICE_PRICES.voiceoverCharsPerCredit));
}

/**
 * Split a script into parts of at most `max` characters, at sentence ends when possible
 * (. ! ? । and new lines), then at commas/spaces, and only as a last resort mid-word.
 */
export function splitScript(text, max = VOICEOVER_MAX_CHARS) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (!clean) return [];
  const sentences = clean.match(/[^.!?।]+[.!?।]+["')\]]*\s*|[^.!?।]+$/g) || [clean];
  const parts = [];
  let cur = "";
  const push = () => {
    if (cur.trim()) parts.push(cur.trim());
    cur = "";
  };
  for (let s of sentences) {
    s = s.trim();
    if (!s) continue;
    if (s.length > max) {
      push();
      let rest = s;
      while (rest.length > max) {
        let cut = Math.max(rest.lastIndexOf(", ", max), rest.lastIndexOf(" ", max));
        if (cut < max * 0.4) cut = max;
        parts.push(rest.slice(0, cut).trim());
        rest = rest.slice(cut).trim();
      }
      cur = rest;
      continue;
    }
    if ((cur ? cur.length + 1 : 0) + s.length > max) push();
    cur = cur ? `${cur} ${s}` : s;
  }
  push();
  return parts;
}

export function scriptCost(text) {
  return splitScript(text).reduce((sum, p) => sum + voiceoverCost(p), 0);
}

/** Seconds of speech, rough (for the estimate line before running). */
export function estimateSpeechSec(text, pace = 1) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  return Math.round((words / 2.5) / Math.max(0.5, Number(pace) || 1));
}

/** Join decoded parts (Float32 mono arrays, one sample rate) with a short gap between them. */
export function joinParts(chunks, rate, gapSec = 0.18) {
  const gap = Math.round(rate * gapSec);
  const total = chunks.reduce((n, c) => n + c.length, 0) + gap * Math.max(0, chunks.length - 1);
  const out = new Float32Array(total);
  let o = 0;
  chunks.forEach((c, i) => {
    out.set(c, o);
    o += c.length + (i < chunks.length - 1 ? gap : 0);
  });
  return out;
}

/** 16-bit PCM mono WAV bytes from Float32 samples. */
export function wavBytes(samples, rate) {
  const buf = new ArrayBuffer(44 + samples.length * 2);
  const v = new DataView(buf);
  const str = (o, s) => [...s].forEach((ch, i) => v.setUint8(o + i, ch.charCodeAt(0)));
  str(0, "RIFF");
  v.setUint32(4, 36 + samples.length * 2, true);
  str(8, "WAVE");
  str(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  str(36, "data");
  v.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) v.setInt16(44 + i * 2, Math.max(-32767, Math.min(32767, Math.round(samples[i] * 32767))), true);
  return new Uint8Array(buf);
}
