/**
 * Belvoid Studio — "Your own AI" engine (`desktop/byok-core.js`), pure and testable in Node.
 *
 * Runs the same Copilot loop as the server (api/_lib/copilot.js) but on this PC, with the user's
 * own AI account, so no Belvoid credits are spent:
 *   - OpenRouter (default): "Connect with OpenRouter" signs in on openrouter.ai and gives this app a
 *     key with the spend limit the user picked there. Anthropic Messages format.
 *   - Claude key (Anthropic Console) and Gemini key (Google AI Studio), pasted once.
 * The key never reaches JavaScript: `transport` is the Tauri command `byok_call`, which adds it.
 * The "brain" (system prompt, tools, model list, prices) comes from the server only for the
 * "Your own AI" plan (₹200 for 3 months or part of ₹1,500 Lifetime; 2.16.0). Plans go through the same shape check (plan-shape.js) and later
 * the same preview / 40% guard / one-Undo apply as Copilot with credits. Export is never a step.
 *
 * `createByokRunner(...).call(body)` speaks the server's contract (docs/copilot-api.md):
 * `{action:"start"|"continue"}` -> `{ok, status:"tool_calls"|"plan"|"message", calls|plan|message, ...}`
 * so the Copilot panel can swap transports without other changes.
 */

import { validatePlan as checkPlanShape } from "./plan-shape.js";
import { costFromUsage, estimateTask, priceOf, PROVIDER_FORMAT, USD_INR, formatInr, formatUsd } from "./ai-prices.js";

export const BYOK_PASS_URL = "https://belvoid.com/pricing/?buy=own_ai_3m_200#plans";
export const AT_COST_URL = "https://belvoid.com/pricing/?buy=ai_3m_150#plans";
export const LIFETIME_URL = "https://belvoid.com/pricing/?buy=lifetime_1500#plans";
export const UPGRADE_URL = "https://belvoid.com/pricing/?buy=own_ai_upgrade_50#plans";
export const AUTOPAY_AT_COST_URL = "https://belvoid.com/pricing/?buy=ai_autopay_129#plans";
export const AUTOPAY_OWN_AI_URL = "https://belvoid.com/pricing/?buy=own_ai_autopay_150#plans";
export const TOPUP_URL = "https://belvoid.com/pricing/?buy=ai_balance_250#ai-balance";
export const PREFS_KEY = "belvoid_byok_v1";
export const SPEND_KEY = "belvoid_byok_spend_v1";
export const BRAIN_KEY = "belvoid_byok_brain_v1";

export const PROVIDERS = Object.freeze({
  openrouter: Object.freeze({ id: "openrouter", label: "OpenRouter", how: "Sign in on openrouter.ai, no key to copy. Set your own spend limit there.", format: "anthropic", keyUrl: "https://openrouter.ai/settings/credits" }),
  anthropic: Object.freeze({ id: "anthropic", label: "Claude key", how: "Paste an API key from console.anthropic.com (API keys). Billed to your Anthropic account.", format: "anthropic", keyUrl: "https://console.anthropic.com/settings/keys" }),
  gemini: Object.freeze({ id: "gemini", label: "Gemini key", how: "Paste an API key from aistudio.google.com. Google's free tier works within its daily limits.", format: "gemini", keyUrl: "https://aistudio.google.com/apikey" })
});
export const PROVIDER_IDS = Object.freeze(Object.keys(PROVIDERS));

