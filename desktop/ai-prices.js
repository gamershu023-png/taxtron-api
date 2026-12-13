/**
 * Belvoid open pricing — ONE table of real AI provider prices (`edit/ai-prices.js`).
 *
 * This file is the single place where provider prices live. It is shared by:
 *   - the server (api/_lib/*, imported as ../../edit/ai-prices.js),
 *   - the web editor (edit/), the website's /pricing page,
 *   - Belvoid Studio for PC (exact copy in desktop/ai-prices.js; run `node scripts/sync-shared.mjs`).
 * The server also sends this table to the desktop app (brain.prices), so a price change reaches
 * every installed app without an update.
 *
 * Rules:
 *   - Prices are the providers' own published list prices, copied by hand, with the page and the
 *     date we checked. Belvoid adds nothing on top. When a provider announces a change with a
 *     date, add it to `changes` so estimates switch on that day.
 *   - Estimates are estimates. After every call the app uses the token counts the provider
 *     reports (and OpenRouter's own `usage.cost` when it sends one). The provider's bill is final.
 *   - Pure ES module, no imports, works in Node and browsers.
 */

export const PRICES_VERSION = "2026-12-12";

/** Rupees per US dollar used to show ₹ next to $. Card/bank rates differ a little. */
export const USD_INR = Object.freeze({
  rate: 93,
  checkedOn: "2026-12-12",
  note: "RBI reference rate was about ₹92.9 per $1 in early December 2026. Your bank's card rate may add 1–3.5%."
});

export const SOURCES = Object.freeze({
  anthropic: "https://platform.claude.com/docs/en/about-claude/pricing",
  gemini: "https://ai.google.dev/gemini-api/docs/pricing",
  openrouter: "https://openrouter.ai/docs/faq",
  sarvam: "https://docs.sarvam.ai/api/getting-started/pricing"
});

/**
 * USD per 1 million tokens. `cacheRead` = cached input; `cacheWrite` = writing the cache
 * (Claude: 1.25× input for the 5-minute cache). `audioIn`/`audioOut` when audio is priced apart.
 * `over`: a higher price above a prompt size (tokens). `changes`: announced future prices.
 */
export const MODELS = Object.freeze([
  // ---- Anthropic (Claude) — also what OpenRouter passes through for anthropic/* models
  { id: "claude-sonnet-5-5", provider: "anthropic", label: "Claude Sonnet 5.5", input: 2, output: 10, cacheRead: 0.1, cacheWrite: 2.5, vision: true },
  { id: "claude-haiku-5-5", provider: "anthropic", label: "Claude Haiku 5.5", input: 0.1, output: 0.5, cacheRead: 0.01, cacheWrite: 0.125, vision: true, over: { tokens: 100_000, input: 0.5, output: 2.5 } },
  { id: "claude-opus-5-5", provider: "anthropic", label: "Claude Opus 5.5", input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5, vision: true },
  // ---- Google (Gemini API, paid tier). Free-tier keys pay nothing within Google's daily limits.
  {
    id: "gemini-3.8-flash",
    provider: "gemini",
    label: "Gemini 3.8 Flash",
    input: 0.75,
    output: 3.75,
    cacheRead: 0.075,
    audioIn: 0.75,
    vision: true,
    audio: true,
    freeTier: true,
    changes: [{ from: "2027-01-01", input: 1.5, output: 7.5, cacheRead: 0.15, audioIn: 1.5 }]
  },
  { id: "gemini-3.1-flash-lite", provider: "gemini", label: "Gemini 3.1 Flash-Lite", input: 0.25, output: 1.5, cacheRead: 0.025, audioIn: 0.5, vision: true, audio: true, freeTier: true },
  { id: "gemini-3.5-flash-lite", provider: "gemini", label: "Gemini 3.5 Flash-Lite", input: 0.3, output: 2.5, cacheRead: 0.03, audioIn: 0.3, vision: true, audio: true, freeTier: true },
  { id: "gemini-3.1-pro-preview", provider: "gemini", label: "Gemini 3.1 Pro", input: 2, output: 12, cacheRead: 0.2, audioIn: 2, vision: true, audio: true, over: { tokens: 200_000, input: 4, output: 18 } },
  // Speech (text in, audio out). Audio output is 25 tokens per second.
  { id: "gemini-3.8-flash-tts", provider: "gemini", label: "Gemini 3.8 Flash TTS (voice)", input: 0.5, output: 9, tts: true, changes: [{ from: "2027-01-01", input: 1, output: 18 }] },
  { id: "gemini-3.8-flash-lite-tts", provider: "gemini", label: "Gemini 3.8 Flash-Lite TTS (voice)", input: 0.5, output: 6, tts: true, changes: [{ from: "2027-01-01", input: 1, output: 12 }] },
  // ---- Sarvam (used on Belvoid credits only; prices are in rupees, see SARVAM)
  { id: "sarvam-105b", provider: "sarvam", label: "Sarvam 105B (chat)", inr: true, input: 10, output: 25, cacheRead: 0.25 }
]);

