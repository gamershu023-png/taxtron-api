/**
 * Taxtron AI Video Studio — Centralized Tier 1 Gemini Model Routing & Cost Guardrails
 *
 * Lives in `/lib/` (outside `/api/`) so Vercel never counts it as a serverless function.
 * Reads optional overrides from `process.env`; NEVER hardcodes any API keys.
 *
 * Unlocked Tier 1 (Paid, Capped Prepaid Budget) Allowlist:
 *   - gemini-3.8-flash       ($0.75 / $3.75 per 1M tokens — perception, style-pack synth, QA & retries)
 *   - gemini-3.5-flash-lite  (ultra-low-cost fallback)
 *   - gemini-3.1-flash-lite  (ultra-low-cost fallback)
 *   - gemini-4-hydrogen      ($1.50 / $7.50 per 1M tokens — selective Director planning)
 *   - gemini-3.1-pro-preview ($2.00 / $12.00 per 1M tokens — selective heavy Director planning)
 *
 * Explicitly blocks expensive flagship IDs (`gemini-4-argon`, `gemini-4-carbon`) and
 * deprecated `gemini-2.0-*` / `gemini-2.5-*` IDs so env typos can never spike billing.
 */

export const TIER1_MODELS = Object.freeze({
  FLASH: "gemini-3.8-flash",
  FLASH_LITE: "gemini-3.5-flash-lite",
  FLASH_LITE_FALLBACK: "gemini-3.1-flash-lite",
  HYDROGEN: "gemini-4-hydrogen",
  PRO_PREVIEW: "gemini-3.1-pro-preview"
});

export const TIER1_ALLOWED_SET = new Set([...Object.values(TIER1_MODELS), "gemini-3.1-pro"]);

export const MODEL_PRICING_USD_PER_1M = Object.freeze({
  "gemini-3.8-flash": Object.freeze({ input: 0.75, output: 3.75 }),
  "gemini-3.5-flash-lite": Object.freeze({ input: 0.15, output: 0.60 }),
  "gemini-3.1-flash-lite": Object.freeze({ input: 0.15, output: 0.60 }),
  "gemini-4-hydrogen": Object.freeze({ input: 1.50, output: 7.50 }),
  "gemini-3.1-pro-preview": Object.freeze({ input: 2.00, output: 12.00 }),
  "gemini-3.1-pro": Object.freeze({ input: 2.00, output: 12.00 }),
  "claude-sonnet-4-20250514": Object.freeze({ input: 3.00, output: 15.00 }),
  "claude-sonnet-5-5": Object.freeze({ input: 2.00, output: 10.00 })
});

const DISALLOWED_PATTERNS = [
  /^gemini-4-(argon|carbon)/i,
  /^gemini-2\.(0|5)/i,
  /^gemini-1\./i,
  /nano-banana/i,
  /pro-image/i,
  /omni/i
];

export function isDisallowedModel(modelId) {
  const clean = String(modelId || "").trim();
  if (!clean) return true;
  if (DISALLOWED_PATTERNS.some((rx) => rx.test(clean))) return true;
  return !TIER1_ALLOWED_SET.has(clean);
}

export function sanitizeModelId(candidate, fallback = TIER1_MODELS.FLASH) {
  const clean = String(candidate || "").trim();
  if (clean && !isDisallowedModel(clean)) return clean;
  return fallback;
}

function dedupe(list) {
  return [...new Set(list.filter(Boolean))];
}

/**
 * 8-Agent Studio Pipeline Routing Table
 * Agents 1, 2, 3, 8 -> gemini-3.8-flash (Agent 8 supports optional env override to gemini-3.1-pro-preview)
 * Agents 4, 5, 6, 7 -> gemini-3.5-flash-lite (minimal/zero thinking budget, fallback gemini-3.1-flash-lite)
 */
export const AGENT_MODEL_CONFIG = Object.freeze({
  agent1: {
    name: "Script & Story Structure Planner",
    envKey: "GEMINI_MODEL_AGENT_1",
    primary: TIER1_MODELS.FLASH,
    fallbacks: [TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH_LITE_FALLBACK],
    thinkingBudget: null
  },
  agent2: {
    name: "Audio / Transcript & Beat Analyzer",
    envKey: "GEMINI_MODEL_AGENT_2",
    primary: TIER1_MODELS.FLASH,
    fallbacks: [TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH_LITE_FALLBACK],
    thinkingBudget: null
  },
  agent3: {
    name: "Visual & Scene Director",
    envKey: "GEMINI_MODEL_AGENT_3",
    primary: TIER1_MODELS.FLASH,
    fallbacks: [TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH_LITE_FALLBACK],
    thinkingBudget: null
  },
  agent4: {
    name: "B-Roll & Stock Query Generator",
    envKey: "GEMINI_MODEL_AGENT_4",
    primary: TIER1_MODELS.FLASH_LITE,
    fallbacks: [TIER1_MODELS.FLASH_LITE_FALLBACK],
    thinkingBudget: 0
  },
  agent5: {
    name: "Captions, Hooks & Kinetic Typography",
    envKey: "GEMINI_MODEL_AGENT_5",
    primary: TIER1_MODELS.FLASH_LITE,
    fallbacks: [TIER1_MODELS.FLASH_LITE_FALLBACK],
    thinkingBudget: 0
  },
  agent6: {
    name: "SFX, Music & Audio Ducking",
    envKey: "GEMINI_MODEL_AGENT_6",
    primary: TIER1_MODELS.FLASH_LITE,
    fallbacks: [TIER1_MODELS.FLASH_LITE_FALLBACK],
    thinkingBudget: 0
  },
  agent7: {
    name: "Style Pack, Color & Motion Presets",
    envKey: "GEMINI_MODEL_AGENT_7",
    primary: TIER1_MODELS.FLASH_LITE,
    fallbacks: [TIER1_MODELS.FLASH_LITE_FALLBACK, TIER1_MODELS.FLASH],
    thinkingBudget: 0
  },
  agent8: {
    name: "Final EDL Compiler & QA Critic",
    envKey: "GEMINI_MODEL_AGENT_8",
    heavyEnvKey: "GEMINI_HEAVY_DIRECTOR_MODEL",
    primary: TIER1_MODELS.FLASH,
    fallbacks: [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH_LITE_FALLBACK],
    thinkingBudget: null
  }
});

