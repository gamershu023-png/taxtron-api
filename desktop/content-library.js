/**
 * Belvoid Studio — Belvoid Library (`desktop/content-library.js`)
 *
 * "Library" tab in the left dock: one shared, searchable home for stickers, lower thirds, titles &
 * text animations, callouts, animated backgrounds, transition wipes and 3D objects.
 *  - Search the Belvoid cloud library (/api/library). Built-in starter items are always there, and
 *    the last results are cached, so the tab is never empty (even offline).
 *  - Nothing fits? "Make it with AI": the server first checks the library (free if a close match
 *    exists), otherwise the AI designs it (2 credits, refunded if it fails) and publishes it, so the
 *    next creator gets it instantly. With "Your own AI" (pass) the user's own key designs it on this
 *    PC and it is shared with "publish" (no credits). "Make on this PC" is free and offline.
 *  - Adding an item: static designs become a transparent PNG, animated ones an animated PNG (.apng),
 *    saved on this PC and placed on a free overlay track. The renderer loops .apng inputs and keeps
 *    transparency; the preview draws the exact frame from the spec (clip.libAsset).
 *  - Items are Belvoid Asset Specs (content-core.js): data checked by validateSpec, never code.
 */

import "./content-core.js";
import { AI_API_BASE } from "./firebase-wallet.js";
import { isTauriRuntime, saveCachedAsset, invokeCommand } from "./tauri-bridge.js";
import { chosenModel, PROVIDERS as BYOK_PROVIDERS } from "./byok-core.js";

const CC = () => globalThis.BelvoidContentCore;
const CACHE_KEY = "belvoid_library_cache_v1";
const MINE_KEY = "belvoid_library_mine_v1";
const KIND_ICON = { sticker: "★", lower_third: "▭", title: "T", callout: "◎", background: "▦", transition: "⇄", object3d: "◆" };

const CSS = `
#dock-library{display:none;flex-direction:column;gap:8px;min-height:0}
#dock-library.active{display:flex}
.bv-lib-search{display:flex;gap:5px}
.bv-lib-search input{flex:1;min-width:0;font-size:12px}
.bv-lib-kinds{display:flex;gap:4px;flex-wrap:wrap}
.bv-lib-kind{font:inherit;font-size:11px;padding:3px 9px;border-radius:999px;border:1px solid var(--border,#2a3449);background:none;color:var(--text-muted,#9aa6bd);cursor:pointer}
.bv-lib-kind.on{background:#1f3a3a;border-color:#38d6c4;color:#dffaf6}
.bv-lib-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));grid-auto-rows:max-content;gap:6px;overflow:auto;min-height:120px;flex:1 1 auto;align-content:start}
.bv-lib-card{position:relative;display:block;flex:none;border:1px solid var(--border,#212a3d);border-radius:8px;overflow:hidden;background:#0f141f;cursor:pointer;text-align:left;padding:0;font:inherit;color:inherit}
.bv-lib-card:hover{border-color:#38d6c4}
.bv-lib-card canvas{display:block;width:100%;height:auto;aspect-ratio:16/10;background:repeating-conic-gradient(#1a2130 0% 25%,#141a26 0% 50%) 50%/14px 14px}
.bv-lib-card .t{display:block;font-size:10.5px;padding:4px 6px 5px;color:#c8d3e6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bv-lib-badge{position:absolute;top:4px;left:4px;font-size:9px;font-weight:700;padding:1px 6px;border-radius:999px;background:rgba(9,14,24,.82);color:#9fe8de;border:1px solid rgba(56,214,196,.4)}
.bv-lib-badge.pro{color:#ffd27a;border-color:rgba(245,165,36,.6)}
.bv-lib-make,.bv-lib-fill,.bv-lib-search,.bv-lib-kinds,.bv-lib-row{flex:none}
.bv-lib-make{border:1px dashed #3a4a66;border-radius:10px;padding:9px;display:flex;flex-direction:column;gap:6px;background:#0d1320}
.bv-lib-make b{font-size:12px;color:#e6edf8}
.bv-lib-make textarea{font:inherit;font-size:12px;min-height:46px;resize:vertical}
.bv-lib-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.bv-lib-note{font-size:10.5px;color:var(--text-muted,#9aa6bd);line-height:1.4}
.bv-lib-fill{border:1px solid #2f3b55;border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px;background:#0d1320}
.bv-lib-fill label{display:flex;flex-direction:column;gap:2px;font-size:11px;color:#9aa6bd}
.bv-lib-fill canvas{width:100%;max-height:150px;object-fit:contain;background:repeating-conic-gradient(#1a2130 0% 25%,#141a26 0% 50%) 50%/14px 14px;border-radius:6px}
`;

function injectCss() {
  if (document.getElementById("bvLibraryCss")) return;
  const st = document.createElement("style");
  st.id = "bvLibraryCss";
  st.textContent = CSS;
  document.head.appendChild(st);
}

function toBase64(bytes) {
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  return btoa(bin);
}
const canvasPng = (cv) => new Promise((resolve, reject) => cv.toBlob((b) => (b ? b.arrayBuffer().then((a) => resolve(new Uint8Array(a)), reject) : reject(new Error("PNG encode failed"))), "image/png"));

