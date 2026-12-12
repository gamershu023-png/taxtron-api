import { TIER1_MODELS, MODEL_PRICING_USD_PER_1M, sanitizeModelId } from "../../lib/gemini-models.js";

/**
 * Agent 7 — Cost Controller & Telemetry Guardrails (`api/_lib/cost-controller.js`)
 *
 * Lives inside `api/_lib/` (underscore prefix -> helper module, NOT a Vercel serverless endpoint).
 * Enforces hard per-job spend controls:
 *   - Target spend: <= ₹13 per job
 *   - Hard ceiling: <= ₹28 per job
 *   - Gemini 3.8 Flash ($0.75/$3.75) strictly enforced for perception, style-pack synthesis, QA, and ALL retries
 *   - Selective Gemini 4 Hydrogen ($1.50/$7.50) or Gemini 3.1 Pro ($2/$12) ONLY for Director planning
 *     when complexity/tier warrants it and projected job spend remains within budget.
 */

export const TARGET_JOB_SPEND_INR = 13;
export const HARD_JOB_SPEND_CEILING_INR = 28;
export const INR_PER_USD = 86;

const ZERO_COST_MODELS = new Set([
  "faster-whisper",
  "client-dsp",
  "client-dsp-fallback",
  "deterministic-fallback",
  "demo-signal"
]);

function round4(n) {
  return Math.round((Number(n) || 0) * 10000) / 10000;
}

function round6(n) {
  return Math.round((Number(n) || 0) * 1000000) / 1000000;
}

export function getModelPricing(modelName) {
  const clean = String(modelName || "").trim().toLowerCase();
  if (!clean || ZERO_COST_MODELS.has(clean)) {
    return { inputUsdPer1M: 0, outputUsdPer1M: 0 };
  }
  const direct = MODEL_PRICING_USD_PER_1M[clean];
  if (direct) {
    return { inputUsdPer1M: direct.input, outputUsdPer1M: direct.output };
  }
  if (clean.includes("hydrogen")) return { inputUsdPer1M: 1.5, outputUsdPer1M: 7.5 };
  if (clean.includes("3.1-pro") || clean.includes("pro-preview")) return { inputUsdPer1M: 2.0, outputUsdPer1M: 12.0 };
  if (clean.includes("flash-lite")) return { inputUsdPer1M: 0.15, outputUsdPer1M: 0.6 };
  if (clean.includes("3.8-flash") || clean.includes("flash")) return { inputUsdPer1M: 0.75, outputUsdPer1M: 3.75 };
  if (clean.includes("claude-sonnet")) return { inputUsdPer1M: 3.0, outputUsdPer1M: 15.0 };
  return { inputUsdPer1M: 0.75, outputUsdPer1M: 3.75 };
}

export function estimateTokensFromParts(parts = [], extraText = "") {
  let textChars = String(extraText || "").length;
  let audioEstTokens = 0;

  for (const p of Array.isArray(parts) ? parts : []) {
    if (!p) continue;
    if (typeof p.text === "string") {
      textChars += p.text.length;
    } else if (p.inlineData && typeof p.inlineData.data === "string") {
      // Base64 WAV 16kHz mono ~32KB/s; ~32 audio tokens/sec => roughly bytes / 1000
      const rawBytes = Math.floor((p.inlineData.data.length * 3) / 4);
      audioEstTokens += Math.max(250, Math.round(rawBytes / 1000));
    }
  }

  return Math.max(64, Math.ceil(textChars / 4) + audioEstTokens);
}

export function extractTokenUsage(rawUsage, fallbackInputTokens = 800, fallbackOutputText = "") {
  const u = rawUsage && typeof rawUsage === "object" ? rawUsage : {};
  const promptTok = Number(u.promptTokenCount ?? u.input_tokens ?? u.inputTokens);
  // Gemini bills thinking tokens as output too.
  const outputTok = Number(u.candidatesTokenCount ?? u.output_tokens ?? u.outputTokens) + (Number(u.thoughtsTokenCount) || 0);

  const inputTokens =
    Number.isFinite(promptTok) && promptTok > 0
      ? Math.round(promptTok)
      : Math.max(64, Math.round(Number(fallbackInputTokens) || 800));

  const estOut =
    typeof fallbackOutputText === "string" && fallbackOutputText.length > 0
      ? Math.max(32, Math.ceil(fallbackOutputText.length / 4))
      : 600;

  const outputTokens =
    Number.isFinite(outputTok) && outputTok >= 0
      ? Math.round(outputTok)
      : estOut;

  return {
    inputTokens,
    outputTokens,
    estimated: !(Number.isFinite(promptTok) && promptTok > 0)
  };
}

