/**
 * Belvoid Studio Web Lite — Template library (`edit/template-library.js`)
 *
 * One window with three tabs:
 *  - Templates: 42 ready-made looks (Shorts, YouTube, podcast, shop, festivals, Hinglish...).
 *    Fill in a few words, press Use, and the canvas shape, caption look, colour grade,
 *    transitions and timed text graphics are set in one undo step. The AI direction is
 *    filled too, so Auto-Direct follows the same plan. No AI credits are spent to apply one.
 *  - Text & titles: single hooks, calls to action, offers, lists and wishes, dropped in at
 *    the playhead.
 *  - Ideas & hooks: an offline writer for hooks, titles, a 60-second outline and hashtags,
 *    in English or Hinglish.
 * Data lives in edit/template-library-data.js. Every timeline change goes through
 * window.BelvoidStudioBridge (studio-app.js), which uses the editor's own setEdl.
 */
(function (global) {
  "use strict";

  const doc = global.document;
  const DATA = global.BelvoidTemplateData;
  const LAST_KEY = "bv_tpl_lib_last_v1";
  const FIELDS_KEY = "bv_tpl_lib_fields_v1";
  if (!DATA) return;

  const $ = (sel, root) => (root || doc).querySelector(sel);
  const bridge = () => global.BelvoidStudioBridge || null;
  const motion = () => global.TaxtronMotion || null;
  const reduceMotion = () => global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, attrs, children) {
    const node = doc.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === undefined || v === null || v === false) return;
      if (k === "text") node.textContent = v;
      else if (k === "class") node.className = v;
      else node.setAttribute(k, v === true ? "" : v);
    });
    (children || []).forEach((c) => c && node.appendChild(typeof c === "string" ? doc.createTextNode(c) : c));
    return node;
  }

  function toast(msg, variant) {
    const b = bridge();
    if (b) b.toast(msg, variant || "gold");
  }

  function readStore(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function writeStore(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // private mode
    }
  }

  /* ------------------------------------------------------------------ text fill-ins */
  const cap1 = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

  function fillText(str, values) {
    return String(str == null ? "" : str)
      .replace(/\{(\w+)\}/g, (m, key) => {
        const lower = key.charAt(0).toLowerCase() + key.slice(1);
        const v = values[key] != null ? values[key] : values[lower];
        if (v == null) return m;
        return key !== lower ? cap1(String(v)) : String(v);
      })
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function fillNumber(v, values) {
    const n = Number(String(fillText(v, values)).replace(/[^0-9.\-]/g, ""));
    return Number.isFinite(n) ? n : 0;
  }

  function fieldValues(tpl, overrides) {
    const out = {};
    (tpl.fields || []).forEach((fd) => {
      const v = overrides && typeof overrides[fd.key] === "string" ? overrides[fd.key].trim() : "";
      out[fd.key] = (v || fd.def || "").slice(0, 60);
    });
    return out;
  }

  function buildOverlay(raw, values, accent) {
    const ov = {
      type: raw.type,
      title: fillText(raw.title, values).slice(0, 60),
      subtitle: fillText(raw.subtitle || "", values).slice(0, 70),
      bullets: Array.isArray(raw.bullets) ? raw.bullets.map((b) => fillText(b, values).slice(0, 48)).filter(Boolean).slice(0, 3) : [],
      fromValue: fillNumber(raw.fromValue || 0, values),
      toValue: fillNumber(raw.toValue || 0, values),
      prefix: raw.prefix || "",
      suffix: raw.suffix || "",
      accentColor: raw.accentColor || accent || "#38d6c4"
    };
    if (raw.fullscreen) ov.fullscreen = true;
    return ov;
  }

  /**
   * Place a template's scenes on a timeline of `duration` seconds without overlaps.
   * Short videos keep fewer scenes: under 4 s only the first, under 9 s the first and last.
   */
  function layoutScenes(scenes, duration) {
    const D = Number(duration) || 0;
    if (D < 1.2 || !Array.isArray(scenes) || scenes.length === 0) return [];
    let list = scenes.slice();
    if (D < 4) list = [list[0]];
    else if (D < 9 && list.length > 2) list = [list[0], list[list.length - 1]];
    const want = (s) => (s.at === "start" ? 0.15 : s.at === "end" ? D - s.dur - 0.1 : D * Number(s.at));
    // Drop middle scenes until everything fits in about 90% of the video.
    const total = (arr) => arr.reduce((a, s) => a + s.dur + 0.2, 0);
    while (list.length > 2 && total(list) > D * 0.9) list.splice(Math.floor(list.length / 2), 1);
    list.sort((a, b) => want(a) - want(b));
    const out = [];
    let prevEnd = 0;
    list.forEach((s, i) => {
      const next = list[i + 1];
      let start = Math.max(want(s), prevEnd + 0.15, 0);
      let end = Math.min(start + s.dur, D - 0.05);
      if (next) end = Math.min(end, Math.max(want(next) - 0.15, start + 1));
      if (end - start < 0.9) {
        if (D < 4) {
          start = 0.1;
          end = Math.max(start + 0.6, D - 0.1);
        } else return;
      }
      out.push({ scene: s, startSec: Math.round(start * 1000) / 1000, endSec: Math.round(end * 1000) / 1000 });
      prevEnd = end;
    });
    return out;
  }

  function buildTemplateOverlays(tpl, values, duration) {
    return layoutScenes(tpl.scenes, duration).map(({ scene, startSec, endSec }) => ({
      ...buildOverlay(scene.ov, values, tpl.accent),
      startSec,
      endSec
    }));
  }

  /* ------------------------------------------------------------------ mock preview */
  const GRADE_BG = {
    none: ["#3a4a63", "#1d2638"],
    cinema_teal: ["#1f5b63", "#4a2c1a"],
    warm_vlog: ["#8a5a2b", "#2f1d12"],
    punchy_brand: ["#5b2a86", "#132a5a"],
    noir_contrast: ["#3a3a3a", "#0a0a0a"],
    clean_studio: ["#a9b6c8", "#4b5a70"],
    film_grain: ["#6b5a45", "#211c16"]
  };

  function drawMockFrame(ctx, w, h, tpl, t, overlays, captionWords) {
    const [c1, c2] = GRADE_BG[tpl.grade] || GRADE_BG.none;
    const g = ctx.createLinearGradient(0, 0, w * 0.4, h);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // A simple person silhouette so the graphics read as "on top of a video".
    const m = Math.min(w, h);
    const cx = w * 0.5;
    const headY = h * (w > h ? 0.42 : 0.4);
    ctx.save();
    ctx.fillStyle = "rgba(10, 14, 24, 0.55)";
    ctx.beginPath();
    ctx.arc(cx, headY, m * 0.13, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx, headY + m * 0.42, m * 0.3, m * 0.26, 0, Math.PI, 0);
    ctx.fill();
    ctx.restore();
    const M = motion();
    if (!M) return;
    if (captionWords && typeof M.drawKineticCaptions === "function") {
      const cStart = Math.floor(t / 2) * 2;
      const words = captionWords.map((text, i) => ({
        text,
        startSec: cStart + i * 0.35,
        endSec: cStart + i * 0.35 + 0.35,
        highlight: i === 1
      }));
      try {
        M.drawKineticCaptions(ctx, { startSec: cStart, endSec: cStart + 1.9, words }, t, w, h, {
          ...(tpl.caption || {}),
          aspectRatio: tpl.aspect
        });
      } catch {
        // preview only
      }
    }
    overlays.forEach((ov) => {
      try {
        M.drawMotionOverlay(ctx, ov, t, w, h);
      } catch {
        // preview only
      }
    });
  }

  const MOCK_DURATION = 15;
  const CAPTION_SAMPLE = {
    en: ["This", "changes", "everything"],
    hinglish: ["Yeh", "dekhna", "zaroori"]
  };

  function sizeCanvas(canvas, aspect, cssLong) {
    const dpr = Math.min(2, global.devicePixelRatio || 1);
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
    const values = fieldValues(tpl, {});
    const overlays = buildTemplateOverlays(tpl, values, MOCK_DURATION);
    const first = overlays[0];
    const t = first ? first.startSec + Math.min(1.3, (first.endSec - first.startSec) * 0.6) : 1;
    drawMockFrame(ctx, canvas.width, canvas.height, tpl, t, overlays, null);
  }

  /* ------------------------------------------------------------------ state */
  const ui = {
    dialog: null,
    tab: "templates",
    cat: "all",
    query: "",
    detail: null,
    anim: 0,
    pending: null,
    pendingTimer: 0,
    lastApplied: readStore(LAST_KEY, null),
    savedFields: readStore(FIELDS_KEY, {}),
    ideasSeed: 0,
    thumbObserver: null
  };

  /* ------------------------------------------------------------------ applying */
  function lookFor(tpl, values, opts) {
    const o = opts || {};
    return {
      aspect: tpl.aspect,
      family: tpl.family,
      caption: { ...(tpl.caption || {}) },
      colorGrade: tpl.grade,
      vignette: tpl.grade === "film_grain" || tpl.grade === "noir_contrast",
      transition: tpl.transition,
      brandCornerTag: tpl.corner ? fillText(tpl.corner, values).toUpperCase() : "",
      prompt: o.setPrompt === false ? "" : fillText(tpl.prompt, values),
      replaceAutoOverlays: o.replaceAuto !== false
    };
  }

  function rememberApplied(tpl, values, resultOverlays, added) {
    const b = bridge();
    const wanted = new Set(added.map((a) => `${a.type}|${a.title}`));
    const keys = (resultOverlays || []).filter((ov) => wanted.has(`${ov.type}|${ov.title}`)).map((ov) => b.overlayKey(ov));
    ui.lastApplied = { id: tpl.id, keys };
    writeStore(LAST_KEY, ui.lastApplied);
    ui.savedFields[tpl.id] = values;
    writeStore(FIELDS_KEY, ui.savedFields);
  }

  function applyNow(tpl, values, opts) {
    const b = bridge();
    if (!b) return false;
    const duration = b.getDuration();
    const added = buildTemplateOverlays(tpl, values, duration);
    const look = {
      ...lookFor(tpl, values, opts),
      overlays: added,
      removeOverlayKeys: ui.lastApplied && Array.isArray(ui.lastApplied.keys) ? ui.lastApplied.keys : []
    };
    const res = b.applyLook(look);
    if (!res.applied) return false;
    rememberApplied(tpl, values, res.overlays, added);
    b.seek(0.05);
    toast(
      `${tpl.name} applied: ${added.length} text graphic${added.length === 1 ? "" : "s"}, captions, colour and transitions. Ctrl+Z undoes it. Press Auto-Direct to let the AI cut it the same way.`
    );
    return true;
  }

  function stopPending() {
    if (ui.pendingTimer) global.clearInterval(ui.pendingTimer);
    ui.pendingTimer = 0;
    ui.pending = null;
  }

  // Wait for footage (an upload or the sample reel), then add the graphics.
  function applyWhenFootageArrives(tpl, values, opts) {
    stopPending();
    ui.pending = { tpl, values, opts, since: Date.now() };
    ui.pendingTimer = global.setInterval(() => {
      const b = bridge();
      if (!ui.pending || !b) return stopPending();
      if (Date.now() - ui.pending.since > 15 * 60 * 1000) return stopPending();
      if (b.hasClips() && b.getDuration() > 0.5) {
        const p = ui.pending;
        stopPending();
        global.setTimeout(() => applyNow(p.tpl, p.values, p.opts), 250);
      }
    }, 700);
  }

  function useTemplate(tpl, values, mode, opts) {
    const b = bridge();
    if (!b) return;
    if (b.hasClips() && b.getDuration() > 0.5) {
      closeDialog();
      applyNow(tpl, values, opts);
      return;
    }
    // No footage yet: set the look now, add the graphics when a video arrives.
    b.applyLook(lookFor(tpl, values, opts));
    applyWhenFootageArrives(tpl, values, opts);
    closeDialog();
    if (mode === "sample") {
      b.loadSample();
    } else {
      toast(`${tpl.name} is ready. Add your video and the text graphics go on by themselves.`);
      const up = $("#stageUploadBtn") || $("#uploadZone") || $("input[type=file]");
      if (up) up.click();
    }
  }

  function insertTextItem(item, customText) {
    const b = bridge();
    if (!b) return;
    if (!b.hasClips() || b.getDuration() <= 0.5) {
      toast("Add a video first (or press Try Sample Reel), then drop text on it.", "error");
      return;
    }
    const D = b.getDuration();
    const dur = item.type === "glass_card" ? 3.2 : 2.4;
    const start = Math.max(0, Math.min(b.getCurrentTime(), D - Math.min(dur, D) + 0.0));
    const end = Math.min(D, start + dur);
    const raw = customText ? { ...item, title: customText } : item;
    const ov = { ...buildOverlay(raw, {}, item.accentColor || "#38d6c4"), startSec: start, endSec: Math.max(start + 0.6, end) };
    const clash = b.getOverlays().some((o) => o.startSec < ov.endSec && o.endSec > ov.startSec);
    b.addOverlays([ov]);
    b.seek(start + 0.5);
    closeDialog();
    toast(
      `"${ov.title}" added at ${start.toFixed(1)} s. Edit its words in the FX tab on the right.` +
        (clash ? " It shares the screen with another graphic there; move or delete one in the FX tab if it looks busy." : "")
    );
  }

  /* ------------------------------------------------------------------ dialog */
  function closeDialog() {
    cancelAnimationFrame(ui.anim);
    ui.anim = 0;
    if (ui.dialog && ui.dialog.open) ui.dialog.close();
  }

  function buildDialog() {
    const close = el("button", { type: "button", class: "icon-btn kit-close", "aria-label": "Close templates", text: "×" });
    const tabs = el("div", { class: "tpl-lib-tabs", role: "tablist", "aria-label": "Template library sections" }, [
      tabBtn("templates", "Templates"),
      tabBtn("text", "Text & titles"),
      tabBtn("ideas", "Ideas & hooks")
    ]);
    const body = el("div", { class: "tpl-lib-body", id: "tplLibBody" });
    const dlg = el("dialog", { class: "kit-dialog tpl-lib", id: "tplLibDialog", "aria-labelledby": "tplLibTitle" }, [
      el("div", { class: "kit-dialog-head tpl-lib-head" }, [
        el("div", {}, [
          el("h2", { id: "tplLibTitle", text: "Templates & ideas" }),
          el("p", { class: "tpl-lib-sub", text: "Ready-made looks for your video. Free to use, no AI credits needed." })
        ]),
        close
      ]),
      tabs,
      body
    ]);
    close.addEventListener("click", closeDialog);
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) closeDialog();
    });
    dlg.addEventListener("close", () => {
      cancelAnimationFrame(ui.anim);
      ui.anim = 0;
    });
    tabs.addEventListener("click", (e) => {
      const t = e.target.closest("[data-tab]");
      if (t) showTab(t.dataset.tab);
    });
    tabs.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const order = ["templates", "text", "ideas"];
      const i = order.indexOf(ui.tab);
      const next = order[(i + (e.key === "ArrowRight" ? 1 : order.length - 1)) % order.length];
      showTab(next);
      const btn = tabs.querySelector(`[data-tab="${next}"]`);
      if (btn) btn.focus();
    });
    doc.body.appendChild(dlg);
    return dlg;
  }

  function tabBtn(id, label) {
    return el("button", { type: "button", role: "tab", class: "tpl-lib-tab", "data-tab": id, id: `tplTab-${id}`, "aria-controls": "tplLibBody", text: label });
  }

  function openDialog(tab, templateId) {
    if (!ui.dialog) ui.dialog = buildDialog();
    if (!ui.dialog.open) {
      if (typeof ui.dialog.showModal === "function") ui.dialog.showModal();
      else ui.dialog.setAttribute("open", "");
    }
    ui.detail = null;
    showTab(tab || "templates");
    if (templateId) {
      const tpl = DATA.TEMPLATES.find((t) => t.id === templateId);
      if (tpl) showDetail(tpl);
    }
  }

  function showTab(tab) {
    ui.tab = tab;
    cancelAnimationFrame(ui.anim);
    ui.anim = 0;
    ui.dialog.querySelectorAll(".tpl-lib-tab").forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
    });
    const body = $("#tplLibBody", ui.dialog);
    body.setAttribute("aria-labelledby", `tplTab-${tab}`);
    body.setAttribute("role", "tabpanel");
    body.replaceChildren();
    body.scrollTop = 0;
    if (tab === "text") renderTextTab(body);
    else if (tab === "ideas") renderIdeasTab(body);
    else if (ui.detail) renderDetail(body, ui.detail);
    else renderGrid(body);
  }

  /* ------------------------------------------------------------------ templates grid */
  function matches(tpl) {
    if (ui.cat !== "all" && tpl.cat !== ui.cat) return false;
    const q = ui.query.trim().toLowerCase();
    if (!q) return true;
    return [tpl.name, tpl.does, tpl.cat, tpl.aspect, tpl.prompt].join(" ").toLowerCase().includes(q);
  }

  function renderGrid(body) {
    const search = el("input", {
      type: "search",
      class: "studio-input tpl-lib-search",
      placeholder: "Search: diwali, podcast, review, hinglish...",
      "aria-label": "Search templates",
      value: ui.query
    });
    const chips = el(
      "div",
      { class: "tpl-lib-cats", role: "group", "aria-label": "Template categories" },
      DATA.CATEGORIES.map((c) =>
        el("button", { type: "button", class: `recipe-chip${ui.cat === c.id ? " active" : ""}`, "aria-pressed": String(ui.cat === c.id), "data-cat": c.id, text: c.label })
      )
    );
    const grid = el("div", { class: "tpl-lib-grid", role: "list" });
    const count = el("p", { class: "tpl-lib-count", "aria-live": "polite" });
    body.append(el("div", { class: "tpl-lib-tools" }, [search, chips]), count, grid);

    const fill = () => {
      grid.replaceChildren();
      const list = DATA.TEMPLATES.filter(matches);
      count.textContent = list.length
        ? `${list.length} template${list.length === 1 ? "" : "s"}${ui.lastApplied ? "" : " • pick one to fill in your words"}`
        : "No template matches that. Try another word.";
      list.forEach((tpl) => grid.appendChild(card(tpl)));
      observeThumbs(grid);
    };
    search.addEventListener("input", () => {
      ui.query = search.value;
      fill();
    });
    chips.addEventListener("click", (e) => {
      const c = e.target.closest("[data-cat]");
      if (!c) return;
      ui.cat = c.dataset.cat;
      chips.querySelectorAll("[data-cat]").forEach((b) => {
        const on = b.dataset.cat === ui.cat;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      fill();
    });
    grid.addEventListener("click", (e) => {
      const c = e.target.closest("[data-tpl]");
      if (!c) return;
      const tpl = DATA.TEMPLATES.find((t) => t.id === c.dataset.tpl);
      if (tpl) showDetail(tpl);
    });
    fill();
  }

  function card(tpl) {
    const canvas = el("canvas", { class: "tpl-thumb", "aria-hidden": "true", "data-thumb": tpl.id });
    sizeCanvas(canvas, tpl.aspect, 132);
    const used = ui.lastApplied && ui.lastApplied.id === tpl.id;
    return el("button", { type: "button", class: "tpl-card", role: "listitem", "data-tpl": tpl.id, "aria-label": `${tpl.name}. ${tpl.does}` }, [
      el("span", { class: "tpl-thumb-wrap" }, [canvas, el("span", { class: "tpl-aspect", text: tpl.aspect })]),
      el("span", { class: "tpl-card-name", text: tpl.name }),
      el("span", { class: "tpl-card-does", text: tpl.does }),
      used ? el("span", { class: "tpl-card-used", text: "Last used" }) : null
    ]);
  }

  function observeThumbs(root) {
    const pending = [...root.querySelectorAll("canvas[data-thumb]")];
    const draw = (cv) => {
      const tpl = DATA.TEMPLATES.find((t) => t.id === cv.dataset.thumb);
      if (tpl && !cv.dataset.drawn) {
        cv.dataset.drawn = "1";
        drawThumb(cv, tpl);
      }
    };
    if (!("IntersectionObserver" in global)) return pending.forEach(draw);
    if (ui.thumbObserver) ui.thumbObserver.disconnect();
    ui.thumbObserver = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && draw(en.target)),
      { root: $("#tplLibBody", ui.dialog), rootMargin: "200px" }
    );
    pending.forEach((cv) => ui.thumbObserver.observe(cv));
  }

  /* ------------------------------------------------------------------ template detail */
  function showDetail(tpl) {
    ui.detail = tpl;
    ui.tab = "templates";
    showTab("templates");
  }

  function renderDetail(body, tpl) {
    const b = bridge();
    const hasFootage = Boolean(b && b.hasClips() && b.getDuration() > 0.5);
    const saved = ui.savedFields[tpl.id] || {};
    const back = el("button", { type: "button", class: "btn-chip tpl-back", text: "← All templates" });
    const canvas = el("canvas", { class: "tpl-preview", role: "img", "aria-label": `Moving preview of ${tpl.name}` });
    sizeCanvas(canvas, tpl.aspect, tpl.aspect === "16:9" ? 380 : 340);

    const inputs = (tpl.fields || []).map((fd) => {
      const id = `tplf-${tpl.id}-${fd.key}`;
      const input = el("input", {
        id,
        type: "text",
        class: "studio-input",
        maxlength: "60",
        "data-field": fd.key,
        placeholder: fd.def,
        value: saved[fd.key] && saved[fd.key] !== fd.def ? saved[fd.key] : ""
      });
      return el("div", { class: "tpl-field" }, [el("label", { for: id, text: fd.label }), input]);
    });
    const promptToggle = el("input", { type: "checkbox", id: "tplSetPrompt", checked: true });
    const replaceToggle = el("input", { type: "checkbox", id: "tplReplaceAuto", checked: true });
    const opts = el("div", { class: "tpl-opts" }, [
      el("label", { class: "tpl-check" }, [promptToggle, " Also write the AI direction (Auto-Direct follows this look)"]),
      el("label", { class: "tpl-check" }, [replaceToggle, " Replace the AI's automatic text graphics"])
    ]);

    const primary = el("button", {
      type: "button",
      class: "btn btn-primary tpl-use",
      text: hasFootage ? "Use this template" : "Use with my video"
    });
    const sample = hasFootage ? null : el("button", { type: "button", class: "btn btn-ghost tpl-sample", text: "Try it on the sample video" });
    const sceneList = el(
      "ol",
      { class: "tpl-scenes", "aria-label": "What gets added" },
      tpl.scenes.map((s) =>
        el("li", {}, [
          el("span", { class: "tpl-scene-when", text: s.at === "start" ? "Start" : s.at === "end" ? "End" : `${Math.round(Number(s.at) * 100)}%` }),
          el("span", { class: "tpl-scene-what", "data-scene-title": "1" })
        ])
      )
    );
    const facts = el("p", {
      class: "tpl-facts",
      text: `${tpl.aspect} • ${labelFamily(tpl.family)} • ${labelGrade(tpl.grade)} colour • ${labelTransition(tpl.transition)}`
    });

    body.append(
      el("div", { class: "tpl-detail" }, [
        el("div", { class: "tpl-detail-preview" }, [canvas]),
        el("div", { class: "tpl-detail-side" }, [
          back,
          el("h3", { class: "tpl-detail-name", text: tpl.name }),
          el("p", { class: "tpl-detail-does", text: tpl.does }),
          facts,
          inputs.length ? el("div", { class: "tpl-fields" }, inputs) : null,
          el("p", { class: "tpl-mini-head", text: "Text graphics it adds" }),
          sceneList,
          opts,
          el("div", { class: "tpl-actions" }, [primary, sample]),
          el("p", {
            class: "tpl-note",
            text: hasFootage
              ? "Your hand-made edits stay. One Ctrl+Z takes the whole template back off."
              : "The look is set now; the text graphics are placed when your video is in."
          })
        ])
      ])
    );

    const currentValues = () => {
      const o = {};
      body.querySelectorAll("[data-field]").forEach((i) => (o[i.dataset.field] = i.value));
      return fieldValues(tpl, o);
    };
    const updateScenes = () => {
      const vals = currentValues();
      sceneList.querySelectorAll("[data-scene-title]").forEach((span, i) => {
        const ov = tpl.scenes[i].ov;
        span.textContent = fillText(ov.title, vals) + (ov.subtitle ? ` — ${fillText(ov.subtitle, vals)}` : "");
      });
    };
    updateScenes();
    body.addEventListener("input", (e) => {
      if (e.target.closest("[data-field]")) updateScenes();
    });
    back.addEventListener("click", () => {
      ui.detail = null;
      showTab("templates");
    });
    const run = (mode) =>
      useTemplate(tpl, currentValues(), mode, { setPrompt: promptToggle.checked, replaceAuto: replaceToggle.checked });
    primary.addEventListener("click", () => run("upload"));
    if (sample) sample.addEventListener("click", () => run("sample"));

    startPreview(canvas, tpl, currentValues);
    const firstInput = body.querySelector("[data-field]");
    if (firstInput && !("ontouchstart" in global)) firstInput.focus();
  }

  function startPreview(canvas, tpl, getValues) {
    cancelAnimationFrame(ui.anim);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const words = CAPTION_SAMPLE[tpl.cat === "hinglish" ? "hinglish" : "en"];
    const t0 = performance.now();
    const frame = (now) => {
      if (!canvas.isConnected) return;
      const vals = getValues();
      const overlays = buildTemplateOverlays(tpl, vals, MOCK_DURATION);
      const t = reduceMotion()
        ? overlays[0]
          ? overlays[0].startSec + 1.2
          : 1
        : ((now - t0) / 1000) % MOCK_DURATION;
      drawMockFrame(ctx, canvas.width, canvas.height, tpl, t, overlays, words);
      if (!reduceMotion()) ui.anim = requestAnimationFrame(frame);
    };
    ui.anim = requestAnimationFrame(frame);
  }

  const FAMILY_LABEL = { brand: "Brand", vlog: "Vlog", "2d": "2D motion", "3d_captions": "3D captions", "3d_graphics": "3D graphics" };
  const GRADE_LABEL = {
    none: "Natural",
    cinema_teal: "Cinema teal",
    warm_vlog: "Warm golden",
    punchy_brand: "Punchy",
    noir_contrast: "Noir",
    clean_studio: "Clean studio",
    film_grain: "Film grain"
  };
  const TRANSITION_LABEL = {
    cut: "Hard cuts",
    whip_pan: "Whip pans",
    zoom_in: "Zoom pulses",
    dissolve: "Dissolves",
    glitch: "Glitch cuts",
    shake: "Impact shakes"
  };
  const labelFamily = (k) => FAMILY_LABEL[k] || k;
  const labelGrade = (k) => GRADE_LABEL[k] || k;
  const labelTransition = (k) => TRANSITION_LABEL[k] || k;

  /* ------------------------------------------------------------------ text & titles */
  const TYPE_LABEL = {
    headline_wall: "Banner",
    callout_2d: "Badge",
    plate_3d: "3D plate",
    brand_pr_badge: "Name badge",
    glass_card: "List card",
    number_counter: "Counter",
    card_3d: "3D card"
  };

  function renderTextTab(body) {
    const custom = el("input", {
      type: "text",
      class: "studio-input",
      id: "tplCustomText",
      maxlength: "60",
      placeholder: "Optional: type your own words to use instead"
    });
    body.append(
      el("div", { class: "tpl-text-top" }, [
        el("label", { for: "tplCustomText", class: "tpl-mini-head", text: "Your words (optional)" }),
        custom,
        el("p", { class: "tpl-note", text: "Click any style below to drop it on the video at the playhead. You can change the words later in the FX tab." })
      ])
    );
    DATA.TEXT_PACKS.forEach((pack) => {
      const row = el(
        "div",
        { class: "tpl-text-row", role: "group", "aria-label": pack.label },
        pack.items.map((item, i) => {
          const label = item.type === "number_counter" ? `${item.title} ${item.prefix}${item.toValue}${item.suffix}` : item.title;
          return el("button", { type: "button", class: "tpl-text-chip", "data-pack": pack.id, "data-idx": String(i), title: item.subtitle || label }, [
            el("span", { class: "tpl-text-type", text: TYPE_LABEL[item.type] || "Text" }),
            el("span", { class: "tpl-text-label", text: label })
          ]);
        })
      );
      body.append(el("h3", { class: "tpl-pack-head", text: pack.label }), row);
    });
    body.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-pack]");
      if (!chip) return;
      const pack = DATA.TEXT_PACKS.find((p) => p.id === chip.dataset.pack);
      const item = pack && pack.items[Number(chip.dataset.idx)];
      if (item) insertTextItem(item, custom.value.trim().slice(0, 60));
    });
  }

  /* ------------------------------------------------------------------ ideas & hooks */
  function pickSome(list, n, seed) {
    const arr = list.slice();
    let s = (seed * 9301 + 49297) % 233280 || 7;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = Math.floor((s / 233280) * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, n);
  }

  function hashtagsFor(topic, lang, format) {
    const words = topic
      .toLowerCase()
      .replace(/[^a-z0-9ऀ-ॿ ]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2)
      .slice(0, 3);
    const joined = words.join("");
    const tags = [];
    if (joined) tags.push(`#${joined}`, `#${joined}tips`);
    words.forEach((w) => w !== joined && tags.push(`#${w}`));
    const base = DATA.IDEAS.hashtagsByFormat[lang === "hinglish" ? "hinglish" : format] || [];
    return [...new Set([...tags, ...base])].slice(0, 10);
  }

  function copyText(text, btn) {
    const done = () => {
      if (!btn) return;
      const old = btn.textContent;
      btn.textContent = "Copied";
      global.setTimeout(() => (btn.textContent = old), 1200);
    };
    if (global.navigator.clipboard && global.isSecureContext) {
      global.navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    } else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done) {
    const ta = el("textarea", { class: "sr-only", "aria-hidden": "true" });
    ta.value = text;
    doc.body.appendChild(ta);
    ta.select();
    try {
      doc.execCommand("copy");
      done();
    } catch {
      toast("Select the text and press Ctrl+C to copy.", "error");
    }
    ta.remove();
  }

  function renderIdeasTab(body) {
    const saved = readStore("bv_tpl_ideas_v1", { topic: "", lang: "en", format: "shorts" });
    const topic = el("input", {
      type: "text",
      id: "ideaTopic",
      class: "studio-input",
      maxlength: "50",
      placeholder: "What is your video about? e.g. SIP investing, home workout, Diwali sale",
      value: saved.topic || ""
    });
    const lang = el("select", { id: "ideaLang", class: "studio-select", "aria-label": "Language" }, [
      el("option", { value: "en", text: "English" }),
      el("option", { value: "hinglish", text: "Hinglish" })
    ]);
    lang.value = saved.lang === "hinglish" ? "hinglish" : "en";
    const format = el("select", { id: "ideaFormat", class: "studio-select", "aria-label": "Format" }, [
      el("option", { value: "shorts", text: "Shorts / Reels" }),
      el("option", { value: "youtube", text: "YouTube video" })
    ]);
    format.value = saved.format === "youtube" ? "youtube" : "shorts";
    const go = el("button", { type: "button", class: "btn btn-primary", id: "ideaGo", text: "Write ideas" });
    const out = el("div", { class: "idea-out", "aria-live": "polite" });
    body.append(
      el("div", { class: "idea-form" }, [
        el("label", { for: "ideaTopic", class: "tpl-mini-head", text: "Topic" }),
        topic,
        el("div", { class: "idea-row" }, [lang, format, go])
      ]),
      el("p", { class: "tpl-note", text: "Works offline and is free. Use a line as your title card, or send the whole plan to AI Auto-Direct." }),
      out
    );

    const write = (reseed) => {
      const t = topic.value.trim().slice(0, 50);
      if (!t) {
        topic.focus();
        out.replaceChildren(el("p", { class: "tpl-note", text: "Type a topic first, like “home workout” or “Diwali sweets”." }));
        return;
      }
      if (reseed) ui.ideasSeed += 1;
      writeStore("bv_tpl_ideas_v1", { topic: t, lang: lang.value, format: format.value });
      const L = lang.value === "hinglish" ? "hinglish" : "en";
      const vals = { topic: t, Topic: cap1(t) };
      const seed = ui.ideasSeed + t.length * 31;
      const hooks = pickSome(DATA.IDEAS.hooks[L], 6, seed).map((h) => fillText(h, vals));
      const titles = pickSome(DATA.IDEAS.titles[L], 4, seed + 3).map((h) => fillText(h, vals));
      const outline = DATA.IDEAS.outline[L].map(([when, what, how]) => [when, what, fillText(how, { ...vals, hook: hooks[0] })]);
      const tags = hashtagsFor(t, L, format.value);
      const description = `${hooks[0]}\n\n${L === "hinglish" ? "Is video mein" : "In this video"}: ${titles[0]}.\n\n${tags.join(" ")}`;

      const hookList = el(
        "ul",
        { class: "idea-list" },
        hooks.map((h) =>
          el("li", {}, [
            el("span", { class: "idea-text", text: h }),
            el("span", { class: "idea-btns" }, [
              el("button", { type: "button", class: "btn-chip", "data-copy": h, text: "Copy" }),
              el("button", { type: "button", class: "btn-chip", "data-title-card": h, text: "Put on video" })
            ])
          ])
        )
      );
      const titleList = el(
        "ul",
        { class: "idea-list" },
        titles.map((h) =>
          el("li", {}, [el("span", { class: "idea-text", text: h }), el("span", { class: "idea-btns" }, [el("button", { type: "button", class: "btn-chip", "data-copy": h, text: "Copy" })])])
        )
      );
      const outlineTable = el("table", { class: "idea-outline" }, [
        el(
          "tbody",
          {},
          outline.map(([when, what, how]) => el("tr", {}, [el("td", { text: when }), el("td", { text: what }), el("td", { text: how })]))
        )
      ]);
      const desc = el("textarea", { class: "studio-input idea-desc", rows: "5", "aria-label": "Description and hashtags" });
      desc.value = description;
      const usePlan = el("button", { type: "button", class: "btn btn-primary", "data-use-plan": "1", text: "Use this plan for AI Auto-Direct" });
      const more = el("button", { type: "button", class: "btn btn-ghost", "data-more": "1", text: "More ideas" });

      out.replaceChildren(
        el("h3", { class: "tpl-pack-head", text: "Hooks for the first 3 seconds" }),
        hookList,
        el("h3", { class: "tpl-pack-head", text: format.value === "youtube" ? "Video titles" : "Titles / cover text" }),
        titleList,
        el("h3", { class: "tpl-pack-head", text: "60-second plan" }),
        outlineTable,
        el("h3", { class: "tpl-pack-head", text: "Description & hashtags" }),
        desc,
        el("div", { class: "tpl-actions" }, [
          el("button", { type: "button", class: "btn-chip", "data-copy-desc": "1", text: "Copy description" }),
          more,
          usePlan
        ])
      );
      out.dataset.plan = [
        `Video about ${t}. Use this as the opening hook: "${hooks[0]}".`,
        ...outline.slice(1).map(([when, what, how]) => `${when} ${what}: ${how}`),
        L === "hinglish" ? "Captions in Hinglish (Roman script) exactly as spoken." : "",
        "Cut pauses and filler words. Keep my text graphics."
      ]
        .filter(Boolean)
        .join(" ");
    };

    go.addEventListener("click", () => write(true));
    topic.addEventListener("keydown", (e) => {
      if (e.key === "Enter") write(true);
    });
    out.addEventListener("click", (e) => {
      const c = e.target.closest("[data-copy]");
      if (c) return copyText(c.dataset.copy, c);
      if (e.target.closest("[data-copy-desc]")) return copyText($(".idea-desc", out).value, e.target.closest("button"));
      if (e.target.closest("[data-more]")) return write(true);
      const tc = e.target.closest("[data-title-card]");
      if (tc) {
        const b = bridge();
        if (!b || !b.hasClips()) return toast("Add a video first (or press Try Sample Reel), then put the hook on it.", "error");
        b.seek(0);
        return insertTextItem({ type: "headline_wall", title: tc.dataset.titleCard.toUpperCase().slice(0, 60), subtitle: "", accentColor: "#f5a524" });
      }
      if (e.target.closest("[data-use-plan]")) {
        const prompt = $("#directorPrompt");
        if (prompt) {
          prompt.value = out.dataset.plan || "";
          prompt.dispatchEvent(new Event("input", { bubbles: true }));
          const disclosure = $("#optionalPromptDisclosure");
          if (disclosure) disclosure.open = true;
        }
        closeDialog();
        const btn = $("#autoEditBtn");
        if (btn) {
          btn.scrollIntoView({ block: "center", behavior: reduceMotion() ? "auto" : "smooth" });
          btn.classList.remove("recipe-nudge");
          void btn.offsetWidth;
          btn.classList.add("recipe-nudge");
        }
        toast("Plan written into the AI direction. Press Auto-Direct when your video is in.");
      }
    });
    if (saved.topic) write(false);
    else if (!("ontouchstart" in global)) topic.focus();
  }

  /* ------------------------------------------------------------------ entry points */
  function mountButtons() {
    const strip = $("#templateStrip");
    if (strip && !$("#tplLibOpenBtn")) {
      const btn = el("button", { type: "button", id: "tplLibOpenBtn", class: "tpl-lib-open" }, [
        el("span", { class: "tpl-lib-open-icon", "aria-hidden": "true", text: "✦" }),
        el("span", { class: "tpl-lib-open-text" }, [
          el("strong", { text: `${DATA.TEMPLATES.length} ready-made templates` }),
          el("span", { text: "Shorts, YouTube, shop offers, festivals, Hinglish + hook ideas" })
        ])
      ]);
      btn.addEventListener("click", () => openDialog("templates"));
      strip.parentNode.insertBefore(btn, strip);
    }
    const actions = $(".stage-empty-actions");
    if (actions && !$("#stageTplBtn")) {
      const b2 = el("button", { type: "button", id: "stageTplBtn", class: "btn btn-ghost", text: "✦ Start from a template" });
      b2.addEventListener("click", () => openDialog("templates"));
      actions.appendChild(b2);
    }
  }

  function handleDeepLink() {
    let params;
    try {
      params = new URLSearchParams(global.location.search);
    } catch {
      return;
    }
    const id = (params.get("template") || "").replace(/[^a-z0-9-]/gi, "").slice(0, 40);
    const tab = params.get("tab");
    if (id && DATA.TEMPLATES.some((t) => t.id === id)) openDialog("templates", id);
    else if (tab === "ideas" || tab === "text" || tab === "templates" || global.location.hash === "#templates") {
      openDialog(tab === "ideas" || tab === "text" ? tab : "templates");
    }
  }

  function init() {
    mountButtons();
    global.BelvoidTemplateLibrary = Object.freeze({
      open: openDialog,
      close: closeDialog,
      layoutScenes,
      buildTemplateOverlays,
      fillText,
      fieldValues,
      count: DATA.TEMPLATES.length
    });
    // After the editor's own first-visit notice, so the two windows don't stack.
    global.setTimeout(handleDeepLink, 600);
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init);
  else init();
})(window);
