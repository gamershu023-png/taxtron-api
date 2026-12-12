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
  assert.equal(p.video.length, 1);
  assert.equal(p.version, 'belvoid-edit-ops/1');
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
  assert.ok(p.steps[0].text.length > 3 && !/^Step/.test(p.steps[0].text), p.steps[0].text);
  assert.ok(p.steps.every((s) => s.enabled));
  assert.equal(p.steps[2].op, null);
  assert.deepEqual(C.normalizePlan(null).steps, []);
}

const plan = (steps, extra = {}) => C.normalizePlan({ title: 'Test', steps, ...extra });

// --- checkPlan: Edit Ops v1 preview on a copy; red removed / gold added
{
  const { s, pool } = project();
  const before = JSON.stringify(s.edl);
  const p = plan([
    { id: 'cut', text: 'Cut the pause', op: { op: 'cut_range', startSec: 2.6, endSec: 5.9 } },
    { id: 'fill', text: 'Remove um and uh', op: { op: 'remove_fillers' } },
    { id: 'caps', text: 'Captions', op: { op: 'add_captions', style: 'pop' } },
    { id: 'title', text: 'Title', op: { op: 'add_title', type: 'intro', text: 'My talk', atSec: 0 } },
    { id: 'look', text: 'Look', op: { op: 'set_look', lookId: 'clean_bright' } }
  ]);
  const c = C.checkPlan(s.edl, p, { media: pool });
  assert.equal(c.ok, true, JSON.stringify(c.planErrors));
  assert.deepEqual(c.stepErrors, {});
  assert.equal(JSON.stringify(s.edl), before, 'the real project is untouched');
  const d = c.diff;
  assert.ok(d.removedSec > 3.3 && d.removedSec < 4.5, `removed ${d.removedSec}`);
  assert.ok(d.removed.some((r) => r.track === 'V1' && Math.abs(r.tlStart - 2.6) < 0.1), 'red stripe at the pause');
  assert.ok(c.result.motionGraphics.some((g) => d.addedIds.includes(g.id) && g.text === 'My talk'), 'title is gold');
  assert.ok(c.result.captions.length > 0 && c.result.captions.every((x) => d.addedIds.includes(x.id)), 'captions are gold');
  assert.ok(d.changes.includes('New colour look'), d.changes.join());
  for (const id of d.addedIds) assert.ok(!c.result.videoClips.some((v) => v.id === id), 'split pieces are not gold');
  assert.equal(c.needsConfirm, false);
  const capText = c.result.captions.map((x) => x.text).join(' ').toLowerCase();
  assert.ok(!/\bum\b|\buh\b/.test(capText), capText);
  // only ticked steps run
  p.steps.find((x) => x.id === 'title').enabled = false;
  const c2 = C.checkPlan(s.edl, p, { media: pool });
  assert.equal(c2.result.motionGraphics.length, 0);
  assert.equal(c2.editPlan.steps.length, 4);
}

// --- a bad step is marked and left out; the rest still previews
{
  const { s, pool } = project();
  const c = C.checkPlan(s.edl, plan([
    { id: 'ok', op: { op: 'cut_range', startSec: 2.6, endSec: 5.9 } },
    { id: 'ghost', op: { op: 'set_speed', clipId: 'nope', speed: 2 } },
    { id: 'exp', op: { op: 'export' } }
  ]), { media: pool });
  assert.equal(c.ok, true);
  assert.ok(c.stepErrors.ghost && c.stepErrors.exp, JSON.stringify(c.stepErrors));
  assert.deepEqual(c.editPlan.steps.map((x) => x.id), ['ok']);
  const none = C.checkPlan(s.edl, plan([{ id: 'exp', op: { op: 'export' } }]), { media: pool });
  assert.equal(none.ok, false);
}

// --- the 40% guard: preview still works, Apply needs the user's yes
{
  const { s, pool } = project();
  const p = plan([{ id: 'keep', op: { op: 'keep_ranges', ranges: [[0, 5]] } }]);
  const c = C.checkPlan(s.edl, p, { media: pool });
  assert.equal(c.ok, true);
  assert.equal(c.needsConfirm, true);
  assert.equal(c.editPlan.allowLargeRemoval, false);
  near(c.diff.afterSec, 5);
  assert.ok(c.diff.removedFraction > C.REMOVAL_GUARD);
  const store = new EdlStore();
  store.edl = cloneEdlForHistory(s.edl);
  assert.equal(store.applyEditPlan(c.editPlan, { media: pool }).ok, false, 'blocked without a yes');
  const yes = C.checkPlan(s.edl, p, { media: pool }, { allowLargeRemoval: true });
  assert.equal(store.applyEditPlan(yes.editPlan, { media: pool }).ok, true, 'applies after a yes');
  near(store.getTotalDuration(), 5);
  // the server can say the user asked for it in words
  assert.equal(C.normalizePlan({ steps: [], allowLargeRemoval: true }).allowLargeRemoval, true);
}

