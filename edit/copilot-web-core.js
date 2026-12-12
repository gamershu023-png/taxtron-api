/**
 * Belvoid Copilot for the web editor — pure adapter (`edit/copilot-web-core.js`).
 *
 * The web editor keeps its own simple edit list (cuts on one track, captions, overlays). Copilot
 * plans are written in Belvoid Edit Ops v1 (`edit/edit-ops.js`), which works on Studio's
 * multi-track project. This file translates between the two, so the web editor can check,
 * preview and apply a Copilot plan with the SAME shared op engine Studio uses:
 *
 *   toOpsEdl(web, ctx)            web edit list -> Edit Ops project (V1 clips, transcripts, titles)
 *   splitPlan(plan)               steps the web editor can do / steps that need Studio on PC
 *   fromOpsEdl(ops, web, ctx)     Edit Ops project -> web edit list (cuts, captions, overlays)
 *   summarize(before, after)      plain words for the preview ("Removes 12.4 s, adds 2 titles")
 *
 * No DOM, no network. Classic script (sets globalThis.BelvoidCopilotWebCore) and CommonJS.
 */
(function (global) {
  "use strict";

  /** Ops the web editor can apply. Mirrors WEB_EDITOR_OPS in api/_lib/copilot.js. */
  const WEB_OPS = Object.freeze(["cut_range", "keep_ranges", "remove_fillers", "remove_pauses", "split_at", "delete_clip", "move_clip", "set_speed", "add_zoom_punches", "set_transition", "add_captions", "set_caption_style", "add_title", "set_look", "reframe"]);
  const ASPECTS = ["9:16", "16:9", "1:1", "4:5"];
  const SPEED_MIN = 0.65;
  const SPEED_MAX = 1.75;
  const MIN_PIECE = 0.4;

  // Web transitions <-> Edit Ops transitions
  const WEB_TO_OPS_TRANSITION = { cut: "cut", dissolve: "dissolve", whip_pan: "whip", zoom_in: "zoom", glitch: "cut", shake: "cut" };
  const OPS_TO_WEB_TRANSITION = { cut: "cut", dissolve: "dissolve", dip: "dissolve", whip: "whip_pan", slide: "whip_pan", zoom: "zoom_in" };
  // Web overlay types <-> Edit Ops title types
  const WEB_TO_OPS_TITLE = { headline_wall: "intro", callout_2d: "callout", brand_pr_badge: "lowerthird", glass_card: "list", number_counter: "counter", end_card: "endcard", slate: "intro", card_3d: "counter", plate_3d: "callout", belvoid_asset: "callout" };
  const OPS_TO_WEB_TITLE = { intro: "headline_wall", callout: "callout_2d", lowerthird: "brand_pr_badge", list: "glass_card", counter: "number_counter", endcard: "end_card", progress: "callout_2d" };
  // Edit Ops caption presets -> web caption themes
  const CAPTION_THEME = { classic: "claude_clean", pop: "kinetic_pop", lowerthird: "brand_clean", typewriter: "vlog_natural" };
  // Edit Ops looks use these grades; the web editor knows the same names (others fall back to Natural).
  const WEB_GRADES = ["none", "cinema_teal", "warm_vlog", "punchy_brand", "noir_contrast", "clean_studio", "film_grain"];

  const r3 = (v) => Math.round((Number(v) || 0) * 1000) / 1000;
  const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const capText = (c) => String(c?.text || (Array.isArray(c?.words) ? c.words.map((w) => w.text).join(" ") : "")).trim();
  const offsetOf = (offsets, id) => (offsets instanceof Map ? num(offsets.get(id)) : num(offsets?.[id]));

  /**
   * The web edit list as an Edit Ops project.
   * ctx: { clips: [{clipId, fileName, durationSec}], words: listenAnalysis.words (concatenated audio
   *        time), offsets: Map|object clipId -> seconds where that clip starts in that audio, aspect }
   */
  function toOpsEdl(web, ctx = {}) {
    const w = web && typeof web === "object" ? web : {};
    const clips = new Map((ctx.clips || []).map((c) => [c.clipId, c]));
    let cursor = 0;
    const videoClips = (w.cuts || []).map((c, i) => {
      const speed = clamp(num(c.speed, 1) || 1, SPEED_MIN, SPEED_MAX);
      const start = num(c.startSec);
      const end = Math.max(start + 0.05, num(c.endSec));
      const tl = Number.isFinite(Number(c.editedStart)) ? Number(c.editedStart) : cursor;
      cursor = tl + (end - start) / speed;
      return {
        id: `v${i + 1}`,
        track: "V1",
        kind: "video",
        mediaId: c.clipId,
        name: clips.get(c.clipId)?.fileName || `Clip ${i + 1}`,
        startSec: r3(start),
        endSec: r3(end),
        speed: r3(speed),
        timelineStartSec: r3(tl),
        transition: WEB_TO_OPS_TRANSITION[c.transition] || "cut",
        ...(c.userLocked ? { userLocked: true } : {}),
        web: { i }
      };
    });
    // What is said, per clip, in that clip's own (source) seconds.
    const transcripts = {};
    const words = Array.isArray(ctx.words) ? ctx.words : [];
    for (const [id, clip] of clips) {
      const off = offsetOf(ctx.offsets, id);
      const dur = num(clip.durationSec, Infinity);
      const list = [];
      for (const wd of words) {
        const s = num(wd.startSec, NaN);
        const e = num(wd.endSec, NaN);
        if (!Number.isFinite(s) || !Number.isFinite(e)) continue;
        const mid = (s + e) / 2;
        if (mid < off || mid >= off + dur) continue;
        const text = String(wd.text || "").trim();
        if (text) list.push({ t: text, s: r3(s - off), e: r3(e - off) });
      }
      if (list.length) transcripts[id] = { words: list };
    }
    const captions = (w.captions || []).map((c, i) => ({ id: `cap${i + 1}`, startSec: r3(c.startSec), endSec: r3(c.endSec), text: capText(c), web: { i } }));
    const motionGraphics = (w.overlays || []).map((o, i) => ({
      id: `ov${i + 1}`,
      type: WEB_TO_OPS_TITLE[o.type] || "callout",
      text: String(o.title || ""),
      subtext: String(o.subtitle || ""),
      startSec: r3(o.startSec),
      endSec: r3(o.endSec),
      web: { i }
    }));
    return {
      projectTitle: String(w.projectTitle || ""),
      aspectRatio: ASPECTS.includes(ctx.aspect) ? ctx.aspect : "9:16",
      fps: 30,
      colorGrade: w.colorGrade || "none",
      tracks: {},
      videoClips,
      audioClips: [],
      captions,
      motionGraphics,
      markers: [],
      transcripts
    };
  }

  /** Media facts Edit Ops checks plans against. */
  function opsContext(ctx = {}) {
    const media = {};
    for (const c of ctx.clips || []) media[c.clipId] = { kind: "video", durationSec: num(c.durationSec), name: c.fileName || c.clipId, hasAudio: true };
    return { media };
  }

  /** Split a Copilot plan (server shape: steps [{id, text, op:{op, ...args}, enabled}]) by what the web editor can do. */
  function splitPlan(plan) {
    const web = [];
    const studio = [];
    for (const s of plan?.steps || []) {
      if (!s || !s.op || typeof s.op !== "object") continue;
      (WEB_OPS.includes(s.op.op) ? web : studio).push(s);
    }
    return { web, studio };
  }

  /** Scale keyframe bumps on a clip (zoom punch-ins), as [start, end] in clip-local timeline seconds. */
  function punchesOf(clip) {
    const keys = Array.isArray(clip?.keyframes?.scale) ? [...clip.keyframes.scale].sort((a, b) => num(a.t) - num(b.t)) : [];
    const base = num(clip?.scale, 1) || 1;
    const out = [];
    let open = null;
    for (const k of keys) {
      const up = num(k.v, base) > base + 0.005;
      if (up && open === null) open = num(k.t);
      if (!up && open !== null) {
        out.push([Math.max(0, open - 0.18), num(k.t)]);
        open = null;
      }
    }
    if (open !== null) out.push([Math.max(0, open - 0.18), Infinity]);
    return out;
  }

  /**
   * The Edit Ops project back as a web edit list (serialized shape, ready for the editor's setEdl).
   * Keeps everything the plan did not touch (overlay looks, locked items, music, B-roll).
   */
  function fromOpsEdl(ops, web, ctx = {}) {
    const base = web && typeof web === "object" ? web : {};
    const baseCuts = base.cuts || [];
    const v1 = (ops.videoClips || []).filter((c) => c.track === "V1" && !c.freeze).sort((a, b) => num(a.timelineStartSec) - num(b.timelineStartSec));
    const cuts = [];
    for (const c of v1) {
      const orig = baseCuts[c.web?.i] || {};
      const speed = clamp(num(c.speed, 1) || 1, SPEED_MIN, SPEED_MAX);
      const transition = c.transition === (WEB_TO_OPS_TRANSITION[orig.transition] || "cut") ? orig.transition || "cut" : OPS_TO_WEB_TRANSITION[c.transition] || "cut";
      const sameSpan = Math.abs(num(orig.startSec) - c.startSec) < 0.002 && Math.abs(num(orig.endSec) - c.endSec) < 0.002;
      const piece = { clipId: c.mediaId, startSec: r3(c.startSec), endSec: r3(c.endSec), speed: r3(speed), transition, zoomPunch: Boolean(orig.zoomPunch) && Math.abs(num(orig.startSec) - c.startSec) < 0.002, userLocked: Boolean(orig.userLocked) };
      if (sameSpan && orig.audioOverlap) piece.audioOverlap = orig.audioOverlap;
      // Zoom punch-ins: the web editor zooms a whole cut, so split the cut where each punch starts and ends.
      const punches = punchesOf(c).filter(([a]) => a > 0.05);
      const startsPunched = punchesOf(c).some(([a]) => a <= 0.05);
      if (!punches.length) {
        if (startsPunched) piece.zoomPunch = true;
        cuts.push(piece);
        continue;
      }
      const marks = [];
      for (const [a, b] of punches) {
        marks.push({ t: a, zoom: true });
        if (Number.isFinite(b)) marks.push({ t: b, zoom: false });
      }
      let srcCursor = piece.startSec;
      let zoom = startsPunched || piece.zoomPunch;
      let trans = piece.transition;
      for (const m of marks) {
        const srcAt = r3(c.startSec + m.t * speed);
        if (srcAt - srcCursor < MIN_PIECE || piece.endSec - srcAt < MIN_PIECE) continue;
        cuts.push({ ...piece, startSec: srcCursor, endSec: srcAt, zoomPunch: zoom, transition: trans, audioOverlap: undefined });
        srcCursor = srcAt;
        zoom = m.zoom;
        trans = "cut";
      }
      cuts.push({ ...piece, startSec: srcCursor, zoomPunch: zoom, transition: trans, audioOverlap: srcCursor === piece.startSec ? piece.audioOverlap : undefined });
    }
    for (const c of cuts) if (c.audioOverlap === undefined) delete c.audioOverlap;
    if (cuts.length) cuts[0].transition = cuts[0].transition === "cut" ? "cut" : cuts[0].transition;

    // Captions: new ones (no web link) are built from the words Edit Ops timed; old ones move with the edit.
    const baseCaps = base.captions || [];
    const captions = [];
    for (const c of ops.captions || []) {
      const orig = c.web ? baseCaps[c.web.i] : null;
      if (orig) {
        const shift = num(c.startSec) - num(orig.startSec);
        const words = (orig.words || []).map((w) => ({ ...w, startSec: r3(num(w.startSec) + shift), endSec: r3(num(w.endSec) + shift) })).filter((w) => w.startSec < c.endSec + 0.05);
        captions.push({ ...orig, startSec: r3(c.startSec), endSec: r3(c.endSec), words });
        continue;
      }
      const text = String(c.text || "").trim();
      if (!text) continue;
      let words = Array.isArray(c.words) && c.words.length ? c.words.map((w) => ({ text: String(w.text || w.t || "").trim(), startSec: r3(w.startSec), endSec: r3(w.endSec) })).filter((w) => w.text) : null;
      if (!words || !words.length) {
        const parts = text.split(/\s+/).filter(Boolean);
        const span = Math.max(0.15, num(c.endSec) - num(c.startSec));
        words = parts.map((t, k) => ({ text: t, startSec: r3(num(c.startSec) + (span * k) / parts.length), endSec: r3(num(c.startSec) + (span * (k + 1)) / parts.length) }));
      }
      captions.push({ startSec: r3(c.startSec), endSec: r3(c.endSec), userLocked: true, words });
    }

    // Titles: old overlays keep their look and move with the edit; new titles become web graphics.
    const baseOvs = base.overlays || [];
    const overlays = [];
    for (const g of ops.motionGraphics || []) {
      const orig = g.web ? baseOvs[g.web.i] : null;
      if (orig) {
        overlays.push({ ...orig, startSec: r3(g.startSec), endSec: r3(g.endSec), title: g.text !== undefined && g.text !== (orig.title || "") ? String(g.text) : orig.title });
        continue;
      }
      const type = OPS_TO_WEB_TITLE[g.type] || "callout_2d";
      const ov = { type, startSec: r3(g.startSec), endSec: r3(g.endSec), title: String(g.text || "").slice(0, 90), subtitle: String(g.subtext || "").slice(0, 140), accentColor: /^#[0-9a-f]{6}$/i.test(String(g.accent || "")) ? g.accent : undefined, userLocked: true };
      if (Array.isArray(g.bullets)) ov.bullets = g.bullets.map(String).slice(0, 4);
      if (type === "number_counter") {
        ov.fromValue = num(g.fromValue, 0);
        ov.toValue = num(g.toValue, 100);
        ov.prefix = String(g.prefix || "").slice(0, 8);
        ov.suffix = String(g.suffix || "").slice(0, 8);
      }
      if (!ov.accentColor) delete ov.accentColor;
      overlays.push(ov);
    }

    const next = { ...base, cuts, captions, overlays };
    for (const k of ["totalDuration"]) delete next[k];
    if (ops.colorGrade && ops.colorGrade !== base.colorGrade) next.colorGrade = WEB_GRADES.includes(ops.colorGrade) ? ops.colorGrade : "none";
    const preset = ops.captionStyle?.preset;
    return {
      edl: next,
      aspect: ASPECTS.includes(ops.aspectRatio) && ops.aspectRatio !== ctx.aspect ? ops.aspectRatio : null,
      captionTheme: preset && CAPTION_THEME[preset] ? CAPTION_THEME[preset] : null,
      captionYPct: Number.isFinite(Number(ops.captionStyle?.yPct)) ? clamp(Number(ops.captionStyle.yPct), 5, 95) : null,
      captionsOn: (ops.captions || []).length > 0 && (base.captions || []).length === 0 ? true : null
    };
  }

  /** Program length of a web edit list. */
  function webDuration(web) {
    return r3((web?.cuts || []).reduce((s, c) => s + Math.max(0, num(c.endSec) - num(c.startSec)) / clamp(num(c.speed, 1) || 1, SPEED_MIN, SPEED_MAX), 0));
  }

  /** Plain words for the preview. */
  function summarize(before, after, out = {}) {
    const b = webDuration(before);
    const a = webDuration(after);
    const parts = [];
    if (b - a > 0.05) parts.push(`removes ${r3(b - a).toFixed(1)} s (${b.toFixed(1)} s → ${a.toFixed(1)} s)`);
    else if (a - b > 0.05) parts.push(`adds ${r3(a - b).toFixed(1)} s`);
    const newTitles = (after.overlays || []).length - (before.overlays || []).length;
    if (newTitles > 0) parts.push(`adds ${newTitles} title${newTitles === 1 ? "" : "s"}`);
    const capsBefore = (before.captions || []).length;
    const capsAfter = (after.captions || []).length;
    if (capsAfter && !capsBefore) parts.push(`adds ${capsAfter} caption line${capsAfter === 1 ? "" : "s"}`);
    else if (capsAfter !== capsBefore) parts.push(`${capsAfter} caption lines (was ${capsBefore})`);
    const zoomsBefore = (before.cuts || []).filter((c) => c.zoomPunch).length;
    const zoomsAfter = (after.cuts || []).filter((c) => c.zoomPunch).length;
    if (zoomsAfter > zoomsBefore) parts.push(`${zoomsAfter - zoomsBefore} zoom punch-in${zoomsAfter - zoomsBefore === 1 ? "" : "s"}`);
    if (after.colorGrade && after.colorGrade !== before.colorGrade) parts.push("new colour look");
    if (out.aspect) parts.push(`shape ${out.aspect}`);
    if (out.captionTheme) parts.push("new caption style");
    const text = parts.length ? parts.join(", ") : "no visible change";
    return { beforeSec: b, afterSec: a, removedSec: r3(Math.max(0, b - a)), text: text.charAt(0).toUpperCase() + text.slice(1) };
  }


  // ---------------------------------------------------------------- look tools (read-only)

  /** Timeline words (needs the shared Edit Ops engine: globalThis.BelvoidEditOps). */
  const opsLib = (lib) => lib || global.BelvoidEditOps;

  /**
   * Run one read-only "look" tool the Copilot server asks for, on the web project.
   * Same answers as Studio's tools where the web editor has the same thing; the rest say so.
   */
  function lookTool(name, input, opsEdl, ctx = {}, lib) {
    const Ops = opsLib(lib);
    const a = input && typeof input === "object" ? input : {};
    const words = Ops.transcriptWords(opsEdl);
    switch (name) {
      case "get_project":
        return {
          ...Ops.projectSummary(opsEdl),
          app: "web editor",
          media: (ctx.clips || []).map((c) => ({ id: c.clipId, name: c.fileName, kind: "video", durationSec: r3(c.durationSec), transcribed: Boolean(opsEdl.transcripts?.[c.clipId]) })),
          canDo: WEB_OPS,
          captionStyles: Object.keys(CAPTION_THEME),
          titleTypes: Object.keys(OPS_TO_WEB_TITLE)
        };
      case "get_media_info": {
        const c = (ctx.clips || []).find((x) => x.clipId === a.mediaId);
        if (!c) throw new Error(`No media with id ${a.mediaId}.`);
        return { id: c.clipId, name: c.fileName, kind: "video", durationSec: r3(c.durationSec), hasAudio: true, transcribed: Boolean(opsEdl.transcripts?.[c.clipId]) };
      }
      case "get_transcript": {
        let list = words;
        if (a.clipId) list = list.filter((w) => w.clipId === a.clipId);
        const from = num(a.fromSec, 0);
        const to = Number.isFinite(Number(a.toSec)) ? Number(a.toSec) : Infinity;
        list = list.filter((w) => w.te > from && w.ts < to);
        if (!list.length) return { words: 0, text: "", note: "No transcript yet. The web editor listens to the video when it is added; ask the user to wait for the Listen step, or plan without words." };
        const parts = [];
        let last = -Infinity;
        for (const w of list) {
          if (w.ts - last >= 4) {
            parts.push(`[${w.ts.toFixed(2)}]`);
            last = w.ts;
          }
          parts.push(w.text);
        }
        let text = parts.join(" ");
        const max = 60000;
        const truncated = text.length > max;
        if (truncated) text = text.slice(0, max);
        return { words: list.length, fromSec: list[0].ts, toSec: list[list.length - 1].te, truncated, text };
      }
      case "find_silences": {
        const min = Math.max(0.2, num(a.minSec, 0.7));
        const out = [];
        for (const clip of (opsEdl.videoClips || []).filter((c) => c.track === "V1" && (!a.clipId || c.id === a.clipId))) {
          const t0 = num(clip.timelineStartSec);
          const end = t0 + Ops.clipDuration(clip);
          const cw = words.filter((w) => w.clipId === clip.id);
          if (!cw.length) continue;
          let prev = t0;
          for (const w of cw) {
            if (w.ts - prev >= min) out.push({ clipId: clip.id, startSec: r3(prev), endSec: r3(w.ts), source: "transcript" });
            prev = w.te;
          }
          if (end - prev >= min) out.push({ clipId: clip.id, startSec: r3(prev), endSec: r3(end), source: "transcript" });
        }
        return { count: out.length, totalSec: r3(out.reduce((s, x) => s + x.endSec - x.startSec, 0)), silences: out.slice(0, 400) };
      }
      case "list_looks":
        return { looks: Object.keys(Ops.LOOKS).map((id) => ({ id, label: id.replace(/_/g, " ") })) };
      case "list_caption_styles":
        return { styles: Object.keys(CAPTION_THEME).map((id) => ({ id, label: id })) };
      case "list_templates":
      case "list_stickers":
      case "search_library":
        return { items: [], note: "Not available in the web editor. Belvoid Studio on PC has templates, stickers and the Belvoid Library for Copilot." };
      default:
        throw new Error(`Unknown tool ${name}.`);
    }
  }

  const api = Object.freeze({ WEB_OPS, lookTool, toOpsEdl, opsContext, splitPlan, fromOpsEdl, summarize, webDuration, punchesOf });
  global.BelvoidCopilotWebCore = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
