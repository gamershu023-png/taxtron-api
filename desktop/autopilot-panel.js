/**
 * Belvoid Studio — Autopilot (`desktop/autopilot-panel.js`)
 *
 * One click from a raw clip to a finished video, for people who have never edited:
 *   1. Pick a goal (YouTube Short, Instagram Reel, YouTube video, Ad, Festival greeting), optionally
 *      say what it's about. The price shows first (only a missing transcript costs credits).
 *   2. Studio gets the transcript if needed, then builds the plan (`autopilot-core.js`): best part,
 *      no fillers/pauses, right shape, safe-zone captions, hook title, web B-roll, music under the
 *      voice, -14 LUFS, light colour, end card.
 *   3. The plan opens in the Copilot panel: B-roll and music are fetched from the web (free stock,
 *      credited), the preview starts by itself (red = removed, gold = added), Apply is ONE Undo.
 *   4. After Apply, a plain-language quality check (captions readable and inside the safe zone,
 *      loudness, music under voice, hook, length, gaps, credits) with one-click fixes and a score.
 * Export stays the user's own click.
 */

import { openModal } from "./belvoid-shell.js";
import { toEditPlan } from "./copilot-core.js";

const AP = () => globalThis.BelvoidAutopilot;
const LAST_KEY = "belvoid_autopilot_last";

const CSS = `
.bv-ap-goals{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.bv-ap-goal{display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;padding:10px 12px;border-radius:10px;border:1px solid #2a3449;background:#121826;color:#dbe4f3;cursor:pointer;font:inherit}
.bv-ap-goal i{font-style:normal;font-size:18px;color:#f5c451}
.bv-ap-goal b{font-size:13px}
.bv-ap-goal small{font-size:11px;color:#8d9ab3;line-height:1.35}
.bv-ap-goal.on{border-color:#f5c451;background:rgba(245,196,81,.09);box-shadow:0 0 0 2px rgba(245,196,81,.18)}
.bv-ap-form{display:flex;flex-direction:column;gap:8px;margin-top:12px}
.bv-ap-form label{display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:#aab6cc}
.bv-ap-form input[type=text],.bv-ap-form select{font:inherit;font-size:12.5px;padding:6px 8px;border-radius:7px;border:1px solid #2a3449;background:#0b0f18;color:#e7eefb}
.bv-ap-row{display:flex;gap:10px;flex-wrap:wrap}
.bv-ap-row label{flex:1;min-width:150px}
.bv-ap-checks{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:#c8d3e6}
.bv-ap-checks label{flex-direction:row;align-items:center;gap:6px;color:#c8d3e6}
.bv-ap-price{padding:8px 10px;border-radius:8px;background:rgba(245,196,81,.08);border:1px solid #3a3320;color:#f3e3b5;font-size:12px}
.bv-ap-note{font-size:11px;color:#8d9ab3;line-height:1.45}
.bv-ap-q{display:flex;flex-direction:column;gap:6px;margin-top:4px}
.bv-ap-qhead{display:flex;align-items:center;gap:8px}
.bv-ap-score{font-weight:800;font-size:18px;color:#7fd8c9}
.bv-ap-score.mid{color:#f5c451}
.bv-ap-score.low{color:#ff9b7a}
.bv-ap-item{display:grid;grid-template-columns:16px 1fr auto;gap:6px;align-items:start;font-size:11.5px;line-height:1.4;padding:5px 6px;border-radius:7px;background:#10151f}
.bv-ap-item .d{display:block;color:#8d9ab3;font-size:10.5px}
.bv-ap-item.ok .ic{color:#38d6c4}
.bv-ap-item.warn .ic{color:#ff9b7a}
.bv-ap-item.tip .ic{color:#f5c451}
.bv-ap-topbtn{border-color:#2f5a52!important;color:#9ff0e2!important}
`;