// --- make_variants: separate videos for the results shelf, main edit unchanged
{
  const { s, pool } = project();
  const c = C.checkPlan(s.edl, plan([{ id: 'v', op: { op: 'make_variants', variants: [{ name: 'Short 1', ranges: [[0, 3]] }, { name: 'Short 2', ranges: [[5, 8]] }] } }]), { media: pool });
  assert.equal(c.ok, true, JSON.stringify(c.planErrors));
  assert.equal(c.variants.length, 2);
  assert.equal(c.variants[1].name, 'Short 2');
  near(c.variants[1].startSec, 5);
  near(c.variants[1].durationSec, 3);
  near(c.diff.afterSec, 20);
}

// --- Apply through the store = ONE Undo step
{
  const { s, pool } = project();
  s.commit((d) => {
    d.projectTitle = 'Mine';
  });
  const undoDepth = s.undoStack.length;
  const before = JSON.stringify(s.edl);
  const c = C.checkPlan(s.edl, plan([{ id: 'a', op: { op: 'cut_range', startSec: 2.6, endSec: 5.9 } }, { id: 'b', op: { op: 'add_captions' } }]), { media: pool });
  const out = s.applyEditPlan(c.editPlan, { media: pool });
  assert.equal(out.ok, true);
  assert.equal(s.undoStack.length, undoDepth + 1);
  assert.ok(s.edl.captions.length > 0);
  s.undo();
  assert.equal(JSON.stringify(s.edl), before, 'one Undo restores everything');
}

// --- Belvoid Library in Copilot: search_library look tool + add_sticker {libraryId}
{
  await import(D + 'content-core.js');
  const CC = globalThis.BelvoidContentCore;
  const { s, pool } = project();
  // No app search given: the starter catalogue answers (offline-safe).
  const r = await C.runLookTool('search_library', { q: 'name lower third', kind: 'lower_third' }, { edl: s.edl, mediaPool: pool, transcripts: {} });
  assert.ok(r.items.length > 0 && r.items.every((i) => i.kind === 'lower_third'), 'starter lower thirds found');
  assert.ok(r.items[0].libraryId.startsWith('starter_') && Array.isArray(r.items[0].fields));
  // The app's search wins when it has results; Pro items never reach Copilot from the panel.
  const fake = [{ id: 'lib_x', kind: 'sticker', title: 'Subscribe button', spec: { ...CC.starterCatalog()[0].spec, title: 'Subscribe button' } }];
  const r2 = await C.runLookTool('search_library', { q: 'subscribe' }, { edl: s.edl, mediaPool: pool, transcripts: {}, searchLibrary: async () => fake });
  assert.equal(r2.items[0].libraryId, 'lib_x');
  // add_sticker with a libraryId is a valid step; once resolved the clip carries the spec (exact preview).
  const item = CC.starterCatalog().find((i) => i.kind === 'lower_third');
  const plan = { version: 'belvoid-edit-ops/1', steps: [{ id: 's1', op: 'add_sticker', args: { atSec: 1, libraryId: item.id, values: { name: 'Aman' } } }] };
  const Ops = await import(D + 'edit-ops.js');
  const v = Ops.validatePlan(s.edl, plan, { media: pool, allowUnresolved: true });
  assert.ok(!v.errors.some((e) => e.code === 'MISSING_ARG'), JSON.stringify(v.errors));
  const bad = Ops.validatePlan(s.edl, { version: 'belvoid-edit-ops/1', steps: [{ id: 's1', op: 'add_sticker', args: { atSec: 1 } }] }, { media: pool });
  assert.ok(bad.errors.some((e) => e.code === 'MISSING_ARG'));
  pool.set('libimg', { id: 'libimg', kind: 'image', name: 'lt.png', sourcePath: '/lt.png', durationSec: item.spec.dur, durationProbed: true, hasAudio: false, library: { id: item.id, title: item.spec.title, spec: item.spec, values: { name: 'Aman' }, crop: null } });
  const resolved = { version: 'belvoid-edit-ops/1', steps: [{ id: 's1', op: 'add_sticker', args: { atSec: 1, libraryId: item.id, mediaId: 'libimg', durationSec: item.spec.dur, scale: 0.9, posY: 360 } }] };
  const out = s.applyEditPlan(resolved, { media: pool });
  assert.equal(out.ok, true, JSON.stringify(out.errors || out));
  const clip = s.edl.videoClips.find((c) => c.mediaId === 'libimg');
  assert.ok(clip && clip.track !== 'V1' && clip.libAsset && clip.libAsset.values.name === 'Aman' && clip.scale === 0.9 && clip.posY === 360 && clip.fitMode === 'fit');
}

console.log('desktop-copilot: all tests passed');
