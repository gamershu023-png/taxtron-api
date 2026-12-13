/**
 * Belvoid Studio — "AI & costs" window (`desktop/byok-panel.js`), open pricing 2.11.0.
 *
 * One place for everything about AI money:
 *   - Plans, side by side: Free (editing + welcome credits), ₹150 "Belvoid AI at cost" (AI balance
 *     spent at the provider's real price, zero markup), ₹200 "Your own AI" (your OpenRouter /
 *     Claude / Gemini account pays the provider directly). 3 months one-time (no auto-renew), 1-year
 *     auto-pay (₹129 / ₹150 every 3 months x4, turn off here anytime: POST /api/autopay) or Lifetime, 7-day refund.
 *   - Quality level (Saver / Balanced / Best) for all AI roles in one click, and a model per role
 *     (director, transcriber, clip finder, writer, voice, reframer, designer) with why it matters
 *     and what it costs for a typical video.
 *   - Where AI runs (Belvoid at cost, or your own account), keys, spend guard, this month's log
 *     of every AI action with tokens, ₹ and $, and the full price table with sources.
 *
 * Other panels call:
 *   host.ownAi.route(path, body, serverCall)  run an AI action on the right engine, with a cost
 *                                             estimate before and the real cost after
 *   host.ownAi.priceLabel(task, input, credits) short price text for a button
 *   host.ownAi.gate(credits, what)            false (with a message) when credits are short
 *   host.byok.transportFor(engine)            Copilot's own-AI transport (unchanged contract)
 * Keys stay in Windows Credential Manager (src-tauri/src/byok.rs); they never reach this page.
 */

import { openModal } from "./belvoid-shell.js";
import { AI_API_BASE } from "./firebase-wallet.js";
import { isTauriRuntime, invokeCommand, openExternalUrl } from "./tauri-bridge.js";
import {
  BYOK_PASS_URL,
  AT_COST_URL,
  LIFETIME_URL,
  UPGRADE_URL,
  AUTOPAY_AT_COST_URL,
  AUTOPAY_OWN_AI_URL,
  TOPUP_URL,
  PROVIDERS,
  PROVIDER_IDS,
  loadPrefs,
  savePrefs,
  createSpendLedger,
  cacheBrain,
  cachedBrain,
  modelsFor,
  chosenModel,
  estimateRun,
  createByokRunner
} from "./byok-core.js";
import {
  ROLES,
  LEVELS,
  DEFAULT_LEVEL,
  TYPICAL_VIDEO,
  levelCost,
  serverModelFor,
  serverTaskCost,
  ownModelFor,
  roleFor,
  estimateTask,
  priceTable,
  priceOf,
  formatInr,
  formatUsd,
  CREDIT_INR_RANGE,
  OWN_AI_TASKS,
  PROVIDER_FORMAT,
  USD_INR,
  SOURCES,
  FEES,
  formatPlanPrice,
  guessCurrency
} from "./ai-prices.js";
import { ownCanRun, runOwnTask } from "./own-ai-tasks.js";

export const ROLES_KEY = "belvoid_ai_roles_v1";
export const INTRO_KEY = "belvoid_pricing_intro_v2"; // v2: 3-month plans + Lifetime (2.16.0)

const CSS = `
.bv-byok{display:flex;flex-direction:column;gap:12px;font-size:12.5px;color:#dbe4f3;max-width:860px}
.bv-byok section{background:#141a27;border:1px solid var(--border,#212a3d);border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px}
.bv-byok h4{margin:0;font-size:13.5px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.bv-byok p{margin:0;line-height:1.5}
.bv-byok .muted{color:#8d9ab3;font-size:11.5px;line-height:1.45}
.bv-byok .row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.bv-byok input[type=password],.bv-byok input[type=text],.bv-byok input[type=number],.bv-byok select{background:#0b0f18;color:#e7eefb;border:1px solid #2a3449;border-radius:7px;padding:5px 8px;font:inherit;font-size:12px}
.bv-byok input[type=password]{flex:1;min-width:180px}
.bv-byok .pill{font-size:10.5px;padding:2px 8px;border-radius:999px;background:#1d2536;color:#c8d3e6}
.bv-byok .pill.ok{background:rgba(56,214,196,.15);color:#7fe7d8}
.bv-byok .pill.no{background:rgba(255,170,60,.14);color:#ffd59a}
.bv-byok .prov{border-top:1px solid #212a3d;padding-top:8px;display:flex;flex-direction:column;gap:6px}
.bv-byok .prov:first-of-type{border-top:0;padding-top:0}
.bv-byok .rec{font-size:10px;color:#f5c451;border:1px solid #5a4a1f;border-radius:999px;padding:1px 6px}
.bv-byok .msg{font-size:11.5px;min-height:14px}
.bv-byok .msg.err{color:#ff9b9b}
.bv-byok .msg.ok{color:#7fe7d8}
.bv-byok-engine label{display:flex;gap:6px;align-items:center;padding:4px 0}
.bv-plans{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.bv-plan{border:1px solid #2a3449;border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:6px;background:#0f1420}
.bv-plan.cur{border-color:#d6aa5c;box-shadow:0 0 0 1px #d6aa5c inset}
.bv-plan b.price{font-size:20px;color:#f3e6c8}
.bv-plan .btn+.btn{margin-top:4px}
.bv-autopay{margin:10px 0 0;padding:8px 10px;border:1px solid #d6aa5c66;border-radius:8px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
.bv-autopay.warn{border-color:#e8a48f;color:#f1c4b6}
.btn-danger{border-color:#e8a48f;color:#f1c4b6}
.bv-plan ul{margin:0;padding-left:16px;line-height:1.5}
.bv-plan .ex{font-size:11px;color:#c8d3e6;border-top:1px dashed #2a3449;padding-top:6px}
.bv-levels{display:flex;gap:6px;flex-wrap:wrap}
.bv-level{flex:1;min-width:150px;border:1px solid #2a3449;border-radius:9px;padding:8px;background:#0f1420;cursor:pointer;text-align:left;color:inherit;font:inherit}
.bv-level.on{border-color:#d6aa5c;background:#1b1710}
.bv-level b{display:block;font-size:13px}
.bv-roles{width:100%;border-collapse:collapse;font-size:12px}
.bv-roles th,.bv-roles td{padding:6px 5px;border-top:1px solid #212a3d;vertical-align:top;text-align:left}
.bv-roles th{color:#8d9ab3;font-weight:500;font-size:11px}
.bv-imp{letter-spacing:1px;color:#d6aa5c;white-space:nowrap}
.bv-imp i{color:#3a4358;font-style:normal}
.bv-roles select{max-width:220px}
.bv-log{width:100%;border-collapse:collapse;font-size:11.5px}
.bv-log td,.bv-log th{padding:4px 5px;border-top:1px solid #212a3d;text-align:left}
.bv-log td.n,.bv-log th.n{text-align:right;font-variant-numeric:tabular-nums}
.bv-ptable{width:100%;border-collapse:collapse;font-size:11.5px}
.bv-ptable td,.bv-ptable th{padding:4px 5px;border-top:1px solid #212a3d;text-align:left}
.bv-ptable td.n{text-align:right;font-variant-numeric:tabular-nums}
.bv-costchip{position:fixed;right:16px;bottom:56px;z-index:9999;background:#141a27;border:1px solid #d6aa5c;color:#f3e6c8;border-radius:10px;padding:8px 12px;font-size:12px;max-width:380px;box-shadow:0 6px 24px rgba(0,0,0,.4);line-height:1.45}
.bv-costchip small{display:block;color:#8d9ab3}
@media (max-width:1100px){.bv-plans{grid-template-columns:repeat(2,1fr)}}@media (max-width:700px){.bv-plans{grid-template-columns:1fr}}
`;

