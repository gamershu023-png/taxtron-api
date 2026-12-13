/**
 * Belvoid Studio — "Get top output" (`desktop/starter-flow.js`, 2.9.0)
 *
 * The beginner's one-screen path to a finished video: pick what you're making, bring your video,
 * pick a look (a template, branded with your brand kit), optionally add an AI voiceover and beat
 * sync, see the price, press Make it. Studio applies the template, makes the voiceover, then runs
 * Autopilot, which shows the preview (red = removed, gold = added) with one-Undo Apply. Beat sync
 * runs right after you apply. Export stays your own click.
 */

import { openModal } from "./belvoid-shell.js";
import { templatesForGoal, starterEstimate, topicFieldOf } from "./starter-core.js";
import { scriptCost } from "./voice-core.js";

const CSS = `
.bv-top{display:flex;flex-direction:column;gap:12px;min-width:min(720px,90vw)}
.bv-top h4{margin:0;font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:#8d9ab3}
.bv-top-goals,.bv-top-tpls{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
.bv-top-card{display:flex;flex-direction:column;gap:3px;align-items:flex-start;text-align:left;padding:9px 11px;border-radius:10px;border:1px solid #2a3449;background:#121826;color:#dbe4f3;cursor:pointer;font:inherit}
.bv-top-card b{font-size:12.5px}
.bv-top-card small{font-size:10.5px;color:#8d9ab3;line-height:1.35}
.bv-top-card.on{border-color:#38d6c4;background:rgba(56,214,196,.09);box-shadow:0 0 0 2px rgba(56,214,196,.18)}
.bv-top-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.bv-top-row input[type=text]{flex:1;min-width:220px}
.bv-top-opts{display:flex;flex-direction:column;gap:6px;font-size:12.5px}
.bv-top-opts label{display:flex;gap:8px;align-items:center}
.bv-top-opts textarea{width:100%;min-height:60px;font:inherit;font-size:12.5px;border-radius:8px;padding:6px 8px;background:#0b0f18;color:#e7eefb;border:1px solid #2a3449}
.bv-top-price{padding:8px 10px;border-radius:8px;background:rgba(56,214,196,.08);border:1px solid rgba(56,214,196,.35);font-size:12.5px}
.bv-top-video{font-size:12.5px;color:#c8d3e6}
.bv-top-video.ok{color:#7ce3b3}
`;

