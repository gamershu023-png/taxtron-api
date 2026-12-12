/**
 * Who pays for one AI action on Belvoid's servers, and how much (open pricing, 2.11.0).
 *
 *   - Users with a plan (₹150 "AI at cost" or ₹200 "Your own AI"): the AI balance pays the
 *     provider's real price for the tokens/characters the provider reports, zero markup
 *     (api/_lib/ai-balance.js, prices in edit/ai-prices.js).
 *   - Everyone else: the old Belvoid credits (welcome credits and credits bought before 2.11.0),
 *     at the old fixed prices, refunded in full when the AI fails.
 *
 * Runners report what they used with `meter(req, entry)`; this file turns that into rupees.
 *   { provider: "claude"|"gemini", model, usage: {inputTokens, outputTokens} | raw usage, audioSec? }
 *   { provider: "sarvam", kind: "tts"|"translate", chars }
 *   { provider: "sarvam", model: "sarvam-105b", usage }
 */
import { costOf, costFromUsage, estimateTask, creditBasis, serverTaskCost, serverModelFor, providerOfModel, SERVER_MODELS, SARVAM, USD_INR, TOKEN_RULES } from "../../edit/ai-prices.js";
import { getPassStatus } from "./byok-pass.js";
import { holdAiCost, settleAiCost, releaseAiHold, getAiBalance } from "./ai-balance.js";
import { reserveCreditAmount, settleOrRefundRun } from "./wallet.js";

export function meter(req, entry) {
  if (!req || !entry) return;
  if (!Array.isArray(req._aiMeter)) req._aiMeter = [];
  req._aiMeter.push(entry);
}

const r6 = (n) => Math.round(n * 1e6) / 1e6;
const PROVIDER_NAME = { claude: "anthropic", anthropic: "anthropic", gemini: "gemini", sarvam: "sarvam" };

/** Rupees for one meter entry. */
export function entryCost(e = {}) {
  const provider = PROVIDER_NAME[e.provider] || e.provider;
  if (provider === "sarvam" && (e.kind === "tts" || e.kind === "translate")) {
    const per = e.kind === "tts" ? SARVAM.ttsInrPer1000Chars : SARVAM.translateInrPer1000Chars;
    const exact = Math.round(((Number(e.chars) || 0) / 1000) * per * 10_000) / 10_000;
    return { inr: exact, usd: r6(exact / USD_INR.rate), model: e.kind === "tts" ? "sarvam-bulbul-v3" : "sarvam-translate", provider, tokens: { chars: Number(e.chars) || 0 } };
  }
  if (provider === "sarvam" && e.kind === "stt") {
    const exact = Math.round(((Number(e.audioSec) || 0) / 60) * SARVAM.sttInrPerMin * 10_000) / 10_000;
    return { inr: exact, usd: r6(exact / USD_INR.rate), model: "sarvam-saaras-v4", provider, tokens: { audioSec: Number(e.audioSec) || 0 } };
  }
  const u = e.usage || {};
  // Raw provider usage blocks (Gemini usageMetadata / Anthropic usage) give the full picture.
  if (u.promptTokenCount !== undefined || u.candidatesTokenCount !== undefined) {
    const c = costFromUsage({ format: "gemini", model: e.model, usage: u });
    return { inr: c.inr, usd: c.usd, model: c.model || e.model, provider, tokens: { input: c.input + c.audioIn + c.cacheRead, output: c.output } };
  }
  if (u.input_tokens !== undefined || u.output_tokens !== undefined) {
    const c = costFromUsage({ format: "anthropic", model: e.model, usage: u });
    return { inr: c.inr, usd: c.usd, model: c.model || e.model, provider, tokens: { input: c.input + c.cacheRead + c.cacheWrite, output: c.output } };
  }
  const inTok = Math.max(0, Number(u.inputTokens) || 0);
  const outTok = Math.max(0, Number(u.outputTokens) || 0);
  const audioIn = Math.min(inTok, Math.ceil((Number(e.audioSec) || 0) * TOKEN_RULES.geminiAudioTokensPerSec));
  const c = costOf({ model: e.model, input: inTok - audioIn, audioIn, output: outTok });
  return { inr: c.inr, usd: c.usd, model: c.model || e.model, provider, tokens: { input: inTok, output: outTok }, estimated: Boolean(u.estimated) };
}

