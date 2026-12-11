/**
 * Belvoid Studio — Recipes (`edit/belvoid-recipes.js`)
 *
 * The six editing recipes ("skills") written ONCE and used by:
 *  - Copilot recipe chips in the desktop app and the web editor,
 *  - the Copilot server (recipe brief added to the plan prompt),
 *  - the `belvoid` CLI / `belvoid-mcp` server and the Claude Code / Antigravity skills in skills/.
 *
 * Each recipe turns what the look tools found (transcript words, silences, best moments) into an
 * Edit Plan in the Belvoid Edit Ops v1 shape (docs/edit-ops-v1.md): steps `{ id, op, args, say }`. Nothing here touches the project:
 * the plan still goes through the Edit Ops validator, preview and one-Undo apply.
 *
 * Same file runs in the browser (classic <script>, sets window.BelvoidRecipes), in the desktop app
 * (desktop/belvoid-recipes.js is an exact copy, see scripts/sync-shared.mjs) and in Node
 * (`await import("edit/belvoid-recipes.js")` then globalThis.BelvoidRecipes, or vm.runInThisContext).
 *
 * Times in ctx and in plans are TIMELINE seconds unless a name says otherwise.
 */
(function (global) {
  "use strict";

  const RECIPES_VERSION = 1;

  // ---------------------------------------------------------------------------
  // Edit Ops v1 names used by the recipes. Kept in one table so the recipes follow
  // docs/edit-ops-v1.md exactly; tests check every name against edit-ops.js.
  // ---------------------------------------------------------------------------
  const OP = Object.freeze({
    keepRanges: "keep_ranges",
    cutRange: "cut_range",
    removeFillers: "remove_fillers",
    removePauses: "remove_pauses",
    addCaptions: "add_captions",
    addTitle: "add_title",
    applyTemplate: "apply_template",
    setLook: "set_look",
    setAudio: "set_audio",
    addMusic: "add_music",
    addVoiceover: "add_voiceover_tts",
    reframe: "reframe",
    addChapters: "add_chapters",
    makeVariants: "make_variants"
  });
  const EDIT_OPS_VERSION = "belvoid-edit-ops/1";

  // Look tools (read-only) a recipe asks for before it plans.
  const LOOK = Object.freeze({
    project: "get_project",
    transcript: "get_transcript",
    silences: "find_silences",
    bestMoments: "find_best_moments",
    templates: "list_templates"
  });

  // Credits (mirror of desktop/transcript-core.js AI_PRICES and the plan doc).
  const PRICES = Object.freeze({
    transcribePerMin: 1,
    highlightsPer20Min: 3,
    copilotQuick: 0,
    copilotPlan: 20,
    copilotPro: 60
  });
  // Copilot server modes (docs/copilot-api.md): quick = Haiku, plan = Sonnet, pro = Opus.
  const MODE_PRICE = Object.freeze({ quick: PRICES.copilotQuick, plan: PRICES.copilotPlan, pro: PRICES.copilotPro });

  const r3 = (n) => Math.round(n * 1000) / 1000;
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const num = (v, d) => (Number.isFinite(Number(v)) ? Number(v) : d);

  // ---------------------------------------------------------------------------
  // Hinglish: Devanagari -> Roman script the way Indian creators type it
  // ("क्या बात है" -> "kya baat hai"). Used when a cached transcript is in
  // Devanagari and the user wants Roman-script Hinglish captions, so the
  // transcript does not have to be bought again. English words pass through.
  // ---------------------------------------------------------------------------
  const DEV_CONS = {
    "क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "n",
    "च": "ch", "छ": "chh", "ज": "j", "झ": "jh", "ञ": "n",
    "ट": "t", "ठ": "th", "ड": "d", "ढ": "dh", "ण": "n",
    "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n",
    "प": "p", "फ": "ph", "ब": "b", "भ": "bh", "म": "m",
    "य": "y", "र": "r", "ल": "l", "व": "v", "श": "sh", "ष": "sh", "स": "s", "ह": "h",
    "क़": "q", "ख़": "kh", "ग़": "g", "ज़": "z", "ड़": "d", "ढ़": "dh", "फ़": "f", "य़": "y", "ऱ": "r", "ऴ": "l"
  };
  const NUKTA_CONS = { "क": "q", "ख": "kh", "ग": "g", "ज": "z", "ड": "d", "ढ": "dh", "फ": "f", "य": "y" };
  const DEV_VOWELS = { "अ": "a", "आ": "aa", "इ": "i", "ई": "ee", "उ": "u", "ऊ": "oo", "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au", "ऋ": "ri", "ऍ": "e", "ऑ": "o" };
  const DEV_MATRAS = { "ा": "aa", "ि": "i", "ी": "i", "ु": "u", "ू": "u", "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ृ": "ri", "ॅ": "e", "ॉ": "o" };
  const DEV_DIGITS = "०१२३४५६७८९";
  // Common words whose everyday Roman spelling no simple rule gets right.
  const HINGLISH_WORDS = {
    "है": "hai", "हैं": "hain", "मैं": "main", "में": "mein", "नहीं": "nahi", "हाँ": "haan", "हां": "haan",
    "और": "aur", "यह": "yeh", "वह": "woh", "ये": "ye", "वो": "wo", "क्या": "kya", "तो": "toh", "भी": "bhi",
    "ही": "hi", "कि": "ki", "की": "ki", "के": "ke", "का": "ka", "को": "ko", "से": "se", "पर": "par", "था": "tha",
    "थी": "thi", "थे": "the", "जो": "jo", "एक": "ek", "आप": "aap", "हम": "hum", "तुम": "tum", "अच्छा": "accha",
    "बहुत": "bahut", "ठीक": "theek", "लेकिन": "lekin", "सब": "sab", "कुछ": "kuch", "दोस्तों": "doston",
    "क्यों": "kyun", "कैसे": "kaise", "अभी": "abhi", "कभी": "kabhi", "सही": "sahi", "मुझे": "mujhe",
    "हमें": "hamein", "उन्हें": "unhe", "आज": "aaj", "कल": "kal", "चलो": "chalo", "यार": "yaar", "भाई": "bhai",
    "नमस्ते": "namaste", "वीडियो": "video", "चैनल": "channel", "फोन": "phone", "फ़ोन": "phone", "ज़िंदगी": "zindagi",
    "ज़िन्दगी": "zindagi", "रुपये": "rupaye", "देखिए": "dekhiye", "कीजिए": "kijiye", "सब्सक्राइब": "subscribe",
    "लाइक": "like", "शेयर": "share", "कमेंट": "comment", "ऑफ़र": "offer", "ऑफर": "offer"
  };
  const HINGLISH_DICT = Object.fromEntries(Object.entries(HINGLISH_WORDS).map(([k, v]) => [k.normalize("NFC"), v]));
  const DEV_RE = /[ऀ-ॿ]/;

  function romanizeDevanagariWord(word) {
    const nfc = word.normalize("NFC");
    if (HINGLISH_DICT[nfc]) return HINGLISH_DICT[nfc];
    // Split into syllables: { c: consonant cluster (roman), v: vowel (roman), inherent, pre: independent vowel }
    const syl = [];
    const chars = Array.from(nfc);
    let cur = null; // syllable being built
    let tail = "";  // anusvara / visarga after current syllable
    const flush = () => { if (cur) { cur.tail = tail; syl.push(cur); } cur = null; tail = ""; };
    for (let i = 0; i < chars.length; i++) {
      let ch = chars[i];
      if (chars[i + 1] === "़" && NUKTA_CONS[ch]) { ch = ch + "़"; i++; }
      const cons = DEV_CONS[ch] || (ch.length === 2 ? NUKTA_CONS[ch[0]] : null);
      if (cons) {
        if (cur && cur.halant) { cur.c += cons; cur.halant = false; cur.v = "a"; cur.inherent = true; continue; }
        flush();
        cur = { c: cons, v: "a", inherent: true, halant: false };
      } else if (DEV_MATRAS[ch] && cur) {
        cur.v = DEV_MATRAS[ch]; cur.inherent = false;
      } else if (ch === "्" && cur) { // virama
        cur.v = ""; cur.inherent = false; cur.halant = true;
      } else if (DEV_VOWELS[ch]) {
        flush();
        cur = { c: "", v: DEV_VOWELS[ch], inherent: false, halant: false };
      } else if ((ch === "ं" || ch === "ँ") && cur) { // anusvara, chandrabindu
        tail += "n";
      } else if (ch === "ः" && cur) { // visarga
        tail += "h";
      } else if (DEV_DIGITS.includes(ch)) {
        flush(); syl.push({ c: String(DEV_DIGITS.indexOf(ch)), v: "", inherent: false, raw: true, tail: "" });
      } else if (ch === "।" || ch === "॥") { // danda
        flush(); syl.push({ c: ".", v: "", inherent: false, raw: true, tail: "" });
      } else if (ch === "़" || ch === "‍" || ch === "‌") {
        // stray nukta / joiners: ignore
      } else {
        flush(); syl.push({ c: ch, v: "", inherent: false, raw: true, tail: "" });
      }
    }
    flush();
    // Schwa deletion: drop the word-final inherent "a", then any inherent "a" between a
    // vowelled syllable and a following consonant+vowel (करना -> karna, समझना -> samajhna).
    const hasV = (s) => s && !s.raw && s.v !== "";
    const last = syl.length - 1;
    if (last > 0 && syl[last].inherent && !syl[last].tail) syl[last].v = "";
    for (let i = last - 1; i >= 1; i--) {
      const s = syl[i];
      if (!s.inherent || s.tail) continue;
      const prev = syl[i - 1], next = syl[i + 1];
      if (hasV(prev) && next && next.c && hasV(next)) s.v = "";
    }
    let out = "";
    for (let i = 0; i < syl.length; i++) {
      const s = syl[i];
      let v = s.v;
      // Long "aa" reads as "a" in open syllables (जाना -> jana) but stays "aa" before a
      // word-final consonant (बात -> baat, काम -> kaam).
      if (v === "aa" && s.c) {
        const n = syl[i + 1];
        const closesWord = n && i + 1 === last && !hasV(n) && !n.raw;
        if (!closesWord) v = "a";
      }
      let tail = s.tail || "";
      if (tail === "n") {
        const n = syl[i + 1];
        if (n && /^(p|b|m|ph|bh)/.test(n.c)) tail = "m";
      }
      out += s.c + v + tail;
    }
    return out;
  }

  /** Roman-script Hinglish for text that may mix Devanagari and English words. */
  function romanizeHinglish(text) {
    const s = String(text == null ? "" : text);
    if (!DEV_RE.test(s)) return s;
    return s
      .replace(/[ऀ-ॣ०-ॿ‌‍]+/g, (w) => romanizeDevanagariWord(w))
      .replace(/\s*[।॥]/g, ".");
  }

  // ---------------------------------------------------------------------------
  // Helpers shared by the recipes (pure, tested)
  // ---------------------------------------------------------------------------

  function totalSec(ctx) {
    if (Number.isFinite(Number(ctx?.durationSec))) return Math.max(0, Number(ctx.durationSec));
    const clips = ctx?.edl?.videoClips || [];
    let end = 0;
    for (const c of clips) {
      const sp = Number(c.speed) > 0 ? Number(c.speed) : 1;
      end = Math.max(end, (Number(c.timelineStartSec) || 0) + ((Number(c.endSec) || 0) - (Number(c.startSec) || 0)) / sp);
    }
    return end;
  }

  function wordsOf(ctx) {
    return (Array.isArray(ctx?.words) ? ctx.words : [])
      .map((w) => ({ t: String(w.t ?? w.text ?? ""), ts: num(w.ts ?? w.s ?? w.startSec, NaN), te: num(w.te ?? w.e ?? w.endSec, NaN) }))
      .filter((w) => w.t && Number.isFinite(w.ts) && Number.isFinite(w.te))
      .sort((a, b) => a.ts - b.ts);
  }

  /** Timeline pauses between words of at least `minSec`: `[{ start, end }]`. */
  function pausesFromWords(words, minSec = 0.7) {
    const out = [];
    for (let i = 1; i < words.length; i++) {
      const gap = words[i].ts - words[i - 1].te;
      if (gap >= minSec) out.push({ start: r3(words[i - 1].te), end: r3(words[i].ts) });
    }
    return out;
  }

  /**
   * Pick up to `count` non-overlapping Shorts from best moments (or, with none, from the transcript:
   * the densest-talking windows). Each is cut to whole sentences where words are known and to
   * [minSec, maxSec]. Returns `[{ ts, te, title, hook, score }]` in timeline order of score.
   */
  function pickMoments(ctx, { count = 3, minSec = 15, maxSec = 59 } = {}) {
    const total = totalSec(ctx);
    const words = wordsOf(ctx);
    let cands = (Array.isArray(ctx?.highlights) ? ctx.highlights : [])
      .map((h) => ({
        ts: num(h.ts ?? h.startSec ?? h.start, NaN),
        te: num(h.te ?? h.endSec ?? h.end, NaN),
        title: String(h.title || "").slice(0, 80),
        hook: String(h.hook || "").slice(0, 160),
        score: num(h.score, 50)
      }))
      .filter((h) => Number.isFinite(h.ts) && Number.isFinite(h.te) && h.te > h.ts);
    if (!cands.length && words.length) cands = denseWindows(words, { winSec: Math.min(maxSec, 40) });
    if (!cands.length && total >= minSec) {
      // No transcript, no AI picks: even slices so the user still gets drafts to adjust.
      const n = clamp(Math.floor(total / Math.max(minSec, 30)), 1, count);
      const len = Math.min(maxSec, total / n);
      for (let i = 0; i < n; i++) cands.push({ ts: r3(i * (total / n)), te: r3(i * (total / n) + len), title: `Part ${i + 1}`, hook: "", score: 10 });
    }
    cands.sort((a, b) => b.score - a.score);
    const out = [];
    for (const c of cands) {
      let ts = clamp(c.ts, 0, total || c.ts);
      let te = clamp(c.te, ts, total || c.te);
      if (te - ts > maxSec) te = ts + maxSec;
      if (words.length) [ts, te] = snapToSentences(words, ts, te, { minSec, maxSec });
      if (te - ts < Math.min(minSec, total)) continue;
      if (out.some((o) => Math.min(o.te, te) - Math.max(o.ts, ts) > 0)) continue;
      out.push({ ...c, ts: r3(ts), te: r3(te) });
      if (out.length >= count) break;
    }
    return out;
  }

  /** Start on a word start after a pause, end on a sentence end or the last word that fits. */
  function snapToSentences(words, ts, te, { maxSec = 59 } = {}) {
    let i = words.findIndex((w) => w.te > ts);
    if (i < 0) return [ts, te];
    // Open on a sentence start so the clip does not begin mid-thought: the nearest one within
    // 6 s back, else within 6 s forward.
    const isStart = (k) => k === 0 || /[.?!।॥]$/.test(words[k - 1].t) || words[k].ts - words[k - 1].te > 0.6;
    if (!isStart(i)) {
      let found = -1;
      for (let k = i; k >= 0 && words[i].ts - words[k].ts <= 6; k--) if (isStart(k)) { found = k; break; }
      if (found < 0) for (let k = i + 1; k < words.length && words[k].ts - words[i].ts <= 6; k++) if (isStart(k)) { found = k; break; }
      if (found >= 0) i = found;
    }
    const a = Math.max(0, words[i].ts - 0.15);
    let j = i;
    let bestEnd = -1;
    for (let k = i; k < words.length && words[k].te - a <= maxSec; k++) {
      j = k;
      if (words[k].te <= te + 2 && (/[.?!।॥]$/.test(words[k].t) || (words[k + 1] && words[k + 1].ts - words[k].te > 0.6))) bestEnd = k;
      if (words[k].te > te + 2) break;
    }
    const end = bestEnd >= i ? bestEnd : Math.min(j, Math.max(i, words.findIndex((w) => w.te >= te)));
    return [a, Math.min(words[end].te + 0.25, a + maxSec)];
  }

  /** Windows with the most words per second (a free stand-in for best moments). */
  function denseWindows(words, { winSec = 40, stepSec = 5 } = {}) {
    const end = words[words.length - 1].te;
    const out = [];
    for (let t = words[0].ts; t + Math.min(winSec, 10) <= end + 0.01; t += stepSec) {
      const n = words.filter((w) => w.ts >= t && w.te <= t + winSec).length;
      if (n) out.push({ ts: t, te: Math.min(end, t + winSec), title: "", hook: "", score: n });
    }
    return out;
  }

  /** A short hook title from a moment: its title, else its first words. */
  function hookTitle(m, words) {
    const own = String(m.title || m.hook || "").trim();
    if (own) return own.length > 42 ? own.slice(0, 40).replace(/\s+\S*$/, "") + "…" : own;
    const ws = [];
    for (const w of words) {
      if (w.ts < m.ts || w.ts >= m.te) continue;
      const clean = w.t.replace(/[.,!?;:]+$/, "");
      if (!FILLER.has(clean.toLowerCase())) ws.push(clean);
      if (ws.length >= 6 || (ws.length >= 3 && /[.?!।]$/.test(w.t))) break;
    }
    return ws.length ? ws.join(" ") + "…" : "Watch this";
  }

  const FILLER = new Set(["um", "umm", "uh", "uhh", "hmm", "erm", "ah", "like", "matlab", "basically", "toh"]);

  /** "m:ss" / "h:mm:ss" as YouTube chapters expect (same as desktop/clip-actions.js). */
  function formatChapterTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = String(s % 60).padStart(2, "0");
    return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`;
  }

  /**
   * Chapter starts from the transcript: sentence starts after the longest pauses, at least
   * `minGapSec` apart, about one per `targetEverySec`. Labels come from `ctx.chapters` when the
   * brain (Copilot or an outside agent) wrote them, else from the first words of each chapter.
   * Always starts at 0:00 and keeps YouTube's rules (3+ chapters, each 10 s+).
   */
  function chapterPlan(ctx, { targetEverySec = 120, minGapSec = 30 } = {}) {
    const total = totalSec(ctx);
    const words = wordsOf(ctx);
    let list;
    if (Array.isArray(ctx?.chapters) && ctx.chapters.length) {
      list = ctx.chapters
        .map((c) => ({ t: num(c.t ?? c.atSec ?? c.startSec ?? c.start, NaN), label: String(c.label || c.title || "").trim() }))
        .filter((c) => Number.isFinite(c.t) && c.t >= 0 && c.t < total - 10)
        .sort((a, b) => a.t - b.t);
    } else {
      const want = clamp(Math.round(total / targetEverySec), 3, 12);
      const gaps = [];
      for (let i = 1; i < words.length; i++) gaps.push({ t: words[i].ts, gap: words[i].ts - words[i - 1].te, i });
      gaps.sort((a, b) => b.gap - a.gap);
      list = [];
      for (const g of gaps) {
        if (list.length >= want - 1) break;
        if (g.t < minGapSec || total - g.t < minGapSec) continue;
        if (list.some((c) => Math.abs(c.t - g.t) < minGapSec)) continue;
        list.push({ t: g.t, label: "" });
      }
      if (!words.length) for (let k = 1; k < want; k++) list.push({ t: (total * k) / want, label: "" });
      list.sort((a, b) => a.t - b.t);
    }
    if (!list.length || list[0].t >= 10) list.unshift({ t: 0, label: "" });
    else list[0].t = 0;
    // Merge anything under 10 s into the one before.
    const merged = [];
    for (const c of list) {
      if (merged.length && c.t - merged[merged.length - 1].t < 10) continue;
      merged.push({ ...c });
    }
    while (merged.length > 1 && total - merged[merged.length - 1].t < 10) merged.pop();
    merged.forEach((c, i) => {
      if (!c.label) c.label = i === 0 ? "Intro" : chapterLabelFromWords(words, c.t, merged[i + 1]?.t ?? total) || `Part ${i + 1}`;
      c.t = r3(c.t);
    });
    const problems = [];
    if (merged.length < 3) problems.push("YouTube needs at least 3 chapters; this video is too short or has too few breaks.");
    const text = merged.map((c) => `${formatChapterTime(c.t)} ${c.label}`).join("\n");
    return { chapters: merged, text, problems };
  }

  const STOP = new Set("a an the and or but so to of in on at is it this that i you we they he she be was are for with my your our ok okay um uh hai ki ka ke ko se aur to toh bhi ye yeh wo woh main hum".split(" "));
  function chapterLabelFromWords(words, t0, t1) {
    const ws = [];
    for (const w of words) {
      if (w.ts < t0 || w.ts >= Math.min(t1, t0 + 20)) continue;
      const clean = w.t.replace(/[.,!?;:"“”]+/g, "");
      if (ws.length || (!STOP.has(clean.toLowerCase()) && !FILLER.has(clean.toLowerCase()))) ws.push(clean);
      if (ws.length >= 5 || (ws.length && /[.?!।]$/.test(w.t))) break;
    }
    if (!ws.length) return "";
    const s = ws.join(" ");
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  // Festival -> template id in the shared template library (edit/template-library-data.js).
  const FESTIVALS = [
    { key: "diwali", words: ["diwali", "deepavali", "dipawali", "दीपावली", "दिवाली"], offer: "diwali-offer", wish: "diwali-wishes", label: "Diwali" },
    { key: "holi", words: ["holi", "होली"], offer: null, wish: "holi", label: "Holi" },
    { key: "independence", words: ["independence", "republic", "15 august", "26 january", "स्वतंत्रता", "गणतंत्र"], offer: null, wish: "independence", label: "Independence Day" },
    { key: "newyear", words: ["new year", "nye", "नया साल"], offer: "xmas-sale", wish: "new-year", label: "New Year" },
    { key: "christmas", words: ["christmas", "xmas", "year-end", "year end", "क्रिसमस"], offer: "xmas-sale", wish: "xmas-sale", label: "Christmas" }
  ];

  function detectFestival(text) {
    const s = String(text || "").toLowerCase();
    return FESTIVALS.find((f) => f.words.some((w) => s.includes(w))) || null;
  }

  /** Pull "20% off", shop name and contact out of a request like "Diwali sale video for Sharma Sweets, 20% off". */
  function parseOffer(text) {
    const s = String(text || "");
    const pct = s.match(/(\d{1,2})\s*(%|percent|pratishat|प्रतिशत)/i);
    const shop = s.match(/\bfor\s+(?:my\s+)?(?:shop\s+|store\s+)?["“]?([A-Z][\w&'.-]*(?:\s+[A-Z][\w&'.-]*){0,3})/);
    const phone = s.match(/(\+?\d[\d\s-]{8,}\d)/);
    return { discount: pct ? pct[1] : "", shop: shop ? shop[1].trim() : "", contact: phone ? `Call ${phone[1].replace(/\s+/g, " ")}` : "" };
  }

  // ---------------------------------------------------------------------------
  // Plan building
  // ---------------------------------------------------------------------------

  // Steps use the Edit Ops v1 plan shape: { op, args, say }.
  function step(op, args, say) {
    const clean = {};
    for (const [k, v] of Object.entries(args || {})) if (v !== undefined) clean[k] = v;
    return { op, args: clean, say: String(say || "") };
  }

  const VERTICAL = new Set(["9:16", "4:5"]);

  /**
   * Caption lines `[{startSec, endSec, text}]` from words in [t0, t1), shifted by -shift.
   * Used when the text must differ from the transcript (Roman Hinglish from a Devanagari
   * transcript); otherwise add_captions builds lines from the transcript itself.
   */
  function captionLines(words, { t0 = 0, t1 = Infinity, shift = 0, maxWords = 3, romanize = false } = {}) {
    const lines = [];
    let cur = [];
    const flush = () => {
      if (!cur.length) return;
      const a = cur[0].ts - shift;
      const b = Math.min(Math.max(cur[cur.length - 1].te - shift, a + 0.5), t1 - shift);
      const text = cur.map((w) => (romanize ? romanizeHinglish(w.t) : w.t)).join(" ").trim();
      if (text && b > a) lines.push({ startSec: r3(Math.max(0, a)), endSec: r3(b), text: text.slice(0, 200) });
      cur = [];
    };
    for (const w of words) {
      if (w.ts < t0 || w.ts >= t1) continue;
      const prev = cur[cur.length - 1];
      if (prev && (w.ts - prev.te > 0.45 || cur.length >= maxWords)) flush();
      cur.push(w);
      if (/[.?!।॥]$/.test(w.t)) flush();
    }
    flush();
    // No overlaps: a line ends where the next starts.
    for (let i = 0; i + 1 < lines.length; i++) if (lines[i].endSec > lines[i + 1].startSec) lines[i].endSec = lines[i + 1].startSec;
    return lines;
  }

  const hasDevanagari = (words) => words.some((w) => DEV_RE.test(w.t));

  /**
   * Caption step args. Roman Hinglish ("latin") from a Devanagari transcript needs the text
   * written here (Edit Ops: "the caption tool writes it"), so it carries `captions`.
   */
  function captionStep(words, p, aspect, range) {
    const maxWords = VERTICAL.has(aspect) ? 3 : 7;
    const style = p.captionStyle || "pop";
    if (p.script === "latin" && hasDevanagari(words)) {
      const t0 = range ? range[0] : 0;
      const t1 = range ? range[1] : Infinity;
      return step(OP.addCaptions, { style, script: "latin", language: "hi-Latn", captions: captionLines(words, { t0, t1, shift: range ? t0 : 0, maxWords, romanize: true }) }, "Captions in Roman Hinglish (converted on your PC, free)");
    }
    return step(OP.addCaptions, { style, maxWords }, "Big word-by-word captions for silent viewing");
  }

  function creditsFor(recipe, ctx, opts) {
    const via = opts?.via || "copilot";
    const min = Math.max(1, Math.ceil(totalSec(ctx) / 60));
    const hasTranscript = !!(ctx?.hasTranscript || (Array.isArray(ctx?.words) && ctx.words.length));
    const transcript = recipe.needs.includes("transcript") && !hasTranscript ? min * PRICES.transcribePerMin : 0;
    let ai = 0;
    if (via === "copilot") ai = MODE_PRICE[opts?.mode || recipe.mode] ?? MODE_PRICE.plan;
    else if (recipe.needs.includes("best_moments") && !(ctx?.highlights || []).length) ai = Math.max(1, Math.ceil(totalSec(ctx) / 1200)) * PRICES.highlightsPer20Min;
    return { transcript, ai, total: transcript + ai, via, mode: via === "copilot" ? opts?.mode || recipe.mode : null, note: recipe.creditNote };
  }

  const RECIPES = [
    {
      id: "shorts-pack",
      name: "Shorts pack",
      chip: "Make Shorts",
      chipHi: "Shorts banao",
      icon: "📱",
      says: ["Make 3 Shorts from this video", "is video se 3 shorts bana do", "make reels from this podcast"],
      keywords: ["short", "shorts", "reel", "reels", "clips for instagram", "vertical", "9:16", "tiktok"],
      summary: "Finds the best moments, cuts each to a 15–59 s vertical Short with captions and a hook title, and renders them.",
      needs: ["transcript", "best_moments"],
      mode: "plan",
      creditNote: "Transcript (1 per minute, cached) + plan. Rendering is free.",
      params: [
        { key: "count", label: "How many Shorts", type: "int", min: 1, max: 5, def: 3 },
        { key: "maxSec", label: "Longest Short (s)", type: "int", min: 15, max: 90, def: 59 },
        { key: "captionStyle", label: "Caption style", type: "enum", values: ["pop", "classic", "lowerthird", "typewriter"], def: "pop" },
        { key: "script", label: "Caption letters", type: "enum", values: ["auto", "latin", "devanagari"], def: "auto" },
        { key: "preset", label: "Export preset", type: "enum", values: ["shorts", "share"], def: "shorts" }
      ],
      brief:
        "Make {count} vertical Shorts. Look at the transcript and best moments first. Each Short starts on a strong first line (a question, a number, a bold claim), ends on a finished sentence, and is 15 to {maxSec} seconds. Reframe to 9:16 following the speaker, add {captionStyle} captions and a 2-second hook title in the speaker's language. Do not reuse the same moment twice. Render one file per Short only when the user presses Export.",
      build(ctx, p) {
        const words = wordsOf(ctx);
        const moments = pickMoments(ctx, { count: p.count, minSec: 15, maxSec: p.maxSec });
        const steps = [];
        // Variant steps use variant seconds (0 = the Short's first frame); there are no main cuts.
        const variants = moments.map((m, i) => {
          const title = hookTitle(m, words);
          return {
            title: `Short ${i + 1} - ${title.replace(/[\\/:*?"<>|]+/g, "").slice(0, 40)}`,
            ranges: [[m.ts, m.te]],
            say: `${formatChapterTime(m.ts)}–${formatChapterTime(m.te)} (${Math.round(m.te - m.ts)} s): ${m.hook || m.title || "one of the most talk-dense parts"}`,
            steps: [
              step(OP.removeFillers, {}, "Remove um and uh"),
              step(OP.removePauses, { minSec: 0.6, keepSec: 0.25 }, "Tighten pauses so the Short moves"),
              step(OP.reframe, { aspect: "9:16", fit: "fill" }, "Vertical 9:16"),
              captionStep(words, p, "9:16", [m.ts, m.te]),
              step(OP.addTitle, { type: "intro", text: title.slice(0, 120), atSec: 0, durationSec: 2 }, "Hook title in the first 2 seconds")
            ]
          };
        });
        if (variants.length) steps.push(step(OP.makeVariants, { variants }, `${variants.length} Shorts from one video`));
        const outputs = variants.map((v) => ({ variant: v.title, preset: p.preset }));
        return { steps, outputs, notes: variants.length ? [] : ["The video is too short for a Short (needs at least 15 s)."] };
      }
    },
    {
      id: "podcast-clips",
      name: "Podcast clips",
      chip: "Clip my podcast",
      chipHi: "Podcast clips",
      icon: "🎙️",
      says: ["Clip my podcast", "podcast se clips nikalo", "find the best parts of this interview"],
      keywords: ["podcast", "interview", "episode", "conversation", "guest", "clip my"],
      summary: "Cleans ums and pauses in the full episode, finds 5–8 clip-worthy moments with speaker-safe framing, and writes YouTube chapters.",
      needs: ["transcript", "best_moments", "silences"],
      mode: "plan",
      creditNote: "Transcript (1 per minute, cached) + plan. Rendering is free.",
      params: [
        { key: "count", label: "Clips", type: "int", min: 3, max: 8, def: 6 },
        { key: "aspect", label: "Clip shape", type: "enum", values: ["9:16", "1:1", "16:9"], def: "9:16" },
        { key: "captionStyle", label: "Caption style", type: "enum", values: ["pop", "classic", "lowerthird", "typewriter"], def: "classic" },
        { key: "script", label: "Caption letters", type: "enum", values: ["auto", "latin", "devanagari"], def: "auto" },
        { key: "chapters", label: "Add YouTube chapters", type: "bool", def: true }
      ],
      brief:
        "This is a podcast or interview. First tighten pauses over 1 second in the full episode (keep 0.4 s so it stays natural). Then pick {count} clips of 20 to 90 seconds that stand alone: a question and its full answer, a story, or a strong opinion. Use speaker-safe framing (fit with blur, or reframe only when one person is on screen) and {captionStyle} captions. Add YouTube chapters to the full episode with short topic titles.",
      build(ctx, p) {
        const words = wordsOf(ctx);
        // Main steps use base time of the full episode; the applier maps the clip ranges
        // and chapters through the pause cuts. Variant steps use clip seconds.
        const steps = [
          step(OP.removeFillers, {}, "Remove um and uh in the full episode"),
          step(OP.removePauses, { minSec: 1.0, keepSec: 0.4 }, "Shorten pauses over 1 s in the full episode")
        ];
        if (p.chapters) {
          const ch = chapterPlan(ctx, { targetEverySec: 240, minGapSec: 60 });
          if (ch.chapters.length >= 3) steps.push(step(OP.addChapters, { chapters: ch.chapters.map((c) => ({ atSec: c.t, title: c.label })) }, `${ch.chapters.length} YouTube chapters for the full episode`));
        }
        // Roman Hinglish from a Devanagari transcript: write the lines once on the full episode
        // (base time), so every clip carries them through its cuts.
        const romanMain = p.script === "latin" && hasDevanagari(words);
        if (romanMain) steps.push(captionStep(words, p, p.aspect, null));
        const moments = pickMoments(ctx, { count: p.count, minSec: 20, maxSec: 90 });
        const variants = moments.map((m, i) => ({
          title: `Clip ${i + 1} - ${hookTitle(m, words).replace(/[\\/:*?"<>|]+/g, "").slice(0, 40)}`,
          ranges: [[m.ts, m.te]],
          say: `${formatChapterTime(m.ts)}–${formatChapterTime(m.te)}: ${m.hook || m.title || "a stand-alone moment"}`,
          steps: [
            step(OP.reframe, { aspect: p.aspect, fit: p.aspect === "16:9" ? "fit" : "blur" }, p.aspect === "16:9" ? "Keep the wide two-person shot" : "Speaker-safe framing: whole shot on a blurred background"),
            ...(romanMain ? [] : [captionStep(words, { ...p, script: "auto" }, p.aspect, null)]),
            step(OP.addTitle, { type: "callout", text: hookTitle(m, words).slice(0, 120), atSec: 0, durationSec: 2.5 }, "Topic title on the first seconds")
          ]
        }));
        if (variants.length) steps.push(step(OP.makeVariants, { variants }, `${variants.length} clips from the episode`));
        return { steps, outputs: variants.map((v) => ({ variant: v.title, preset: p.aspect === "16:9" ? "youtube" : p.aspect === "1:1" ? "square" : "shorts" })), notes: [] };
      }
    },
    {
      id: "festival-offer",
      name: "Festival offer video",
      chip: "Festival offer",
      chipHi: "Tyohaar offer",
      icon: "🪔",
      says: ["Diwali sale video for my shop, 20% off", "Holi offer video banao", "year-end sale reel for Sharma Sweets 30% off"],
      keywords: ["diwali", "holi", "festival", "offer", "sale", "discount", "% off", "christmas", "new year", "independence", "tyohar", "tyohaar"],
      summary: "Picks a festival template, fills in the offer text (Hindi or English), adds a voiceover and music, and makes 9:16 and 16:9 versions.",
      needs: ["templates"],
      mode: "quick",
      creditNote: "Free quick Copilot edit; template, music and rendering are free. Voiceover uses its usual price.",
      params: [
        { key: "festival", label: "Festival", type: "enum", values: ["diwali", "holi", "independence", "newyear", "christmas"], def: "diwali" },
        { key: "shop", label: "Shop name", type: "text", def: "" },
        { key: "discount", label: "Discount (%)", type: "text", def: "" },
        { key: "contact", label: "How to order", type: "text", def: "" },
        { key: "language", label: "Language", type: "enum", values: ["hi", "en", "hinglish"], def: "hinglish" },
        { key: "voiceover", label: "Voiceover", type: "bool", def: true },
        { key: "wide", label: "Also make 16:9", type: "bool", def: true },
        { key: "musicFile", label: "Music file (CLI)", type: "text", def: "" },
        { key: "voiceFile", label: "Voiceover file (CLI)", type: "text", def: "" }
      ],
      brief:
        "Make a {festival} video for {shop}{offer}. Use the matching festival template from list_templates, fill its fields with short text in {language} (under 6 words per line, Devanagari for hi, Roman script for hinglish), add a warm 10 to 15 second voiceover with a stock voice that says the offer and how to order, festive music ducked under the voice, then a 9:16 version and, if asked, a 16:9 version. Never invent a phone number or address: leave the field for the user if it is missing.",
      build(ctx, p, opts) {
        const fest = FESTIVALS.find((f) => f.key === p.festival) || FESTIVALS[0];
        // In the app, Copilot makes the voiceover (Sarvam) and picks music before apply. From the
        // CLI/MCP there is no generator: media steps need a local file, else they are left out.
        const agent = opts?.via === "agent";
        const notes = [];
        const offer = !!p.discount;
        const templateId = (offer && fest.offer) || fest.wish;
        const values = { shop: p.shop || "", discount: p.discount || "", contact: p.contact || "", name: p.shop || "" };
        const fields = {};
        for (const [k, v] of Object.entries(values)) if (v) fields[k] = v;
        const steps = [step(OP.applyTemplate, { templateId, fields }, `${fest.label} template${offer ? " with the offer" : ""}`)];
        if (offer && !fest.offer) {
          steps.push(step(OP.addTitle, { type: "callout", text: `${p.discount}% OFF`, atSec: 1, durationSec: 3 }, "This festival's template has no offer card, so add one"));
        }
        const voiceText = festivalVoiceLine(fest, p);
        if (p.voiceover && (!agent || p.voiceFile)) {
          steps.push(step(OP.addVoiceover, { text: voiceText, atSec: 0.5, language: p.language === "en" ? "en-IN" : "hi-IN", path: p.voiceFile || undefined }, "Short voiceover with the offer and how to order"));
        } else if (p.voiceover) notes.push(`No voiceover file given, so no voiceover step. Script to record: "${voiceText}" (then pass it as voiceFile).`);
        if (!agent || p.musicFile) steps.push(step(OP.addMusic, { mood: "festive", duck: true, path: p.musicFile || undefined }, "Festive music, lowered under the voice"));
        else notes.push("No music file given, so no music step. Pass a music file as musicFile to add one.");
        const outputs = [{ preset: "shorts", aspect: "9:16" }];
        if (p.wide) outputs.push({ preset: "youtube", aspect: "16:9" });
        if (!p.shop) notes.push("Shop name is empty: type it on the template card.");
        if (!p.contact) notes.push("How to order is empty: add a phone number or 'Order on WhatsApp'.");
        return { steps, outputs, notes };
      }
    },
    {
      id: "hinglish-captions",
      name: "Hinglish captions",
      chip: "Hinglish captions",
      chipHi: "Hinglish captions",
      icon: "💬",
      says: ["Add Hinglish captions", "hinglish subtitles lagao", "captions in roman hindi"],
      keywords: ["hinglish", "roman hindi", "subtitles", "captions", "caption", "subtitle"],
      summary: "Word-timed captions in Roman-script Hinglish with the word-pop style, plus an .srt file.",
      needs: ["transcript"],
      mode: "quick",
      creditNote: "Transcript only (1 per minute, cached). Devanagari transcripts are converted free on your PC.",
      params: [
        { key: "captionStyle", label: "Caption style", type: "enum", values: ["pop", "classic", "lowerthird", "typewriter"], def: "pop" },
        { key: "srt", label: "Also save .srt", type: "bool", def: true }
      ],
      brief:
        "Add captions in Roman-script Hinglish (the way Indian creators type: 'kya baat hai', English words stay English). If the transcript is in Devanagari, convert it with romanize, do not buy a new transcript. Word-pop style, 2 to 3 words per line on vertical video. Save an .srt as well.",
      build(ctx, p) {
        const words = wordsOf(ctx);
        const aspect = ctx?.edl?.aspectRatio || "9:16";
        const st = captionStep(words, { captionStyle: p.captionStyle, script: "latin" }, aspect, null);
        if (!hasDevanagari(words)) st.say = "Captions in Roman Hinglish (from the transcript as written)";
        // Saving the .srt is an output (Export Captions / belvoid captions-srt), never a plan step.
        return { steps: [st], outputs: p.srt ? [{ captions: "srt" }] : [], notes: [] };
      }
    },
    {
      id: "clean-talking-head",
      name: "Clean talking head",
      chip: "Clean my video",
      chipHi: "Video saaf karo",
      icon: "✨",
      says: ["Clean up my video", "video saaf kar do", "remove ums and pauses"],
      keywords: ["clean", "cleanup", "clean up", "um", "umm", "filler", "pause", "silence", "dead air", "saaf", "talking head"],
      summary: "Removes long pauses and filler words, evens the loudness, removes hum and room hiss, and adds a light clean look.",
      needs: ["transcript", "silences"],
      mode: "plan",
      creditNote: "Transcript (1 per minute, cached) + plan. Cleanup itself is free.",
      params: [
        { key: "fillers", label: "Remove ums and ahs", type: "bool", def: true },
        { key: "pauseSec", label: "Shorten pauses longer than (s)", type: "num", min: 0.4, max: 3, def: 0.7 },
        { key: "loudness", label: "Loudness (LUFS)", type: "enum", values: [-14, -16, -23], def: -14 },
        { key: "look", label: "Look", type: "enum", values: ["clean_bright", "neutral", "golden_hour", "cool_tech"], def: "clean_bright" }
      ],
      brief:
        "Clean this talking-head video. Remove filler words (um, uh, matlab, basically when it is filler) and shorten pauses over {pauseSec} s to 0.3 s. Never cut more than 40% of the video; if the plan would, keep fewer cuts and say so. Even the loudness to {loudness} LUFS, turn on de-hum and the hiss gate, and apply the {look} look. Do not reorder anything.",
      build(ctx, p) {
        const steps = [];
        if (p.fillers) steps.push(step(OP.removeFillers, {}, "Remove um, uh and other filler words"));
        steps.push(step(OP.removePauses, { minSec: p.pauseSec, keepSec: 0.3 }, `Shorten pauses over ${p.pauseSec} s to 0.3 s`));
        steps.push(step(OP.setAudio, { targetLufs: Number(p.loudness), loudnorm: true, deHum: true, noiseGate: true, noiseGateDb: -42 }, `Even loudness to ${p.loudness} LUFS, remove hum and room hiss`));
        steps.push(step(OP.setLook, { lookId: p.look }, "Light clean look"));
        const words = wordsOf(ctx);
        const notes = [];
        if (words.length) {
          const pauses = pausesFromWords(words, p.pauseSec);
          const saved = pauses.reduce((n, g) => n + Math.max(0, g.end - g.start - 0.3), 0);
          notes.push(`About ${Math.round(saved)} s of pauses will be shortened.`);
        }
        return { steps, outputs: [], notes };
      }
    },
    {
      id: "youtube-chapters",
      name: "YouTube chapters",
      chip: "Add chapters",
      chipHi: "Chapters lagao",
      icon: "🔖",
      says: ["Add chapters", "youtube chapters bana do", "timestamps for the description"],
      keywords: ["chapter", "chapters", "timestamps", "timestamp", "description", "sections"],
      summary: "Chapter markers and description text (0:00 Intro …) from the transcript, following YouTube's rules.",
      needs: ["transcript"],
      mode: "quick",
      creditNote: "Transcript (1 per minute, cached). Chapter titles are a free quick Copilot edit.",
      params: [{ key: "everySec", label: "About one chapter every (s)", type: "int", min: 30, max: 900, def: 120 }],
      brief:
        "Add YouTube chapters. Read the transcript and find where the topic changes; the first chapter is 0:00, at least 3 chapters, each at least 10 seconds (aim for about one every {everySec} s). Titles are 2 to 5 words in the speaker's language, like a table of contents, not clickbait. Pass your chapters to the recipe as ctx.chapters; the recipe enforces YouTube's rules.",
      build(ctx, p) {
        const ch = chapterPlan(ctx, { targetEverySec: p.everySec, minGapSec: Math.min(30, p.everySec / 2) });
        const steps = ch.chapters.length ? [step(OP.addChapters, { chapters: ch.chapters.map((c) => ({ atSec: c.t, title: c.label })) }, `${ch.chapters.length} chapters; description text ready to copy`)] : [];
        return { steps, outputs: [], notes: ch.problems, chaptersText: ch.text };
      }
    }
  ];

  function festivalVoiceLine(fest, p) {
    const shop = p.shop || (p.language === "en" ? "our shop" : "hamari shop");
    const pct = p.discount ? `${p.discount}%` : "";
    const how = p.contact ? ` ${p.contact}.` : "";
    if (p.language === "en") return `Happy ${fest.label}! ${pct ? `Get ${pct} off at ${shop}` : `Warm wishes from ${shop}`}. Offer for a few days only.${how}`;
    if (p.language === "hi") return `${fest.label} की हार्दिक शुभकामनाएँ! ${pct ? `${shop} पर पाइए ${pct} की छूट` : `${shop} की ओर से शुभकामनाएँ`}। ऑफ़र कुछ ही दिनों के लिए।${how}`;
    return `Happy ${fest.label}! ${pct ? `${shop} pe paaiye ${pct} off` : `${shop} ki taraf se dher saari shubhkaamnayein`}. Offer sirf kuch dino ke liye.${how}`;
  }

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------

  const byId = new Map(RECIPES.map((r) => [r.id, r]));

  function getRecipe(id) {
    return byId.get(String(id || "").trim()) || null;
  }

  /** Plain list for chips, the CLI and MCP (no functions). */
  function listRecipes() {
    return RECIPES.map((r) => ({
      id: r.id, name: r.name, chip: r.chip, chipHi: r.chipHi, icon: r.icon, summary: r.summary,
      says: r.says.slice(), needs: r.needs.slice(), mode: r.mode, creditNote: r.creditNote,
      params: r.params.map((x) => ({ ...x, values: x.values ? x.values.slice() : undefined }))
    }));
  }

  /** Params with defaults, types and limits applied; unknown keys dropped. */
  function resolveParams(recipe, raw) {
    const r = typeof recipe === "string" ? getRecipe(recipe) : recipe;
    if (!r) throw new Error(`Unknown recipe: ${recipe}`);
    const src = raw && typeof raw === "object" ? raw : {};
    const out = {};
    for (const p of r.params) {
      let v = src[p.key];
      if (v == null || v === "") v = p.def;
      if (p.type === "int" || p.type === "num") {
        v = num(v, p.def);
        if (p.type === "int") v = Math.round(v);
        v = clamp(v, p.min ?? -Infinity, p.max ?? Infinity);
      } else if (p.type === "bool") v = v === true || v === "true" || v === 1 || v === "1" || v === "yes";
      else if (p.type === "enum") v = p.values.find((x) => String(x) === String(v)) ?? p.def;
      else v = String(v).slice(0, p.key.endsWith("File") ? 400 : 120);
      out[p.key] = v;
    }
    return out;
  }

  /** Best recipe for a request (chips, quick routing, "/skill"-style CLI input). Null when unsure. */
  function matchRecipe(text) {
    const s = ` ${String(text || "").toLowerCase()} `;
    if (!s.trim()) return null;
    let best = null;
    let bestScore = 0;
    for (const r of RECIPES) {
      let score = 0;
      if (s.includes(r.id) || s.includes(r.name.toLowerCase())) score += 5;
      for (const k of r.keywords) if (s.includes(k)) score += k.length >= 4 ? 2 : 1;
      if (r.id === "festival-offer" && detectFestival(s)) score += 3;
      if (r.id === "hinglish-captions" && s.includes("hinglish")) score += 3;
      if (score > bestScore) { best = r; bestScore = score; }
    }
    return bestScore >= 2 ? best.id : null;
  }

  /** Params a request already gives ("3 shorts", "20% off", "Diwali", "for Sharma Sweets"). */
  function paramsFromText(id, text) {
    const s = String(text || "");
    const out = {};
    const n = s.match(/\b(\d{1,2})\s*(shorts?|reels?|clips?|videos?)\b/i);
    if ((id === "shorts-pack" || id === "podcast-clips") && n) out.count = Number(n[1]);
    if (id === "festival-offer") {
      const f = detectFestival(s);
      if (f) out.festival = f.key;
      Object.assign(out, Object.fromEntries(Object.entries(parseOffer(s)).filter(([, v]) => v)));
      if (/[ऀ-ॿ]/.test(s) || /\bhindi\b/i.test(s)) out.language = "hi";
      else if (/\benglish\b/i.test(s)) out.language = "en";
    }
    if (/\b(devanagari|हिंदी में)\b/i.test(s)) out.script = "devanagari";
    else if (/\bhinglish|roman\b/i.test(s)) out.script = "latin";
    return out;
  }

  /** Credit estimate shown under Send / before a CLI run. `via`: "copilot" or "agent" (CLI/MCP). */
  function estimateCredits(id, ctx, opts) {
    const r = getRecipe(id);
    if (!r) throw new Error(`Unknown recipe: ${id}`);
    return creditsFor(r, ctx || {}, opts || {});
  }

  /**
   * The Edit Plan for a recipe: `{ version, recipe, title, steps:[{id,op,args,say}], outputs, notes, credits }`, a valid Edit Ops v1 plan.
   * ctx: { edl?, durationSec?, words?, highlights?, silences?, chapters?, hasTranscript? }
   */
  function buildPlan(id, ctx, rawParams, opts) {
    const r = getRecipe(id);
    if (!r) throw new Error(`Unknown recipe: ${id}`);
    const c = ctx || {};
    const params = resolveParams(r, rawParams);
    const built = r.build(c, params, opts || {});
    let n = 0;
    const withIds = (steps) => steps.map((st) => ({ id: `s${++n}`, ...st }));
    return {
      version: EDIT_OPS_VERSION,
      recipe: r.id,
      recipeVersion: RECIPES_VERSION,
      title: r.name,
      params,
      steps: withIds(built.steps),
      outputs: built.outputs || [],
      notes: built.notes || [],
      ...(built.chaptersText ? { chaptersText: built.chaptersText } : {}),
      credits: creditsFor(r, c, opts || {})
    };
  }

  /** The recipe brief for the Copilot prompt / an outside agent, with params filled in. */
  function recipeBrief(id, rawParams) {
    const r = getRecipe(id);
    if (!r) throw new Error(`Unknown recipe: ${id}`);
    const p = resolveParams(r, rawParams);
    const vals = { ...p };
    if (r.id === "festival-offer") {
      vals.festival = (FESTIVALS.find((f) => f.key === p.festival) || FESTIVALS[0]).label;
      vals.shop = p.shop || "the user's shop";
      vals.offer = p.discount ? ` with ${p.discount}% off` : " (ask for the offer if the user wants one)";
    }
    return r.brief.replace(/\{(\w+)\}/g, (m, k) => (vals[k] != null && vals[k] !== "" ? String(vals[k]) : m));
  }

  /**
   * Plan steps in the Copilot server's shape (docs/copilot-api.md):
   * `[{ id, text, reason, op: { op, ...fields } }]`. Variant steps are converted the same way.
   */
  function toCopilotSteps(planOrSteps) {
    const steps = Array.isArray(planOrSteps) ? planOrSteps : planOrSteps?.steps || [];
    let n = 0;
    const conv = (st, prefix) =>
      st.map((s) => {
        const id = s.id && prefix === "s" ? s.id : `${prefix}${++n}`;
        const fields = { ...(s.args || {}) };
        if (s.op === OP.makeVariants && Array.isArray(fields.variants)) {
          fields.variants = fields.variants.map((v) => ({ ...v, steps: conv(v.steps || [], `${id}.`) }));
        }
        return { id, text: s.say || s.why || "", reason: s.say || s.why || "", op: { op: s.op, ...fields } };
      });
    return conv(steps, "s");
  }

  /** The recipe part of a Copilot `start` request: `{ mode, recipeId, recipeBrief }` (brief <= 20,000 chars). */
  function copilotStart(id, ctx, rawParams) {
    const r = getRecipe(id);
    if (!r) throw new Error(`Unknown recipe: ${id}`);
    const params = resolveParams(r, rawParams);
    const brief = recipeBrief(id, params);
    let baseline = "";
    try {
      const plan = buildPlan(id, ctx || {}, params);
      baseline = JSON.stringify({ title: plan.title, steps: toCopilotSteps(plan), notes: plan.notes });
    } catch (e) {
      baseline = "";
    }
    const head = `${brief}\n\nRecipe settings: ${JSON.stringify(params)}`;
    const full = baseline ? `${head}\n\nBaseline plan from the recipe (refine it, keep the same op shapes, fix times from the transcript):\n${baseline}` : head;
    return { mode: r.mode, recipeId: r.id, recipeBrief: full.length <= 20000 ? full : head.slice(0, 20000) };
  }

  /** Every op name a recipe can emit (tests check them against Edit Ops v1). */
  function opNames() {
    return Object.values(OP);
  }

  const api = {
    version: RECIPES_VERSION,
    OP, LOOK, PRICES, MODE_PRICE,
    listRecipes, getRecipe, resolveParams, matchRecipe, paramsFromText, estimateCredits, buildPlan, recipeBrief, opNames, toCopilotSteps, copilotStart,
    romanizeHinglish, pickMoments, chapterPlan, pausesFromWords, formatChapterTime, detectFestival, parseOffer
  };
  global.BelvoidRecipes = api;
})(typeof window !== "undefined" ? window : globalThis);