/** Sarvam bills in rupees (before GST). */
export const SARVAM = Object.freeze({
  ttsInrPer1000Chars: 3, // Bulbul v3
  translateInrPer1000Chars: 2, // Mayura / Sarvam-Translate
  sttInrPerMin: 0.49
});

/** What a middleman adds. OpenRouter: no markup on model prices, a fee when you buy credit. */
export const FEES = Object.freeze({
  openrouter: { creditFeePct: 5.5, minUsd: 0.8, note: "OpenRouter passes model prices through without markup and adds 5.5% (min $0.80) when you buy credit with a card (5% with crypto)." },
  anthropic: { creditFeePct: 0, note: "Billed by Anthropic at the prices above, plus taxes where they apply." },
  gemini: { creditFeePct: 0, note: "Billed by Google at the prices above. Free-tier keys pay nothing within Google's limits (Google may use free-tier data to improve its products)." }
});

/** Documented token rules used for estimates. */
export const TOKEN_RULES = Object.freeze({
  geminiAudioTokensPerSec: 32, // ai.google.dev "audio understanding": 32 tokens per second of audio
  geminiTtsTokensPerSec: 25, // $9/1M and $0.00225 per 10 s of audio => 25 tokens/s
  geminiImageTokens: 258, // per image up to 384 px; bigger images are tiled at 768x768, 258 each
  claudeImagePixelsPerToken: 750, // Claude: tokens ≈ width × height / 750 (images up to ~1.15 MP)
  charsPerTokenLatin: 4, // ~4 characters per token for English / Hinglish in Latin letters
  charsPerTokenIndic: 1.5 // Devanagari and other Indic scripts use more tokens per character
});

const BY_ID = new Map(MODELS.map((m) => [m.id, m]));

/** Name the price row for an id; OpenRouter ids like `anthropic/claude-sonnet-5.5` map to Claude. */
export function resolveModelId(id) {
  const raw = String(id || "").trim().toLowerCase();
  if (BY_ID.has(raw)) return raw;
  const tail = raw.includes("/") ? raw.split("/").pop() : raw;
  const dashed = tail.replace(/(\d)\.(\d)/g, "$1-$2");
  if (BY_ID.has(dashed)) return dashed;
  if (BY_ID.has(tail)) return tail;
  return "";
}

/**
 * Price row in force on `at` (Date, ms or ISO). Unknown models get a careful guess marked
 * `guess: true`, so the spend guard still works.
 */
export function priceOf(id, at = Date.now()) {
  const key = resolveModelId(id);
  const row = key ? BY_ID.get(key) : null;
  if (!row) {
    const m = String(id || "").toLowerCase();
    const guess = /haiku|lite|mini|nano/.test(m) ? { input: 0.5, output: 3 } : /opus|pro|ultra/.test(m) ? { input: 5, output: 25 } : { input: 2, output: 12 };
    return { id: String(id || ""), label: String(id || "Unknown model"), ...guess, cacheRead: guess.input * 0.1, cacheWrite: guess.input * 1.25, guess: true };
  }
  const when = typeof at === "number" ? at : Date.parse(at instanceof Date ? at.toISOString() : String(at)) || Date.now();
  let out = { ...row };
  for (const c of row.changes || []) {
    if (when >= Date.parse(`${c.from}T00:00:00Z`)) out = { ...out, ...c, changedFrom: c.from };
  }
  delete out.changes;
  return out;
}

/** The next announced change for a model, or null. */
export function nextChange(id, at = Date.now()) {
  const row = BY_ID.get(resolveModelId(id));
  const when = typeof at === "number" ? at : Date.parse(String(at)) || Date.now();
  return (row?.changes || []).find((c) => Date.parse(`${c.from}T00:00:00Z`) > when) || null;
}

const r6 = (n) => Math.round(n * 1e6) / 1e6;
const r2 = (n) => Math.round(n * 100) / 100;

export function usdToInr(usd, rate = USD_INR.rate) {
  return r2((Number(usd) || 0) * (Number(rate) || USD_INR.rate));
}

/**
 * Cost of one call from token counts. All counts default to 0.
 * @returns {{usd:number, inr:number, model:string, guess?:boolean}}
 */
export function costOf({ model, input = 0, output = 0, cacheRead = 0, cacheWrite = 0, audioIn = 0, at = Date.now(), rate = USD_INR.rate } = {}) {
  const p = priceOf(model, at);
  const promptTokens = input + cacheRead + cacheWrite + audioIn;
  const big = p.over && promptTokens > p.over.tokens ? p.over : null;
  const inP = big ? big.input : p.input;
  const outP = big ? big.output : p.output;
  const readP = p.cacheRead ?? inP * 0.1;
  const writeP = p.cacheWrite ?? inP * 1.25;
  const audioP = p.audioIn ?? inP;
  const amount = (input * inP + cacheRead * readP + cacheWrite * writeP + audioIn * audioP + output * outP) / 1e6;
  if (p.inr) {
    // Sarvam: the table is already in rupees.
    return { inr: r2(amount), usd: r6(amount / (Number(rate) || USD_INR.rate)), model: p.id, ...(p.guess ? { guess: true } : {}) };
  }
  return { usd: r6(amount), inr: usdToInr(amount, rate), model: p.id, ...(p.guess ? { guess: true } : {}) };
}

