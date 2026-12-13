/**
 * Belvoid Autopilot — shared core (`edit/autopilot-core.js`, exact copy in desktop/)
 *
 * "Drop a clip, pick a goal": builds a complete, checked edit plan (Belvoid Edit Ops v1 steps in
 * the Copilot panel's shape) the way a pro editor would for that goal, without any AI call:
 * best part -> no fillers/pauses -> right shape -> captions in the safe zone -> hook title ->
 * B-roll from the web -> music under the voice -> even loudness -> light colour -> end card.
 * The app then resolves media (web search + download), previews red/gold and applies as ONE Undo.
 * After apply, qualityReport() checks the result in plain words, each problem with a one-click fix.
 *
 * Pure and deterministic (tested in Node). Uses globalThis.BelvoidRecipes (pickMoments,
 * chapterPlan, buildPlan for the festival goal) and globalThis.BelvoidMediaFinder (brollMoments)
 * when they are loaded; it still works without them.
 * Classic script: sets globalThis.BelvoidAutopilot.
 */
(function (global) {
  "use strict";

  const VERSION = 1;
  const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);
  const r2 = (n) => Math.round(n * 100) / 100;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /**
   * Goals. Numbers are what works on each platform today (Dec 2026):
   *  - Shorts can be up to 3 min, but under 60 s is what gets pushed; Reels up to 3 min, best under 90 s.
   *  - Vertical apps cover the bottom ~25% and the right edge with buttons, so captions sit at 62-68%.
   *  - -14 LUFS is what YouTube, Instagram and most apps normalise to.
   */
  const GOALS = [
    { id: "short", label: "YouTube Short", icon: "▶", aspect: "9:16", maxSec: 60, idealSec: [20, 58], captionStyle: "pop", maxWords: 3, captionY: 64, pause: [0.5, 0.2], brollEvery: 8, brollMax: 5, music: "upbeat", musicDb: -20, look: "clean_bright", hook: true, endcard: "", platformNote: "Shorts can be up to 3 minutes, but under 60 seconds gets shown to more people." },
    { id: "reel", label: "Instagram Reel", icon: "◎", aspect: "9:16", maxSec: 90, idealSec: [15, 60], captionStyle: "pop", maxWords: 3, captionY: 62, pause: [0.5, 0.2], brollEvery: 8, brollMax: 6, music: "upbeat", musicDb: -20, look: "golden_hour", hook: true, endcard: "", platformNote: "Reels can be up to 3 minutes; 15 to 60 seconds is the sweet spot." },
    { id: "youtube", label: "YouTube video", icon: "▭", aspect: "16:9", maxSec: 0, idealSec: [180, 1200], captionStyle: "classic", maxWords: 7, captionY: 86, pause: [0.8, 0.35], brollEvery: 25, brollMax: 10, music: "calm", musicDb: -24, look: "clean_bright", hook: true, endcard: "Subscribe for more", chapters: true, platformNote: "Chapters help people find the part they want." },
    { id: "ad", label: "Ad / promo", icon: "₹", aspect: "9:16", maxSec: 30, idealSec: [10, 30], captionStyle: "pop", maxWords: 3, captionY: 64, pause: [0.4, 0.15], brollEvery: 6, brollMax: 4, music: "energetic", musicDb: -18, look: "teal_orange", hook: true, endcard: "Order now", platformNote: "Ads work best at 15 to 30 seconds with the offer in the first 3 seconds." },
    { id: "festival", label: "Festival greeting", icon: "✦", aspect: "9:16", maxSec: 30, idealSec: [8, 30], captionStyle: "pop", maxWords: 3, captionY: 64, pause: [0.5, 0.2], brollEvery: 0, brollMax: 0, music: "festive", musicDb: -14, look: "golden_hour", hook: false, endcard: "", noClipNeeded: true, platformNote: "Post it a day before the festival for the most views." }
  ];
  const goalById = (id) => GOALS.find((g) => g.id === id) || null;

  function wordsOf(raw) {
    return (Array.isArray(raw) ? raw : [])
      .map((w) => ({ t: String(w.t ?? w.text ?? ""), ts: num(w.ts ?? w.s ?? w.startSec, NaN), te: num(w.te ?? w.e ?? w.endSec, NaN) }))
      .filter((w) => w.t && Number.isFinite(w.ts) && Number.isFinite(w.te))
      .sort((a, b) => a.ts - b.ts);
  }

  function videoEnd(edl) {
    let end = 0;
    for (const c of edl?.videoClips || []) {
      if (c.track && c.track !== "V1") continue;
      const sp = num(c.speed, 1) > 0 ? num(c.speed, 1) : 1;
      end = Math.max(end, num(c.timelineStartSec) + (num(c.endSec) - num(c.startSec)) / sp);
    }
    return end;
  }

  /**
   * A short hook title. Looks at the sentences in the first ~25 s, skips greetings ("hey guys",
   * "namaste"), drops lead-ins ("so today I will show you", "aaj main aapko bataunga ki") and picks
   * the one that makes people stay: a question, a number or price, or a strong word, nearer the
   * start winning ties. Or the topic the user typed.
   */
  const HOOK_FILL = new Set(["um", "umm", "uh", "hmm", "so", "okay", "ok", "like", "toh", "to", "matlab", "basically", "actually", "honestly", "and", "aur", "then", "phir", "fir", "now", "ab", "well", "yaar", "guys", "dosto", "doston", "friends"]);
  const GREETING = /^(hello|hi|hey|hii|namaste|namaskar|welcome|what'?s up|wassup|kya haal|kaise ho|salaam|good (morning|evening)|ram ram|sat sri akal)\b/i;
  const LEAD_IN = [
    /^(today\s+)?(in this video\s+)?(i|we)\s*('m| am| are|'re| will|'ll)?\s*(going to|gonna)?\s*(show|tell|teach|explain)\s+(you\s+)?(guys\s+)?(about\s+|that\s+)?/i,
    /^(today\s+)?(we|i)\s*('re| are|'m| am)\s+(going to|gonna)\s+(?=go\b)/i,
    /^(aaj\s+)?(main|hum)\s+(aapko|aap logon ko|tumhe)\s+(bataunga|bataungi|batayenge|dikhaunga|dikhaungi|dikhayenge|sikhaunga|sikhayenge)\s*(ki\s+)?/i,
    /^(aaj\s+)?(ke\s+)?(is\s+)?video\s+(mein|me)\s+/i,
    /^(main|mai)\s+\S+(\s+\S+)?\s+se\s+bol\s+(raha|rahi)\s+(hoon|hu)\s*/i
  ];
  const STRONG = /\b(how|why|what|secret|secrets|hidden|best|worst|never|always|mistake|mistakes|free|only|first|kaise|kyun|kyon|kya|sabse|galti|raaz|sirf|muft|off|sale|offer|did you know)\b/i;
  function hookText(words, from, topic) {
    const t = String(topic || "").trim();
    if (t) return t.length > 40 ? t.slice(0, 38).replace(/\s+\S*$/, "") + "…" : t;
    const list = words.filter((w) => w.ts >= from && w.ts < from + 25);
    const sentences = [];
    let cur = [];
    list.forEach((w, i) => {
      cur.push(w);
      const next = list[i + 1];
      if (!next || /[.?!।]$/.test(w.t) || next.ts - w.te > 0.7 || cur.length >= 20) {
        sentences.push(cur);
        cur = [];
      }
    });
    let best = null;
    sentences.forEach((s, idx) => {
      let ws = s.map((w) => w.t);
      while (ws.length && HOOK_FILL.has(ws[0].toLowerCase().replace(/[.,!?;:"]+$/g, ""))) ws.shift();
      let text = ws.join(" ").trim();
      if (!text || GREETING.test(text)) return;
      for (let k = 0; k < 3; k++) for (const re of LEAD_IN) text = text.replace(re, "").trim();
      text = text.replace(/^[,;:\s]+/, "").replace(/^(?:[Ii]ss?|[Yy]eh?)\s+(?=[A-Z])/, "");
      const parts = text.split(/\s+/).filter(Boolean);
      if (parts.length < 2) return;
      let sc = 0;
      if (/\?$/.test(text) || /^(did you know|kya aap|kya aapko|what|why|how)\b/i.test(text)) sc += 3;
      if (/\d|₹|percent|rupe/i.test(text)) sc += 2;
      if (STRONG.test(text)) sc += 1;
      if (parts.length > 10) sc -= 1;
      sc -= idx * 0.6;
      if (!best || sc > best.sc) best = { sc, parts };
    });
    if (!best) return "";
    let out = best.parts.join(" ").replace(/[.,;:!।]+$/g, "");
    if (out.length > 42) {
      out = "";
      for (const p of best.parts) {
        if ((out + " " + p).trim().length > 38) break;
        out = (out + " " + p).trim();
      }
      out = out.replace(/[.,;:!]+$/g, "") + "…";
    }
    return out.charAt(0).toUpperCase() + out.slice(1);
  }

  let n = 0;
  function step(op, args, text, reason) {
    n += 1;
    return { id: `a${n}`, text, reason, op: { op, ...args }, enabled: true };
  }

  /**
   * Build the plan. ctx = { edl, words (timeline words), durationSec, highlights? }.
   * opts = { topic, cta, shop, discount, festival, language, music:true, broll:true, keepLength:false, trim:true }.
   * Returns { ok, goal, title, summary, steps, warnings, needs: {transcript, web}, outputs, estimate }.
   */
  function buildPlan(goalId, ctx = {}, opts = {}) {
    n = 0;
    const g = goalById(goalId);
    if (!g) return { ok: false, error: `Unknown goal ${goalId}` };
    const edl = ctx.edl || {};
    const words = wordsOf(ctx.words);
    const total = num(ctx.durationSec, 0) || videoEnd(edl) || (words.length ? words[words.length - 1].te : 0);
    const hasVideo = (edl.videoClips || []).some((c) => !c.track || c.track === "V1");
    const R = global.BelvoidRecipes || null;
    const MF = global.BelvoidMediaFinder || null;
    const steps = [];
    const warnings = [];
    const wantMusic = opts.music !== false;
    const wantBroll = opts.broll !== false;

    if (g.id === "festival") {
      // Reuse the shared festival recipe (template with the offer + voiceover + music), then let
      // Studio fetch real festive music from the web for the music step.
      if (R && R.buildPlan) {
        try {
          const plan = R.buildPlan("festival-offer", { edl, words, durationSec: total }, { festival: opts.festival || "", shop: opts.shop || "", discount: opts.discount || "", contact: opts.contact || "", language: opts.language || "hinglish", voiceover: opts.voiceover !== false, wide: false });
          for (const s of plan.steps) {
            const { op, ...args } = { op: s.op, ...(s.args || {}) };
            if (op === "add_music" && !wantMusic) continue;
            if (op === "add_music") delete args.path;
            if (op === "add_voiceover_tts") continue; // voice generation is a separate paid step; offered as a tip
            steps.push(step(op, args, s.say || s.text || op.replace(/_/g, " "), s.why || ""));
          }
          for (const note of plan.notes || []) warnings.push(note);
        } catch (err) {
          warnings.push(`Festival recipe: ${String(err?.message || err)}`);
        }
      } else {
        warnings.push("The festival templates are still loading. Try again in a moment.");
      }
      return finish(g, steps, warnings, { transcript: false, web: wantMusic, total, outputs: [{ preset: "shorts", aspect: g.aspect }] });
    }

    if (!hasVideo) return { ok: false, error: "Add your video first (drag it in or press Import), then start Autopilot." };
    if (!words.length) warnings.push("No transcript yet, so Autopilot can't cut pauses, add captions or pick B-roll moments. Get the transcript (1 credit per minute) for the full result.");

    // 1. Best part, when the video is longer than the goal allows.
    let from = 0;
    let to = total;
    if (g.maxSec && total > g.maxSec + 1 && !opts.keepLength) {
      const target = Math.min(g.maxSec - 2, g.idealSec[1]);
      let m = null;
      if (R && R.pickMoments) {
        try {
          m = R.pickMoments({ edl, words, durationSec: total, highlights: ctx.highlights }, { count: 1, minSec: Math.min(g.idealSec[0], target), maxSec: target })[0] || null;
        } catch {
          m = null;
        }
      }
      if (!m) m = { ts: 0, te: target };
      from = r2(m.ts);
      to = r2(m.te);
      steps.push(step("keep_ranges", { ranges: [[from, to]] }, `Keep the best ${Math.round(to - from)} seconds (${fmt(from)} to ${fmt(to)})`, `${g.label}s work best under ${g.maxSec} s. Autopilot picked the part where you talk the most and cut on whole sentences.`));
    }

    // 2. Tighten.
    if (words.length) {
      steps.push(step("remove_fillers", {}, "Remove um, uh and other filler words", "Fillers make viewers swipe away."));
      steps.push(step("remove_pauses", { minSec: g.pause[0], keepSec: g.pause[1] }, `Shorten pauses longer than ${g.pause[0]} s`, g.id === "youtube" ? "Keeps a natural pace while removing dead air." : "Fast pace keeps people watching on vertical apps."));
    }

    // 3. Shape.
    if (edl.aspectRatio !== g.aspect) {
      steps.push(step("reframe", { aspect: g.aspect, fit: "fill" }, `Change the shape to ${g.aspect}`, `${g.label} needs ${g.aspect === "9:16" ? "a tall" : g.aspect === "16:9" ? "a wide" : "this"} video. Your face stays in the middle.`));
    }

    // 4. Captions, sized and placed for the platform's safe zone.
    if (words.length) {
      steps.push(step("add_captions", { style: g.captionStyle, maxWords: g.maxWords }, g.maxWords <= 3 ? "Add big word-by-word captions" : "Add easy-to-read captions", "Most people watch without sound."));
      const vertical = g.aspect === "9:16";
      steps.push(step("set_caption_style", { preset: g.captionStyle, yPct: g.captionY, fontSize: vertical ? 72 : 54, uppercase: vertical, bold: true, bgPill: !vertical }, `Place captions at ${g.captionY}% height, clear of the app's buttons`, vertical ? "Shorts and Reels cover the bottom quarter with the description and buttons." : "Sits above YouTube's progress bar."));
    }

    // 5. Hook title in the first 3 seconds.
    const hook = g.hook ? hookText(words, from, opts.topic) : "";
    if (hook) steps.push(step("add_title", { type: "callout", text: hook, atSec: r2(from + 0.2), durationSec: 2.6, position: "top" }, `Hook title: "${hook}"`, "The first 3 seconds decide if people keep watching."));
    else if (g.hook) warnings.push("Tip: type what the video is about so Autopilot can write a hook title for the first 3 seconds.");

    // 6. B-roll from the web at the moments that need a picture.
    if (wantBroll && words.length && g.brollMax && MF && MF.brollMoments) {
      const ms = MF.brollMoments(words, { durationSec: total, from, to, maxCount: Math.min(g.brollMax, Math.max(1, Math.floor((to - from) / g.brollEvery))), everySec: g.brollEvery, clipSec: g.id === "youtube" ? 4 : 2.6 });
      for (const m of ms) {
        const q = m.query || "";
        steps.push(step("add_broll", { atSec: m.atSec, durationSec: m.durationSec, query: q || (opts.topic ? String(opts.topic).slice(0, 60) : "") , ...(q ? {} : { scene: m.scene }) }, `B-roll at ${fmt(m.atSec)}: ${q ? `"${q}"` : "a matching picture"}`, "Free stock from the internet, credited for you. Cut-aways hide jumps and keep the eye busy."));
      }
      if (!ms.length) warnings.push("No clear B-roll moments found. You can add pictures by hand from the Web media tab.");
    }

    // 7. Music under the voice, 8. loudness, 9. look.
    if (wantMusic) steps.push(step("add_music", { mood: opts.mood || g.music, gainDb: g.musicDb, duck: true, fadeOutSec: 1.5 }, `Add ${opts.mood || g.music} background music, lowered under your voice`, "Free music with a licence that allows commercial videos."));
    steps.push(step("set_audio", { targetLufs: -14, loudnorm: true, duck: true, duckingDb: -14, noiseGate: false }, "Even loudness at -14 LUFS", "Same loudness YouTube and Instagram use, so you're not too quiet or clipped."));
    steps.push(step("set_look", { lookId: g.look }, `Light "${g.look.replace(/_/g, " ")}" colour`, "A gentle grade looks finished without changing skin tones much."));

    // 10. End card / call to action.
    const cta = String(opts.cta || g.endcard || "").trim();
    const end = r2(Math.max(from + 1, (to || total) - Math.min(3, Math.max(1.5, (to - from) * 0.12))));
    if (cta) steps.push(step("add_title", { type: "endcard", text: cta.slice(0, 40), atSec: end, durationSec: r2(Math.max(1, (to || total) - end)) }, `End card: "${cta.slice(0, 40)}"`, "Tell people what to do next."));

    // 11. YouTube chapters for long videos.
    if (g.chapters && words.length && total >= 180 && R && R.chapterPlan) {
      try {
        const ch = R.chapterPlan({ edl, words, durationSec: total });
        if (ch && ch.chapters && ch.chapters.length >= 3) steps.push(step("add_chapters", { chapters: ch.chapters.map((c) => ({ atSec: r2(num(c.atSec ?? c.t)), title: String(c.title || c.label || "").slice(0, 60) })) }, `Add ${ch.chapters.length} YouTube chapters`, "Paste them into your description."));
      } catch {
        // chapters are a bonus
      }
    }

    return finish(g, steps, warnings, { transcript: !words.length, web: wantMusic || (wantBroll && steps.some((s) => s.op.op === "add_broll")), total, from, to, outputs: [{ preset: g.id === "youtube" ? "youtube" : g.id === "reel" ? "reels" : "shorts", aspect: g.aspect }] });
  }

  function fmt(sec) {
    const s = Math.max(0, Math.round(num(sec)));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  function finish(g, steps, warnings, { transcript, web, total, from = 0, to = total, outputs }) {
    const kept = to - from;
    return {
      ok: steps.length > 0,
      version: VERSION,
      goal: g.id,
      title: `Autopilot: ${g.label}`,
      summary: `${g.label} in ${g.aspect}${kept && g.id !== "festival" ? `, about ${Math.round(kept)} s before pauses are removed` : ""}. ${steps.length} steps. Preview shows what changes; Apply is one Undo.`,
      steps,
      warnings,
      needs: { transcript, web },
      outputs,
      platformNote: g.platformNote
    };
  }

  /**
   * Price before anything is spent. Everything Autopilot does runs on this PC for free; the only
   * paid part is a transcript when the project has none (1 credit per minute, cached forever).
   * Web pictures and music are free stock.
   */
  function estimate(goalId, { hasTranscript = false, transcriptMinutes = 0 } = {}) {
    const g = goalById(goalId);
    const credits = g && !g.noClipNeeded && !hasTranscript ? Math.max(0, Math.ceil(num(transcriptMinutes))) : 0;
    const parts = [];
    if (credits) parts.push(`Transcript ${credits} credit${credits === 1 ? "" : "s"} (1 per minute, only once)`);
    parts.push("editing, captions, B-roll and music: free");
    return { credits, text: credits ? `About ${credits} credit${credits === 1 ? "" : "s"}: ${parts.join("; ")}.` : "Free: everything runs on your PC and the stock media is free." };
  }

  // ------------------------------------------------------------------ quality report

  const SAFE = {
    "9:16": { captionMin: 15, captionMax: 72, titleBottomOk: false },
    "4:5": { captionMin: 10, captionMax: 80, titleBottomOk: true },
    "1:1": { captionMin: 8, captionMax: 85, titleBottomOk: true },
    "16:9": { captionMin: 8, captionMax: 90, titleBottomOk: true }
  };

  /**
   * Plain-language checks on the edit as it is now. Each: { id, ok, level: ok|tip|warn, title, detail, fix? }
   * where fix is a list of Copilot-shape steps that solve it in one click (one Undo).
   * ctx = { goal, media (Map or object: id -> {kind,width,height}), hasTranscript }.
   */
  function qualityReport(edl, ctx = {}) {
    const g = goalById(ctx.goal) || null;
    const out = [];
    // Judge text placement for the shape the video is going to be (after a shape fix too).
    const aspect = (g && g.aspect) || edl?.aspectRatio || "16:9";
    const safe = SAFE[aspect] || SAFE["16:9"];
    const total = videoEnd(edl);
    const caps = Array.isArray(edl?.captions) ? edl.captions : [];
    const mg = Array.isArray(edl?.motionGraphics) ? edl.motionGraphics : [];
    const style = edl?.captionStyle || {};
    const media = ctx.media || {};
    const info = (id) => (media instanceof Map ? media.get(id) : media[id]) || null;
    const push = (o) => out.push({ level: o.ok ? "ok" : o.level || "warn", ...o });
    n = 100;

    // Shape
    if (g) {
      const cur = edl?.aspectRatio || "16:9";
      push({ id: "shape", ok: cur === g.aspect, title: cur === g.aspect ? `Shape is ${cur}, right for ${g.label}` : `Shape is ${cur}, ${g.label} needs ${g.aspect}`, detail: cur === g.aspect ? "" : "The app would add black bars or crop it badly.", fix: cur === g.aspect ? null : [step("reframe", { aspect: g.aspect, fit: "fill" }, `Change shape to ${g.aspect}`, "")] });
    }
    // Length
    if (g && g.maxSec && total) {
      const over = total > g.maxSec + 0.5;
      push({ id: "length", ok: !over, level: "tip", title: over ? `${Math.round(total)} s long: over ${g.maxSec} s` : `${Math.round(total)} s long, good for ${g.label}`, detail: over ? g.platformNote : "" });
    }
    // Hook
    const hookThere = mg.some((x) => num(x.startSec) < 3) || caps.some((c) => num(c.startSec) < 2);
    push({ id: "hook", ok: hookThere, level: "tip", title: hookThere ? "Something to read in the first 3 seconds" : "Nothing on screen in the first 3 seconds", detail: hookThere ? "" : "A hook title or caption at the start stops people from scrolling past.", fix: hookThere ? null : [step("add_title", { type: "callout", text: "Watch this", atSec: 0.2, durationSec: 2.6, position: "top" }, "Add a hook title (edit the text after)", "")] });
    // Captions present
    if (ctx.hasTranscript || caps.length) {
      push({ id: "captions", ok: caps.length > 0, title: caps.length ? `${caps.length} captions` : "No captions", detail: caps.length ? "" : "About 8 in 10 people watch with the sound off.", fix: caps.length ? null : [step("add_captions", { style: aspect === "16:9" ? "classic" : "pop", maxWords: aspect === "16:9" ? 7 : 3 }, "Add captions", "")] });
    }
    if (caps.length) {
      // Readable: speed, time on screen, line length, size
      const fast = caps.filter((c) => {
        const d = num(c.endSec) - num(c.startSec);
        const chars = String(c.text || "").length;
        return d > 0 && chars / d > 22;
      });
      const flash = caps.filter((c) => num(c.endSec) - num(c.startSec) < 0.35 && String(c.text || "").length > 3);
      const maxChars = aspect === "9:16" ? 28 : 42;
      const long = caps.filter((c) => String(c.text || "").length > maxChars * 2);
      const size = num(style.fontSize, 64);
      const small = aspect === "9:16" ? size < 54 : size < 40;
      const readable = !fast.length && !flash.length && !long.length && !small;
      push({
        id: "readable",
        ok: readable,
        title: readable ? "Captions are easy to read" : "Some captions are hard to read",
        detail: readable ? "" : [fast.length ? `${fast.length} go by too fast` : "", flash.length ? `${flash.length} flash for under a third of a second` : "", long.length ? `${long.length} are too long for one screen` : "", small ? "the text is small for a phone" : ""].filter(Boolean).join(", ") + ".",
        fix: readable ? null : [step("add_captions", { style: style.preset || (aspect === "16:9" ? "classic" : "pop"), maxWords: aspect === "9:16" ? 3 : 6 }, "Rebuild captions in shorter groups", ""), ...(small ? [step("set_caption_style", { fontSize: aspect === "9:16" ? 72 : 54 }, "Make captions bigger", "")] : [])]
      });
      // Safe zone
      const y = num(style.yPct, 78);
      const inSafe = y >= safe.captionMin && y <= safe.captionMax;
      push({ id: "safe-captions", ok: inSafe, title: inSafe ? "Captions are inside the safe area" : `Captions sit at ${Math.round(y)}% height, under the app's buttons`, detail: inSafe ? "" : aspect === "9:16" ? "On Shorts and Reels the bottom quarter is covered by the description and buttons." : "They may be cut off on some screens.", fix: inSafe ? null : [step("set_caption_style", { yPct: aspect === "9:16" ? 64 : 85 }, "Move captions up into the safe area", "")] });
    }
    // Titles in unsafe spots on vertical
    if (aspect === "9:16") {
      const bad = mg.filter((x) => /bottom/.test(String(x.position || "")) && x.type !== "progress");
      if (bad.length) push({ id: "safe-titles", ok: false, title: `${bad.length} title${bad.length === 1 ? "" : "s"} at the bottom of a vertical video`, detail: "The app's description covers that area. Move them to the top or centre." });
    }
    // Loudness
    const lufs = num(edl?.targetLufs, -14);
    const loudOk = edl?.enableLoudnorm !== false && lufs >= -16 && lufs <= -11;
    push({ id: "loudness", ok: loudOk, title: loudOk ? `Loudness evened out to ${lufs} LUFS` : "Loudness is not evened out", detail: loudOk ? "" : "Your video may play much quieter or louder than others in the feed.", fix: loudOk ? null : [step("set_audio", { targetLufs: -14, loudnorm: true }, "Even loudness at -14 LUFS", "")] });
    // Music vs voice
    const music = (edl?.audioClips || []).filter((c) => c.track === "A3" || c.role === "music");
    if (music.length) {
      const loud = music.filter((c) => num(c.gainDb, -8) > -10);
      const ducked = edl?.enableSidechainDucking !== false;
      const ok = ducked && !loud.length;
      push({ id: "music", ok, title: ok ? "Music stays under your voice" : "Music may cover your voice", detail: ok ? "" : "Lower the music or turn on ducking so every word is clear.", fix: ok ? null : [step("set_audio", { duck: true, duckingDb: -14 }, "Lower music when you talk", ""), ...loud.map((c) => step("set_clip", { clipId: c.id, gainDb: -18 }, "Turn the music down", ""))] });
    }
    // Gaps / black
    const v1 = (edl?.videoClips || []).filter((c) => !c.track || c.track === "V1").sort((a, b) => num(a.timelineStartSec) - num(b.timelineStartSec));
    let gapAt = -1;
    let t = 0;
    for (const c of v1) {
      if (num(c.timelineStartSec) - t > 0.08) {
        gapAt = t;
        break;
      }
      t = Math.max(t, num(c.timelineStartSec) + (num(c.endSec) - num(c.startSec)) / (num(c.speed, 1) || 1));
    }
    push({ id: "gaps", ok: gapAt < 0, title: gapAt < 0 ? "No black gaps" : `Black gap at ${fmt(gapAt)}`, detail: gapAt < 0 ? "" : "Viewers will see a black screen there. Close the gap or put a picture in it." });
    // Sharpness of web pictures
    const blurry = (edl?.videoClips || []).filter((c) => {
      const m = info(c.mediaId);
      return m && m.web && Math.min(num(m.width, 2000), num(m.height, 2000)) < 720;
    });
    if (blurry.length) push({ id: "sharp", ok: false, level: "tip", title: `${blurry.length} picture${blurry.length === 1 ? " is" : "s are"} small and may look blurry`, detail: "Swap them for a bigger one from Web media." });
    // Credits
    const MF = global.BelvoidMediaFinder;
    const need = MF && MF.needsCredit ? MF.needsCredit(edl) : [];
    if (need.length) push({ id: "credits", ok: false, level: "tip", title: `${need.length} web item${need.length === 1 ? " needs" : "s need"} a credit in your description`, detail: "Use Copy credits and paste them into your video description.", credits: true });
    return out;
  }

  function score(report) {
    const list = Array.isArray(report) ? report : [];
    if (!list.length) return 0;
    const weight = (r) => (r.level === "tip" ? 0.5 : 1);
    const total = list.reduce((s, r) => s + weight(r), 0);
    const good = list.reduce((s, r) => s + (r.ok ? weight(r) : 0), 0);
    return Math.round((good / total) * 100);
  }

  const api = { VERSION, GOALS, goalById, buildPlan, estimate, qualityReport, score, hookText };
  global.BelvoidAutopilot = api;
})(typeof window !== "undefined" ? window : globalThis);
