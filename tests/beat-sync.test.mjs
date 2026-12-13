// node tests/beat-sync.test.mjs — beat detection + snapping cuts (desktop/beat-core.js).
import assert from "node:assert/strict";

const bc = await import("../desktop/beat-core.js");

/** Synthetic song: kick drum on every beat, hats on off-beats, a pad, a little noise. */
function song(bpm, sec, rate = 22050, offset = 0.1) {
  const n = Math.round(sec * rate);
  const s = new Float32Array(n);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const period = 60 / bpm;
  for (let i = 0; i < n; i++) {
    const t = i / rate;
    s[i] = 0.15 * Math.sin(2 * Math.PI * 220 * t) + 0.02 * rnd();
    const kb = (t - offset) / period;
    const since = (kb - Math.floor(kb)) * period;
    if (kb >= 0 && since < 0.12) s[i] += 0.8 * Math.exp(-since * 30) * Math.sin(2 * Math.PI * 60 * since);
    const hb = (t - offset - period / 2) / period;
    const hs = (hb - Math.floor(hb)) * period;
    if (hb >= 0 && hs < 0.03) s[i] += 0.25 * Math.exp(-hs * 120) * rnd();
  }
  return s;
}

for (const bpm of [92, 120, 128, 150]) {
  const r = bc.detectBeats(song(bpm, 20), 22050);
  assert.ok(r, `beats for ${bpm}`);
  const ok = [bpm, bpm * 2, bpm / 2].some((b) => Math.abs(r.bpm - b) / b < 0.025);
  assert.ok(ok, `tempo ${bpm}: got ${r.bpm}`);
  // beats land on the kicks (within 40 ms), at the detected tempo's grid
  const period = 60 / bpm;
  const onKick = r.beats.filter((t) => {
    const k = (t - 0.1) / period;
    return Math.abs(k - Math.round(k)) * period < 0.04;
  }).length;
  assert.ok(onKick / r.beats.length > 0.45, `${bpm}: ${onKick}/${r.beats.length} beats on kicks`);
}
// 2.15.0 quality pass: exact tempo, no drift over a long song, kick-on-1-and-3 pop is not half time.
{
  const rate = 22050;
  const pop = (bpm, sec, { kickEvery = 1, snare = false, drift = 0 } = {}) => {
    const s = new Float32Array(Math.round(sec * rate));
    let seed = 11;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
    const truth = [];
    for (let b = 0, t = 0.25; t < sec - 0.2; b++) {
      truth.push(t);
      const hit = (amp, f, noise) => {
        for (let i = 0; i < rate * 0.2; i++) {
          const k = Math.round(t * rate) + i;
          if (k >= s.length) break;
          const x = i / rate;
          s[k] += amp * Math.exp(-x * (noise ? 20 : 12)) * (noise ? rnd() : Math.sin(2 * Math.PI * f * x));
        }
      };
      if (b % kickEvery === 0) hit(0.9, 60, false);
      if (snare && b % 2 === 1) hit(0.6, 0, true);
      t += (60 / bpm) * (1 + drift * Math.sin(b / 40));
    }
    for (let i = 0; i < s.length; i++) s[i] += 0.1 * Math.sin((2 * Math.PI * 110 * i) / rate) + 0.02 * rnd();
    return { s, truth };
  };
  const near = (beats, truth, tol = 0.07) => truth.filter((t) => beats.some((b) => Math.abs(b - t) < tol)).length / truth.length;
  const steady = pop(128, 60);
  const r0 = bc.detectBeats(steady.s, rate);
  assert.ok(Math.abs(r0.bpm - 128) < 0.5, `tempo 128, got ${r0.bpm}`);
  const long = pop(128, 90, { drift: 0.012 });
  const r1 = bc.detectBeats(long.s, rate);
  assert.ok(near(r1.beats, long.truth, 0.035) > 0.95, `drifting song: ${near(r1.beats, long.truth, 0.035)} of beats within 35 ms`);
  const half = pop(140, 30, { kickEvery: 2, snare: true });
  const r2 = bc.detectBeats(half.s, rate);
  assert.ok(Math.abs(r2.bpm - 140) < 0.7, `kick on 1 and 3 + snare on 2 and 4 is 140, got ${r2.bpm}`);
  assert.ok(near(r2.beats, half.truth) > 0.95);
}
assert.equal(bc.detectBeats(new Float32Array(22050 * 2), 22050), null); // too short
assert.equal(bc.detectBeats(new Float32Array(22050 * 6), 22050), null); // silence