/**
 * Token counts from a provider's usage block.
 * Anthropic / OpenRouter (Messages format): input_tokens, output_tokens, cache_read_input_tokens,
 * cache_creation_input_tokens, and OpenRouter's `cost` (USD) when present.
 * Gemini: promptTokenCount, candidatesTokenCount, thoughtsTokenCount, cachedContentTokenCount,
 * promptTokensDetails[{modality:"AUDIO", tokenCount}].
 */
export function tokensFromUsage(format, usage = {}) {
  const n = (v) => Math.max(0, Number(v) || 0);
  if (format === "gemini") {
    const cached = n(usage.cachedContentTokenCount);
    const audio = (Array.isArray(usage.promptTokensDetails) ? usage.promptTokensDetails : [])
      .filter((d) => String(d?.modality || "").toUpperCase() === "AUDIO")
      .reduce((s, d) => s + n(d.tokenCount), 0);
    return {
      input: Math.max(0, n(usage.promptTokenCount) - cached - audio),
      audioIn: audio,
      cacheRead: cached,
      cacheWrite: 0,
      output: n(usage.candidatesTokenCount) + n(usage.thoughtsTokenCount)
    };
  }
  return {
    input: n(usage.input_tokens),
    audioIn: 0,
    cacheRead: n(usage.cache_read_input_tokens),
    cacheWrite: n(usage.cache_creation_input_tokens),
    output: n(usage.output_tokens),
    reportedUsd: Number.isFinite(Number(usage.cost)) && Number(usage.cost) >= 0 && usage.cost !== null && usage.cost !== "" ? Number(usage.cost) : null
  };
}

/** Actual cost of one answer: provider-reported counts × table, or OpenRouter's own cost. */
export function costFromUsage({ format, model, usage, at = Date.now(), rate = USD_INR.rate }) {
  const t = tokensFromUsage(format, usage);
  const c = costOf({ model, ...t, at, rate });
  if (t.reportedUsd !== null && t.reportedUsd !== undefined) {
    return { ...c, ...t, usd: r6(t.reportedUsd), inr: usdToInr(t.reportedUsd, rate), reported: true };
  }
  return { ...c, ...t };
}

// ------------------------------------------------------------------ token estimates

/** Rough tokens for text: Latin ~4 chars/token, Indic scripts ~1.5 chars/token. */
export function estimateTextTokens(text) {
  const s = String(text || "");
  if (!s) return 0;
  let indic = 0;
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (c >= 0x0900 && c <= 0x0dff) indic += 1;
  }
  const latin = s.length - indic;
  return Math.ceil(latin / TOKEN_RULES.charsPerTokenLatin + indic / TOKEN_RULES.charsPerTokenIndic);
}

export function estimateImageTokens(provider, width = 512, height = 288) {
  if (provider === "gemini") {
    if (width <= 384 && height <= 384) return TOKEN_RULES.geminiImageTokens;
    return Math.ceil(width / 768) * Math.ceil(height / 768) * TOKEN_RULES.geminiImageTokens;
  }
  const scale = Math.min(1, Math.sqrt(1_150_000 / Math.max(1, width * height)));
  return Math.ceil((width * scale * height * scale) / TOKEN_RULES.claudeImagePixelsPerToken);
}

export function formatUsd(usd) {
  const v = Number(usd) || 0;
  if (v === 0) return "$0";
  if (v < 0.01) return `$${v.toFixed(4)}`;
  if (v < 1) return `$${v.toFixed(3)}`;
  return `$${v.toFixed(2)}`;
}
export function formatInr(inr) {
  const v = Number(inr) || 0;
  if (v === 0) return "₹0";
  if (v < 0.1) return `₹${v.toFixed(3)}`;
  if (v < 10) return `₹${v.toFixed(2)}`;
  if (v < 1000) return `₹${Math.round(v * 10) / 10}`;
  return `₹${Math.round(v).toLocaleString("en-IN")}`;
}
/** "₹0.42 ($0.0045)" */
export function formatCost(c) {
  return `${formatInr(c?.inr)} (${formatUsd(c?.usd)})`;
}

// ------------------------------------------------------------------ what each AI action costs

/** Formats per provider: Claude-style Messages (anthropic, openrouter) or Gemini. */
export const PROVIDER_FORMAT = Object.freeze({ anthropic: "anthropic", openrouter: "anthropic", gemini: "gemini" });

/**
 * Which AI actions can run on which of the user's own providers.
 * Transcribing needs audio input and voiceover needs speech output: only Gemini keys do that.
 */
