// node tests/transcript-core.test.mjs
import assert from "node:assert/strict";
import {
  normalizeWords,
  planChunks,
  mergeChunkWords,
  refineWordTimes,
  speechMaskFromPcm,
  findFillerIndexes,
  timelineWords,
  removalRangesForWords,
  pauseRanges,
  keepRangesFromRemovals,
  removalsToKeepOnly,
  buildCaptions,
  sentencesFromWords,
  sanitizeHighlights,
  transcriptText,
  reframeKeyframes,
  transcribeCost,
  chunkCost
} from "../desktop/transcript-core.js";

const W = (t, s, e) => ({ t, s, e });

// normalizeWords: provider shapes, offsets, overlaps, dupes
{
  const out = normalizeWords(
    [{ text: "hello", startSec: 1, endSec: 1.4 }, { word: "world", start: 1.3, end: 1.9 }, { t: "world", s: 1.35, e: 1.9 }, { t: "", s: 2, e: 3 }],
    { offsetSec: 10 }
  );
  assert.equal(out.length, 2);
  assert.equal(out[0].s, 11);
  assert.ok(out[0].e <= out[1].s, "no overlap");
}

// planChunks + mergeChunkWords cover every second exactly once
{
  assert.equal(planChunks(90).length, 1);
  const ch = planChunks(500, 120, 2);
  assert.equal(ch[0].startSec, 0);
  assert.ok(ch[ch.length - 1].startSec + ch[ch.length - 1].durSec >= 499.99);
  for (let i = 1; i < ch.length; i++) assert.equal(ch[i - 1].keepTo, ch[i].keepFrom);
  // A word inside the overlap appears in two chunks but is kept once.
  const w = W("boundary", 120.3, 120.7);
  const merged = mergeChunkWords([
    { chunk: ch[0], words: [W("a", 1, 1.2), w] },
    { chunk: ch[1], words: [{ ...w }, W("b", 130, 130.4)] }
  ]);
  assert.deepEqual(merged.map((x) => x.t), ["a", "boundary", "b"]);
  assert.equal(transcribeCost(600), 10);
  assert.equal(transcribeCost(61), 1);
  assert.equal(transcribeCost(130), 3);
  assert.equal(chunkCost(122), 2);
  assert.equal(transcribeCost(20), 1);
}

// speech mask + refine: a word reported 300 ms early slides onto the real voice
{
  const sr = 8000;
  const pcm = new Float32Array(sr * 3);
  for (let i = Math.floor(1.0 * sr); i < Math.floor(1.5 * sr); i++) pcm[i] = 0.3 * Math.sin(i * 0.3);
  for (let i = 0; i < pcm.length; i++) pcm[i] += (Math.random() - 0.5) * 0.0005;
  const mask = speechMaskFromPcm(pcm, sr, 0.02);
  assert.equal(mask[Math.floor(1.2 / 0.02)], 1);
  assert.equal(mask[Math.floor(0.4 / 0.02)], 0);
  const [r] = refineWordTimes([W("hi", 0.65, 0.95)], mask, 0.02);
  assert.ok(r.s >= 0.9 && r.s <= 1.1, `moved onto voice, got ${r.s}`);
  const [r2] = refineWordTimes([W("long", 0.6, 1.5)], mask, 0.02);
  assert.ok(r2.s > 0.8, `silent head trimmed, got ${r2.s}`);
}

// fillers
{
  const ws = [W("So", 0, 0.2), W("um", 0.5, 0.7), W("I", 0.8, 0.9), W("I", 0.95, 1.05), W("think", 1.1, 1.4), W("matlab", 2.0, 2.3), W("यह", 2.8, 3.0), W("you", 3.5, 3.6), W("know", 3.6, 3.8), W("उम", 4.4, 4.6)];
  assert.deepEqual(findFillerIndexes(ws), [1, 2, 9]);
  const soft = findFillerIndexes(ws, { soft: true });
  assert.ok(soft.includes(5) && soft.includes(7) && soft.includes(8));
}