/** Pixel size to save an item at: its own size (max 1080 on the long side), or the frame for full-screen kinds. */
export function exportSize(spec, frameW, frameH, { full = 960 } = {}) {
  if (spec.place === "full") {
    const k = Math.min(1, full / Math.max(frameW, frameH));
    return { w: Math.max(2, Math.round((frameW * k) / 2) * 2), h: Math.max(2, Math.round((frameH * k) / 2) * 2) };
  }
  const k = Math.min(1, 1080 / Math.max(spec.w, spec.h));
  return { w: Math.max(2, Math.round((spec.w * k) / 2) * 2), h: Math.max(2, Math.round((spec.h * k) / 2) * 2) };
}

/** Where an item goes on the frame: { scale, posY } in the app's clip units (posY px at 1080 ref). */
export function placementFor(spec, refH) {
  const map = { center: 0, lower: 0.34, top: -0.3, corner: -0.36, full: 0 };
  return { scale: spec.place === "full" ? 1 : spec.scale, posY: Math.round((map[spec.place] || 0) * refH) };
}

/**
 * Render the frames of an item and pack them: { bytes, ext, frames }.
 * Animated -> .apng at `fps` (drops to 15 fps / smaller if it would be too big); static -> .png.
 */
export async function renderItemFile(spec, { values = {}, images = {}, frameW = 1080, frameH = 1920, fps = 24, onProgress = null, maxBytes = 40 * 1024 * 1024 } = {}) {
  const C = CC();
  let { w, h } = exportSize(spec, frameW, frameH);
  // Placed items are cropped to the area they actually draw in (over the whole animation), so a
  // left-aligned lower third fills its box instead of being a small corner of a wide canvas.
  let crop = { x: 0, y: 0, w, h };
  if (spec.place !== "full") {
    const probe = document.createElement("canvas");
    probe.width = w;
    probe.height = h;
    const pctx = probe.getContext("2d", { willReadFrequently: true });
    let x0 = w, y0 = h, x1 = 0, y1 = 0;
    for (let i = 0; i <= 8; i++) {
      pctx.clearRect(0, 0, w, h);
      C.drawSpec(pctx, spec, (spec.dur * i) / 8.0001, w, h, { values, images });
      const d = pctx.getImageData(0, 0, w, h).data;
      for (let y = 0; y < h; y += 2)
        for (let x = 0; x < w; x += 2)
          if (d[(y * w + x) * 4 + 3] > 8) {
            if (x < x0) x0 = x;
            if (x > x1) x1 = x;
            if (y < y0) y0 = y;
            if (y > y1) y1 = y;
          }
    }
    if (x1 > x0 && y1 > y0) {
      const pad = Math.round(Math.max(w, h) * 0.02);
      x0 = Math.max(0, x0 - pad);
      y0 = Math.max(0, y0 - pad);
      x1 = Math.min(w, x1 + pad);
      y1 = Math.min(h, y1 + pad);
      crop = { x: x0, y: y0, w: Math.max(2, Math.round((x1 - x0) / 2) * 2), h: Math.max(2, Math.round((y1 - y0) / 2) * 2) };
    }
  }
  const full = { w, h };
  const cropFrac = spec.place === "full" ? null : { x: crop.x / full.w, y: crop.y / full.h, w: crop.w / full.w, h: crop.h / full.h };
  w = crop.w;
  h = crop.h;
  const cv = document.createElement("canvas");
  const draw = (t) => {
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext("2d");
    ctx.clearRect(0, 0, w, h);
    const k = w / crop.w;
    ctx.scale(k, k);
    ctx.translate(-crop.x, -crop.y);
    C.drawSpec(ctx, spec, t, full.w, full.h, { values, images });
  };
  if (!C.isAnimated(spec)) {
    draw(spec.dur * 0.6);
    return { bytes: await canvasPng(cv), ext: "png", frames: 1, w, h, crop: cropFrac };
  }
  for (let attempt = 0; attempt < 3; attempt++) {
    const times = C.frameTimes(spec, fps);
    const frames = [];
    let size = 0;
    for (let i = 0; i < times.length; i++) {
      draw(times[i]);
      const png = await canvasPng(cv);
      frames.push(png);
      size += png.length;
      if (onProgress && i % 4 === 0) onProgress(i / times.length);
      if (size > maxBytes) break;
    }
    if (size <= maxBytes) {
      try {
        return { bytes: C.assembleApng(frames, { fps }), ext: "apng", frames: frames.length, w, h, fps, crop: cropFrac };
      } catch {
        // Frames came out with different PNG colour types (fully opaque vs see-through): keep one picture.
        draw(spec.dur * 0.6);
        return { bytes: await canvasPng(cv), ext: "png", frames: 1, w, h, crop: cropFrac };
      }
    }
    fps = 15;
    w = Math.round((w * 0.7) / 2) * 2;
    h = Math.round((h * 0.7) / 2) * 2;
  }
  throw new Error("This animation is too big to save. Try a shorter one.");
}

