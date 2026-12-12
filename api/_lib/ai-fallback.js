/**
 * Belvoid AI provider fallback.
 *
 * Every AI job has a designated provider and an ordered list of stand-ins. If the designated
 * provider has no key, is switched off, keeps failing, or fails on this request, the next
 * capable provider takes over automatically. Users are charged the same credits whichever
 * provider did the work, and nothing is charged when every provider fails.
 *
 * Sarvam is prepaid, so it goes first for the work it does well (Indian-language voice,
 * translation, Hinglish script). Claude and Gemini stand in for Sarvam where they can do the
 * same job, and Sarvam stands in for them on text jobs.
 *
 * The order per task is documented in docs/ai-fallback.md. Overrides (Vercel env):
 *   AI_ORDER_<TASK>=gemini,claude      change the order for one task (unknown names ignored)
 *   AI_PROVIDERS_OFF=sarvam            switch a provider off everywhere (comma list)
 */

export const PROVIDERS = Object.freeze(["sarvam", "claude", "gemini"]);

/** Which providers can do each task, best first. Only providers listed here are ever tried. */
export const FALLBACK_ORDER = Object.freeze({
  voiceover: Object.freeze(["sarvam", "gemini"]), // Claude has no speech output
  translate: Object.freeze(["sarvam", "claude", "gemini"]),
  hinglish: Object.freeze(["sarvam", "claude", "gemini"]),
  voice_script: Object.freeze(["claude", "sarvam", "gemini"]),
  highlights: Object.freeze(["claude", "gemini", "sarvam"]),
  reframe: Object.freeze(["gemini", "claude"]), // vision: Sarvam text models can't see frames
  transcribe: Object.freeze(["gemini", "sarvam"]), // word timings: Gemini Flash (then Flash-Lite), Sarvam saaras:v4 on 25 s pieces
  copilot: Object.freeze(["claude"]), // tool-use agent loop: Claude models fall back among themselves
  content_gen: Object.freeze(["claude", "gemini", "sarvam"]) // Belvoid Library designs (JSON specs, checked by the validator)
});

const KEY_ENV = Object.freeze({
  sarvam: "SARVAM_API_KEY",
  claude: "ANTHROPIC_API_KEY",
  gemini: "GEMINI_API_KEY"
});

// Circuit breaker: after 3 failures in a row a provider is skipped for 2 minutes
// (per server instance), so users don't wait for a provider that is down.
const HEALTH = globalThis.__BELVOID_AI_HEALTH__ || new Map();
globalThis.__BELVOID_AI_HEALTH__ = HEALTH;
export const BREAKER = Object.freeze({ failures: 3, coolMs: 120_000 });

export function resetProviderHealth() {
  HEALTH.clear();
}

export function providerKey(provider, env = process.env) {
  return String(env?.[KEY_ENV[provider]] || "").trim();
}

function offList(env) {
  return new Set(
    String(env?.AI_PROVIDERS_OFF || "")
      .toLowerCase()
      .split(/[\s,]+/)
      .filter(Boolean)
  );
}

/** The order to try for `task`, after env overrides, without health or key checks. */
export function plannedOrder(task, env = process.env) {
  const base = FALLBACK_ORDER[task];
  if (!base) return [];
  const raw = String(env?.[`AI_ORDER_${String(task).toUpperCase()}`] || "").toLowerCase();
  let order = base;
  if (raw) {
    const wanted = raw.split(/[\s,]+/).filter((p) => base.includes(p));
    if (wanted.length) order = [...new Set([...wanted, ...base.filter((p) => !wanted.includes(p))])];
  }
  const off = offList(env);
  return order.filter((p) => !off.has(p));
}

function isCooling(provider, now) {
  const h = HEALTH.get(provider);
  return Boolean(h && h.until && h.until > now);
}

export function markFailure(provider, now = Date.now()) {
  const h = HEALTH.get(provider) || { fails: 0, until: 0 };
  h.fails += 1;
  if (h.fails >= BREAKER.failures) {
    h.until = now + BREAKER.coolMs;
    h.fails = 0;
  }
  HEALTH.set(provider, h);
}

export function markSuccess(provider) {
  HEALTH.delete(provider);
}

/**
 * Providers to try right now: planned order, minus providers without a key or without a
 * runner. Cooling providers move to the end instead of being dropped, so a request still
 * has a chance when everything is cooling.
 */
export function availableProviders(task, runners, { env = process.env, now = Date.now(), keys = null, prefer = "" } = {}) {
  let order = plannedOrder(task, env).filter((p) => typeof runners?.[p] === "function");
  // The user's chosen model for this role (open pricing levels) goes first; the rest stay as stand-ins.
  if (prefer && order.includes(prefer)) order = [prefer, ...order.filter((p) => p !== prefer)];
  const withKey = order.filter((p) => (keys ? Boolean(keys[p]) : Boolean(providerKey(p, env))));
  const healthy = withKey.filter((p) => !isCooling(p, now));
  const cooling = withKey.filter((p) => isCooling(p, now));
  return [...healthy, ...cooling];
}

/** Errors that are the user's fault (bad input): another provider would fail the same way. */
export function isUserError(err) {
  return Boolean(err?.userError);
}

/**
 * Run `task` with the first provider that works.
 *   runners: { sarvam: async (ctx) => result, claude: ..., gemini: ... }
 * Resolves { result, provider, tried:[{provider, error}] }. Throws the last error (status 503
 * when nothing could run) with `tried` attached.
 */
export async function runWithFallback(task, runners, { env = process.env, keys = null, log = console, prefer = "" } = {}) {
  const list = availableProviders(task, runners, { env, keys, prefer });
  const tried = [];
  if (!list.length) {
    const err = new Error(`No AI provider is set up for ${task}.`);
    err.status = 503;
    err.statusCode = 503;
    err.tried = tried;
    throw err;
  }
  let lastErr = null;
  for (let i = 0; i < list.length; i++) {
    const provider = list[i];
    try {
      const result = await runners[provider]({ provider, attempt: i, previous: tried.slice() });
      markSuccess(provider);
      if (i > 0) log?.warn?.(`[ai-fallback] ${task}: ${provider} took over after ${tried.map((t) => t.provider).join(", ")} failed.`);
      return { result, provider, tried };
    } catch (err) {
      if (isUserError(err)) throw err;
      lastErr = err;
      markFailure(provider);
      tried.push({ provider, error: String(err?.message || err).slice(0, 160) });
      log?.warn?.(`[ai-fallback] ${task}: ${provider} failed (${String(err?.message || err).slice(0, 120)}).`);
    }
  }
  const err = lastErr || new Error(`Every AI provider failed for ${task}.`);
  err.tried = tried;
  if (!(Number(err.status) >= 500)) {
    err.status = 502;
    err.statusCode = 502;
  }
  throw err;
}

/** Public, key-free view of the fallback table (for /api/ai-assist prices and the docs). */
export function describeFallbacks(env = process.env) {
  return Object.fromEntries(Object.keys(FALLBACK_ORDER).map((t) => [t, plannedOrder(t, env)]));
}
