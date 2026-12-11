// Run: node tests/desktop-copilot.test.mjs
// Copilot panel core: estimate before spending, look tools, plan normalising, fallback Edit Ops,
// preview diff (red removed / gold added), the 40% removal guard, and Apply = one Undo.
import assert from 'node:assert/strict';
const D = new URL('../desktop/', import.meta.url).href;
const { EdlStore, cloneEdlForHistory } = await import(D + 'edl-store.js');
const C = await import(D + 'copilot-core.js');

const near = (a, b, eps = 0.02) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);
const media = (id, d = 20) => ({ id, kind: 'video', name: `${id}.mp4`, sourcePath: `/${id}`, durationSec: d, durationProbed: true, hasAudio: true, peaks: new Array(2000).fill(0.5) });

function project() {
  const s = new EdlStore();
  const m = media('talk', 20);
  s.addMediaToTimeline(m, 'V1');
  // "hello um this is uh a test ... (long pause) ... and the end"
  const words = [
    ['hello', 0.2, 0.6], ['um', 0.7, 0.95], ['this', 1.0, 1.3], ['is', 1.35, 1.5], ['uh', 1.6, 1.85], ['a', 1.9, 2.0], ['test', 2.05, 2.5],
    ['and', 6.0, 6.3], ['the', 6.35, 6.5], ['end', 6.55, 7.0]
  ].map(([t, s0, e]) => ({ t, s: s0, e }));
  s.commit((d) => {
    d.transcripts = { talk: { version: 1, words } };
  }, { skipUndo: true });
  const pool = new Map([['talk', m]]);
  return { s, pool };
}

// --- estimate: shown before anything is spent
{
  const e = C.estimateCredits({ mode: 'plan', transcriptMinutes: 3, firstPlanFree: false });
  assert.equal(e.credits, 23);
  assert.match(e.text, /About 23 credits/);
  const free = C.estimateCredits({ mode: 'plan', transcriptMinutes: 0, firstPlanFree: true });
  assert.equal(free.credits, 0);
  assert.match(free.text, /first plan is free/);
  const quick = C.estimateCredits({ mode: 'quick' });
  assert.equal(quick.credits, 0);
  const pro = C.estimateCredits({ mode: 'pro', server: { credits: 60, free: false } });
  assert.equal(pro.credits, 60);
  assert.equal(C.guessMode('captions yellow'), 'quick');
  assert.equal(C.guessMode('cut the last 5 seconds'), 'quick');
  assert.equal(C.guessMode('make 3 Shorts from this podcast with Hinglish captions'), 'plan');
  assert.equal(C.guessMode('anything', { pro: true }), 'pro');
  assert.equal(C.RECIPES.length, 4);
}

// --- transcript minutes needed only for un-transcribed speech
{
  const { s, pool } = project();
  assert.equal(C.transcriptMinutesNeeded(s.edl, pool, s.edl.transcripts), 0);
  assert.equal(C.transcriptMinutesNeeded(s.edl, pool, {}), 1);
}

// --- look tools
{
  const { s, pool } = project();
  const ctx = { edl: s.edl, mediaPool: pool, transcripts: s.edl.transcripts, templateData: { TEMPLATES: [{ id: 'diwali', name: 'Diwali Sale', category: 'festival', fields: [{ key: 'offer' }] }] }, stickers: [{ id: 'like', label: 'Like', group: 'buttons' }] };
  const p = await C.runLookTool('get_project', {}, ctx);
  assert.equal(p.videoClips.length, 1);
  assert.equal(p.media[0].transcribed, true);
  near(p.durationSec, 20);
  const tr = await C.runLookTool('get_transcript', {}, ctx);
  assert.equal(tr.words, 10);
  assert.match(tr.text, /\[0\.20\] hello um/);
  const sil = await C.runLookTool('find_silences', { minSec: 1 }, ctx);
  assert.ok(sil.silences.some((r) => Math.abs(r.startSec - 2.5) < 0.01 && Math.abs(r.endSec - 6.0) < 0.01), 'pause between test and and');
  assert.equal((await C.runLookTool('list_templates', { category: 'festival' }, ctx)).templates[0].id, 'diwali');
  assert.ok((await C.runLookTool('list_looks', {}, ctx)).looks.length >= 5);
  assert.equal((await C.runLookTool('list_stickers', {}, ctx)).stickers[0].id, 'like');
  await assert.rejects(C.runLookTool('format_disk', {}, ctx), /Unknown tool/);
  await assert.rejects(C.runLookTool('get_media_info', { mediaId: 'nope' }, ctx), /No media/);
}

