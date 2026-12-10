// Run: node tests/desktop-edit-engine.test.mjs
// Pro edit engine in the desktop EDL store: undo gestures + coalescing, cheap snapshots,
// frame snapping, overwrite (no overlaps), track moves, roll / slide / nudge, split-all, locks.
import assert from 'node:assert/strict';
const D = new URL('../desktop/', import.meta.url).href;
const { EdlStore, snapToFrame, cloneEdlForHistory, carveTrack } = await import(D + 'edl-store.js');

const near = (a, b, eps = 1e-3) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);
const dur = (c) => (c.endSec - c.startSec) / c.speed;
const v1 = (s) => s.edl.videoClips.filter((c) => c.track === 'V1').sort((a, b) => a.timelineStartSec - b.timelineStartSec);
const media = (id, d = 10, kind = 'video') => ({ id, kind, name: id, sourcePath: `/${id}`, durationSec: d, durationProbed: true, hasAudio: true, peaks: new Array(4000).fill(0.5) });

// --- frame snapping
near(snapToFrame(1.01, 30), 1.0);
near(snapToFrame(1.02, 30), 1.033333);
near(snapToFrame(-3, 30), 0);

// --- snapshots share waveform peaks, copy everything else
{
  const s = new EdlStore();
  s.addMediaToTimeline(media('a'), 'V1');
  const snap = cloneEdlForHistory(s.edl);
  assert.equal(snap.videoClips[0].peaks, s.edl.videoClips[0].peaks, 'peaks shared');
  assert.notEqual(snap.videoClips[0], s.edl.videoClips[0], 'clip copied');
  snap.videoClips[0].startSec = 5;
  assert.equal(s.edl.videoClips[0].startSec, 0);
}

// --- gesture: a click that changes nothing leaves history alone; a drag is ONE undo step
{
  const s = new EdlStore();
  const a = s.addMediaToTimeline(media('a'), 'V2');
  s.addMediaToTimeline(media('b'), 'V1');
  s.undo();
  assert.equal(s.canRedo(), true);
  s.beginGesture();
  s.endGesture(false);
  assert.equal(s.canRedo(), true, 'plain click must not clear redo');
  s.redo();
  const depth = s.undoStack.length;
  s.beginGesture();
  s.edl.videoClips.find((c) => c.id === a).timelineStartSec = 3; // live drag
  s.edl.videoClips.find((c) => c.id === a).timelineStartSec = 4;
  s.endGesture(true, { reason: 'drag-trim' });
  assert.equal(s.undoStack.length, depth + 1, 'one step per drag');
  s.undo();
  assert.equal(s.edl.videoClips.find((c) => c.id === a).timelineStartSec, 0, 'one undo restores the drag');
  // cancel puts everything back
  s.beginGesture();
  s.edl.videoClips.find((c) => c.id === a).timelineStartSec = 7;
  s.cancelGesture();
  assert.equal(s.edl.videoClips.find((c) => c.id === a).timelineStartSec, 0);
}

// --- slider streams coalesce into one undo step; different edits do not
{
  const s = new EdlStore();
  const depth = s.undoStack.length;
  for (let i = 0; i < 20; i++) s.commit((d) => { d.colorAdjust.brightness = i / 100; }, { reason: 'color-adj' });
  assert.equal(s.undoStack.length, depth + 1);
  s.commit((d) => { d.projectTitle = 'x'; }, { reason: 'other' });
  s.commit((d) => { d.colorAdjust.brightness = 0.5; }, { reason: 'color-adj' });
  assert.equal(s.undoStack.length, depth + 3, 'a different edit in between breaks the merge');
  s.undo(); s.undo(); s.undo();
  assert.equal(s.edl.colorAdjust.brightness, 0);
  // discrete actions never merge
  const m = s.addMediaToTimeline(media('a'), 'V1');
  const d0 = s.undoStack.length;
  s.bladeSplitClip(m, 2); s.bladeSplitClip(v1(s)[1].id, 4);
  assert.equal(s.undoStack.length, d0 + 2);
}