export const OWN_AI_TASKS = Object.freeze({
  copilot: { label: "Copilot plan", providers: ["openrouter", "anthropic", "gemini"] },
  highlights: { label: "Find best clips", providers: ["openrouter", "anthropic", "gemini"] },
  reframe: { label: "Smart reframe (per batch of frames)", providers: ["openrouter", "anthropic", "gemini"] },
  translate: { label: "Translate / Hinglish", providers: ["openrouter", "anthropic", "gemini"] },
  voice_script: { label: "Write a voiceover script", providers: ["openrouter", "anthropic", "gemini"] },
  transcribe: { label: "Transcribe (word by word)", providers: ["gemini"] },
  voiceover: { label: "AI voiceover", providers: ["gemini"] }
});

const COPILOT_SHAPE = { quick: { turns: 2, base: 10_000, out: 1_500 }, plan: { turns: 3, base: 11_000, out: 5_000 }, pro: { turns: 4, base: 12_000, out: 9_000 } };

/**
 * Token estimate for one action, before it runs.
 * input: { durationSec, chars, sentences (array or count), transcriptChars, frames, frameWidth,
 *          frameHeight, seconds, mode, transcriptMinutes }
 * @returns {{input:number, output:number, audioIn:number, cacheRead:number, cacheWrite:number, spread:[number,number]}}
 */
export function estimateTaskTokens(task, input = {}, provider = "gemini") {
  const caches = PROVIDER_FORMAT[provider] === "anthropic";
  const t = { input: 0, output: 0, audioIn: 0, cacheRead: 0, cacheWrite: 0, spread: [0.7, 1.4] };
  switch (task) {
    case "transcribe": {
      const sec = Math.max(0, Number(input.durationSec) || 0);
      t.audioIn = Math.ceil(sec * TOKEN_RULES.geminiAudioTokensPerSec);
      t.input = 450; // instructions
      // ~2.6 words/s of speech, ~14 tokens per JSON word entry {"t":"word","s":1.23,"e":1.5}
      t.output = Math.ceil(sec * 2.6 * 14);
      t.spread = [0.5, 1.3];
      break;
    }
    case "highlights": {
      // Each sentence is sent as "[i] (m:ss-m:ss, 4.2s) text": ~9 tokens of numbers plus the words.
      const listTokens = Array.isArray(input.sentences)
        ? input.sentences.reduce((s, x) => s + 9 + estimateTextTokens(x?.text || ""), 0)
        : Number(input.transcriptChars)
          ? Math.ceil(Number(input.transcriptChars) / TOKEN_RULES.charsPerTokenLatin)
          : (Number(input.sentences) || 0) * 31;
      t.input = 420 + listTokens;
      t.output = 160 * Math.max(1, Number(input.count) || 5) + 600; // clips JSON + some thinking
      t.spread = [0.6, 1.8];
      break;
    }
    case "reframe": {
      const n = Math.max(1, Math.min(30, Number(input.frames) || 12));
      t.input = 250 + n * (estimateImageTokens(provider, input.frameWidth || 512, input.frameHeight || 288) + 6);
      t.output = n * 28 + 300;
      t.spread = [0.7, 1.6];
      break;
    }
    case "translate": {
      const chars = Number(input.chars) || String(input.text || "").length;
      const inTok = input.text ? estimateTextTokens(input.text) : Math.ceil(chars / 3);
      t.input = 160 + inTok;
      t.output = Math.ceil(inTok * 1.6) + 300;
      t.spread = [0.6, 2];
      break;
    }
    case "voice_script": {
      const sec = Math.max(5, Math.min(90, Number(input.seconds) || 30));
      t.input = 220 + estimateTextTokens(input.brief || "x".repeat(200));
      t.output = Math.ceil(sec * 2.4 * 2.2) + 400;
      t.spread = [0.6, 2];
      break;
    }
    case "voiceover": {
      // Gemini TTS: text in, ~25 audio tokens per spoken second (about 15 characters per second).
      const chars = Number(input.chars) || String(input.text || "").length;
      t.input = 40 + (input.text ? estimateTextTokens(input.text) : Math.ceil(chars / 3));
      t.output = Math.ceil((chars / 15) * TOKEN_RULES.geminiTtsTokensPerSec);
      t.spread = [0.7, 1.4];
      break;
    }
    case "copilot": {
      const shape = COPILOT_SHAPE[input.mode] || COPILOT_SHAPE.plan;
      const tr = Math.max(0, Number(input.transcriptMinutes) || 0) * 900;
      const prompt = shape.base + tr;
      if (caches) {
        t.cacheWrite = prompt;
        t.cacheRead = prompt * (shape.turns - 1);
        t.input = 600 * shape.turns;
      } else {
        t.input = prompt * shape.turns;
      }
      t.output = shape.out;
      t.spread = [0.6, 1.8];
      break;
    }
    default:
      t.input = 1000;
      t.output = 1000;
      t.spread = [0.5, 2];
  }
  return t;
}

/**
 * Estimated cost for one action on one model.
 * @returns {{usd, inr, lowInr, highInr, lowUsd, highUsd, tokens, model, text, freeTier}}
 */
