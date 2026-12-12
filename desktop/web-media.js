/**
 * Belvoid Studio — Web media (`desktop/web-media.js`)
 *
 * "Use pictures, videos and music from the internet" for beginners:
 *  - Web tab in the left dock: search free-to-use photos, video clips and music (server
 *    /api/media-search: Pexels, Pixabay, Openverse, Wikimedia; keys stay on the server). Every card
 *    shows the licence in plain words and who made it. "+ Add" downloads it to this PC (Rust
 *    `download_web_media`, with the private-network guard and real file-type check), adds it to
 *    Media and puts it on the timeline at the playhead (pictures/clips on a free overlay track,
 *    music on A3 under the whole video).
 *  - "Ideas from your video": search words picked from the transcript (free).
 *  - Paste a link: a direct file link or a web page (its main picture/video). A rights note says
 *    the user must be allowed to use it.
 *  - Credits are kept on the project (edl.webCredits); "Copy credits" gives a description block.
 *  - Copilot / Autopilot: `host.webMedia.resolvers` fill add_broll / add_music / add_sticker steps
 *    with real media before preview, so plans no longer skip them.
 */

import { AI_API_BASE } from "./firebase-wallet.js";
import { isTauriRuntime, downloadWebMedia, saveCachedAsset } from "./tauri-bridge.js";
import { STICKERS, drawSticker } from "./effects-browser.js";

const MF = () => globalThis.BelvoidMediaFinder;
const KIND_LABEL = { image: "Photos", video: "Videos", audio: "Music" };

const CSS = `
#dock-web{display:none;flex-direction:column;gap:8px;min-height:0}
#dock-web.active{display:flex}
.bv-wm-search{display:flex;gap:5px}
.bv-wm-search input{flex:1;min-width:0;font-size:12px}
.bv-wm-kinds{display:flex;gap:4px;flex-wrap:wrap}
.bv-wm-kind{font:inherit;font-size:11px;padding:3px 9px;border-radius:999px;border:1px solid var(--border,#2a3449);background:none;color:var(--text-muted,#9aa6bd);cursor:pointer}
.bv-wm-kind.on{background:#1f3a3a;border-color:#38d6c4;color:#dffaf6}
.bv-wm-ideas{display:flex;gap:4px;flex-wrap:wrap;align-items:center;font-size:10.5px;color:var(--text-muted,#9aa6bd)}
.bv-wm-idea{font:inherit;font-size:10.5px;padding:2px 8px;border-radius:999px;border:1px dashed #3a4a66;background:none;color:#c8d3e6;cursor:pointer}
.bv-wm-note{font-size:10.5px;color:var(--text-muted,#9aa6bd);line-height:1.4}
.bv-wm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:6px;overflow:auto;min-height:60px;align-content:start}
.bv-wm-card{position:relative;display:flex;flex-direction:column;border:1px solid var(--border,#212a3d);border-radius:8px;overflow:hidden;background:#0f141f}
.bv-wm-thumb{position:relative;aspect-ratio:1/1;background:#151c2a center/cover no-repeat;display:flex;align-items:center;justify-content:center;color:#6f7d96;font-size:22px}
.bv-wm-thumb video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.bv-wm-dur{position:absolute;right:4px;bottom:4px;font-size:10px;background:rgba(0,0,0,.65);color:#fff;border-radius:4px;padding:1px 4px}
.bv-wm-lic{position:absolute;left:4px;top:4px;font-size:9.5px;border-radius:4px;padding:1px 5px;background:rgba(10,60,50,.85);color:#bff5ea}
.bv-wm-lic.credit{background:rgba(90,70,10,.88);color:#ffe7a6}
.bv-wm-meta{padding:4px 6px;font-size:10px;color:#9aa6bd;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bv-wm-add{position:absolute;right:4px;top:4px;opacity:0;transition:opacity .12s}
.bv-wm-card:hover .bv-wm-add,.bv-wm-card:focus-within .bv-wm-add,.bv-wm-card.busy .bv-wm-add{opacity:1}
.bv-wm-card.busy{opacity:.7}
.bv-wm-audio{padding:6px;display:flex;flex-direction:column;gap:4px}
.bv-wm-audio b{font-size:11px;color:#dbe4f3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bv-wm-audio .bv-wm-row{display:flex;gap:4px}
.bv-wm-link{display:flex;flex-direction:column;gap:4px;border-top:1px solid var(--border,#212a3d);padding-top:8px}
.bv-wm-link .bv-wm-search input{font-size:11px}
.bv-wm-foot{display:flex;gap:5px;align-items:center;flex-wrap:wrap}
.bv-wm-grid.audio{grid-template-columns:1fr}
`;