// --- blade splits on the frame grid
{
  const s = new EdlStore();
  s.edl.fps = 30;
  const m = s.addMediaToTimeline(media('a'), 'V1');
  const r = s.bladeSplitClip(m, 2.0101);
  const right = s.edl.videoClips.find((c) => c.id === r);
  near(right.timelineStartSec, 2.0);
  near(right.startSec, 2.0);
}

// --- overwrite: a clip dropped on an overlay track trims / splits / removes what it covers
{
  const mk = (id, t, d) => ({ id, track: 'V2', startSec: 0, endSec: d, speed: 1, timelineStartSec: t, keyframes: {} });
  const A = mk('A', 0, 10);
  const W = mk('W', 3, 2); // inside A -> split A around W
  let list = carveTrack([A, W], W, 'v');
  assert.equal(list.length, 3);
  const [left, , right] = [list.find((c) => c.id === 'A'), W, list.find((c) => c.id !== 'A' && c.id !== 'W')];
  near(dur(left), 3); near(right.timelineStartSec, 5); near(right.startSec, 5); near(dur(right), 5);
  // covering start / end / whole
  const B = mk('B', 0, 4), C = mk('C', 6, 4), E = mk('E', 4.5, 1);
  const W2 = mk('W2', 3, 4); // 3..7
  list = carveTrack([B, C, E, W2], W2, 'v');
  assert.ok(!list.find((c) => c.id === 'E'), 'covered clip removed');
  near(dur(list.find((c) => c.id === 'B')), 3);
  const c2 = list.find((c) => c.id === 'C');
  near(c2.timelineStartSec, 7); near(c2.startSec, 1); near(dur(c2), 3);
  // other tracks untouched
  const other = { ...mk('O', 3, 4), track: 'V3' };
  assert.equal(carveTrack([other, W2], W2).length, 2);
}

// --- moveClip between tracks resolves overlaps; locks refuse
{
  const s = new EdlStore();
  const a = s.addMediaToTimeline(media('a', 10), 'V2');
  const b = s.addMediaToTimeline(media('b', 4), 'V3');
  assert.equal(s.moveClip(b, { track: 'V2', timelineStartSec: 2 }), true);
  const onV2 = s.edl.videoClips.filter((c) => c.track === 'V2');
  assert.equal(onV2.length, 3, 'A split around B');
  s.undo();
  assert.equal(s.edl.videoClips.filter((c) => c.track === 'V2').length, 1);
  s.edl.tracks.V2.locked = true;
  assert.equal(s.moveClip(b, { track: 'V2', timelineStartSec: 2 }), false);
  assert.equal(s.bladeSplitClip(a, 5), null, 'locked track cannot be split');
  assert.equal(s.deleteItem(a), false);
  assert.equal(s.rippleDeleteItem(a), false);
  assert.ok(s.edl.videoClips.find((c) => c.id === a));
  // audio clip cannot go to a video track
  s.edl.tracks.V2.locked = false;
  const au = s.addMediaToTimeline(media('m', 8, 'audio'), 'A3');
  s.moveClip(au, { track: 'V2' });
  assert.equal(s.edl.audioClips.find((c) => c.id === au).track, 'A3');
  s.moveClip(au, { track: 'A4', timelineStartSec: 1 });
  assert.equal(s.edl.audioClips.find((c) => c.id === au).track, 'A4');
}

// --- roll edit: cut point moves, total length unchanged, clamped to media
{
  const s = new EdlStore();
  const id = s.addMediaToTimeline(media('a', 10), 'V1');
  const r = s.bladeSplitClip(id, 4); // [0-4][4-10]
  const total = s.getTotalDuration();
  near(s.rollEdit(id, r, 1), 1);
  let [L, R] = v1(s);
  near(L.endSec, 5); near(R.startSec, 5); near(R.timelineStartSec, 5);
  near(s.getTotalDuration(), total);
  // can't roll the left clip past the end of its media
  const capped = s.rollEdit(id, r, 50, () => 10);
  [L, R] = v1(s);
  assert.ok(capped > 0 && capped < 5);
  assert.ok(R.endSec - R.startSec >= 0.099, 'right keeps minimum length');
  // left limited by media length when right has room
  s.undo(); s.undo();
  const t2 = s.addMediaToTimeline(media('b', 6), 'V1'); // [a 0-4][a 4-10][b 0-6]
  const applied = s.rollEdit(r, t2, 3, (c) => (c.mediaId === 'a' ? 10 : 6));
  near(applied, 0, 1e-6); // media a ends at 10 so the out point can't grow, and b starts at 0
  assert.equal(s.rollEdit(r, t2, -2, (c) => (c.mediaId === 'a' ? 10 : 6)), 0, 'b has no earlier source');
}