/** Used until the server's list arrives (the server's list wins). USD per million tokens. */
export const FALLBACK_MODELS = Object.freeze({
  openrouter: [
    { id: "anthropic/claude-sonnet-5.5", label: "Claude Sonnet 5.5 via OpenRouter (recommended)", input: 2, output: 10, cacheRead: 0.1, default: true },
    { id: "anthropic/claude-haiku-5.5", label: "Claude Haiku 5.5 via OpenRouter (cheapest)", input: 0.1, output: 0.5, cacheRead: 0.01 },
    { id: "anthropic/claude-opus-5.5", label: "Claude Opus 5.5 via OpenRouter (best plans)", input: 4, output: 20, cacheRead: 0.2 }
  ],
  anthropic: [
    { id: "claude-sonnet-5-5", label: "Claude Sonnet 5.5 (recommended)", input: 2, output: 10, cacheRead: 0.1, default: true },
    { id: "claude-haiku-5-5", label: "Claude Haiku 5.5 (cheapest, quick edits)", input: 0.1, output: 0.5, cacheRead: 0.01 },
    { id: "claude-opus-5-5", label: "Claude Opus 5.5 (best plans, costs more)", input: 4, output: 20, cacheRead: 0.2 }
  ],
  gemini: [
    { id: "gemini-3.8-flash", label: "Gemini 3.8 Flash (recommended, free tier)", input: 0.75, output: 3.75, cacheRead: 0.075, default: true },
    { id: "gemini-3.1-flash-lite", label: "Gemini 3.1 Flash-Lite (cheapest, free tier)", input: 0.25, output: 1.5, cacheRead: 0.025 },
    { id: "gemini-3.1-pro-preview", label: "Gemini 3.1 Pro (best plans, paid key)", input: 2, output: 12 }
  ]
});

export const DEFAULT_PREFS = Object.freeze({ engine: "credits", models: {}, monthlyLimitInr: 500, runLimitInr: 60 });
const INR_PER_USD = USD_INR.rate;
const MAX_TOOL_OUTPUT_CHARS = 150_000;

// ------------------------------------------------------------------ prefs, spend, brain cache

function readJson(storage, key, fallback) {
  try {
    const v = JSON.parse(storage?.getItem?.(key) || "null");
    return v && typeof v === "object" ? v : fallback;
  } catch {
    return fallback;
  }
}
function writeJson(storage, key, v) {
  try {
    storage?.setItem?.(key, JSON.stringify(v));
  } catch {
    // storage blocked: works for this session only
  }
}

export function loadPrefs(storage) {
  const p = { ...DEFAULT_PREFS, ...readJson(storage, PREFS_KEY, {}) };
  if (!["credits", ...PROVIDER_IDS].includes(p.engine)) p.engine = "credits";
  p.models = p.models && typeof p.models === "object" ? p.models : {};
  p.monthlyLimitInr = clampNum(p.monthlyLimitInr, 0, 100000, DEFAULT_PREFS.monthlyLimitInr);
  p.runLimitInr = clampNum(p.runLimitInr, 1, 10000, DEFAULT_PREFS.runLimitInr);
  return p;
}
export function savePrefs(storage, prefs) {
  writeJson(storage, PREFS_KEY, prefs);
}
function clampNum(v, lo, hi, d) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d;
}

export const monthKey = (now = Date.now()) => new Date(now).toISOString().slice(0, 7);

/**
 * This month's AI spend on this PC, worked out from each answer's token counts, with a log of the
 * last 200 actions (what, which model, tokens, ₹ and $). `source`: "own_ai" (your key) or
 * "at_cost" (Belvoid AI balance) or "credits".
 */
export function createSpendLedger(storage, now = () => Date.now()) {
  const read = () => {
    const v = readJson(storage, SPEND_KEY, {});
    const log = Array.isArray(v.log) ? v.log : [];
    return v.month === monthKey(now())
      ? { month: v.month, inr: Number(v.inr) || 0, usd: Number(v.usd) || 0, runs: Number(v.runs) || 0, atCostInr: Number(v.atCostInr) || 0, log }
      : { month: monthKey(now()), inr: 0, usd: 0, runs: 0, atCostInr: 0, log: log.slice(-200) };
  };
  return {
    get: read,
    add(cost, { newRun = false, task = "copilot", model = "", provider = "", source = "own_ai" } = {}) {
      const cur = read();
      const entry = { at: new Date(now()).toISOString(), task, model: model || cost?.model || "", provider: provider || cost?.provider || "", source, inr: round2(cost?.inr || 0), usd: round6(cost?.usd || 0), tokens: cost?.tokens || { input: cost?.input || 0, output: cost?.output || 0 } };
      const own = source === "own_ai";
      const next = {
        month: cur.month,
        inr: own ? round2(cur.inr + (cost?.inr || 0)) : cur.inr,
        usd: own ? round6(cur.usd + (cost?.usd || 0)) : cur.usd,
        atCostInr: source === "at_cost" ? round2(cur.atCostInr + (cost?.inr || 0)) : cur.atCostInr,
        runs: cur.runs + (newRun ? 1 : 0),
        log: [...cur.log, entry].slice(-200)
      };
      writeJson(storage, SPEND_KEY, next);
      return next;
    },
    reset() {
      writeJson(storage, SPEND_KEY, { month: monthKey(now()), inr: 0, usd: 0, runs: 0, atCostInr: 0, log: [] });
    }
  };
}