export function estimateTask(task, input = {}, { provider = "gemini", model, at = Date.now(), rate = USD_INR.rate } = {}) {
  const tokens = estimateTaskTokens(task, input, provider);
  const c = costOf({ model, ...tokens, at, rate });
  const [lo, hi] = tokens.spread;
  const p = priceOf(model, at);
  const out = {
    model: c.model || String(model || ""),
    tokens,
    usd: c.usd,
    inr: c.inr,
    lowUsd: r6(c.usd * lo),
    highUsd: r6(c.usd * hi),
    lowInr: r2(c.inr * lo),
    highInr: r2(c.inr * hi),
    freeTier: Boolean(p.freeTier && provider === "gemini"),
    guess: Boolean(c.guess)
  };
  out.text = `≈ ${formatInr(out.inr)} (${formatUsd(out.usd)})${out.freeTier ? ", free on Google's free tier" : ""}`;
  return out;
}

// ------------------------------------------------------------------ Belvoid credits, explained

/** What one credit costs in each pack (₹ per credit). Mirrors api/_lib/wallet.js CREDIT_PACKS. */
export const CREDIT_PACK_RATES = Object.freeze([
  { id: "starter_200", inr: 199, credits: 200 },
  { id: "creator_550", inr: 499, credits: 550 },
  { id: "studio_pro_1800", inr: 1499, credits: 1800 },
  { id: "agency_5200", inr: 3999, credits: 5200 }
]);
export const CREDIT_INR_RANGE = Object.freeze({
  max: r2(Math.max(...CREDIT_PACK_RATES.map((p) => p.inr / p.credits))),
  min: r2(Math.min(...CREDIT_PACK_RATES.map((p) => p.inr / p.credits)))
});

/**
 * The model Belvoid's own servers use for each credit action, so the app can show what the
 * provider charges us next to the credits you pay. Keep in step with api/_lib/ai-fallback.js.
 */
export const SERVER_MODELS = Object.freeze({
  transcribe: { provider: "gemini", model: "gemini-3.8-flash" },
  highlights: { provider: "anthropic", model: "claude-sonnet-5-5" },
  reframe: { provider: "gemini", model: "gemini-3.8-flash" },
  translate: { provider: "sarvam", kind: "translate" },
  voice_script: { provider: "anthropic", model: "claude-sonnet-5-5" },
  voiceover: { provider: "sarvam", kind: "tts" },
  copilot_quick: { provider: "anthropic", model: "claude-haiku-5-5" },
  copilot_plan: { provider: "anthropic", model: "claude-sonnet-5-5" },
  copilot_pro: { provider: "anthropic", model: "claude-opus-5-5" },
  content_gen: { provider: "anthropic", model: "claude-sonnet-5-5" }
});

/**
 * Provider cost behind a credit action (what Belvoid pays), and what the credits are worth.
 * `credits` is what the app charges. Returns { credits, creditsInrLow, creditsInrHigh, providerInr, providerUsd, model, text }.
 */
export function creditBasis(task, input = {}, credits = 0, { at = Date.now() } = {}) {
  const key = task === "copilot" ? `copilot_${input.mode || "plan"}` : task;
  const s = SERVER_MODELS[key] || SERVER_MODELS.highlights;
  let providerInr = 0;
  let providerUsd = 0;
  let model = s.model || (s.kind === "tts" ? "sarvam-bulbul-v3" : "sarvam-translate");
  if (s.provider === "sarvam") {
    const chars = Number(input.chars) || String(input.text || "").length || 300;
    providerInr = r2((chars / 1000) * (s.kind === "tts" ? SARVAM.ttsInrPer1000Chars : SARVAM.translateInrPer1000Chars));
    providerUsd = r6(providerInr / USD_INR.rate);
  } else {
    const e = estimateTask(task === "content_gen" ? "voice_script" : task, input, { provider: s.provider, model: s.model, at });
    providerInr = e.inr;
    providerUsd = e.usd;
  }
  const lowInr = r2(credits * CREDIT_INR_RANGE.min);
  const highInr = r2(credits * CREDIT_INR_RANGE.max);
  return {
    credits,
    creditsInrLow: lowInr,
    creditsInrHigh: highInr,
    providerInr,
    providerUsd,
    model,
    text: `${credits} credit${credits === 1 ? "" : "s"} (${formatInr(lowInr)}–${formatInr(highInr)}) · provider cost ≈ ${formatInr(providerInr)} on ${model}`
  };
}

/** A plain snapshot for the app or the /pricing page. */
export function priceTable(at = Date.now()) {
  return {
    version: PRICES_VERSION,
    usdInr: USD_INR,
    sources: SOURCES,
    fees: FEES,
    sarvam: SARVAM,
    tokenRules: TOKEN_RULES,
    models: MODELS.map((m) => {
      const p = priceOf(m.id, at);
      const next = nextChange(m.id, at);
      return { ...p, next };
    })
  };
}

// ------------------------------------------------------------------ AI roles and quality levels

/**
 * Belvoid uses several AIs, each with one job (a "role"). The user picks a level for all of them
 * in one click (Saver / Balanced / Best) and can change the model of any single role.
 * `importance` (1-5) says how much that role decides the final video, so the app can say where
 * spending more pays off. Recommendations follow api/_lib/ai-fallback.js and the prices above.
 */
