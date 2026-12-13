/**
 * Belvoid Studio — Copilot panel (`desktop/copilot-panel.js`)
 *
 * "Type what you want": the user asks in plain words (or taps a recipe chip), sees the credit
 * estimate before anything is spent, watches live steps while the server's agent loop looks at the
 * project through read-only tools that run here in the app, then gets a numbered plan.
 *  - Preview swaps a copy of the edit in: removed parts show as red stripes (Before view), new
 *    items get a gold outline (After view). Nothing is saved or exported while previewing.
 *  - Apply is ONE commit to the edit store, so one Ctrl+Z undoes everything Copilot did.
 *  - Export is never automatic: it is a separate button after Apply.
 *
 * Server contract: POST {AI_API_BASE}/ai-assist {task:"copilot", action:"estimate"|"start"|"continue"}.
 * "Your own AI" (byok-panel.js / byok-core.js) runs the same contract on this PC with the user's
 * OpenRouter, Claude or Gemini account: pick it in the "thinks with" menu; 0 credits are spent.
 * Edits go through the shared Belvoid Edit Ops v1 (`edit-ops.js`): validate, preview on a copy,
 * then `store.applyEditPlan` (one Undo). Recipe chips come from `belvoid-recipes.js` when loaded.
 */

import { cloneEdlForHistory } from "./edl-store.js";
import { materializeVariant } from "./edit-ops.js";
import { applyTemplateToDraft } from "./template-studio.js";
import { AI_API_BASE } from "./firebase-wallet.js";
import { isTauriRuntime, pickExportOutputPath, revealInExplorer } from "./tauri-bridge.js";
import { STICKERS } from "./effects-browser.js";
import {
  COPILOT_MODES,
  RECIPES,
  REMOVAL_GUARD,
  guessMode,
  transcriptMinutesNeeded,
  estimateCredits,
  runLookTool,
  normalizePlan,
  checkPlan as checkPlanCore
} from "./copilot-core.js";

const FIRST_FREE_KEY = "belvoid_copilot_first_plan_used";
const MAX_LOOPS = 14;

const PANEL_CSS = `
.bv-cp{position:fixed;top:44px;right:0;bottom:40px;width:min(420px,94vw);z-index:860;display:flex;flex-direction:column;background:#0f131d;border-left:1px solid var(--border-strong,#2f3b55);box-shadow:-18px 0 40px rgba(0,0,0,.45);transform:translateX(105%);transition:transform .18s ease-out;color:#dbe4f3;font-size:12.5px}
.bv-cp.open{transform:none}
body.bv-has-banner .bv-cp{top:74px}
body.bv-cp-open #studioToast{right:436px}
.bv-cp-head{display:flex;align-items:center;gap:8px;padding:12px 14px 10px;border-bottom:1px solid var(--border,#212a3d)}
.bv-cp-title{font-weight:700;font-size:14px;display:flex;align-items:center;gap:6px}
.bv-cp-spark{color:#f5c451}
.bv-cp-bal{margin-left:auto;font-size:11px;color:#8d9ab3}
.bv-cp-body{flex:1;overflow:auto;padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-height:0}
.bv-cp-muted{color:#8d9ab3}
.bv-cp-small{font-size:11px;line-height:1.45}
.bv-cp-chips{display:flex;flex-wrap:wrap;gap:6px}
.bv-cp-chip{display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:6px 10px;border-radius:999px;border:1px solid #3a3320;background:rgba(245,196,81,.08);color:#f3e3b5;cursor:pointer;font:inherit;font-size:12px;line-height:1.15}
.bv-cp-chip small{font-size:10px;color:#b8a77a}
.bv-cp-chip:hover{border-color:#f5c451;background:rgba(245,196,81,.16)}
.bv-cp-chip:disabled{opacity:.5;cursor:default}
.bv-cp-ask{display:flex;flex-direction:column;gap:6px;background:#141a27;border:1px solid var(--border,#212a3d);border-radius:10px;padding:10px}
.bv-cp-ask textarea{width:100%;min-height:64px;max-height:180px;resize:vertical;background:#0b0f18;color:#e7eefb;border:1px solid #2a3449;border-radius:8px;padding:8px;font:inherit;font-size:13px;box-sizing:border-box}
.bv-cp-ask textarea:focus{outline:none;border-color:#38d6c4}
.bv-cp-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.bv-cp-row select{max-width:150px}
.bv-cp-send{margin-left:auto}
.bv-cp-est{font-size:11px;color:#c9b98a}
.bv-cp-card{background:#141a27;border:1px solid var(--border,#212a3d);border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px}
.bv-cp-card h4{margin:0;font-size:13.5px}
.bv-cp-card p{margin:0;line-height:1.5}
.bv-cp-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.bv-cp-progress li{display:flex;gap:8px;align-items:center;color:#aab6cc}
.bv-cp-progress li.done{color:#7fd8c9}
.bv-cp-progress li.now{color:#fff}
.bv-cp-dot{width:8px;height:8px;border-radius:50%;background:#2f3b55;flex:none}
.bv-cp-progress li.done .bv-cp-dot{background:#38d6c4}
.bv-cp-progress li.now .bv-cp-dot{background:#f5c451;animation:bvCpPulse 1s infinite}
@keyframes bvCpPulse{50%{opacity:.35}}
.bv-cp-plan li{display:grid;grid-template-columns:20px 18px 1fr;gap:6px;align-items:start;padding:6px;border-radius:8px;background:#10151f}
.bv-cp-plan li.off{opacity:.5}
.bv-cp-plan li.bad{outline:1px solid rgba(255,90,90,.5)}
.bv-cp-num{font-weight:700;color:#f5c451;text-align:right}
.bv-cp-why{display:block;font-size:11px;color:#8d9ab3;margin-top:2px}
.bv-cp-err{display:block;font-size:11px;color:#ff8a8a;margin-top:2px}
.bv-cp-warn{padding:8px;border-radius:8px;background:rgba(255,170,60,.1);border:1px solid rgba(255,170,60,.35);color:#ffd59a;font-size:11.5px;line-height:1.45}
.bv-cp-btns{display:flex;gap:6px;flex-wrap:wrap}
.bv-cp-btns .btn{flex:1;justify-content:center}
.bv-cp-gold{background:linear-gradient(180deg,#f5c451,#d9a43a)!important;color:#1a1405!important;border-color:#d9a43a!important;font-weight:700}
.bv-cp-msg{white-space:pre-wrap;line-height:1.5}
.bv-cp-you{align-self:flex-end;max-width:90%;background:#1b2436;border-radius:10px 10px 2px 10px;padding:6px 9px;white-space:pre-wrap}
.bv-cp-diff{display:flex;flex-wrap:wrap;gap:4px}
.bv-cp-tag{font-size:10.5px;padding:2px 7px;border-radius:999px;background:#1d2536;color:#c8d3e6}
.bv-cp-tag.red{background:rgba(255,80,80,.16);color:#ff9b9b}
.bv-cp-tag.gold{background:rgba(245,196,81,.16);color:#f5d57f}
.bv-cp-toggle{display:inline-flex;border:1px solid #2f3b55;border-radius:8px;overflow:hidden}
.bv-cp-toggle button{background:none;border:0;color:#aab6cc;padding:4px 10px;cursor:pointer;font:inherit;font-size:11.5px}
.bv-cp-toggle button.on{background:#2a3449;color:#fff}
.bv-cp-results{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.bv-cp-result{background:#10151f;border:1px solid #3a3320;border-radius:8px;padding:8px;display:flex;flex-direction:column;gap:4px}
.bv-cp-bar{position:fixed;bottom:64px;left:50%;transform:translateX(-50%);z-index:870;display:none;align-items:center;gap:8px;padding:6px 8px 6px 12px;border-radius:999px;background:#151b28;border:1px solid #f5c451;box-shadow:0 10px 30px rgba(0,0,0,.5);color:#f3e3b5;font-size:12px}
body.bv-cp-previewing .bv-cp-bar{display:flex}
body.bv-cp-open .bv-cp-bar{left:calc((100% - 420px) / 2)}
.track-lane .bv-cp-removed{position:absolute;top:2px;bottom:2px;z-index:6;pointer-events:none;border:1px solid rgba(255,70,70,.9);border-radius:4px;background:repeating-linear-gradient(135deg,rgba(255,60,60,.55) 0 6px,rgba(255,60,60,.2) 6px 12px)}
.bv-cp-removed-item{outline:2px solid rgba(255,70,70,.95)!important;outline-offset:-2px;opacity:.7}
.bv-cp-added{outline:2px solid #f5c451!important;outline-offset:-2px;box-shadow:0 0 0 3px rgba(245,196,81,.25),0 0 14px rgba(245,196,81,.45)!important}
.bv-cp-topbtn{border-color:#5a4a1f!important;color:#f5d57f!important}
`;