export function computeSpendUsdInr(modelName, inputTokens, outputTokens, inrPerUsd = INR_PER_USD) {
  const pricing = getModelPricing(modelName);
  const inTok = Math.max(0, Number(inputTokens) || 0);
  const outTok = Math.max(0, Number(outputTokens) || 0);
  const costUsd = round6((inTok / 1_000_000) * pricing.inputUsdPer1M + (outTok / 1_000_000) * pricing.outputUsdPer1M);
  const costInr = round4(costUsd * (Number(inrPerUsd) || INR_PER_USD));
  return { costUsd, costInr, pricing };
}

export function createJobCostLedger(options = {}) {
  const targetInr = Number.isFinite(Number(options.targetInr))
    ? Math.max(1, Number(options.targetInr))
    : TARGET_JOB_SPEND_INR;
  const ceilingInr = Number.isFinite(Number(options.ceilingInr))
    ? Math.max(targetInr, Number(options.ceilingInr))
    : HARD_JOB_SPEND_CEILING_INR;
  const inrPerUsd = Number.isFinite(Number(options.inrPerUsd)) ? Number(options.inrPerUsd) : INR_PER_USD;

  const entries = [];
  let totalInputTokens = 0;
  let totalOutputTokens = 0;
  let totalCostUsd = 0;
  let totalCostInr = 0;
  let downgradedToFlash = false;
  let hardCapTriggered = false;
  let hardCapReason = "";

  // Seed prior spend from earlier DAG steps (e.g. Agent 1 Listen + Agent 3 Style Pack Synth)
  const prior = options.priorCostTelemetry && typeof options.priorCostTelemetry === "object"
    ? options.priorCostTelemetry
    : null;
  if (prior) {
    const priorList = Array.isArray(prior.entries) ? prior.entries : [];
    for (const item of priorList) {
      if (!item || typeof item !== "object") continue;
      const inT = Math.max(0, Number(item.inputTokens) || 0);
      const outT = Math.max(0, Number(item.outputTokens) || 0);
      const itemModel = String(item.model || TIER1_MODELS.FLASH);
      const computed =
        item.costUsd === undefined && item.costInr === undefined && (inT > 0 || outT > 0)
          ? computeSpendUsdInr(itemModel, inT, outT, inrPerUsd)
          : null;
      const cUsd = computed ? computed.costUsd : Math.max(0, Number(item.costUsd) || 0);
      const cInr = computed ? computed.costInr : Math.max(0, Number(item.costInr) || cUsd * inrPerUsd);
      entries.push({
        agent: String(item.agent || "prior"),
        stage: String(item.stage || "perception"),
        model: itemModel,
        provider: String(item.provider || "gemini"),
        inputTokens: inT,
        outputTokens: outT,
        costUsd: round6(cUsd),
        costInr: round4(cInr),
        downgraded: Boolean(item.downgraded),
        reason: String(item.reason || ""),
        cached: Boolean(item.cached),
        ts: item.ts || Date.now()
      });
      totalInputTokens += inT;
      totalOutputTokens += outT;
      totalCostUsd = round6(totalCostUsd + cUsd);
      totalCostInr = round4(totalCostInr + cInr);
      if (item.downgraded) downgradedToFlash = true;
    }
    if (entries.length === 0 && Number(prior.totalCostInr) > 0) {
      const cInr = Math.max(0, Number(prior.totalCostInr) || 0);
      const cUsd = Math.max(0, Number(prior.totalCostUsd) || cInr / inrPerUsd);
      totalCostUsd = round6(cUsd);
      totalCostInr = round4(cInr);
      entries.push({
        agent: "agent1_agent3",
        stage: "prior_dag",
        model: String(prior.model || TIER1_MODELS.FLASH),
        provider: "gemini",
        inputTokens: Number(prior.totalInputTokens) || 0,
        outputTokens: Number(prior.totalOutputTokens) || 0,
        costUsd: totalCostUsd,
        costInr: totalCostInr,
        downgraded: false,
        reason: "Prior perception/synthesis spend",
        ts: Date.now()
      });
    }
  }

  function estimateCall(modelName, estInputTokens = 2500, estOutputTokens = 1500) {
    const { costUsd, costInr } = computeSpendUsdInr(modelName, estInputTokens, estOutputTokens, inrPerUsd);
    const projectedInr = round4(totalCostInr + costInr);
    return {
      model: modelName,
      estCostUsd: costUsd,
      estCostInr: costInr,
      projectedInr,
      withinTarget: projectedInr <= targetInr,
      withinCeiling: projectedInr <= ceilingInr
    };
  }

  function recordCall({
    agent = "agent8",
    stage = "director",
    model = TIER1_MODELS.FLASH,
    provider = "gemini",
    inputTokens = 0,
    outputTokens = 0,
    downgraded = false,
    reason = "",
    cached = false
  } = {}) {
    const inT = cached ? 0 : Math.max(0, Math.round(Number(inputTokens) || 0));
    const outT = cached ? 0 : Math.max(0, Math.round(Number(outputTokens) || 0));
    const { costUsd, costInr } = cached
      ? { costUsd: 0, costInr: 0 }
      : computeSpendUsdInr(model, inT, outT, inrPerUsd);

    totalInputTokens += inT;
    totalOutputTokens += outT;
    totalCostUsd = round6(totalCostUsd + costUsd);
    totalCostInr = round4(totalCostInr + costInr);
    if (downgraded) downgradedToFlash = true;
    if (totalCostInr > ceilingInr) {
      hardCapTriggered = true;
      hardCapReason = `Accumulated spend ₹${totalCostInr.toFixed(2)} reached hard ₹${ceilingInr} ceiling`;
    }

    const entry = {
      agent: String(agent),
      stage: String(stage),
      model: String(model),
      provider: String(provider),
      inputTokens: inT,
      outputTokens: outT,
      costUsd,
      costInr,
      downgraded: Boolean(downgraded),
      reason: String(reason || ""),
      cached: Boolean(cached),
      ts: Date.now()
    };
    entries.push(entry);
    return entry;
  }

  /**
   * Select Director Planning model chain (Agent 4):
   * - Retries ALWAYS auto-downgrade to Gemini 3.8 Flash.
   * - Selective Gemini 4 Hydrogen ($1.50/$7.50) or Gemini 3.1 Pro ($2/$12) ONLY when complexity/tier
   *   warrants it and projected spend stays inside target/ceiling.
   * - Hard-blocks LLM dispatch if accumulated spend already >= ₹28 ceiling.
   */
  function selectDirectorModelChain({
    tier = "essential",
    clipsCount = 1,
    totalDurationSec = 15,
    entityCount = 0,
    hasLockedOverrides = false,
    hasAudio = false,
    requestedDirectorModel = "",
    estInputTokens = 3500,
    estOutputTokens = 2000,
    isRetry = false,
    env = process.env || {}
  } = {}) {
    if (totalCostInr >= ceilingInr) {
      hardCapTriggered = true;
      hardCapReason = `Hard spend ceiling (₹${ceilingInr}) reached before Director call`;
      return {
        blocked: true,
        models: [],
        selectedPrimary: null,
        downgraded: true,
        reason: hardCapReason,
        allowClaude: false
      };
    }

    if (isRetry) {
      downgradedToFlash = true;
      return {
        blocked: false,
        models: [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH_LITE_FALLBACK],
        selectedPrimary: TIER1_MODELS.FLASH,
        downgraded: true,
        reason: "Retry automatically downgraded to Gemini 3.8 Flash",
        allowClaude: false
      };
    }

    const flashChain = [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH_LITE_FALLBACK];
    const cleanRequested = requestedDirectorModel
      ? sanitizeModelId(requestedDirectorModel, "")
      : env.GEMINI_HEAVY_DIRECTOR_MODEL
      ? sanitizeModelId(env.GEMINI_HEAVY_DIRECTOR_MODEL, "")
      : "";

    const isComplexTimeline =
      Number(clipsCount) >= 2 ||
      Number(totalDurationSec) >= 35 ||
      Number(entityCount) >= 3 ||
      Boolean(hasLockedOverrides);

    const isProTier = tier === "pro" || tier === "ultra";

    // Determine ideal Director primary model before budget check
    let desiredPrimary = TIER1_MODELS.FLASH;
    let selectionReason = "Standard short timeline -> Gemini 3.8 Flash (cost-optimal)";

    if (cleanRequested === TIER1_MODELS.PRO_PREVIEW || cleanRequested === "gemini-3.1-pro") {
      desiredPrimary = cleanRequested;
      selectionReason = "Explicit Pro Director planning request";
    } else if (isProTier) {
      desiredPrimary = TIER1_MODELS.PRO_PREVIEW;
      selectionReason = `${tier.toUpperCase()} tier Director planning`;
    } else if (cleanRequested === TIER1_MODELS.HYDROGEN) {
      desiredPrimary = TIER1_MODELS.HYDROGEN;
      selectionReason = "Selective Gemini 4 Hydrogen Director planning";
    } else if (isComplexTimeline || (hasAudio && Number(totalDurationSec) >= 20)) {
      desiredPrimary = TIER1_MODELS.HYDROGEN;
      selectionReason = "Complex multi-cut/entity/locked timeline -> selective Gemini 4 Hydrogen";
    }

    // Check budget guardrails against desired primary
    if (desiredPrimary === TIER1_MODELS.PRO_PREVIEW || desiredPrimary === "gemini-3.1-pro") {
      const proEst = estimateCall(desiredPrimary, estInputTokens, estOutputTokens);
      if (proEst.withinTarget || (isProTier && proEst.withinCeiling)) {
        return {
          blocked: false,
          models: [desiredPrimary, TIER1_MODELS.HYDROGEN, ...flashChain],
          selectedPrimary: desiredPrimary,
          downgraded: false,
          reason: selectionReason,
          allowClaude: isProTier && estimateCall("claude-sonnet-5-5", estInputTokens, estOutputTokens).withinCeiling
        };
      }
      // Downgrade Pro -> Hydrogen if within target
      const hydroEst = estimateCall(TIER1_MODELS.HYDROGEN, estInputTokens, estOutputTokens);
      if (hydroEst.withinTarget) {
        downgradedToFlash = true;
        return {
          blocked: false,
          models: [TIER1_MODELS.HYDROGEN, ...flashChain],
          selectedPrimary: TIER1_MODELS.HYDROGEN,
          downgraded: true,
          reason: `Downgraded ${desiredPrimary} -> Gemini 4 Hydrogen to respect ₹${targetInr} target`,
          allowClaude: false
        };
      }
      downgradedToFlash = true;
      return {
        blocked: false,
        models: flashChain,
        selectedPrimary: TIER1_MODELS.FLASH,
        downgraded: true,
        reason: `Downgraded ${desiredPrimary} -> Gemini 3.8 Flash to respect ₹${targetInr} target`,
        allowClaude: false
      };
    }

    if (desiredPrimary === TIER1_MODELS.HYDROGEN) {
      const hydroEst = estimateCall(TIER1_MODELS.HYDROGEN, estInputTokens, estOutputTokens);
      if (hydroEst.withinTarget) {
        return {
          blocked: false,
          models: [TIER1_MODELS.HYDROGEN, ...flashChain],
          selectedPrimary: TIER1_MODELS.HYDROGEN,
          downgraded: false,
          reason: selectionReason,
          allowClaude: false
        };
      }
      downgradedToFlash = true;
      return {
        blocked: false,
        models: flashChain,
        selectedPrimary: TIER1_MODELS.FLASH,
        downgraded: true,
        reason: `Downgraded Gemini 4 Hydrogen -> Gemini 3.8 Flash (projected ₹${hydroEst.projectedInr.toFixed(2)} > ₹${targetInr} target)`,
        allowClaude: false
      };
    }

    // Flash primary — verify against hard ceiling
    const flashEst = estimateCall(TIER1_MODELS.FLASH, estInputTokens, estOutputTokens);
    if (flashEst.withinCeiling) {
      return {
        blocked: false,
        models: flashChain,
        selectedPrimary: TIER1_MODELS.FLASH,
        downgraded: false,
        reason: selectionReason,
        allowClaude: false
      };
    }

    const liteEst = estimateCall(TIER1_MODELS.FLASH_LITE, estInputTokens, estOutputTokens);
    if (liteEst.withinCeiling) {
      downgradedToFlash = true;
      return {
        blocked: false,
        models: [TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH_LITE_FALLBACK],
        selectedPrimary: TIER1_MODELS.FLASH_LITE,
        downgraded: true,
        reason: `Downgraded to Flash-Lite to stay under ₹${ceilingInr} hard ceiling`,
        allowClaude: false
      };
    }

    hardCapTriggered = true;
    hardCapReason = `Projected Flash call (₹${flashEst.projectedInr.toFixed(2)}) exceeds hard ₹${ceilingInr} ceiling`;
    return {
      blocked: true,
      models: [],
      selectedPrimary: null,
      downgraded: true,
      reason: hardCapReason,
      allowClaude: false
    };
  }

  /**
   * Enforce Gemini 3.8 Flash ($0.75/$3.75) for Perception (Agent 1),
   * Style-Pack Synthesis (Agent 3), QA Review (Agent 6), and Surgical Retries.
   */
  function selectFlashOnlyModelChain({
    stage = "qa_review",
    estInputTokens = 2400,
    estOutputTokens = 1200
  } = {}) {
    if (totalCostInr >= ceilingInr) {
      hardCapTriggered = true;
      hardCapReason = `Hard spend ceiling (₹${ceilingInr}) reached before ${stage}`;
      return {
        blocked: true,
        models: [],
        selectedPrimary: null,
        reason: hardCapReason
      };
    }

    const flashEst = estimateCall(TIER1_MODELS.FLASH, estInputTokens, estOutputTokens);
    if (flashEst.withinCeiling) {
      return {
        blocked: false,
        models: [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH_LITE_FALLBACK],
        selectedPrimary: TIER1_MODELS.FLASH,
        reason: `Agent 7 routed ${stage} to Gemini 3.8 Flash`
      };
    }

    const liteEst = estimateCall(TIER1_MODELS.FLASH_LITE, estInputTokens, estOutputTokens);
    if (liteEst.withinCeiling) {
      downgradedToFlash = true;
      return {
        blocked: false,
        models: [TIER1_MODELS.FLASH_LITE, TIER1_MODELS.FLASH_LITE_FALLBACK],
        selectedPrimary: TIER1_MODELS.FLASH_LITE,
        reason: `Agent 7 downgraded ${stage} to Flash-Lite near ₹${ceilingInr} ceiling`
      };
    }

    hardCapTriggered = true;
    hardCapReason = `Projected ${stage} spend (₹${flashEst.projectedInr.toFixed(2)}) exceeds hard ₹${ceilingInr} ceiling`;
    return {
      blocked: true,
      models: [],
      selectedPrimary: null,
      reason: hardCapReason
    };
  }

  function getSummary() {
    const modelsUsed = [...new Set(entries.map((e) => e.model).filter(Boolean))];
    return {
      agent: "agent-7-cost-controller",
      jobId: options.jobId ? String(options.jobId).slice(0, 64) : "",
      runId: options.runId ? String(options.runId).slice(0, 128) : "",
      inrPerUsd,
      targetInr,
      ceilingInr,
      totalInputTokens,
      totalOutputTokens,
      totalCostUsd: round6(totalCostUsd),
      totalCostInr: round4(totalCostInr),
      budgetRemainingInr: round4(Math.max(0, ceilingInr - totalCostInr)),
      withinTarget: totalCostInr <= targetInr,
      withinCeiling: totalCostInr <= ceilingInr,
      downgradedToFlash,
      hardCapTriggered,
      hardCapReason,
      callsCount: entries.length,
      modelsUsed,
      entries
    };
  }

  return {
    estimateCall,
    recordCall,
    selectDirectorModelChain,
    selectFlashOnlyModelChain,
    getSummary
  };
}