/** Last brain + pass end, so a short offline spell doesn't lock a paid user out. */
export function cacheBrain(storage, { brain, pass }, now = Date.now()) {
  // Lifetime plans have no end date: keep the cache for 30 days after the last online check.
  const expiresAt = pass?.expiresAt || new Date(now + 30 * 24 * 3600 * 1000).toISOString();
  if (brain && pass?.active) writeJson(storage, BRAIN_KEY, { brain, expiresAt, plan: pass.plan || "own_ai", savedAt: new Date(now).toISOString() });
}
export function cachedBrain(storage, now = Date.now()) {
  const v = readJson(storage, BRAIN_KEY, null);
  if (!v?.brain || !v.expiresAt || Date.parse(v.expiresAt) <= now) return null;
  return v;
}

// ------------------------------------------------------------------ models and prices

export function modelsFor(provider, brain = null) {
  const list = brain?.models?.[provider];
  return Array.isArray(list) && list.length ? list : FALLBACK_MODELS[provider] || [];
}
export function defaultModel(provider, brain = null) {
  const list = modelsFor(provider, brain);
  return (list.find((m) => m.default) || list[0] || { id: "" }).id;
}
export function chosenModel(prefs, provider, brain = null) {
  const m = String(prefs?.models?.[provider] || "").trim();
  return m || defaultModel(provider, brain);
}
export function priceFor(provider, model, brain = null) {
  const hit = modelsFor(provider, brain).find((m) => m.id === model);
  if (hit) return hit;
  // Unknown/custom model: assume a mid-price model so the guard still bites.
  return /haiku|lite|mini|flash/i.test(model) ? { input: 0.5, output: 3 } : /opus|pro/i.test(model) ? { input: 4, output: 20 } : { input: 2, output: 12 };
}

const round2 = (n) => Math.round(n * 100) / 100;
const round6 = (n) => Math.round(n * 1e6) / 1e6;

/**
 * Cost of one answer. Anthropic/OpenRouter `usage` or Gemini `usageMetadata`. OpenRouter also
 * reports the real `usage.cost` (USD); that wins when present.
 */
export function usageCost(provider, model, usage = {}, brain = null) {
  const rate = Number(brain?.inrPerUsd) || INR_PER_USD;
  const c = costFromUsage({ format: PROVIDER_FORMAT[provider] || "anthropic", model, usage, rate });
  return { input: c.input + c.audioIn, output: c.output, cacheRead: c.cacheRead, cacheWrite: c.cacheWrite, usd: round6(c.usd), inr: round2(c.inr), reported: Boolean(c.reported) };
}

/** Cost range for one Copilot run with the user's own AI (ai-prices.js estimate). */
export function estimateRun({ provider, model, mode = "plan", transcriptMinutes = 0, brain = null } = {}) {
  const rate = Number(brain?.inrPerUsd) || INR_PER_USD;
  const e = estimateTask("copilot", { mode, transcriptMinutes }, { provider, model, rate });
  const free = provider === "gemini" && Boolean(priceOf(model).freeTier);
  return {
    lowInr: e.lowInr,
    highInr: e.highInr,
    usd: e.usd,
    inr: e.inr,
    tokens: e.tokens,
    text: `about ${formatInr(e.lowInr)}–${formatInr(e.highInr)} (${formatUsd(e.lowUsd)}–${formatUsd(e.highUsd)}) on your ${PROVIDERS[provider]?.label || "AI"} account${free ? " (free on Google's free tier)" : ""}`
  };
}

// ------------------------------------------------------------------ request builders

function stripLocal(messages) {
  return messages.map(({ role, content }) => ({ role, content }));
}

