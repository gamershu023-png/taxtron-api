/**
 * Belvoid Studio — Template core (`edit/template-core.js`)
 *
 * Shared, UI-free logic for the ready-made template library. The SAME file runs in:
 *  - the web editor (/edit, loaded as /edit/template-core.js), and
 *  - the desktop app (desktop/template-core.js is an exact copy; Tauri can only bundle files
 *    inside desktop/). `node scripts/sync-shared.mjs` copies it, and
 *    tests/desktop-templates.test.mjs fails if the two copies ever differ.
 * Reads the data from window.BelvoidTemplateData (template-library-data.js).
 *
 * Exposes window.BelvoidTemplateCore:
 *  fillText, fillNumber, fieldValues, buildOverlay, layoutScenes, buildTemplateOverlays,
 *  writeIdeas, labels (family / grade / transition / overlay type).
 */
(function (global) {
  "use strict";

  const cap1 = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

  /** Replace {field} placeholders. {Field} (capital first letter) capitalises the value. */
  function fillText(str, values) {
    const vals = values || {};
    return String(str == null ? "" : str)
      .replace(/\{(\w+)\}/g, (m, key) => {
        const lower = key.charAt(0).toLowerCase() + key.slice(1);
        const v = vals[key] != null ? vals[key] : vals[lower];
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

  /** The creator's words for a template, falling back to each field's example. */
  function fieldValues(tpl, overrides) {
    const out = {};
    (tpl.fields || []).forEach((fd) => {
      const v = overrides && typeof overrides[fd.key] === "string" ? overrides[fd.key].trim() : "";
      out[fd.key] = (v || fd.def || "").slice(0, 60);
    });
    return out;
  }

  /** One text graphic, with placeholders filled. Same shape the web editor's overlays use. */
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

  function hashtagsFor(data, topic, lang, format) {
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
    const base = data.IDEAS.hashtagsByFormat[lang === "hinglish" ? "hinglish" : format] || [];
    return [...new Set([...tags, ...base])].slice(0, 10);
  }

  /**
   * Offline idea writer: hooks, titles, a 60-second outline, description + hashtags and a
   * ready AI direction ("plan"). Deterministic for the same topic and seed.
   */
  function writeIdeas(topicRaw, langRaw, formatRaw, seedRaw) {
    const data = global.BelvoidTemplateData;
    const t = String(topicRaw || "").trim().slice(0, 50);
    if (!t || !data) return null;
    const L = langRaw === "hinglish" ? "hinglish" : "en";
    const format = formatRaw === "youtube" ? "youtube" : "shorts";
    const vals = { topic: t, Topic: cap1(t) };
    const seed = (Number(seedRaw) || 0) + t.length * 31;
    const hooks = pickSome(data.IDEAS.hooks[L], 6, seed).map((h) => fillText(h, vals));
    const titles = pickSome(data.IDEAS.titles[L], 4, seed + 3).map((h) => fillText(h, vals));
    const outline = data.IDEAS.outline[L].map(([when, what, how]) => [when, what, fillText(how, { ...vals, hook: hooks[0] })]);
    const tags = hashtagsFor(data, t, L, format);
    const description = `${hooks[0]}\n\n${L === "hinglish" ? "Is video mein" : "In this video"}: ${titles[0]}.\n\n${tags.join(" ")}`;
    const plan = [
      `Video about ${t}. Use this as the opening hook: "${hooks[0]}".`,
      ...outline.slice(1).map(([when, what, how]) => `${when} ${what}: ${how}`),
      L === "hinglish" ? "Captions in Hinglish (Roman script) exactly as spoken." : "",
      "Cut pauses and filler words. Keep my text graphics."
    ]
      .filter(Boolean)
      .join(" ");
    return { topic: t, lang: L, format, hooks, titles, outline, tags, description, plan };
  }

  /* ------------------------------------------------------------------ plain labels */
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
  const TYPE_LABEL = {
    headline_wall: "Banner",
    callout_2d: "Badge",
    plate_3d: "3D plate",
    brand_pr_badge: "Name badge",
    glass_card: "List card",
    number_counter: "Counter",
    card_3d: "3D card",
    end_card: "End card"
  };

  global.BelvoidTemplateCore = Object.freeze({
    fillText,
    fillNumber,
    fieldValues,
    buildOverlay,
    layoutScenes,
    buildTemplateOverlays,
    pickSome,
    writeIdeas,
    labels: Object.freeze({ family: FAMILY_LABEL, grade: GRADE_LABEL, transition: TRANSITION_LABEL, type: TYPE_LABEL })
  });
})(typeof window !== "undefined" ? window : globalThis);
