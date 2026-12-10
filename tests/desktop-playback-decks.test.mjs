// Run: node tests/desktop-playback-decks.test.mjs  (preview deck planner: pre-roll over cuts)
import assert from 'node:assert/strict';
const D = new URL('../desktop/', import.meta.url).href;
const { planDecks, createDeckPool, MAX_DECKS } = await import(D + 'playback-decks.js');

const clip = (id, mediaId, t, start, end, track = 'V1') => ({ id, mediaId, track, timelineStartSec: t, startSec: start, endSec: end, speed: 1 });
// One recording cut into three pieces (after Remove Silence): 0-4 | 6-9 | 12-15 on the timeline back to back
const A = clip('A', 'm', 0, 0, 4);
const B = clip('B', 'm', 4, 6, 9);
const C = clip('C', 'm', 7, 12, 15);
const clips = [A, B, C];

// Paused: only the active clip gets a deck, no pre-roll
let p = planDecks(clips, 1, false);
assert.deepEqual([...p.deckOf.keys()], ['A']);
assert.equal(p.upcoming.size, 0);

// Playing 0.5 s before the cut: B is parked on its own deck
p = planDecks(clips, 3.5, true, p.owners);
assert.equal(p.deckOf.get('A').deck, 0);
assert.equal(p.deckOf.get('B').deck, 1);
assert.ok(p.upcoming.has('B'));

// Across the cut: B keeps deck 1 (no seek), A's deck is free and C pre-rolls onto it
p = planDecks(clips, 4.01, true, p.owners);
assert.equal(p.deckOf.get('B').deck, 1);
assert.ok(!p.deckOf.has('A'));
p = planDecks(clips, 6.2, true, p.owners);
assert.equal(p.deckOf.get('B').deck, 1);
assert.equal(p.deckOf.get('C').deck, 0);
assert.ok(p.upcoming.has('C') && !p.upcoming.has('B'));

// Same media on V1 and V2 at once gets two decks
const P = clip('P', 'm', 0, 20, 30, 'V2');
p = planDecks([A, P], 1, false);
assert.notEqual(p.deckOf.get('A').deck, p.deckOf.get('P').deck);

// More simultaneous copies than decks: extra ones share deck 0, never crash
const many = Array.from({ length: MAX_DECKS + 2 }, (_, i) => clip(`X${i}`, 'm', 0, i, i + 5, `V${i + 1}`));
p = planDecks(many, 1, false);
assert.equal(p.deckOf.size, many.length);
assert.ok([...p.deckOf.values()].every((s) => s.deck < MAX_DECKS));

// Different media are independent
p = planDecks([clip('a', 'm1', 0, 0, 2), clip('b', 'm2', 2, 0, 2)], 1.5, true);
assert.equal(p.deckOf.get('a').deck, 0);
assert.equal(p.deckOf.get('b').deck, 0);

// Pool: deck 0 is the primary element, extras are created once and released
const made = [];
const disposed = [];
const pool = createDeckPool({
  getPrimary: () => ({ tagName: 'VIDEO', name: 'primary' }),
  createExtra: () => { const el = { tagName: 'VIDEO', name: `extra${made.length}` }; made.push(el); return el; },
  dispose: (el) => disposed.push(el)
});
pool.update(clips, 3.5, true);
assert.equal(pool.elementFor(A).name, 'primary');
assert.equal(pool.elementFor(B).name, 'extra0');
assert.equal(pool.elementFor(B).muted, true);
pool.update(clips, 4.5, true);
assert.equal(pool.elementFor(B).name, 'extra0', 'same element after the cut');
assert.equal(made.length, 1);
pool.release('m');
assert.equal(disposed.length, 1);
console.log('desktop playback decks: all checks passed');