export function buildAnthropicBody({ brain, provider, model, mode, messages }) {
  const cfg = brain?.modes?.[mode] || { effort: "medium", maxTokens: 16000 };
  const claude = /claude/i.test(model);
  const body = {
    model,
    max_tokens: cfg.maxTokens || 16000,
    system: [{ type: "text", text: brain.system, cache_control: { type: "ephemeral" } }],
    tools: brain.tools,
    tool_choice: { type: "auto" },
    messages: stripLocal(messages)
  };
  if (claude) {
    body.thinking = { type: "adaptive" };
    body.output_config = { effort: cfg.effort || "medium" };
  }
  if (provider === "anthropic") body.cache_control = { type: "ephemeral" };
  return body;
}

function geminiSchema(schema, plain) {
  if (!plain) return schema;
  // Older Gemini schema dialect: drop keywords it rejects.
  const walk = (s) => {
    if (Array.isArray(s)) return s.map(walk);
    if (!s || typeof s !== "object") return s;
    const out = {};
    for (const [k, v] of Object.entries(s)) {
      if (k === "additionalProperties" || k === "$schema") continue;
      out[k] = walk(v);
    }
    return out;
  };
  return walk(schema);
}

/** Anthropic-shaped history -> Gemini `generateContent` request. */
export function buildGeminiBody({ brain, mode, messages, plainSchema = false }) {
  const cfg = brain?.modes?.[mode] || { maxTokens: 16000 };
  const names = new Map();
  const contents = [];
  for (const m of messages) {
    if (m.role === "assistant") {
      for (const b of m.content || []) if (b.type === "tool_use") names.set(b.id, b.name);
      if (Array.isArray(m._geminiParts) && m._geminiParts.length) {
        contents.push({ role: "model", parts: m._geminiParts });
      } else {
        const parts = (m.content || [])
          .map((b) => (b.type === "text" ? { text: b.text } : b.type === "tool_use" ? { functionCall: { name: b.name, args: b.input || {} } } : null))
          .filter(Boolean);
        if (parts.length) contents.push({ role: "model", parts });
      }
      continue;
    }
    const parts = [];
    for (const b of Array.isArray(m.content) ? m.content : [{ type: "text", text: String(m.content || "") }]) {
      if (b.type === "text") parts.push({ text: b.text });
      else if (b.type === "tool_result") {
        const name = names.get(b.tool_use_id) || "tool";
        const text = typeof b.content === "string" ? b.content : JSON.stringify(b.content);
        const fr = { name, response: b.is_error ? { error: text } : { result: text } };
        if (String(b.tool_use_id || "").startsWith("gid:")) fr.id = String(b.tool_use_id).slice(4);
        parts.push({ functionResponse: fr });
      }
    }
    if (parts.length) contents.push({ role: "user", parts });
  }
  return {
    systemInstruction: { parts: [{ text: brain.system }] },
    contents,
    tools: [
      {
        functionDeclarations: brain.tools.map((t) =>
          plainSchema
            ? { name: t.name, description: t.description, parameters: geminiSchema(t.input_schema, true) }
            : { name: t.name, description: t.description, parametersJsonSchema: t.input_schema }
        )
      }
    ],
    toolConfig: { functionCallingConfig: { mode: "AUTO" } },
    generationConfig: { maxOutputTokens: cfg.maxTokens || 16000 }
  };
}

/** Gemini answer -> {content (Anthropic blocks), stop_reason, usage, rawParts}. */
export function parseGeminiResponse(data, turn = 0) {
  const block = data?.promptFeedback?.blockReason;
  const cand = Array.isArray(data?.candidates) ? data.candidates[0] : null;
  const parts = Array.isArray(cand?.content?.parts) ? cand.content.parts : [];
  const content = [];
  parts.forEach((p, i) => {
    if (p?.functionCall?.name) {
      const id = p.functionCall.id ? `gid:${p.functionCall.id}` : `g${turn}_${i}`;
      content.push({ type: "tool_use", id, name: String(p.functionCall.name), input: p.functionCall.args && typeof p.functionCall.args === "object" ? p.functionCall.args : {} });
    } else if (typeof p?.text === "string" && !p.thought) {
      content.push({ type: "text", text: p.text });
    }
  });
  const fr = String(cand?.finishReason || "");
  let stop = content.some((b) => b.type === "tool_use") ? "tool_use" : "end_turn";
  if (block || /SAFETY|PROHIBITED|BLOCKLIST|SPII|RECITATION/.test(fr)) stop = "refusal";
  else if (fr === "MAX_TOKENS") stop = "max_tokens";
  return { content, stop_reason: stop, usage: data?.usageMetadata || {}, rawParts: parts };
}