// timeline mapping through cuts and speed
const edl = {
  aspectRatio: "9:16",
  videoClips: [
    { id: "c1", mediaId: "m1", track: "V1", startSec: 0, endSec: 4, timelineStartSec: 0, speed: 1 },
    { id: "c2", mediaId: "m1", track: "V1", startSec: 6, endSec: 10, timelineStartSec: 4, speed: 2 }
  ]
};
const transcripts = {
  m1: { words: [W("one", 0.5, 0.9), W("two", 1.0, 1.4), W("three", 3.0, 3.5), W("gone", 5.0, 5.5), W("four", 6.2, 6.8), W("five", 8.0, 8.6)] }
};
{
  const tl = timelineWords(edl, transcripts);
  assert.deepEqual(tl.map((w) => w.t), ["one", "two", "three", "four", "five"]);
  assert.equal(tl[3].ts, 4.1);
  assert.equal(tl[4].ts, 5);

  // delete "two": cut runs from just after "one" to just before "three"
  const rm = removalRangesForWords(tl, [1], edl);
  assert.ok(rm.c1 && rm.c1.length === 1);
  const [a, b] = rm.c1[0];
  assert.ok(a >= 0.9 && a <= 1.0, `cut start ${a}`);
  assert.ok(b >= 1.4 && b < 3.0, `cut end ${b}`);
  const keeps = keepRangesFromRemovals(edl.videoClips[0], rm.c1);
  assert.equal(keeps.length, 2);
  assert.equal(keeps[0][0], 0);
  assert.equal(keeps[1][1], 4);

  // deleting the first word of a clip cuts from the clip head
  const rm2 = removalRangesForWords(tl, [3], edl);
  assert.equal(rm2.c2[0][0], 6);

  // pauses
  const pr = pauseRanges(tl, edl, { minPauseSec: 1, keepSec: 0.3 });
  assert.deepEqual(pr.c1, [[1.55, 2.85]]);

  // keep-only
  const ko = removalsToKeepOnly(edl, 1, 5);
  assert.deepEqual(ko.c1, [[0, 1]]);
  assert.deepEqual(ko.c2, [[8, 10]]);

  // captions carry real word timings
  const caps = buildCaptions(tl, { aspectRatio: "9:16" });
  assert.ok(caps.length >= 2);
  for (const c of caps) {
    assert.ok(c.words.length <= 3);
    assert.ok(c.words.some((w) => w.highlight) || c.words.length === 1);
    for (const w of c.words) assert.ok(w.endSec > w.startSec && w.startSec >= c.startSec - 1e-9);
  }
  assert.equal(caps[0].words[0].startSec, 0.5);

  const sents = sentencesFromWords(tl);
  assert.ok(sents.length >= 1);
  assert.match(transcriptText(tl), /^\[0:00\] one two/);
}

// highlights sanitizer
{
  const sents = Array.from({ length: 20 }, (_, i) => ({ i, text: `s${i}`, ts: i * 10, te: i * 10 + 9 }));
  const h = sanitizeHighlights(
    [
      { startSentence: 2, endSentence: 5, title: "A", score: 80 },
      { startSentence: 3, endSentence: 4, title: "dup", score: 90 },
      { startSentence: 10, endSentence: 19, title: "too long", score: 70 },
      { startSentence: 99, endSentence: 1, title: "bad", score: 50 }
    ],
    sents,
    { maxSec: 60 }
  );
  assert.equal(h[0].title, "dup");
  const long = h.find((x) => x.title === "too long");
  assert.ok(long.te - long.ts <= 61);
  assert.ok(!h.some((x) => x.title === "A"), "overlapping pick dropped");
}

// reframe: subject on the right of a 16:9 shot in a 9:16 frame pans left (negative posX)
{
  const samples = [0, 1, 2, 3, 4, 5].map((t) => ({ t, x: t < 3 ? 0.5 : 0.8 }));
  const r = reframeKeyframes(samples, { srcW: 1920, srcH: 1080, canvasW: 1080, canvasH: 1920 });
  assert.ok(r && r.keys.length >= 2);
  assert.equal(r.keys[0].v, 0);
  assert.ok(r.keys[r.keys.length - 1].v < -900);
  assert.ok(Math.abs(r.keys[r.keys.length - 1].v) <= r.maxPan);
  // jitter inside the dead zone produces a single steady key
  const steady = reframeKeyframes([0, 1, 2, 3].map((t) => ({ t, x: 0.3 + (t % 2) * 0.03 })), { srcW: 1920, srcH: 1080, canvasW: 1080, canvasH: 1920 });
  assert.equal(steady.keys.length, 1);
  assert.equal(reframeKeyframes(samples, { srcW: 1080, srcH: 1920, canvasW: 1080, canvasH: 1920 }), null);
}

console.log("transcript-core: all tests passed");
