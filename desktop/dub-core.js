/**
 * Belvoid AI dubbing — pure helpers (`desktop/dub-core.js`, 2.13.0)
 *
 * Dub a clip or the whole video into another language: the transcript's sentences are translated
 * (in as few calls as fit), each sentence is spoken by an AI voice at the moment it was said, a
 * line that comes out longer than its slot plays up to 1.3x faster (pitch kept), and the original
 * voice is turned down or muted. Prices come from edit/ai-prices.js (real provider prices first).
 */

import { SARVAM, serverTaskCost, formatInr } from "./ai-prices.js";
import { sentencesFromWords } from "./transcript-core.js";
import { VOICE_PRICES, voiceoverCost, TRANSLATE_TARGETS } from "./voice-core.js";

export const DUB_MAX_SPEED = 1.3;
export const TRANSLATE_BATCH_CHARS = 1800; // server limit is 2000
/** Translated text is usually a little longer than the source (Hindi from English ≈ +10-20%). */
export const GROWTH = 1.15;

/** Voice language for a translate target. */
export function voiceLanguageFor(target) {
  if (target === "hinglish") return "hi-IN";
  return /^[a-z]{2}-IN$/.test(target) ? target : "hi-IN";
}
export const DUB_TARGETS = TRANSLATE_TARGETS;

/**
 * Sentences to dub between `from` and `to` (timeline seconds). Each has a slot: the time until
 * the next sentence starts (or 1.5 s after it ends for the last one, never past `to`).
 */
export function dubSegments(tlWords, { from = 0, to = Infinity } = {}) {
  const words = (tlWords || []).filter((w) => (w.ts + w.te) / 2 >= from && (w.ts + w.te) / 2 < to);
  const sents = sentencesFromWords(words, { maxWords: 28, gapBreakSec: 0.8 });
  return sents.map((s, i) => {
    const next = sents[i + 1];
    const slotEnd = next ? next.ts : Math.min(to, s.te + 1.5);
    return { i, text: s.text.trim(), ts: s.ts, te: s.te, slot: Math.max(0.3, Math.round((slotEnd - s.ts) * 1000) / 1000) };
  });
}

/** Group segments into translate calls of at most `max` characters (one line per segment). */
export function translateBatches(segments, max = TRANSLATE_BATCH_CHARS) {
  const out = [];
  let cur = [];
  let len = 0;
  for (const s of segments) {
    const n = s.text.length + 1;
    if (cur.length && len + n > max) {
      out.push(cur);
      cur = [];
      len = 0;
    }
    cur.push(s);
    len += n;
  }
  if (cur.length) out.push(cur);
  return out;
}

/** Split a translated batch back into lines; null when the line count doesn't match. */
export function splitTranslation(text, n) {
  const lines = String(text || "")
    .split(/\r?\n/)
    .map((l) => l.replace(/^\s*\d+[.)|:]\s*/, "").trim())
    .filter(Boolean);
  return lines.length === n ? lines : null;
}

/** How much faster a dubbed line plays to fit its slot (1 = normal, never above DUB_MAX_SPEED). */
export function fitSpeed(dubSec, slotSec) {
  if (!(dubSec > 0) || !(slotSec > 0) || dubSec <= slotSec) return 1;
  return Math.round(Math.min(DUB_MAX_SPEED, dubSec / slotSec) * 100) / 100;
}

/**
 * Price before anything runs. Real provider prices first: translate (Sarvam ₹ per 1,000
 * characters), the AI voice (Sarvam Bulbul ₹ per 1,000 characters) and, when the video has no
 * transcript yet, listening to it (Gemini). `credits` is what people without a plan pay.
 */
export function dubPrice(segments, { needsTranscript = false, durationSec = 0 } = {}) {
  const srcChars = segments.reduce((s, x) => s + x.text.length, 0);
  const outChars = Math.ceil(srcChars * GROWTH);
  const batches = translateBatches(segments).length;
  const rows = [];
  if (needsTranscript && durationSec > 0) {
    const c = serverTaskCost("transcribe", { durationSec }, "gemini-3.8-flash");
    rows.push({ id: "listen", label: `Listen (Gemini, ${Math.ceil(durationSec / 60)} min)`, inr: c.inr });
  }
  rows.push({ id: "translate", label: `Translate (Sarvam, ${srcChars.toLocaleString("en-IN")} characters at ${formatInr(SARVAM.translateInrPer1000Chars)}/1,000)`, inr: Math.round((srcChars / 1000) * SARVAM.translateInrPer1000Chars * 100) / 100 });
  rows.push({ id: "voice", label: `AI voice (Sarvam Bulbul, ≈${outChars.toLocaleString("en-IN")} characters at ${formatInr(SARVAM.ttsInrPer1000Chars)}/1,000)`, inr: Math.round((outChars / 1000) * SARVAM.ttsInrPer1000Chars * 100) / 100 });
  const providerInr = Math.round(rows.reduce((s, r) => s + r.inr, 0) * 100) / 100;
  const voiceCredits = segments.reduce((s, x) => s + voiceoverCost("x".repeat(Math.ceil(x.text.length * GROWTH))), 0);
  const listenCredits = needsTranscript && durationSec > 0 ? Math.max(1, Math.ceil(durationSec / 60)) : 0;
  const credits = listenCredits + batches * VOICE_PRICES.translatePerRun + voiceCredits;
  return { rows, providerInr, credits, srcChars, outChars, batches, lines: segments.length, text: `Real provider cost ≈ ${formatInr(providerInr)}` };
}