// ------------------------------------------------------------------ the loop

function httpError(status, message, extra = {}) {
  return Object.assign(new Error(message), { status, ...extra });
}

function providerError(provider, status, bodyText) {
  let msg = "";
  try {
    const j = JSON.parse(bodyText || "{}");
    msg = j?.error?.message || j?.error?.metadata?.raw || (typeof j?.error === "string" ? j.error : "") || "";
  } catch {
    msg = "";
  }
  const name = PROVIDERS[provider]?.label || "Your AI";
  if (status === 401 || status === 403) return httpError(401, `${name} refused the key. Check it in AI & costs, or connect again.`, { code: "BYOK_KEY" });
  if (status === 402) return httpError(402, `Your ${name} account is out of credit or hit the spend limit you set there. Add credit on their site, or switch to Belvoid AI at cost in AI & costs.`, { code: "BYOK_NO_CREDIT" });
  if (status === 429) return httpError(429, `${name} says you're sending too much right now${provider === "gemini" ? " (free-tier limits are low)" : ""}. Wait a minute and try again.`, { code: "BYOK_RATE", data: { retryAfterSec: 60 } });
  if (status === 404) return httpError(400, `${name} doesn't know that model. Pick another model in AI & costs.`, { code: "BYOK_MODEL" });
  if (status >= 500) return httpError(502, `${name} had a problem. Nothing was charged by Belvoid. Please try again.`, { code: "AI_FAILED" });
  return httpError(400, `${name} didn't accept the request${msg ? `: ${String(msg).slice(0, 200)}` : "."}`, { code: "BYOK_BAD_REQUEST", providerStatus: status });
}

function firstUserMessage({ request, project, mode, recipe, brain }) {
  const notes = brain?.modeNotes || {};
  const parts = [
    `<user_request>\n${request}\n</user_request>`,
    recipe ? `<recipe id="${recipe.id}">\n${recipe.brief}\n</recipe>\nFollow this recipe; if a baseline plan is included, check it against the project and refine it rather than starting blank.` : "",
    project ? `<project_snapshot>\n${JSON.stringify(project)}\n</project_snapshot>` : "No project snapshot was sent; call get_project first.",
    mode === "quick"
      ? notes.quick || "This is a quick command: keep the plan small (usually 1 to 3 steps) and use as few tool calls as possible."
      : mode === "pro"
        ? notes.pro || "This is a Pro plan: take care with story order, pacing and every requested output."
        : ""
  ].filter(Boolean);
  return { role: "user", content: [{ type: "text", text: parts.join("\n\n") }] };
}

function toOutputText(v) {
  let text = typeof v === "string" ? v : JSON.stringify(v ?? null);
  if (text === undefined) text = "null";
  if (text.length > MAX_TOOL_OUTPUT_CHARS) text = `${text.slice(0, MAX_TOOL_OUTPUT_CHARS)}\n[cut here: the result was too long; ask for a smaller time range]`;
  return text;
}

/**
 * @param {object} o
 * @param {object} o.brain      from the server (pass active)
 * @param {string} o.provider   openrouter | anthropic | gemini
 * @param {string} o.model
 * @param {(req:{provider,model,body:string,beta?:string})=>Promise<{status:number, body:string}>} o.transport
 * @param {object} [o.spend]    createSpendLedger(...)
 * @param {object} [o.limits]   { monthlyLimitInr, runLimitInr }
 */
