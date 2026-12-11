/**
 * Belvoid Studio — Templates & ideas (`desktop/template-studio.js`)
 *
 * The desktop home of the shared template library (same data and logic as the web editor:
 * template-library-data.js + template-core.js, exact copies of the edit/ files).
 *  - Templates: 42 ready-made looks. Fill in a few words and one click sets the canvas shape,
 *    caption style, colour look, transitions, timed text graphics and the AI direction, in one
 *    undo step. Applying a template never spends credits.
 *  - Text & titles: single hooks, calls to action, offers, lists and wishes at the playhead.
 *  - Ideas & hooks: offline writer for hooks, titles, a 60-second plan and hashtags.
 *
 * Web overlays are converted to desktop motion graphics (intro / callout / lowerthird / list /
 * counter / endcard) that the preview draws and the FFmpeg export burns in through libass.
 * Template graphics carry `templateId`, and `edl.templateLook` remembers the last template so
 * its text can be re-fitted after an AI cut or silence removal changes the video length.
 */

import { openModal } from "./belvoid-shell.js";
import { drawMotionGraphics, formatCounterValue } from "./transitions-mg.js";
import { drawCaptions, CAPTION_PRESETS } from "./captions-engine.js";
import { nextId, desktopTransition } from "./edl-store.js";

const IDEAS_KEY = "bv_tpl_ideas_v1";
const FIELDS_KEY = "bv_tpl_lib_fields_v1";
const MOCK_DURATION = 15;
const REFIT_REASONS = new Set(["ai-apply", "ai-tool-cut", "silence-remove"]);

const data = () => window.BelvoidTemplateData || null;
const core = () => window.BelvoidTemplateCore || null;

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked: the library still works
  }
}