// snap cuts
const beats = Array.from({ length: 40 }, (_, i) => Math.round(i * 0.5 * 1000) / 1000); // 120 BPM from 0
const draft = () => ({
  videoClips: [
    { id: "a", track: "V1", kind: "video", startSec: 0, endSec: 2.2, speed: 1, timelineStartSec: 0 },
    { id: "b", track: "V1", kind: "video", startSec: 5, endSec: 6.9, speed: 1, timelineStartSec: 2.2 },
    { id: "c", track: "V1", kind: "image", startSec: 0, endSec: 3, speed: 1, timelineStartSec: 4.1 },
    { id: "o", track: "V2", kind: "video", startSec: 0, endSec: 1, timelineStartSec: 1.33 }
  ]
});
{
  const d = draft();
  const r = bc.snapCutsToBeats(d, beats, { mediaDur: () => 30 });
  assert.equal(r.moved, 2);
  const v1 = d.videoClips.filter((c) => c.track === "V1");
  assert.deepEqual(v1.map((c) => c.timelineStartSec), [0, 2, 4]); // cuts now at 2.0 and 4.0
  assert.equal(v1[0].endSec, 2);
  assert.equal(d.videoClips[3].timelineStartSec, 1.33); // other tracks untouched
}
// no room in the source -> keeps the cut
{
  const d = draft();
  d.videoClips[0].endSec = 2.4; // cut at 2.4 -> nearest beat 2.5 needs 0.1 s more source
  const r = bc.snapCutsToBeats(d, beats, { mediaDur: () => 2.4 });
  assert.equal(d.videoClips[0].endSec, 2.4);
  assert.ok(r.kept >= 1);
}
// shift too large -> keeps
{
  const d = { videoClips: [{ track: "V1", kind: "video", startSec: 0, endSec: 1.25, speed: 1, timelineStartSec: 0 }, { track: "V1", kind: "video", startSec: 0, endSec: 1, speed: 1, timelineStartSec: 1.25 }] };
  const r = bc.snapCutsToBeats(d, [0, 1, 2], { maxShift: 0.2 });
  assert.equal(r.moved, 0);
}
// speed is respected: a 2x clip's source range grows twice as fast
{
  const d = { videoClips: [{ track: "V1", kind: "video", startSec: 0, endSec: 3.8, speed: 2, timelineStartSec: 0 }, { track: "V1", kind: "video", startSec: 0, endSec: 1, speed: 1, timelineStartSec: 1.9 }] };
  bc.snapCutsToBeats(d, beats, { mediaDur: () => 30 });
  assert.equal(d.videoClips[0].endSec, 4); // 2.0 s on the timeline = 4 s of source
  assert.equal(d.videoClips[1].timelineStartSec, 2);
}

// every N beats (photo montage)
{
  const d = { videoClips: [0, 1, 2, 3].map((i) => ({ id: `p${i}`, track: "V1", kind: "image", startSec: 0, endSec: 3, speed: 1, timelineStartSec: i * 3 })) };
  const r = bc.clipsOnBeats(d, beats, { every: 2 });
  assert.equal(r.changed, 4);
  assert.deepEqual(d.videoClips.map((c) => c.timelineStartSec), [0, 1, 2, 3]);
  assert.ok(d.videoClips.every((c) => c.endSec === 1));
}
{
  // a short video can't stretch: it stays as long as its source
  const d = { videoClips: [{ track: "V1", kind: "video", startSec: 0, endSec: 0.7, speed: 1, timelineStartSec: 0 }, { track: "V1", kind: "image", startSec: 0, endSec: 1, speed: 1, timelineStartSec: 0.7 }] };
  const r = bc.clipsOnBeats(d, beats, { every: 4, mediaDur: () => 0.8 });
  assert.equal(r.short, 1);
  assert.equal(d.videoClips[0].endSec, 0.8);
  assert.equal(d.videoClips[1].timelineStartSec, 0.8);
}

console.log("beat-sync: all tests passed");
