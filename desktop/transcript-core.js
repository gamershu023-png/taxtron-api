/**
 * Belvoid Studio — transcript logic shared by the AI features (`desktop/transcript-core.js`)
 *
 * Pure functions only (no DOM, no store), so they are unit-tested in `tests/transcript-core.test.mjs`.
 *
 * Words are stored per media file in SOURCE time: `{ t: text, s: startSec, e: endSec }`.
 * The timeline view maps them through the V1 clips (clip.startSec..endSec at clip.timelineStartSec,
 * divided by speed), so a transcript survives any number of cuts, trims and undo steps.
 */

export const TRANSCRIPT_VERSION = 1;

const round3 = (n) => Math.round((Number(n) || 0) * 1000) / 1000;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** Clean one provider word list into sorted, non-overlapping `{t,s,e}` words. */
export function normalizeWords(raw, { offsetSec = 0, maxSec = Infinity } = {}) {
  const list = (Array.isArray(raw) ? raw : [])
    .map((w) => {
      const text = String(w?.t ?? w?.text ?? w?.word ?? "").replace(/\s+/g, " ").trim();
      let s = Number(w?.s ?? w?.startSec ?? w?.start);
      let e = Number(w?.e ?? w?.endSec ?? w?.end);
      if (!text || !Number.isFinite(s)) return null;
      if (!Number.isFinite(e) || e < s) e = s + Math.min(0.6, 0.08 + text.length * 0.06);
      s += offsetSec;
      e += offsetSec;
      return { t: text, s, e };
    })
    .filter(Boolean)
    .filter((w) => w.s < maxSec)
    .sort((a, b) => a.s - b.s);
  const out = [];
  for (const w of list) {
    const prev = out[out.length - 1];
    if (prev) {
      // Drop exact duplicates that chunk overlaps can produce.
      if (prev.t.toLowerCase() === w.t.toLowerCase() && Math.abs(prev.s - w.s) < 0.15) continue;
      if (w.s < prev.e) {
        // Overlap: split the difference so both words keep a sane span.
        const mid = Math.max(prev.s + 0.02, (prev.e + w.s) / 2);
        prev.e = round3(mid);
        w.s = Math.max(w.s, prev.e);
      }
    }
    w.s = round3(Math.max(0, w.s));
    w.e = round3(Math.min(maxSec, Math.max(w.s + 0.04, w.e)));
    out.push(w);
  }
  return out;
}

/**
 * Plan audio chunks for long files. Chunks overlap by `overlapSec` so no word is cut in half;
 * `mergeChunkWords` keeps each word from the chunk where it sits farthest from an edge.
 */
export function planChunks(durationSec, chunkSec = 120, overlapSec = 2) {
  const dur = Math.max(0, Number(durationSec) || 0);
  if (dur <= chunkSec + overlapSec) return [{ index: 0, startSec: 0, durSec: round3(dur), keepFrom: 0, keepTo: dur }];
  const chunks = [];
  let start = 0;
  let i = 0;
  while (start < dur - 0.01) {
    const durSec = Math.min(chunkSec + overlapSec, dur - start);
    const keepFrom = i === 0 ? 0 : start + overlapSec / 2;
    const keepTo = start + durSec >= dur - 0.01 ? dur : start + chunkSec + overlapSec / 2;
    chunks.push({ index: i, startSec: round3(start), durSec: round3(durSec), keepFrom: round3(keepFrom), keepTo: round3(keepTo) });
    start += chunkSec;
    i += 1;
  }
  return chunks;
}

/** Merge per-chunk word lists (already in absolute source time) using each chunk's keep window. */
export function mergeChunkWords(chunkResults) {
  const all = [];
  for (const { chunk, words } of chunkResults) {
    for (const w of words || []) {
      const mid = (w.s + w.e) / 2;
      if (mid >= chunk.keepFrom && mid < chunk.keepTo) all.push(w);
    }
  }
  return normalizeWords(all);
}

/**
 * Tighten word timings with the real audio: provider timestamps can drift by a few hundred ms.
 * `speech` is a boolean-ish array (1 = voiced) sampled every `stepSec`. Words that sit in silence
 * are moved onto the nearest voiced run, and word edges are pulled in off long silent tails.
 */