export function createByokRunner({ brain, provider, model, transport, spend = null, limits = {}, onCost = null }) {
  if (!brain?.system || !Array.isArray(brain.tools)) throw httpError(403, "Your own AI needs the Your own AI plan (3 months or Lifetime).", { code: "BYOK_NO_PASS" });
  if (!PROVIDERS[provider]) throw httpError(400, "Pick OpenRouter, Claude or Gemini.");
  const maxTurns = Number(brain.maxTurns) || 8;
  const labels = brain.toolLabels || {};
  const format = PROVIDERS[provider].format;
  let run = null; // { runId, mode, messages, pending, turn, costInr, costUsd }
  let geminiPlain = false;

  function checkSpend(extraInr = 0) {
    const monthly = Number(limits.monthlyLimitInr);
    if (spend && Number.isFinite(monthly) && monthly > 0 && spend.get().inr + extraInr >= monthly) {
      throw httpError(402, `You reached your monthly limit of ₹${monthly} for your own AI. Raise it in AI & costs.`, { code: "BYOK_LIMIT" });
    }
    const perRun = Number(limits.runLimitInr);
    if (run && Number.isFinite(perRun) && perRun > 0 && run.costInr >= perRun) {
      throw httpError(402, `This request already cost about ₹${run.costInr.toFixed(2)}, your limit per request is ₹${perRun}. Try a shorter, more specific request.`, { code: "BYOK_RUN_LIMIT" });
    }
  }

  async function oneCall(messages, mode, turnNo) {
    checkSpend();
    let body;
    let beta = "";
    if (format === "gemini") body = buildGeminiBody({ brain, mode, messages, plainSchema: geminiPlain });
    else body = buildAnthropicBody({ brain, provider, model, mode, messages });
    let reply = await transport({ provider, model, body: JSON.stringify(body), beta });
    if (format === "gemini" && reply.status === 400 && !geminiPlain && /parametersJsonSchema|Unknown name|schema/i.test(reply.body || "")) {
      geminiPlain = true;
      body = buildGeminiBody({ brain, mode, messages, plainSchema: true });
      reply = await transport({ provider, model, body: JSON.stringify(body), beta });
    }
    if (provider === "anthropic" && reply.status === 400 && body.cache_control) {
      const { cache_control, ...plain } = body;
      reply = await transport({ provider, model, body: JSON.stringify(plain), beta });
    }
    if (reply.status < 200 || reply.status >= 300) throw providerError(provider, reply.status, reply.body);
    let data;
    try {
      data = JSON.parse(reply.body);
    } catch {
      throw httpError(502, "The AI's answer could not be read. Please try again.", { code: "AI_FAILED" });
    }
    if (format === "gemini") {
      const g = parseGeminiResponse(data, turnNo);
      return { content: g.content, stop_reason: g.stop_reason, usage: g.usage, rawParts: g.rawParts };
    }
    return { content: Array.isArray(data?.content) ? data.content : [], stop_reason: data?.stop_reason, usage: data?.usage || {} };
  }

  async function turns() {
    let msgs = run.messages;
    while (true) {
      if (run.turn >= maxTurns) throw httpError(410, "Copilot used all its steps for this run. Start a new request to keep going.", { code: "TURN_LIMIT" });
      if (run.turn === maxTurns - 1) {
        const last = msgs[msgs.length - 1];
        msgs = [...msgs.slice(0, -1), { ...last, content: [...last.content, { type: "text", text: "[Belvoid app] This is your last turn in this run: call submit_plan now with the best plan you can make from what you have already seen, or explain in one sentence why you cannot." }] }];
      }
      const data = await oneCall(msgs, run.mode, run.turn + 1);
      run.turn += 1;
      const cost = usageCost(provider, model, data.usage, brain);
      run.costInr = round2(run.costInr + cost.inr);
      run.costUsd = round6(run.costUsd + cost.usd);
      spend?.add({ ...cost, model, provider }, { newRun: run.turn === 1, task: "copilot", model, provider, source: "own_ai" });
      onCost?.(cost, run);
      if (data.stop_reason === "refusal") throw httpError(422, "The AI can't help with that request.", { code: "REFUSED" });
      if (data.stop_reason === "max_tokens") throw httpError(502, "The AI's answer was cut off. Try a shorter request.", { code: "AI_CUT_OFF" });
      const content = data.content;
      const assistant = { role: "assistant", content };
      if (data.rawParts) assistant._geminiParts = data.rawParts;
      msgs = [...msgs, assistant];
      run.messages = msgs;
      const uses = content.filter((b) => b?.type === "tool_use");
      const text = content
        .filter((b) => b?.type === "text" && typeof b.text === "string")
        .map((b) => b.text)
        .join("\n")
        .trim();
      if (!uses.length) {
        run.pending = [];
        return { status: "message", message: text || "I could not work out a plan for that. Could you say it another way?" };
      }
      const planUse = uses.find((u) => u.name === "submit_plan");
      if (planUse) {
        const checked = checkPlanShape(planUse.input);
        if (checked.ok) {
          run.pending = uses.map((u) => ({ id: u.id, name: u.name }));
          return { status: "plan", plan: checked.plan, message: text };
        }
        const results = uses.map((u) =>
          u.id === planUse.id
            ? { type: "tool_result", tool_use_id: u.id, is_error: true, content: `The plan was not accepted:\n- ${checked.errors.slice(0, 20).join("\n- ")}\nFix these and call submit_plan again.` }
            : { type: "tool_result", tool_use_id: u.id, is_error: true, content: "Not run: submit_plan must be the only call once you are ready." }
        );
        msgs = [...msgs, { role: "user", content: results }];
        run.messages = msgs;
        continue;
      }
      const calls = uses.map((u) => ({ id: String(u.id), name: String(u.name), input: u.input && typeof u.input === "object" ? u.input : {}, label: labels[u.name] || "Working" }));
      run.pending = calls.map((c) => ({ id: c.id, name: c.name }));
      return { status: "tool_calls", calls, message: text };
    }
  }

  function continueMessage(results, reply) {
    const byId = new Map((Array.isArray(results) ? results.slice(0, 40) : []).map((r) => [String(r?.id || ""), r]));
    const content = [];
    for (const p of run.pending) {
      if (p.name === "submit_plan") {
        content.push({ type: "tool_result", tool_use_id: p.id, content: reply ? "The plan was shown to the user. They want changes; their reply follows." : "The plan was shown to the user." });
        continue;
      }
      const r = byId.get(p.id);
      content.push(r ? { type: "tool_result", tool_use_id: p.id, is_error: Boolean(r.isError), content: toOutputText(r.output) } : { type: "tool_result", tool_use_id: p.id, is_error: true, content: "The app could not run this tool." });
    }
    if (reply) content.push({ type: "text", text: `<user_reply>\n${reply}\n</user_reply>` });
    return { role: "user", content };
  }

  function wrap(outcome) {
    return {
      ok: true,
      status: outcome.status,
      runId: run.runId,
      state: `byok:${run.runId}:${run.turn}`,
      turn: run.turn,
      turnsLeft: Math.max(0, maxTurns - run.turn),
      mode: run.mode,
      ...(outcome.calls ? { calls: outcome.calls } : {}),
      ...(outcome.plan ? { plan: outcome.plan } : {}),
      ...(outcome.message ? { message: outcome.message } : {}),
      credits: { charged: 0, runPrice: 0, free: false, balance: null, byok: true, provider, model, costInr: run.costInr, costUsd: run.costUsd }
    };
  }

  async function call(body = {}) {
    const action = String(body.action || "start");
    if (action === "estimate") return { ok: true, enabled: true, byok: true };
    if (action === "start") {
      const request = String(body.request || "").replace(/\r/g, "").trim();
      if (!request) throw httpError(400, "Type what you want Copilot to do.");
      if (request.length > 2000) throw httpError(400, "Please keep the request under 2000 characters.");
      const mode = ["quick", "plan", "pro"].includes(body.mode) ? body.mode : "plan";
      checkSpend();
      const recipe = body.recipeId && body.recipeBrief ? { id: String(body.recipeId).replace(/[^a-z0-9_-]/gi, "").slice(0, 40), brief: String(body.recipeBrief).slice(0, 20000) } : null;
      run = {
        runId: String(body.runId || `byok_${Date.now().toString(36)}`),
        mode,
        messages: [firstUserMessage({ request, project: body.project || null, mode, recipe, brain })],
        pending: [],
        turn: 0,
        costInr: 0,
        costUsd: 0
      };
      return wrap(await turns());
    }
    if (action === "continue") {
      if (!run || (body.runId && body.runId !== run.runId)) throw httpError(404, "This Copilot run was not found. Please start again.", { code: "RUN_NOT_FOUND" });
      const reply = String(body.reply || "").replace(/\r/g, "").trim().slice(0, 2000);
      const onlyPlan = run.pending.every((p) => p.name === "submit_plan");
      if (!reply && (!run.pending.length || onlyPlan)) throw httpError(400, "Tell Copilot what to change.", { code: "NOTHING_TO_CONTINUE" });
      run.messages = [...run.messages, continueMessage(body.results, reply)];
      return wrap(await turns());
    }
    throw httpError(400, "Unknown Copilot action.");
  }

  return { call, get run() { return run; }, provider, model };
}
