/**
 * Belvoid Media Finder — shared client core (`edit/media-finder-core.js`, exact copy in desktop/)
 *
 * Pure helpers used by the web editor, the desktop app, Copilot and Autopilot. No DOM, no network:
 * the caller passes `fetchJson` so the same code runs in the browser, the desktop WebView and Node.
 *   - searchWeb(fetchJson, apiBase, {q|scene, kind, aspect}) -> server /api/media-search
 *   - pickBest(results, want)  : best item for a slot (shape, length, size, licence)
 *   - brollMoments(words, opts): free, no-AI choice of where B-roll helps and what to search for
 *   - musicQuery(mood)         : mood -> music search words
 *   - credits: addCredit(edl, item, mediaId), creditsText(edl)
 * Classic script: sets globalThis.BelvoidMediaFinder (Node: `await import()` then read the global).
 */
(function (global) {
  "use strict";

  const VERSION = 1;
  const SEARCH_PATH = "/media-search";
  const RESOLVE_PATH = "/media-resolve";

  const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);
  const r2 = (n) => Math.round(n * 100) / 100;

  function orientationForAspect(aspect) {
    if (aspect === "9:16" || aspect === "4:5") return "portrait";
    if (aspect === "1:1") return "square";
    if (aspect === "16:9") return "landscape";
    return "any";
  }

  /** POST the search to the server. `fetchJson(url, body)` -> parsed JSON (throws on HTTP error). */
  async function searchWeb(fetchJson, apiBase, { q = "", scene = "", kind = "image", aspect = "9:16", page = 1, perPage = 12 } = {}) {
    const body = { q: String(q || "").slice(0, 120), kind, orientation: orientationForAspect(aspect), page, perPage };
    if (!body.q && scene) body.scene = String(scene).slice(0, 300);
    return fetchJson(`${String(apiBase || "").replace(/\/$/, "")}${SEARCH_PATH}`, body);
  }

  /**
   * Best result for one slot. want = { kind, aspect, minSec, needAudio }.
   * Prefers the right shape, enough length for video/music, sharp enough, no-credit licences.
   */
  function pickBest(results, want = {}) {
    const list = (Array.isArray(results) ? results : []).filter((r) => r && r.downloadUrl && (!want.kind || r.kind === want.kind));
    if (!list.length) return null;
    const portrait = want.aspect === "9:16" || want.aspect === "4:5";
    const landscape = want.aspect === "16:9";
    const used = new Set(want.avoidIds || []);
    let best = null;
    let bestScore = -Infinity;
    list.forEach((r, i) => {
      if (used.has(r.id)) return;
      let s = 100 - i * 2; // the server already ranks by relevance
      const w = num(r.width);
      const h = num(r.height);
      if (w && h) {
        const tall = h > w * 1.1;
        const wide = w > h * 1.1;
        if (portrait) s += tall ? 30 : wide ? -15 : 5;
        if (landscape) s += wide ? 30 : tall ? -25 : 0;
        const short = Math.min(w, h);
        if (short < 480) s -= 60;
        else if (short < 720) s -= 20;
      }
      if (r.kind === "video" || r.kind === "audio") {
        const d = num(r.durationSec);
        if (want.minSec && d && d < want.minSec) s -= r.kind === "audio" ? 80 : 40;
        if (r.kind === "audio" && d > 600) s -= 20; // a 40-minute mix is a slow download
      }
      if (r.license && r.license.attributionRequired === false) s += 6;
      if (s > bestScore) {
        bestScore = s;
        best = r;
      }
    });
    return best;
  }

  // ------------------------------------------------------------------ B-roll moments (free)

  const STOP = new Set(
    (
      "a an the and or but if so of in on at to for from by with into onto over under about as is are was were be been being am do does did have has had i you he she it we they me him her us them my your his its our their this that these those there here what which who whom whose when where why how all any both each few more most other some such no nor not only own same than too very can will just should now also then really actually basically literally okay ok yeah yes like gonna wanna got get gets going go goes went make makes made thing things stuff something anything everything one two three lot lots kind sort way ways time times today because before after again still even much many well right let lets know think want need see say said tell told guys video videos channel subscribe please thank thanks hello hi welcome " +
      // Hinglish / Hindi in Roman script
      "hai hain tha thi the ho hoga hogi kar karo karna karte kya ki ka ke ko se mein me main hum tum aap yeh ye woh vo wo jo toh to bhi nahi nahin na haan ek do teen aur ya par pe lekin kyunki matlab bas abhi phir fir apna apne apni sab kuch koi bahut bohot accha acha theek thik yaar bhai dosto doston chalo dekho " +
      // 2.15.0: Hinglish verbs, pronouns and units that made junk searches ("bataunga rupaye")
      "bataunga bataungi batata batati batao bataya banaye banao banana banate banti chahiye chahte daalo dalo dal lagao laga lagta lagti lagega pakao pakaye rakh rakho rakhna karne karke kariye kijiye karein karenge raha rahi rahe rehna hoon hu diya diye liya liye gaya gayi gaye hua hui ji sirf humare hamare hamara humara aapka aapki aapke aapko isko usko inko unko mujhe humko tumko pehle thoda thodi zyada kaisa kaise kaisi kitna kitne kitni laga dete deti dena lena wala wali wale aaj kal hafte hafta din raat saal mahina minute minutes second seconds hour hours percent rupaye rupaiye rupees rupee paisa ghante baje sath saath liye wapas jaldi abhi tak"
    ).split(/\s+/)
  );
  /** Hinglish words for things you can picture, in the English that stock sites understand. */
  const HINGLISH_PICTURE = {
    aata: "flour", atta: "flour", paani: "water", pani: "water", tamatar: "tomato", pyaaz: "onion", aloo: "potato", ghar: "home",
    khana: "food", dukaan: "shop", dukan: "shop", mithai: "indian sweets", kaju: "cashew", katli: "indian sweets", tawa: "cooking pan",
    dhakkan: "cooking pot", kadhai: "cooking pot", sabzi: "vegetables", doodh: "milk", paise: "money", sona: "gold", shaadi: "wedding",
    mandir: "temple", bazaar: "market", bazar: "market", gaadi: "car", safar: "travel", pahad: "mountains", barish: "rain", baarish: "rain",
    khet: "farm", kisan: "farmer", bachche: "kids", padhai: "study", kitaab: "book", dost: "friends", maa: "mother", papa: "father",
    samundar: "sea", nadi: "river", gaon: "village", shehar: "city", kapde: "clothes", joote: "shoes", phool: "flowers"
  };
  /** Words that usually make good pictures, to break ties. */
  const VISUAL = new Set(
    "city street road traffic market shop store food chai coffee tea cooking kitchen restaurant money rupee cash bank phone mobile laptop computer office desk meeting team business startup factory farm farmer village river mountain beach sea ocean sky sunset sunrise rain monsoon forest tree flower garden car bike train flight airport travel hotel temple mosque church festival diwali holi eid wedding family kids school college student study book exam gym fitness yoga running doctor hospital medicine health water fire light lights night crowd party music dance cricket football stadium game gaming code coding data chart graph growth gold house home building construction road delhi mumbai bangalore bengaluru kolkata chennai hyderabad india".split(
      " "
    )
  );

  function cleanWord(t) {
    return String(t || "")
      .toLowerCase()
      .replace(/^[^a-z0-9ऀ-ॿ]+|[^a-z0-9ऀ-ॿ]+$/g, "");
  }

  /**
   * Where B-roll helps and what to search for, from timeline words [{t, ts, te}] (any of the
   * shapes the recipes accept). Rules a pro editor follows:
   *  - keep the speaker's face for the hook (first `hookSec`) and the last seconds;
   *  - one cut-away every `everySec` at most, each `clipSec` long, never overlapping;
   *  - search words = the 1-2 most concrete words of that sentence (visual words first).
   * Returns [{ atSec, durationSec, query, scene }]. Devanagari-only sentences return the scene text
   * so the server can turn it into English keywords.
   */
  function brollMoments(rawWords, { durationSec = 0, maxCount = 4, everySec = 9, clipSec = 2.6, hookSec = 3, tailSec = 2, from = 0, to = Infinity } = {}) {
    const words = (Array.isArray(rawWords) ? rawWords : [])
      .map((w) => ({ t: String(w.t ?? w.text ?? ""), ts: num(w.ts ?? w.s ?? w.startSec, NaN), te: num(w.te ?? w.e ?? w.endSec, NaN) }))
      .filter((w) => w.t && Number.isFinite(w.ts) && Number.isFinite(w.te) && w.ts >= from && w.te <= to)
      .sort((a, b) => a.ts - b.ts);
    if (!words.length) return [];
    const total = durationSec || words[words.length - 1].te;
    const start = Math.max(from, words[0].ts) + hookSec;
    const stop = Math.min(to, total) - tailSec;
    // Sentences
    const sentences = [];
    let cur = [];
    for (let i = 0; i < words.length; i++) {
      cur.push(words[i]);
      const next = words[i + 1];
      if (!next || /[.?!।॥]$/.test(words[i].t) || next.ts - words[i].te > 0.6 || cur.length >= 18) {
        sentences.push(cur);
        cur = [];
      }
    }
    const cands = [];
    for (const s of sentences) {
      const ts = s[0].ts;
      if (ts < start || ts + clipSec > stop) continue;
      const scored = [];
      for (const w of s) {
        const c = cleanWord(w.t);
        if (!c || c.length < 3 || STOP.has(c) || /^\d+$/.test(c)) continue;
        const pic = HINGLISH_PICTURE[c];
        let sc = Math.min(c.length, 9);
        if (VISUAL.has(c) || pic) sc += 10;
        if (pic) {
          scored.push({ c: pic, sc, ts: w.ts });
          continue;
        }
        if (/^[A-Z]/.test(w.t) && w !== s[0]) sc += 3; // a name or place
        if (/[ऀ-ॿ]/.test(c)) sc -= 4;
        scored.push({ c, sc, ts: w.ts });
      }
      if (!scored.length) continue;
      scored.sort((a, b) => b.sc - a.sc);
      const latin = scored.filter((x) => !/[ऀ-ॿ]/.test(x.c));
      // A two-word picture ("cooking pot") is a whole search; weak lone words ("rest") are skipped.
      const uniq = [...new Set(latin.map((x) => x.c))];
      const query = uniq.length && /\s/.test(uniq[0]) ? uniq[0] : uniq.slice(0, 2).join(" ").split(" ").length <= 3 ? uniq.slice(0, 2).join(" ") : uniq[0] || "";
      if (latin.length && latin[0].sc < 5) continue;
      const scene = s.map((w) => w.t).join(" ");
      cands.push({ atSec: r2(Math.max(ts, scored[0].ts - 0.3)), score: scored[0].sc + (latin.length ? 0 : -6), query, scene: query ? "" : scene.slice(0, 300) });
    }
    cands.sort((a, b) => b.score - a.score);
    const out = [];
    for (const c of cands) {
      if (out.length >= maxCount) break;
      if (out.some((o) => Math.abs(o.atSec - c.atSec) < everySec)) continue;
      if (out.some((o) => o.query && o.query === c.query)) continue;
      out.push({ atSec: c.atSec, durationSec: r2(Math.min(clipSec, stop - c.atSec)), query: c.query, scene: c.scene });
    }
    return out.sort((a, b) => a.atSec - b.atSec);
  }

  // ------------------------------------------------------------------ music

  const MOODS = {
    upbeat: "upbeat happy pop",
    happy: "happy upbeat",
    energetic: "energetic electronic",
    calm: "calm acoustic ambient",
    chill: "lofi chill",
    lofi: "lofi chill",
    inspiring: "inspiring corporate",
    corporate: "corporate inspiring",
    festive: "festive celebration indian",
    indian: "indian sitar",
    cinematic: "cinematic epic",
    sad: "emotional piano",
    funny: "funny quirky ukulele",
    tech: "electronic tech"
  };
  function musicQuery(mood) {
    const m = String(mood || "").toLowerCase().trim();
    if (MOODS[m]) return MOODS[m];
    for (const k of Object.keys(MOODS)) if (m.includes(k)) return MOODS[k];
    return m ? `${m.slice(0, 40)} instrumental` : MOODS.upbeat;
  }

  // ------------------------------------------------------------------ credits

  /** Remember where a web item came from (kept on the project, shown in Credits). */
  function addCredit(edl, item, mediaId) {
    if (!edl || !item) return edl;
    const list = Array.isArray(edl.webCredits) ? edl.webCredits.filter((c) => c.mediaId !== mediaId) : [];
    list.push({
      mediaId: mediaId || "",
      itemId: String(item.id || ""),
      kind: item.kind || "image",
      title: String(item.title || "").slice(0, 90),
      creator: String(item.creator || "").slice(0, 60),
      source: String(item.sourceLabel || item.source || "").slice(0, 40),
      sourcePageUrl: String(item.sourcePageUrl || item.pageUrl || ""),
      license: item.license ? { code: item.license.code || "", name: item.license.name || "", url: item.license.url || "", attributionRequired: Boolean(item.license.attributionRequired) } : { code: "unknown", name: "Unknown — check you may use it", url: "", attributionRequired: true },
      credit: String(item.credit || "").slice(0, 200)
    });
    edl.webCredits = list;
    return edl;
  }

  /** Credits for a video description, only for media still used in the edit. */
  function creditsText(edl, { onlyUsed = true } = {}) {
    const list = Array.isArray(edl?.webCredits) ? edl.webCredits : [];
    const used = new Set([...(edl?.videoClips || []), ...(edl?.audioClips || [])].map((c) => c.mediaId));
    const lines = [];
    for (const c of list) {
      if (onlyUsed && c.mediaId && !used.has(c.mediaId)) continue;
      const line = c.credit || `${c.title} by ${c.creator || "unknown"} (${c.source})`;
      const lic = c.license?.url ? ` ${c.license.url}` : "";
      const src = c.sourcePageUrl ? ` - ${c.sourcePageUrl}` : "";
      lines.push(`${line}${src}${c.license?.attributionRequired ? lic : ""}`.trim());
    }
    return lines.length ? `Credits:\n${lines.join("\n")}` : "";
  }

  function needsCredit(edl) {
    const used = new Set([...(edl?.videoClips || []), ...(edl?.audioClips || [])].map((c) => c.mediaId));
    return (edl?.webCredits || []).filter((c) => used.has(c.mediaId) && c.license?.attributionRequired);
  }

  function fileNameFor(item) {
    const base = String(item?.title || item?.id || "web_media")
      .replace(/[^a-zA-Z0-9_-]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 36) || "web_media";
    return `${base}_${String(item?.source || "web").replace(/[^a-z]/gi, "").slice(0, 10)}`;
  }

  const api = { VERSION, SEARCH_PATH, RESOLVE_PATH, orientationForAspect, searchWeb, pickBest, brollMoments, musicQuery, MOODS, addCredit, creditsText, needsCredit, fileNameFor };
  global.BelvoidMediaFinder = api;
})(typeof window !== "undefined" ? window : globalThis);