export const LEVELS = Object.freeze([
  { id: "saver", label: "Saver", blurb: "Cheapest models that still do the job well. Good for drafts and lots of videos." },
  { id: "balanced", label: "Balanced", blurb: "Recommended. Strong models where they matter, cheap ones elsewhere." },
  { id: "best", label: "Best", blurb: "Top models for every role. Best plans and captions, costs the most." }
]);
export const DEFAULT_LEVEL = "balanced";

export const ROLES = Object.freeze([
  {
    id: "director",
    label: "Director (Copilot planner)",
    tasks: ["copilot"],
    importance: 5,
    why: "Reads your project and transcript and plans every cut, caption and effect. A smarter director makes the biggest difference to the final video.",
    levels: { saver: "claude-haiku-5-5", balanced: "claude-sonnet-5-5", best: "claude-opus-5-5" },
    // On Belvoid's servers the director needs Claude's tool use; with your own key any model works.
    serverModels: ["claude-haiku-5-5", "claude-sonnet-5-5", "claude-opus-5-5"]
  },
  {
    id: "transcriber",
    label: "Transcriber (word-by-word captions)",
    tasks: ["transcribe"],
    importance: 5,
    why: "Turns speech into words with timings. Captions, silence cuts and text editing all build on it, so mistakes here show up everywhere.",
    levels: { saver: "gemini-3.1-flash-lite", balanced: "gemini-3.8-flash", best: "gemini-3.1-pro-preview" },
    serverModels: ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-3.1-pro-preview"],
    needs: "audio"
  },
  {
    id: "clip_finder",
    label: "Clip finder (best moments)",
    tasks: ["highlights"],
    importance: 4,
    why: "Picks the moments with a hook and a payoff for Reels and Shorts. Better judgement means clips people watch to the end.",
    levels: { saver: "gemini-3.8-flash", balanced: "claude-sonnet-5-5", best: "claude-opus-5-5" },
    serverModels: ["gemini-3.8-flash", "claude-haiku-5-5", "claude-sonnet-5-5", "claude-opus-5-5", "sarvam-105b"]
  },
  {
    id: "writer",
    label: "Writer (scripts, translation, Hinglish)",
    tasks: ["translate", "voice_script"],
    importance: 3,
    why: "Writes voiceover scripts and translates them. Sarvam is made for Indian languages and is very cheap; Claude writes the most natural hooks.",
    levels: { saver: "claude-haiku-5-5", balanced: "sarvam-105b", best: "claude-sonnet-5-5" },
    serverModels: ["sarvam-105b", "gemini-3.8-flash", "claude-haiku-5-5", "claude-sonnet-5-5"]
  },
  {
    id: "voice",
    label: "Voice (AI voiceover)",
    tasks: ["voiceover"],
    importance: 3,
    why: "Reads your script aloud. Sarvam Bulbul sounds the most natural in Indian languages; Gemini voices are cheaper per second.",
    levels: { saver: "gemini-3.8-flash-lite-tts", balanced: "gemini-3.8-flash-tts", best: "sarvam-bulbul-v3" },
    serverModels: ["gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts", "sarvam-bulbul-v3"],
    needs: "speech"
  },
  {
    id: "reframer",
    label: "Reframer (keeps the speaker in a 9:16 crop)",
    tasks: ["reframe"],
    importance: 2,
    why: "Finds the speaker in a few frames so vertical crops follow them. Even cheap vision models do this well.",
    levels: { saver: "gemini-3.1-flash-lite", balanced: "gemini-3.8-flash", best: "gemini-3.8-flash" },
    serverModels: ["gemini-3.1-flash-lite", "gemini-3.8-flash", "claude-sonnet-5-5"],
    needs: "vision"
  },
  {
    id: "designer",
    label: "Designer (Library: stickers, titles, 3D)",
    tasks: ["content_gen"],
    importance: 2,
    why: "Designs new Library items when nothing fits. Results are checked and shared, so a mid-range model is plenty.",
    levels: { saver: "gemini-3.8-flash", balanced: "claude-sonnet-5-5", best: "claude-opus-5-5" },
    serverModels: ["gemini-3.8-flash", "claude-sonnet-5-5", "claude-opus-5-5"]
  }
]);

/** Sarvam's voice is priced per character; give it a price row so tables can show it. */
export const EXTRA_MODELS = Object.freeze([{ id: "sarvam-bulbul-v3", provider: "sarvam", label: "Sarvam Bulbul v3 (voice)", inrPer1000Chars: SARVAM.ttsInrPer1000Chars }]);

const ROLE_BY_ID = new Map(ROLES.map((r) => [r.id, r]));
const ROLE_BY_TASK = new Map(ROLES.flatMap((r) => r.tasks.map((t) => [t, r])));

export function roleFor(taskOrRole) {
  return ROLE_BY_ID.get(taskOrRole) || ROLE_BY_TASK.get(taskOrRole) || null;
}

export function providerOfModel(model) {
  const m = String(model || "");
  if (/^sarvam/.test(m)) return "sarvam";
  if (/^gemini/.test(m)) return "gemini";
  if (/claude/.test(m)) return "anthropic";
  return "";
}