function injectCss() {
  if (document.getElementById("bv-copilot-css")) return;
  const st = document.createElement("style");
  st.id = "bv-copilot-css";
  st.textContent = PANEL_CSS;
  document.head.appendChild(st);
}

const newRunId = () => `cp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

export function installCopilotPanel(host, registry, { ai = null } = {}) {
  injectCss();
  const { store, state, showToast, escapeHtml: esc, walletClient } = host;

  const transcripts = () => ({ ...(store.edl.transcripts || {}) });

  // ------------------------------------------------------------ recipes (shared with skills / CLI)
  const CHIP_IDS = ["shorts-pack", "clean-talking-head", "hinglish-captions", "festival-offer"];
  const LOCAL_TO_SHARED = { shorts: "shorts-pack", clean: "clean-talking-head", hinglish: "hinglish-captions", festival: "festival-offer" };
  const shared = () => globalThis.BelvoidRecipes || null;
  /** Chips: the shared recipe file when loaded, else the built-in four. */
  function chipList() {
    const R = shared();
    if (R?.listRecipes) {
      try {
        const all = R.listRecipes();
        const chips = CHIP_IDS.map((id) => all.find((r) => r.id === id)).filter(Boolean);
        if (chips.length) {
          return chips.map((r) => {
            const local = RECIPES.find((x) => LOCAL_TO_SHARED[x.id] === r.id);
            return { id: r.id, label: r.chip || r.name, hint: r.chipHi || "", mode: r.mode || local?.mode || "plan", needsTranscript: (r.needs || []).includes("transcript") || Boolean(local?.needsTranscript), prompt: (r.says && r.says[0]) || local?.prompt || r.summary, summary: r.summary };
          });
        }
      } catch {
        // fall back to the built-in chips
      }
    }
    return RECIPES.map((r) => ({ ...r }));
  }
  function recipeCtx() {
    const words = ai?.timelineWords ? ai.timelineWords() : [];
    return { edl: store.edl, durationSec: store.getTotalDuration(), words, hasTranscript: words.length > 0 };
  }
  /** {recipeId, recipeBrief, mode} for a chip or a typed request that clearly matches a recipe. */
  function recipeStart(recipeId, text) {
    const R = shared();
    if (!R?.copilotStart) return null;
    try {
      const id = recipeId || R.matchRecipe?.(text);
      if (!id || !R.getRecipe?.(id)) return null;
      return R.copilotStart(id, recipeCtx(), R.paramsFromText ? R.paramsFromText(id, text) : {});
    } catch {
      return null;
    }
  }
  const templateById = (id) => (globalThis.BelvoidTemplateData?.TEMPLATES || []).find((t) => t.id === id) || null;
  /** ctx for Edit Ops: media pool, transcripts, and how to apply one of the 42 templates. */
  const opCtx = () => ({
    media: state.mediaPool,
    transcripts: transcripts(),
    applyTemplate: (draft, templateId, fields) => {
      const tpl = templateById(templateId);
      if (!tpl) throw new Error(`No template ${templateId}.`);
      return applyTemplateToDraft(draft, tpl, fields || {}, { getAspectDimensions: host.getAspectDimensions });
    }
  });

  // ------------------------------------------------------------ state
  const ui = {
    open: false,
    phase: "idle", // idle | running | message | plan | applied | error
    mode: "auto",
    request: "",
    runId: null,
    serverState: null,
    progress: [], // {label, done}
    plan: null,
    planBase: null, // { edl, revision } the plan was checked against
    check: null, // { result, diff, errors, stepErrors }
    guardOk: false,
    message: "",
    error: "",
    chat: [],
    credits: null,
    estimate: null,
    serverEstimate: {},
    abort: null
  };
  let preview = null; // { base, baseDirty, view: "after"|"before", result, diff }
  const hooks = {}; // afterApplyHtml(applied) -> extra HTML on the Done card (Autopilot quality check)
  let internal = false;

  // ------------------------------------------------------------ server
  async function bearer(force = false) {
    try {
      return await walletClient?.getBearerToken?.(force);
    } catch {
      return null;
    }
  }

  /** Belvoid credits (server) or the user's own AI (local loop), chosen when the run starts. */
  async function callCopilot(body, opts) {
    if (ui.runEngine && ui.runEngine !== "credits") {
      if (!ui.byokCall) throw Object.assign(new Error("Please ask again."), { status: 409 });
      return ui.byokCall(body);
    }
    return callServer(body, opts);
  }
  const currentEngine = () => (host.byok ? host.byok.prefs.engine : "credits");

  async function callServer(body, { timeoutMs = 120_000 } = {}) {
    const token = await bearer(false);
    if (!token) {
      const err = new Error("Sign in with Google first (top right). New accounts get 30 free credits.");
      err.status = 401;
      throw err;
    }
    const send = (tok) =>
      host.fetchWithTimeout(
        `${AI_API_BASE}/ai-assist`,
        { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${tok}` }, body: JSON.stringify({ task: "copilot", ...(atCostNow() && body.action === "start" ? { ai: host.byok.aiSettings() } : {}), ...body }) },
        timeoutMs
      );
    let res = await send(token);
    if (res.status === 401) {
      const fresh = await bearer(true);
      if (fresh) res = await send(fresh);
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) {
      const err = new Error(data.error || data.message || `Copilot answered ${res.status}.`);
      err.status = res.status;
      err.code = data.code;
      err.data = data;
      throw err;
    }
    host.byok?.recordServerCost?.("copilot", data);
    return data;
  }
  /** Plan holders run Copilot on Belvoid's keys at the real provider price (no credits). */
  const atCostNow = () => Boolean(host.ownAi?.atCost && host.byok);

  function plainError(err) {
    const s = err?.status;
    const d = err?.data || {};
    if (String(err?.code || "").startsWith("BYOK") || (ui.runEngine && ui.runEngine !== "credits" && err?.message && err?.name !== "AbortError")) return String(err.message);
    if (s === 401) return "Please sign in first (top right). New accounts get 30 free credits.";
    if (err?.code === "AI_BALANCE_LOW") return `Your AI balance is too low for this (about ${d.neededInr ? `₹${d.neededInr}` : "a few rupees"} needed). Top up in AI & costs, then try again.`;
    if (s === 402 || err?.code === "INSUFFICIENT_CREDITS") return `This needs ${d.required ?? "more"} credits and you have ${d.balance ?? 0}. Get Belvoid AI at cost (3 months or Lifetime, real provider prices) in AI & costs, then try again.`;
    if (s === 429) return `You've asked a lot in a short time. Please try again in ${Math.ceil((d.retryAfterSec || 60) / 60)} min.`;
    if (s === 503) return "Copilot is switched off for a short while. Your other tools still work.";
    if (s === 409) return "This plan went out of date. Please ask again.";
    if (s === 410) return "Copilot needed too many steps for this. Try a shorter, more specific request. Unused credits go back automatically.";
    if (s === 502) return "The AI had a problem. Your credits went back automatically. Please try again.";
    if (err?.name === "AbortError") return "Copilot took too long. Please check your internet and try again. Unused credits go back automatically.";
    return String(err?.message || err || "Something went wrong.");
  }

  // ------------------------------------------------------------ estimate
  const firstPlanUsed = () => {
    try {
      return localStorage.getItem(FIRST_FREE_KEY) === "1";
    } catch {
      return false;
    }
  };
  const effectiveMode = () => (ui.mode === "auto" ? guessMode(ui.request) : ui.mode);
  function needsTranscriptFor(text) {
    return /caption|subtit|filler|pause|silence|um\b|uh\b|short|clip|best|podcast|hinglish|chapter|transcript|clean|said|says|talk/i.test(text);
  }
  function computeEstimate() {
    const mode = effectiveMode();
    const minutes = needsTranscriptFor(ui.request) ? transcriptMinutesNeeded(store.edl, state.mediaPool, transcripts()) : 0;
    const server = ui.serverEstimate[mode]?.data || null;
    ui.estimate = estimateCredits({ mode, transcriptMinutes: minutes, server, firstPlanFree: !firstPlanUsed() });
    const engine = currentEngine();
    if (engine !== "credits" && host.byok) {
      const own = host.byok.estimateText({ engine, mode, transcriptMinutes: minutes });
      const transcribe = minutes > 0 ? (atCostNow() ? " (+ transcript at cost if not done yet)" : ` (+ transcript ${minutes} credit${minutes === 1 ? "" : "s"} if not done yet)`) : "";
      ui.estimate = { ...ui.estimate, mode, credits: 0, byok: true, text: `${own}${transcribe}` };
    } else if (atCostNow()) {
      const own = host.byok.estimateText({ engine: "credits", mode, transcriptMinutes: minutes });
      ui.estimate = { ...ui.estimate, mode, credits: 0, byok: true, atCost: true, text: own };
    }
    return ui.estimate;
  }
  async function refreshServerEstimate(mode) {
    const cached = ui.serverEstimate[mode];
    if (cached && Date.now() - cached.at < 60_000) return;
    if (!(await bearer(false))) return;
    ui.serverEstimate[mode] = { at: Date.now(), data: null };
    try {
      const data = await callServer({ action: "estimate", mode }, { timeoutMs: 15_000 });
      ui.serverEstimate[mode] = { at: Date.now(), data };
      if (data.enabled === false) ui.serverEstimate[mode].disabled = true;
      renderEstimate();
    } catch {
      // keep the local estimate
    }
  }

  // ------------------------------------------------------------ the loop
  async function lookCtx() {
    return {
      edl: store.edl,
      mediaPool: state.mediaPool,
      transcripts: transcripts(),
      templateData: globalThis.BelvoidTemplateData,
      stickers: STICKERS,
      searchLibrary: host.library?.copilotSearch ? (q, kind) => host.library.copilotSearch(q, kind) : null,
      edlNow: () => store.edl,
      transcriptsNow: transcripts,
      ensureTranscript: ai?.transcribeAll ? async () => Boolean(await ai.transcribeAll()) : null
    };
  }

  function pushProgress(label) {
    if (!label) return;
    for (const p of ui.progress) p.done = true;
    if (!ui.progress.some((p) => p.label === label && !p.done)) ui.progress.push({ label, done: false });
    render();
  }

  async function runTools(calls) {
    const ctx = await lookCtx();
    const results = [];
    for (const call of calls) {
      pushProgress(call.label || labelForTool(call.name));
      try {
        const output = await runLookTool(call.name, call.input || {}, ctx);
        results.push({ id: call.id, output });
      } catch (err) {
        results.push({ id: call.id, output: String(err?.message || err), isError: true });
      }
    }
    return results;
  }

  function labelForTool(name) {
    return (
      {
        get_project: "Looking at your project",
        get_media_info: "Checking the video file",
        get_transcript: "Reading what is said",
        find_silences: "Finding pauses",
        list_templates: "Picking a template",
        list_looks: "Choosing a look",
        list_stickers: "Looking at stickers",
        search_library: "Searching the Belvoid Library"
      }[name] || "Thinking"
    );
  }

  async function handleReply(data) {
    let reply = data;
    for (let loop = 0; loop < MAX_LOOPS; loop++) {
      if (ui.cancelled) return;
      if (reply.state) ui.serverState = reply.state;
      if (reply.runId) ui.runId = reply.runId;
      if (reply.credits) noteCredits(reply.credits);
      if (reply.status === "tool_calls") {
        const results = await runTools(reply.calls || []);
        if (ui.cancelled) return;
        pushProgress("Planning the edit");
        reply = await callCopilot({ action: "continue", runId: ui.runId, state: ui.serverState, results });
        continue;
      }
      if (reply.status === "plan") {
        await setPlan(normalizePlan(reply.plan));
        return;
      }
      if (reply.status === "message") {
        ui.phase = "message";
        ui.message = String(reply.message || "");
        ui.chat.push({ who: "ai", text: ui.message });
        render();
        return;
      }
      throw new Error("Copilot sent an answer this version of Studio doesn't understand. Please update Studio.");
    }
    throw Object.assign(new Error("Copilot needed too many steps."), { status: 410 });
  }

  function noteCredits(c) {
    ui.credits = c;
    if (c.byok) return;
    if (Number.isFinite(Number(c.balance)) && walletClient?.wallet) walletClient.wallet.balance = Number(c.balance);
    if (c.free || Number(c.charged) > 0) {
      try {
        localStorage.setItem(FIRST_FREE_KEY, "1");
      } catch {
        // ignore
      }
    }
  }

  async function send(text, { recipe = null } = {}) {
    const request = String(text || "").trim().slice(0, 2000);
    if (!request) {
      showToast("Type what you want Copilot to do, or tap a recipe.");
      return;
    }
    if (ui.phase === "running") return;
    if (!store.edl.videoClips.length && !(recipe && recipe.id === "festival")) {
      showToast("Add a video first (+ Import), then ask Copilot.", "error");
      return;
    }
    endPreview({ silent: true });
    ui.request = request;
    const rs = recipeStart(recipe && shared()?.getRecipe?.(recipe.id) ? recipe.id : null, request);
    const recipeMode = recipe?.mode || rs?.mode;
    const mode = recipeMode && ui.mode === "auto" ? recipeMode : effectiveMode();
    const est = estimateCredits({
      mode,
      transcriptMinutes: recipe?.needsTranscript || needsTranscriptFor(request) ? transcriptMinutesNeeded(store.edl, state.mediaPool, transcripts()) : 0,
      server: ui.serverEstimate[mode]?.data || null,
      firstPlanFree: !firstPlanUsed()
    });
    const engine = currentEngine();
    let byokCall = null;
    if (engine !== "credits" && host.byok) {
      try {
        byokCall = await host.byok.transportFor(engine);
      } catch (err) {
        ui.phase = "error";
        ui.error = String(err?.message || err);
        ui.errorCode = err?.code || "BYOK";
        render();
        return;
      }
    }
    const bal = Number(walletClient?.wallet?.balance);
    if (!byokCall && !atCostNow() && Number.isFinite(bal) && est.credits > bal) {
      ui.phase = "error";
      ui.error = `This needs about ${est.credits} credits and you have ${bal}. Get Belvoid AI at cost (3 months or Lifetime, real provider prices) in AI & costs, then try again.`;
      render();
      return;
    }
    ui.phase = "running";
    ui.cancelled = false;
    ui.plan = null;
    ui.check = null;
    ui.error = "";
    ui.progress = [];
    ui.chat = [{ who: "you", text: request }];
    ui.runId = newRunId();
    ui.serverState = null;
    ui.mode_used = mode;
    ui.runEngine = byokCall ? engine : "credits";
    ui.byokCall = byokCall;
    ui.errorCode = "";
    pushProgress(byokCall ? `Asking your ${host.byok.engineLabel(engine).replace(/^My /, "")}` : atCostNow() ? "Sending your request (Belvoid AI at cost)" : "Sending your request");
    try {
      const project = (await runLookTool("get_project", {}, await lookCtx())) || null;
      const body = { action: "start", mode, runId: ui.runId, request, project };
      if (rs?.recipeId) {
        body.recipeId = rs.recipeId;
        body.recipeBrief = rs.recipeBrief;
      }
      const data = await callCopilot(body);
      await handleReply(data);
    } catch (err) {
      if (ui.cancelled) return;
      ui.phase = "error";
      ui.errorCode = err?.code || "";
      ui.error = plainError(err);
      if (err?.status === 402 && ui.runEngine === "credits") document.querySelector("[data-buy-credits]")?.click?.();
      render();
    }
  }

  /** "Change the plan" / answer a question: continue the same run, no extra charge. */
  async function revise(text) {
    const reply = String(text || "").trim().slice(0, 2000);
    if (reply && !ui.runId && ui.source === "autopilot") {
      // An Autopilot plan was made in the app: hand the change to Copilot as a new request.
      send(`${ui.plan?.title || "Autopilot plan"}, but: ${reply}`);
      return;
    }
    if (!reply || !ui.runId || !ui.serverState) return;
    endPreview({ silent: true });
    ui.chat.push({ who: "you", text: reply });
    ui.phase = "running";
    ui.progress = [];
    pushProgress("Changing the plan");
    try {
      const data = await callCopilot({ action: "continue", runId: ui.runId, state: ui.serverState, results: [], reply });
      await handleReply(data);
    } catch (err) {
      ui.phase = "error";
      ui.error = plainError(err);
      render();
    }
  }

  function cancel() {
    ui.cancelled = true;
    ui.phase = ui.plan ? "plan" : "idle";
    render();
  }

  // ------------------------------------------------------------ plan check / preview / apply
  const enabledOps = () => (ui.plan?.steps || []).filter((s) => s.enabled && s.op).map((s) => s.op);

  function checkPlan() {
    const c = checkPlanCore(store.edl, ui.plan, opCtx(), { allowLargeRemoval: ui.guardOk });
    ui.check = { ...c, revision: store.revision, errors: [...c.planErrors, ...c.warnings] };
    return ui.check;
  }

  const MEDIA_OPS = new Set(["add_broll", "add_music", "add_sticker"]);
  const needsWebMedia = (plan) => (plan?.steps || []).some((s) => s.enabled && s.op && MEDIA_OPS.has(s.op.op) && !s.op.mediaId);

  /** Fill B-roll / music / sticker steps with real media (free stock from the web) before preview. */
  async function resolveMedia(plan) {
    if (!host.webMedia || !needsWebMedia(plan)) return { failed: [] };
    ui.phase = "running";
    pushProgress("Finding free B-roll and music online");
    const out = await host.webMedia.resolvePlanSteps(plan.steps, (label) => {
      if (!ui.cancelled) pushProgress(label);
    });
    ui.mediaFailed = out.failed || [];
    return out;
  }

  async function setPlan(plan, { source = "copilot" } = {}) {
    ui.plan = plan;
    ui.source = source;
    ui.mediaFailed = [];
    try {
      await resolveMedia(plan);
    } catch (err) {
      console.warn("[copilot] media resolve failed", err);
    }
    if (ui.cancelled) return;
    for (const p of ui.progress) p.done = true;
    ui.phase = "plan";
    ui.guardOk = plan.allowLargeRemoval; // the user asked for a big cut in words; the box still shows
    ui.chat.push({ who: "ai", text: plan.summary || plan.title });
    if (ui.mediaFailed.length) plan.warnings = [...(plan.warnings || []), `${ui.mediaFailed.length} B-roll or music step${ui.mediaFailed.length === 1 ? "" : "s"} found nothing online and will be skipped. Check your internet, or add them by hand from the Web tab.`];
    checkPlan();
    render();
  }

  /**
   * Show a plan made in the app (Autopilot) with the same preview / Apply / one-Undo flow.
   * `request` is what the chat shows as the user's ask.
   */
  async function showPlan(rawPlan, { request = "", source = "autopilot" } = {}) {
    open({ focus: false });
    endPreview({ silent: true });
    ui.cancelled = false;
    ui.runId = null;
    ui.serverState = null;
    ui.credits = null;
    ui.error = "";
    ui.check = null;
    ui.progress = [];
    ui.chat = request ? [{ who: "you", text: request }] : [];
    ui.phase = "running";
    render();
    await setPlan(normalizePlan(rawPlan), { source });
    return ui.check;
  }

  function guardBlocks() {
    return Boolean(ui.check?.needsConfirm && !ui.guardOk);
  }

  function swapIn(edl, reason) {
    internal = true;
    try {
      const dirty = store.dirty;
      store.edl = edl;
      store.revision += 1;
      store.dirty = dirty;
      store.emit(reason);
    } finally {
      internal = false;
    }
  }

  function startPreview() {
    if (!ui.plan) return;
    if (!enabledOps().length) {
      showToast("Tick at least one step to preview.");
      return;
    }
    if (preview) endPreview({ silent: true });
    const check = checkPlan();
    if (!check.ok) {
      render();
      showToast("Copilot's plan can't be done as it is. Untick the red steps or change the plan.", "error");
      return;
    }
    preview = { base: store.edl, baseDirty: store.dirty, view: "after", result: cloneEdlForHistory(check.result), diff: check.diff };
    document.body.classList.add("bv-cp-previewing");
    swapIn(preview.result, "copilot-preview");
    const first = Math.min(...check.diff.removed.map((r) => r.tlStart), ...(preview.result.captions || []).filter((c) => check.diff.addedIds.includes(c.id)).map((c) => c.startSec), Infinity);
    state.playheadSec = Number.isFinite(first) ? Math.max(0, first - 1) : 0;
    host.updatePlayheadUi();
    host.renderPreviewNow();
    render();
  }

  function setView(view) {
    if (!preview || preview.view === view) return;
    preview.view = view;
    swapIn(view === "before" ? preview.base : preview.result, "copilot-preview");
    render();
  }

  function endPreview({ silent = false } = {}) {
    if (!preview) return false;
    const p = preview;
    preview = null;
    document.body.classList.remove("bv-cp-previewing");
    swapIn(p.base, "copilot-preview-end");
    store.dirty = p.baseDirty;
    if (!silent) render();
    return true;
  }

  function apply() {
    if (!ui.plan) return;
    if (guardBlocks()) {
      showToast(`This removes more than ${Math.round(REMOVAL_GUARD * 100)}% of your video. Tick "Yes, remove it" first.`, "error");
      render();
      return;
    }
    endPreview({ silent: true });
    // The project may have changed since the plan was checked: re-run the ops on what is there now.
    const check = ui.check?.revision === store.revision ? ui.check : checkPlan();
    if (!enabledOps().length) {
      showToast("Tick at least one step to apply.");
      return;
    }
    if (!check.ok) {
      showToast("Copilot's plan can't be done as it is. Untick the red steps or change the plan.", "error");
      render();
      return;
    }
    let out;
    internal = true;
    try {
      out = store.applyEditPlan({ ...check.editPlan, allowLargeRemoval: ui.guardOk }, { ...opCtx(), allowUnresolved: true });
    } catch (err) {
      out = { ok: false, validation: { errors: [{ message: String(err?.message || err) }] } };
    } finally {
      internal = false;
    }
    if (!out.ok) {
      ui.check.errors = (out.validation?.errors || []).map((e) => e.message || String(e));
      showToast("Copilot's plan couldn't be applied. Nothing was changed.", "error");
      render();
      return;
    }
    ui.phase = "applied";
    ui.applied = { diff: check.diff, steps: check.editPlan.steps.length, skipped: check.unresolved, variants: check.variants, source: ui.source || "copilot", baseEdl: check.variants.length ? cloneEdlForHistory(store.edl) : null };
    host.renderPreviewNow();
    document.dispatchEvent(new CustomEvent("belvoid:copilot-applied", { detail: { source: ui.applied.source, steps: ui.applied.steps } }));
    showToast("Copilot's edit is in. Press Ctrl+Z to undo everything it did.");
    render();
  }

  function discard() {
    endPreview({ silent: true });
    ui.plan = null;
    ui.check = null;
    ui.phase = "idle";
    ui.chat = [];
    render();
  }

  // ------------------------------------------------------------ keep preview honest
  // Any real edit, undo or file change while previewing first puts the real project back.
  for (const name of ["commit", "beginGesture", "undo", "redo", "replaceEdl"]) {
    const orig = store[name].bind(store);
    store[name] = (...args) => {
      if (preview && !internal) {
        endPreview();
        showToast("Copilot preview closed. Nothing was applied.");
      }
      return orig(...args);
    };
  }
  // Saving or exporting the preview would hand out an edit the user never accepted.
  for (const id of ["project.save", "project.saveAs", "export.video", "export.frame"]) {
    const cmd = registry.get(id);
    if (!cmd) continue;
    const run = cmd.run;
    cmd.run = (...args) => {
      if (preview) {
        showToast("You're previewing Copilot's plan. Press Apply to keep it, or Stop preview first.", "error");
        return undefined;
      }
      return run(...args);
    };
  }

  // ------------------------------------------------------------ timeline marks (red / gold)
  function decorateTimeline() {
    if (!preview) return;
    const pps = Number(state.pxPerSec) || 65;
    if (preview.view === "before") {
      for (const r of preview.diff.removed) {
        const lane = document.querySelector(`.track-lane[data-track="${r.track}"]`);
        if (!lane) continue;
        const mark = document.createElement("div");
        mark.className = "bv-cp-removed";
        mark.style.left = `${r.tlStart * pps}px`;
        mark.style.width = `${Math.max(2, (r.tlEnd - r.tlStart) * pps)}px`;
        mark.title = `Copilot removes ${(r.tlEnd - r.tlStart).toFixed(1)} s here`;
        lane.appendChild(mark);
      }
      for (const id of preview.diff.removedItemIds) document.querySelector(`.track-lane [data-item-id="${CSS.escape(id)}"]`)?.classList.add("bv-cp-removed-item");
    } else {
      for (const id of preview.diff.addedIds) document.querySelector(`.track-lane [data-item-id="${CSS.escape(id)}"]`)?.classList.add("bv-cp-added");
    }
  }
  document.addEventListener("belvoid:timeline-rendered", decorateTimeline);

  // ------------------------------------------------------------ DOM
  let panel = null;
  let bar = null;

  function ensurePanel() {
    if (panel) return panel;
    panel = document.createElement("aside");
    panel.className = "bv-cp";
    panel.id = "bvCopilot";
    panel.setAttribute("aria-label", "Copilot");
    panel.innerHTML = `
      <div class="bv-cp-head">
        <div><div class="bv-cp-title"><span class="bv-cp-spark">✦</span> Copilot</div><div class="bv-cp-muted bv-cp-small">Tell me what you want. I'll plan it, you check it.</div></div>
        <span class="bv-cp-bal" data-cp="bal"></span>
        <button type="button" class="bv-icon-btn" data-cp="close" aria-label="Close Copilot">✕</button>
      </div>
      <div class="bv-cp-body">
        <div class="bv-cp-chips" data-cp="chips"></div>
        <div class="bv-cp-ask">
          <textarea data-cp="input" maxlength="2000" placeholder="e.g. Make 3 Shorts with Hinglish captions · पॉज़ हटा दो · cut the last 5 seconds"></textarea>
          <div class="bv-cp-row">
            <select data-cp="mode" aria-label="How much thinking">
              <option value="auto">Auto</option>
              <option value="quick">Quick (free)</option>
              <option value="plan">Plan (20)</option>
              <option value="pro">Pro plan (60)</option>
            </select>
            <select data-cp="engine" aria-label="Copilot thinks with" title="Belvoid credits, or your own OpenRouter / Claude / Gemini account"></select>
            <button type="button" class="btn btn-xs btn-primary bv-cp-send" data-cp="send">Send</button>
          </div>
          <div class="bv-cp-est" data-cp="est"></div>
        </div>
        <div data-cp="stage" style="display:flex;flex-direction:column;gap:10px"></div>
      </div>`;
    document.body.appendChild(panel);
    renderChips();

    bar = document.createElement("div");
    bar.className = "bv-cp-bar";
    bar.setAttribute("role", "status");
    document.body.appendChild(bar);

    panel.addEventListener("click", onClick);
    bar.addEventListener("click", onClick);
    panel.addEventListener("change", onChange);
    panel.addEventListener("input", (e) => {
      if (e.target.dataset.cp === "input") {
        ui.request = e.target.value;
        renderEstimate();
      }
    });
    panel.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.ctrlKey || !e.shiftKey) && e.target.dataset.cp === "input") {
        e.preventDefault();
        send(e.target.value);
      } else if (e.key === "Enter" && e.target.dataset.cp === "revise") {
        e.preventDefault();
        revise(e.target.value);
      }
      e.stopPropagation(); // typing here must not trigger editor shortcuts (S, Space, Delete…)
    });
    return panel;
  }

  function onChange(e) {
    const t = e.target;
    if (t.dataset.cp === "mode") {
      ui.mode = t.value;
      renderEstimate();
    } else if (t.dataset.cp === "engine") {
      if (t.value === "__setup") {
        t.value = currentEngine();
        host.byok?.open();
        return;
      }
      host.byok?.setEngine(t.value);
      if (t.value !== "credits") host.byok?.refreshPass();
      renderEstimate();
    } else if (t.dataset.step) {
      const s = ui.plan?.steps.find((x) => x.id === t.dataset.step);
      if (s) s.enabled = t.checked;
      checkPlan();
      if (preview) {
        endPreview({ silent: true });
        startPreview();
      } else render();
    } else if (t.dataset.cp === "guard") {
      ui.guardOk = t.checked;
      checkPlan();
      render();
    }
  }

  function onClick(e) {
    const b = e.target.closest("[data-cp],[data-recipe],[data-cp-seek],[data-cp-variant]");
    if (!b) return;
    if (b.dataset.recipe) {
      const r = chipList().find((x) => x.id === b.dataset.recipe);
      if (!r) return;
      const input = panel.querySelector('[data-cp="input"]');
      input.value = r.prompt;
      ui.request = r.prompt;
      send(r.prompt, { recipe: r });
      return;
    }
    if (b.dataset.cpVariant != null) {
      openVariant(Number(b.dataset.cpVariant));
      return;
    }
    if (b.dataset.cpSeek) {
      state.playheadSec = Math.max(0, Number(b.dataset.cpSeek) || 0);
      host.updatePlayheadUi();
      host.renderPreviewNow();
      return;
    }
    switch (b.dataset.cp) {
      case "close":
        close();
        break;
      case "send":
        send(panel.querySelector('[data-cp="input"]').value);
        break;
      case "cancel":
        cancel();
        break;
      case "preview":
        startPreview();
        break;
      case "stop-preview":
        endPreview();
        break;
      case "before":
        setView("before");
        break;
      case "after":
        setView("after");
        break;
      case "apply":
        apply();
        break;
      case "discard":
        discard();
        break;
      case "revise":
        revise(panel.querySelector('input[data-cp="revise"]')?.value);
        break;
      case "undo":
        store.undo();
        ui.phase = "idle";
        ui.plan = null;
        render();
        break;
      case "export":
        registry.run("export.video");
        break;
      case "again":
        ui.phase = "idle";
        ui.plan = null;
        ui.chat = [];
        render();
        panel.querySelector('[data-cp="input"]')?.focus();
        break;
      case "buy":
        document.querySelector("[data-buy-credits]")?.click?.();
        break;
      case "credits":
        host.webMedia?.copyCredits();
        break;
      case "export-all":
        exportAll();
        break;
      case "signin":
        document.getElementById("authActionBtn")?.click();
        break;
      case "own-ai":
        host.byok?.open();
        break;
      default:
        break;
    }
  }

  function renderChips() {
    const el = panel?.querySelector('[data-cp="chips"]');
    if (!el) return;
    const chips = chipList();
    el.innerHTML = chips
      .map((r) => `<button type="button" class="bv-cp-chip" data-recipe="${esc(r.id)}" title="${esc(r.summary || r.prompt)}">${esc(r.label)}${r.hint && r.hint !== r.label ? `<small>${esc(r.hint)}</small>` : ""}</button>`)
      .join("");
  }

  function renderEstimate() {
    if (!panel) return;
    const est = computeEstimate();
    const el = panel.querySelector('[data-cp="est"]');
    const disabled = ui.serverEstimate[est.mode]?.disabled;
    el.textContent = est.byok ? est.text : disabled ? "Copilot is switched off for a short while." : `${est.text} · ${COPILOT_MODES[est.mode].model}`;
    if (!est.byok) refreshServerEstimate(est.mode);
    renderEngineSelect();
    const bal = Number(walletClient?.wallet?.balance);
    panel.querySelector('[data-cp="bal"]').textContent = Number.isFinite(bal) ? `${bal} credits` : "";
  }

  function chatHtml() {
    return ui.chat
      .slice(-6)
      .map((m) => (m.who === "you" ? `<div class="bv-cp-you">${esc(m.text)}</div>` : ""))
      .join("");
  }

  function diffTags(diff) {
    const tags = [];
    if (diff.removedSec > 0) tags.push(`<span class="bv-cp-tag red">− ${diff.removedSec.toFixed(1)} s removed</span>`);
    const added = diff.addedIds.length;
    if (added) tags.push(`<span class="bv-cp-tag gold">+ ${added} new item${added === 1 ? "" : "s"}</span>`);
    for (const c of diff.changes.filter((c) => !/removed|caption/.test(c))) tags.push(`<span class="bv-cp-tag gold">${esc(c)}</span>`);
    if (diff.beforeSec > 0 && diff.removedSec > 0) tags.push(`<span class="bv-cp-tag">${fmt(diff.beforeSec)} → ${fmt(diff.afterSec)}</span>`);
    return tags.join("");
  }

  function fmt(sec) {
    const s = Math.max(0, Number(sec) || 0);
    return `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
  }

  /** Results shelf: one card per separate video (e.g. 3 Shorts from make_variants). */
  function shelfHtml(variants, applied) {
    if (!variants.length) return "";
    const ex = ui.exporting;
    const all = applied && variants.length > 1 && ui.applied?.baseEdl
      ? `<div class="bv-cp-btns"><button type="button" class="btn btn-xs btn-gold" data-cp="export-all" ${ex ? "disabled" : ""} title="Save every video as its own MP4 file, one after the other">${ex ? `Exporting ${Math.min(ex.done + 1, ex.total)} of ${ex.total}…` : `Export all ${variants.length}`}</button></div>`
      : "";
    return all + `<div class="bv-cp-muted bv-cp-small">${variants.length} separate video${variants.length === 1 ? "" : "s"}${applied ? ". Open one to check it and export it; Ctrl+Z comes back here." : ", kept next to your edit."}</div><div class="bv-cp-results">${variants
      .map(
        (v) => `<div class="bv-cp-result"><b>${esc(v.name || `Video ${v.index + 1}`)}</b><span class="bv-cp-muted bv-cp-small">${fmt(v.startSec)} · ${Math.round(v.durationSec)} s</span><div class="bv-cp-btns"><button type="button" class="btn btn-xs" data-cp-seek="${Number(v.startSec) || 0}">▶ Play</button>${applied ? `<button type="button" class="btn btn-xs" data-cp-variant="${v.index}" title="Turn the timeline into this video so you can check and export it. Ctrl+Z comes back.">Open</button>` : ""}</div></div>`
      )
      .join("")}</div>`;
  }

  /**
   * Export every video on the shelf in one go: pick the first file name, the rest follow
   * (name_1.mp4, name_2.mp4, ...). Each one is rendered from the edit as it was applied, then the
   * timeline is put back exactly as it was (nothing is added to Undo).
   */
  async function exportAll() {
    const variants = ui.applied?.variants || [];
    const base = ui.applied?.baseEdl;
    if (!variants.length || !base) return;
    if (!isTauriRuntime()) {
      showToast("Exporting MP4 files needs the Belvoid Studio app on your PC.", "error");
      return;
    }
    if (ui.exporting) return;
    const title = (store.edl.projectTitle || "Belvoid").replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 40) || "Belvoid";
    const first = await pickExportOutputPath(`${title}_Short_1.mp4`);
    if (!first) return;
    const stem = String(first).replace(/\.mp4$/i, "").replace(/_1$/, "");
    const original = store.edl;
    const dirty = store.dirty;
    const done = [];
    ui.exporting = { done: 0, total: variants.length, failed: 0 };
    render();
    try {
      for (let k = 0; k < variants.length; k++) {
        const v = variants[k];
        let edl;
        try {
          edl = materializeVariant(base, v.index, opCtx());
        } catch (err) {
          ui.exporting.failed += 1;
          continue;
        }
        swapIn(edl, "copilot-export-all");
        host.renderPreviewNow();
        const outputPath = `${stem}_${k + 1}.mp4`;
        try {
          const out = await host.startLocalDeliverRender({ outputPath, burnCaptions: true });
          if (out) done.push(out.outputPath || outputPath);
          else ui.exporting.failed += 1;
        } catch (err) {
          ui.exporting.failed += 1;
          console.warn("[copilot] export-all failed", err);
        }
        ui.exporting.done = k + 1;
        render();
      }
    } finally {
      swapIn(original, "copilot-export-all-end");
      store.dirty = dirty;
      const failed = ui.exporting?.failed || 0;
      ui.exporting = null;
      host.renderPreviewNow();
      render();
      if (done.length) {
        showToast(`Exported ${done.length} video${done.length === 1 ? "" : "s"}${failed ? ` (${failed} failed)` : ""}. They are next to ${done[0]}.`);
        revealInExplorer(done[0]).catch(() => {});
      } else showToast("No video was exported.", "error");
    }
  }

  function openVariant(i) {
    let next;
    try {
      next = materializeVariant(store.edl, i, opCtx());
    } catch (err) {
      showToast(`Couldn't open that video: ${err?.message || err}`, "error");
      return;
    }
    next.variants = store.edl.variants; // keep the shelf so the next one can be opened too
    internal = true;
    try {
      store.commit(
        (d) => {
          const keep = d.transcripts;
          for (const k of Object.keys(d)) delete d[k];
          Object.assign(d, next);
          if (keep && !d.transcripts) d.transcripts = keep;
        },
        { reason: "copilot-variant" }
      );
    } finally {
      internal = false;
    }
    state.playheadSec = 0;
    host.updatePlayheadUi();
    host.renderPreviewNow();
    showToast(`Opened "${next.projectTitle}". Export it, then press Ctrl+Z to come back to all videos.`);
  }

  function planHtml() {
    const p = ui.plan;
    const c = ui.check;
    const steps = p.steps
      .map((s, i) => {
        const bad = c?.stepErrors?.[s.id];
        return `<li class="${s.enabled ? "" : "off"} ${bad ? "bad" : ""}">
          <span class="bv-cp-num">${i + 1}</span>
          <input type="checkbox" data-step="${esc(s.id)}" ${s.enabled ? "checked" : ""} ${s.op ? "" : "disabled"} aria-label="Use step ${i + 1}">
          <span>${esc(s.text)}${s.reason ? `<span class="bv-cp-why">${esc(s.reason)}</span>` : ""}${bad ? `<span class="bv-cp-err">${esc(bad)}</span>` : ""}</span>
        </li>`;
      })
      .join("");
    const guard =
      c && c.needsConfirm
        ? `<label class="bv-cp-warn"><input type="checkbox" data-cp="guard" ${ui.guardOk ? "checked" : ""}> Yes, remove ${Math.round(c.diff.removedFraction * 100)}% of the video (${c.diff.removedSec.toFixed(0)} s). That's a lot, so please check the preview.</label>`
        : "";
    const warnings = [...p.warnings, ...(c?.errors || [])].map((w) => `<div class="bv-cp-warn">${esc(w)}</div>`).join("");
    const results = shelfHtml(c?.variants || [], false);
    const charged = ui.credits ? (ui.credits.free ? "This plan was free." : Number(ui.credits.charged) > 0 ? `${ui.credits.charged} credits used.` : "") : "";
    const previewing = Boolean(preview);
    return `
      <div class="bv-cp-card" data-cp-card="plan">
        <h4>${esc(p.title)}</h4>
        ${p.summary ? `<p class="bv-cp-muted">${esc(p.summary)}</p>` : ""}
        ${c ? `<div class="bv-cp-diff">${diffTags(c.diff)}</div>` : ""}
        <ol class="bv-cp-steps bv-cp-plan">${steps}</ol>
        ${results}
        ${warnings}
        ${guard}
        ${
          previewing
            ? `<div class="bv-cp-row"><span class="bv-cp-toggle"><button type="button" data-cp="before" class="${preview.view === "before" ? "on" : ""}">Before</button><button type="button" data-cp="after" class="${preview.view === "after" ? "on" : ""}">After</button></span><span class="bv-cp-muted bv-cp-small">${preview.view === "before" ? "Red = will be removed" : "Gold = added by Copilot"}</span></div>`
            : ""
        }
        <div class="bv-cp-btns">
          ${previewing ? `<button type="button" class="btn btn-xs" data-cp="stop-preview">Stop preview</button>` : `<button type="button" class="btn btn-xs" data-cp="preview">Preview</button>`}
          <button type="button" class="btn btn-xs bv-cp-gold" data-cp="apply" ${guardBlocks() ? "disabled" : ""}>Apply</button>
          <button type="button" class="btn btn-xs" data-cp="discard">Discard</button>
        </div>
        <div class="bv-cp-row"><input type="text" data-cp="revise" maxlength="2000" placeholder='Change the plan, e.g. "keep the intro"' style="flex:1;min-width:0"><button type="button" class="btn btn-xs" data-cp="revise">Change</button></div>
        <div class="bv-cp-muted bv-cp-small">${esc(charged)} Nothing changes until you press Apply. Export stays a separate click.</div>
      </div>`;
  }

  function renderEngineSelect() {
    const sel = panel?.querySelector('[data-cp="engine"]');
    if (!sel) return;
    if (!host.byok) {
      sel.hidden = true;
      return;
    }
    const cur = currentEngine();
    const opts = [["credits", "Belvoid credits"]];
    for (const p of ["openrouter", "anthropic", "gemini"]) if (host.byok.keys[p]?.saved || cur === p) opts.push([p, host.byok.engineLabel(p)]);
    opts.push(["__setup", "Your own AI…"]);
    const html = opts.map(([v, l]) => `<option value="${v}" ${v === cur ? "selected" : ""}>${esc(l)}</option>`).join("");
    if (sel.dataset.html !== html) {
      sel.innerHTML = html;
      sel.dataset.html = html;
    }
    sel.disabled = ui.phase === "running";
  }

  function stageHtml() {
    switch (ui.phase) {
      case "running":
        return `${chatHtml()}<div class="bv-cp-card"><ul class="bv-cp-steps bv-cp-progress">${ui.progress
          .map((p) => `<li class="${p.done ? "done" : "now"}"><span class="bv-cp-dot"></span>${esc(p.label)}</li>`)
          .join("")}</ul><div class="bv-cp-muted bv-cp-small">A plan takes 10 to 40 seconds. You can keep editing.</div><button type="button" class="btn btn-xs" data-cp="cancel">Stop</button></div>`;
      case "message":
        return `${chatHtml()}<div class="bv-cp-card"><div class="bv-cp-msg">${esc(ui.message)}</div><div class="bv-cp-row"><input type="text" data-cp="revise" maxlength="2000" placeholder="Your answer" style="flex:1;min-width:0"><button type="button" class="btn btn-xs btn-primary" data-cp="revise">Reply</button></div></div>`;
      case "plan":
        return `${chatHtml()}${planHtml()}`;
      case "applied": {
        const d = ui.applied?.diff;
        return `<div class="bv-cp-card" data-cp-card="applied"><h4><span class="bv-cp-spark">✦</span> Done</h4>${d ? `<div class="bv-cp-diff">${diffTags(d)}</div>` : ""}${ui.applied?.skipped?.length ? `<div class="bv-cp-warn">${ui.applied.skipped.length} step${ui.applied.skipped.length === 1 ? "" : "s"} (voiceover, or media that wasn't found online) ${ui.applied.skipped.length === 1 ? "was" : "were"} skipped. Add ${ui.applied.skipped.length === 1 ? "it" : "them"} by hand from the Web and Effects tabs.</div>` : ""}${(globalThis.BelvoidMediaFinder?.needsCredit(store.edl) || []).length ? `<div class="bv-cp-muted bv-cp-small">Some pictures or music from the web need a credit. <button type="button" class="btn btn-xs" data-cp="credits">Copy credits</button></div>` : ""}${typeof hooks.afterApplyHtml === "function" ? hooks.afterApplyHtml(ui.applied) || "" : ""}${shelfHtml(ui.applied?.variants || [], true)}<p>Tip: press <b>Ctrl+Z</b> to undo everything Copilot did, in one step.</p><div class="bv-cp-btns"><button type="button" class="btn btn-xs" data-cp="undo">Undo</button><button type="button" class="btn btn-xs btn-gold" data-cp="export">Export…</button><button type="button" class="btn btn-xs" data-cp="again">Ask again</button></div></div>`;
      }
      case "error": {
        const signin = /sign in/i.test(ui.error);
        const buy = /AI & costs|AI balance/i.test(ui.error);
        const own = String(ui.errorCode || "").startsWith("BYOK") || /your own ai|pass|Your own AI/i.test(ui.error);
        return `${chatHtml()}<div class="bv-cp-card"><div class="bv-cp-warn">${esc(ui.error)}</div><div class="bv-cp-btns">${signin ? `<button type="button" class="btn btn-xs btn-primary" data-cp="signin">Sign in</button>` : ""}${buy ? `<button type="button" class="btn btn-xs btn-gold" data-cp="buy">Get AI</button>` : ""}${own ? `<button type="button" class="btn btn-xs btn-gold" data-cp="own-ai">Your own AI…</button>` : ""}<button type="button" class="btn btn-xs" data-cp="again">OK</button></div></div>`;
      }
      default:
        return store.edl.videoClips.length
          ? `<div class="bv-cp-muted bv-cp-small">Copilot looks at your video, shows a plan, and changes nothing until you press Apply. Removed parts show in red, new parts in gold.</div>`
          : `<div class="bv-cp-card"><b>Drop a video first</b><p class="bv-cp-muted">Then tell me what you want, or tap a recipe above.</p><button type="button" class="btn btn-xs btn-primary" onclick="document.getElementById('topImportBtn')?.click()">+ Import video</button></div>`;
    }
  }

  function render() {
    if (!panel) return;
    panel.querySelector('[data-cp="stage"]').innerHTML = stageHtml();
    const running = ui.phase === "running";
    panel.querySelector('[data-cp="send"]').disabled = running;
    panel.querySelectorAll("[data-recipe]").forEach((b) => {
      b.disabled = running;
    });
    renderEstimate();
    if (bar) {
      bar.innerHTML = preview
        ? `<span><span class="bv-cp-spark">✦</span> Copilot preview</span><span class="bv-cp-toggle"><button type="button" data-cp="before" class="${preview.view === "before" ? "on" : ""}">Before</button><button type="button" data-cp="after" class="${preview.view === "after" ? "on" : ""}">After</button></span><button type="button" class="btn btn-xs bv-cp-gold" data-cp="apply" ${guardBlocks() ? "disabled" : ""}>Apply</button><button type="button" class="btn btn-xs" data-cp="stop-preview">Stop</button>`
        : "";
    }
  }

  function open({ focus = true, text = null } = {}) {
    ensurePanel();
    if (ai?.isOpen?.()) ai.closeDrawer();
    panel.classList.add("open");
    document.body.classList.add("bv-cp-open");
    ui.open = true;
    if (text != null) {
      panel.querySelector('[data-cp="input"]').value = text;
      ui.request = text;
    }
    render();
    if (focus) setTimeout(() => panel.querySelector('[data-cp="input"]')?.focus(), 60);
  }
  function close() {
    endPreview({ silent: true });
    panel?.classList.remove("open");
    document.body.classList.remove("bv-cp-open");
    ui.open = false;
  }
  const isOpen = () => ui.open;

  // Entry points: a top-bar button and one in the Creator step card.
  function addButtons() {
    const right = document.querySelector(".topbar-right");
    if (right && !document.getElementById("bvCopilotBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "bvCopilotBtn";
      btn.className = "btn btn-xs bv-cp-topbtn";
      btn.title = "Copilot: tell Studio what you want (Ctrl+J)";
      btn.innerHTML = `✦<span class="bv-long"> Copilot</span>`;
      btn.addEventListener("click", () => (isOpen() ? close() : open()));
      right.insertBefore(btn, document.getElementById("bvTemplatesBtn") || right.firstChild);
    }
    const creatorRow = document.getElementById("creatorQuickCutBtn")?.parentElement;
    if (creatorRow && !document.getElementById("creatorCopilotBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "creatorCopilotBtn";
      btn.className = "btn btn-xs bv-cp-topbtn";
      btn.textContent = "✦ Ask Copilot";
      btn.title = "Type what you want: Shorts, clean-up, captions, festival offer";
      btn.addEventListener("click", () => open());
      creatorRow.insertBefore(btn, creatorRow.firstChild);
    }
  }
  addButtons();

  registry.register({
    id: "copilot.toggle",
    title: "Copilot: Ask Studio to Edit",
    group: "AI",
    run: () => (isOpen() ? close() : open()),
    keywords: "ai assistant agent chat plan shorts clean captions prompt claude",
    checked: () => isOpen()
  });
  for (const r of RECIPES) {
    registry.register({
      id: `copilot.recipe.${r.id}`,
      title: `Copilot: ${r.label}`,
      group: "AI",
      run: () => {
        const chip = chipList().find((c) => c.id === r.id || c.id === LOCAL_TO_SHARED[r.id]) || r;
        open({ focus: false, text: chip.prompt });
        send(chip.prompt, { recipe: chip });
      },
      keywords: `copilot recipe ${r.hint}`
    });
  }

  host.byok?.onChange(() => {
    if (panel && ui.open) renderEstimate();
  });

  const api = { open, close, isOpen, send, revise, startPreview, endPreview, apply, discard, setView, showPlan, exportAll, render, hooks, ui, get preview() { return preview; } };
  host.copilot = api;
  if (typeof window !== "undefined") window.__belvoidCopilot = api;
  return api;
}
