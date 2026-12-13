/**
 * Belvoid Studio Web Lite — Copilot (`edit/copilot-web.js`, 2.14.0)
 *
 * Ask in words ("remove the ums and long pauses, add a title at the start") and Copilot plans the
 * edit with Claude. The plan is checked and applied by the SAME shared engine as Belvoid Studio
 * (Belvoid Edit Ops v1, edit/edit-ops.js) through edit/copilot-web-core.js, in one Undo.
 *
 * Money (open pricing): before anything runs, the window shows the real provider price of one run
 * (from the server's estimate, which reads edit/ai-prices.js) and what the user pays: the real
 * price from their AI balance with the ₹150 plan, otherwise free Quick commands, the first Plan
 * free and then credits. Server: POST /api/ai-assist {task:"copilot", app:"web"}.
 *
 * Steps the web editor can't do (music, voiceover, B-roll, stickers, templates...) are shown and
 * left for Belvoid Studio on PC; nothing is charged for them separately.
 */
(function (global) {
  "use strict";
  const doc = global.document;
  const bridge = () => global.BelvoidStudioBridge || null;
  const core = () => global.BelvoidCopilotWebCore || null;
  const opsLib = () => global.BelvoidEditOps || null;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const MAX_LOOPS = 10;
  const MODEL_LABEL = { "claude-haiku-5-5": "Claude Haiku 5.5", "claude-sonnet-5-5": "Claude Sonnet 5.5", "claude-opus-5-5": "Claude Opus 5.5", "claude-fable-5-2": "Claude Fable 5.2" };
  const modelLabel = (m) => MODEL_LABEL[m] || String(m || "Claude");
  const inr = (v) => {
    const n = Number(v) || 0;
    return n < 1 ? `₹${n.toFixed(2)}` : `₹${n.toFixed(n < 10 ? 1 : 0)}`;
  };
  const MODES = {
    quick: { label: "Quick (small changes)" },
    plan: { label: "Plan (most edits)" },
    pro: { label: "Pro plan (long videos)" }
  };
  const CHIPS = [
    { label: "Clean my video", hint: "वीडियो साफ़ करो", mode: "plan", text: "Clean up my talking video: remove filler words (um, uh) and shorten long pauses, keep every sentence with content, and add captions." },
    { label: "Captions", hint: "कैप्शन", mode: "quick", text: "Add captions timed to the voice in the pop style." },
    { label: "Punchy Short", hint: "दमदार शॉर्ट", mode: "plan", text: "Make it punchy for Reels: cut the long pauses, add zoom punch-ins on strong lines, a hook title in the first 2 seconds and captions." },
    { label: "Cinematic look", hint: "सिनेमा लुक", mode: "quick", text: "Give it a cinematic teal and orange look with dissolves between the cuts." }
  ];

  const ui = { open: false, mode: "plan", phase: "idle", request: "", runId: "", state: null, plan: null, check: null, est: {}, error: "", progress: [], guardOk: false, credits: null, cost: null, base: null };

  const CSS = `
.bvw-cp{position:fixed;top:64px;right:12px;bottom:12px;width:min(400px,calc(100vw - 24px));z-index:9400;display:flex;flex-direction:column;gap:10px;background:#0f141f;border:1px solid #26314a;border-radius:14px;padding:14px;color:#dbe4f3;font-size:13px;box-shadow:0 18px 60px rgba(0,0,0,.55);overflow:auto}
.bvw-cp h3{margin:0;font-size:16px;display:flex;align-items:center;gap:8px}
.bvw-cp h3 small{font-weight:400;color:#8d9ab3;font-size:11px}
.bvw-cp h3 button{margin-left:auto}
.bvw-cp textarea{width:100%;min-height:72px;resize:vertical;padding:9px 10px;border-radius:9px;border:1px solid #2a3449;background:#0b0f18;color:#e7eefb;font:inherit;box-sizing:border-box}
.bvw-cp select{padding:7px 9px;border-radius:8px;border:1px solid #2a3449;background:#0b0f18;color:#e7eefb;font:inherit}
.bvw-cp .chips{display:flex;flex-wrap:wrap;gap:6px}
.bvw-cp .chip{font:inherit;font-size:12px;padding:6px 10px;border-radius:999px;border:1px solid #2f3b55;background:#141b29;color:#dbe4f3;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;line-height:1.2}
.bvw-cp .chip small{font-size:10px;color:#8d9ab3}
.bvw-cp .btn-s{font:inherit;font-size:12px;padding:8px 12px;border-radius:8px;border:1px solid #2f3b55;background:#18202f;color:#dbe4f3;cursor:pointer}
.bvw-cp .btn-s.pri{background:#38d6c4;border-color:#38d6c4;color:#04201c;font-weight:700}
.bvw-cp .btn-s:disabled{opacity:.5;cursor:not-allowed}
.bvw-cp .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.bvw-cp .row.end{justify-content:flex-end}
.bvw-cp .price{font-size:12px;line-height:1.45;border:1px solid #26314a;border-radius:10px;padding:8px 10px;background:#0b1220}
.bvw-cp .price b{color:#f5d76e}
.bvw-cp .note{font-size:11.5px;color:#8d9ab3;line-height:1.45}
.bvw-cp .err{color:#ff8a8a;font-size:12px;line-height:1.45}
.bvw-cp .prog{font-size:12px;color:#9fdcd3}
.bvw-cp ol{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:5px}
.bvw-cp li.bad{color:#ff8a8a}
.bvw-cp li.pc{color:#8d9ab3}
.bvw-cp li small{display:block;color:#8d9ab3;font-size:11px}
.bvw-cp .sum{font-size:12.5px;border-left:3px solid #f5b700;padding:4px 8px;background:#151b28;border-radius:4px}
@media (max-width:640px){.bvw-cp{top:auto;left:8px;right:8px;width:auto;max-height:78vh}}
`;

  let pane = null;

  // ------------------------------------------------------------ server
  async function call(body, { timeoutMs = 120000 } = {}) {
    const b = bridge();
    const headers = b?.getAuthHeaders ? await b.getAuthHeaders() : { "Content-Type": "application/json" };
    if (body.action !== "estimate" && !headers.Authorization) {
      const err = new Error("Sign in with Google first (top right). New accounts get 30 free credits.");
      err.status = 401;
      throw err;
    }
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), timeoutMs);
    try {
      const res = await fetch(`${(b && b.apiBase) || "/api"}/ai-assist`, { method: "POST", headers, signal: ctl.signal, body: JSON.stringify({ task: "copilot", app: "web", ...body }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) {
        const err = new Error(data.error || data.message || `Copilot answered ${res.status}.`);
        err.status = res.status;
        err.code = data.code;
        err.data = data;
        throw err;
      }
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  function plainError(err) {
    const s = err?.status;
    const d = err?.data || {};
    if (s === 401) return "Please sign in first (top right). New accounts get 30 free credits.";
    if (err?.code === "AI_BALANCE_LOW") return `Your AI balance is too low for this (about ${d.neededInr ? `₹${d.neededInr}` : "a few rupees"} needed). Top up on belvoid.com/pricing, then try again.`;
    if (s === 402 || err?.code === "INSUFFICIENT_CREDITS") return `This needs ${d.required ?? "more"} credits and you have ${d.balance ?? 0}. Get Belvoid AI at cost (₹150 for 3 months, or ₹129 a quarter on 1-year auto-pay, then the real AI price) on belvoid.com/pricing, or use Quick (free).`;
    if (s === 429) return `You've asked a lot in a short time. Please try again in ${Math.ceil((d.retryAfterSec || 60) / 60)} min.`;
    if (s === 503) return "Copilot is switched off for a short while. Your other tools still work.";
    if (s === 409) return "This plan went out of date. Please ask again.";
    if (s === 410) return "Copilot needed too many steps for this. Try a shorter, more specific request. Unused credits go back automatically.";
    if (s === 502) return "The AI had a problem. Your credits went back automatically. Please try again.";
    if (err?.name === "AbortError") return "Copilot took too long. Please check your internet and try again.";
    return String(err?.message || err || "Something went wrong.");
  }

  // ------------------------------------------------------------ price first
  function minutesNeeded(ctx) {
    return ctx ? Math.ceil(ctx.clips.reduce((s, c) => s + c.durationSec, 0) / 60) : 0;
  }
  async function refreshEstimate() {
    const mode = ui.mode;
    const ctx = bridge()?.getCopilotContext?.();
    ui.est[mode] = { loading: true };
    render();
    try {
      const data = await call({ action: "estimate", mode, transcriptMinutes: minutesNeeded(ctx) }, { timeoutMs: 15000 });
      ui.est[mode] = { data };
    } catch (err) {
      ui.est[mode] = { error: plainError(err) };
    }
    render();
  }
  function priceHtml() {
    const e = ui.est[ui.mode];
    if (!e || e.loading) return `<div class="price">Checking the real AI price…</div>`;
    if (e.error || !e.data) return `<div class="price">Couldn't load the price right now. ${esc(e.error || "")}</div>`;
    const d = e.data;
    if (d.enabled === false) return `<div class="price">Copilot is switched off for a short while.</div>`;
    const rc = d.realCost || {};
    const real = rc.lowInr !== undefined ? `<b>Real AI price ≈ ${inr(rc.lowInr)}–${inr(rc.highInr)}</b> per run on ${esc(modelLabel(rc.model))}` : "";
    let pay;
    if (d.billing === "at_cost") pay = `You pay exactly that, from your AI balance${Number.isFinite(Number(d.aiBalanceInr)) ? ` (${inr(d.aiBalanceInr)} left)` : ""}. No markup.`;
    else if (d.free) pay = "You pay: nothing, your first plan is free.";
    else if (Number(d.credits) === 0) pay = "You pay: nothing (Quick commands are free, up to 100 a day).";
    else pay = `You pay: ${d.credits} credits${Number.isFinite(Number(d.balance)) ? ` (you have ${d.balance})` : ""}. With an AI plan (from ₹129 a quarter) you'd pay only the real price.`;
    return `<div class="price" id="bvwCpPrice">${real}. ${esc(pay)}<br><span class="note">Changing the plan in the same run costs nothing more. Credits go back if no plan is made.</span></div>`;
  }

  // ------------------------------------------------------------ the run
  function projectNow() {
    const b = bridge();
    const W = core();
    const ctx = b?.getCopilotContext?.();
    if (!ctx || !W) return null;
    return { ctx, ops: W.toOpsEdl(ctx.edl, ctx) };
  }

  async function runTools(calls) {
    const W = core();
    const p = projectNow();
    const out = [];
    for (const c of calls || []) {
      try {
        out.push({ id: c.id, output: W.lookTool(c.name, c.input || {}, p.ops, p.ctx, opsLib()) });
      } catch (err) {
        out.push({ id: c.id, output: String(err?.message || err), isError: true });
      }
    }
    return out;
  }

  function progress(text) {
    ui.progress.push(text);
    render();
  }

  async function handle(reply0) {
    let reply = reply0;
    for (let i = 0; i < MAX_LOOPS; i++) {
      if (ui.cancelled) return;
      if (reply.state) ui.state = reply.state;
      if (reply.runId) ui.runId = reply.runId;
      if (reply.credits) ui.credits = reply.credits;
      if (reply.cost) ui.cost = reply.cost;
      if (reply.status === "tool_calls") {
        progress((reply.calls || []).some((c) => c.name === "get_transcript") ? "Reading what is said" : "Looking at your video");
        const results = await runTools(reply.calls);
        progress("Planning the edit");
        reply = await call({ action: "continue", runId: ui.runId, state: ui.state, results });
        continue;
      }
      if (reply.status === "plan") {
        setPlan(reply.plan);
        return;
      }
      if (reply.status === "message") {
        ui.phase = "message";
        ui.message = String(reply.message || "");
        render();
        return;
      }
      throw new Error("Copilot sent an answer this page doesn't understand. Please reload.");
    }
    throw Object.assign(new Error("Copilot needed too many steps."), { status: 410 });
  }

  async function ask(text, mode) {
    const request = String(text || "").trim().slice(0, 2000);
    if (!request) {
      bridge()?.toast?.("Type what you want Copilot to do, or tap an idea.");
      return;
    }
    if (!bridge()?.hasClips?.()) {
      bridge()?.toast?.("Add a video first, then ask Copilot.", "error");
      return;
    }
    if (!opsLib() || !core()) {
      ui.phase = "error";
      ui.error = "Copilot is still loading. Please try again in a second.";
      render();
      return;
    }
    if (mode) ui.mode = mode;
    const p = projectNow();
    ui.request = request;
    ui.phase = "running";
    ui.cancelled = false;
    ui.plan = null;
    ui.check = null;
    ui.error = "";
    ui.message = "";
    ui.progress = [];
    ui.guardOk = false;
    ui.cost = null;
    ui.runId = `cpw_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
    ui.state = null;
    progress(p.ctx.listening ? "Sending your request (the video is still being listened to)" : "Sending your request");
    try {
      const project = core().lookTool("get_project", {}, p.ops, p.ctx, opsLib());
      const data = await call({ action: "start", mode: ui.mode, runId: ui.runId, request, project });
      await handle(data);
    } catch (err) {
      if (ui.cancelled) return;
      ui.phase = "error";
      ui.error = plainError(err);
      render();
    }
  }

  async function revise(text) {
    const reply = String(text || "").trim().slice(0, 2000);
    if (!reply || !ui.runId || !ui.state) return;
    ui.phase = "running";
    ui.progress = [];
    progress("Changing the plan");
    try {
      await handle(await call({ action: "continue", runId: ui.runId, state: ui.state, results: [], reply }));
    } catch (err) {
      ui.phase = "error";
      ui.error = plainError(err);
      render();
    }
  }

  // ------------------------------------------------------------ check, preview words, apply
  function setPlan(raw) {
    const p = raw && typeof raw === "object" ? raw : {};
    ui.plan = {
      title: String(p.title || "Copilot plan").slice(0, 120),
      summary: String(p.summary || "").slice(0, 600),
      allowLargeRemoval: p.allowLargeRemoval === true,
      steps: (Array.isArray(p.steps) ? p.steps : []).slice(0, 60).map((s, i) => ({ id: String(s?.id || `s${i + 1}`), text: String(s?.text || s?.title || "").slice(0, 300), reason: String(s?.reason || "").slice(0, 300), op: s?.op && typeof s.op === "object" ? s.op : null, enabled: s?.enabled !== false }))
    };
    ui.phase = "plan";
    check();
    render();
  }

  function toEditPlan(steps, allowLargeRemoval) {
    const Ops = opsLib();
    return {
      version: Ops.EDIT_OPS_VERSION,
      allowLargeRemoval: Boolean(allowLargeRemoval),
      steps: steps.map((s) => {
        const { op, ...args } = s.op;
        return { id: s.id, op, args, text: s.text };
      })
    };
  }

  /** Check the plan on the CURRENT project: errors per step, the 40% guard, and the result. */
  function check() {
    const Ops = opsLib();
    const W = core();
    const p = projectNow();
    if (!p || !ui.plan) return null;
    const split = W.splitPlan({ steps: ui.plan.steps.filter((s) => s.enabled) });
    const octx = W.opsContext(p.ctx);
    const stepErrors = {};
    let planErrors = [];
    const first = Ops.validatePlan(p.ops, toEditPlan(split.web, true), octx);
    for (const e of first.errors || []) {
      if (e.stepId) stepErrors[e.stepId] = `${stepErrors[e.stepId] ? `${stepErrors[e.stepId]} ` : ""}${e.message}`;
      else planErrors.push(e.message);
    }
    const good = split.web.filter((s) => !stepErrors[s.id]);
    let result = null;
    let needsConfirm = false;
    let summary = null;
    if (good.length) {
      const guard = Ops.validatePlan(p.ops, toEditPlan(good, false), octx);
      needsConfirm = Boolean(guard.needsConfirm || (guard.errors || []).some((e) => e.code === "REMOVAL_GUARD"));
      try {
        const applied = Ops.applyPlan(p.ops, toEditPlan(good, true), octx);
        result = W.fromOpsEdl(applied.edl, p.ctx.edl, p.ctx);
        summary = W.summarize(p.ctx.edl, result.edl, result);
      } catch (err) {
        planErrors = [...planErrors, String(err?.message || err)];
      }
    } else if (!planErrors.length) planErrors = [split.web.length ? "None of the steps can be done on this video." : "This plan only has steps that need Belvoid Studio on PC."];
    ui.check = { stepErrors, planErrors, studio: split.studio.map((s) => s.id), good: good.map((s) => s.id), needsConfirm, result, summary };
    return ui.check;
  }

  function apply() {
    const c = check();
    if (!c || !c.result) return;
    if (c.needsConfirm && !ui.guardOk) {
      ui.error = "This removes more than 40% of the video. Tick the box to confirm.";
      render();
      return;
    }
    const r = bridge()?.applyCopilot?.(c.result);
    if (!r || !r.applied) {
      ui.error = "Couldn't apply this plan to the video. Please ask again.";
      render();
      return;
    }
    ui.phase = "done";
    ui.doneText = `${c.summary?.text || "Done"}. Undo (Ctrl+Z) puts everything back in one step.`;
    bridge()?.toast?.("Copilot plan applied. Ctrl+Z undoes all of it.", "gold");
    render();
  }

  // ------------------------------------------------------------ view
  function stepsHtml() {
    const c = ui.check || {};
    return `<ol>${ui.plan.steps
      .map((s) => {
        const pc = (c.studio || []).includes(s.id);
        const bad = c.stepErrors?.[s.id];
        const name = s.text || (s.op ? String(s.op.op).replace(/_/g, " ") : "Step");
        const tag = pc ? "Needs Belvoid Studio on PC (skipped here)" : bad ? `Can't do: ${bad}` : s.reason;
        return `<li class="${pc ? "pc" : bad ? "bad" : ""}">${esc(name)}${tag ? `<small>${esc(tag)}</small>` : ""}</li>`;
      })
      .join("")}</ol>`;
  }

  function costLine() {
    const k = ui.credits || {};
    const cost = ui.cost;
    if (cost && Number.isFinite(Number(cost.inr))) return `<div class="note" id="bvwCpCost">This run so far: real AI cost ${inr(cost.runInr ?? cost.inr)} on ${esc(modelLabel(cost.model))}${ui.credits?.charged ? ` · ${ui.credits.charged} credits` : ""}.</div>`;
    if (k.providerCost) return `<div class="note" id="bvwCpCost">Real AI cost of this run: ${inr(k.providerCost.inr)}${k.charged ? ` · you paid ${k.charged} credits` : k.free ? " · free for you" : ""}.</div>`;
    return "";
  }

  function render() {
    if (!pane) return;
    const chips = CHIPS.map((c, i) => `<button type="button" class="chip" data-chip="${i}">${esc(c.label)}<small>${esc(c.hint)}</small></button>`).join("");
    const running = ui.phase === "running";
    let body = "";
    if (running) body = `<div class="prog" id="bvwCpStatus">${ui.progress.map((p) => `✦ ${esc(p)}`).join("<br>")}</div><div class="row end"><button type="button" class="btn-s" data-k="cancel">Stop</button></div>`;
    else if (ui.phase === "error") body = `<div class="err" id="bvwCpStatus">${esc(ui.error)}</div>${/pricing/.test(ui.error) ? `<div class="row"><a class="btn-s" href="/pricing" target="_blank" rel="noopener">See plans and prices</a></div>` : ""}`;
    else if (ui.phase === "message") body = `<div class="sum" id="bvwCpStatus">${esc(ui.message)}</div>${reviseHtml()}`;
    else if (ui.phase === "plan" && ui.plan) {
      const c = ui.check || {};
      body = `
        <div><b>${esc(ui.plan.title)}</b>${ui.plan.summary ? `<div class="note">${esc(ui.plan.summary)}</div>` : ""}</div>
        ${stepsHtml()}
        ${c.summary ? `<div class="sum" id="bvwCpSummary">${esc(c.summary.text)}</div>` : ""}
        ${(c.planErrors || []).map((e) => `<div class="err">${esc(e)}</div>`).join("")}
        ${c.needsConfirm ? `<label class="row"><input type="checkbox" data-k="guard"${ui.guardOk ? " checked" : ""}/> Yes, remove more than 40% of the video</label>` : ""}
        ${ui.error ? `<div class="err">${esc(ui.error)}</div>` : ""}
        ${costLine()}
        <div class="row end"><button type="button" class="btn-s pri" id="bvwCpApply" data-k="apply"${c.result ? "" : " disabled"}>Apply (one Undo)</button></div>
        ${reviseHtml()}`;
    } else if (ui.phase === "done") body = `<div class="sum" id="bvwCpStatus">${esc(ui.doneText)}</div>${costLine()}`;
    pane.innerHTML = `
      <h3>✦ Copilot <small>edits by asking</small><button type="button" class="btn-s" data-k="close" aria-label="Close">✕</button></h3>
      <div class="chips">${chips}</div>
      <textarea id="bvwCpAskText" placeholder="What should Copilot do? e.g. remove the ums and long pauses, add a title at the start (Hindi or English is fine)" maxlength="2000">${esc(ui.request)}</textarea>
      <div class="row"><select id="bvwCpMode">${Object.entries(MODES).map(([k, m]) => `<option value="${k}"${k === ui.mode ? " selected" : ""}>${esc(m.label)}</option>`).join("")}</select>
      <button type="button" class="btn-s pri" id="bvwCpAsk" data-k="ask"${running ? " disabled" : ""}>Ask Copilot</button></div>
      ${priceHtml()}
      ${body}
      <div class="note">Copilot shows its plan first; nothing changes until you press Apply. Music, voiceover, B-roll and stickers from Copilot are in Belvoid Studio for PC.</div>`;
  }

  function reviseHtml() {
    if (!ui.runId || !ui.state) return "";
    return `<div class="row"><input type="text" data-k="revtext" placeholder="Change something? e.g. keep the intro" style="flex:1;padding:8px 10px;border-radius:8px;border:1px solid #2a3449;background:#0b0f18;color:#e7eefb;font:inherit" /><button type="button" class="btn-s" data-k="revise">Change the plan</button></div>`;
  }

  function bind() {
    pane.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-chip]");
      if (chip) {
        const c = CHIPS[Number(chip.dataset.chip)];
        ui.request = c.text;
        ui.mode = c.mode;
        render();
        refreshEstimate();
        return;
      }
      const k = e.target.closest("[data-k]")?.dataset.k;
      if (k === "close") close();
      else if (k === "ask") ask(pane.querySelector("#bvwCpAskText").value, pane.querySelector("#bvwCpMode").value);
      else if (k === "cancel") {
        ui.cancelled = true;
        ui.phase = ui.plan ? "plan" : "idle";
        render();
      } else if (k === "apply") apply();
      else if (k === "revise") revise(pane.querySelector("[data-k=revtext]")?.value);
    });
    pane.addEventListener("change", (e) => {
      if (e.target.id === "bvwCpMode") {
        ui.mode = e.target.value;
        ui.request = pane.querySelector("#bvwCpAskText").value;
        render();
        refreshEstimate();
      }
      if (e.target.dataset?.k === "guard") {
        ui.guardOk = e.target.checked;
        ui.error = "";
      }
    });
    pane.addEventListener("input", (e) => {
      if (e.target.id === "bvwCpAskText") ui.request = e.target.value;
    });
  }

  function open() {
    if (!doc.getElementById("bvwCopilotCss")) {
      const st = doc.createElement("style");
      st.id = "bvwCopilotCss";
      st.textContent = CSS;
      doc.head.appendChild(st);
    }
    if (!pane) {
      pane = doc.createElement("aside");
      pane.className = "bvw-cp";
      pane.id = "bvwCopilot";
      pane.setAttribute("aria-label", "Copilot");
      doc.body.appendChild(pane);
      bind();
    }
    pane.hidden = false;
    ui.open = true;
    render();
    if (!ui.est[ui.mode]?.data) refreshEstimate();
    pane.querySelector("#bvwCpAskText")?.focus();
  }
  function close() {
    if (pane) pane.hidden = true;
    ui.open = false;
  }
  function toggle() {
    if (ui.open) close();
    else open();
  }

  function installButton() {
    if (doc.getElementById("bvwCopilotBtn")) return;
    const host = doc.querySelector(".topbar-center");
    if (!host) return;
    const btn = doc.createElement("button");
    btn.type = "button";
    btn.id = "bvwCopilotBtn";
    btn.className = "btn btn-copilot";
    btn.title = "Copilot: edit by asking (Ctrl+J)";
    btn.textContent = "✦ Copilot";
    btn.style.cssText = "font-weight:700;border:1px solid #38d6c4;color:#38d6c4;background:rgba(56,214,196,.08);border-radius:999px;padding:6px 12px;cursor:pointer;font-size:13px";
    btn.addEventListener("click", toggle);
    host.appendChild(btn);
    // Phones hide the top bar's middle: a small ✦ button sits next to the credits instead.
    const right = doc.querySelector(".topbar-right");
    if (right && !doc.getElementById("bvwCopilotBtnPhone")) {
      const st = doc.createElement("style");
      st.textContent = "#bvwCopilotBtnPhone{display:none}@media (max-width:767px){#bvwCopilotBtnPhone{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:999px;border:1px solid #38d6c4;color:#38d6c4;background:rgba(56,214,196,.08);font-size:16px;cursor:pointer;flex:none}}";
      doc.head.appendChild(st);
      const ph = doc.createElement("button");
      ph.type = "button";
      ph.id = "bvwCopilotBtnPhone";
      ph.title = "Copilot: edit by asking";
      ph.setAttribute("aria-label", "Copilot");
      ph.textContent = "✦";
      ph.addEventListener("click", toggle);
      right.insertBefore(ph, right.firstChild);
    }
  }

  doc.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && String(e.key).toLowerCase() === "j") {
      e.preventDefault();
      toggle();
    }
  });
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", installButton);
  else installButton();

  global.BelvoidCopilotWeb = Object.freeze({ open, close, toggle, ask, revise, apply, check: () => check(), get ui() { return ui; } });
})(window);