export function installStarter(host, registry) {
  const { store, state, showToast, escapeHtml: esc } = host;
  if (!document.getElementById("bvTopCss")) {
    const st = document.createElement("style");
    st.id = "bvTopCss";
    st.textContent = CSS;
    document.head.appendChild(st);
  }
  const AP = () => globalThis.BelvoidAutopilot;
  const tplData = () => globalThis.BelvoidTemplateData;
  const tplCore = () => globalThis.BelvoidTemplateCore;
  const hasVideo = () => store.edl.videoClips.some((c) => c.track === "V1");
  const findTpl = (id) => (tplData()?.TEMPLATES || []).find((t) => t.id === id) || null;
  let pendingBeat = false;

  document.addEventListener("belvoid:copilot-applied", (e) => {
    if (!pendingBeat || e.detail?.source !== "autopilot") return;
    pendingBeat = false;
    host.beatSync
      ?.run({ mode: "snap" })
      .then((r) => showToast(`Beat sync: ${r.moved} cut${r.moved === 1 ? "" : "s"} moved onto the beat (${r.bpm} BPM). Ctrl+Z undoes just that.`))
      .catch((err) => showToast(`Beat sync skipped: ${err.message || err}`));
  });

  function transcriptMinutes() {
    const ids = new Set(store.edl.videoClips.filter((c) => c.track === "V1").map((c) => c.mediaId));
    let sec = 0;
    for (const id of ids) if (!store.edl.transcripts?.[id]) sec += Number(state.mediaPool.get(id)?.durationSec) || 0;
    return sec / 60;
  }

  function open(preset = {}) {
    const core = AP();
    if (!core) {
      showToast("Studio is still loading. Try again in a second.");
      return null;
    }
    const sel = { goal: preset.goal || "short", tpl: null, voice: false, beat: true, brand: Boolean(host.brandKit?.active?.()) };
    const dlg = openModal({
      title: "⚡ Get top output",
      subtitle: "Four quick choices, then Studio does the edit. You see a preview and keep it with one click.",
      wide: true,
      className: "bv-top-modal",
      bodyHtml: `
        <div class="bv-top">
          <h4>1 · What are you making?</h4>
          <div class="bv-top-goals" data-top="goals"></div>
          <h4>2 · Your video</h4>
          <div class="bv-top-row"><span class="bv-top-video" data-top="video"></span><button type="button" class="btn" data-top="import">Import video…</button></div>
          <div class="bv-top-row"><input type="text" data-top="topic" maxlength="80" placeholder="What is it about? (optional, e.g. 3 tips to save money)" /></div>
          <h4>3 · Pick a look</h4>
          <div class="bv-top-tpls" data-top="tpls"></div>
          <h4>4 · Extras</h4>
          <div class="bv-top-opts">
            <label><input type="checkbox" data-top="brand" /> Use my brand kit (logo, colours, @handle)</label>
            <label><input type="checkbox" data-top="beat" checked /> Put the cuts on the music's beat</label>
            <label><input type="checkbox" data-top="voice" /> Add an AI voiceover (Hindi, Hinglish, English…)</label>
            <textarea data-top="script" hidden placeholder="Voiceover script. Hinglish works: 'Doston, aaj ka offer miss mat karna!'"></textarea>
          </div>
          <div class="bv-top-price" data-top="price"></div>
        </div>`,
      actions: [
        { label: "Cancel" },
        { label: "Make it", kind: "primary", id: "bvTopGo", onClick: () => { make(); return false; } }
      ]
    });
    const q = (s) => dlg.body.querySelector(`[data-top="${s}"]`);
    const goBtn = document.getElementById("bvTopGo");

    function renderGoals() {
      q("goals").innerHTML = core.GOALS.map((g) => `<button type="button" class="bv-top-card${g.id === sel.goal ? " on" : ""}" data-goal="${g.id}"><b>${g.icon} ${esc(g.label)}</b><small>${esc(g.aspect)} · ${g.maxSec ? `up to ${g.maxSec} s` : "any length"}</small></button>`).join("");
    }
    function renderTpls() {
      const ids = templatesForGoal(sel.goal, { available: (tplData()?.TEMPLATES || []).map((t) => t.id) });
      if (!sel.tpl || (sel.tpl !== "none" && !ids.includes(sel.tpl))) sel.tpl = ids[0] || "none";
      q("tpls").innerHTML = [
        ...ids.map((id) => findTpl(id)).filter(Boolean).map((t) => `<button type="button" class="bv-top-card${t.id === sel.tpl ? " on" : ""}" data-tpl="${t.id}"><b>${esc(t.name)}</b><small>${esc(t.does || "")}</small></button>`),
        `<button type="button" class="bv-top-card${sel.tpl === "none" ? " on" : ""}" data-tpl="none"><b>Just Autopilot</b><small>No template text, only the clean edit</small></button>`
      ].join("");
    }
    function renderVideo() {
      const g = core.goalById(sel.goal);
      const v1 = store.edl.videoClips.filter((c) => c.track === "V1");
      const el = q("video");
      if (v1.length) {
        el.textContent = `✓ ${v1.length} clip${v1.length === 1 ? "" : "s"} on the timeline (${v1[0].name || "video"}${v1.length > 1 ? "…" : ""})`;
        el.className = "bv-top-video ok";
      } else {
        el.textContent = g?.noClipNeeded ? "No video needed for a greeting (you can still add one)." : "Add the video you recorded.";
        el.className = "bv-top-video";
      }
    }
    function renderPrice() {
      const g = core.goalById(sel.goal);
      const ap = core.estimate(sel.goal, { hasTranscript: (host.ai?.timelineWords?.() || []).length > 0, transcriptMinutes: transcriptMinutes() });
      const script = q("script").value.trim();
      const voiceCredits = sel.voice && script ? scriptCost(script) : 0;
      const est = starterEstimate({ autopilotCredits: ap.credits, voiceCredits, beatSync: sel.beat, brand: sel.brand, template: sel.tpl !== "none" });
      const b = Number(host.walletClient?.wallet?.balance);
      q("price").textContent = `${est.text}${Number.isFinite(b) && est.credits ? ` You have ${b}.` : ""}`;
      const ready = hasVideo() || g?.noClipNeeded;
      goBtn.disabled = !ready;
      goBtn.textContent = est.credits ? `Make it (${est.credits} credit${est.credits === 1 ? "" : "s"})` : "Make it (free)";
      sel.credits = est.credits;
    }
    const renderAll = () => {
      renderGoals();
      renderTpls();
      renderVideo();
      renderPrice();
    };

    q("goals").addEventListener("click", (e) => {
      const b = e.target.closest("[data-goal]");
      if (!b) return;
      sel.goal = b.dataset.goal;
      renderAll();
    });
    q("tpls").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tpl]");
      if (!b) return;
      sel.tpl = b.dataset.tpl;
      renderTpls();
      renderPrice();
    });
    q("import").addEventListener("click", () => host.importLocalMedia());
    const brandBox = q("brand");
    brandBox.checked = sel.brand;
    brandBox.disabled = !host.brandKit || !host.brandKit.load || !host.brandKit.load().name && !host.brandKit.load().logoPath;
    if (brandBox.disabled) brandBox.parentElement.title = "Set up your brand kit first (Templates → Brand kit)";
    brandBox.addEventListener("change", () => { sel.brand = brandBox.checked; renderPrice(); });
    q("beat").addEventListener("change", (e) => { sel.beat = e.target.checked; renderPrice(); });
    q("voice").addEventListener("change", (e) => {
      sel.voice = e.target.checked;
      q("script").hidden = !sel.voice;
      renderPrice();
    });
    q("script").addEventListener("input", renderPrice);
    const unsub = store.subscribe?.(() => {
      if (!document.body.contains(dlg.body)) return unsub?.();
      renderVideo();
      renderPrice();
    });

    async function make() {
      const g = core.goalById(sel.goal);
      if (!hasVideo() && !g.noClipNeeded) return showToast("Import your video first.", "error");
      const b = Number(host.walletClient?.wallet?.balance);
      if (sel.credits && !host.ownAi?.atCost && Number.isFinite(b) && b < sel.credits) {
        showToast(`This needs about ${sel.credits} credits and you have ${b}. Untick the voiceover, or get Belvoid AI at cost (3 months or Lifetime) in AI & costs.`, "error");
        return;
      }
      goBtn.disabled = true;
      const topic = q("topic").value.trim();
      const script = q("script").value.trim();
      dlg.close();
      try {
        // 1) Template look (brand kit rides along inside the same Undo step when it's on).
        const tpl = sel.tpl !== "none" ? findTpl(sel.tpl) : null;
        if (tpl && host.templates?.applyTemplate) {
          const brandVals = sel.brand ? host.brandKit?.fieldDefaults?.(tpl) || {} : {};
          const raw = { ...brandVals };
          const key = topicFieldOf(tpl);
          if (topic && key) raw[key] = topic.slice(0, 60);
          const values = tplCore()?.fieldValues ? tplCore().fieldValues(tpl, raw) : raw;
          host.templates.applyTemplate(tpl, values);
        } else if (sel.brand) {
          await host.brandKit?.applyNow?.();
        }
        // 2) AI voiceover (price was shown; each part charged only if made).
        if (sel.voice && script && host.voiceover?.makeVoiceover) {
          showToast("Making your AI voiceover…");
          await host.voiceover.makeVoiceover(script, { startAt: 0 });
        }
        // 3) Beat sync waits for Autopilot's music, then runs after you press Apply.
        pendingBeat = sel.beat;
        // 4) Autopilot: transcript if needed -> plan -> preview -> you Apply (one Undo).
        await host.autopilot?.go?.(sel.goal, { topic });
      } catch (err) {
        showToast(`Get top output stopped: ${err?.message || err}`, "error");
      }
    }

    renderAll();
    return dlg;
  }

  registry.register({ id: "start.topOutput", title: "⚡ Get top output (guided, one click)", group: "AI", run: () => open(), keywords: "beginner start guided wizard autopilot template best result top output" });
  const api = { open };
  host.starter = api;
  if (window.__TAXTRON_DESKTOP__) window.__TAXTRON_DESKTOP__.starter = api;
  return api;
}
