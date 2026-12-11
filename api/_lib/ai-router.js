import {
  TIER1_MODELS,
  getAgentModelChain,
  getAgentGenerationConfig
} from "../../lib/gemini-models.js";
import { estimateTokensFromParts, extractTokenUsage } from "./cost-controller.js";

/**
 * Taxtron Multi-Model AI Router (`api/_lib/ai-router.js`)
 *
 * Lives inside `api/_lib/` (underscore prefix -> helper module, NOT a Vercel serverless endpoint).
 *
 * Tier Routing:
 *   - `essential`: Gemini Flash / Flash-Lite models across all agents.
 *   - `pro`:       Claude Sonnet (`process.env.ANTHROPIC_API_KEY`) + Gemini Pro (`gemini-3.1-pro-preview`)
 *                  for creative/director agents (#2, #3, #4, #5, #6, #8); Gemini Flash for #1 and #7.
 *   - `ultra`:     Same frontier models as `pro`, PLUS Creator DNA injection & post-run learning
 *                  against `users/{uid}/wallet/main.styleProfile`.
 */

export const AI_TIERS = Object.freeze(["essential", "pro", "ultra"]);
export const FRONTIER_AGENT_NUMBERS = new Set([2, 3, 4, 5, 6, 8]);
// Claude Sonnet 5.5: stronger edit planning than Sonnet 4 at a lower price ($2 / $10 per 1M tokens).
export const DEFAULT_CLAUDE_SONNET_MODEL = "claude-sonnet-5-5";
export const GEMINI_PRO_MODEL = TIER1_MODELS.PRO_PREVIEW;

const ANTHROPIC_MESSAGES_URL = "https://api.anthropic.com/v1/messages";
const ANTHROPIC_VERSION = "2023-06-01";
// Gemini Flash/Pro accept up to 65,536 output tokens (thinking included); only used tokens are billed.
const MAX_GEMINI_OUTPUT_TOKENS = 65536;

function dedupe(list) {
  return [...new Set(list.filter(Boolean))];
}

export function normalizeTier(rawTier) {
  const clean = String(rawTier || "essential").trim().toLowerCase();
  if (AI_TIERS.includes(clean)) return clean;
  return "essential";
}

export function normalizeAgentRef(agentKeyOrNum) {
  if (typeof agentKeyOrNum === "number" && Number.isFinite(agentKeyOrNum)) {
    const num = Math.max(1, Math.min(8, Math.round(agentKeyOrNum)));
    return { agentNum: num, agentKey: `agent${num}` };
  }
  const str = String(agentKeyOrNum || "agent8").trim().toLowerCase();
  const match = str.match(/(\d+)/);
  const num = match ? Math.max(1, Math.min(8, Number(match[1]))) : 8;
  return { agentNum: num, agentKey: `agent${num}` };
}

export function getClaudeSonnetModel(env = process.env) {
  const override = String(env?.ANTHROPIC_SONNET_MODEL || env?.CLAUDE_SONNET_MODEL || "").trim();
  return override || DEFAULT_CLAUDE_SONNET_MODEL;
}

export function isRetryableProviderError(err) {
  if (!err) return false;
  const status = Number(err.status || err.statusCode || 0);
  if ([404, 408, 429, 500, 502, 503, 504, 529].includes(status)) return true;
  const msg = String(err.message || "");
  return /\b(404|408|429|500|502|503|504|529)\b|not.?found|overloaded|rate.?limit|resource.?exhausted|timeout/i.test(msg);
}

/**
 * Resolve the ordered multi-model route for a given tier and agent (`#1`..`#8`).
 */