/**
 * Resolve the ordered Tier 1 model fallback chain for a given agent key (`agent1`..`agent8`).
 * Supports environment-variable overrides (e.g., `GEMINI_MODEL_AGENT_8` or `GEMINI_HEAVY_DIRECTOR_MODEL`).
 */
export function getAgentModelChain(agentKey, options = {}) {
  const cfg = AGENT_MODEL_CONFIG[agentKey] || AGENT_MODEL_CONFIG.agent8;
  const env = options.env || process.env || {};

  let primary = cfg.primary;

  // Optional per-agent env override (validated against Tier 1 allowlist)
  if (cfg.envKey && env[cfg.envKey]) {
    primary = sanitizeModelId(env[cfg.envKey], primary);
  }

  // Optional heavy director override for Agent 8 (e.g., GEMINI_HEAVY_DIRECTOR_MODEL=gemini-3.1-pro-preview)
  if (agentKey === "agent8") {
    const heavyEnv = env[cfg.heavyEnvKey];
    if (options.heavyDirector && heavyEnv) {
      primary = sanitizeModelId(heavyEnv, TIER1_MODELS.PRO_PREVIEW);
    } else if (options.heavyDirector && String(env.GEMINI_ENABLE_PRO_DIRECTOR || "").toLowerCase() === "true") {
      primary = TIER1_MODELS.PRO_PREVIEW;
    } else if (heavyEnv && !options.heavyDirector && options.useHeavyEnvByDefault) {
      primary = sanitizeModelId(heavyEnv, primary);
    }
  }

  return dedupe([primary, ...cfg.fallbacks]);
}

/**
 * Merge agent-specific thinking budget (zero/minimal for Agents 4–7 flash-lite tasks)
 * into a Gemini `generationConfig` object.
 */
export function getAgentGenerationConfig(agentKey, baseConfig = {}, modelName = "") {
  const cfg = AGENT_MODEL_CONFIG[agentKey];
  const merged = { ...baseConfig };
  const isLiteModel = String(modelName || cfg?.primary || "").includes("flash-lite");

  if (cfg && cfg.thinkingBudget === 0 && isLiteModel && !merged.thinkingConfig) {
    merged.thinkingConfig = { thinkingBudget: 0 };
  }
  return merged;
}

/**
 * Resolve fallback chain for `/api/generate-template` (Agent 7 / Admin `/bhilai`),
 * supporting `gemini-3.5-flash-lite` (cost-efficient default), `gemini-3.8-flash`,
 * `gemini-3.1-flash-lite`, and `gemini-3.1-pro-preview`.
 */
export function getTemplateModelChain(requestedTier, env = process.env || {}) {
  const defaultChain = getAgentModelChain("agent7", { env });
  const chosen = requestedTier ? sanitizeModelId(requestedTier, defaultChain[0]) : defaultChain[0];

  const tierMap = {
    [TIER1_MODELS.FLASH_LITE]: [TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH_LITE_FALLBACK, TIER1_MODELS.FLASH],
    [TIER1_MODELS.FLASH_LITE_FALLBACK]: [TIER1_MODELS.FLASH_LITE_FALLBACK, TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH],
    [TIER1_MODELS.FLASH]: [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH_LITE_FALLBACK],
    [TIER1_MODELS.PRO_PREVIEW]: [TIER1_MODELS.PRO_PREVIEW, TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE]
  };

  return dedupe(tierMap[chosen] || defaultChain);
}

/**
 * Resolve fallback chain for general `/api/generate` endpoint.
 */
export function getGeneralModelChain(env = process.env || {}) {
  const primary = env.GEMINI_MODEL_GENERAL
    ? sanitizeModelId(env.GEMINI_MODEL_GENERAL, TIER1_MODELS.FLASH)
    : TIER1_MODELS.FLASH;
  return dedupe([primary, TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH_LITE_FALLBACK]);
}