export function refineWordTimes(words, speech, stepSec = 0.02) {
  if (!Array.isArray(words) || !words.length || !speech || !speech.length) return words || [];
  const n = speech.length;
  const voicedAt = (t) => {
    const i = Math.floor(t / stepSec);
    return i >= 0 && i < n && Boolean(speech[i]);
  };
  const voicedRatio = (s, e) => {
    const a = Math.max(0, Math.floor(s / stepSec));
    const b = Math.min(n, Math.ceil(e / stepSec));
    if (b <= a) return 0;
    let v = 0;
    for (let i = a; i < b; i++) if (speech[i]) v++;
    return v / (b - a);
  };
  const out = words.map((w) => ({ ...w }));
  for (let k = 0; k < out.length; k++) {
    const w = out[k];
    const dur = Math.max(0.04, w.e - w.s);
    if (voicedRatio(w.s, w.e) < 0.15) {
      // Search up to 0.4 s either way for voice and slide the word there.
      let best = null;
      for (let d = stepSec; d <= 0.4; d += stepSec) {
        if (voicedAt(w.s + d)) { best = d; break; }
        if (voicedAt(w.s - d)) { best = -d; break; }
      }
      if (best !== null) {
        w.s = Math.max(0, w.s + best);
        w.e = w.s + dur;
      }
    }
    // Trim silent heads/tails longer than 120 ms (keeps cuts tight around speech).
    let s = w.s;
    while (s < w.e - 0.06 && !voicedAt(s) && s - w.s < 0.3) s += stepSec;
    if (s - w.s > 0.12) w.s = s - 0.04;
    let e = w.e;
    while (e > w.s + 0.06 && !voicedAt(e - stepSec) && w.e - e < 0.4) e -= stepSec;
    if (w.e - e > 0.12) w.e = e + 0.04;
  }
  // Keep order and no overlaps after the moves.
  for (let k = 1; k < out.length; k++) {
    if (out[k].s < out[k - 1].e) {
      const mid = (out[k - 1].e + out[k].s) / 2;
      out[k - 1].e = Math.max(out[k - 1].s + 0.03, mid);
      out[k].s = Math.max(out[k].s, out[k - 1].e);
      out[k].e = Math.max(out[k].e, out[k].s + 0.03);
    }
  }
  return out.map((w) => ({ t: w.t, s: round3(w.s), e: round3(w.e) }));
}

/** 20 ms voiced/unvoiced mask from mono PCM (adaptive threshold: noise floor + 12 dB). */
export function speechMaskFromPcm(samples, sampleRate, stepSec = 0.02) {
  const win = Math.max(16, Math.round(sampleRate * stepSec));
  const n = Math.floor(samples.length / win);
  const db = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    const off = i * win;
    for (let j = 0; j < win; j++) {
      const v = samples[off + j];
      sum += v * v;
    }
    db[i] = 10 * Math.log10(sum / win + 1e-12);
  }
  const sorted = Array.from(db).sort((a, b) => a - b);
  const floor = sorted[Math.floor(sorted.length * 0.1)] ?? -80;
  const peak = sorted[Math.floor(sorted.length * 0.95)] ?? -20;
  const thr = Math.max(floor + 12, Math.min(peak - 28, -45));
  const mask = new Uint8Array(n);
  for (let i = 0; i < n; i++) mask[i] = db[i] > thr ? 1 : 0;
  // Close 60 ms holes inside words.
  for (let i = 1; i < n - 3; i++) {
    if (!mask[i] && mask[i - 1]) {
      let j = i;
      while (j < n && !mask[j] && j - i < 3) j++;
      if (j < n && mask[j] && j - i < 3) for (let k = i; k < j; k++) mask[k] = 1;
    }
  }
  return mask;
}

// ---------------------------------------------------------------- fillers

const HARD_FILLERS = new Set([
  "um", "umm", "ummm", "uh", "uhh", "uhhh", "uhm", "er", "erm", "ah", "ahh", "hmm", "hmmm", "hm", "mm", "mmm", "mhm",
  "अं", "अम", "उम", "उह", "हम्म", "ह्म्म", "आं", "एं"
]);
const SOFT_FILLERS = new Set([
  "like", "basically", "actually", "literally", "so", "okay", "ok", "right", "well",
  "matlab", "मतलब", "accha", "acha", "अच्छा", "toh", "to", "तो", "bas", "बस", "yaani", "यानी", "haan", "हाँ", "हां"
]);
const SOFT_PHRASES = [["you", "know"], ["i", "mean"], ["kind", "of"], ["sort", "of"], ["hai", "na"], ["है", "ना"], ["kya", "bolte"], ["क्या", "बोलते"]];