/** Sum of all meter entries of a request. */
export function meterCost(entries = []) {
  let inr = 0;
  let usd = 0;
  const tokens = { input: 0, output: 0, chars: 0 };
  const models = [];
  let provider = "";
  for (const e of entries) {
    const c = entryCost(e);
    inr += c.inr;
    usd += c.usd;
    for (const k of Object.keys(tokens)) tokens[k] += Number(c.tokens?.[k]) || 0;
    if (c.model && !models.includes(c.model)) models.push(c.model);
    provider = c.provider || provider;
  }
  return { inr: Math.round(inr * 10_000) / 10_000, usd: r6(usd), model: models.join(" + "), provider, tokens, calls: entries.length };
}

/** Upper bound to hold before the action runs (₹). */
export function holdFor(task, estimateInput = {}, model = "") {
  if (model) {
    const c = serverTaskCost(task, estimateInput, model);
    return Math.max(c.highInr || c.inr * 1.4, c.inr) * 1.5;
  }
  const s = SERVER_MODELS[task];
  if (!s) return 2;
  if (s.provider === "sarvam") return creditBasis(task, estimateInput, 0).providerInr * 1.5;
  const e = estimateTask(task, estimateInput, { provider: s.provider, model: s.model });
  return e.highInr * 1.5;
}

/**
 * Run `work` and bill it. Returns { result, billing } where billing is
 *   { mode: "at_cost", cost: {inr, usd, model, provider, tokens}, aiBalanceInr, absorbedInr }
 *   { mode: "credits", creditsCharged, balanceAfter, basis }
 */
export async function billAction({ req, db, uid, task, estimateInput = {}, credits = 0, runId, kind, model = "" }, work) {
  const plan = await getPassStatus(db, uid).catch(() => ({ atCost: false }));
  req._aiMeter = [];
  if (plan.atCost) {
    const hold = await holdAiCost(db, uid, { runId: `${kind || task}_${runId || ""}`, holdInr: holdFor(task, estimateInput, model), kind: task });
    let result;
    try {
      result = await work();
    } catch (err) {
      await releaseAiHold(db, uid, hold.holdId).catch((e) => console.error(`[ai-billing] release failed ${hold.holdId}:`, e?.message || e));
      throw err;
    }
    const cost = meterCost(req._aiMeter);
    const settled = await settleAiCost(db, uid, hold.holdId, cost);
    console.log(`[ai-cost] ${JSON.stringify({ task, uid: uid.slice(0, 6), inr: cost.inr, usd: cost.usd, model: cost.model, tokens: cost.tokens })}`);
    return { result, billing: { mode: "at_cost", cost, aiBalanceInr: settled.balanceAfterInr, absorbedInr: settled.absorbedInr || 0 } };
  }
  const reservation = credits > 0 ? await reserveCreditAmount(db, uid, credits, runId, kind || task) : null;
  try {
    const result = await work();
    return {
      result,
      billing: { mode: "credits", creditsCharged: reservation?.required || 0, balanceAfter: reservation?.balanceAfter, cost: meterCost(req._aiMeter), basis: creditBasis(task, estimateInput, credits) }
    };
  } catch (err) {
    if (reservation) {
      try {
        await settleOrRefundRun(db, uid, reservation.runId, 0, 1);
      } catch (refundErr) {
        console.error(`[ai-billing] refund failed for ${reservation.runId}:`, refundErr?.message || refundErr);
      }
    }
    throw err;
  }
}

/** Fields every AI answer carries so the app can show the real cost after the action. */
export function billingFields(billing) {
  if (!billing) return {};
  if (billing.mode === "at_cost") {
    return { creditsCharged: 0, billing: "at_cost", cost: billing.cost, aiBalanceInr: billing.aiBalanceInr, ...(billing.absorbedInr ? { belvoidCoveredInr: billing.absorbedInr } : {}) };
  }
  return { creditsCharged: billing.creditsCharged, balanceAfter: billing.balanceAfter, billing: "credits", providerCost: billing.cost, creditBasis: billing.basis };
}

export { getAiBalance };

/**
 * The user's AI settings sent with a request (`body.ai = { level, models }`), turned into the
 * model and provider this server should try first for a task. Only allowed models are taken.
 */
export function aiChoice(body, task) {
  const settings = body && typeof body.ai === "object" && body.ai ? body.ai : null;
  if (!settings) return { model: "", provider: "" };
  const model = serverModelFor(task, settings);
  const p = providerOfModel(model);
  return { model, provider: p === "anthropic" ? "claude" : p };
}