export function installAutopilot(host, registry) {
  const { store, state, showToast, escapeHtml: esc } = host;
  if (!document.getElementById("bvAutopilotCss")) {
    const st = document.createElement("style");
    st.id = "bvAutopilotCss";
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  const run = { goal: null, report: null, busy: false };
  let last = {};
  try {
    last = JSON.parse(localStorage.getItem(LAST_KEY) || "{}") || {};
  } catch {
    last = {};
  }

  const words = () => (host.ai?.timelineWords ? host.ai.timelineWords() : []);
  const hasVideo = () => store.edl.videoClips.some((c) => c.track === "V1");
  function transcriptMinutes() {
    const ids = new Set(store.edl.videoClips.filter((c) => c.track === "V1").map((c) => c.mediaId));
    let sec = 0;
    for (const id of ids) if (!store.edl.transcripts?.[id]) sec += Number(state.mediaPool.get(id)?.durationSec) || 0;
    return sec / 60;
  }
  function guessGoal() {
    if (last.goal && AP()?.goalById(last.goal)) return last.goal;
    const total = store.getTotalDuration();
    if (!hasVideo()) return "festival";
    return total > 240 || store.edl.aspectRatio === "16:9" ? (total > 240 ? "youtube" : "short") : "short";
  }

  // ------------------------------------------------------------------ start dialog
  function open(preset = {}) {
    const core = AP();
    if (!core) {
      showToast("Autopilot is still loading. Try again in a second.");
      return;
    }
    let goal = preset.goal || guessGoal();
    const modal = openModal({
      title: "⚡ Autopilot",
      subtitle: "Pick what you're making. Studio edits it like a pro, shows you a preview, and you keep or undo it in one click.",
      wide: true,
      className: "bv-ap-modal",
      bodyHtml: `<div class="bv-ap-goals" data-ap="goals"></div><div class="bv-ap-form" data-ap="form"></div>`,
      actions: [
        { label: "Cancel", onClick: () => modal.close() },
        { label: "Start Autopilot", kind: "primary", onClick: () => start(modal) }
      ]
    });
    const root = modal.root || modal.el || document.querySelector(".bv-modal-backdrop:last-of-type");
    const q = (sel) => root.querySelector(sel);

    function renderGoals() {
      q('[data-ap="goals"]').innerHTML = core.GOALS.map(
        (g) => `<button type="button" class="bv-ap-goal${g.id === goal ? " on" : ""}" data-goal="${g.id}" aria-pressed="${g.id === goal}"><i>${g.icon}</i><b>${esc(g.label)}</b><small>${esc(goalBlurb(g))}</small></button>`
      ).join("");
    }
    function renderForm() {
      const g = core.goalById(goal);
      const est = core.estimate(goal, { hasTranscript: words().length > 0, transcriptMinutes: transcriptMinutes() });
      const noClip = !hasVideo() && !g.noClipNeeded;
      const fest = g.id === "festival";
      q('[data-ap="form"]').innerHTML = `
        ${noClip ? `<div class="bv-cp-warn">Add your video first: drag it into Studio or press + Import. Then come back here.</div>` : ""}
        ${fest
          ? `<div class="bv-ap-row">
              <label>Festival<select data-ap-f="festival">${[["diwali", "Diwali"], ["holi", "Holi"], ["independence", "Independence Day"], ["newyear", "New Year"], ["christmas", "Christmas"]].map(([k, l]) => `<option value="${k}"${(last.festival || "diwali") === k ? " selected" : ""}>${l}</option>`).join("")}</select></label>
              <label>Shop or your name<input type="text" data-ap-f="shop" maxlength="40" value="${esc(last.shop || "")}" placeholder="e.g. Sharma Sweets"></label>
              <label>Discount % (optional)<input type="text" data-ap-f="discount" maxlength="3" value="${esc(last.discount || "")}" placeholder="e.g. 20"></label>
            </div>`
          : `<label>What is the video about? <span class="bv-ap-note">(optional, becomes the hook title in the first 3 seconds)</span><input type="text" data-ap-f="topic" maxlength="60" value="${esc(preset.topic || "")}" placeholder="e.g. 3 ways to save money"></label>
             ${g.id === "ad" ? `<label>What should people do? <input type="text" data-ap-f="cta" maxlength="40" value="${esc(last.cta || "Order now")}" placeholder="e.g. Order on WhatsApp"></label>` : ""}`}
        <div class="bv-ap-checks">
          ${fest ? "" : `<label><input type="checkbox" data-ap-f="broll" ${last.broll === false ? "" : "checked"}> Add pictures &amp; clips from the web</label>`}
          <label><input type="checkbox" data-ap-f="music" ${last.music === false ? "" : "checked"}> Add free background music</label>
          ${g.maxSec && !fest ? `<label title="Off: Autopilot keeps the best ${g.maxSec} seconds"><input type="checkbox" data-ap-f="keepLength"> Keep the full length</label>` : ""}
        </div>
        <div class="bv-ap-price">${esc(est.text)}</div>
        <div class="bv-ap-note">${esc(g.platformNote)} Nothing changes until you press Apply, and one Ctrl+Z undoes it all. Pictures and music come from free stock sites that allow use in business videos; Studio keeps the credits.</div>`;
    }
    renderGoals();
    renderForm();
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-goal]");
      if (!b) return;
      goal = b.dataset.goal;
      renderGoals();
      renderForm();
    });

    async function start(m) {
      const g = core.goalById(goal);
      if (!hasVideo() && !g.noClipNeeded) {
        showToast("Add your video first (+ Import), then start Autopilot.", "error");
        return false;
      }
      const f = (k) => q(`[data-ap-f="${k}"]`);
      const opts = {
        topic: f("topic")?.value?.trim() || "",
        cta: f("cta")?.value?.trim() || "",
        festival: f("festival")?.value || "",
        shop: f("shop")?.value?.trim() || "",
        discount: String(f("discount")?.value || "").replace(/[^\d]/g, ""),
        broll: f("broll") ? f("broll").checked : false,
        music: f("music") ? f("music").checked : true,
        keepLength: Boolean(f("keepLength")?.checked)
      };
      last = { goal, festival: opts.festival, shop: opts.shop, discount: opts.discount, cta: opts.cta, broll: opts.broll, music: opts.music };
      try {
        localStorage.setItem(LAST_KEY, JSON.stringify(last));
      } catch {
        // ignore
      }
      m.close();
      go(goal, opts);
      return true;
    }
  }

  function goalBlurb(g) {
    return {
      short: "Tall 9:16, under 60 s, big captions, fast pace",
      reel: "Tall 9:16, punchy, music and captions",
      youtube: "Wide 16:9, clean captions, chapters",
      ad: "Offer in 3 s, 15–30 s, call to action",
      festival: "Ready greeting or offer, no video needed"
    }[g.id] || "";
  }

  // ------------------------------------------------------------------ run
  async function go(goalId, opts = {}) {
    const core = AP();
    if (run.busy) return;
    run.busy = true;
    run.goal = goalId;
    run.report = null;
    const g = core.goalById(goalId);
    try {
      if (!g.noClipNeeded && !words().length && hasVideo()) {
        showToast("Step 1 of 2: turning your speech into text (needed for captions and clean cuts)…");
        const ok = await host.ai?.transcribeAll?.();
        if (!ok && !words().length) showToast("No transcript, so Autopilot will skip captions and pause cuts. You can add them later.");
      }
      const plan = core.buildPlan(goalId, { edl: store.edl, words: words(), durationSec: store.getTotalDuration(), media: state.mediaPool }, opts);
      if (!plan.ok) {
        showToast(plan.error || "Autopilot couldn't make a plan for this video.", "error");
        return;
      }
      if (!host.copilot?.showPlan) {
        showToast("Autopilot needs the Copilot panel, which didn't load.", "error");
        return;
      }
      const check = await host.copilot.showPlan(plan, { request: `⚡ Autopilot: ${g.label}${opts.topic ? ` about "${opts.topic}"` : ""}`, source: "autopilot" });
      // Show the result right away: a beginner shouldn't have to find the Preview button.
      if (check && check.ok && host.copilot.ui.phase === "plan") host.copilot.startPreview();
    } catch (err) {
      showToast(`Autopilot stopped: ${err?.message || err}`, "error");
    } finally {
      run.busy = false;
    }
  }

  // ------------------------------------------------------------------ quality check (after Apply)
  const opCtx = () => ({ media: state.mediaPool, transcripts: store.edl.transcripts || {} });
  function report(goalId) {
    return AP().qualityReport(store.edl, { goal: goalId, media: state.mediaPool, hasTranscript: words().length > 0 });
  }
  function reportHtml(rep) {
    const core = AP();
    const sc = core.score(rep);
    const cls = sc >= 85 ? "" : sc >= 60 ? "mid" : "low";
    const fixable = rep.filter((r) => !r.ok && r.fix);
    const items = rep
      .map((r) => `<div class="bv-ap-item ${r.ok ? "ok" : r.level}"><span class="ic">${r.ok ? "✓" : r.level === "tip" ? "•" : "!"}</span><span>${esc(r.title)}${r.detail ? `<span class="d">${esc(r.detail)}</span>` : ""}</span>${!r.ok && r.fix ? `<button type="button" class="btn btn-xs" data-ap-fix="${esc(r.id)}">Fix</button>` : !r.ok && r.credits ? `<button type="button" class="btn btn-xs" data-cp="credits">Copy</button>` : "<span></span>"}</div>`)
      .join("");
    return `<div class="bv-ap-q" data-ap-report><div class="bv-ap-qhead"><b>Quality check</b><span class="bv-ap-score ${cls}">${sc}/100</span>${fixable.length > 1 ? `<button type="button" class="btn btn-xs btn-primary" data-ap-fix="all" style="margin-left:auto">Fix all (${fixable.length})</button>` : ""}</div>${items}</div>`;
  }
  function applyFix(id) {
    const rep = run.report || [];
    const list = id === "all" ? rep.filter((r) => !r.ok && r.fix) : rep.filter((r) => r.id === id && r.fix);
    const steps = list.flatMap((r) => r.fix);
    if (!steps.length) return;
    const out = store.applyEditPlan(toEditPlan({ title: "Quality fixes", steps }, { allowLargeRemoval: false }), opCtx());
    if (!out.ok) {
      showToast("That fix couldn't be applied. Nothing changed.", "error");
      return;
    }
    host.renderPreviewNow();
    run.report = report(run.goal);
    host.copilot?.render?.();
    showToast(id === "all" ? "Fixed. One Ctrl+Z takes the fixes back." : "Fixed.");
  }

  if (host.copilot?.hooks) {
    host.copilot.hooks.afterApplyHtml = (applied) => {
      if (!applied || applied.source !== "autopilot" || !run.goal) return "";
      if (!run.report) run.report = report(run.goal);
      return reportHtml(run.report);
    };
  }
  document.addEventListener("belvoid:copilot-applied", (e) => {
    if (e.detail?.source !== "autopilot") return;
    run.report = report(run.goal);
    host.copilot?.render?.();
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ap-fix]");
    if (b) applyFix(b.dataset.apFix);
  });

  /** Standalone check (any project): shows the report in a modal. */
  function openCheck() {
    const core = AP();
    const goalId = run.goal || (store.edl.aspectRatio === "16:9" ? "youtube" : "short");
    run.goal = goalId;
    run.report = report(goalId);
    const modal = openModal({
      title: "Quality check",
      subtitle: `Checked for ${core.goalById(goalId).label}. Fixes are one Undo each.`,
      bodyHtml: `<div data-ap="check">${reportHtml(run.report)}</div>`,
      actions: [{ label: "Close", onClick: () => modal.close() }]
    });
    const root = modal.root || modal.el || document.querySelector(".bv-modal-backdrop:last-of-type");
    root.addEventListener("click", (e) => {
      if (!e.target.closest("[data-ap-fix]")) return;
      setTimeout(() => {
        const box = root.querySelector('[data-ap="check"]');
        if (box) box.innerHTML = reportHtml(run.report);
      }, 0);
    });
  }

  // ------------------------------------------------------------------ entry points
  function addButtons() {
    const right = document.querySelector(".topbar-right");
    if (right && !document.getElementById("bvAutopilotBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "bvAutopilotBtn";
      btn.className = "btn btn-xs bv-ap-topbtn";
      btn.title = "Autopilot: pick a goal, get a finished video (Ctrl+Shift+A)";
      btn.innerHTML = `⚡<span class="bv-long"> Autopilot</span>`;
      btn.addEventListener("click", () => open());
      right.insertBefore(btn, document.getElementById("bvCopilotBtn") || right.firstChild);
    }
    const creatorRow = document.getElementById("creatorQuickCutBtn")?.parentElement;
    if (creatorRow && !document.getElementById("creatorAutopilotBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "creatorAutopilotBtn";
      btn.className = "btn btn-xs btn-primary bv-ap-topbtn";
      btn.textContent = "⚡ Autopilot (1 click)";
      btn.title = "Pick Short, Reel, YouTube, Ad or Festival: Studio does the whole edit";
      btn.addEventListener("click", () => open());
      creatorRow.insertBefore(btn, creatorRow.firstChild);
    }
  }
  addButtons();

  registry.register({ id: "autopilot.open", title: "Autopilot: Make a Finished Video in One Click", group: "AI", run: () => open(), keywords: "auto edit beginner one click short reel youtube ad festival magic pro" });
  for (const g of AP()?.GOALS || []) {
    registry.register({ id: `autopilot.${g.id}`, title: `Autopilot: ${g.label}`, group: "AI", run: () => open({ goal: g.id }), keywords: `autopilot ${g.label}` });
  }
  registry.register({ id: "quality.check", title: "Quality Check (captions, loudness, safe zones)", group: "AI", run: () => openCheck(), keywords: "check review loudness captions safe zone lufs readable" });
  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && !e.altKey && (e.key === "A" || e.key === "a")) {
      const tag = (e.target?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      e.preventDefault();
      open();
    }
  });

  const api = { open, go, openCheck, report: () => run.report, run };
  host.autopilot = api;
  if (typeof window !== "undefined") window.__belvoidAutopilot = api;
  return api;
}