/**
 * The model Belvoid's server will use for a role: the user's own pick when it is allowed for
 * that role, else the level's recommendation.
 * settings = { level: "saver"|"balanced"|"best", models: { [roleId]: modelId } }
 */
export function serverModelFor(taskOrRole, settings = {}) {
  const role = roleFor(taskOrRole);
  if (!role) return "";
  const pick = String(settings?.models?.[role.id] || "").trim();
  if (pick && role.serverModels.includes(pick)) return pick;
  const level = LEVELS.some((l) => l.id === settings?.level) ? settings.level : DEFAULT_LEVEL;
  return role.levels[level];
}

/**
 * The model to use with the user's own account (Plan 2). Maps the level's pick to the provider
 * the user connected: Claude models on anthropic/openrouter, Gemini models on gemini.
 */
export const OWN_LEVEL_MODELS = Object.freeze({
  anthropic: { saver: "claude-haiku-5-5", balanced: "claude-sonnet-5-5", best: "claude-opus-5-5" },
  openrouter: { saver: "anthropic/claude-haiku-5.5", balanced: "anthropic/claude-sonnet-5.5", best: "anthropic/claude-opus-5.5" },
  gemini: { saver: "gemini-3.1-flash-lite", balanced: "gemini-3.8-flash", best: "gemini-3.1-pro-preview" }
});
export function ownModelFor(taskOrRole, provider, settings = {}) {
  const role = roleFor(taskOrRole);
  const pick = String(settings?.ownModels?.[role?.id]?.[provider] || "").trim();
  if (pick) return pick;
  const level = LEVELS.some((l) => l.id === settings?.level) ? settings.level : DEFAULT_LEVEL;
  if (role?.id === "voice" && provider === "gemini") return level === "saver" ? "gemini-3.8-flash-lite-tts" : "gemini-3.8-flash-tts";
  if (role?.id === "reframer" && provider === "gemini") return level === "saver" ? "gemini-3.1-flash-lite" : "gemini-3.8-flash";
  return (OWN_LEVEL_MODELS[provider] || {})[level] || "";
}

/** A typical video's worth of work, to compare levels: 10-minute talk -> transcript, 5 clips,
 *  one Copilot plan, a 30 s script + voice, one reframe batch, one Library design. */
export const TYPICAL_VIDEO = Object.freeze({
  transcribe: { durationSec: 600 },
  highlights: { sentences: 120, count: 5 },
  copilot: { mode: "plan", transcriptMinutes: 10 },
  voice_script: { seconds: 30 },
  translate: { chars: 450 },
  voiceover: { chars: 450 },
  reframe: { frames: 12 },
  content_gen: { seconds: 30 }
});

/** Cost of one task on Belvoid's servers with a given model (₹ and $). */
export function serverTaskCost(task, input, model, at = Date.now()) {
  if (model === "sarvam-bulbul-v3") {
    const chars = Number(input.chars) || String(input.text || "").length;
    const inr = (chars / 1000) * SARVAM.ttsInrPer1000Chars;
    return { inr: r2(inr), usd: r6(inr / USD_INR.rate), model };
  }
  if (model === "sarvam-105b" && task === "translate") {
    const chars = Number(input.chars) || String(input.text || "").length;
    const inr = (chars / 1000) * SARVAM.translateInrPer1000Chars;
    return { inr: r2(inr), usd: r6(inr / USD_INR.rate), model: "sarvam-translate" };
  }
  const provider = providerOfModel(model) === "anthropic" ? "anthropic" : "gemini";
  const e = estimateTask(task === "content_gen" ? "voice_script" : task, input, { provider, model, at });
  return { inr: e.inr, usd: e.usd, model: e.model, lowInr: e.lowInr, highInr: e.highInr };
}

/** Per-role and total cost of a typical video at a level (or with custom picks). */
export function levelCost(settings = {}, input = TYPICAL_VIDEO, at = Date.now()) {
  const rows = ROLES.map((role) => {
    const model = serverModelFor(role.id, settings);
    let inr = 0;
    let usd = 0;
    for (const task of role.tasks) {
      const c = serverTaskCost(task, input[task] || {}, model, at);
      inr += c.inr;
      usd += c.usd;
    }
    return { role: role.id, label: role.label, importance: role.importance, model, inr: r2(inr), usd: r6(usd) };
  });
  return { rows, inr: r2(rows.reduce((s, r) => s + r.inr, 0)), usd: r6(rows.reduce((s, r) => s + r.usd, 0)) };
}

// ------------------------------------------------------------------ AI Auto-Cut (2.12.0)

/**
 * AI Auto-Cut (Essential / Pro Studio / Ultra) on Belvoid's servers. With a plan it is billed like
 * every other action: the real token cost of the director + reviewer calls, from the AI balance.
 * The server's cost controller (api/_lib/cost-controller.js) never lets one run pass AUTO_CUT_CAP_INR,
 * so that is what gets held while it runs. Without a plan, the welcome credits pay the old fixed
 * price (AUTO_CUT_CREDITS).
 * Typical tokens are for a ~60 s clip with audio; a 5-minute clip costs about 2-3x more.
 */