export function installContentLibrary(host, registry) {
  const C = CC();
  if (!C) return null;
  injectCss();
  const { store, state, showToast, escapeHtml: esc, walletClient } = host;

  // Dock tab + pane (inserted after Effects)
  let pane = document.getElementById("dock-library");
  if (!pane) {
    const effectsTab = document.querySelector('.dock-tab[data-dock="effects"]');
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "dock-tab";
    tab.dataset.dock = "library";
    tab.title = "Belvoid Library: stickers, titles, lower thirds, backgrounds, transitions and 3D. AI makes anything that's missing.";
    tab.textContent = "Library";
    if (effectsTab) effectsTab.after(tab);
    const effectsPane = document.getElementById("dock-effects");
    pane = document.createElement("div");
    pane.className = "dock-pane";
    pane.id = "dock-library";
    if (effectsPane) effectsPane.after(pane);
    else document.body.appendChild(pane);
    tab.addEventListener("click", () => {
      document.querySelectorAll(".dock-tab").forEach((t) => t.classList.toggle("active", t === tab));
      document.querySelectorAll(".dock-pane").forEach((p) => p.classList.toggle("active", p === pane));
      if (!ui.loaded) doSearch();
    });
  }

  const ui = { q: "", kind: "", items: [], busy: false, error: "", note: "", loaded: false, make: false, fill: null, mine: loadMine() };

  function loadMine() {
    try {
      return JSON.parse(localStorage.getItem(MINE_KEY) || "[]").filter((x) => x && x.spec).slice(0, 60);
    } catch {
      return [];
    }
  }
  function remember(item) {
    ui.mine = [item, ...ui.mine.filter((m) => m.id !== item.id)].slice(0, 60);
    try {
      localStorage.setItem(MINE_KEY, JSON.stringify(ui.mine));
    } catch {
      // storage full: fine
    }
  }

  // ---------------------------------------------------------------- network
  async function bearer(force = false) {
    try {
      return await walletClient?.getBearerToken?.(force);
    } catch {
      return null;
    }
  }
  async function api(action, { method = "POST", body = null, query = {}, auth = false, timeoutMs = 25000 } = {}) {
    const qs = new URLSearchParams({ action, ...query }).toString();
    const send = async (tok) => {
      const headers = { "Content-Type": "application/json" };
      if (tok) headers.Authorization = `Bearer ${tok}`;
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), timeoutMs);
      try {
        return await fetch(`${AI_API_BASE}/library?${qs}`, { method, headers, body: method === "POST" ? JSON.stringify({ action, ...(body || {}) }) : undefined, signal: ctl.signal });
      } finally {
        clearTimeout(timer);
      }
    };
    let tok = auth ? await bearer(false) : await bearer(false).catch(() => null);
    if (auth && !tok) throw Object.assign(new Error("Sign in first (AI Cut tab → Sign In). New accounts get 30 free credits."), { status: 401 });
    let res;
    try {
      res = await send(tok);
      if (res.status === 401 && auth) {
        tok = await bearer(true);
        if (tok) res = await send(tok);
      }
    } catch (err) {
      if (err?.name === "AbortError") throw new Error("The library took too long to answer. Check your internet.");
      throw Object.assign(new Error("You seem to be offline. Showing the built-in library."), { offline: true });
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || `The library answered ${res.status}.`), { status: res.status, data });
    return data;
  }

  // ---------------------------------------------------------------- search
  function localResults(q, kind) {
    const pool = [...ui.mine, ...C.starterCatalog()];
    return C.rankItems(pool, q, { kind });
  }
  async function doSearch() {
    ui.busy = true;
    ui.error = "";
    ui.note = "";
    render();
    try {
      const data = await api("search", { method: "GET", query: { q: ui.q, kind: ui.kind, limit: "48" } });
      const valid = (data.items || [])
        .map((it) => {
          const v = C.validateSpec(it.spec);
          return v.ok ? { ...it, spec: { ...v.spec, preview: Boolean(it.spec?.preview) } } : null;
        })
        .filter(Boolean);
      // Items this user made/used recently come first when they match.
      const mine = ui.q || ui.kind ? C.rankItems(ui.mine, ui.q, { kind: ui.kind }).slice(0, 6) : ui.mine.slice(0, 6);
      const seen = new Set();
      ui.items = [...mine, ...valid].filter((it) => (seen.has(it.id) ? false : seen.add(it.id)));
      try {
        if (!ui.q && !ui.kind) localStorage.setItem(CACHE_KEY, JSON.stringify(valid.slice(0, 40)));
      } catch {
        // ignore
      }
    } catch (err) {
      ui.items = localResults(ui.q, ui.kind);
      if (!ui.items.length) {
        try {
          ui.items = C.rankItems(JSON.parse(localStorage.getItem(CACHE_KEY) || "[]"), ui.q, { kind: ui.kind });
        } catch {
          // ignore
        }
      }
      ui.note = err?.offline ? "Offline: showing the built-in library. Everything still works, AI needs the internet." : String(err?.message || err);
    }
    ui.busy = false;
    ui.loaded = true;
    ui.make = ui.items.length === 0 && Boolean(ui.q);
    render();
  }

  // ---------------------------------------------------------------- make
  function byokState() {
    const b = host.byok;
    const engine = b?.prefs?.engine;
    if (!b || !engine || engine === "credits" || !b.pass?.active) return null;
    return { engine, model: chosenModel(b.prefs, engine, null) };
  }
  async function makeWithOwnAi(prompt, kind, own) {
    const system = C.aiSystemPrompt();
    const user = C.aiUserPrompt(prompt, kind);
    const fmt = BYOK_PROVIDERS[own.engine]?.format || "anthropic";
    const body =
      fmt === "gemini"
        ? { systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: user }] }], generationConfig: { responseMimeType: "application/json", maxOutputTokens: 8000, temperature: 0.8 } }
        : { model: own.model, max_tokens: 8000, temperature: 0.8, system, messages: [{ role: "user", content: user }] };
    const reply = await invokeCommand("byok_call", { provider: own.engine, model: own.model, body: JSON.stringify(body), beta: null, timeoutSec: 120 });
    if (reply.status < 200 || reply.status >= 300) throw new Error(`Your AI answered ${reply.status}. Check your key in Copilot › Your own AI.`);
    const data = JSON.parse(reply.body);
    const text = fmt === "gemini" ? (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("") : (data.content || []).map((p) => p.text || "").join("");
    const m = text.match(/\{[\s\S]*\}/);
    if (!m) throw new Error("Your AI didn't send a design. Try again or use credits.");
    const obj = JSON.parse(m[0]);
    if (obj.refuse) throw new Error(`The AI won't make that: ${obj.refuse}`);
    const v = C.validateSpec(obj.spec || obj);
    if (!v.ok) throw new Error(`Your AI's design didn't pass the checks (${v.errors.slice(0, 2).join("; ")}).`);
    const q = C.qualityCheck(v.spec);
    if (q.score < 60) throw new Error(`Your AI's design didn't pass the quality check (${q.issues.slice(0, 2).join("; ")}).`);
    let item = { id: `own_${C.specHash(q.fixed)}`, kind: q.fixed.kind, title: q.fixed.title, tags: q.fixed.tags, tier: "free", source: "byok", spec: q.fixed };
    // Share it with everyone (free for pass holders). If that fails it still works on this PC.
    try {
      const pub = await api("publish", { body: { spec: q.fixed, prompt, provider: own.engine }, auth: true });
      if (pub.item) item = { ...pub.item, spec: q.fixed };
    } catch (err) {
      console.warn("[library] publish failed:", err?.message || err);
    }
    return item;
  }

  async function make(how) {
    const prompt = (pane.querySelector("[data-lib=prompt]")?.value || ui.q || "").trim();
    const kind = pane.querySelector("[data-lib=mkind]")?.value || ui.kind || "";
    if (prompt.length < 3) {
      showToast("Describe what you want, for example: Diwali sale sticker with 50% OFF.", "error");
      return;
    }
    ui.busy = true;
    ui.error = "";
    render();
    try {
      let item;
      if (how === "local") {
        const spec = C.proceduralFromPrompt(prompt, kind, Date.now() % 97);
        item = { id: `local_${C.specHash(spec)}`, kind: spec.kind, title: spec.title, tags: spec.tags, tier: "free", source: "local", spec };
        showToast("Made on this PC (free). AI designs are richer: try Make with AI.");
      } else {
        const own = byokState();
        if (own && isTauriRuntime()) {
          showToast(`Designing with your own AI (${BYOK_PROVIDERS[own.engine]?.label || own.engine})…`);
          item = await makeWithOwnAi(prompt, kind, own);
          showToast(`"${item.title}" made with your own AI and shared in the Belvoid Library.`);
        } else {
          showToast("Checking the library, then designing with AI…");
          const data = await api("generate", { body: { prompt, kind, fresh: how === "fresh", ...(host.ownAi?.atCost ? { ai: host.byok.aiSettings() } : {}) }, auth: true, timeoutMs: 75000 });
          host.byok?.recordServerCost?.("content_gen", data);
          item = data.item;
          if (Number.isFinite(Number(data.balanceAfter)) && walletClient?.wallet) walletClient.wallet.balance = Number(data.balanceAfter);
          showToast(data.hit ? `Found "${item.title}" in the library (free).` : `AI made "${item.title}" (${data.billing === "at_cost" && data.cost ? `real cost ₹${Number(data.cost.inr).toFixed(2)}` : `${data.creditsCharged} credits`}). It's now in the Belvoid Library for everyone.`);
        }
      }
      const v = C.validateSpec(item.spec);
      if (!v.ok) throw new Error("That design could not be read.");
      item.spec = v.spec;
      remember(item);
      ui.items = [item, ...ui.items.filter((x) => x.id !== item.id)];
      ui.make = false;
      openFill(item);
    } catch (err) {
      ui.error = err?.status === 402 ? `${err.message} Unlock Belvoid AI at cost in AI & costs, or press "Make on this PC (free)".` : String(err?.message || err);
    }
    ui.busy = false;
    render();
  }

  // ---------------------------------------------------------------- add to timeline
  function brandImages() {
    const kit = host.brandKit?.load?.() || (() => {
      try {
        return JSON.parse(localStorage.getItem("belvoid_brand_kit_v1") || "null");
      } catch {
        return null;
      }
    })();
    const logoMedia = kit?.logoPath ? [...state.mediaPool.values()].find((m) => m.kind === "image" && m.sourcePath === kit.logoPath) : null;
    if (!logoMedia?.playbackUrl) return Promise.resolve({});
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ logo: img });
      img.onerror = () => resolve({});
      img.src = logoMedia.playbackUrl;
    });
  }
  const IMG_CACHE = new Map();
  async function imagesFor(spec) {
    if (!spec.layers.some((l) => l.type === "image")) return {};
    if (!IMG_CACHE.has("brand")) IMG_CACHE.set("brand", await brandImages());
    return IMG_CACHE.get("brand");
  }

  const clipDur = (c) => Math.max(0.1, (c.endSec - c.startSec) / Math.max(0.25, Number(c.speed) || 1));
  function freeVideoTrackAt(t0, dur) {
    for (const tr of ["V2", "V3", "V4", "V5", "V6"]) {
      if (store.edl.tracks?.[tr]?.locked) continue;
      const busy = store.edl.videoClips.some((c) => c.track === tr && (c.timelineStartSec || 0) < t0 + dur && (c.timelineStartSec || 0) + clipDur(c) > t0);
      if (!busy) return tr;
    }
    return "V6";
  }
  function nearestCut() {
    const v1 = store.edl.videoClips.filter((c) => c.track === "V1").sort((a, b) => (a.timelineStartSec || 0) - (b.timelineStartSec || 0));
    let best = null;
    for (const c of v1.slice(1)) {
      const d = Math.abs((c.timelineStartSec || 0) - state.playheadSec);
      if (!best || d < best.d) best = { t: c.timelineStartSec || 0, d };
    }
    return best ? best.t : null;
  }

  /** Render an item to a PNG/APNG on this PC and put it in the media pool (not on the timeline). */
  async function prepareAsset(item, values = {}) {
    const s = item.spec;
    const ref = host.getAspectDimensions(store.edl.aspectRatio, 1080);
    const images = await imagesFor(s);
    const file = await renderItemFile(s, {
      values,
      images,
      frameW: ref.width,
      frameH: ref.height,
      onProgress: (p) => (host.setStatus ? host.setStatus(`Preparing animation ${Math.round(p * 100)}%`) : null)
    });
    const key = `belvoid-lib-${C.specHash(s)}-${(C.specHash({ layers: [values], kind: "v" }) || "").slice(0, 8)}-${file.w}x${file.h}`;
    const name = `library_${s.kind}_${C.specHash(s).slice(0, 10)}.${file.ext}`;
    let entry;
    if (isTauriRuntime()) {
      const saved = await saveCachedAsset(name, toBase64(file.bytes), key);
      entry = { isNativePath: true, path: saved.localPath, name };
    } else {
      const blob = new Blob([file.bytes], { type: "image/png" });
      entry = { isNativePath: false, path: name, name, objectUrl: URL.createObjectURL(blob), file: blob };
    }
    Object.assign(entry, { kind: "image", durationSec: s.dur, durationProbed: true, width: file.w, height: file.h, hasAudio: false });
    const [asset] = await host.ingestMediaEntries([entry], { autoPlace: false });
    if (!asset) throw new Error("Studio couldn't open the saved item.");
    // Pictures default to 5 s; the clip must start at the item's own length so placing it
    // (an overwrite edit on overlay tracks) never cuts into a neighbour.
    const clipLen = s.kind === "background" ? Math.max(s.dur, 5) : s.dur;
    asset.durationSec = clipLen;
    asset.durationProbed = true;
    const place = placementFor(s, ref.height);
    let scale = place.scale;
    // A centred item keeps the size it had before the crop; lower thirds and titles may grow
    // to the frame width, which is what makes them readable in 9:16.
    if (s.place === "center" && file.crop) {
      const fs = exportSize(s, ref.width, ref.height);
      const f0 = Math.min(ref.width / fs.w, ref.height / fs.h);
      const f1 = Math.min(ref.width / (fs.w * file.crop.w), ref.height / (fs.h * file.crop.h));
      if (f1 > 0) scale = Math.round(place.scale * (f0 / f1) * 1000) / 1000;
    }
    asset.library = { id: item.id, title: s.title, spec: s, values, crop: file.crop || null };
    return { asset, file, clipLen, scale, posY: place.posY };
  }

  // ---------------------------------------------------------------- Copilot (search_library / add_sticker {libraryId})
  const copilotSeen = new Map();
  /** Items for Copilot's search_library tool. Pro (paid) items are left out: a plan never spends. */
  async function copilotSearch(q, kind = "") {
    let items = [];
    try {
      const data = await api("search", { method: "GET", query: { q, kind, limit: "24" }, timeoutMs: 12000 });
      items = (data.items || []).map((it) => {
        const v = C.validateSpec(it.spec);
        return v.ok ? { ...it, spec: { ...v.spec, preview: Boolean(it.spec?.preview) } } : null;
      });
    } catch {
      items = localResults(q, kind);
    }
    items = items.filter((it) => it && !it.spec.preview && it.tier !== "pro");
    if (!items.length) items = localResults(q, kind);
    for (const it of items) copilotSeen.set(it.id, it);
    return items;
  }
  /** Resolver for a Copilot add_sticker step with a libraryId: { mediaId, media, args }. */
  async function copilotResolve(libraryId, values = {}) {
    let item = copilotSeen.get(libraryId) || ui.mine.find((m) => m.id === libraryId) || C.starterCatalog().find((m) => m.id === libraryId) || null;
    if (!item) {
      const data = await api("use", { body: { id: libraryId } });
      if (!data.item?.spec || data.creditsCharged) return null;
      item = { ...data.item, spec: C.validateSpec(data.item.spec).spec };
    }
    if (!item?.spec || item.spec.preview) return null;
    const vals = {};
    for (const f of item.spec.fields || []) vals[f.key] = values && values[f.key] != null ? String(values[f.key]).slice(0, f.max || 80) : f.def;
    const out = await prepareAsset(item, vals);
    if (!/^(starter_|local_|own_)/.test(item.id)) api("use", { body: { id: item.id } }).catch(() => {});
    return { mediaId: out.asset.id, media: out.asset, args: { durationSec: out.clipLen, scale: out.scale, posY: out.posY } };
  }

  async function addItem(item, values = {}) {
    const spec = item.spec;
    if (spec.preview) {
      // Pro item: pay once, get the clean design.
      try {
        const data = await api("use", { body: { id: item.id }, auth: true });
        item = { ...item, spec: C.validateSpec(data.item.spec).spec };
        if (data.creditsCharged) showToast(`Pro item unlocked (${data.creditsCharged} credit).`);
      } catch (err) {
        showToast(err?.status === 402 ? `${err.message}` : `Couldn't unlock this Pro item: ${err?.message || err}`, "error");
        return null;
      }
    } else if (!/^(starter_|local_|own_)/.test(item.id)) {
      api("use", { body: { id: item.id } }).catch(() => {});
    }
    const s = item.spec;
    showToast(C.isAnimated(s) ? `Preparing "${s.title}" animation…` : `Adding "${s.title}"…`);
    const { asset, file, clipLen, scale, posY } = await prepareAsset(item, values);

    // Where: transitions centre on the nearest cut; backgrounds go on V1 when it's empty.
    let t0 = Math.max(0, state.playheadSec);
    let track;
    const v1Empty = !store.edl.videoClips.some((c) => c.track === "V1");
    if (s.kind === "transition") {
      const cut = nearestCut();
      if (cut != null) t0 = Math.max(0, cut - s.dur / 2);
      track = freeVideoTrackAt(t0, s.dur);
    } else if (s.kind === "background" && v1Empty) {
      track = "V1";
      t0 = 0;
    } else track = freeVideoTrackAt(t0, s.dur);
    const id = host.placeMediaAt(asset, track, t0);
    if (!id) return null;
    store.commit(
      (d) => {
        const c = d.videoClips.find((x) => x.id === id);
        if (!c) return;
        c.startSec = 0;
        c.endSec = clipLen;
        c.scale = scale;
        c.posY = posY;
        c.fitMode = s.place === "full" ? "fill" : "fit";
        c.libAsset = { id: item.id, title: s.title, spec: s, values, crop: file.crop || null };
      },
      { reason: "library-item", skipUndo: true }
    );
    state.selectedItemId = id;
    state.playheadSec = t0 + Math.min(s.dur * 0.6, 1.2);
    host.renderTimeline();
    host.renderInspector();
    host.updatePlayheadUi();
    host.renderPreviewNow();
    showToast(`"${s.title}" added on ${track}${file.ext === "apng" ? " (animated)" : ""}. Drag it on the timeline; Zoom and Position are in the inspector.`);
    return id;
  }

  // ---------------------------------------------------------------- live preview (exact frame for library clips)
  const frameCanvases = new Map();
  globalThis.__belvoidLibraryFrame = (clip, localSec, viewW, viewH) => {
    const la = clip?.libAsset;
    if (!la?.spec) return null;
    let entry = frameCanvases.get(clip.id);
    if (!entry || entry.spec !== la.spec) {
      const v = C.validateSpec(la.spec);
      if (!v.ok) return null;
      entry = { spec: la.spec, valid: v.spec, cv: document.createElement("canvas"), images: {} };
      frameCanvases.set(clip.id, entry);
      imagesFor(v.spec).then((im) => {
        entry.images = im;
      });
    }
    const s = entry.valid;
    const ref = host.getAspectDimensions(store.edl.aspectRatio, 1080);
    const fullSize = exportSize(s, ref.width, ref.height);
    // Same crop as the saved file, so the preview and the export are the same size on screen.
    const cr = la.crop && la.crop.w > 0 && la.crop.h > 0 ? la.crop : { x: 0, y: 0, w: 1, h: 1 };
    let w = fullSize.w * cr.w;
    let h = fullSize.h * cr.h;
    const k = Math.min(1, Math.max(viewW || 640, viewH || 640) / Math.max(w, h));
    w = Math.max(2, Math.round(w * k));
    h = Math.max(2, Math.round(h * k));
    if (entry.cv.width !== w || entry.cv.height !== h) {
      entry.cv.width = w;
      entry.cv.height = h;
    }
    const ctx = entry.cv.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const t = s.loop ? localSec : Math.min(localSec, s.dur);
    const ks = w / (fullSize.w * cr.w);
    ctx.scale(ks, ks);
    ctx.translate(-cr.x * fullSize.w, -cr.y * fullSize.h);
    C.drawSpec(ctx, s, Math.max(0, t), fullSize.w, fullSize.h, { values: la.values || {}, images: entry.images });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    return entry.cv;
  };

  // ---------------------------------------------------------------- UI
  function thumbTime(spec) {
    return spec.kind === "transition" ? spec.dur * 0.42 : Math.min(spec.dur * 0.6, 1.4);
  }
  function drawThumb(cv, item, t) {
    const s = item.spec;
    const W = cv.width;
    const H = cv.height;
    const ctx = cv.getContext("2d");
    ctx.clearRect(0, 0, W, H);
    const k = Math.min(W / s.w, H / s.h) * (s.place === "full" ? 1 : 0.92);
    const dw = s.w * k;
    const dh = s.h * k;
    ctx.save();
    ctx.translate((W - dw) / 2, (H - dh) / 2);
    if (s.kind === "transition") {
      ctx.fillStyle = "#2b3a55";
      ctx.fillRect(0, 0, dw, dh);
    }
    C.drawSpec(ctx, s, t, dw, dh, { images: IMG_CACHE.get("brand") || {} });
    ctx.restore();
  }

  function render() {
    const kinds = [["", "All"], ...C.KIND_IDS.map((k) => [k, C.KINDS[k].label])];
    const own = byokState();
    const showMake = ui.make;
    pane.innerHTML = `
      <div class="bv-lib-search">
        <input type="search" data-lib="q" placeholder="Search: diwali sticker, name lower third, 3d logo…" value="${esc(ui.q)}" />
        <button type="button" class="btn btn-sm" data-lib="go">Search</button>
      </div>
      <div class="bv-lib-kinds">${kinds.map(([k, l]) => `<button type="button" class="bv-lib-kind${ui.kind === k ? " on" : ""}" data-kind="${k}">${k ? `${KIND_ICON[k]} ` : ""}${esc(l)}</button>`).join("")}</div>
      ${ui.fill ? fillHtml() : ""}
      ${
        showMake || ui.makeOpen
          ? `<div class="bv-lib-make">
              <b>${ui.items.length ? "Make something new" : `Nothing for "${esc(ui.q)}" yet. Make it!`}</b>
              <textarea data-lib="prompt" placeholder="Describe it: colours, words, style. e.g. gold 3D coin with ₹ spinning">${esc(ui.q)}</textarea>
              <div class="bv-lib-row">
                <select data-lib="mkind"><option value="">Any kind</option>${C.KIND_IDS.map((k) => `<option value="${k}"${ui.kind === k ? " selected" : ""}>${esc(C.KINDS[k].label)}</option>`).join("")}</select>
                <button type="button" class="btn btn-sm btn-primary" data-lib="make"${ui.busy ? " disabled" : ""}>✨ Make with AI · ${own ? "your own AI" : host.ownAi?.atCost ? "at cost" : "2 credits"}</button>
                <button type="button" class="btn btn-sm" data-lib="local"${ui.busy ? " disabled" : ""}>Make on this PC (free)</button>
              </div>
              <div class="bv-lib-note">AI checks the library first (free if it's already there). New designs are shared in the Belvoid Library so every creator can use them. Credits are refunded if it fails.</div>
            </div>`
          : `<div class="bv-lib-row"><button type="button" class="btn btn-sm" data-lib="open-make">✨ Make with AI</button><span class="bv-lib-note">Can't find it? AI designs it and adds it for everyone.</span></div>`
      }
      ${ui.busy ? `<div class="bv-lib-note">Working…</div>` : ""}
      ${ui.error ? `<div class="bv-lib-note" style="color:#fca5a5">${esc(ui.error)}</div>` : ""}
      ${ui.note ? `<div class="bv-lib-note">${esc(ui.note)}</div>` : ""}
      <div class="bv-lib-grid">${ui.items
        .map(
          (it, i) => `<button type="button" class="bv-lib-card" data-i="${i}" title="${esc(it.title)}${it.tags?.length ? ` · ${esc(it.tags.slice(0, 5).join(", "))}` : ""}">
            <canvas width="224" height="140"></canvas>
            ${it.spec?.preview || it.tier === "pro" ? `<span class="bv-lib-badge pro">PRO</span>` : it.source === "ai" || it.source === "byok" || it.source === "seed" ? `<span class="bv-lib-badge">AI</span>` : it.source === "local" ? `<span class="bv-lib-badge">MINE</span>` : ""}
            <span class="t">${KIND_ICON[it.kind] || ""} ${esc(it.title)}</span>
          </button>`
        )
        .join("")}</div>`;
    // Thumbnails (and a short loop on hover).
    pane.querySelectorAll(".bv-lib-card").forEach((card) => {
      const it = ui.items[Number(card.dataset.i)];
      const cv = card.querySelector("canvas");
      try {
        drawThumb(cv, it, thumbTime(it.spec));
      } catch {
        // a bad item draws nothing
      }
      let raf = 0;
      card.addEventListener("mouseenter", () => {
        const t0 = performance.now();
        const tick = () => {
          const t = ((performance.now() - t0) / 1000) % Math.max(0.3, it.spec.dur);
          drawThumb(cv, it, t);
          raf = requestAnimationFrame(tick);
        };
        if (C.isAnimated(it.spec)) raf = requestAnimationFrame(tick);
      });
      card.addEventListener("mouseleave", () => {
        cancelAnimationFrame(raf);
        drawThumb(cv, it, thumbTime(it.spec));
      });
      card.addEventListener("click", () => openFill(it));
    });
    const q = pane.querySelector("[data-lib=q]");
    q?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        ui.q = q.value.trim();
        doSearch();
      }
    });
    pane.querySelector("[data-lib=go]")?.addEventListener("click", () => {
      ui.q = q.value.trim();
      doSearch();
    });
    pane.querySelectorAll("[data-kind]").forEach((b) =>
      b.addEventListener("click", () => {
        ui.kind = b.dataset.kind;
        ui.q = q.value.trim();
        doSearch();
      })
    );
    pane.querySelector("[data-lib=open-make]")?.addEventListener("click", () => {
      ui.makeOpen = true;
      ui.q = q.value.trim();
      render();
      pane.querySelector("[data-lib=prompt]")?.focus();
    });
    pane.querySelector("[data-lib=make]")?.addEventListener("click", () => make("ai"));
    pane.querySelector("[data-lib=local]")?.addEventListener("click", () => make("local"));
    bindFill();
  }

  // Fill-in (text fields) + big preview before adding
  function openFill(item) {
    ui.fill = { item, values: Object.fromEntries((item.spec.fields || []).map((f) => [f.key, f.def])) };
    render();
    pane.scrollTop = 0;
  }
  function fillHtml() {
    const { item, values } = ui.fill;
    const fields = item.spec.fields || [];
    return `<div class="bv-lib-fill">
      <b style="font-size:12px">${esc(item.title)}</b>
      <canvas data-lib="big" width="480" height="270"></canvas>
      ${fields.map((f) => `<label>${esc(f.label)}<input data-field="${esc(f.key)}" maxlength="${f.max}" value="${esc(values[f.key] ?? "")}" /></label>`).join("")}
      <div class="bv-lib-row">
        <button type="button" class="btn btn-sm btn-primary" data-lib="add">+ Add to video</button>
        <button type="button" class="btn btn-sm" data-lib="cancel">Close</button>
        ${/^(starter_|local_|own_)/.test(item.id) ? "" : `<button type="button" class="btn btn-sm" data-lib="report" title="Report a broken, copied or unsafe item">Report</button>`}
      </div>
      <div class="bv-lib-note">${C.isAnimated(item.spec) ? `Animated, ${item.spec.dur}s${item.spec.loop ? ", loops" : ""}.` : "Still graphic."} ${item.spec.preview ? "Pro item: 1 credit, once." : "Free."}</div>
    </div>`;
  }
  let bigRaf = 0;
  function bindFill() {
    cancelAnimationFrame(bigRaf);
    if (!ui.fill) return;
    const big = pane.querySelector("[data-lib=big]");
    const { item } = ui.fill;
    const t0 = performance.now();
    const tick = () => {
      if (!big.isConnected) return;
      const t = C.isAnimated(item.spec) ? ((performance.now() - t0) / 1000) % (item.spec.dur + 0.6) : item.spec.dur * 0.6;
      const ctx = big.getContext("2d");
      ctx.clearRect(0, 0, big.width, big.height);
      const s = item.spec;
      const k = Math.min(big.width / s.w, big.height / s.h);
      ctx.save();
      ctx.translate((big.width - s.w * k) / 2, (big.height - s.h * k) / 2);
      if (s.kind === "transition") {
        ctx.fillStyle = "#2b3a55";
        ctx.fillRect(0, 0, s.w * k, s.h * k);
      }
      C.drawSpec(ctx, s, Math.min(t, s.loop ? t : s.dur), s.w * k, s.h * k, { values: ui.fill.values, images: IMG_CACHE.get("brand") || {} });
      ctx.restore();
      bigRaf = requestAnimationFrame(tick);
    };
    tick();
    pane.querySelectorAll("[data-field]").forEach((inp) => inp.addEventListener("input", () => (ui.fill.values[inp.dataset.field] = inp.value)));
    pane.querySelector("[data-lib=cancel]")?.addEventListener("click", () => {
      ui.fill = null;
      render();
    });
    pane.querySelector("[data-lib=report]")?.addEventListener("click", async () => {
      await api("report", { body: { id: item.id, reason: "reported from desktop" } }).catch(() => {});
      showToast("Thanks. The Belvoid team will look at this item.");
    });
    pane.querySelector("[data-lib=add]")?.addEventListener("click", async (e) => {
      e.currentTarget.disabled = true;
      try {
        await addItem(item, { ...ui.fill.values });
        remember({ ...item, spec: item.spec });
      } catch (err) {
        showToast(`Couldn't add it: ${err?.message || err}`, "error");
      }
      if (e.currentTarget) e.currentTarget.disabled = false;
    });
  }

  function openTab(prefill = "") {
    document.querySelector('.dock-tab[data-dock="library"]')?.click();
    if (prefill) {
      ui.q = prefill;
      doSearch();
    }
  }

  registry?.register?.({ id: "library.open", title: "Belvoid Library (stickers, titles, 3D, backgrounds…)", group: "Insert", shortcut: "Ctrl+Shift+L", run: () => openTab(), keywords: "library content sticker lower third title text animation 3d background transition overlay canva assets" });
  registry?.register?.({ id: "library.make", title: "Make a Graphic with AI…", group: "Insert", run: () => { openTab(); ui.makeOpen = true; render(); pane.querySelector("[data-lib=prompt]")?.focus(); }, keywords: "generate ai sticker title 3d create design" });
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && (e.key === "L" || e.key === "l") && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
      e.preventDefault();
      openTab();
    }
  });

  render();
  const apiOut = { open: openTab, search: (q, kind = "") => ((ui.q = q), (ui.kind = kind), doSearch()), addItem, prepareAsset, copilotSearch, copilotResolve, make, renderItemFile, get items() { return ui.items; }, ui };
  host.library = apiOut;
  if (typeof window !== "undefined" && window.__TAXTRON_DESKTOP__) window.__TAXTRON_DESKTOP__.library = apiOut;
  return apiOut;
}