/**
 * Persist Agent 7 & DAG telemetry onto `edit_jobs/{jobId}` via Firebase Admin SDK (non-fatal).
 */
export async function persistJobAgentTelemetryAdmin(db, {
  jobId,
  uid,
  projectTitle = "Taxtron Reel",
  templateId = "",
  zeroPromptMode = true,
  qaScore = null,
  costControl = null,
  agentTelemetry = null
} = {}) {
  if (!db || typeof db.doc !== "function" || !uid || !jobId) return false;
  const safeJobId = String(jobId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
  const safeUid = String(uid).replace(/[^a-zA-Z0-9_.:-]/g, "").slice(0, 128);
  if (!safeJobId || !safeUid) return false;

  try {
    const ref = db.doc(`edit_jobs/${safeJobId}`);
    await ref.set(
      {
        jobId: safeJobId,
        uid: safeUid,
        projectTitle: String(projectTitle || "Taxtron Reel").slice(0, 80),
        templateId: String(templateId || "").slice(0, 60),
        zeroPromptMode: Boolean(zeroPromptMode),
        ...(Number.isFinite(Number(qaScore)) ? { qaScore: Number(qaScore) } : {}),
        ...(costControl ? { costControl } : {}),
        ...(agentTelemetry ? { agentTelemetry } : {}),
        updatedAtMs: Date.now()
      },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.warn("[cost-controller] Non-fatal edit_jobs telemetry write error:", err?.message || err);
    return false;
  }
}
