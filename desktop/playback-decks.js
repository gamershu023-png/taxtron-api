/**
 * Belvoid Studio — Playback decks (`desktop/playback-decks.js`)
 *
 * Smooth preview over cuts. The old preview had one <video> per media file, so two clips cut
 * from the same recording (the normal case after a split or Remove Silence) had to seek that one
 * decoder at every cut: a visible stall and an audio gap each time. Pro editors pre-roll the next
 * shot on a second decoder. This module does the same:
 *
 * - every media file gets up to MAX_DECKS decoders ("decks"); deck 0 is the file's normal element
 * - each clip that is playing, or starts within PREROLL_SEC, owns a deck (sticky while it lasts)
 * - a clip that is about to start is parked on its own deck at its first frame, paused and muted,
 *   so the cut is a deck switch, not a seek
 * - the same file on V1 and V2 at once (picture-in-picture of itself) also gets two decks
 *
 * Pure planning lives in `planDecks()` (unit-tested without a DOM); `createDeckPool()` holds the
 * elements.
 */

export const MAX_DECKS = 3;
export const PREROLL_SEC = 1.25;

function clipStart(c) {
  return Number(c.timelineStartSec) || 0;
}

function clipDur(c) {
  return Math.max(0.05, ((Number(c.endSec) || 0) - (Number(c.startSec) || 0)) / Math.max(0.25, Number(c.speed) || 1));
}

/**
 * Decide which clip owns which deck of its media.
 * @param {Array} clips  every timeline clip that plays from a seekable media element
 * @param {number} sec   playhead (timeline seconds)
 * @param {boolean} playing
 * @param {Map<string, Map<number, string>>} prev  previous plan: mediaId -> (deck -> clipId)
 * @returns {{ owners: Map<string, Map<number,string>>, deckOf: Map<string,{mediaId:string,deck:number}>, upcoming: Set<string> }}
 */
export function planDecks(clips, sec, playing, prev = new Map(), { maxDecks = MAX_DECKS, prerollSec = PREROLL_SEC } = {}) {
  const active = [];
  const upcoming = [];
  for (const c of clips) {
    if (!c || !c.mediaId) continue;
    const t0 = clipStart(c);
    if (sec >= t0 && sec < t0 + clipDur(c)) active.push(c);
    else if (playing && t0 > sec && t0 - sec <= prerollSec) upcoming.push(c);
  }
  // Earliest upcoming first, and only the first upcoming clip per media gets a pre-roll deck
  upcoming.sort((a, b) => clipStart(a) - clipStart(b));
  const byMedia = new Map();
  const want = (c, isActive) => {
    if (!byMedia.has(c.mediaId)) byMedia.set(c.mediaId, []);
    byMedia.get(c.mediaId).push({ c, isActive });
  };
  active.forEach((c) => want(c, true));
  const seenUpcoming = new Set();
  for (const c of upcoming) {
    if (seenUpcoming.has(c.mediaId)) continue;
    seenUpcoming.add(c.mediaId);
    want(c, false);
  }

  const owners = new Map();
  const deckOf = new Map();
  const upcomingIds = new Set();
  for (const [mediaId, list] of byMedia) {
    const before = prev.get(mediaId) || new Map();
    const owned = new Map();
    const wantedIds = new Set(list.map((x) => x.c.id));
    // Sticky: a clip keeps the deck it already had
    for (const [deck, clipId] of before) {
      if (wantedIds.has(clipId) && deck < maxDecks) owned.set(deck, clipId);
    }
    const hasDeck = new Set(owned.values());
    // Active clips first, then the pre-roll
    const order = [...list.filter((x) => x.isActive), ...list.filter((x) => !x.isActive)];
    for (const { c, isActive } of order) {
      if (hasDeck.has(c.id)) continue;
      let deck = -1;
      for (let d = 0; d < maxDecks; d++) {
        if (!owned.has(d)) {
          deck = d;
          break;
        }
      }
      if (deck === -1) {
        if (!isActive) continue; // no spare deck for a pre-roll: it will seek on time instead
        deck = 0; // more active copies than decks: share deck 0 (old behaviour)
      } else {
        owned.set(deck, c.id);
      }
      hasDeck.add(c.id);
      deckOf.set(c.id, { mediaId, deck });
    }
    for (const [deck, clipId] of owned) {
      if (!deckOf.has(clipId)) deckOf.set(clipId, { mediaId, deck });
    }
    for (const { c, isActive } of list) if (!isActive && deckOf.has(c.id)) upcomingIds.add(c.id);
    owners.set(mediaId, owned);
  }
  return { owners, deckOf, upcoming: upcomingIds };
}

/**
 * Holds the extra decoder elements. `getPrimary(mediaId)` returns deck 0 (the app's normal
 * element), `createExtra(mediaId)` makes another element for the same media.
 */
export function createDeckPool({ getPrimary, createExtra, dispose }) {
  const extras = new Map(); // mediaId -> Map(deck -> element)
  let plan = { owners: new Map(), deckOf: new Map(), upcoming: new Set() };

  const deckElement = (mediaId, deck) => {
    if (!deck) return getPrimary(mediaId);
    const primary = getPrimary(mediaId);
    if (!primary || (primary.tagName !== "VIDEO" && primary.tagName !== "AUDIO")) return primary;
    if (!extras.has(mediaId)) extras.set(mediaId, new Map());
    const m = extras.get(mediaId);
    if (!m.has(deck)) {
      const el = createExtra(mediaId);
      if (!el) return primary;
      el.muted = true;
      m.set(deck, el);
    }
    return m.get(deck);
  };

  return {
    /** Re-plan decks for this frame. `clips` = clips whose media element can seek (video / audio). */
    update(clips, sec, playing) {
      plan = planDecks(clips, sec, playing, plan.owners);
      return plan;
    },
    /** Element that should play `clip` now. */
    elementFor(clip) {
      if (!clip) return null;
      const slot = plan.deckOf.get(clip.id);
      return deckElement(clip.mediaId, slot ? slot.deck : 0);
    },
    /** Clips parked for an upcoming cut (seek them to their first frame, keep paused & muted). */
    upcomingClips(clips) {
      return clips.filter((c) => plan.upcoming.has(c.id));
    },
    /** Every element of a media file (deck 0 + extras). */
    elementsOf(mediaId) {
      const list = [getPrimary(mediaId)];
      for (const el of extras.get(mediaId)?.values() || []) list.push(el);
      return list.filter(Boolean);
    },
    /** Every extra element, for pausing the ones nobody owns. */
    allExtras() {
      const out = [];
      for (const [mediaId, m] of extras) for (const [deck, el] of m) out.push({ mediaId, deck, el });
      return out;
    },
    isOwned(mediaId, deck) {
      return Boolean(plan.owners.get(mediaId)?.has(deck));
    },
    /** Drop extra decks of one media (proxy swap, media removed) or of all media. */
    release(mediaId = null) {
      for (const [id, m] of extras) {
        if (mediaId && id !== mediaId) continue;
        for (const el of m.values()) dispose(el);
        extras.delete(id);
      }
      if (!mediaId) plan = { owners: new Map(), deckOf: new Map(), upcoming: new Set() };
    }
  };
}