/* ------------------------------------------------------------------ conversion */
function luminance(hex) {
  const v = parseInt(String(hex || "#38d6c4").replace("#", "").slice(0, 6), 16) || 0;
  const ch = [(v >> 16) & 255, (v >> 8) & 255, v & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
const upperHex = (hex, def) => (/^#[0-9a-f]{6}$/i.test(String(hex || "")) ? String(hex).toUpperCase() : def);
/** Text colour that reads on a solid accent box. */
const textOn = (accent) => (luminance(accent) > 0.45 ? "#0B1426" : "#FFFFFF");

/**
 * One web overlay (from the shared library) as a desktop motion graphic.
 * headline_wall / plate_3d -> intro title, callout_2d -> top badge, brand_pr_badge -> lower
 * third, glass_card -> list card, number_counter / card_3d -> counter, end_card -> end card.
 */
export function overlayToGraphic(ov, accentFallback = "#38D6C4") {
  const accent = upperHex(ov.accentColor, upperHex(accentFallback, "#38D6C4"));
  const base = {
    id: nextId("mg"),
    text: String(ov.title || "").slice(0, 80),
    subtext: String(ov.subtitle || "").slice(0, 80),
    startSec: Math.round((Number(ov.startSec) || 0) * 1000) / 1000,
    endSec: Math.round((Number(ov.endSec) || 0) * 1000) / 1000,
    color: "#FFFFFF",
    accent,
    position: "center"
  };
  switch (ov.type) {
    case "headline_wall":
    case "plate_3d":
      return { ...base, type: "intro" };
    case "callout_2d":
      return { ...base, type: "callout", position: "top", color: textOn(accent) };
    case "brand_pr_badge":
      return { ...base, type: "lowerthird", position: "bottom-left", color: textOn(accent) };
    case "glass_card":
      return {
        ...base,
        type: "list",
        accent: "#0B1426",
        bullets: (Array.isArray(ov.bullets) ? ov.bullets : []).map((b) => String(b).slice(0, 60)).filter(Boolean).slice(0, 5)
      };
    case "number_counter":
    case "card_3d":
      return {
        ...base,
        type: "counter",
        fromValue: Number(ov.fromValue) || 0,
        toValue: Number(ov.toValue) || 0,
        prefix: String(ov.prefix || ""),
        suffix: String(ov.suffix || "")
      };
    case "end_card":
      return { ...base, type: "endcard" };
    default:
      return { ...base, type: "intro" };
  }
}

/** Desktop caption style for a template's caption look (same feel as the web themes). */
export function captionStyleFor(tpl) {
  const c = tpl.caption || {};
  const accent = upperHex(tpl.accent, "#38D6C4");
  const yPct = Math.max(20, Math.min(88, Number(c.yPct) || 78));
  const scale = Math.max(0.7, Math.min(1.4, Number(c.scale) || 1));
  const pick = (preset, extra) => {
    const base = CAPTION_PRESETS[preset].style;
    return { ...base, ...extra, yPct, fontSize: Math.round((extra.fontSize || base.fontSize) * scale) };
  };
  switch (c.theme) {
    case "gold_bold":
      return pick("pop", { highlightColor: "#F5A524", primaryColor: "#FFFFFF" });
    case "kinetic_pop":
      return pick("pop", { highlightColor: accent, primaryColor: "#FFFFFF" });
    case "vlog_natural":
      return pick("classic", { fontName: "Segoe UI", uppercase: false, highlightColor: accent, primaryColor: "#FFFFFF", fontSize: 58 });
    case "brand_clean":
      return pick("classic", { uppercase: false, bgPill: true, bgColor: "#0B1426", bgOpacity: 0.62, strokeWidth: 0, shadow: 0, highlightColor: accent, primaryColor: "#FFFFFF", fontSize: 56 });
    default:
      return pick("classic", { uppercase: false, strokeWidth: 3, highlightColor: accent, primaryColor: "#FFFFFF", fontSize: 58 });
  }
}

/** Colour look: the grade plus a vignette for the moody looks. */
export function colorFor(tpl) {
  const grade = String(tpl.grade || "none");
  const vignette = grade === "film_grain" || grade === "noir_contrast" ? 0.3 : 0;
  return { grade, vignette };
}

/** Desktop graphics for a template on a video of `duration` seconds. */
export function templateGraphics(tpl, values, duration) {
  const C = core();
  const list = C.buildTemplateOverlays(tpl, values, duration).map((ov) => ({ ...overlayToGraphic(ov, tpl.accent), templateId: tpl.id }));
  // Brand corner tag (shop name, brand, place): a small badge in the top-right corner.
  if (tpl.corner && duration >= 4) {
    const text = C.fillText(tpl.corner, values).toUpperCase().slice(0, 24);
    if (text) {
      list.push({
        id: nextId("mg"),
        type: "callout",
        text,
        subtext: "",
        startSec: 0.3,
        endSec: Math.round((duration - 0.15) * 1000) / 1000,
        color: textOn(tpl.accent),
        accent: upperHex(tpl.accent, "#38D6C4"),
        position: "top-right",
        templateId: tpl.id,
        cornerTag: true
      });
    }
  }
  return list;
}

/** What the export renders: V1 from 0 to its last clip's end. */
export function videoLength(edl) {
  let end = 0;
  for (const c of edl.videoClips || []) {
    if (c.track !== "V1") continue;
    const dur = Math.max(0.1, ((Number(c.endSec) || 0) - (Number(c.startSec) || 0)) / Math.max(0.25, Number(c.speed) || 1));
    end = Math.max(end, (Number(c.timelineStartSec) || 0) + dur);
  }
  return end;
}

/**
 * Apply a template's whole look to an EDL draft (inside one store.commit).
 * Earlier template graphics are replaced; graphics the creator added by hand stay.
 */
export function applyTemplateToDraft(d, tpl, values, { getAspectDimensions, placeGraphics = true } = {}) {
  if (tpl.aspect && d.aspectRatio !== tpl.aspect) {
    const dims = getAspectDimensions ? getAspectDimensions(tpl.aspect, 1080) : null;
    d.aspectRatio = tpl.aspect;
    if (dims) {
      d.width = dims.width;
      d.height = dims.height;
    }
  }
  d.captionStyle = { ...d.captionStyle, ...captionStyleFor(tpl) };
  const look = colorFor(tpl);
  d.colorGrade = look.grade;
  d.colorAdjust = { ...(d.colorAdjust || {}), vignette: look.vignette };
  const tr = desktopTransition(tpl.transition);
  const v1 = (d.videoClips || []).filter((c) => c.track === "V1").sort((a, b) => a.timelineStartSec - b.timelineStartSec);
  v1.forEach((c, i) => {
    c.transition = i === 0 ? "cut" : tr;
    c.transitionDur = tr === "cut" ? c.transitionDur || 0.5 : 0.4;
  });
  d.motionGraphics = (d.motionGraphics || []).filter((m) => !m.templateId);
  const D = videoLength(d);
  const placed = placeGraphics && D > 0.5;
  if (placed) d.motionGraphics.push(...templateGraphics(tpl, values, D));
  d.templateLook = { id: tpl.id, values: { ...values }, duration: placed ? Math.round(D * 1000) / 1000 : 0, pending: !placed };
  return placed ? d.motionGraphics.filter((m) => m.templateId === tpl.id).length : 0;
}

/* ------------------------------------------------------------------ module */
export function installTemplateStudio(host, registry) {
  const { store, state, $ } = host;
  const esc = host.escapeHtml;
  const ui = { modal: null, tab: "templates", cat: "all", query: "", detail: null, anim: 0, ideasSeed: 0, savedFields: readStore(FIELDS_KEY, {}) };

  const ready = () => Boolean(data() && core());
  const findTpl = (id) => (data()?.TEMPLATES || []).find((t) => t.id === id) || null;
  const hasFootage = () => videoLength(store.edl) > 0.5;

  const refreshAll = () => {
    host.syncProjectChrome?.();
    host.renderTimeline();
    host.renderInspector();
    host.renderPreviewNow();
  };

  // ---------------------------------------------------------------- applying
  function applyTemplate(tpl, values) {
    const before = store.edl.aspectRatio;
    let count = 0;
    store.commit(
      (d) => {
        count = applyTemplateToDraft(d, tpl, values, { getAspectDimensions: host.getAspectDimensions });
        // Brand kit on: brand colour on every text graphic, captions and the logo (same Undo step).
        if (host.brandKit?.active?.()) host.brandKit.applyToDraft(d);
      },
      { reason: "template-apply", trackManualAction: "captionEdits" }
    );
    if (store.edl.aspectRatio !== before) host.getViewer()?.resizeForAspect(store.edl.aspectRatio);
    setPrompt(core().fillText(tpl.prompt || "", values));
    ui.savedFields[tpl.id] = values;
    writeStore(FIELDS_KEY, ui.savedFields);
    state.playheadSec = 0.05;
    refreshAll();
    host.updatePlayheadUi();
    if (count) {
      host.showToast(`${tpl.name} applied: ${count} text graphic${count === 1 ? "" : "s"}, captions, colour and transitions. Ctrl+Z undoes it all.`);
    } else {
      host.showToast(`${tpl.name} is set. Import your video and its text graphics go on by themselves.`);
    }
    return count;
  }

  function setPrompt(text) {
    if (!text) return;
    for (const id of ["aiCutPromptInput", "copilotPromptInput"]) {
      const el = $(id);
      if (el) {
        el.value = text;
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }
  }

  /** Re-place the last template's text on the current video length. */
  function refit({ silent = false, skipUndo = false } = {}) {
    const look = store.edl.templateLook;
    const tpl = look && findTpl(look.id);
    if (!tpl) {
      if (!silent) host.showToast("No template on this project yet. Open Templates & Ideas to pick one.");
      return false;
    }
    const D = videoLength(store.edl);
    if (D <= 0.5) {
      if (!silent) host.showToast("Add a video first; the template text is placed on it.");
      return false;
    }
    store.commit(
      (d) => {
        d.motionGraphics = (d.motionGraphics || []).filter((m) => m.templateId !== tpl.id);
        d.motionGraphics.push(...templateGraphics(tpl, look.values || {}, D));
        d.templateLook = { ...look, duration: Math.round(D * 1000) / 1000, pending: false };
        if (d.brandKit && host.brandKit?.active?.()) host.brandKit.applyToDraft(d); // keep brand colours + logo length
      },
      { reason: "template-refit", trackManualAction: "captionEdits", skipUndo }
    );
    host.renderTimeline();
    host.renderPreviewNow();
    if (!silent) host.showToast(`${tpl.name}: text graphics re-fitted to ${D.toFixed(1)} s.`);
    return true;
  }

  // Place pending template graphics once footage arrives; re-fit after the AI or
  // silence removal changes the video length. Runs after the triggering commit.
  let refitTimer = 0;
  store.subscribe((edl, reason) => {
    const look = edl.templateLook;
    if (!look || !look.id || reason === "template-refit" || reason === "template-apply") return;
    const D = videoLength(edl);
    const needs = (look.pending && D > 0.5) || (REFIT_REASONS.has(reason) && Math.abs(D - (Number(look.duration) || 0)) > 0.25);
    if (!needs) return;
    clearTimeout(refitTimer);
    refitTimer = setTimeout(() => {
      const wasPending = Boolean(store.edl.templateLook?.pending);
      // Folded into the step that triggered it: one Ctrl+Z undoes both.
      if (refit({ silent: true, skipUndo: true })) {
        const tpl = findTpl(store.edl.templateLook.id);
        host.showToast(wasPending ? `${tpl.name}: text graphics placed on your video.` : `${tpl.name}: text graphics moved to fit the new cut.`);
      }
    }, 60);
  });

  function insertGraphic(ov, label) {
    if (!hasFootage()) {
      host.showToast("Import a video first (or try the sample clip), then drop text on it.", "error");
      return null;
    }
    const D = videoLength(store.edl);
    const dur = ov.type === "glass_card" ? 3.2 : ov.type === "end_card" ? 3 : 2.4;
    const start = Math.max(0, Math.min(Number(state.playheadSec) || 0, Math.max(0, D - Math.min(dur, D))));
    const end = Math.min(D, start + dur);
    const g = overlayToGraphic({ ...ov, startSec: start, endSec: Math.max(start + 0.6, end) }, ov.accentColor || "#38D6C4");
    const clash = (store.edl.motionGraphics || []).some((m) => m.startSec < g.endSec && m.endSec > g.startSec && !m.cornerTag);
    store.commit((d) => d.motionGraphics.push(g), { reason: "add-graphic", trackManualAction: "captionEdits" });
    state.selectedItemId = g.id;
    state.playheadSec = start + 0.5;
    host.renderTimeline();
    host.renderInspector();
    host.updatePlayheadUi();
    host.renderPreviewNow();
    host.showToast(
      `"${label || g.text}" added at ${start.toFixed(1)} s. Change its words in the Inspector.` +
        (clash ? " Another graphic is on screen then too; move one on the timeline if it looks busy." : "")
    );
    return g;
  }

  // ---------------------------------------------------------------- mock preview
  const GRADE_BG = {
    none: ["#3a4a63", "#1d2638"],
    cinema_teal: ["#1f5b63", "#4a2c1a"],
    warm_vlog: ["#8a5a2b", "#2f1d12"],
    punchy_brand: ["#5b2a86", "#132a5a"],
    noir_contrast: ["#3a3a3a", "#0a0a0a"],
    clean_studio: ["#a9b6c8", "#4b5a70"],
    film_grain: ["#6b5a45", "#211c16"]
  };
  const CAPTION_SAMPLE = { en: ["This", "changes", "everything"], hinglish: ["Yeh", "dekhna", "zaroori"] };

  function mockEdl(tpl, values, withCaptions) {
    const graphics = templateGraphics(tpl, values, MOCK_DURATION);
    const words = CAPTION_SAMPLE[tpl.cat === "hinglish" ? "hinglish" : "en"];
    const captions = [];
    if (withCaptions) {
      for (let t = 0; t < MOCK_DURATION; t += 2) {
        captions.push({
          startSec: t,
          endSec: t + 1.9,
          text: words.join(" "),
          words: words.map((w, i) => ({ text: w, startSec: t + i * 0.55, endSec: t + i * 0.55 + 0.55, highlight: i === 1 }))
        });
      }
    }
    return { motionGraphics: graphics, captions, burnCaptions: true, captionStyle: { ...captionStyleFor(tpl) } };
  }

  function drawMock(ctx, w, h, tpl, t, edl) {
    const [c1, c2] = GRADE_BG[tpl.grade] || GRADE_BG.none;
    const g = ctx.createLinearGradient(0, 0, w * 0.4, h);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.globalAlpha = 1;
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const m = Math.min(w, h);
    const headY = h * (w > h ? 0.42 : 0.4);
    ctx.fillStyle = "rgba(10, 14, 24, 0.55)";
    ctx.beginPath();
    ctx.arc(w / 2, headY, m * 0.13, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(w / 2, headY + m * 0.42, m * 0.3, m * 0.26, 0, Math.PI, 0);
    ctx.fill();
    try {
      drawMotionGraphics(ctx, edl, t, w, h, MOCK_DURATION);
      drawCaptions(ctx, edl, t, w, h);
    } catch (err) {
      console.warn("[Templates] preview", err);
    }
  }

  function sizeCanvas(canvas, aspect, cssLong) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const portrait = aspect !== "16:9";
    const cssW = aspect === "1:1" ? cssLong : portrait ? Math.round(cssLong * 0.5625) : cssLong;
    const cssH = aspect === "1:1" ? cssLong : portrait ? cssLong : Math.round(cssLong * 0.5625);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;
  }

  function drawThumb(canvas, tpl) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const edl = mockEdl(tpl, core().fieldValues(tpl, {}), false);
    const first = edl.motionGraphics[0];
    const t = first ? first.startSec + Math.min(1.3, (first.endSec - first.startSec) * 0.6) : 1;
    drawMock(ctx, canvas.width, canvas.height, tpl, t, edl);
  }

  // ---------------------------------------------------------------- window
  function open(tab = "templates", templateId = null) {
    if (!ready()) {
      host.showToast("The template library did not load. Reinstall Belvoid Studio if this keeps happening.", "error");
      return;
    }
    if (ui.modal) {
      showTab(tab, templateId);
      return;
    }
    ui.modal = openModal({
      title: "Templates &amp; ideas",
      subtitle: `${data().TEMPLATES.length} ready-made looks, text styles and a hook writer. Free, no credits.`,
      wide: true,
      className: "bv-tpl",
      bodyHtml: `
        <div class="bv-tpl-tabs" role="tablist" aria-label="Template library sections">
          <button type="button" role="tab" class="bv-tpl-tab" data-tab="templates" id="bvTplTab-templates">Templates</button>
          <button type="button" role="tab" class="bv-tpl-tab" data-tab="text" id="bvTplTab-text">Text &amp; titles</button>
          <button type="button" role="tab" class="bv-tpl-tab" data-tab="ideas" id="bvTplTab-ideas">Ideas &amp; hooks</button>
        </div>
        <div class="bv-tpl-body" id="bvTplBody" role="tabpanel"></div>`,
      onClose: () => {
        cancelAnimationFrame(ui.anim);
        ui.anim = 0;
        ui.modal = null;
      }
    });
    const tabs = ui.modal.el.querySelector(".bv-tpl-tabs");
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest("[data-tab]");
      if (b) {
        ui.detail = null;
        showTab(b.dataset.tab);
      }
    });
    tabs.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const order = ["templates", "text", "ideas"];
      const i = order.indexOf(ui.tab);
      const next = order[(i + (e.key === "ArrowRight" ? 1 : order.length - 1)) % order.length];
      ui.detail = null;
      showTab(next);
      tabs.querySelector(`[data-tab="${next}"]`)?.focus();
    });
    showTab(tab, templateId);
  }

  const close = () => ui.modal?.close();
  const body = () => ui.modal?.el.querySelector("#bvTplBody");

  function showTab(tab, templateId = null) {
    ui.tab = tab;
    cancelAnimationFrame(ui.anim);
    ui.anim = 0;
    ui.modal.el.querySelectorAll(".bv-tpl-tab").forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
    });
    const el = body();
    el.setAttribute("aria-labelledby", `bvTplTab-${tab}`);
    el.innerHTML = "";
    el.scrollTop = 0;
    if (templateId) ui.detail = findTpl(templateId);
    if (tab === "text") renderText(el);
    else if (tab === "ideas") renderIdeas(el);
    else if (ui.detail) renderDetail(el, ui.detail);
    else renderGrid(el);
  }

  // ---------------------------------------------------------------- grid
  function renderGrid(el) {
    const D = data();
    const current = store.edl.templateLook?.id;
    el.innerHTML = `
      <div class="bv-tpl-tools">
        <input type="search" class="bv-tpl-search" id="bvTplSearch" placeholder="Search: diwali, podcast, review, hinglish…" aria-label="Search templates" value="${esc(ui.query)}" />
        <div class="bv-tpl-cats" role="group" aria-label="Template categories">
          ${D.CATEGORIES.map((c) => `<button type="button" class="bv-tpl-cat${ui.cat === c.id ? " active" : ""}" data-cat="${esc(c.id)}" aria-pressed="${ui.cat === c.id}">${esc(c.label)}</button>`).join("")}
        </div>
      </div>
      <p class="bv-tpl-count" aria-live="polite"></p>
      <div class="bv-tpl-grid" role="list"></div>`;
    const grid = el.querySelector(".bv-tpl-grid");
    const count = el.querySelector(".bv-tpl-count");
    const matches = (t) => {
      if (ui.cat !== "all" && t.cat !== ui.cat) return false;
      const q = ui.query.trim().toLowerCase();
      return !q || [t.name, t.does, t.cat, t.aspect, t.prompt].join(" ").toLowerCase().includes(q);
    };
    const fill = () => {
      const list = D.TEMPLATES.filter(matches);
      count.textContent = list.length ? `${list.length} template${list.length === 1 ? "" : "s"} · pick one to fill in your words` : "No template matches that. Try another word.";
      grid.innerHTML = list
        .map(
          (t) => `<button type="button" class="bv-tpl-card" role="listitem" data-tpl="${esc(t.id)}" aria-label="${esc(`${t.name}. ${t.does}`)}">
            <span class="bv-tpl-thumb"><canvas data-thumb="${esc(t.id)}" aria-hidden="true"></canvas><span class="bv-tpl-aspect">${esc(t.aspect)}</span></span>
            <span class="bv-tpl-name">${esc(t.name)}</span>
            <span class="bv-tpl-does">${esc(t.does)}</span>
            ${current === t.id ? '<span class="bv-tpl-used">On this project</span>' : ""}
          </button>`
        )
        .join("");
      const canvases = [...grid.querySelectorAll("canvas[data-thumb]")];
      canvases.forEach((cv) => sizeCanvas(cv, findTpl(cv.dataset.thumb).aspect, 120));
      // Draw a few at a time so the window opens instantly.
      let i = 0;
      const step = () => {
        if (!grid.isConnected) return;
        for (let n = 0; n < 6 && i < canvases.length; n += 1, i += 1) drawThumb(canvases[i], findTpl(canvases[i].dataset.thumb));
        if (i < canvases.length) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    el.querySelector("#bvTplSearch").addEventListener("input", (e) => {
      ui.query = e.target.value;
      fill();
    });
    el.querySelector(".bv-tpl-cats").addEventListener("click", (e) => {
      const c = e.target.closest("[data-cat]");
      if (!c) return;
      ui.cat = c.dataset.cat;
      el.querySelectorAll("[data-cat]").forEach((b) => {
        b.classList.toggle("active", b.dataset.cat === ui.cat);
        b.setAttribute("aria-pressed", String(b.dataset.cat === ui.cat));
      });
      fill();
    });
    grid.addEventListener("click", (e) => {
      const c = e.target.closest("[data-tpl]");
      if (!c) return;
      ui.detail = findTpl(c.dataset.tpl);
      showTab("templates");
    });
    fill();
  }

  // ---------------------------------------------------------------- detail
  function renderDetail(el, tpl) {
    const C = core();
    const L = C.labels;
    const footage = hasFootage();
    const saved = { ...(host.brandKit?.fieldDefaults?.(tpl) || {}), ...(ui.savedFields[tpl.id] || (store.edl.templateLook?.id === tpl.id ? store.edl.templateLook.values : null) || {}) };
    const aspectNote = tpl.aspect !== store.edl.aspectRatio && footage ? ` Your project changes from ${store.edl.aspectRatio} to ${tpl.aspect}.` : "";
    el.innerHTML = `
      <div class="bv-tpl-detail">
        <div class="bv-tpl-preview"><canvas id="bvTplPreview" role="img" aria-label="${esc(`Moving preview of ${tpl.name}`)}"></canvas></div>
        <div class="bv-tpl-side">
          <button type="button" class="btn btn-xs" data-back>← All templates</button>
          <h3 class="bv-tpl-title">${esc(tpl.name)}</h3>
          <p class="bv-tpl-does">${esc(tpl.does)}</p>
          <p class="bv-tpl-facts">${esc(`${tpl.aspect} · ${L.grade[tpl.grade] || tpl.grade} colour · ${L.transition[tpl.transition] || tpl.transition}`)}</p>
          <div class="bv-tpl-fields">
            ${(tpl.fields || [])
              .map(
                (fd) => `<label class="bv-stack">${esc(fd.label)}<input type="text" maxlength="60" data-field="${esc(fd.key)}" placeholder="${esc(fd.def)}" value="${esc(saved[fd.key] && saved[fd.key] !== fd.def ? saved[fd.key] : "")}" /></label>`
              )
              .join("")}
          </div>
          <div class="bv-tpl-mini">Text graphics it adds</div>
          <ol class="bv-tpl-scenes">
            ${tpl.scenes.map((s) => `<li><span class="bv-tpl-when">${s.at === "start" ? "Start" : s.at === "end" ? "End" : `${Math.round(Number(s.at) * 100)}%`}</span><span data-scene-title></span></li>`).join("")}
          </ol>
          <div class="bv-tpl-actions">
            <button type="button" class="btn btn-primary" data-use>${footage ? "Use this template" : "Import video &amp; use"}</button>
            ${footage ? "" : '<button type="button" class="btn" data-sample>Try it on the sample clip</button>'}
          </div>
          <p class="bv-tpl-note">${footage ? `Sets captions, colour, transitions and text in one step; Ctrl+Z takes it all back. The AI Auto-Cut direction is filled in too.${esc(aspectNote)}` : "The look is set now; the text graphics go on when your video is in."}</p>
        </div>
      </div>`;
    const canvas = el.querySelector("#bvTplPreview");
    sizeCanvas(canvas, tpl.aspect, tpl.aspect === "16:9" ? 380 : 330);
    const values = () => {
      const o = {};
      el.querySelectorAll("[data-field]").forEach((i) => (o[i.dataset.field] = i.value));
      return C.fieldValues(tpl, o);
    };
    const updateScenes = () => {
      const v = values();
      el.querySelectorAll("[data-scene-title]").forEach((span, i) => {
        const ov = tpl.scenes[i].ov;
        span.textContent = C.fillText(ov.title, v) + (ov.subtitle ? ` — ${C.fillText(ov.subtitle, v)}` : "");
      });
    };
    updateScenes();
    el.addEventListener("input", (e) => {
      if (e.target.closest("[data-field]")) updateScenes();
    });
    el.querySelector("[data-back]").addEventListener("click", () => {
      ui.detail = null;
      showTab("templates");
    });
    el.querySelector("[data-use]").addEventListener("click", () => {
      const v = values();
      close();
      applyTemplate(tpl, v);
      if (!footage) host.importLocalMedia();
    });
    el.querySelector("[data-sample]")?.addEventListener("click", async () => {
      const v = values();
      close();
      applyTemplate(tpl, v);
      await host.loadSampleProjectAndGuide?.();
    });
    // Live preview drawn by the same code that draws the real preview.
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const ctx = canvas.getContext("2d");
    const t0 = performance.now();
    let lastKey = "";
    let edl = null;
    const frame = (now) => {
      if (!canvas.isConnected || !ctx) return;
      const v = values();
      const key = JSON.stringify(v);
      if (key !== lastKey) {
        lastKey = key;
        edl = mockEdl(tpl, v, true);
      }
      const t = reduce ? (edl.motionGraphics[0]?.startSec || 0) + 1.2 : ((now - t0) / 1000) % MOCK_DURATION;
      drawMock(ctx, canvas.width, canvas.height, tpl, t, edl);
      if (!reduce) ui.anim = requestAnimationFrame(frame);
    };
    ui.anim = requestAnimationFrame(frame);
    el.querySelector("[data-field]")?.focus();
  }

  // ---------------------------------------------------------------- text & titles
  function renderText(el) {
    const D = data();
    const L = core().labels;
    el.innerHTML = `
      <label class="bv-stack bv-tpl-custom">Your words (optional)<input type="text" id="bvTplCustom" maxlength="60" placeholder="Type your own words to use instead" /></label>
      <p class="bv-tpl-note">Click a style to drop it on the video at the playhead (${esc(host.formatTimecode(state.playheadSec || 0, store.edl.fps || 30))}). You can change the words in the Inspector later.</p>
      ${D.TEXT_PACKS.map(
        (pack) => `<h4 class="bv-tpl-pack">${esc(pack.label)}</h4>
        <div class="bv-tpl-chips" role="group" aria-label="${esc(pack.label)}">
          ${pack.items
            .map((item, i) => {
              const label = item.type === "number_counter" ? `${item.title} ${item.prefix}${formatCounterValue(item.toValue, 0, item.toValue, item.prefix)}${item.suffix}` : item.title;
              return `<button type="button" class="bv-tpl-chip" data-pack="${esc(pack.id)}" data-idx="${i}" title="${esc(item.subtitle || label)}"><span class="bv-tpl-chip-type">${esc(L.type[item.type] || "Text")}</span><span>${esc(label)}</span></button>`;
            })
            .join("")}
        </div>`
      ).join("")}`;
    el.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-pack]");
      if (!chip) return;
      const pack = D.TEXT_PACKS.find((p) => p.id === chip.dataset.pack);
      const item = pack?.items[Number(chip.dataset.idx)];
      if (!item) return;
      const custom = el.querySelector("#bvTplCustom").value.trim().slice(0, 60);
      const ov = core().buildOverlay(custom ? { ...item, title: custom } : item, {}, item.accentColor || "#38D6C4");
      if (insertGraphic(ov)) close();
    });
  }

  // ---------------------------------------------------------------- ideas & hooks
  function copyText(text, btn) {
    const done = () => {
      if (!btn) return;
      const old = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => (btn.textContent = old), 1200);
    };
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch {
        host.showToast("Select the text and press Ctrl+C to copy.", "error");
      }
      ta.remove();
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }

  function renderIdeas(el) {
    const saved = readStore(IDEAS_KEY, { topic: "", lang: "en", format: "shorts" });
    el.innerHTML = `
      <div class="bv-tpl-ideaform">
        <label class="bv-stack">Topic<input type="text" id="bvIdeaTopic" maxlength="50" placeholder="What is your video about? e.g. SIP investing, home workout, Diwali sale" value="${esc(saved.topic || "")}" /></label>
        <div class="bv-tpl-idearow">
          <select id="bvIdeaLang" aria-label="Language"><option value="en">English</option><option value="hinglish">Hinglish</option></select>
          <select id="bvIdeaFormat" aria-label="Format"><option value="shorts">Shorts / Reels</option><option value="youtube">YouTube video</option></select>
          <button type="button" class="btn btn-primary" id="bvIdeaGo">Write ideas</button>
        </div>
      </div>
      <p class="bv-tpl-note">Works offline and is free. Put a hook on your video as a title, or send the whole plan to AI Auto-Cut.</p>
      <div class="bv-tpl-ideaout" aria-live="polite"></div>`;
    const topic = el.querySelector("#bvIdeaTopic");
    const lang = el.querySelector("#bvIdeaLang");
    const format = el.querySelector("#bvIdeaFormat");
    const out = el.querySelector(".bv-tpl-ideaout");
    lang.value = saved.lang === "hinglish" ? "hinglish" : "en";
    format.value = saved.format === "youtube" ? "youtube" : "shorts";
    let idea = null;
    const write = (reseed) => {
      const t = topic.value.trim().slice(0, 50);
      if (!t) {
        topic.focus();
        out.innerHTML = `<p class="bv-tpl-note">Type a topic first, like “home workout” or “Diwali sweets”.</p>`;
        return;
      }
      if (reseed) ui.ideasSeed += 1;
      writeStore(IDEAS_KEY, { topic: t, lang: lang.value, format: format.value });
      idea = core().writeIdeas(t, lang.value, format.value, ui.ideasSeed);
      out.innerHTML = `
        <h4 class="bv-tpl-pack">Hooks for the first 3 seconds</h4>
        <ul class="bv-tpl-ideas">${idea.hooks
          .map(
            (h, i) => `<li><span>${esc(h)}</span><span class="bv-tpl-ideabtns"><button type="button" class="btn btn-xs" data-copy-hook="${i}">Copy</button><button type="button" class="btn btn-xs" data-title-card="${i}">Put on video</button></span></li>`
          )
          .join("")}</ul>
        <h4 class="bv-tpl-pack">${idea.format === "youtube" ? "Video titles" : "Titles / cover text"}</h4>
        <ul class="bv-tpl-ideas">${idea.titles.map((h, i) => `<li><span>${esc(h)}</span><span class="bv-tpl-ideabtns"><button type="button" class="btn btn-xs" data-copy-title="${i}">Copy</button></span></li>`).join("")}</ul>
        <h4 class="bv-tpl-pack">60-second plan</h4>
        <table class="bv-tpl-outline"><tbody>${idea.outline.map(([w, what, how]) => `<tr><td>${esc(w)}</td><td>${esc(what)}</td><td>${esc(how)}</td></tr>`).join("")}</tbody></table>
        <h4 class="bv-tpl-pack">Description &amp; hashtags</h4>
        <textarea class="bv-tpl-desc" rows="5" aria-label="Description and hashtags">${esc(idea.description)}</textarea>
        <div class="bv-tpl-actions">
          <button type="button" class="btn btn-xs" data-copy-desc>Copy description</button>
          <button type="button" class="btn btn-xs" data-more>More ideas</button>
          <button type="button" class="btn btn-primary" data-use-plan>Use this plan for AI Auto-Cut</button>
        </div>`;
    };
    el.querySelector("#bvIdeaGo").addEventListener("click", () => write(true));
    topic.addEventListener("keydown", (e) => {
      if (e.key === "Enter") write(true);
    });
    out.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b || !idea) return;
      if (b.dataset.copyHook !== undefined) return copyText(idea.hooks[Number(b.dataset.copyHook)], b);
      if (b.dataset.copyTitle !== undefined) return copyText(idea.titles[Number(b.dataset.copyTitle)], b);
      if (b.hasAttribute("data-copy-desc")) return copyText(out.querySelector(".bv-tpl-desc").value, b);
      if (b.hasAttribute("data-more")) return write(true);
      if (b.dataset.titleCard !== undefined) {
        if (!hasFootage()) return host.showToast("Import a video first (or try the sample clip), then put the hook on it.", "error");
        state.playheadSec = 0;
        const g = insertGraphic({ type: "headline_wall", title: idea.hooks[Number(b.dataset.titleCard)].toUpperCase().slice(0, 60), subtitle: "", accentColor: "#F5A524" }, "Hook title");
        if (g) close();
        return;
      }
      if (b.hasAttribute("data-use-plan")) {
        setPrompt(idea.plan);
        close();
        host.switchPage("aicut");
        $("aiCutPromptInput")?.focus();
        host.showToast("Plan written into the AI direction. Press Run AI Auto-Cut when your video is in.");
      }
    });
    if (saved.topic) write(false);
    else topic.focus();
  }

  // ---------------------------------------------------------------- commands
  const reg = (id, title, group, run, extra = {}) => registry.register({ id, title, group, run, ...extra });
  reg("templates.open", "Templates & Ideas…", "Templates", () => open("templates"), { keywords: "template look style reel shorts youtube diwali festival hinglish preset" });
  reg("templates.text", "Add Text & Titles…", "Templates", () => open("text"), { keywords: "hook cta offer price list wish title text" });
  reg("templates.ideas", "Hook & Idea Writer…", "Templates", () => open("ideas"), { keywords: "ideas hooks titles hashtags description script" });
  reg("templates.refit", "Re-fit Template Text to Video Length", "Templates", () => refit(), {
    keywords: "template graphics timing",
    enabled: () => Boolean(store.edl.templateLook?.id)
  });

  return { open, close, applyTemplate, refit, insertGraphic };
}