export function installWebMedia(host, registry) {
  const { store, state, showToast, escapeHtml: esc, walletClient } = host;
  if (!document.getElementById("bvWebMediaCss")) {
    const st = document.createElement("style");
    st.id = "bvWebMediaCss";
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  const ui = { kind: "image", q: "", results: [], notices: [], busy: false, error: "", sources: null, page: 1 };
  const pane = document.getElementById("dock-web");

  // ---------------------------------------------------------------- network
  async function bearer() {
    try {
      return await walletClient?.getBearerToken?.(false);
    } catch {
      return null;
    }
  }
  async function postJson(url, body, { auth = false, timeoutMs = 20000 } = {}) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), timeoutMs);
    try {
      const headers = { "Content-Type": "application/json" };
      if (auth) {
        const tok = await bearer();
        if (!tok) throw Object.assign(new Error("Sign in to use this."), { status: 401 });
        headers.Authorization = `Bearer ${tok}`;
      }
      const res = await fetch(url, { method: "POST", headers, body: JSON.stringify(body), signal: ctl.signal });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw Object.assign(new Error(data.error || `The server answered ${res.status}.`), { status: res.status, data });
      return data;
    } catch (err) {
      if (err?.name === "AbortError") throw new Error("The search took too long. Check your internet and try again.");
      if (err instanceof TypeError) throw new Error("You seem to be offline. Web media needs the internet.");
      throw err;
    } finally {
      clearTimeout(t);
    }
  }
  const fetchJson = (url, body) => postJson(url, body);

  async function search({ q = "", scene = "", kind = "image", page = 1, perPage = 18 } = {}) {
    const core = MF();
    if (!core) throw new Error("Web media is still loading.");
    return core.searchWeb(fetchJson, AI_API_BASE, { q, scene, kind, page, perPage, aspect: store.edl.aspectRatio });
  }

  // ---------------------------------------------------------------- download + import
  /** Download one search result (or {url}) and add it to Media. Returns the media asset. */
  async function importItem(item, { credit = true } = {}) {
    const core = MF();
    const name = core ? core.fileNameFor(item) : "web_media";
    let entry;
    if (isTauriRuntime()) {
      const res = await downloadWebMedia(item.downloadUrl, name, item.kind === "video" ? 300 : 120, item.id || item.downloadUrl);
      entry = { isNativePath: true, path: res.localPath, name: `${name}.${res.ext}`, kind: res.kind };
      if (res.pageUrl && !item.sourcePageUrl) item = { ...item, sourcePageUrl: res.pageUrl };
    } else {
      // Browser preview mode (no Rust): the browser fetches it directly (CORS permitting).
      const r = await fetch(item.downloadUrl);
      if (!r.ok) throw new Error(`Download failed (${r.status}).`);
      const blob = await r.blob();
      const kind = /^video\//.test(blob.type) ? "video" : /^audio\//.test(blob.type) ? "audio" : "image";
      entry = { isNativePath: false, path: name, name, kind, objectUrl: URL.createObjectURL(blob), file: blob };
    }
    const kind = entry.kind;
    Object.assign(entry, {
      durationSec: kind === "image" ? 5 : Number(item.durationSec) || 10,
      durationProbed: kind === "image",
      width: Number(item.width) || 1080,
      height: Number(item.height) || 1920,
      hasAudio: kind !== "image",
      licenseTag: item.license ? (item.license.attributionRequired ? "Credit needed" : "Free to use") : "Your responsibility",
      attribution: item.credit || ""
    });
    const [asset] = await host.ingestMediaEntries([entry], { autoPlace: false });
    if (!asset) throw new Error("Studio couldn't open that file.");
    asset.web = { id: item.id || "", source: item.source || "link", license: item.license || null };
    if (credit) {
      store.commit((d) => core?.addCredit(d, item, asset.id), { reason: "web-credit", skipUndo: true });
    }
    return asset;
  }

  const clipLen = (c) => ((Number(c.endSec) || 0) - (Number(c.startSec) || 0)) / (Number(c.speed) || 1);
  function freeVideoTrackAt(t0, dur) {
    for (const tr of ["V2", "V3", "V4", "V5"]) {
      if (store.edl.tracks?.[tr]?.locked) continue;
      const busy = store.edl.videoClips.some((c) => c.track === tr && (c.timelineStartSec || 0) < t0 + dur && (c.timelineStartSec || 0) + clipLen(c) > t0);
      if (!busy) return tr;
    }
    return "V2";
  }

  /** "+ Add": import, then place it where a beginner expects it. */
  async function addToTimeline(item) {
    const asset = await importItem(item);
    const hasVideo = store.edl.videoClips.some((c) => c.track === "V1");
    if (asset.kind === "audio") {
      const t0 = 0;
      const id = host.placeMediaAt(asset, "A3", t0);
      if (id) {
        // Trim to the end of the video (not the song itself, which would make the project longer).
        const end = store.edl.videoClips.filter((c) => c.track === "V1").reduce((m, c) => Math.max(m, (c.timelineStartSec || 0) + clipLen(c)), 0);
        store.commit(
          (d) => {
            const c = d.audioClips.find((x) => x.id === id);
            if (!c) return;
            c.gainDb = hasVideo ? -18 : -6;
            if (end > 1 && clipLen(c) > end) c.endSec = c.startSec + end * (c.speed || 1);
            c.fadeOutSec = 1.5;
            d.enableSidechainDucking = true;
          },
          { reason: "web-music", skipUndo: true }
        );
        showToast(`Music added under your video${hasVideo ? " and lowered when you talk" : ""}.`);
      }
      return asset;
    }
    if (!hasVideo) {
      const id = host.placeMediaAt(asset, "V1", 0);
      if (id) showToast(`${asset.kind === "image" ? "Picture" : "Clip"} added to the timeline.`);
      return asset;
    }
    const t0 = Math.max(0, state.playheadSec || 0);
    const dur = asset.kind === "image" ? 3 : Math.min(4, Number(asset.durationSec) || 4);
    const track = freeVideoTrackAt(t0, dur);
    const id = host.placeMediaAt(asset, track, t0);
    if (id) {
      store.commit(
        (d) => {
          const c = d.videoClips.find((x) => x.id === id);
          if (!c) return;
          c.endSec = c.startSec + dur;
          c.fitMode = "fill";
          c.muteAudio = true;
          c.fadeInSec = 0.15;
          c.fadeOutSec = 0.15;
          if (asset.kind === "image") {
            // gentle zoom so a still picture doesn't look frozen
            c.keyframes = { ...(c.keyframes || {}), scale: [{ t: 0, v: 1, ease: "linear" }, { t: dur, v: 1.08, ease: "linear" }] };
          }
        },
        { reason: "web-broll", skipUndo: true }
      );
      state.selectedItemId = id;
      host.renderTimeline();
      host.renderInspector();
      host.renderPreviewNow();
      showToast(`Added on ${track} at ${t0.toFixed(1)} s for ${dur} s. Drag it to move, or drag its edge to make it longer.`);
    }
    return asset;
  }

  // ---------------------------------------------------------------- paste a link
  async function importLink(url) {
    const u = String(url || "").trim();
    if (!/^https:\/\//i.test(u)) throw new Error("Paste a full link that starts with https://");
    let item = { id: `link-${u}`, kind: "image", title: "", downloadUrl: u, source: "link", sourceLabel: "", sourcePageUrl: "", license: null };
    if (!isTauriRuntime()) {
      // Browser preview: let the server check the link (SSRF guard) and find the direct file.
      const r = await postJson(`${AI_API_BASE}${MF()?.RESOLVE_PATH || "/media-resolve"}`, { url: u }, { auth: true });
      item = { ...item, kind: r.kind, downloadUrl: r.url, sourcePageUrl: r.pageUrl || "", title: r.pageTitle || "" };
    }
    let host2 = "";
    try {
      host2 = new URL(u).hostname.replace(/^www\./, "");
    } catch {
      host2 = "the web";
    }
    item.title = item.title || host2;
    item.sourceLabel = host2;
    item.credit = `From ${host2}`;
    return addToTimeline(item);
  }

  // ---------------------------------------------------------------- Copilot / Autopilot resolvers
  const used = new Set();
  const cache = new Map(); // query|kind -> results
  async function cachedSearch(args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const out = await search(args);
    cache.set(key, out);
    return out;
  }
  const resolvers = {
    async add_broll(a) {
      const core = MF();
      const q = String(a.query || "").trim();
      const scene = String(a.scene || "").trim();
      if (!q && !scene) return null;
      const want = Number(a.durationSec) || 3;
      const res = await cachedSearch({ q, scene, kind: "all", perPage: 12 });
      const results = res.results || [];
      const video = core.pickBest(results, { kind: "video", aspect: store.edl.aspectRatio, minSec: want, avoidIds: [...used] });
      const pick = video || core.pickBest(results, { kind: "image", aspect: store.edl.aspectRatio, avoidIds: [...used] });
      if (!pick) return null;
      used.add(pick.id);
      const asset = await importItem({ ...pick, title: pick.title || q });
      return { mediaId: asset.id, media: asset };
    },
    async add_music(a) {
      const core = MF();
      const res = await cachedSearch({ q: core.musicQuery(a.mood || "upbeat"), kind: "audio", perPage: 12 });
      const videoEnd = store.edl.videoClips.filter((c) => c.track === "V1").reduce((m, c) => Math.max(m, (c.timelineStartSec || 0) + clipLen(c)), 0);
      const pick = core.pickBest(res.results || [], { kind: "audio", minSec: Math.min(90, videoEnd || 30), avoidIds: [...used] });
      if (!pick) return null;
      used.add(pick.id);
      const asset = await importItem(pick);
      return { mediaId: asset.id, media: asset };
    },
    async add_sticker(a) {
      // A Belvoid Library item (from Copilot's search_library): rendered on this PC from its spec.
      if (a.libraryId && !a.stickerId) return host.library?.copilotResolve ? host.library.copilotResolve(a.libraryId, a.values || {}) : null;
      const s = STICKERS.find((x) => x.id === a.stickerId) || null;
      if (!s) return null;
      const canvas = document.createElement("canvas");
      drawSticker(canvas, s);
      const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const name = `sticker_${s.id}.png`;
      let entry;
      if (isTauriRuntime()) {
        let bin = "";
        for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
        const saved = await saveCachedAsset(name, btoa(bin), `belvoid-sticker-${s.id}-v1`);
        entry = { isNativePath: true, path: saved.localPath, name };
      } else entry = { isNativePath: false, path: name, name, objectUrl: URL.createObjectURL(blob), file: blob };
      Object.assign(entry, { kind: "image", durationSec: 3, durationProbed: true, width: s.w, height: s.h, hasAudio: false });
      const [asset] = await host.ingestMediaEntries([entry], { autoPlace: false });
      return asset ? { mediaId: asset.id, media: asset } : null;
    }
  };
  /** Resolve every media step of a Copilot-shape plan in place. onStep(label) for progress. */
  async function resolvePlanSteps(steps, onStep = () => {}) {
    const failed = [];
    for (const s of steps || []) {
      if (!s.enabled || !s.op || s.op.mediaId) continue;
      const fn = resolvers[s.op.op];
      if (!fn) continue;
      onStep(s.op.op === "add_music" ? "Finding free music online" : s.op.op === "add_sticker" ? (s.op.libraryId ? "Drawing a Library design" : "Drawing a sticker") : `Finding B-roll: ${s.op.query || "a matching picture"}`);
      try {
        const r = await fn({ ...s.op });
        if (r?.mediaId) {
          // Size/position hints (Library items) fill only what the plan left out.
          const hints = Object.fromEntries(Object.entries(r.args || {}).filter(([k, v]) => s.op[k] === undefined && v !== undefined));
          s.op = { ...s.op, ...hints, mediaId: r.mediaId };
        }
        else failed.push(s.id);
      } catch (err) {
        console.warn("[web-media] resolve failed", s.op.op, err);
        failed.push(s.id);
        if (/offline|internet/i.test(String(err?.message))) break;
      }
    }
    return { failed };
  }

  // ---------------------------------------------------------------- credits
  function copyCredits() {
    const text = MF()?.creditsText(store.edl) || "";
    if (!text) {
      showToast("Nothing from the web needs a credit in this edit.");
      return "";
    }
    navigator.clipboard?.writeText(text).then(
      () => showToast("Credits copied. Paste them into your video description."),
      () => showToast(text)
    );
    return text;
  }

  // ---------------------------------------------------------------- UI
  function ideas() {
    const core = MF();
    const words = host.ai?.timelineWords ? host.ai.timelineWords() : [];
    if (!core || !words.length) return [];
    return core
      .brollMoments(words, { durationSec: store.getTotalDuration(), maxCount: 6, everySec: 4 })
      .map((m) => m.query)
      .filter(Boolean);
  }

  function fmtDur(s) {
    const n = Math.round(Number(s) || 0);
    return n >= 60 ? `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}` : `${n}s`;
  }

  function cardHtml(r, i) {
    const lic = r.license || {};
    const licLabel = lic.attributionRequired ? "Credit" : "Free";
    const tip = `${r.credit || ""}\n${lic.name || ""}${lic.attributionRequired ? " — add the credit to your description" : " — free to use, no credit needed"}`;
    if (r.kind === "audio") {
      return `<div class="bv-wm-card" data-i="${i}" title="${esc(tip)}"><div class="bv-wm-audio"><b>♪ ${esc(r.title)}</b><span class="bv-wm-meta" style="padding:0">${esc(r.creator || r.sourceLabel)} · ${fmtDur(r.durationSec)} · ${esc(licLabel === "Free" ? "free to use" : "credit needed")}</span><div class="bv-wm-row"><button type="button" class="btn btn-xs" data-wm-play="${i}">▶ Listen</button><button type="button" class="btn btn-xs btn-primary" data-wm-add="${i}">+ Add music</button></div></div></div>`;
    }
    const bg = r.thumbUrl ? ` style="background-image:url('${esc(r.thumbUrl).replace(/'/g, "%27")}')"` : "";
    return `<div class="bv-wm-card" data-i="${i}" title="${esc(tip)}"><div class="bv-wm-thumb"${bg} data-wm-hover="${i}">${r.thumbUrl ? "" : "🖼"}<span class="bv-wm-lic${lic.attributionRequired ? " credit" : ""}">${licLabel}</span>${r.kind === "video" ? `<span class="bv-wm-dur">▶ ${fmtDur(r.durationSec)}</span>` : ""}<button type="button" class="btn btn-xs btn-primary bv-wm-add" data-wm-add="${i}" aria-label="Add ${esc(r.title)} to the timeline">+ Add</button></div><div class="bv-wm-meta">${esc(r.creator || r.title)} · ${esc(r.sourceLabel)}</div></div>`;
  }

  function render() {
    if (!pane) return;
    const ids = ideas();
    const creditN = (MF()?.needsCredit(store.edl) || []).length;
    pane.innerHTML = `
      <div class="bv-wm-search"><input type="search" data-wm="q" placeholder="Search free photos, videos, music…" value="${esc(ui.q)}" aria-label="Search the web for free media" /><button type="button" class="btn btn-xs btn-primary" data-wm="go">${ui.busy ? "…" : "Find"}</button></div>
      <div class="bv-wm-kinds" role="tablist">${["image", "video", "audio"].map((k) => `<button type="button" role="tab" aria-selected="${ui.kind === k}" class="bv-wm-kind${ui.kind === k ? " on" : ""}" data-wm-kind="${k}">${KIND_LABEL[k]}</button>`).join("")}</div>
      ${ids.length ? `<div class="bv-wm-ideas">Ideas from your video: ${ids.map((q) => `<button type="button" class="bv-wm-idea" data-wm-idea="${esc(q)}">${esc(q)}</button>`).join("")}</div>` : ""}
      <div class="bv-wm-note" data-wm="note">${esc(ui.error || ui.notices[0] || (ui.results.length ? `${ui.results.length} results. Hover a picture and press + Add. "Free" needs no credit; "Credit" means add the name to your description.` : "Free to use in your videos, even for business. Studio keeps the credits for you."))}</div>
      <div class="bv-wm-grid${ui.kind === "audio" ? " audio" : ""}" data-wm="grid">${ui.results.map(cardHtml).join("")}</div>
      ${ui.results.length >= 12 ? `<button type="button" class="btn btn-xs" data-wm="more">More results</button>` : ""}
      <div class="bv-wm-link">
        <div class="bv-wm-note"><b>Paste a link</b> to a picture, video or web page</div>
        <div class="bv-wm-search"><input type="url" data-wm="link" placeholder="https://…" aria-label="Paste a link to a picture or video" /><button type="button" class="btn btn-xs" data-wm="link-go">Add</button></div>
        <div class="bv-wm-note">Only use things you made or have permission to use. Photos from Google search or Instagram usually belong to someone else.</div>
      </div>
      <div class="bv-wm-foot"><button type="button" class="btn btn-xs" data-wm="credits" ${creditN ? "" : "disabled"}>Copy credits${creditN ? ` (${creditN})` : ""}</button></div>`;
  }

  async function runSearch({ more = false } = {}) {
    if (ui.busy) return;
    const q = String(pane?.querySelector('[data-wm="q"]')?.value || ui.q).trim();
    if (!q) {
      ui.error = 'Type what you need, e.g. "chai", "mumbai rain", "office team".';
      render();
      return;
    }
    ui.q = q;
    ui.busy = true;
    ui.error = "";
    ui.page = more ? ui.page + 1 : 1;
    if (!more) ui.results = [];
    render();
    try {
      const out = await search({ q, kind: ui.kind, page: ui.page });
      ui.results = more ? [...ui.results, ...(out.results || []).filter((r) => !ui.results.some((x) => x.id === r.id))] : out.results || [];
      ui.notices = out.notices || [];
      ui.sources = out.sources || null;
      if (!ui.results.length) ui.error = ui.kind === "video" && ui.notices.length ? ui.notices[0] : `Nothing found for "${q}". Try simpler English words.`;
    } catch (err) {
      ui.error = String(err?.message || err);
    } finally {
      ui.busy = false;
      render();
    }
  }

  let audioEl = null;
  pane?.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-wm],[data-wm-kind],[data-wm-add],[data-wm-idea],[data-wm-play]");
    if (!t) return;
    if (t.dataset.wmKind) {
      ui.kind = t.dataset.wmKind;
      if (ui.q) runSearch();
      else render();
      return;
    }
    if (t.dataset.wmIdea) {
      ui.q = t.dataset.wmIdea;
      render();
      runSearch();
      return;
    }
    if (t.dataset.wmPlay !== undefined) {
      const r = ui.results[Number(t.dataset.wmPlay)];
      if (!r) return;
      if (audioEl && !audioEl.paused && audioEl.dataset.id === r.id) {
        audioEl.pause();
        t.textContent = "▶ Listen";
        return;
      }
      audioEl?.pause();
      audioEl = new Audio(r.previewUrl || r.downloadUrl);
      audioEl.dataset.id = r.id;
      audioEl.volume = 0.7;
      audioEl.play().catch(() => showToast("Couldn't play this preview."));
      t.textContent = "❚❚ Stop";
      return;
    }
    if (t.dataset.wmAdd !== undefined) {
      const r = ui.results[Number(t.dataset.wmAdd)];
      const card = t.closest(".bv-wm-card");
      if (!r || card?.classList.contains("busy")) return;
      card?.classList.add("busy");
      const label = t.textContent;
      t.textContent = "Downloading…";
      try {
        await addToTimeline(r);
        render();
      } catch (err) {
        showToast(`Couldn't add it: ${err?.message || err}`, "error");
        card?.classList.remove("busy");
        t.textContent = label;
      }
      return;
    }
    const a = t.dataset.wm;
    if (a === "go") runSearch();
    else if (a === "more") runSearch({ more: true });
    else if (a === "credits") copyCredits();
    else if (a === "link-go") {
      const input = pane.querySelector('[data-wm="link"]');
      t.disabled = true;
      t.textContent = "…";
      try {
        await importLink(input?.value);
        if (input) input.value = "";
        render();
      } catch (err) {
        showToast(String(err?.message || err), "error");
      } finally {
        t.disabled = false;
        t.textContent = "Add";
      }
    }
  });
  // Keep what is typed in the search box, so a re-render (results, ideas, credits) never wipes it.
  pane?.addEventListener("input", (e) => {
    if (e.target.matches('[data-wm="q"]')) ui.q = e.target.value;
  });
  pane?.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    if (e.target.matches('[data-wm="q"]')) runSearch();
    if (e.target.matches('[data-wm="link"]')) pane.querySelector('[data-wm="link-go"]')?.click();
  });
  // Video cards play a small preview on hover.
  pane?.addEventListener("pointerover", (e) => {
    const th = e.target.closest("[data-wm-hover]");
    if (!th || th.querySelector("video")) return;
    const r = ui.results[Number(th.dataset.wmHover)];
    if (!r || r.kind !== "video" || !r.previewUrl) return;
    const v = document.createElement("video");
    v.src = r.previewUrl;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.autoplay = true;
    th.prepend(v);
    th.addEventListener("pointerleave", () => v.remove(), { once: true });
  });

  function openTab(q) {
    document.querySelector('.dock-tab[data-dock="web"]')?.click();
    if (q) {
      ui.q = q;
      render();
      runSearch();
    } else {
      render();
      setTimeout(() => pane?.querySelector('[data-wm="q"]')?.focus(), 30);
    }
  }
  document.querySelector('.dock-tab[data-dock="web"]')?.addEventListener("click", () => setTimeout(() => (ui.results.length ? null : render()), 0));
  store.subscribe?.((reason) => {
    if (state.activeDock === "web" && /web-credit|load|replace/.test(String(reason || ""))) render();
  });
  render();

  registry.register({ id: "web.media", title: "Find Free Photos, Videos & Music Online", group: "File", run: () => openTab(), keywords: "web internet stock images pictures pexels pixabay b-roll broll music online download" });
  registry.register({ id: "web.link", title: "Add Picture or Video from a Link…", group: "File", run: () => { openTab(); setTimeout(() => pane?.querySelector('[data-wm="link"]')?.focus(), 60); }, keywords: "url paste link download internet" });
  registry.register({ id: "web.credits", title: "Copy Credits for Web Media", group: "File", run: () => copyCredits(), keywords: "attribution license description" });

  const api = { search, importItem, addToTimeline, importLink, resolvers, resolvePlanSteps, copyCredits, openTab, ui };
  host.webMedia = api;
  if (typeof window !== "undefined") window.__belvoidWebMedia = api;
  return api;
}