export function resolveAgentRoute(tier, agentKeyOrNum, options = {}) {
  const normalizedTier = normalizeTier(tier);
  const { agentNum, agentKey } = normalizeAgentRef(agentKeyOrNum);
  const env = options.env || process.env || {};
  const isFrontierAgent = FRONTIER_AGENT_NUMBERS.has(agentNum);
  const useFrontier = (normalizedTier === "pro" || normalizedTier === "ultra") && isFrontierAgent;
  const useCreatorDna = normalizedTier === "ultra";

  const flashChain = getAgentModelChain(agentKey, {
    env,
    heavyDirector: false
  }).filter((m) => m !== GEMINI_PRO_MODEL);

  const claudeModel = getClaudeSonnetModel(env);
  const hasAnthropicKey = Boolean(
    String(options.anthropicApiKey ?? env.ANTHROPIC_API_KEY ?? "").trim()
  );
  const hasAudioInlineData = Boolean(options.hasAudioInlineData);

  if (!useFrontier) {
    return {
      tier: normalizedTier,
      agentKey,
      agentNum,
      isFrontierAgent,
      useFrontier: false,
      useCreatorDna,
      claudeModel: null,
      geminiModels: flashChain.length ? flashChain : [TIER1_MODELS.FLASH, TIER1_MODELS.FLASH_LITE],
      providers: ["gemini"],
      preferClaudePrimary: false,
      enableClaudeAudioPolish: false
    };
  }

  const frontierGeminiModels = dedupe([
    GEMINI_PRO_MODEL,
    ...flashChain,
    TIER1_MODELS.FLASH,
    TIER1_MODELS.FLASH_LITE
  ]);

  if (hasAudioInlineData) {
    // Gemini Pro processes raw multimodal audio directly; Claude Sonnet optionally polishes the EDL JSON.
    return {
      tier: normalizedTier,
      agentKey,
      agentNum,
      isFrontierAgent: true,
      useFrontier: true,
      useCreatorDna,
      claudeModel: hasAnthropicKey ? claudeModel : null,
      geminiModels: frontierGeminiModels,
      providers: hasAnthropicKey ? ["gemini", "anthropic"] : ["gemini"],
      preferClaudePrimary: false,
      enableClaudeAudioPolish: hasAnthropicKey
    };
  }

  // Creative / Director text & JSON agents (#2, #3, #4, #5, #6, #8):
  // Route primary to Claude Sonnet when ANTHROPIC_API_KEY is present, with Gemini Pro + Flash fallback.
  return {
    tier: normalizedTier,
    agentKey,
    agentNum,
    isFrontierAgent: true,
    useFrontier: true,
    useCreatorDna,
    claudeModel: hasAnthropicKey ? claudeModel : null,
    geminiModels: frontierGeminiModels,
    providers: hasAnthropicKey ? ["anthropic", "gemini"] : ["gemini"],
    preferClaudePrimary: hasAnthropicKey,
    enableClaudeAudioPolish: false
  };
}

/**
 * Format `users/{uid}/wallet/main.styleProfile` (Creator DNA) into a compact instruction block
 * injected into Ultra-tier prompts.
 */
export function formatCreatorDnaPrompt(styleProfile) {
  if (!styleProfile || typeof styleProfile !== "object") return "";
  const keys = Object.keys(styleProfile).filter((k) => {
    const v = styleProfile[k];
    if (v === null || v === undefined || v === "") return false;
    if (Array.isArray(v) && v.length === 0) return false;
    return true;
  });
  if (keys.length === 0) return "";

  const compact = {
    preferredColorGrades: Array.isArray(styleProfile.preferredColorGrades)
      ? styleProfile.preferredColorGrades.slice(0, 4)
      : undefined,
    preferredTransitions: Array.isArray(styleProfile.preferredTransitions)
      ? styleProfile.preferredTransitions.slice(0, 4)
      : undefined,
    preferredOverlays: Array.isArray(styleProfile.preferredOverlays)
      ? styleProfile.preferredOverlays.slice(0, 5)
      : undefined,
    preferredCaptionThemes: Array.isArray(styleProfile.preferredCaptionThemes)
      ? styleProfile.preferredCaptionThemes.slice(0, 3)
      : undefined,
    preferredStylePresets: Array.isArray(styleProfile.preferredStylePresets)
      ? styleProfile.preferredStylePresets.slice(0, 4)
      : undefined,
    preferredMusicMoods: Array.isArray(styleProfile.preferredMusicMoods)
      ? styleProfile.preferredMusicMoods.slice(0, 3)
      : undefined,
    brandPalette: styleProfile.brandPalette || undefined,
    avgCutSec: styleProfile.avgCutSec || undefined,
    beatSyncPreference:
      typeof styleProfile.beatSyncPreference === "boolean"
        ? styleProfile.beatSyncPreference
        : undefined,
    runsAnalyzed: Number(styleProfile.runsAnalyzed) || 0
  };

  return [
    "CREATOR DNA (ULTRA TIER PERSISTENT STYLE PROFILE):",
    "Honor this creator's signature visual rhythm, palette, transitions, and overlay preferences unless the user explicitly asks to diverge:",
    JSON.stringify(compact)
  ].join("\n");
}