export function normWord(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[।॥.,!?;:"'“”‘’()[\]{}…\-–—]/g, "")
    .trim();
}

/**
 * Indexes of words to suggest for removal.
 *  - "hard" fillers (um, uh, hmm…) always
 *  - repeated words / stutters ("I I think", "the the")
 *  - with `{ soft: true }` also discourse fillers (basically, matlab, you know…) when they stand
 *    alone between pauses, which is when they are filler rather than meaning.
 */
export function findFillerIndexes(words, { soft = false, pauseSec = 0.25 } = {}) {
  const hits = new Set();
  const n = words.length;
  const gapBefore = (i) => (i > 0 ? words[i].s - words[i - 1].e : 1);
  const gapAfter = (i) => (i < n - 1 ? words[i + 1].s - words[i].e : 1);
  for (let i = 0; i < n; i++) {
    const w = normWord(words[i].t);
    if (!w) continue;
    if (HARD_FILLERS.has(w) || /^(u+h+m*|u+m+|h+m+|e+r+m*|a+h+)$/.test(w)) {
      hits.add(i);
      continue;
    }
    // Stutter: same word twice in a row (keep the second, it's usually the clean take).
    if (i < n - 1 && w.length > 0 && normWord(words[i + 1].t) === w && gapAfter(i) < 0.6 && !/^\d+$/.test(w)) {
      hits.add(i);
      continue;
    }
    if (soft) {
      const isolated = gapBefore(i) >= pauseSec || gapAfter(i) >= pauseSec;
      if (SOFT_FILLERS.has(w) && isolated && !["to", "so", "right", "well", "okay", "ok"].includes(w)) hits.add(i);
      for (const ph of SOFT_PHRASES) {
        if (i + ph.length > n) continue;
        if (ph.every((p, k) => normWord(words[i + k].t) === p)) {
          const last = i + ph.length - 1;
          if (gapBefore(i) >= pauseSec * 0.6 || gapAfter(last) >= pauseSec * 0.6) for (let k = i; k <= last; k++) hits.add(k);
        }
      }
    }
  }
  return [...hits].sort((a, b) => a - b);
}

// ---------------------------------------------------------------- timeline mapping

function clipSpeed(c) {
  return Math.max(0.25, Number(c.speed) || 1);
}

/**
 * The words the viewer will actually hear on V1, in timeline order.
 * Returns `[{ t, s, e, ts, te, clipId, mediaId, wi }]` where ts/te are timeline seconds and `wi`
 * is the index into that media's word list.
 */
export function timelineWords(edl, transcripts) {
  const v1 = (edl?.videoClips || [])
    .filter((c) => c.track === "V1" && !c.freeze)
    .sort((a, b) => (a.timelineStartSec || 0) - (b.timelineStartSec || 0));
  const out = [];
  for (const clip of v1) {
    const tr = transcripts?.[clip.mediaId];
    if (!tr || !Array.isArray(tr.words) || clip.muteAudio) continue;
    const sp = clipSpeed(clip);
    const t0 = Number(clip.timelineStartSec) || 0;
    tr.words.forEach((w, wi) => {
      const mid = (w.s + w.e) / 2;
      if (mid < clip.startSec || mid >= clip.endSec) return;
      const s = Math.max(w.s, clip.startSec);
      const e = Math.min(w.e, clip.endSec);
      out.push({
        t: w.t,
        s: w.s,
        e: w.e,
        ts: round3(t0 + (s - clip.startSec) / sp),
        te: round3(t0 + (e - clip.startSec) / sp),
        clipId: clip.id,
        mediaId: clip.mediaId,
        wi
      });
    });
  }
  return out;
}

/**
 * Source-time ranges to remove for a set of selected timeline words (indexes into `tlWords`).
 * Runs of adjacent selected words become one cut that eats the gap before the run, so the
 * remaining speech closes up naturally. Returns `{ [clipId]: [[a,b], …] }` in source seconds.
 */
export function removalRangesForWords(tlWords, selected, edl, { padSec = 0.04 } = {}) {
  const sel = new Set(selected);
  const byClip = {};
  const clips = new Map((edl?.videoClips || []).map((c) => [c.id, c]));
  let i = 0;
  while (i < tlWords.length) {
    if (!sel.has(i)) {
      i++;
      continue;
    }
    let j = i;
    while (j + 1 < tlWords.length && sel.has(j + 1) && tlWords[j + 1].clipId === tlWords[i].clipId) j++;
    const first = tlWords[i];
    const last = tlWords[j];
    const clip = clips.get(first.clipId);
    if (clip) {
      const prev = i > 0 && tlWords[i - 1].clipId === first.clipId ? tlWords[i - 1] : null;
      const next = j + 1 < tlWords.length && tlWords[j + 1].clipId === first.clipId ? tlWords[j + 1] : null;
      // Start: just after the previous kept word (leave a short breath), or the clip head.
      const a = prev ? Math.max(prev.e + Math.min(0.12, Math.max(0, first.s - prev.e) / 2), first.s - 0.25) : clip.startSec;
      // End: just before the next kept word, or the clip tail.
      const b = next ? Math.max(last.e, next.s - padSec) : clip.endSec;
      const lo = clamp(Math.min(a, first.s), clip.startSec, clip.endSec);
      const hi = clamp(b, clip.startSec, clip.endSec);
      if (hi - lo > 0.03) (byClip[clip.id] ||= []).push([round3(lo), round3(hi)]);
    }
    i = j + 1;
  }
  return byClip;
}

/**
 * Shorten long pauses between consecutive words of the same clip to `keepSec`.
 * Returns removal ranges like `removalRangesForWords`.
 */
export function pauseRanges(tlWords, edl, { minPauseSec = 0.7, keepSec = 0.3 } = {}) {
  const byClip = {};
  for (let i = 1; i < tlWords.length; i++) {
    const a = tlWords[i - 1];
    const b = tlWords[i];
    if (a.clipId !== b.clipId) continue;
    const gap = b.s - a.e;
    if (gap < minPauseSec) continue;
    const half = keepSec / 2;
    (byClip[a.clipId] ||= []).push([round3(a.e + half), round3(b.s - half)]);
  }
  return byClip;
}

/** Clip range minus removal ranges -> keep ranges for `store.applyKeepRanges`. */
export function keepRangesFromRemovals(clip, removals) {
  const rs = (removals || [])
    .map(([a, b]) => [Math.max(clip.startSec, a), Math.min(clip.endSec, b)])
    .filter(([a, b]) => b > a)
    .sort((x, y) => x[0] - y[0]);
  const keeps = [];
  let cur = clip.startSec;
  for (const [a, b] of rs) {
    if (a > cur + 0.04) keeps.push([round3(cur), round3(a)]);
    cur = Math.max(cur, b);
  }
  if (clip.endSec > cur + 0.04) keeps.push([round3(cur), round3(clip.endSec)]);
  return keeps;
}

/** Timeline range [t0,t1) -> removal ranges that keep ONLY that span on V1. */
export function removalsToKeepOnly(edl, t0, t1) {
  const byClip = {};
  for (const clip of edl?.videoClips || []) {
    if (clip.track !== "V1") continue;
    const sp = clipSpeed(clip);
    const a = Number(clip.timelineStartSec) || 0;
    const b = a + (clip.endSec - clip.startSec) / sp;
    const keepA = Math.max(a, t0);
    const keepB = Math.min(b, t1);
    if (keepB <= keepA + 0.05) {
      byClip[clip.id] = [[clip.startSec, clip.endSec]];
      continue;
    }
    const srcA = clip.startSec + (keepA - a) * sp;
    const srcB = clip.startSec + (keepB - a) * sp;
    const r = [];
    if (srcA > clip.startSec + 0.02) r.push([clip.startSec, round3(srcA)]);
    if (srcB < clip.endSec - 0.02) r.push([round3(srcB), clip.endSec]);
    if (r.length) byClip[clip.id] = r;
  }
  return byClip;
}

// ---------------------------------------------------------------- captions

const POWER_RX = /^([₹$€£]?\d[\d,.]*[%kKmMlL]?|[A-Z]{2,}|free|now|never|secret|best|worst|mistake|money|paisa|पैसा|सबसे)$/i;

/**
 * Build caption lines from timeline words. Breaks on pauses, sentence ends, and line length.
 * Every caption carries real per-word timing so the karaoke highlight follows the voice.
 */
export function buildCaptions(tlWords, { aspectRatio = "9:16", maxWords = 0, maxChars = 0, gapBreakSec = 0.45, minDurSec = 0.5 } = {}) {
  const vertical = aspectRatio === "9:16" || aspectRatio === "4:5";
  const mw = maxWords || (vertical ? 3 : 7);
  const mc = maxChars || (vertical ? 18 : 42);
  const lines = [];
  let cur = [];
  const flush = () => {
    if (cur.length) lines.push(cur);
    cur = [];
  };
  for (let i = 0; i < tlWords.length; i++) {
    const w = tlWords[i];
    const prev = cur[cur.length - 1];
    const textLen = cur.reduce((n, x) => n + x.t.length + 1, 0) + w.t.length;
    if (prev && (w.ts - prev.te > gapBreakSec || cur.length >= mw || textLen > mc || prev.clipId !== w.clipId && w.ts - prev.te > 0.1)) flush();
    cur.push(w);
    if (/[.?!।॥]$/.test(w.t)) flush();
  }
  flush();
  return lines.map((ws) => {
    const s = ws[0].ts;
    const e = Math.max(ws[ws.length - 1].te, s + minDurSec);
    let hasPower = false;
    const words = ws.map((w) => {
      const clean = w.t.replace(/[.,!?;:"“”]+$/g, "");
      const hl = POWER_RX.test(clean);
      if (hl) hasPower = true;
      return { text: w.t, startSec: w.ts, endSec: Math.max(w.te, w.ts + 0.05), highlight: hl };
    });
    if (!hasPower && words.length >= 2) {
      // Highlight the longest word so every line has one accent.
      let best = 0;
      words.forEach((w, k) => {
        if (w.text.length > words[best].text.length) best = k;
      });
      words[best].highlight = true;
    }
    return { startSec: round3(s), endSec: round3(e), text: ws.map((w) => w.t).join(" "), words };
  });
}

// ---------------------------------------------------------------- highlights & text

/** Sentences (for the highlight finder): `[{ i, text, ts, te }]` in timeline seconds. */
export function sentencesFromWords(tlWords, { maxWords = 40, gapBreakSec = 0.9 } = {}) {
  const out = [];
  let cur = [];
  const flush = () => {
    if (!cur.length) return;
    out.push({ i: out.length, text: cur.map((w) => w.t).join(" "), ts: cur[0].ts, te: cur[cur.length - 1].te });
    cur = [];
  };
  for (const w of tlWords) {
    const prev = cur[cur.length - 1];
    if (prev && (w.ts - prev.te > gapBreakSec || cur.length >= maxWords)) flush();
    cur.push(w);
    if (/[.?!।॥]$/.test(w.t)) flush();
  }
  flush();
  return out;
}

/** Clamp/clean AI highlight picks against the real sentence list. */
export function sanitizeHighlights(raw, sentences, { minSec = 8, maxSec = 95 } = {}) {
  if (!Array.isArray(raw) || !sentences.length) return [];
  const out = [];
  const ranked = [...raw].sort((x, y) => (Number(y?.score) || 0) - (Number(x?.score) || 0));
  for (const h of ranked) {
    let a = Math.round(Number(h?.startSentence));
    let b = Math.round(Number(h?.endSentence));
    if (!Number.isFinite(a) || !Number.isFinite(b)) continue;
    a = clamp(a, 0, sentences.length - 1);
    b = clamp(b, a, sentences.length - 1);
    // Trim from the end until it fits the max length.
    while (b > a && sentences[b].te - sentences[a].ts > maxSec) b--;
    const ts = sentences[a].ts;
    const te = sentences[b].te;
    if (te - ts < minSec) continue;
    if (out.some((o) => Math.min(o.te, te) - Math.max(o.ts, ts) > 0.5 * Math.min(te - ts, o.te - o.ts))) continue;
    out.push({
      ts: round3(Math.max(0, ts - 0.15)),
      te: round3(te + 0.25),
      title: String(h.title || "Clip").slice(0, 80),
      hook: String(h.hook || "").slice(0, 160),
      reason: String(h.reason || "").slice(0, 200),
      score: clamp(Math.round(Number(h.score) || 0), 0, 100),
      startSentence: a,
      endSentence: b
    });
  }
  return out.sort((x, y) => y.score - x.score);
}

/** Plain transcript text with [mm:ss] stamps every ~30 s (for copy / export). */
export function transcriptText(tlWords, { stampEverySec = 30 } = {}) {
  let out = "";
  let nextStamp = 0;
  for (const w of tlWords) {
    if (w.ts >= nextStamp) {
      const m = Math.floor(w.ts / 60);
      const s = Math.floor(w.ts % 60);
      out += `${out ? "\n\n" : ""}[${m}:${String(s).padStart(2, "0")}] `;
      nextStamp = w.ts + stampEverySec;
    } else out += " ";
    out += w.t;
  }
  return out;
}

// ---------------------------------------------------------------- reframe

/**
 * Turn per-frame subject centres into smooth posX keyframes (project reference pixels).
 *  - samples: `[{ t (clip-local timeline sec), x (0..1 of the source width) | null }]`
 *  - srcW/srcH: source pixels; canvasW/canvasH: project reference canvas; scale: clip scale (incl. punch)
 * Holds steady while the subject stays inside a dead zone, then eases to the new spot — like a
 * camera operator, not a jittery tracker.
 */
export function reframeKeyframes(samples, { srcW, srcH, canvasW, canvasH, scale = 1, deadZone = 0.08, maxKeys = 60 } = {}) {
  const srcRatio = srcW / Math.max(1, srcH);
  const dstRatio = canvasW / Math.max(1, canvasH);
  if (!(srcRatio > dstRatio * 1.02)) return null; // nothing to pan: source is not wider than the frame
  const drawW = canvasW * (srcRatio / dstRatio) * Math.max(1, scale);
  const maxPan = (drawW - canvasW) / 2;
  const pts = samples.filter((p) => Number.isFinite(p.t)).sort((a, b) => a.t - b.t);
  if (!pts.length) return null;
  // Fill gaps (no subject found) with the last known position, defaulting to centre.
  let last = 0.5;
  const xs = pts.map((p) => {
    if (Number.isFinite(p.x)) last = clamp(p.x, 0, 1);
    return last;
  });
  // Median of 3 to kill single-frame mistakes.
  const med = xs.map((_, i) => {
    const w = [xs[Math.max(0, i - 1)], xs[i], xs[Math.min(xs.length - 1, i + 1)]].sort((a, b) => a - b);
    return w[1];
  });
  // Dead-zone camera.
  const target = [];
  let cam = med[0];
  for (const x of med) {
    if (Math.abs(x - cam) > deadZone) cam = x;
    target.push(cam);
  }
  const toPos = (x) => round3(clamp((0.5 - x) * drawW, -maxPan, maxPan));
  const keys = [];
  for (let i = 0; i < pts.length; i++) {
    const v = toPos(target[i]);
    const prev = keys[keys.length - 1];
    if (!prev) {
      keys.push({ t: round3(pts[i].t), v, ease: "linear" });
      continue;
    }
    if (Math.abs(prev.v - v) < 4) continue;
    // Hold until shortly before the move, then ease over ~0.6 s.
    const moveStart = Math.max(prev.t + 0.05, pts[i].t - 0.6);
    if (moveStart > prev.t + 0.1) keys.push({ t: round3(moveStart), v: prev.v, ease: "easeOut" });
    else prev.ease = "easeOut";
    keys.push({ t: round3(pts[i].t), v, ease: "linear" });
  }
  while (keys.length > maxKeys) {
    // Drop the smallest move.
    let k = 1;
    let best = Infinity;
    for (let i = 1; i < keys.length - 1; i++) {
      const d = Math.abs(keys[i].v - keys[i - 1].v);
      if (d < best) {
        best = d;
        k = i;
      }
    }
    keys.splice(k, 1);
  }
  return { keys, maxPan: round3(maxPan), staticPos: keys.length === 1 ? keys[0].v : null };
}

/** Credits for each AI action (kept in sync with the server in `api/_lib/ai-pricing.js`). */
export const AI_PRICES = Object.freeze({
  transcribePerMin: 1,
  highlights: 3,
  reframePer30Frames: 1,
  cleanup: 0
});

/** Credits for one audio chunk (the 2 s overlap between chunks is not charged). */
export function chunkCost(chunkDurSec) {
  return Math.max(1, Math.ceil((Math.max(0, Number(chunkDurSec) || 0) - 2.5) / 60)) * AI_PRICES.transcribePerMin;
}

export function transcribeCost(durationSec, chunkSec = 120) {
  return planChunks(durationSec, chunkSec).reduce((n, c) => n + chunkCost(c.durSec), 0);
}
