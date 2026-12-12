/**
 * Belvoid Studio Web Lite — Belvoid Library (`edit/content-library.js`)
 *
 * The same shared library as the PC app, in the web editor: stickers, lower thirds, titles & text
 * animations, callouts, animated backgrounds, transition wipes and 3D objects.
 *  - Search /api/library (built-in starter items are always there, so it's never empty).
 *  - Nothing fits? "Make with AI" (sign-in, 2 credits, refunded if it fails): the server checks the
 *    library first, the AI designs it, it passes the safety + quality checks and is published for
 *    every creator. "Make it here (free)" designs it in the browser without AI.
 *  - + Add puts the item on the video at the playhead as a `belvoid_asset` overlay (one undo step).
 *    motion-graphics.js draws it from its spec with content-core.js, so preview and the in-browser
 *    MP4 export are the same frames.
 * Items are Belvoid Asset Specs: data checked by validateSpec, never code.
 */
(function (global) {
  "use strict";
  const doc = global.document;
  const bridge = () => global.BelvoidStudioBridge || null;
  const CC = () => global.BelvoidContentCore || null;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const KIND_ICON = { sticker: "★", lower_third: "▭", title: "T", callout: "◎", background: "▦", transition: "⇄", object3d: "◆" };

  const CSS = `
.bvw-lib-back{position:fixed;inset:0;z-index:9500;background:rgba(3,6,12,.72);display:flex;align-items:center;justify-content:center;padding:16px}
.bvw-lib{width:min(920px,100%);max-height:min(90vh,940px);display:flex;flex-direction:column;gap:10px;background:#0f141f;border:1px solid #26314a;border-radius:14px;padding:16px;color:#dbe4f3;font-size:13px;box-shadow:0 30px 80px rgba(0,0,0,.6)}
.bvw-lib h3{margin:0;font-size:16px;display:flex;align-items:center;gap:8px}
.bvw-lib h3 button{margin-left:auto}
.bvw-lib-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.bvw-lib-row input,.bvw-lib-row select,.bvw-lib textarea{padding:8px 10px;border-radius:8px;border:1px solid #2a3449;background:#0b0f18;color:#e7eefb;font:inherit}
.bvw-lib-row input[type=search]{flex:1;min-width:160px}
.bvw-lib-kind{font:inherit;font-size:12px;padding:4px 10px;border-radius:999px;border:1px solid #2a3449;background:none;color:#9aa6bd;cursor:pointer}
.bvw-lib-kind.on{background:#1f3a3a;border-color:#38d6c4;color:#dffaf6}
.bvw-lib-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;overflow:auto;min-height:140px}
.bvw-lib-card{position:relative;border:1px solid #212a3d;border-radius:10px;overflow:hidden;background:#121826;cursor:pointer;padding:0;color:inherit;font:inherit;text-align:left}
.bvw-lib-card:hover,.bvw-lib-card.sel{border-color:#38d6c4}
.bvw-lib-card canvas{display:block;width:100%;aspect-ratio:16/10;background:repeating-conic-gradient(#1a2130 0% 25%,#141a26 0% 50%) 50%/16px 16px}
.bvw-lib-card .t{display:block;padding:5px 7px;font-size:11px;color:#c8d3e6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bvw-lib-badge{position:absolute;left:6px;top:6px;font-size:10px;border-radius:999px;padding:1px 7px;background:rgba(9,14,24,.85);color:#9fe8de;border:1px solid rgba(56,214,196,.4)}
.bvw-lib-badge.pro{color:#ffd27a;border-color:rgba(245,165,36,.6)}
.bvw-lib-note{font-size:11.5px;color:#8d9ab3;line-height:1.45}
.bvw-lib-make{border:1px dashed #3a4a66;border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:6px;background:#0d1320}
.bvw-lib-fill{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:10px;border:1px solid #2f3b55;border-radius:10px;padding:10px;background:#0d1320}
.bvw-lib-fill canvas{width:100%;border-radius:8px;background:repeating-conic-gradient(#1a2130 0% 25%,#141a26 0% 50%) 50%/16px 16px}
.bvw-lib-fill label{display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:#9aa6bd;margin-bottom:6px}
.bvw-lib .btn-s{font:inherit;font-size:12px;padding:6px 12px;border-radius:8px;border:1px solid #2f3b55;background:#18202f;color:#dbe4f3;cursor:pointer}
.bvw-lib .btn-s.pri{background:#38d6c4;border-color:#38d6c4;color:#04201c;font-weight:700}
.bvw-lib .btn-s:disabled{opacity:.5;cursor:default}
@media (max-width:640px){.bvw-lib-fill{grid-template-columns:1fr}}
`;

  const ui = { q: "", kind: "", items: [], busy: false, note: "", error: "", make: false, fill: null, back: null, raf: 0 };

  function toast(msg, kind) {
    const b = bridge();
    if (b && b.toast) b.toast(msg, kind);
  }
  function apiBase() {
    const b = bridge();
    return (b && b.apiBase) || "/api";
  }
  async function call(action, { method = "POST", body = null, query = {}, auth = false } = {}) {
    const b = bridge();
    const headers = auth && b && b.getAuthHeaders ? await b.getAuthHeaders() : { "Content-Type": "application/json" };
    if (auth === true && !headers.Authorization) throw Object.assign(new Error("Sign in first (top right). New accounts get 30 free credits."), { status: 401 });
    const qs = new URLSearchParams(Object.assign({ action }, query)).toString();
    let res;
    try {
      res = await fetch(`${apiBase()}/library?${qs}`, { method, headers, body: method === "POST" ? JSON.stringify(Object.assign({ action }, body || {})) : undefined });
    } catch (e) {
      throw Object.assign(new Error("You seem to be offline. Showing the built-in library."), { offline: true });
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || `The library answered ${res.status}.`), { status: res.status });
    return data;
  }

  // The web editor has no brand-kit logo: leave out items that need one.
  // Items with a logo slot need the brand kit's logo (🎨 Brand kit); without one they're left out.
  const usable = (it) => it && it.spec && (Boolean(global.BelvoidBrandKitWeb && global.BelvoidBrandKitWeb.logoImage) || !(it.spec.layers || []).some((l) => l.type === "image"));

  async function search() {
    const C = CC();
    ui.busy = true;
    ui.error = "";
    ui.note = "";
    render();
    try {
      const data = await call("search", { method: "GET", query: { q: ui.q, kind: ui.kind, limit: "48" } });
      ui.items = (data.items || [])
        .map((it) => {
          const v = C.validateSpec(it.spec);
          return v.ok ? Object.assign({}, it, { spec: Object.assign(v.spec, { preview: Boolean(it.spec && it.spec.preview) }) }) : null;
        })
        .filter(usable);
    } catch (err) {
      ui.items = C.rankItems(C.starterCatalog(), ui.q, { kind: ui.kind }).filter(usable);
      ui.note = err.offline ? err.message : String(err.message || err);
    }
    ui.busy = false;
    ui.make = !ui.items.length && Boolean(ui.q);
    render();
  }

  async function make(how) {
    const C = CC();
    const back = ui.back;
    const prompt = ((back.querySelector('[data-l="prompt"]') || {}).value || ui.q || "").trim();
    const kind = (back.querySelector('[data-l="mkind"]') || {}).value || ui.kind || "";
    if (prompt.length < 3) {
      toast("Describe what you want, for example: Diwali sale sticker with 50% OFF.", "error");
      return;
    }
    ui.busy = true;
    ui.error = "";
    render();
    try {
      let item;
      if (how === "local") {
        const spec = C.proceduralFromPrompt(prompt, kind, Date.now() % 97);
        item = { id: `local_${C.specHash(spec)}`, kind: spec.kind, title: spec.title, tags: spec.tags, source: "local", spec };
      } else {
        const data = await call("generate", { body: { prompt, kind }, auth: true });
        item = data.item;
        toast(data.hit ? `Found "${item.title}" in the library (free).` : `AI made "${item.title}" (${data.billing === "at_cost" && data.cost ? `real cost ₹${Number(data.cost.inr || 0).toFixed(2)}, zero markup` : `${data.creditsCharged} credits`}). It's now in the Belvoid Library for everyone.`);
      }
      const v = C.validateSpec(item.spec);
      if (!v.ok) throw new Error("That design could not be read.");
      item.spec = v.spec;
      ui.items = [item].concat(ui.items.filter((x) => x.id !== item.id));
      ui.make = false;
      openFill(item);
    } catch (err) {
      ui.error = err.status === 402 ? `${err.message} Unlock AI at real prices on belvoid.com/pricing, or press "Make it here (free)".` : String(err.message || err);
    }
    ui.busy = false;
    render();
  }

  function placeLabel(spec) {
    return { full: "full screen", lower: "lower third of the screen", top: "top of the screen", corner: "corner", center: "middle" }[spec.place] || "middle";
  }

  async function add(item, values) {
    const b = bridge();
    if (!b || !b.hasClips()) {
      toast("Add a video first, then add library items on top.", "error");
      return;
    }
    let spec = item.spec;
    if (spec.preview) {
      try {
        const data = await call("use", { body: { id: item.id }, auth: true });
        spec = CC().validateSpec(data.item.spec).spec;
      } catch (err) {
        toast(`Couldn't unlock this Pro item: ${err.message || err}`, "error");
        return;
      }
    } else if (!/^(starter_|local_)/.test(item.id)) call("use", { body: { id: item.id } }).catch(() => {});
    const dur = b.getDuration();
    let start = Math.max(0, Math.min(b.getCurrentTime(), Math.max(0, dur - 0.5)));
    if (spec.kind === "background") start = 0;
    const len = spec.kind === "background" ? Math.max(0.5, dur) : spec.dur;
    const end = Math.min(dur, start + len);
    const r = b.addOverlays([{ type: "belvoid_asset", startSec: start, endSec: end, title: spec.title, accentColor: "#38d6c4", asset: { id: item.id, spec, values: values || {} } }]);
    if (r && r.applied) {
      toast(`"${spec.title}" added (${placeLabel(spec)}). Undo with Ctrl+Z.`);
      b.seek(start + Math.min(spec.dur * 0.6, 1.2));
      close();
    }
  }

  // ---------------------------------------------------------------- UI
  function drawThumb(cv, it, t) {
    const C = CC();
    const s = it.spec;
    const ctx = cv.getContext("2d");
    ctx.clearRect(0, 0, cv.width, cv.height);
    const k = Math.min(cv.width / s.w, cv.height / s.h) * (s.place === "full" ? 1 : 0.92);
    ctx.save();
    ctx.translate((cv.width - s.w * k) / 2, (cv.height - s.h * k) / 2);
    if (s.kind === "transition") {
      ctx.fillStyle = "#2b3a55";
      ctx.fillRect(0, 0, s.w * k, s.h * k);
    }
    const logo = global.BelvoidBrandKitWeb && global.BelvoidBrandKitWeb.logoImage;
    C.drawSpec(ctx, s, t, s.w * k, s.h * k, { values: (ui.fill && ui.fill.item === it && ui.fill.values) || {}, images: logo ? { logo } : {} });
    ctx.restore();
  }
  const thumbT = (s) => (s.kind === "transition" ? s.dur * 0.42 : Math.min(s.dur * 0.6, 1.4));

  function openFill(item) {
    ui.fill = { item, values: Object.fromEntries((item.spec.fields || []).map((f) => [f.key, f.def])) };
    render();
  }

  function render() {
    const C = CC();
    const back = ui.back;
    if (!back || !C) return;
    cancelAnimationFrame(ui.raf);
    const kinds = [["", "All"]].concat(C.KIND_IDS.map((k) => [k, C.KINDS[k].label]));
    const f = ui.fill;
    back.querySelector(".bvw-lib-body").innerHTML = `
      <div class="bvw-lib-row">
        <input type="search" data-l="q" placeholder="Search: diwali sticker, name lower third, 3d coin…" value="${esc(ui.q)}" />
        <button type="button" class="btn-s" data-l="go">Search</button>
        <button type="button" class="btn-s" data-l="open-make">✨ Make with AI</button>
      </div>
      <div class="bvw-lib-row">${kinds.map(([k, l]) => `<button type="button" class="bvw-lib-kind${ui.kind === k ? " on" : ""}" data-kind="${k}">${k ? `${KIND_ICON[k]} ` : ""}${esc(l)}</button>`).join("")}</div>
      ${
        f
          ? `<div class="bvw-lib-fill"><canvas data-l="big" width="640" height="360"></canvas><div>
              <b>${esc(f.item.title)}</b>
              <div class="bvw-lib-note" style="margin:4px 0 8px">${C.isAnimated(f.item.spec) ? `Animated, ${f.item.spec.dur}s.` : "Still graphic."} Goes in the ${placeLabel(f.item.spec)}. ${f.item.spec.preview ? "Pro: 1 credit, once." : "Free."}</div>
              ${(f.item.spec.fields || []).map((fl) => `<label>${esc(fl.label)}<input data-field="${esc(fl.key)}" maxlength="${fl.max}" value="${esc(f.values[fl.key] || "")}" /></label>`).join("")}
              <div class="bvw-lib-row"><button type="button" class="btn-s pri" data-l="add">+ Add to video</button><button type="button" class="btn-s" data-l="unfill">Back</button>${/^(starter_|local_)/.test(f.item.id) ? "" : `<button type="button" class="btn-s" data-l="report">Report</button>`}</div>
            </div></div>`
          : ""
      }
      ${
        ui.make
          ? `<div class="bvw-lib-make"><b>${ui.items.length ? "Make something new" : `Nothing for "${esc(ui.q)}" yet. Make it!`}</b>
              <textarea data-l="prompt" rows="2" placeholder="Describe it: colours, words, style">${esc(ui.q)}</textarea>
              <div class="bvw-lib-row"><select data-l="mkind"><option value="">Any kind</option>${C.KIND_IDS.map((k) => `<option value="${k}"${ui.kind === k ? " selected" : ""}>${esc(C.KINDS[k].label)}</option>`).join("")}</select>
              <button type="button" class="btn-s pri" data-l="make"${ui.busy ? " disabled" : ""}>✨ Make with AI · 2 credits</button>
              <button type="button" class="btn-s" data-l="local"${ui.busy ? " disabled" : ""}>Make it here (free)</button></div>
              <div class="bvw-lib-note">AI checks the library first (free if it's already there). New designs are shared in the Belvoid Library for every creator. Credits are refunded if it fails.</div></div>`
          : ""
      }
      ${ui.busy ? `<div class="bvw-lib-note">Working…</div>` : ""}
      ${ui.error ? `<div class="bvw-lib-note" style="color:#fca5a5">${esc(ui.error)}</div>` : ""}
      ${ui.note ? `<div class="bvw-lib-note">${esc(ui.note)}</div>` : ""}
      <div class="bvw-lib-grid">${ui.items
        .map(
          (it, i) => `<button type="button" class="bvw-lib-card${f && f.item === it ? " sel" : ""}" data-i="${i}" title="${esc(it.title)}"><canvas width="240" height="150"></canvas>
            ${it.spec.preview ? `<span class="bvw-lib-badge pro">PRO</span>` : ["ai", "seed", "byok"].includes(it.source) ? `<span class="bvw-lib-badge">AI</span>` : ""}
            <span class="t">${KIND_ICON[it.kind] || ""} ${esc(it.title)}</span></button>`
        )
        .join("")}</div>`;
    const body = back.querySelector(".bvw-lib-body");
    body.querySelectorAll(".bvw-lib-card").forEach((card) => {
      const it = ui.items[Number(card.dataset.i)];
      const cv = card.querySelector("canvas");
      drawThumb(cv, it, thumbT(it.spec));
      let raf = 0;
      card.addEventListener("mouseenter", () => {
        const t0 = performance.now();
        const tick = () => {
          drawThumb(cv, it, ((performance.now() - t0) / 1000) % Math.max(0.3, it.spec.dur));
          raf = requestAnimationFrame(tick);
        };
        if (CC().isAnimated(it.spec)) raf = requestAnimationFrame(tick);
      });
      card.addEventListener("mouseleave", () => {
        cancelAnimationFrame(raf);
        drawThumb(cv, it, thumbT(it.spec));
      });
      card.addEventListener("click", () => openFill(it));
    });
    const q = body.querySelector('[data-l="q"]');
    const go = () => {
      ui.q = q.value.trim();
      ui.fill = null;
      search();
    };
    q.addEventListener("keydown", (e) => e.key === "Enter" && go());
    body.querySelector('[data-l="go"]').addEventListener("click", go);
    body.querySelector('[data-l="open-make"]').addEventListener("click", () => {
      ui.make = true;
      ui.q = q.value.trim();
      render();
    });
    body.querySelectorAll("[data-kind]").forEach((b) => b.addEventListener("click", () => ((ui.kind = b.dataset.kind), go())));
    const mk = body.querySelector('[data-l="make"]');
    if (mk) mk.addEventListener("click", () => make("ai"));
    const lc = body.querySelector('[data-l="local"]');
    if (lc) lc.addEventListener("click", () => make("local"));
    if (f) {
      const big = body.querySelector('[data-l="big"]');
      const t0 = performance.now();
      const tick = () => {
        if (!big.isConnected) return;
        const s = f.item.spec;
        const t = CC().isAnimated(s) ? ((performance.now() - t0) / 1000) % (s.dur + 0.6) : s.dur * 0.6;
        drawThumb(big, f.item, s.loop ? t : Math.min(t, s.dur));
        ui.raf = requestAnimationFrame(tick);
      };
      tick();
      body.querySelectorAll("[data-field]").forEach((inp) => inp.addEventListener("input", () => (f.values[inp.dataset.field] = inp.value)));
      body.querySelector('[data-l="add"]').addEventListener("click", () => add(f.item, Object.assign({}, f.values)));
      body.querySelector('[data-l="unfill"]').addEventListener("click", () => ((ui.fill = null), render()));
      const rep = body.querySelector('[data-l="report"]');
      if (rep) rep.addEventListener("click", () => call("report", { auth: "optional", body: { id: f.item.id, reason: "reported from web" } }).then(() => toast("Thanks. The Belvoid team will look at this item.")).catch(() => {}));
    }
  }

  function close() {
    cancelAnimationFrame(ui.raf);
    if (ui.back) ui.back.remove();
    ui.back = null;
  }

  function open(q) {
    if (!CC()) return;
    if (!doc.getElementById("bvwLibCss")) {
      const st = doc.createElement("style");
      st.id = "bvwLibCss";
      st.textContent = CSS;
      doc.head.appendChild(st);
    }
    close();
    const back = doc.createElement("div");
    back.className = "bvw-lib-back";
    back.innerHTML = `<div class="bvw-lib" role="dialog" aria-label="Belvoid Library"><h3>✨ Belvoid Library <span class="bvw-lib-note">stickers, titles, lower thirds, backgrounds, transitions, 3D</span><button type="button" class="btn-s" data-l="close">Close</button></h3><div class="bvw-lib-body" style="display:flex;flex-direction:column;gap:10px;min-height:0;overflow:auto"></div></div>`;
    back.addEventListener("click", (e) => e.target === back && close());
    back.querySelector('[data-l="close"]').addEventListener("click", close);
    doc.body.appendChild(back);
    ui.back = back;
    ui.q = q || "";
    ui.fill = null;
    ui.make = false;
    search();
  }

  function addButton() {
    const group = doc.querySelector("#tab-overlays .overlay-add-group");
    if (!group || doc.getElementById("bvwLibraryBtn")) return;
    const btn = doc.createElement("button");
    btn.type = "button";
    btn.id = "bvwLibraryBtn";
    btn.className = "btn-chip";
    btn.textContent = "✨ Library";
    btn.title = "Belvoid Library: stickers, titles, lower thirds, backgrounds, transitions and 3D. AI makes anything that's missing.";
    btn.addEventListener("click", () => open(""));
    group.insertBefore(btn, group.firstChild);
  }

  function init() {
    addButton();
    global.BelvoidLibrary = { open, search: (q) => ((ui.q = q), search()), add, get items() { return ui.items; } };
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init);
  else init();
})(typeof window !== "undefined" ? window : globalThis);