/**
 * Extract compact Creator DNA signals from a generated EDL (and optional synthesized template)
 * to persist back into `users/{uid}/wallet/main.styleProfile` on Ultra runs.
 */
export function extractCreatorDnaFromEdl(edl, synthesizedTemplate = null) {
  if (!edl || typeof edl !== "object") return null;

  const cuts = Array.isArray(edl.cuts) ? edl.cuts : [];
  const cutDurations = cuts
    .map((c) => Math.max(0, (Number(c?.endSec) || 0) - (Number(c?.startSec) || 0)))
    .filter((d) => d > 0);
  const avgCutSec = cutDurations.length
    ? Math.round((cutDurations.reduce((a, b) => a + b, 0) / cutDurations.length) * 100) / 100
    : null;

  const transitions = [
    ...new Set(cuts.map((c) => String(c?.transition || "").trim()).filter((t) => t && t !== "cut"))
  ].slice(0, 4);

  const overlays = [
    ...new Set((Array.isArray(edl.overlays) ? edl.overlays : []).map((o) => String(o?.type || "").trim()).filter(Boolean))
  ].slice(0, 5);

  return {
    colorGrade: edl.colorGrade && edl.colorGrade !== "none" ? String(edl.colorGrade) : undefined,
    stylePreset: edl.stylePreset ? String(edl.stylePreset).slice(0, 40) : undefined,
    transitions,
    overlays,
    captionTheme: synthesizedTemplate?.captionStyle?.theme || undefined,
    palette: synthesizedTemplate?.palette || undefined,
    musicMood: synthesizedTemplate?.musicMood?.mood || undefined,
    avgCutSec,
    beatSync: typeof edl.beatSync === "boolean" ? edl.beatSync : undefined
  };
}

/**
 * Extract Creator DNA signals from a synthesized Agent 3 style pack / template.
 */
export function extractCreatorDnaFromTemplate(template) {
  if (!template || typeof template !== "object") return null;
  return {
    colorGrade: template.colorGrade && template.colorGrade !== "none" ? String(template.colorGrade) : undefined,
    stylePreset: template.name ? String(template.name).slice(0, 40) : undefined,
    transitions: template.motionPreset?.transitionStyle ? [template.motionPreset.transitionStyle] : [],
    overlays: Array.isArray(template.motionPreset?.preferredOverlays)
      ? template.motionPreset.preferredOverlays.slice(0, 4)
      : [],
    captionTheme: template.captionStyle?.theme || undefined,
    palette: template.palette || undefined,
    musicMood: template.musicMood?.mood || undefined,
    avgCutSec: Number(template.pacingRule?.avgCutSec) || null
  };
}

function makeJsonError(message, extra = {}) {
  const err = new Error(message);
  err.code = "AI_BAD_JSON";
  Object.assign(err, extra);
  return err;
}

/**
 * Scan `text` from the first "{" and return { body, complete, safeEnd, stack }.
 * String-aware, so braces inside strings never confuse it.
 * - complete: the top-level object closed; body is exactly that object.
 * - safeEnd/stack: for a cut-off object, the last index just after a finished
 *   value inside a container, and the open containers at that point.
 */