// --- plans are normalised (ids, text from op, all ticked)
{
  const p = C.normalizePlan({ title: 'Clean up', steps: [{ op: { op: 'cut_range', startSec: 2.5, endSec: 6 } }, { text: 'Add captions', reason: 'Most people watch muted', op: { op: 'add_captions', style: 'pop' } }, { text: 'no op' }] });
  assert.equal(p.steps.length, 3);
  assert.equal(p.steps[0].id, 's1');
  assert.match(p.steps[0].text, /Cut 0:02.5 to 0:06.0/);
  assert.ok(p.steps.every((s) => s.enabled));
  assert.equal(p.steps[2].op, null);
  assert.deepEqual(C.normalizePlan(null).steps, []);
}

// --- fallback ops run on a copy and the diff shows red removed / gold added
{
  const { s } = project();
  const before = cloneEdlForHistory(s.edl);
  const ops = [
    { op: 'cut_range', startSec: 2.5, endSec: 6.0 },
    { op: 'remove_fillers' },
    { op: 'add_captions', style: 'pop' },
    { op: 'add_title', text: 'My talk', atSec: 0 },
    { op: 'set_look', look: 'clean_bright' }
  ];
  assert.ok(C.validateOpsFallback(s.edl, ops).ok);
  const { edl: after, errors } = C.applyOpsFallback(s.edl, ops, { transcripts: s.edl.transcripts });
  assert.deepEqual(errors, []);
  assert.equal(JSON.stringify(s.edl), JSON.stringify(before), 'the real project is untouched');
  const d = C.diffEdl(before, after);
  assert.ok(d.removedSec > 3.5 && d.removedSec < 4.5, `removed ${d.removedSec}`);
  assert.ok(d.removed.some((r) => r.track === 'V1' && Math.abs(r.tlStart - 2.5) < 0.1), 'red stripe at the pause');
  assert.ok(d.addedIds.length >= 2, 'captions + title are gold');
  assert.ok(after.motionGraphics.some((g) => d.addedIds.includes(g.id) && g.text === 'My talk'));
  assert.ok(d.changes.includes('New colour look'));
  assert.ok(d.removedFraction < C.REMOVAL_GUARD);
  // split pieces of the original clip are not "added"
  for (const id of d.addedIds) assert.ok(!after.videoClips.some((c) => c.id === id));
  // captions follow the cut words: "um" and "uh" are gone
  const capText = after.captions.map((c) => c.text).join(' ').toLowerCase();
  assert.ok(!/\bum\b|\buh\b/.test(capText), capText);
}

// --- keep_ranges and the 40% guard
{
  const { s } = project();
  const { edl: after } = C.applyOpsFallback(s.edl, [{ op: 'keep_ranges', ranges: [[0, 5]] }], {});
  const d = C.diffEdl(s.edl, after);
  near(d.afterSec, 5);
  assert.ok(d.removedFraction > C.REMOVAL_GUARD, 'guard trips at 75%');
}

// --- validator: locked track, outside the video, unknown op, missing clip
{
  const { s } = project();
  s.commit((d) => {
    d.tracks.V1.locked = true;
  });
  const v = C.validateOpsFallback(s.edl, [{ op: 'cut_range', startSec: 1, endSec: 2 }, { op: 'cut_range', startSec: 30, endSec: 40 }, { op: 'rm_rf' }, { op: 'delete_clip', clipId: 'ghost' }]);
  assert.equal(v.ok, false);
  assert.ok(v.errors.some((e) => /locked/.test(e)));
  assert.ok(v.errors.some((e) => /outside/.test(e)));
  assert.ok(v.errors.some((e) => /doesn't know/.test(e)));
  assert.ok(v.errors.some((e) => /isn't in the project/.test(e)));
}

// --- Apply = one commit = one Undo (same mutator the panel uses)
{
  const { s } = project();
  s.commit((d) => {
    d.projectTitle = 'Mine';
  });
  const undoDepth = s.undoStack.length;
  const before = cloneEdlForHistory(s.edl);
  const { edl: result } = C.applyOpsFallback(s.edl, [{ op: 'cut_range', startSec: 2.5, endSec: 6 }, { op: 'add_captions' }], { transcripts: s.edl.transcripts });
  s.commit((d) => {
    for (const k of Object.keys(d)) delete d[k];
    Object.assign(d, cloneEdlForHistory(result));
  }, { reason: 'copilot-apply' });
  assert.equal(s.undoStack.length, undoDepth + 1);
  assert.ok(s.edl.captions.length > 0);
  s.undo();
  assert.equal(JSON.stringify(s.edl), JSON.stringify(before), 'one Undo restores everything');
}

console.log('desktop-copilot: all tests passed');