export const AUTO_CUT_CAP_INR = 28;
export const AUTO_CUT_CREDITS = Object.freeze({ essential: 12, pro: 45, ultra: 90 });
export const AUTO_CUT_TIERS = Object.freeze({
  essential: { label: "Essential", calls: [{ model: "gemini-3.8-flash", input: 12_000, output: 6_000 }, { model: "gemini-3.8-flash", input: 6_000, output: 1_500 }] },
  pro: { label: "Pro Studio", calls: [{ model: "gemini-3.1-pro-preview", input: 12_000, output: 6_000 }, { model: "gemini-3.8-flash", input: 6_000, output: 1_500 }] },
  ultra: { label: "Ultra", calls: [{ model: "gemini-3.1-pro-preview", input: 14_000, output: 6_500 }, { model: "gemini-3.8-flash", input: 6_000, output: 1_500 }] }
});

/** Typical real cost of one Auto-Cut run: { inr, usd, lowInr, highInr, capInr, text }. */
export function autoCutEstimate(tier = "essential", { durationSec = 60, at = Date.now() } = {}) {
  const spec = AUTO_CUT_TIERS[tier] || AUTO_CUT_TIERS.essential;
  const scale = Math.max(0.5, Math.min(3, (Number(durationSec) || 60) / 60));
  let inr = 0;
  let usd = 0;
  for (const c of spec.calls) {
    const cost = costOf({ model: c.model, input: Math.round(c.input * scale), output: c.output, at });
    inr += cost.inr;
    usd += cost.usd;
  }
  const out = { tier, inr: r2(inr), usd: r6(usd), lowInr: r2(inr * 0.5), highInr: r2(Math.min(AUTO_CUT_CAP_INR, inr * 2)), capInr: AUTO_CUT_CAP_INR };
  out.text = `≈ ${formatInr(out.inr)}`;
  return out;
}

/* ---------- Belvoid plans (2.16.0, auto-pay 2.17.0): what the plans cost, in ₹ (India) and US$ (elsewhere) ----------
   The server's copy is api/_lib/byok-pass.js (PLANS); tests/ai-prices.test.mjs checks they match. */
export const PLAN_TERM_DAYS = 90;
export const PLAN_PRICES = Object.freeze({
  ai_3m_150: Object.freeze({ id: "ai_3m_150", plan: "at_cost", name: "Belvoid AI at cost", inr: 150, usd: 1.99, termDays: 90 }),
  own_ai_3m_200: Object.freeze({ id: "own_ai_3m_200", plan: "own_ai", name: "Your own AI", inr: 200, usd: 2.49, termDays: 90 }),
  // 1-year auto-pay (2.17.0): charged every 3 months, 4 times, then it ends. Stop early anytime, no fee.
  ai_autopay_129: Object.freeze({ id: "ai_autopay_129", plan: "at_cost", name: "Belvoid AI at cost, auto-pay", inr: 129, usd: 1.69, termDays: 90, autopay: true, cycles: 4 }),
  own_ai_autopay_150: Object.freeze({ id: "own_ai_autopay_150", plan: "own_ai", name: "Your own AI, auto-pay", inr: 150, usd: 1.89, termDays: 90, autopay: true, cycles: 4 }),
  lifetime_1500: Object.freeze({ id: "lifetime_1500", plan: "own_ai", name: "Belvoid Lifetime", inr: 1500, usd: 17.99, lifetime: true }),
  own_ai_upgrade_50: Object.freeze({ id: "own_ai_upgrade_50", plan: "own_ai", name: "Upgrade to Your own AI", inr: 50, usd: 0.59, upgrade: true })
});
/** AI balance top-ups: rupees in India, dollars elsewhere ($1 adds ₹93 of AI). */
export const BALANCE_TOPUPS = Object.freeze({
  INR: Object.freeze([100, 250, 500, 1000].map((inr) => Object.freeze({ id: `ai_balance_${inr}`, inr, adds: inr }))),
  USD: Object.freeze([2, 5, 10, 20].map((usd) => Object.freeze({ id: `ai_balance_usd_${usd}`, usd, adds: usd * 93 })))
});
/** "₹1,500" or "$17.99" for a plan id in a currency. */
export function formatPlanPrice(id, currency = "INR") {
  const p = PLAN_PRICES[id];
  if (!p) return "";
  return currency === "USD" ? `$${p.usd.toFixed(2)}` : `₹${p.inr.toLocaleString("en-IN")}`;
}
/** Guess the display currency in a browser when the server can't say: India time zone or en-IN = INR. */
export function guessCurrency(tz = "", lang = "") {
  const z = String(tz || "");
  if (/^Asia\/(Kolkata|Calcutta)$/.test(z)) return "INR";
  if (/-IN$/i.test(String(lang || ""))) return "INR";
  // Unknown or UTC-style zones say nothing about where someone is: rupees, as the server defaults.
  return z && z.includes("/") && !/^Etc\//.test(z) ? "USD" : "INR";
}
