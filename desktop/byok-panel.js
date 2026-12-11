/**
 * Belvoid Studio — "Your own AI" window (`desktop/byok-panel.js`).
 *
 * Copilot can think with Belvoid credits (default) or with the user's own AI account:
 *   1. OpenRouter: "Connect with OpenRouter" opens openrouter.ai, the user signs in and approves a
 *      key with a spend limit; nothing to copy or paste (recommended).
 *   2. A Claude API key (console.anthropic.com) or a Gemini API key (aistudio.google.com).
 * Keys are kept by the app in Windows Credential Manager (src-tauri/src/byok.rs) and never come
 * back to this page. Using your own AI needs the ₹200 / 3-month pass; the server sends the
 * Copilot brain only while the pass is active (cached until the pass end for offline use).
 *
 * Copilot asks `host.byok.transportFor(engine)` for a transport with the server's contract.
 */

import { openModal } from "./belvoid-shell.js";
import { AI_API_BASE } from "./firebase-wallet.js";
import { isTauriRuntime, invokeCommand, openExternalUrl } from "./tauri-bridge.js";
import {
  BYOK_PASS_URL,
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

const CSS = `
.bv-byok{display:flex;flex-direction:column;gap:12px;font-size:12.5px;color:#dbe4f3;max-width:640px}
.bv-byok section{background:#141a27;border:1px solid var(--border,#212a3d);border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px}
.bv-byok h4{margin:0;font-size:13.5px;display:flex;align-items:center;gap:8px}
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

export function installByok(host, registry) {
  injectCss();
  const { showToast, escapeHtml: esc, walletClient } = host;
  const storage = globalThis.localStorage;
  let prefs = loadPrefs(storage);
  const spend = createSpendLedger(storage);
  const keys = {}; // provider -> {saved, hint}
  const st = { pass: null, brain: null, signedIn: null, offer: { amountInr: 200, days: 90 }, checkedAt: 0, offline: false };
  const listeners = new Set();
  const changed = () => listeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // a listener must not break the others
    }
  });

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
      st.pass = data.pass || { active: false };
      st.offer = data.offer || st.offer;
      st.brain = data.brain || null;
      st.enabled = data.enabled !== false;
      st.offline = false;
      if (st.brain) cacheBrain(storage, { brain: st.brain, pass: st.pass });
    } catch {
      // Offline or server busy: a paid pass keeps working until its end date.
      const c = cachedBrain(storage);
      st.offline = true;
      if (c) {
        st.pass = { active: true, expiresAt: c.expiresAt, daysLeft: Math.ceil((Date.parse(c.expiresAt) - Date.now()) / 86400000) };
        st.brain = c.brain;
      } else if (!st.pass) st.pass = { active: false };
    }
    changed();
    return st;
  }

  const passLine = () => {
    if (!st.pass) return "Checking your pass…";
    if (st.pass.active) return `Pass active until ${new Date(st.pass.expiresAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} (${st.pass.daysLeft} days left)${st.offline ? ", checked offline" : ""}.`;
    if (st.signedIn === false) return "Sign in (top right) to buy or use the pass.";
    return `No pass yet. ₹${st.offer.amountInr} for ${Math.round(st.offer.days / 30)} months, one-time, no auto-renewal.`;
  };

  function engineLabel(engine) {
    if (engine === "credits") return "Belvoid credits";
    return `My ${PROVIDERS[engine]?.label.replace(" key", "") || "AI"}`;
  }

  /** What the Copilot ask box shows under the request. */
  function estimateText({ engine, mode, transcriptMinutes }) {
    if (engine === "credits") return "";
    if (!st.pass?.active) return `Your own AI needs the ₹${st.offer.amountInr} pass. Open Your own AI to get it.`;
    if (!keys[engine]?.saved) return `Connect ${PROVIDERS[engine].label} first (Your own AI).`;
    const model = chosenModel(prefs, engine, st.brain);
    const est = estimateRun({ provider: engine, model, mode, transcriptMinutes, brain: st.brain });
    const used = spend.get().inr;
    return `0 credits · ${est.text} · ${model} · this month ₹${used.toFixed(2)} of ₹${prefs.monthlyLimitInr}`;
  }

  /** A transport with the server's contract, or an Error with a plain reason. */
  async function transportFor(engine) {
    if (engine === "credits") return null;
    const b = bridge();
    if (!b) throw Object.assign(new Error("Your own AI works in the Belvoid Studio app for PC."), { status: 400, code: "BYOK_DESKTOP_ONLY" });
    await refreshPass();
    if (st.enabled === false && !st.offline) throw Object.assign(new Error("Your own AI is switched off for a short while. Use Belvoid credits for now."), { status: 503, code: "COPILOT_DISABLED" });
    if (!st.pass?.active || !st.brain) throw Object.assign(new Error(`Using your own AI needs the ₹${st.offer.amountInr} pass (3 months).`), { status: 403, code: "BYOK_NO_PASS" });
    if (!keys[engine]?.saved) await refreshKeys();
    if (!keys[engine]?.saved) throw Object.assign(new Error(`Connect ${PROVIDERS[engine].label} first.`), { status: 400, code: "BYOK_NO_KEY" });
    const model = chosenModel(prefs, engine, st.brain);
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
    return `<div class="prov" data-prov="${p}">
      <h4>${esc(meta.label)} ${p === "openrouter" ? '<span class="rec">Recommended</span>' : ""}</h4>
      <p class="muted">${esc(meta.how)}</p>
      ${keyRow}
      <div class="row"><span class="muted">Model</span><select data-byok-model="${p}">${models.map((m) => `<option value="${esc(m.id)}" ${m.id === cur ? "selected" : ""}>${esc(m.label)}</option>`).join("")}<option value="__custom" ${custom ? "selected" : ""}>Other model id…</option></select>${custom ? `<input type="text" data-byok-custom="${p}" value="${esc(cur)}" style="width:200px">` : ""}</div>
      <div class="msg" data-byok-msg="${p}"></div>
    </div>`;
  }

  function bodyHtml() {
    const s = spend.get();
    const canUse = Boolean(bridge());
    return `<div class="bv-byok">
      ${canUse ? "" : `<section><p><b>Your own AI works in the Belvoid Studio app for PC.</b></p><p class="muted">The web editor keeps using Belvoid credits, so your key never sits in a browser.</p></section>`}
      <section data-byok-pass>
        <h4>Pass <span class="pill ${st.pass?.active ? "ok" : "no"}">${st.pass?.active ? "Active" : "Not active"}</span></h4>
        <p>${esc(passLine())}</p>
        <p class="muted">The pass unlocks Copilot with your own AI: Studio does the looking, planning, preview and one-click Undo; your AI account pays for the thinking. Belvoid credits keep working for everything else.</p>
        <div class="row"><button type="button" class="btn btn-xs btn-gold" data-byok="buy">${st.pass?.active ? "Add 3 months (₹" + st.offer.amountInr + ")" : "Get the pass (₹" + st.offer.amountInr + " / 3 months)"}</button><button type="button" class="btn btn-xs" data-byok="refresh">I bought it, check again</button></div>
      </section>
      <section>
        <h4>Connect your AI</h4>
        ${PROVIDER_IDS.map(providerHtml).join("")}
      </section>
      <section class="bv-byok-engine">
        <h4>Copilot thinks with</h4>
        ${["credits", ...PROVIDER_IDS].map((e) => `<label><input type="radio" name="bvByokEngine" value="${e}" ${prefs.engine === e ? "checked" : ""} ${e !== "credits" && !keys[e]?.saved ? "disabled" : ""}/> ${esc(engineLabel(e))}${e !== "credits" && !keys[e]?.saved ? ' <span class="muted">(connect first)</span>' : ""}</label>`).join("")}
      </section>
      <section>
        <h4>Spend guard</h4>
        <div class="row"><span>Stop when this month passes ₹</span><input type="number" min="0" step="50" value="${prefs.monthlyLimitInr}" data-byok-month style="width:80px"><span>or one request passes ₹</span><input type="number" min="1" step="10" value="${prefs.runLimitInr}" data-byok-run style="width:70px"></div>
        <p class="muted">This month so far: about ₹${s.inr.toFixed(2)} in ${s.runs} request${s.runs === 1 ? "" : "s"} (worked out from what your AI reports; your provider's bill is the final word). <button type="button" class="btn btn-xs" data-byok="reset-spend">Reset</button></p>
      </section>
      <p class="muted">Privacy: your key is kept in Windows Credential Manager on this PC and only sent to the provider you chose, never to Belvoid. Your requests and project details (clip names, transcript) go straight from this PC to that provider, under their terms. On Google's free tier, Google may use the data to improve its products.</p>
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

  async function onClick(e) {
    const b = e.target.closest("[data-byok]");
    if (!b) return;
    const p = b.dataset.p;
    const br = bridge();
    switch (b.dataset.byok) {
      case "buy":
        openExternalUrl(BYOK_PASS_URL).catch(() => window.open(BYOK_PASS_URL, "_blank", "noopener"));
        showToast("The pass page opened in your browser. Use the same Google account as here.");
        break;
      case "refresh":
        await refreshPass({ force: true });
        rerender();
        showToast(st.pass?.active ? "Pass is active." : "No pass found yet. Payments can take a minute.");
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
          if (prefs.engine === "credits") setEngine(p);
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
          if (prefs.engine === "credits") setEngine("openrouter");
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
    if (t.name === "bvByokEngine") setEngine(t.value);
    else if (t.dataset.byokModel) {
      const p = t.dataset.byokModel;
      if (t.value === "__custom") {
        prefs = { ...prefs, models: { ...prefs.models, [p]: chosenModel(prefs, p, st.brain) } };
        savePrefs(storage, prefs);
        rerender();
        prefs.models[p] = "";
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
      } else setMsg(p, "Use the model id from the provider's site, like gemini-3-flash-preview.", "err");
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
      title: "Your own AI",
      subtitle: "Use your OpenRouter, Claude or Gemini account for Copilot",
      className: "bv-byok-modal",
      bodyHtml: bodyHtml(),
      wide: true,
      actions: [{ label: "Done", kind: "primary" }],
      onClose: () => {
        modal = null;
      }
    });
    modal.el.addEventListener("click", onClick);
    modal.el.addEventListener("change", onChange);
    modal.el.addEventListener("keydown", (e) => e.stopPropagation(), true);
    await Promise.all([refreshKeys(), refreshPass()]);
    rerender();
  }

  registry.register({ id: "ai.ownAi", title: "Your own AI (OpenRouter, Claude, Gemini)…", group: "AI", run: open, keywords: "byok api key claude gemini openrouter own account connect pass" });

  // Warm up quietly so Copilot knows what to offer.
  setTimeout(() => {
    refreshKeys();
    if (prefs.engine !== "credits") refreshPass();
  }, 1500);

  const api = {
    open,
    refreshPass,
    refreshKeys,
    transportFor,
    estimateText,
    engineLabel,
    setEngine,
    onChange: (fn) => (listeners.add(fn), () => listeners.delete(fn)),
    get prefs() {
      return prefs;
    },
    get keys() {
      return keys;
    },
    get pass() {
      return st.pass;
    },
    spend
  };
  host.byok = api;
  if (typeof window !== "undefined") window.__belvoidByok = api;
  return api;
}