function injectCss() {
  if (document.getElementById("bvByokCss")) return;
  const s = document.createElement("style");
  s.id = "bvByokCss";
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** The app side that holds the keys. Tests can set globalThis.__belvoidByokBridge. */
function bridge() {
  if (globalThis.__belvoidByokBridge) return globalThis.__belvoidByokBridge;
  if (!isTauriRuntime()) return null;
  return {
    status: (provider) => invokeCommand("byok_key_status", { provider }),
    save: (provider, key) => invokeCommand("byok_save_key", { provider, key }),
    clear: (provider) => invokeCommand("byok_clear_key", { provider }),
    call: ({ provider, model, body, beta }) => invokeCommand("byok_call", { provider, model, body, beta: beta || null, timeoutSec: 180 }),
    listModels: (provider) => invokeCommand("byok_list_models", { provider }),
    connectOpenRouter: (limitUsd, expiration) => invokeCommand("byok_openrouter_connect", { limitUsd, expiration }),
    cancelConnect: () => invokeCommand("byok_openrouter_cancel", {})
  };
}

/** Quality level + per-role model picks, saved on this PC. */
export function loadRoleSettings(storage) {
  let v = {};
  try {
    v = JSON.parse(storage?.getItem?.(ROLES_KEY) || "{}") || {};
  } catch {
    v = {};
  }
  const level = LEVELS.some((l) => l.id === v.level) ? v.level : DEFAULT_LEVEL;
  const models = {};
  for (const r of ROLES) if (typeof v.models?.[r.id] === "string" && r.serverModels.includes(v.models[r.id])) models[r.id] = v.models[r.id];
  const ownModels = v.ownModels && typeof v.ownModels === "object" ? v.ownModels : {};
  return { level, models, ownModels };
}
function saveRoleSettings(storage, s) {
  try {
    storage?.setItem?.(ROLES_KEY, JSON.stringify(s));
  } catch {
    // storage blocked
  }
}

const TASK_LABEL = Object.fromEntries(Object.entries(OWN_AI_TASKS).map(([k, v]) => [k, v.label]));
TASK_LABEL.content_gen = "Library design";

const stars = (n) => `<span class="bv-imp" title="Importance ${n} of 5">${"●".repeat(n)}<i>${"●".repeat(5 - n)}</i></span>`;
const modelLabel = (id) => {
  if (id === "sarvam-bulbul-v3") return "Sarvam Bulbul v3 (voice)";
  const p = priceOf(id);
  return p.guess ? id : p.label;
};

export function installByok(host, registry) {
  injectCss();
  const { showToast, escapeHtml: esc, walletClient } = host;
  const storage = globalThis.localStorage;
  let prefs = loadPrefs(storage);
  let roles = loadRoleSettings(storage);
  const spend = createSpendLedger(storage);
  const keys = {}; // provider -> {saved, hint}
  const st = {
    pass: null,
    brain: null,
    signedIn: null,
    offer: { amountInr: 200, lifetime: false },
    plans: { atCost: { id: "ai_3m_150", amountInr: 150 }, ownAi: { id: "own_ai_3m_200", amountInr: 200 }, lifetime: { id: "lifetime_1500", amountInr: 1500 }, upgrade: { id: "own_ai_upgrade_50", amountInr: 50 } },
    aiBalanceInr: null,
    aiSpentInr: null,
    checkedAt: 0,
    offline: false
  };
  const listeners = new Set();
  const changed = () =>
    listeners.forEach((fn) => {
      try {
        fn();
      } catch {
        // a listener must not break the others
      }
    });

  const plan = () => st.pass?.plan || (st.pass?.active ? "own_ai" : "none");
  // ₹ in India, $ elsewhere (the site decides the real checkout currency).
  const displayCurrency = () => {
    try {
      return guessCurrency(Intl.DateTimeFormat().resolvedOptions().timeZone || "", globalThis.navigator?.language || "");
    } catch {
      return "INR";
    }
  };
  // A week before a 3-month plan ends: one reminder a day (it never renews by itself).
  function remindRenewal() {
    const p = st.pass || {};
    const ap = p.autopay || {};
    if (ap.on) {
      // Auto-pay: a heads-up 3 days before each charge (the bank also sends one 24 hours before).
      const ms = ap.nextChargeAtMs || (ap.nextChargeAt ? Date.parse(ap.nextChargeAt) : 0);
      if (ap.failing) return showToast(`Auto-pay for ${planName()} could not charge your card or UPI. Razorpay will retry; check your bank app. Your plan keeps working until ${p.expiresAt ? new Date(p.expiresAt).toLocaleDateString() : "its end date"}.`);
      if (!ms || ms - Date.now() > 3 * 86_400_000) return;
      const key = `ap:${ms}`;
      try {
        if (storage?.getItem("belvoid.renewReminder") === key) return;
        storage?.setItem("belvoid.renewReminder", key);
      } catch {}
      showToast(`Auto-pay will charge ${apMoney(ap)} for ${planName()} on ${new Date(ms).toLocaleDateString()}. To stop it, open AI › AI & costs and turn auto-pay off.`);
      return;
    }
    if (p.lifetime || p.daysLeft == null || p.daysLeft > 7 || plan() === "none") return;
    const day = new Date().toISOString().slice(0, 10);
    try {
      if (storage?.getItem("belvoid.renewReminder") === day) return;
      storage?.setItem("belvoid.renewReminder", day);
    } catch {}
    showToast(`${planName()} ends in ${p.daysLeft} day${p.daysLeft === 1 ? "" : "s"}. It won't renew by itself: open AI › AI & costs to renew or get Lifetime.`);
  }
  const apMoney = (ap) => (ap?.currency === "USD" ? `$${(Number(ap.amount) / 100).toFixed(2)}` : `₹${(Number(ap?.amount) / 100).toLocaleString("en-IN")}`);
  const atCost = () => plan() === "at_cost" || plan() === "own_ai";
  const ownAi = () => plan() === "own_ai";

  async function refreshKeys() {
    const b = bridge();
    for (const p of PROVIDER_IDS) {
      try {
        keys[p] = b ? await b.status(p) : { saved: false };
      } catch {
        keys[p] = { saved: false };
      }
    }
    changed();
  }

  async function refreshPass({ force = false } = {}) {
    if (!force && Date.now() - st.checkedAt < 5 * 60_000 && st.pass) return st;
    st.checkedAt = Date.now();
    try {
      let token = await walletClient?.getBearerToken?.(false).catch(() => null);
      const send = (tok) =>
        host.fetchWithTimeout(
          `${AI_API_BASE}/ai-assist`,
          { method: "POST", headers: { "Content-Type": "application/json", ...(tok ? { Authorization: `Bearer ${tok}` } : {}) }, body: JSON.stringify({ task: "copilot", action: "byok" }) },
          15_000
        );
      let res = await send(token);
      if (res.status === 401 && token) {
        token = await walletClient?.getBearerToken?.(true).catch(() => null);
        res = await send(token);
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) throw new Error(data.error || `HTTP ${res.status}`);
      st.signedIn = data.signedIn !== false;
      st.pass = data.pass || { plan: "none", active: false };
      if (!st.pass.plan) st.pass.plan = st.pass.active ? "own_ai" : "none";
      st.offer = data.offer || st.offer;
      st.plans = data.plans || st.plans;
      st.brain = data.brain || null;
      st.enabled = data.enabled !== false;
      st.aiBalanceInr = data.aiBalanceInr ?? null;
      st.aiSpentInr = data.aiSpentInr ?? null;
      st.offline = false;
      if (st.brain) cacheBrain(storage, { brain: st.brain, pass: st.pass });
      remindRenewal();
    } catch {
      // Offline or server busy: a paid plan keeps working from the cache.
      const c = cachedBrain(storage);
      st.offline = true;
      if (c) {
        st.pass = { plan: c.plan || "own_ai", active: true, ownAi: true, atCost: true, lifetime: false, offlineUntil: c.expiresAt };
        st.brain = c.brain;
      } else if (!st.pass) st.pass = { plan: "none", active: false };
    }
    changed();
    return st;
  }

  const planName = (p = plan()) => (p === "own_ai" ? "Your own AI" : p === "at_cost" ? "Belvoid AI at cost" : "Free");

  function engineLabel(engine) {
    if (engine === "credits") return atCost() ? "Belvoid AI at cost" : "Belvoid credits";
    return `My ${PROVIDERS[engine]?.label.replace(" key", "") || "AI"}`;
  }

  /** Settings sent to Belvoid's server so it uses the user's level / role models. */
  const aiSettings = () => ({ level: roles.level, models: { ...roles.models } });

  /** What the Copilot ask box shows under the request. */
  function estimateText({ engine, mode, transcriptMinutes }) {
    if (engine === "credits") {
      if (!atCost()) return "";
      const model = serverModelFor("director", roles);
      const e = estimateTask("copilot", { mode, transcriptMinutes }, { provider: "anthropic", model });
      return `${formatInr(e.lowInr)}–${formatInr(e.highInr)} at cost on ${modelLabel(model)} · AI balance ${st.aiBalanceInr === null ? "…" : formatInr(st.aiBalanceInr)}`;
    }
    if (!ownAi()) return `Your own AI needs the ${formatPlanPrice("own_ai_3m_200", displayCurrency())} plan for 3 months, or Lifetime${plan() === "at_cost" ? ` (a ${formatPlanPrice("own_ai_upgrade_50", displayCurrency())} upgrade for you)` : ""}${st.pass?.expired ? ". Your plan has ended" : ""}. Open AI & costs.`;
    if (!keys[engine]?.saved) return `Connect ${PROVIDERS[engine].label} first (AI & costs).`;
    const model = copilotModelFor(engine);
    const est = estimateRun({ provider: engine, model, mode, transcriptMinutes, brain: st.brain });
    const used = spend.get().inr;
    return `0 credits · ${est.text} · ${model} · this month ₹${used.toFixed(2)} of ₹${prefs.monthlyLimitInr}`;
  }

  function copilotModelFor(engine) {
    const explicit = String(prefs?.models?.[engine] || "").trim();
    return explicit || ownModelFor("director", engine, roles) || chosenModel(prefs, engine, st.brain);
  }

  /** A transport with the server's contract, or an Error with a plain reason. */
  async function transportFor(engine) {
    if (engine === "credits") return null;
    const b = bridge();
    if (!b) throw Object.assign(new Error("Your own AI works in the Belvoid Studio app for PC."), { status: 400, code: "BYOK_DESKTOP_ONLY" });
    await refreshPass();
    if (st.enabled === false && !st.offline) throw Object.assign(new Error("Your own AI is switched off for a short while. Use Belvoid AI at cost for now."), { status: 503, code: "COPILOT_DISABLED" });
    if (!ownAi() || !st.brain) throw Object.assign(new Error(`Using your own AI needs the Your own AI plan (3 months) or Lifetime.`), { status: 403, code: "BYOK_NO_PASS" });
    if (!keys[engine]?.saved) await refreshKeys();
    if (!keys[engine]?.saved) throw Object.assign(new Error(`Connect ${PROVIDERS[engine].label} first.`), { status: 400, code: "BYOK_NO_KEY" });
    const model = copilotModelFor(engine);
    const runner = createByokRunner({
      brain: st.brain,
      provider: engine,
      model,
      transport: (req) => b.call(req),
      spend,
      limits: { monthlyLimitInr: prefs.monthlyLimitInr, runLimitInr: prefs.runLimitInr },
      onCost: () => changed()
    });
    return runner.call;
  }

  function setEngine(engine) {
    prefs = { ...prefs, engine };
    savePrefs(storage, prefs);
    changed();
  }

  // ------------------------------------------------------------ every other AI action

  const taskOf = (path, body) => (path === "transcribe" ? "transcribe" : String(body?.task || ""));

  /** Own provider that can run this task: the chosen engine first, then any other connected key. */
  function ownProviderFor(task) {
    if (!ownAi() || !bridge()) return "";
    const order = prefs.engine !== "credits" ? [prefs.engine, ...PROVIDER_IDS.filter((p) => p !== prefs.engine)] : [];
    return order.find((p) => keys[p]?.saved && ownCanRun(task, p)) || "";
  }

  function estimateFor(task, input = {}) {
    const own = prefs.engine !== "credits" ? ownProviderFor(task) : "";
    if (own) {
      const model = ownModelFor(task, own, roles);
      const e = estimateTask(task, input, { provider: own, model });
      return { engine: own, model, ...e };
    }
    const model = serverModelFor(task, roles);
    const c = serverTaskCost(task, input, model);
    return { engine: "server", model, inr: c.inr, usd: c.usd, lowInr: c.lowInr ?? c.inr * 0.7, highInr: c.highInr ?? c.inr * 1.4 };
  }

  /** Short text for a button: "≈ ₹0.42 on your Gemini" / "≈ ₹0.42 at cost" / "3 credits". */
  function priceLabel(task, input = {}, credits = 0) {
    const e = estimateFor(task, input);
    if (e.engine !== "server") return `≈ ${formatInr(e.inr)} on your ${PROVIDERS[e.engine]?.label.replace(" key", "")}${e.freeTier ? " (free tier: ₹0)" : ""}`;
    if (atCost()) return `≈ ${formatInr(e.inr)} at cost`;
    return `${credits} credit${credits === 1 ? "" : "s"}`;
  }

  /** Credits check for people without a plan. Plans never use credits. */
  function gate(credits, what, task = "") {
    if (atCost() || (task && prefs.engine !== "credits" && ownProviderFor(task))) return true;
    const b = Number(walletClient?.wallet?.balance);
    if (Number.isFinite(b) && b < credits) {
      showToast(`${what} needs ${credits} credits and you have ${b}. Get Belvoid AI at cost (3 months or Lifetime, real provider prices) in AI & costs, or use the free tools.`, "error");
      open();
      return false;
    }
    return true;
  }

  let chipTimer = null;
  function costChip(html, ms = 6000) {
    if (typeof document === "undefined") return;
    let el = document.getElementById("bvCostChip");
    if (!el) {
      el = document.createElement("div");
      el.id = "bvCostChip";
      el.className = "bv-costchip";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.innerHTML = html;
    el.hidden = false;
    clearTimeout(chipTimer);
    chipTimer = setTimeout(() => (el.hidden = true), ms);
  }

  function estimateInputFor(task, body) {
    switch (task) {
      case "transcribe":
        return { durationSec: Number(body.durationSec) || 0 };
      case "highlights":
        return { sentences: body.sentences, count: body.count };
      case "reframe":
        return { frames: Array.isArray(body.frames) ? body.frames.length : 12 };
      case "translate":
      case "voiceover":
        return { text: body.text, chars: String(body.text || "").length };
      case "voice_script":
        return { seconds: body.seconds, brief: body.brief };
      default:
        return {};
    }
  }

  function recordAfter(task, data, source) {
    const c = data?.cost || data?.providerCost;
    if (!c) return;
    spend.add({ inr: c.inr, usd: c.usd, model: c.model, provider: c.provider, tokens: c.tokens }, { task, model: c.model, provider: c.provider, source });
    if (data?.aiBalanceInr !== undefined && data.aiBalanceInr !== null) st.aiBalanceInr = data.aiBalanceInr;
    changed();
  }

  /**
   * Run an AI action on the right engine. `serverCall(body)` posts to Belvoid (path stays the same).
   * Own key: estimate -> provider -> real cost. Belvoid: adds the user's level/role picks.
   */
  async function route(path, body, serverCall) {
    const task = taskOf(path, body);
    const input = estimateInputFor(task, body);
    const own = prefs.engine !== "credits" ? ownProviderFor(task) : "";
    if (own) {
      const b = bridge();
      const model = ownModelFor(task, own, roles);
      const e = estimateTask(task, input, { provider: own, model });
      const month = spend.get().inr;
      if (prefs.monthlyLimitInr > 0 && month + e.inr >= prefs.monthlyLimitInr) {
        throw Object.assign(new Error(`You reached your monthly limit of ₹${prefs.monthlyLimitInr} for your own AI. Raise it in AI & costs.`), { status: 402, code: "BYOK_LIMIT" });
      }
      if (prefs.runLimitInr > 0 && e.lowInr > prefs.runLimitInr) {
        throw Object.assign(new Error(`${TASK_LABEL[task] || "This"} would cost about ${formatInr(e.inr)}, over your limit of ₹${prefs.runLimitInr} per action. Raise it in AI & costs or pick a cheaper model.`), { status: 402, code: "BYOK_RUN_LIMIT" });
      }
      costChip(`${esc(TASK_LABEL[task] || "AI")} on your ${esc(PROVIDERS[own].label.replace(" key", ""))} · <b>${modelLabel(model)}</b><small>Estimate ${formatInr(e.lowInr)}–${formatInr(e.highInr)} (${formatUsd(e.lowUsd)}–${formatUsd(e.highUsd)})${e.freeTier ? " · ₹0 on Google's free tier" : ""}</small>`);
      const data = await runOwnTask(task, body, { provider: own, model, transport: (req) => b.call(req) });
      recordAfter(task, data, "own_ai");
      costChip(`${esc(TASK_LABEL[task] || "AI")} done · real cost <b>${formatInr(data.cost.inr)}</b> (${formatUsd(data.cost.usd)})<small>${data.cost.tokens.input.toLocaleString("en-IN")} tokens in, ${data.cost.tokens.output.toLocaleString("en-IN")} out · ${esc(modelLabel(model))}${data.cost.reported ? " · cost reported by OpenRouter" : ""} · paid to ${esc(PROVIDERS[own].label.replace(" key", ""))}, not Belvoid</small>`, 9000);
      return data;
    }
    const sendBody = atCost() ? { ...body, ai: aiSettings() } : body;
    if (atCost()) {
      const e = estimateFor(task, input);
      costChip(`${esc(TASK_LABEL[task] || "AI")} at cost · <b>${esc(modelLabel(e.model))}</b><small>Estimate ${formatInr(e.lowInr)}–${formatInr(e.highInr)} · AI balance ${st.aiBalanceInr === null ? "…" : formatInr(st.aiBalanceInr)}</small>`);
    }
    const data = await serverCall(sendBody);
    if (data?.billing === "at_cost" && data.cost) {
      recordAfter(task, data, "at_cost");
      costChip(`${esc(TASK_LABEL[task] || "AI")} done · real cost <b>${formatInr(data.cost.inr)}</b> (${formatUsd(data.cost.usd)}) from your AI balance<small>${(data.cost.tokens?.input || 0).toLocaleString("en-IN")} in / ${(data.cost.tokens?.output || 0).toLocaleString("en-IN")} out${data.cost.tokens?.chars ? ` · ${data.cost.tokens.chars} characters` : ""} · ${esc(data.cost.model || "")} · balance now ₹${Number(data.aiBalanceInr || 0).toFixed(2)}</small>`, 9000);
    } else if (data?.billing === "credits" && data.providerCost) {
      recordAfter(task, { cost: data.providerCost }, "credits");
    }
    return data;
  }

  /** Copilot runs on Belvoid's server report their cost per step: log it the same way. */
  function recordServerCost(task, data) {
    if (data?.billing === "at_cost" && data.cost) recordAfter(task, data, "at_cost");
  }

  // ------------------------------------------------------------ the window
  let modal = null;

  function providerHtml(p) {
    const meta = PROVIDERS[p];
    const k = keys[p] || {};
    const models = modelsFor(p, st.brain);
    const cur = chosenModel(prefs, p, st.brain);
    const custom = !models.some((m) => m.id === cur);
    const keyRow =
      p === "openrouter"
        ? k.saved
          ? `<div class="row"><span class="pill ok">Connected ${esc(k.hint || "")}</span><button type="button" class="btn btn-xs" data-byok="test" data-p="${p}">Test</button><button type="button" class="btn btn-xs" data-byok="clear" data-p="${p}">Disconnect</button></div>`
          : `<div class="row"><button type="button" class="btn btn-xs btn-primary" data-byok="connect">Connect with OpenRouter</button><label class="muted">Spend limit $<input type="number" min="1" max="500" step="1" value="5" data-byok-limit style="width:60px"></label><select data-byok-exp aria-label="Key expires"><option value="30-days">30 days</option><option value="90-days" selected>90 days</option><option value="1-year">1 year</option></select><button type="button" class="btn btn-xs" data-byok="cancel-connect" hidden>Stop waiting</button></div>
             <details class="muted"><summary>I already have an OpenRouter key</summary><div class="row"><input type="password" autocomplete="off" spellcheck="false" placeholder="sk-or-…" data-byok-key="${p}"><button type="button" class="btn btn-xs" data-byok="save" data-p="${p}">Save</button></div></details>`
        : k.saved
          ? `<div class="row"><span class="pill ok">Saved ${esc(k.hint || "")}</span><button type="button" class="btn btn-xs" data-byok="test" data-p="${p}">Test connection</button><button type="button" class="btn btn-xs" data-byok="clear" data-p="${p}">Remove key</button></div>`
          : `<div class="row"><input type="password" autocomplete="off" spellcheck="false" placeholder="${p === "anthropic" ? "sk-ant-…" : "AIza…"}" data-byok-key="${p}"><button type="button" class="btn btn-xs btn-primary" data-byok="save" data-p="${p}">Save key</button><button type="button" class="btn btn-xs" data-byok="get-key" data-p="${p}">Get a key</button></div>`;
    const can = Object.entries(OWN_AI_TASKS)
      .filter(([, v]) => v.providers.includes(p))
      .map(([, v]) => v.label.replace(/ \(.*\)$/, ""));
    return `<div class="prov" data-prov="${p}">
      <h4>${esc(meta.label)} ${p === "openrouter" ? '<span class="rec">Recommended</span>' : ""}</h4>
      <p class="muted">${esc(meta.how)} ${esc(FEES[p]?.note || "")}</p>
      <p class="muted">Runs: ${esc(can.join(", "))}.</p>
      ${keyRow}
      <div class="row"><span class="muted">Copilot model</span><select data-byok-model="${p}"><option value="" ${prefs.models?.[p] ? "" : "selected"}>Follow my level (${esc(ownModelFor("director", p, roles))})</option>${models.map((m) => `<option value="${esc(m.id)}" ${prefs.models?.[p] === m.id ? "selected" : ""}>${esc(m.label)}</option>`).join("")}<option value="__custom" ${custom && prefs.models?.[p] ? "selected" : ""}>Other model id…</option></select>${custom && prefs.models?.[p] ? `<input type="text" data-byok-custom="${p}" value="${esc(cur)}" style="width:200px">` : ""}</div>
      <div class="msg" data-byok-msg="${p}"></div>
    </div>`;
  }

  function plansHtml() {
    const cur = plan();
    const p = st.pass || {};
    const lifetime = cur !== "none" && p.lifetime === true;
    const typical = levelCost({ level: roles.level });
    const typicalSaver = levelCost({ level: "saver" });
    const ownEx = estimateTask("copilot", { mode: "plan", transcriptMinutes: 10 }, { provider: "gemini", model: "gemini-3.8-flash" });
    const cc = displayCurrency();
    const price = (id) => formatPlanPrice(id, cc);
    const btn = (id, label, kind = "") => `<button type="button" class="btn btn-xs ${kind}" data-byok="buy" data-buy="${id}">${label}</button>`;
    const ap = p.autopay || { on: false };
    const pill = (on) => (on ? `<span class="pill ok">Your plan${lifetime ? " · for life" : ap.on ? " · auto-pay on" : p.daysLeft != null ? ` · ${p.daysLeft} days left` : ""}</span>` : "");
    const auto = (id, label = `Auto-pay · ${price(id)} every 3 months`) => btn(id, label);
    const atCostBtn =
      cur === "none"
        ? btn("ai_3m_150", `Get 3 months · ${price("ai_3m_150")}`, "btn-gold") + auto("ai_autopay_129")
        : cur === "at_cost" && !lifetime
          ? btn("ai_3m_150", `Renew +3 months · ${price("ai_3m_150")}`) + (ap.on ? "" : auto("ai_autopay_129"))
          : "";
    const ownBtn =
      cur === "none"
        ? btn("own_ai_3m_200", `Get 3 months · ${price("own_ai_3m_200")}`, "btn-gold") + auto("own_ai_autopay_150")
        : cur === "at_cost" && ap.on
          ? auto("own_ai_autopay_150", `Switch auto-pay · ${price("own_ai_autopay_150")} every 3 months`)
          : cur === "at_cost"
            ? btn("own_ai_upgrade_50", `Upgrade · ${price("own_ai_upgrade_50")}`, "btn-gold") + auto("own_ai_autopay_150")
            : cur === "own_ai" && !lifetime
              ? btn("own_ai_3m_200", `Renew +3 months · ${price("own_ai_3m_200")}`) + (ap.on ? "" : auto("own_ai_autopay_150"))
              : "";
    const apNote = (id) => `<span class="muted">or <b>${price(id)}</b> every 3 months on 1-year auto-pay (4 payments, stop early anytime, no fee)</span>`;
    const lifeBtn = cur === "own_ai" && lifetime ? "" : btn("lifetime_1500", `Get Lifetime · ${price("lifetime_1500")}`, cur === "none" ? "" : "btn-gold");
    return `<div class="bv-plans">
      <div class="bv-plan ${cur === "none" ? "cur" : ""}">
        <h4>Free ${cur === "none" ? '<span class="pill">Your plan</span>' : ""}</h4>
        <b class="price">${cc === "USD" ? "$0" : "₹0"}</b>
        <ul><li>All editing, templates, captions styling, exports on your PC</li><li>Your welcome credits for trying AI (old prices)</li></ul>
        <div class="ex">${p.expired ? "<b>Your 3-month plan has ended.</b> Renew to turn AI back on; your AI balance is still here." : "AI after the welcome credits needs a plan."}</div>
      </div>
      <div class="bv-plan ${cur === "at_cost" ? "cur" : ""}">
        <h4>Belvoid AI at cost ${pill(cur === "at_cost")}</h4>
        <b class="price">${price("ai_3m_150")}</b><span class="muted">for 3 months, does not renew by itself</span>${apNote("ai_autopay_129")}
        <ul><li>AI runs on Belvoid's provider accounts</li><li>You pay the <b>real market price</b> per token, <b>zero markup</b>, from a prepaid AI balance</li><li>Pick Saver / Balanced / Best, or a model per AI role</li><li>No keys, nothing to set up</li></ul>
        <div class="ex">Typical 10-min video, all AI roles: about <b>${formatInr(typicalSaver.inr)}</b> on Saver, <b>${formatInr(levelCost({ level: "balanced" }).inr)}</b> on Balanced, <b>${formatInr(levelCost({ level: "best" }).inr)}</b> on Best.</div>
        ${atCostBtn}
      </div>
      <div class="bv-plan ${cur === "own_ai" && !lifetime ? "cur" : ""}">
        <h4>Your own AI ${pill(cur === "own_ai" && !lifetime)}</h4>
        <b class="price">${price("own_ai_3m_200")}</b><span class="muted">for 3 months, does not renew by itself</span>${apNote("own_ai_autopay_150")}
        <ul><li>Everything in AI at cost</li><li>Plus: use <b>your own</b> OpenRouter, Claude or Gemini account. The provider bills you directly; Belvoid never touches that money</li><li>Gemini's free tier can make many actions free</li><li>Keys stay in Windows Credential Manager</li></ul>
        <div class="ex">Example: a Copilot plan on your Gemini 3.8 Flash ≈ ${formatInr(ownEx.inr)} paid to Google (₹0 within the free tier).</div>
        ${ownBtn}
      </div>
      <div class="bv-plan ${cur === "own_ai" && lifetime ? "cur" : ""}">
        <h4>Lifetime <span class="rec">Best value</span> ${pill(cur === "own_ai" && lifetime)}</h4>
        <b class="price">${price("lifetime_1500")}</b><span class="muted">once, for life</span>
        <ul><li>Your own AI and AI at cost, for life</li><li>No renewals, ever</li><li>Costs less than two years of Your own AI bought 3 months at a time</li></ul>
        <div class="ex">The AI itself is still paid at cost: by your own account, or from your AI balance.</div>
        ${lifeBtn}
      </div>
    </div>
    ${autopayHtml(ap, p)}
    <p class="muted">${
      lifetime
        ? "Your plan is for life."
        : ap.on
          ? `Your plan runs until <b>${esc(fmtDay(p.expiresAt))}</b>; auto-pay adds 3 months with each payment.`
          : p.expiresAt
            ? `Your plan ends on <b>${esc(fmtDay(p.expiresAt))}</b> and will not renew by itself. Renewing early adds 3 months to that date.`
            : "One-time 3-month plans never renew by themselves. 1-year auto-pay is optional: 4 payments, one every 3 months, then it stops; you can stop it early here at any time with no fee."
    } Every payment can be refunded in full on request within 7 days. Your current level (${esc(LEVELS.find((l) => l.id === roles.level)?.label)}) makes a typical video ≈ ${formatInr(typical.inr)} (${formatUsd(typical.usd)}). Prices use ₹${USD_INR.rate} per $1 (${esc(USD_INR.checkedOn)}).${p.legacyPass ? " Your old 3-month pass is now Your own AI for life." : ""}</p>`;
  }

  function fmtDay(iso) {
    return iso ? new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "the end date";
  }

  /** Auto-pay status and its off switch (two presses, so it is never hit by accident). */
  function autopayHtml(ap, p) {
    if (!ap?.on && ap?.endedReason !== "payment_failed") return "";
    const name = ap.plan === "own_ai" ? "Your own AI" : "Belvoid AI at cost";
    if (!ap.on) return `<div class="bv-autopay warn">Auto-pay for ${name} stopped because a payment failed. Your plan runs until <b>${esc(fmtDay(p.expiresAt))}</b>. Start auto-pay again or renew for 3 months when you are ready.</div>`;
    const off = st.autopayConfirm
      ? `<button type="button" class="btn btn-xs btn-danger" data-byok="autopay-off">Yes, turn off auto-pay</button> <button type="button" class="btn btn-xs" data-byok="autopay-keep">Keep it</button>`
      : `<button type="button" class="btn btn-xs" data-byok="autopay-off">Turn off auto-pay</button>`;
    const line = ap.failing
      ? `The last auto-pay charge failed and Razorpay is retrying. Check your UPI app or card.`
      : `Auto-pay is on: <b>${esc(apMoney(ap))}</b>${ap.nextChargeAt ? ` on <b>${esc(fmtDay(ap.nextChargeAt))}</b>` : " every 3 months"}, ${Number(ap.chargesLeft) || 0} of ${Number(ap.totalCount) || 4} payments left in this year, then it stops by itself.`;
    return `<div class="bv-autopay${ap.failing ? " warn" : ""}"><span>${name}: ${line} Turning it off stops all further charges with no fee; you keep the months already paid.</span> ${off}</div>`;
  }

  async function autopayCall(op) {
    let token = await walletClient?.getBearerToken?.(false).catch(() => null);
    const send = (tok) => host.fetchWithTimeout(`${AI_API_BASE}/autopay`, { method: "POST", headers: { "Content-Type": "application/json", ...(tok ? { Authorization: `Bearer ${tok}` } : {}) }, body: JSON.stringify({ op }) }, 20_000);
    let res = await send(token);
    if (res.status === 401 && token) {
      token = await walletClient?.getBearerToken?.(true).catch(() => null);
      res = await send(token);
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  }

  function levelsHtml() {
    const own = prefs.engine !== "credits" && ownAi();
    const rowsCost = levelCost(roles).rows;
    const levelBtns = LEVELS.map((l) => {
      const c = levelCost({ level: l.id });
      return `<button type="button" class="bv-level ${roles.level === l.id && !Object.keys(roles.models).length ? "on" : roles.level === l.id ? "on" : ""}" data-level="${l.id}"><b>${esc(l.label)}${l.id === DEFAULT_LEVEL ? ' <span class="rec">Recommended</span>' : ""}</b><span class="muted">${esc(l.blurb)}</span><br><span>≈ ${formatInr(c.inr)} per typical video</span></button>`;
    }).join("");
    const rows = ROLES.map((r) => {
      const cur = serverModelFor(r.id, roles);
      const rec = r.levels[roles.level];
      const cost = rowsCost.find((x) => x.role === r.id);
      const opts = r.serverModels
        .map((m) => {
          const recAt = LEVELS.filter((l) => r.levels[l.id] === m).map((l) => l.label);
          return `<option value="${esc(m)}" ${m === cur ? "selected" : ""}>${esc(modelLabel(m))}${recAt.length ? ` · ${recAt.join("/")}` : ""}</option>`;
        })
        .join("");
      const ownLine = own ? ownProviderLine(r) : "";
      return `<tr data-role="${r.id}">
        <td><b>${esc(r.label)}</b><div class="muted">${esc(r.why)}</div>${ownLine}</td>
        <td>${stars(r.importance)}</td>
        <td><select data-role-model="${r.id}" aria-label="${esc(r.label)} model">${opts}</select>${cur !== rec ? ` <button type="button" class="btn btn-xs" data-role-reset="${r.id}" title="Use the ${esc(roles.level)} recommendation">Use ${esc(modelLabel(rec))}</button>` : ' <span class="rec">recommended</span>'}</td>
        <td class="n">${formatInr(cost?.inr || 0)}</td>
      </tr>`;
    }).join("");
    return `<div class="bv-levels">${levelBtns}</div>
      <table class="bv-roles"><thead><tr><th>AI role</th><th>Importance</th><th>Model on Belvoid at cost</th><th class="n">Typical video</th></tr></thead><tbody>${rows}</tbody></table>
      <p class="muted">A typical video here = 10 minutes of speech transcribed, 5 best clips, one Copilot plan, a 30-second script, translation and voiceover, one reframe batch and one Library design. Spend more on the roles with more dots; the reframer and designer do fine on cheap models.</p>`;
  }

  function ownProviderLine(r) {
    const tasks = r.tasks.filter((t) => t !== "content_gen");
    const can = PROVIDER_IDS.filter((p) => keys[p]?.saved && tasks.every((t) => ownCanRun(t, p) || t === "copilot"));
    if (!tasks.length) return "";
    if (!can.length) return `<div class="muted">With your own AI: ${r.needs === "audio" || r.needs === "speech" ? "needs a Gemini key; until then this role runs at cost" : "connect a key below"}.</div>`;
    const p = can.includes(prefs.engine) ? prefs.engine : can[0];
    return `<div class="muted">With your own AI: ${esc(PROVIDERS[p].label.replace(" key", ""))} · ${esc(ownModelFor(r.id, p, roles))}</div>`;
  }

  function logHtml() {
    const s = spend.get();
    const rows = s.log
      .slice(-25)
      .reverse()
      .map((e) => `<tr><td>${esc(new Date(e.at).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }))}</td><td>${esc(TASK_LABEL[e.task] || e.task)}</td><td>${esc(e.source === "own_ai" ? `Your ${PROVIDERS[e.provider]?.label.replace(" key", "") || "AI"}` : e.source === "at_cost" ? "AI balance" : "Credits")}</td><td>${esc(e.model || "")}</td><td class="n">${(e.tokens?.input || 0).toLocaleString("en-IN")} / ${(e.tokens?.output || 0).toLocaleString("en-IN")}</td><td class="n">${formatInr(e.inr)}</td><td class="n">${formatUsd(e.usd)}</td></tr>`)
      .join("");
    return `<p>This month: <b>${formatInr(s.inr)}</b> on your own AI · <b>${formatInr(s.atCostInr)}</b> from the AI balance. <button type="button" class="btn btn-xs" data-byok="reset-spend">Reset</button></p>
      ${rows ? `<table class="bv-log"><thead><tr><th>When</th><th>Action</th><th>Paid by</th><th>Model</th><th class="n">Tokens in / out</th><th class="n">₹</th><th class="n">$</th></tr></thead><tbody>${rows}</tbody></table>` : '<p class="muted">No AI actions yet this month.</p>'}
      <p class="muted">Worked out from the token counts each provider reports × the published price. Your provider's bill (or your AI balance history on belvoid.com) is the final word.</p>`;
  }

  function priceTableHtml() {
    const t = priceTable();
    const rows = t.models
      .map((m) =>
        m.inr
          ? `<tr><td>${esc(m.label)}</td><td>Sarvam</td><td class="n">₹${m.input}</td><td class="n">₹${m.output}</td><td class="muted">rupees per 1M tokens</td></tr>`
          : `<tr><td>${esc(m.label)}${m.freeTier ? ' <span class="pill">free tier</span>' : ""}</td><td>${esc(m.provider === "anthropic" ? "Anthropic" : "Google")}</td><td class="n">$${m.input} · ${formatInr(m.input * USD_INR.rate)}</td><td class="n">$${m.output} · ${formatInr(m.output * USD_INR.rate)}</td><td class="muted">${m.next ? `From ${esc(m.next.from)}: $${m.next.input} / $${m.next.output}` : m.over ? `Above ${(m.over.tokens / 1000).toFixed(0)}K-token prompts: $${m.over.input} / $${m.over.output}` : ""}</td></tr>`
      )
      .join("");
    return `<table class="bv-ptable"><thead><tr><th>Model</th><th>Provider</th><th class="n">Input per 1M tokens</th><th class="n">Output per 1M tokens</th><th>Note</th></tr></thead><tbody>${rows}
      <tr><td>Sarvam Bulbul v3 (voice)</td><td>Sarvam</td><td class="n" colspan="2">₹${t.sarvam.ttsInrPer1000Chars} per 1,000 characters</td><td></td></tr>
      <tr><td>Sarvam Translate</td><td>Sarvam</td><td class="n" colspan="2">₹${t.sarvam.translateInrPer1000Chars} per 1,000 characters</td><td></td></tr></tbody></table>
      <p class="muted">Prices checked ${esc(t.version)} from <a href="#" data-link="${esc(SOURCES.anthropic)}">Anthropic</a>, <a href="#" data-link="${esc(SOURCES.gemini)}">Google</a>, <a href="#" data-link="${esc(SOURCES.sarvam)}">Sarvam</a>, <a href="#" data-link="${esc(SOURCES.openrouter)}">OpenRouter</a>. ₹${t.usdInr.rate} per $1. ${esc(FEES.openrouter.note)} Old Belvoid credits are worth ${formatInr(CREDIT_INR_RANGE.min)}–${formatInr(CREDIT_INR_RANGE.max)} each.</p>`;
  }

  function bodyHtml() {
    const s = spend.get();
    const canUse = Boolean(bridge());
    const engines = ["credits", ...PROVIDER_IDS];
    return `<div class="bv-byok">
      <section data-byok-pass>
        <h4>Plans <span class="pill ${plan() === "none" ? "no" : "ok"}">${esc(planName())}${st.offline ? " · checked offline" : ""}</span></h4>
        ${st.signedIn === false ? '<p class="muted">Sign in (top right) to get a plan or to see yours.</p>' : ""}
        ${plansHtml()}
        <div class="row"><button type="button" class="btn btn-xs" data-byok="refresh">I paid, check again</button><button type="button" class="btn btn-xs" data-byok="pricing">Full price list on belvoid.com</button></div>
      </section>
      ${
        atCost()
          ? `<section data-byok-balance><h4>AI balance</h4><p>Balance <b>${st.aiBalanceInr === null ? "…" : formatInr(st.aiBalanceInr)}</b>${st.aiSpentInr !== null ? ` · spent so far ${formatInr(st.aiSpentInr)}` : ""}. Every AI action on Belvoid's servers takes only its real provider cost from here. Unused balance is refundable.</p><div class="row"><button type="button" class="btn btn-xs btn-gold" data-byok="topup">Add AI balance</button></div></section>`
          : ""
      }
      <section class="bv-byok-engine">
        <h4>AI runs on</h4>
        ${engines
          .map((e) => {
            const disabled = e === "credits" ? false : !keys[e]?.saved || !ownAi();
            const note = e === "credits" ? (atCost() ? "real provider price from your AI balance" : "welcome credits") : !ownAi() ? "needs Your own AI" : !keys[e]?.saved ? "connect first" : "";
            return `<label><input type="radio" name="bvByokEngine" value="${e}" ${prefs.engine === e ? "checked" : ""} ${disabled ? "disabled" : ""}/> ${esc(engineLabel(e))}${note ? ` <span class="muted">(${esc(note)})</span>` : ""}</label>`;
          })
          .join("")}
        <p class="muted">With your own AI, jobs your account can't do (transcribing and voice need a Gemini key) run at cost on Belvoid instead, and say so before they start.</p>
      </section>
      <section data-byok-roles>
        <h4>Quality level and AI roles</h4>
        <p class="muted">Belvoid uses several AIs, each with one job. Pick a level for all of them, or change the model of a single role.</p>
        ${levelsHtml()}
      </section>
      <section>
        <h4>Connect your AI ${ownAi() ? "" : '<span class="pill no">needs Your own AI</span>'}</h4>
        ${canUse ? "" : '<p class="muted">Your own AI works in the Belvoid Studio app for PC, so your key never sits in a browser.</p>'}
        ${PROVIDER_IDS.map(providerHtml).join("")}
      </section>
      <section>
        <h4>Spend guard (your own AI)</h4>
        <div class="row"><span>Stop when this month passes ₹</span><input type="number" min="0" step="50" value="${prefs.monthlyLimitInr}" data-byok-month style="width:80px"><span>or one action passes ₹</span><input type="number" min="1" step="10" value="${prefs.runLimitInr}" data-byok-run style="width:70px"></div>
        <p class="muted">This month so far: about ₹${s.inr.toFixed(2)} in ${s.runs} Copilot request${s.runs === 1 ? "" : "s"} and other actions.</p>
      </section>
      <section data-byok-log><h4>Usage this month</h4>${logHtml()}</section>
      <section data-byok-prices><h4>Price table</h4>${priceTableHtml()}</section>
      <p class="muted">Privacy: your key is kept in Windows Credential Manager on this PC and only sent to the provider you chose, never to Belvoid. Requests made with your key go straight from this PC to that provider, under their terms.</p>
    </div>`;
  }

  function setMsg(p, text, kind = "") {
    const el = modal?.el.querySelector(`[data-byok-msg="${p}"]`);
    if (el) {
      el.textContent = text;
      el.className = `msg ${kind}`;
    }
  }

  function rerender() {
    if (!modal) return;
    const body = modal.el.querySelector(".bv-modal-body");
    if (body) body.innerHTML = bodyHtml();
  }

  const BUY_URLS = { ai_3m_150: AT_COST_URL, own_ai_3m_200: BYOK_PASS_URL, own_ai_upgrade_50: UPGRADE_URL, lifetime_1500: LIFETIME_URL, ai_autopay_129: AUTOPAY_AT_COST_URL, own_ai_autopay_150: AUTOPAY_OWN_AI_URL, ai_unlock_150: AT_COST_URL, own_ai_200: BYOK_PASS_URL };

  async function onClick(e) {
    const link = e.target.closest("[data-link]");
    if (link) {
      e.preventDefault();
      openExternalUrl(link.dataset.link).catch(() => window.open(link.dataset.link, "_blank", "noopener"));
      return;
    }
    const lv = e.target.closest("[data-level]");
    if (lv) {
      roles = { ...roles, level: lv.dataset.level, models: {} };
      saveRoleSettings(storage, roles);
      rerender();
      changed();
      return;
    }
    const rr = e.target.closest("[data-role-reset]");
    if (rr) {
      const m = { ...roles.models };
      delete m[rr.dataset.roleReset];
      roles = { ...roles, models: m };
      saveRoleSettings(storage, roles);
      rerender();
      changed();
      return;
    }
    const b = e.target.closest("[data-byok]");
    if (!b) return;
    const p = b.dataset.p;
    const br = bridge();
    switch (b.dataset.byok) {
      case "buy": {
        const url = BUY_URLS[b.dataset.buy] || BYOK_PASS_URL;
        openExternalUrl(url).catch(() => window.open(url, "_blank", "noopener"));
        showToast("The plan page opened in your browser. Use the same Google account as here.");
        break;
      }
      case "topup":
        openExternalUrl(TOPUP_URL).catch(() => window.open(TOPUP_URL, "_blank", "noopener"));
        break;
      case "pricing":
        openExternalUrl("https://belvoid.com/pricing/").catch(() => window.open("https://belvoid.com/pricing/", "_blank", "noopener"));
        break;
      case "autopay-keep":
        st.autopayConfirm = false;
        rerender();
        break;
      case "autopay-off": {
        if (!st.autopayConfirm) {
          st.autopayConfirm = true;
          rerender();
          break;
        }
        st.autopayConfirm = false;
        b.disabled = true;
        try {
          const d = await autopayCall("cancel");
          if (d.pass && st.pass) st.pass = { ...st.pass, autopay: d.autopay || d.pass.autopay };
          showToast(d.message || "Auto-pay is off. Nothing more will be charged.");
        } catch (err) {
          showToast(`Auto-pay could not be turned off here (${err.message}). Try again, or turn it off at belvoid.com/pricing.`);
        }
        await refreshPass({ force: true });
        rerender();
        break;
      }
      case "refresh":
        await refreshPass({ force: true });
        rerender();
        showToast(plan() !== "none" ? `${planName()} is active.` : "No plan found yet. Payments can take a minute.");
        break;
      case "get-key":
        openExternalUrl(PROVIDERS[p].keyUrl).catch(() => window.open(PROVIDERS[p].keyUrl, "_blank", "noopener"));
        break;
      case "save": {
        const input = modal.el.querySelector(`[data-byok-key="${p}"]`);
        const key = String(input?.value || "").trim();
        if (!key || !br) return;
        b.disabled = true;
        try {
          keys[p] = await br.save(p, key);
          if (input) input.value = "";
          if (prefs.engine === "credits" && ownAi()) setEngine(p);
          rerender();
          setMsg(p, "Saved in Windows Credential Manager. Press Test to check it.", "ok");
        } catch (err) {
          setMsg(p, String(err?.message || err), "err");
        } finally {
          b.disabled = false;
          if (input) input.value = "";
        }
        break;
      }
      case "connect": {
        if (!br) return;
        const limit = Number(modal.el.querySelector("[data-byok-limit]")?.value) || 5;
        const exp = modal.el.querySelector("[data-byok-exp]")?.value || "90-days";
        b.disabled = true;
        modal.el.querySelector('[data-byok="cancel-connect"]')?.removeAttribute("hidden");
        setMsg("openrouter", "Your browser opened openrouter.ai. Sign in and press Authorize, then come back here.", "");
        try {
          keys.openrouter = await br.connectOpenRouter(limit, exp);
          if (prefs.engine === "credits" && ownAi()) setEngine("openrouter");
          rerender();
          setMsg("openrouter", `Connected with a $${limit} limit. You can change or revoke it any time at openrouter.ai/settings/keys.`, "ok");
        } catch (err) {
          setMsg("openrouter", String(err?.message || err), "err");
          b.disabled = false;
        }
        break;
      }
      case "cancel-connect":
        br?.cancelConnect?.();
        break;
      case "clear":
        if (!br) return;
        keys[p] = await br.clear(p);
        if (prefs.engine === p) setEngine("credits");
        rerender();
        setMsg(p, p === "openrouter" ? "Disconnected here. To cancel the key itself, delete it at openrouter.ai/settings/keys." : "Removed from this PC.", "ok");
        break;
      case "test": {
        if (!br) return;
        setMsg(p, "Checking…");
        try {
          const r = await br.listModels(p);
          if (r.status >= 200 && r.status < 300) {
            let extra = "";
            try {
              const j = JSON.parse(r.body);
              if (p === "openrouter" && j?.data) {
                const lim = j.data.limit;
                extra = lim != null ? ` Limit $${lim}, used $${Number(j.data.usage || 0).toFixed(2)}.` : ` Used $${Number(j.data.usage || 0).toFixed(2)}, no limit set.`;
              } else {
                const n = (j.data || j.models || []).length;
                if (n) extra = ` ${n} models available.`;
              }
            } catch {
              // fine
            }
            setMsg(p, `Works.${extra} No tokens were used for this check.`, "ok");
          } else if (r.status === 401 || r.status === 403) setMsg(p, `${PROVIDERS[p].label} refused this key. Remove it and add a new one.`, "err");
          else setMsg(p, `${PROVIDERS[p].label} answered ${r.status}. Try again in a minute.`, "err");
        } catch (err) {
          setMsg(p, String(err?.message || err), "err");
        }
        break;
      }
      case "reset-spend":
        spend.reset();
        rerender();
        break;
      default:
        break;
    }
    changed();
  }

  function onChange(e) {
    const t = e.target;
    if (t.name === "bvByokEngine") {
      setEngine(t.value);
      rerender();
    } else if (t.dataset.roleModel) {
      const id = t.dataset.roleModel;
      const role = roleFor(id);
      const m = { ...roles.models };
      if (t.value === role.levels[roles.level]) delete m[id];
      else m[id] = t.value;
      roles = { ...roles, models: m };
      saveRoleSettings(storage, roles);
      rerender();
    } else if (t.dataset.byokModel) {
      const p = t.dataset.byokModel;
      if (t.value === "__custom") {
        prefs = { ...prefs, models: { ...prefs.models, [p]: chosenModel(prefs, p, st.brain) } };
        savePrefs(storage, prefs);
        rerender();
        modal.el.querySelector(`[data-byok-custom="${p}"]`)?.focus();
        return;
      }
      prefs = { ...prefs, models: { ...prefs.models, [p]: t.value } };
      savePrefs(storage, prefs);
    } else if (t.dataset.byokCustom) {
      const p = t.dataset.byokCustom;
      const v = String(t.value || "").trim().toLowerCase();
      if (/^[a-z0-9._/-]{3,80}$/.test(v)) {
        prefs = { ...prefs, models: { ...prefs.models, [p]: v } };
        savePrefs(storage, prefs);
        setMsg(p, "Model saved.", "ok");
      } else setMsg(p, "Use the model id from the provider's site, like gemini-3.8-flash.", "err");
    } else if ("byokMonth" in t.dataset || "byokRun" in t.dataset) {
      const m = Number(modal.el.querySelector("[data-byok-month]")?.value);
      const r = Number(modal.el.querySelector("[data-byok-run]")?.value);
      prefs = { ...prefs, monthlyLimitInr: Number.isFinite(m) && m >= 0 ? m : prefs.monthlyLimitInr, runLimitInr: Number.isFinite(r) && r >= 1 ? r : prefs.runLimitInr };
      savePrefs(storage, prefs);
    }
    changed();
  }

  async function open() {
    modal = openModal({
      title: "AI & costs",
      subtitle: "Real provider prices, zero markup. Pick a plan, a quality level and where AI runs.",
      className: "bv-byok-modal",
      bodyHtml: bodyHtml(),
      wide: true,
      actions: [{ label: "Done", kind: "primary" }],
      onClose: () => {
        modal = null;
      }
    });
    try {
      storage?.setItem?.(INTRO_KEY, "1");
    } catch {
      // ignore
    }
    modal.el.addEventListener("click", onClick);
    modal.el.addEventListener("change", onChange);
    modal.el.addEventListener("keydown", (e) => e.stopPropagation(), true);
    await Promise.all([refreshKeys(), refreshPass()]);
    rerender();
  }

  registry.register({ id: "ai.ownAi", title: "AI & costs: plans, models, your own AI…", group: "AI", run: open, keywords: "byok api key claude gemini openrouter own account connect pass pricing cost price plan unlock level saver balanced best role model balance" });
  registry.register({ id: "ai.costs", title: "AI & costs", group: "AI", run: open, keywords: "cost price spend usage tokens rupees dollars" });

  /** Once per PC: a short note on how AI is priced now. Robots skip it unless forced. */
  function maybeIntro() {
    try {
      if (storage?.getItem?.(INTRO_KEY) === "1") return;
      if (typeof navigator !== "undefined" && navigator.webdriver && !window.__BELVOID_PRICING_INTRO_FORCE__) return;
      storage?.setItem?.(INTRO_KEY, "1");
    } catch {
      return;
    }
    if (typeof document === "undefined" || document.querySelector(".bv-modal-backdrop")) return;
    const ex = levelCost({ level: "balanced" });
    openModal({
      title: "AI prices are open now",
      subtitle: "You see the real Claude, Gemini and Sarvam price of every AI action",
      className: "bv-pricing-intro",
      bodyHtml: `<ul class="bv-intro-list">
        <li><b>Editing stays free.</b> Your welcome credits keep working for AI.</li>
        <li><b>Belvoid AI at cost, ${formatPlanPrice("ai_3m_150", displayCurrency())} for 3 months</b> (or ${formatPlanPrice("ai_autopay_129", displayCurrency())} every 3 months on 1-year auto-pay). AI runs on our keys and you pay exactly what Claude, Gemini or Sarvam charge, with zero markup, from an AI balance you top up. A typical video costs about ${formatInr(ex.inr)}.</li>
        <li><b>Your own AI, ${formatPlanPrice("own_ai_3m_200", displayCurrency())} for 3 months</b> (or ${formatPlanPrice("own_ai_autopay_150", displayCurrency())} on auto-pay). Everything above, plus connect your own OpenRouter, Claude or Gemini account and pay them directly.</li>
        <li><b>Lifetime, ${formatPlanPrice("lifetime_1500", displayCurrency())} once.</b> Both, for life. One-time 3-month plans never renew by themselves; auto-pay is optional and you can turn it off here anytime.</li>
        <li>Each action shows an estimate before it runs and the real cost after. Full refund within 7 days.</li>
      </ul>`,
      actions: [{ label: "Later" }, { label: "See plans & prices", kind: "primary", onClick: () => setTimeout(open, 0) }]
    });
  }

  // Warm up quietly so panels know what to offer.
  setTimeout(() => {
    refreshKeys();
    refreshPass().then(() => {
      if (["none", "free"].includes(plan())) setTimeout(maybeIntro, 4000);
    }, () => {});
  }, 1500);

  const api = {
    open,
    refreshPass,
    refreshKeys,
    transportFor,
    estimateText,
    engineLabel,
    setEngine,
    aiSettings,
    recordServerCost,
    onChange: (fn) => (listeners.add(fn), () => listeners.delete(fn)),
    get prefs() {
      return prefs;
    },
    get roles() {
      return roles;
    },
    get keys() {
      return keys;
    },
    get pass() {
      return st.pass;
    },
    get plan() {
      return plan();
    },
    get aiBalanceInr() {
      return st.aiBalanceInr;
    },
    spend
  };
  host.byok = api;
  host.ownAi = { route, priceLabel, gate, estimateFor, open, get atCost() {
    return atCost();
  } };
  if (typeof window !== "undefined") {
    window.__belvoidByok = api;
    window.__belvoidOwnAi = host.ownAi;
  }
  return api;
}
