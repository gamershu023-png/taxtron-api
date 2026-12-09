// Run: node tests/desktop-clip-actions.test.mjs  (EDL store: freeze, paste, duplicate, detach, fit music, markers, chapters)
import assert from 'node:assert/strict';
const D = new URL('../desktop/', import.meta.url).href;
const { EdlStore, normalizeEdl } = await import(D + 'edl-store.js');
const { buildYouTubeChapters, formatChapterTime } = await import(D + 'clip-actions.js').catch(e => { console.log('clip-actions import (DOM deps?)', e.message); return {}; });
const s = new EdlStore();
const m = { id: 'm1', kind: 'video', name: 'a.mp4', sourcePath: '/a.mp4', durationSec: 10, durationProbed: true, hasAudio: true };
const v = s.addMediaToTimeline(m, 'V1');
const fz = s.insertFreezeFrame(v, 4, 2);
const dur = (c) => (c.endSec - c.startSec) / c.speed;
let v1 = s.edl.videoClips.filter(c => c.track === 'V1').sort((a,b)=>a.timelineStartSec-b.timelineStartSec);
assert.equal(v1.length, 3); assert.equal(s.getTotalDuration(), 12);
assert.ok(v1[1].freeze && v1[1].startSec === 4 && v1[1].timelineStartSec === 4);
// split freeze keeps frame
const r = s.bladeSplitClip(fz, 5);
const fr = s.edl.videoClips.find(c => c.id === r);
assert.equal(fr.startSec, 4); assert.ok(Math.abs(dur(fr) - 1) < 1e-6);
assert.equal(s.getTotalDuration(), 12);
// duplicate & paste
const d = s.duplicateItem(v1[0].id);
assert.equal(s.getTotalDuration(), 16);
const clip = s.copyItems([v1[2].id]);
s.pasteItems(clip, 0);
assert.equal(s.edl.videoClips.sort((a,b)=>a.timelineStartSec-b.timelineStartSec)[0].startSec, 4); // pasted rest-of-clip at start
assert.equal(s.getTotalDuration(), 22);
// undo restores
s.undo(); assert.equal(s.getTotalDuration(), 16);
// fit music
s.addMediaToTimeline({ id: 'm2', kind: 'audio', name: 'm.mp3', sourcePath: '/m.mp3', durationSec: 40 }, 'A3');
assert.equal(s.fitMusicToVideo(), 1);
const mus = s.edl.audioClips[0];
assert.equal(mus.endSec, 16); assert.equal(mus.fadeOutSec, 1.5);
// markers survive normalize
s.addMarker(3, 'x'); s.addMarker(3.01); s.addMarker(1);
assert.equal(s.edl.markers.length, 2); assert.equal(s.edl.markers[0].t, 1);
const n = normalizeEdl(JSON.parse(JSON.stringify(s.edl)));
assert.equal(n.markers.length, 2);
assert.equal(normalizeEdl({ videoClips: [{ startSec: 0, endSec: 1 }] }).videoClips[0].fitMode, 'fill');
// detach
const vid = s.edl.videoClips.find(c => !c.freeze);
const aid = s.detachAudio(vid.id, 'm1__audio');
assert.ok(aid && s.edl.videoClips.find(c => c.id === vid.id).muteAudio);
assert.equal(s.detachAudio(vid.id), null);
const pl = s.toRustRenderPayload();
assert.ok(pl.videoClips.some(c => c.freeze && c.fitMode === 'fill'));
if (buildYouTubeChapters) {
  const ch = buildYouTubeChapters([{ t: 15, label: 'B' }, { t: 40, label: '' }], 70);
  assert.equal(ch.text, '0:00 Intro\n0:15 B\n0:40 Chapter 3'); assert.equal(ch.problems.length, 0);
  assert.equal(formatChapterTime(3725), '1:02:05');
  assert.equal(buildYouTubeChapters([{ t: 0, label: 'A' }, { t: 5, label: 'B' }], 9).problems.length, 2);
}
console.log('store tests ok');
{
  // One undo removes a mid-clip paste together with the split it needed
  const t = new EdlStore();
  const id = t.addMediaToTimeline({ id: 'x', kind: 'video', name: 'x.mp4', sourcePath: '/x.mp4', durationSec: 10, durationProbed: true }, 'V1');
  t.pasteItems(t.copyItems([id]), 5);
  assert.equal(t.edl.videoClips.length, 3);
  t.undo();
  assert.equal(t.edl.videoClips.length, 1);
  console.log('paste undo ok');
}
{
  // Freeze on an overlay track pushes the rest of that track later instead of stacking clips
  const t = new EdlStore();
  t.addMediaToTimeline({ id: 'b', kind: 'video', name: 'base.mp4', sourcePath: '/b.mp4', durationSec: 20, durationProbed: true }, 'V1');
  const ov = t.addMediaToTimeline({ id: 'o', kind: 'video', name: 'ov.mp4', sourcePath: '/o.mp4', durationSec: 6, durationProbed: true }, 'V2');
  const fid = t.insertFreezeFrame(ov, 2, 2);
  const v2 = t.edl.videoClips.filter((c) => c.track === 'V2').sort((a, b) => a.timelineStartSec - b.timelineStartSec);
  assert.deepEqual(v2.map((c) => [c.timelineStartSec, c.startSec, c.endSec, Boolean(c.freeze)]), [[0, 0, 2, false], [2, 2, 4, true], [4, 2, 6, false]]);
  assert.equal(v2[1].id, fid);
  t.undo();
  assert.equal(t.edl.videoClips.filter((c) => c.track === 'V2').length, 1);
  console.log('overlay freeze ok');
}