function scanJsonObject(text) {
  const start = text.indexOf("{");
  if (start < 0) return null;
  const stack = [];
  let inString = false;
  let escaped = false;
  let safeEnd = -1;
  let safeStack = [];
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === '"') {
        inString = false;
        // A finished string inside an array is a finished element.
        if (stack[stack.length - 1] === "]") {
          safeEnd = i + 1;
          safeStack = stack.slice();
        }
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === "{") {
      stack.push("}");
    } else if (ch === "[") {
      stack.push("]");
    } else if (ch === "}" || ch === "]") {
      if (stack.pop() !== ch) return { body: text.slice(start), complete: false, safeEnd, safeStack };
      if (stack.length === 0) {
        return { body: text.slice(start, i + 1), complete: true, safeEnd: i + 1, safeStack: [] };
      }
      safeEnd = i + 1;
      safeStack = stack.slice();
    } else if (ch === "," && stack.length) {
      // Everything before a comma at this depth is finished.
      safeEnd = i;
      safeStack = stack.slice();
    }
  }
  return { body: text.slice(start), complete: false, safeEnd, safeStack, start };
}

function stripTrailingCommas(json) {
  let out = "";
  let inString = false;
  let escaped = false;
  for (let i = 0; i < json.length; i++) {
    const ch = json[i];
    if (inString) {
      out += ch;
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    if (ch === ",") {
      let j = i + 1;
      while (j < json.length && /\s/.test(json[j])) j++;
      if (json[j] === "}" || json[j] === "]") continue;
    }
    out += ch;
  }
  return out;
}

/**
 * Best-effort repair of a cut-off JSON object: drop the unfinished tail after
 * the last complete value and close every open array/object.
 */
export function repairTruncatedJson(rawText) {
  const text = String(rawText || "");
  const scan = scanJsonObject(text);
  if (!scan || scan.complete || scan.safeEnd < 0) return null;
  const start = text.indexOf("{");
  let head = text.slice(start, scan.safeEnd).replace(/[\s,:]+$/, "");
  const closers = scan.safeStack.slice().reverse().join("");
  try {
    return JSON.parse(stripTrailingCommas(head + closers));
  } catch {
    return null;
  }
}

/**
 * Parse the JSON object an AI model returned. Tolerates code fences, prose
 * around the object and trailing commas. A cut-off object throws an error with
 * code "AI_BAD_JSON" and `truncated: true` unless `allowRepair` is set, in
 * which case the finished part is kept and `__repaired` is set on the result.
 */
export function extractJsonObject(rawText, { allowRepair = false } = {}) {
  const text = String(rawText || "").trim();
  if (!text) throw makeJsonError("AI provider returned an empty response.", { truncated: true });

  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)(?:```|$)/i);
  const candidates = [text];
  if (fenced && fenced[1].trim()) candidates.unshift(fenced[1].trim());

  let firstErr = null;
  for (const candidate of candidates) {
    try {
      return JSON.parse(candidate);
    } catch (err) {
      firstErr = firstErr || err;
    }
    const scan = scanJsonObject(candidate);
    if (scan && scan.complete) {
      try {
        return JSON.parse(stripTrailingCommas(scan.body));
      } catch (err) {
        firstErr = err;
      }
    } else if (scan && allowRepair) {
      const repaired = repairTruncatedJson(candidate);
      if (repaired && typeof repaired === "object") {
        Object.defineProperty(repaired, "__repaired", { value: true, enumerable: false });
        return repaired;
      }
    }
  }
  const truncated = (() => {
    const scan = scanJsonObject(candidates[0]);
    return !scan || !scan.complete;
  })();
  throw makeJsonError(
    truncated ? "AI response was cut off before it finished." : "AI response was not valid JSON.",
    { truncated, cause: firstErr }
  );
}

/** True for Claude 5-generation models, which reject `temperature` and take `output_config.effort`. */
export function isClaude5Model(model) {
  return /^claude-(sonnet|opus|haiku|fable|mythos)-5/i.test(String(model || "").trim());
}

/**
 * Request body for the Messages API. Claude 5 models think adaptively (thinking counts toward
 * max_tokens, so leave room) and reject sampling parameters; older ids keep `temperature`.
 */
export function buildAnthropicBody({ model, maxOutputTokens = 8192, temperature = 0.35, effort = "medium", system = "", userPrompt = "", userContent = null }) {
  const body = {
    model,
    max_tokens: maxOutputTokens,
    system,
    // userContent: optional content blocks (e.g. images + text) instead of a plain prompt.
    messages: [{ role: "user", content: Array.isArray(userContent) && userContent.length ? userContent : String(userPrompt || "") }]
  };
  if (isClaude5Model(model)) {
    body.max_tokens = Math.max(16000, Number(maxOutputTokens) || 0);
    body.output_config = { effort: ["low", "medium", "high"].includes(effort) ? effort : "medium" };
  } else {
    body.temperature = temperature;
  }
  return body;
}

/**
 * Call Anthropic Claude Messages API (`claude-sonnet-*`) expecting strict JSON output.
 */
export async function callAnthropicJson({
  apiKey,
  model = DEFAULT_CLAUDE_SONNET_MODEL,
  systemInstruction = "",
  userPrompt = "",
  userContent = null,
  temperature = 0.35,
  maxOutputTokens = 8192,
  timeoutMs = 45000,
  effort = "medium",
  fetchImpl = globalThis.fetch
}) {
  const cleanKey = String(apiKey || "").trim();
  if (!cleanKey) {
    const err = new Error("ANTHROPIC_API_KEY is missing.");
    err.status = 500;
    throw err;
  }

  const systemWithJsonGuard = [
    String(systemInstruction || "").trim(),
    "OUTPUT FORMAT REQUIREMENT: Return ONLY a single strictly valid JSON object with no markdown code fences and no commentary."
  ]
    .filter(Boolean)
    .join("\n\n");

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let lastErr = null;

  for (let retry = 0; retry < 2; retry++) {
    try {
      if (retry > 0) await sleep(700);
      const res = await fetchImpl(ANTHROPIC_MESSAGES_URL, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": cleanKey,
          "anthropic-version": ANTHROPIC_VERSION
        },
        body: JSON.stringify(buildAnthropicBody({ model, maxOutputTokens, temperature, effort, system: systemWithJsonGuard, userPrompt, userContent })),
        signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout
          ? AbortSignal.timeout(timeoutMs)
          : undefined
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(
          data?.error?.message || `Anthropic API returned HTTP ${res.status}`
        );
        err.status = res.status;
        err.statusCode = res.status;
        throw err;
      }

      const rawText = Array.isArray(data?.content)
        ? data.content
            .filter((block) => block && block.type === "text" && typeof block.text === "string")
            .map((block) => block.text)
            .join("\n")
        : "";

      if (data?.stop_reason === "max_tokens") {
        const cut = new Error("AI response was cut off before it finished.");
        cut.code = "AI_BAD_JSON";
        cut.truncated = true;
        throw cut;
      }
      const parsed = extractJsonObject(rawText);
      const usage = extractTokenUsage(data?.usage, Math.ceil((systemWithJsonGuard.length + String(userPrompt || "").length) / 4), rawText);
      return {
        parsed,
        rawText,
        provider: "anthropic",
        model: data?.model || model,
        usage
      };
    } catch (err) {
      lastErr = err;
      if (!isRetryableProviderError(err)) throw err;
    }
  }

  throw lastErr || new Error("Anthropic Claude request failed.");
}

/**
 * Call Gemini (`@google/generative-ai`) across an ordered model chain with structured JSON output.
 */
export async function callGeminiJson({
  apiKey,
  genAI = null,
  models = [TIER1_MODELS.FLASH],
  agentKey = "agent8",
  systemInstruction = "",
  parts = [],
  responseSchema = undefined,
  temperature = 0.35,
  maxOutputTokens = 8192,
  allowJsonRepair = false
}) {
  let client = genAI;
  if (!client) {
    const cleanKey = String(apiKey || "").trim();
    if (!cleanKey) {
      const err = new Error("GEMINI_API_KEY is missing in environment settings.");
      err.status = 500;
      throw err;
    }
    const { GoogleGenerativeAI } = await import("@google/generative-ai");
    client = new GoogleGenerativeAI(cleanKey);
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let lastErr = null;
  const estInTokens = estimateTokensFromParts(parts, systemInstruction);
  const attempts = [];

  let outputBudget = Math.min(MAX_GEMINI_OUTPUT_TOKENS, Math.max(256, Number(maxOutputTokens) || 8192));
  let jsonRetriesLeft = 1;
  let bestRawText = "";

  mainLoop: for (let mIdx = 0; mIdx < models.length; mIdx++) {
    const modelName = models[mIdx];
    for (let retry = 0; retry < 2; retry++) {
      try {
        if (retry > 0) await sleep(retry === 1 ? 650 : 1400);

        const baseConfig = {
          responseMimeType: "application/json",
          temperature,
          maxOutputTokens: outputBudget
        };
        if (responseSchema) {
          baseConfig.responseSchema = responseSchema;
        }

        const model = client.getGenerativeModel({
          model: modelName,
          systemInstruction,
          generationConfig: getAgentGenerationConfig(agentKey, baseConfig, modelName)
        });

        const result = await model.generateContent({
          contents: [{ role: "user", parts }]
        });

        const rawText = result.response.text();
        const finishReason = String(result?.response?.candidates?.[0]?.finishReason || "");
        let parsed;
        try {
          parsed = extractJsonObject(rawText);
        } catch (parseErr) {
          if (finishReason === "MAX_TOKENS") parseErr.truncated = true;
          parseErr.rawText = rawText;
          parseErr.finishReason = finishReason;
          throw parseErr;
        }
        const usage = extractTokenUsage(result?.response?.usageMetadata, estInTokens, rawText);
        const downgradedToFlash =
          mIdx > 0 &&
          (String(models[0]).includes("hydrogen") || String(models[0]).includes("pro")) &&
          String(modelName).includes("flash");

        return {
          parsed,
          rawText,
          provider: "gemini",
          model: modelName,
          usage,
          attempts,
          downgradedToFlash
        };
      } catch (err) {
        lastErr = err;
        attempts.push({ model: modelName, retry, error: String(err?.message || err).slice(0, 140) });
        if (err?.code === "AI_BAD_JSON") {
          // Bad or cut-off JSON (thinking tokens count against maxOutputTokens, so a
          // long edit plan can run out of room). Keep the longest reply for a last-resort
          // repair, then ask again once with double the room.
          if (String(err.rawText || "").length > String(bestRawText || "").length) bestRawText = err.rawText;
          if (jsonRetriesLeft > 0) {
            jsonRetriesLeft -= 1;
            outputBudget = Math.min(MAX_GEMINI_OUTPUT_TOKENS, outputBudget * 2);
            console.warn(`[ai-router] ${modelName} returned ${err.truncated ? "cut-off" : "invalid"} JSON (${err.finishReason || "?"}); asking again with maxOutputTokens=${outputBudget}.`);
            continue;
          }
          break mainLoop;
        }
        if (!isRetryableProviderError(err)) throw err;
        const st = Number(err?.status || err?.statusCode || 0);
        if (st === 404 || /not.?found/i.test(String(err?.message || ""))) {
          break; // Immediately downgrade/fallback to next model in chain
        }
      }
    }
  }

  if (lastErr?.code === "AI_BAD_JSON" && allowJsonRepair && bestRawText) {
    try {
      const parsed = extractJsonObject(bestRawText, { allowRepair: true });
      console.warn("[ai-router] Using the finished part of a cut-off AI reply after a retry also failed.");
      return {
        parsed,
        rawText: bestRawText,
        provider: "gemini",
        model: models[0],
        usage: extractTokenUsage(null, estInTokens, bestRawText),
        attempts,
        downgradedToFlash: false,
        repaired: true
      };
    } catch {
      // fall through to the original error
    }
  }

  throw lastErr || new Error("All Gemini models failed to respond.");
}

/**
 * Unified Multi-Model AI Router entry point for Taxtron creative/director endpoints.
 *
 * - `essential`: Gemini Flash models.
 * - `pro`:       Claude Sonnet (`ANTHROPIC_API_KEY`) + Gemini Pro (`gemini-3.1-pro-preview`) for agents #2,#3,#4,#5,#6,#8.
 * - `ultra`:     Same frontier models + Creator DNA (`styleProfile`) injection.
 */
export async function runRoutedAgentJson({
  tier = "essential",
  agent = "agent8",
  systemInstruction = "",
  userPrompt = "",
  parts = null,
  responseSchema = undefined,
  temperature = 0.35,
  maxOutputTokens = 8192,
  styleProfile = null,
  geminiApiKey = process.env.GEMINI_API_KEY,
  anthropicApiKey = process.env.ANTHROPIC_API_KEY,
  genAI = null,
  fetchImpl = globalThis.fetch,
  polishWithClaudeOnAudio = true,
  validateParsed = null,
  allowJsonRepair = false,
  overrideGeminiModels = null,
  allowClaude = true,
  env = process.env
}) {
  const effectiveParts = Array.isArray(parts) && parts.length > 0
    ? parts.map((p) => (p && typeof p === "object" ? { ...p } : p))
    : [{ text: String(userPrompt || "") }];

  const hasAudioInlineData = effectiveParts.some(
    (p) => p && p.inlineData && /^audio\//i.test(String(p.inlineData.mimeType || ""))
  );

  const route = resolveAgentRoute(tier, agent, {
    env,
    anthropicApiKey,
    hasAudioInlineData
  });

  const dnaBlock = route.useCreatorDna ? formatCreatorDnaPrompt(styleProfile) : "";
  const usedCreatorDna = Boolean(dnaBlock);
  const augmentedSystemInstruction = dnaBlock
    ? `${String(systemInstruction || "").trim()}\n\n${dnaBlock}`
    : String(systemInstruction || "").trim();

  const textPrompt = [
    String(userPrompt || "").trim(),
    !userPrompt
      ? effectiveParts
          .filter((p) => p && typeof p.text === "string")
          .map((p) => p.text)
          .join("\n\n")
      : ""
  ]
    .filter(Boolean)
    .join("\n\n");

  if (dnaBlock && effectiveParts.length > 0) {
    const lastTextIdx = effectiveParts.map((p) => Boolean(p && typeof p.text === "string")).lastIndexOf(true);
    if (lastTextIdx >= 0) {
      effectiveParts[lastTextIdx] = {
        text: `${effectiveParts[lastTextIdx].text}\n\n${dnaBlock}`
      };
    } else {
      effectiveParts.push({ text: dnaBlock });
    }
  }

  const assertValid = (parsed) => {
    if (typeof validateParsed === "function") {
      validateParsed(parsed);
    }
  };

  // Path A: Pro / Ultra frontier creative/director agent without raw audio -> Claude Sonnet primary, Gemini Pro fallback
  if (allowClaude && route.preferClaudePrimary && route.claudeModel) {
    try {
      const claudeRes = await callAnthropicJson({
        apiKey: anthropicApiKey,
        model: route.claudeModel,
        systemInstruction: augmentedSystemInstruction,
        userPrompt: dnaBlock ? `${textPrompt}\n\n${dnaBlock}` : textPrompt,
        temperature,
        maxOutputTokens,
        // Low effort keeps the edit plan inside the 2-minute request window; Gemini still backs it up.
        effort: "low",
        timeoutMs: 70000,
        fetchImpl
      });
      assertValid(claudeRes.parsed);
      return {
        parsed: claudeRes.parsed,
        rawText: claudeRes.rawText,
        provider: "anthropic",
        model: claudeRes.model,
        modelsUsed: [claudeRes.model],
        usage: claudeRes.usage,
        downgradedToFlash: false,
        tier: route.tier,
        agentKey: route.agentKey,
        usedCreatorDna,
        claudePolished: false,
        route
      };
    } catch (claudeErr) {
      console.warn(
        `[ai-router] Claude Sonnet (${route.claudeModel}) failed for ${route.agentKey} (${route.tier}), falling back to Gemini Pro/Flash:`,
        claudeErr?.message || claudeErr
      );
    }
  }

  // Path B: Gemini execution (Essential Flash/Hydrogen, or Pro/Ultra Gemini Pro multimodal audio / fallback)
  const geminiModels =
    Array.isArray(overrideGeminiModels) && overrideGeminiModels.length > 0
      ? overrideGeminiModels
      : route.geminiModels;

  const geminiRes = await callGeminiJson({
    apiKey: geminiApiKey,
    genAI,
    models: geminiModels,
    agentKey: route.agentKey,
    systemInstruction: augmentedSystemInstruction,
    parts: effectiveParts,
    responseSchema,
    temperature,
    maxOutputTokens,
    allowJsonRepair
  });
  assertValid(geminiRes.parsed);

  // Path C: Pro / Ultra audio run with Claude Sonnet creative director polish pass
  if (allowClaude && route.enableClaudeAudioPolish && polishWithClaudeOnAudio && route.claudeModel) {
    try {
      const polishPrompt = [
        "You are refining an already-timed short-form video EDL JSON produced from audio analysis.",
        "CRITICAL RULES:",
        "1. Preserve ALL clipId values, exact cut startSec/endSec ranges, caption timestamps, and every item with \"userLocked\": true.",
        "2. Upgrade creative direction: sharpen hook energy, highlight high-impact power words, tighten overlay titles/subtitles, optimize transitions/colorGrade, and refine directorNotes.",
        dnaBlock || "",
        "DRAFT EDL JSON TO POLISH:",
        JSON.stringify(geminiRes.parsed)
      ]
        .filter(Boolean)
        .join("\n\n");

      const polishedRes = await callAnthropicJson({
        apiKey: anthropicApiKey,
        model: route.claudeModel,
        systemInstruction: augmentedSystemInstruction,
        userPrompt: polishPrompt,
        temperature: Math.min(0.35, temperature),
        maxOutputTokens,
        effort: "low",
        timeoutMs: 25000,
        fetchImpl
      });
      assertValid(polishedRes.parsed);

      return {
        parsed: polishedRes.parsed,
        rawText: polishedRes.rawText,
        provider: "gemini+anthropic",
        model: `${geminiRes.model}+${polishedRes.model}`,
        modelsUsed: [geminiRes.model, polishedRes.model],
        usage: {
          inputTokens: (geminiRes.usage?.inputTokens || 0) + (polishedRes.usage?.inputTokens || 0),
          outputTokens: (geminiRes.usage?.outputTokens || 0) + (polishedRes.usage?.outputTokens || 0),
          estimated: Boolean(geminiRes.usage?.estimated || polishedRes.usage?.estimated)
        },
        attempts: geminiRes.attempts || [],
        downgradedToFlash: Boolean(geminiRes.downgradedToFlash),
        tier: route.tier,
        agentKey: route.agentKey,
        usedCreatorDna,
        claudePolished: true,
        route
      };
    } catch (polishErr) {
      console.warn(
        `[ai-router] Claude Sonnet audio polish skipped (${polishErr?.message || polishErr}); returning Gemini Pro output.`
      );
    }
  }

  return {
    parsed: geminiRes.parsed,
    rawText: geminiRes.rawText,
    provider: geminiRes.provider,
    model: geminiRes.model,
    modelsUsed: [geminiRes.model],
    usage: geminiRes.usage,
    attempts: geminiRes.attempts || [],
    downgradedToFlash: Boolean(geminiRes.downgradedToFlash),
    tier: route.tier,
    agentKey: route.agentKey,
    usedCreatorDna,
    claudePolished: false,
    route
  };
}
