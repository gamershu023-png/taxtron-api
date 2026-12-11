/**
 * Belvoid Studio Web Lite — Web media (`edit/media-finder.js`)
 *
 * "Find free photos online" for the web editor, layered on studio-app.js through
 * window.BelvoidStudioBridge (addBroll / getBrolls / getAuthHeaders), so every change is one
 * normal undo step and exports exactly like the existing stock B-roll.
 *  - Search free-to-use photos (server /api/media-search: Pexels, Pixabay, Openverse, Wikimedia;
 *    keys stay on the server). Each result shows its licence in plain words and who made it.
 *  - + Add puts it at the playhead as a full-screen picture with a gentle zoom.
 *  - Ideas from your captions (free), Paste a link (signed-in, checked by the server's SSRF guard),
 *    Copy credits for the description.
 * Video clips and music from the web are in the PC app (the web editor's B-roll layer is pictures).
 */
(function (global) {
  "use strict";
  const doc = global.document;
  const bridge = () => global.BelvoidStudioBridge || null;
  const MF = () => global.BelvoidMediaFinder || null;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const CSS = `
.bvw-mf-back{position:fixed;inset:0;z-index:9500;background:rgba(3,6,12,.72);display:flex;align-items:center;justify-content:center;padding:16px}
.bvw-mf{width:min(860px,100%);max-height:min(88vh,900px);display:flex;flex-direction:column;gap:10px;background:#0f141f;border:1px solid #26314a;border-radius:14px;padding:16px;color:#dbe4f3;font-size:13px;box-shadow:0 30px 80px rgba(0,0,0,.6)}
.bvw-mf h3{margin:0;font-size:16px;display:flex;align-items:center;gap:8px}
.bvw-mf h3 button{margin-left:auto}
.bvw-mf-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.bvw-mf-row input{flex:1;min-width:160px;padding:8px 10px;border-radius:8px;border:1px solid #2a3449;background:#0b0f18;color:#e7eefb;font:inherit}
.bvw-mf-note{font-size:11.5px;color:#8d9ab3;line-height:1.45}
.bvw-mf-ideas button{font:inherit;font-size:11.5px;padding:3px 9px;border-radius:999px;border:1px dashed #3a4a66;background:none;color:#c8d3e6;cursor:pointer}
.bvw-mf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;overflow:auto;min-height:120px}
.bvw-mf-card{position:relative;border:1px solid #212a3d;border-radius:10px;overflow:hidden;background:#121826}
.bvw-mf-card .th{aspect-ratio:3/4;background:#151c2a center/cover no-repeat}
.bvw-mf-card .lic{position:absolute;left:6px;top:6px;font-size:10px;border-radius:5px;padding:1px 6px;background:rgba(10,60,50,.88);color:#bff5ea}
.bvw-mf-card .lic.credit{background:rgba(90,70,10,.9);color:#ffe7a6}
.bvw-mf-card .meta{padding:5px 7px;font-size:10.5px;color:#9aa6bd;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bvw-mf-card .add{position:absolute;right:6px;bottom:30px}
.bvw-mf-foot{display:flex;gap:8px;align-items:center;flex-wrap:wrap;border-top:1px solid #212a3d;padding-top:10px}
.bvw-mf .btn-s{font:inherit;font-size:12px;padding:6px 12px;border-radius:8px;border:1px solid #2f3b55;background:#18202f;color:#dbe4f3;cursor:pointer}
.bvw-mf .btn-s.pri{background:#38d6c4;border-color:#38d6c4;color:#04201c;font-weight:700}
.bvw-mf .btn-s:disabled{opacity:.5;cursor:default}
`;

  const ui = { q: "", results: [], busy: false, note: "", page: 1, back: null };

  function toast(msg, kind) {
    const b = bridge();
    if (b && b.toast) b.toast(msg, kind);
  }

  async function post(path, body, auth) {
    const b = bridge();
    const base = (b && b.apiBase) || "/api";
    const headers = auth && b && b.getAuthHeaders ? await b.getAuthHeaders() : { "Content-Type": "application/json" };
    const res = await fetch(`${base}${path}`, { method: "POST", headers, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || `The server answered ${res.status}.`), { status: res.status });
    return data;
  }

  function ideas() {
    const b = bridge();
    const core = MF();
    if (!b || !core || !b.getCaptions) return [];
    const words = [];
    for (const c of b.getCaptions() || []) {
      const parts = String(c.text || "").split(/\s+/).filter(Boolean);
      const s = Number(c.startSec) || 0;
      const e = Number(c.endSec) || s + 1;
      parts.forEach((t, i) => words.push({ t, ts: s + ((e - s) * i) / parts.length, te: s + ((e - s) * (i + 1)) / parts.length }));
    }
    return core.brollMoments(words, { maxCount: 6, everySec: 3, hookSec: 1 }).map((m) => m.query).filter(Boolean);
  }

  function creditsText() {
    const b = bridge();
    const lines = (b && b.getBrolls ? b.getBrolls() : []).filter((x) => x.credit && x.creditRequired).map((x) => `${x.credit}${x.sourcePageUrl ? ` - ${x.sourcePageUrl}` : ""}`);
    return lines.length ? `Credits:\n${[...new Set(lines)].join("\n")}` : "";
  }

  function render() {
    if (!ui.back) return;
    const box = ui.back.querySelector(".bvw-mf");
    const id = ideas();
    const credits = creditsText();
    box.innerHTML = `
      <h3>🌐 Free photos from the web <button type="button" class="btn-s" data-mf="close" aria-label="Close">✕</button></h3>
      <div class="bvw-mf-row"><input type="search" data-mf="q" value="${esc(ui.q)}" placeholder="What do you need? e.g. chai, mumbai rain, office team" aria-label="Search free photos"><button type="button" class="btn-s pri" data-mf="go">${ui.busy ? "Searching…" : "Search"}</button></div>
      ${id.length ? `<div class="bvw-mf-row bvw-mf-ideas"><span class="bvw-mf-note">Ideas from your captions:</span>${id.map((q) => `<button type="button" data-mf-idea="${esc(q)}">${esc(q)}</button>`).join("")}</div>` : ""}
      <div class="bvw-mf-note">${esc(ui.note || "Free to use in your videos, even for business. \"Free\" needs no credit; \"Credit\" means put the name in your description (Copy credits does it).")}</div>
      <div class="bvw-mf-grid">${ui.results
        .map((r, i) => {
          const need = r.license && r.license.attributionRequired;
          return `<div class="bvw-mf-card" title="${esc(r.credit)}"><div class="th" style="background-image:url('${esc(r.thumbUrl || r.downloadUrl).replace(/'/g, "%27")}')"></div><span class="lic${need ? " credit" : ""}">${need ? "Credit" : "Free"}</span><button type="button" class="btn-s pri add" data-mf-add="${i}">+ Add</button><div class="meta">${esc(r.creator || r.title)} · ${esc(r.sourceLabel)}</div></div>`;
        })
        .join("")}</div>
      ${ui.results.length >= 12 ? `<div><button type="button" class="btn-s" data-mf="more">More</button></div>` : ""}
      <div class="bvw-mf-foot">
        <div class="bvw-mf-row" style="flex:1"><input type="url" data-mf="link" placeholder="Or paste a link to a picture or web page (https://…)" aria-label="Paste a link"><button type="button" class="btn-s" data-mf="link-go">Add link</button></div>
        <button type="button" class="btn-s" data-mf="credits" ${credits ? "" : "disabled"}>Copy credits</button>
      </div>
      <div class="bvw-mf-note">Only use pictures you made or may use. Photos from Google or Instagram usually belong to someone else. Video clips and music from the web: in Belvoid Studio for PC.</div>`;
  }

  async function search(more) {
    const core = MF();
    const input = ui.back && ui.back.querySelector('[data-mf="q"]');
    const q = String((input && input.value) || ui.q).trim();
    if (!q || ui.busy || !core) return;
    ui.q = q;
    ui.busy = true;
    ui.page = more ? ui.page + 1 : 1;
    ui.note = "";
    render();
    try {
      const b = bridge();
      const out = await core.searchWeb((url, body) => post(url.replace(/^.*\/api/, ""), body, false), "/api", { q, kind: "image", aspect: (b && b.getAspect && b.getAspect()) || "9:16", page: ui.page, perPage: 18 });
      const list = out.results || [];
      ui.results = more ? ui.results.concat(list.filter((r) => !ui.results.some((x) => x.id === r.id))) : list;
      if (!ui.results.length) ui.note = `Nothing found for "${q}". Try simpler English words.`;
    } catch (err) {
      ui.note = String((err && err.message) || err);
    } finally {
      ui.busy = false;
      render();
    }
  }

  function add(r) {
    const b = bridge();
    if (!b) return;
    if (!b.hasClips()) {
      toast("Add your video first, then add pictures on top of it.", "error");
      return;
    }
    const out = b.addBroll({ url: r.downloadUrl, title: r.title, source: r.source, credit: r.credit, creditRequired: Boolean(r.license && r.license.attributionRequired), sourcePageUrl: r.sourcePageUrl, durationSec: 3 });
    if (out && out.applied) toast(`Picture added at ${out.startSec.toFixed(1)} s for 3 s. Drag it on the timeline to move it.`, "gold");
    else toast((out && out.error) || "Couldn't add that picture.", "error");
    render();
  }

  async function addLink() {
    const input = ui.back && ui.back.querySelector('[data-mf="link"]');
    const url = String((input && input.value) || "").trim();
    if (!/^https:\/\//i.test(url)) {
      toast("Paste a full link that starts with https://", "error");
      return;
    }
    try {
      const r = await post((MF() && MF().RESOLVE_PATH) || "/media-resolve", { url }, true);
      if (r.kind !== "image") {
        toast("That link is a video or music file. Those work in Belvoid Studio for PC; the web editor takes pictures.", "error");
        return;
      }
      let host = "the web";
      try {
        host = new URL(url).hostname.replace(/^www\./, "");
      } catch (e) {
        host = "the web";
      }
      add({ downloadUrl: r.url, title: r.pageTitle || host, source: "link", credit: `From ${host}`, license: { attributionRequired: true }, sourcePageUrl: r.pageUrl || url });
      if (input) input.value = "";
    } catch (err) {
      toast(err.status === 401 ? "Sign in to add pictures from a link." : String((err && err.message) || err), "error");
    }
  }

  function open(q) {
    if (!doc.getElementById("bvwMfCss")) {
      const st = doc.createElement("style");
      st.id = "bvwMfCss";
      st.textContent = CSS;
      doc.head.appendChild(st);
    }
    if (ui.back) ui.back.remove();
    const back = doc.createElement("div");
    back.className = "bvw-mf-back";
    back.innerHTML = `<div class="bvw-mf" role="dialog" aria-modal="true" aria-label="Free photos from the web"></div>`;
    doc.body.appendChild(back);
    ui.back = back;
    if (q) ui.q = q;
    render();
    const close = () => {
      back.remove();
      ui.back = null;
      doc.removeEventListener("keydown", onKey, true);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        close();
      } else if (e.key === "Enter" && e.target.matches && e.target.matches('[data-mf="q"]')) search(false);
      else if (e.key === "Enter" && e.target.matches && e.target.matches('[data-mf="link"]')) addLink();
      if (e.target.closest && e.target.closest(".bvw-mf")) e.stopPropagation(); // typing must not trigger editor shortcuts
    };
    doc.addEventListener("keydown", onKey, true);
    back.addEventListener("mousedown", (e) => {
      if (e.target === back) close();
    });
    back.addEventListener("click", (e) => {
      const t = e.target.closest("[data-mf],[data-mf-add],[data-mf-idea]");
      if (!t) return;
      if (t.dataset.mfAdd !== undefined) return add(ui.results[Number(t.dataset.mfAdd)]);
      if (t.dataset.mfIdea) {
        ui.q = t.dataset.mfIdea;
        render();
        return search(false);
      }
      const a = t.dataset.mf;
      if (a === "close") close();
      else if (a === "go") search(false);
      else if (a === "more") search(true);
      else if (a === "link-go") addLink();
      else if (a === "credits") {
        const text = creditsText();
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast("Credits copied. Paste them into your video description.", "gold"), () => toast(text));
      }
    });
    if (ui.q && !ui.results.length) search(false);
    setTimeout(() => {
      const i = back.querySelector('[data-mf="q"]');
      if (i) i.focus();
    }, 30);
  }

  function addButton() {
    const row = doc.getElementById("autoPlaceStockBrollBtn");
    if (!row || doc.getElementById("bvwWebMediaBtn")) return;
    const btn = doc.createElement("button");
    btn.type = "button";
    btn.id = "bvwWebMediaBtn";
    btn.className = "btn btn-ghost compact-btn full-width";
    btn.textContent = "🌐 Find free photos online";
    btn.title = "Search free-to-use photos from Pexels, Pixabay, Openverse and Wikimedia";
    btn.style.marginTop = "6px";
    btn.addEventListener("click", () => {
      const p = doc.getElementById("aiBrollPrompt");
      open(p && p.value.trim() ? p.value.trim() : "");
    });
    row.parentElement.after(btn);
  }

  function init() {
    addButton();
    global.BelvoidWebMedia = { open, search, creditsText };
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init);
  else init();
})(typeof window !== "undefined" ? window : globalThis);