// --- slide edit on V1 keeps program length and the clip's own content
{
  const s = new EdlStore();
  const a = s.addMediaToTimeline(media('a', 10), 'V1');
  const b = s.bladeSplitClip(a, 3);
  const c = s.bladeSplitClip(b, 6); // [0-3][3-6][6-10]
  // make room: trim neighbours so the middle clip can slide either way
  s.commit((d) => { d.videoClips.find((x) => x.id === a).endSec = 2; d.videoClips.find((x) => x.id === c).startSec = 7; });
  const total = s.getTotalDuration();
  near(s.slideClip(b, 0.5, () => 10), 0.5);
  const [P, M, N] = v1(s);
  near(M.startSec, 3); near(M.endSec, 6);
  near(P.endSec, 2.5); near(N.startSec, 7.5); near(M.timelineStartSec, 2.5);
  near(s.getTotalDuration(), total);
  assert.equal(s.slideClip(a, 1), 0, 'first clip has no left neighbour');
}

// --- nudge: overlay moves by one frame; V1 clip slides; captions shift words
{
  const s = new EdlStore();
  s.edl.fps = 25;
  const ov = s.addMediaToTimeline(media('o', 5), 'V2');
  s.commit((d) => { d.captions.push({ id: 'cap1', startSec: 1, endSec: 2, text: 'hi', words: [{ text: 'hi', startSec: 1, endSec: 2 }] }); });
  const depth = s.undoStack.length;
  assert.equal(s.nudgeItems([ov, 'cap1'], 1), 2);
  assert.equal(s.nudgeItems([ov], 1), 1);
  assert.equal(s.undoStack.length, depth + 1, 'repeated nudges merge');
  near(s.edl.videoClips.find((c) => c.id === ov).timelineStartSec, 0.08);
  near(s.edl.captions[0].words[0].startSec, 1.04);
  assert.equal(s.nudgeItems([ov], -100), 1);
  assert.equal(s.edl.videoClips.find((c) => c.id === ov).timelineStartSec, 0, 'never before 0');
}

// --- split all tracks at once, one undo
{
  const s = new EdlStore();
  s.addMediaToTimeline(media('a', 10), 'V1');
  s.addMediaToTimeline(media('b', 10), 'V2');
  s.addMediaToTimeline(media('m', 10, 'audio'), 'A3');
  s.edl.tracks.V2.locked = true;
  const ids = s.splitAllAt(5);
  assert.equal(ids.length, 2, 'locked V2 skipped');
  assert.equal(s.edl.videoClips.length + s.edl.audioClips.length, 5);
  s.undo();
  assert.equal(s.edl.videoClips.length + s.edl.audioClips.length, 3);
}

// --- 100 undo steps of a big project stay cheap (peaks shared, not copied)
{
  const s = new EdlStore();
  for (let i = 0; i < 60; i++) s.addMediaToTimeline(media(`m${i}`, 10), i % 2 ? 'V1' : 'A3');
  const t0 = performance.now();
  for (let i = 0; i < 100; i++) s.commit((d) => { d.colorAdjust.contrast = 1 + i / 1000; }, { reason: `x${i}` });
  const ms = performance.now() - t0;
  assert.ok(ms < 1500, `100 commits took ${ms.toFixed(0)} ms`);
  assert.equal(s.undoStack[50].videoClips[0].peaks, s.edl.videoClips[0].peaks);
}

console.log('desktop edit engine: all checks passed');
