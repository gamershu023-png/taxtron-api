// node tests/autopilot.test.mjs — Autopilot goals build valid Edit Ops plans that apply in one
// Undo, B-roll moments and media picking are sensible, the quality report finds real problems and
// its one-click fixes work, and the shared files have exact desktop copies.
import assert from "node:assert/strict";
import fs from "node:fs";

const root = new URL("../", import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), "utf8").replace(/\r\n/g, "\n");
await import(new URL("edit/belvoid-recipes.js", root).href);
await import(new URL("edit/media-finder-core.js", root).href);
await import(new URL("edit/autopilot-core.js", root).href);
const Ops = await import(new URL("edit/edit-ops.js", root).href);
const { EdlStore, normalizeEdl } = await import(new URL("desktop/edl-store.js", root).href);
const { toEditPlan } = await import(new URL("desktop/copilot-core.js", root).href);
const AP = globalThis.BelvoidAutopilot;
const MF = globalThis.BelvoidMediaFinder;

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  ok  ${name}`);
  } catch (err) {
    console.error(`FAIL  ${name}\n${err?.stack || err}`);
    process.exitCode = 1;
  }
}

// A 150 s 16:9 talking-head with a transcript: a sentence every ~5 s, fillers and pauses.
const SENTENCES = [
  "Hello friends today I will show you how to save money.",
  "um First open a savings account in your bank.",
  "Then track every rupee you spend on food and coffee.",
  "Mumbai street food is tasty but it adds up fast.",
  "uh Second invest a little every month in gold.",
  "My family started with a small amount.",
  "Third keep a phone budget app on your mobile.",
  "Travel by train instead of a flight when you can.",
  "That is all for today.",
  "Follow for more money tips."
];
function words150(len = 150) {
  const out = [];
  let t = 0.3;
  SENTENCES.forEach((s, i) => {
    for (const w of s.split(" ")) {
      out.push({ t: w, s: Number(t.toFixed(2)), e: Number((t + 0.32).toFixed(2)) });
      t += 0.38;
    }
    t += i % 3 === 0 ? 1.4 : 0.5; // some long pauses
  });
  // stretch to 150 s with more talk
  let k = 0;
  while (t < len - 2) {
    const s = SENTENCES[k++ % SENTENCES.length];
    for (const w of s.split(" ")) {
      if (t > len - 2) break;
      out.push({ t: w, s: Number(t.toFixed(2)), e: Number((t + 0.32).toFixed(2)) });
      t += 0.38;
    }
    t += 0.9;
  }
  return out;
}
function project(len = 150) {
  const words = words150(len);
  const edl = normalizeEdl({
    aspectRatio: "16:9",
    videoClips: [{ id: "A", mediaId: "a", name: "talk.mp4", track: "V1", startSec: 0, endSec: len, timelineStartSec: 0, speed: 1, hasAudio: true }],
    audioClips: [],
    transcripts: { a: { words } }
  });
  const tl = words.map((w) => ({ t: w.t, ts: w.s, te: w.e }));
  return { edl, words: tl, durationSec: len };
}
const media = { a: { id: "a", kind: "video", durationSec: 420, width: 1920, height: 1080, hasAudio: true } };
let mediaN = 0;
/** Pretend the app downloaded web media: resolve every media step to a fresh media id. */
function resolveSteps(steps) {
  const m = { ...media };
  const out = steps.map((s) => {
    if (!["add_broll", "add_music", "add_sticker", "add_voiceover_tts"].includes(s.op.op) || s.op.mediaId) return s;
    const id = `web${++mediaN}`;
    m[id] = s.op.op === "add_music" ? { id, kind: "audio", durationSec: 200, hasAudio: true } : { id, kind: "image", durationSec: 4, width: 1080, height: 1920 };
    return { ...s, op: { ...s.op, mediaId: id } };
  });
  return { steps: out, media: m };
}

console.log("autopilot");

test("shared files have exact desktop copies and are listed in sync-shared", () => {
  for (const f of ["media-finder-core.js", "autopilot-core.js"]) {
    assert.equal(read(`desktop/${f}`), read(`edit/${f}`), `desktop/${f} differs: run node scripts/sync-shared.mjs`);
    assert.ok(read("scripts/sync-shared.mjs").includes(`"${f}"`));
    assert.ok(!/\bdocument\.|__TAURI__|\bfetch\(/.test(read(`edit/${f}`)), `${f} is pure`);
  }
});

test("Short from a 150 s wide video: best part, tighten, 9:16, captions in safe zone, hook, B-roll, music, loudness", () => {
  const p = project();
  const plan = AP.buildPlan("short", p, { topic: "3 money tips" });
  assert.equal(plan.ok, true);
  const ops = plan.steps.map((s) => s.op.op);
  for (const op of ["keep_ranges", "remove_fillers", "remove_pauses", "reframe", "add_captions", "set_caption_style", "add_title", "add_broll", "add_music", "set_audio", "set_look"]) assert.ok(ops.includes(op), `has ${op}`);
  const keep = plan.steps.find((s) => s.op.op === "keep_ranges").op.ranges[0];
  assert.ok(keep[1] - keep[0] <= 58 && keep[1] - keep[0] >= 20, `kept ${keep}`);
  const cs = plan.steps.find((s) => s.op.op === "set_caption_style").op;
  assert.ok(cs.yPct <= 72 && cs.yPct >= 15, "captions above the app's buttons");
  const hook = plan.steps.find((s) => s.op.op === "add_title" && s.op.type === "callout");
  assert.equal(hook.op.text, "3 money tips");
  assert.ok(hook.op.atSec < 3);
  const brolls = plan.steps.filter((s) => s.op.op === "add_broll");
  assert.ok(brolls.length >= 1 && brolls.length <= 5);
  for (const b of brolls) {
    assert.ok(b.op.atSec >= keep[0] + 3 && b.op.atSec + b.op.durationSec <= keep[1], "B-roll inside the kept part, not over the hook");
    assert.ok(b.op.query, "has search words");
  }
  assert.equal(plan.steps.find((s) => s.op.op === "set_audio").op.targetLufs, -14);
  assert.equal(plan.needs.web, true);
  for (const s of plan.steps) assert.ok(s.text && s.reason !== undefined && s.enabled, "every step explains itself");
});

test("the Short plan validates, previews and applies as ONE Undo once media is resolved", () => {
  const p = project();
  const plan = AP.buildPlan("short", p, {});
  const r = resolveSteps(plan.steps);
  const ctx = { media: r.media, transcripts: p.edl.transcripts };
  const editPlan = toEditPlan({ ...plan, steps: r.steps }, { allowLargeRemoval: true });
  const v = Ops.validatePlan(p.edl, editPlan, ctx);
  assert.deepEqual(v.errors, [], JSON.stringify(v.errors));
  const store = new EdlStore();
  store.edl = normalizeEdl(p.edl);
  const before = JSON.stringify(store.edl);
  const out = store.applyEditPlan(editPlan, ctx);
  assert.equal(out.ok, true, JSON.stringify(out.validation?.errors));
  const e = store.edl;
  assert.equal(e.aspectRatio, "9:16");
  assert.ok(e.captions.length > 5);
  assert.ok(e.videoClips.some((c) => c.track === "V2"), "B-roll placed on V2");
  assert.ok(e.audioClips.some((c) => c.track === "A3"), "music on A3");
  const end = Ops.videoDuration(e);
  assert.ok(end < 60, `short is ${end}s`);
  const musicClip = e.audioClips.find((c) => c.track === "A3");
  assert.ok(musicClip.timelineStartSec + (musicClip.endSec - musicClip.startSec) <= end + 0.05, "music trimmed to the end");
  store.undo();
  assert.equal(JSON.stringify(store.edl), before, "one Undo takes it all back");
});

test("YouTube goal keeps the length, stays 16:9, adds chapters and an end card", () => {
  const p = project(420);
  const plan = AP.buildPlan("youtube", p, {});
  const ops = plan.steps.map((s) => s.op.op);
  assert.ok(!ops.includes("keep_ranges"));
  assert.ok(!ops.includes("reframe"));
  assert.ok(ops.includes("add_chapters"));
  assert.ok(plan.steps.some((s) => s.op.op === "add_title" && s.op.type === "endcard"));
  const r = resolveSteps(plan.steps);
  const v = Ops.validatePlan(p.edl, toEditPlan({ ...plan, steps: r.steps }, { allowLargeRemoval: true }), { media: r.media, transcripts: p.edl.transcripts });
  assert.deepEqual(v.errors, []);
});

test("Ad goal: <= 30 s, CTA end card from the user", () => {
  const plan = AP.buildPlan("ad", project(), { cta: "Order on WhatsApp" });
  const keep = plan.steps.find((s) => s.op.op === "keep_ranges").op.ranges[0];
  assert.ok(keep[1] - keep[0] <= 28);
  assert.equal(plan.steps.find((s) => s.op.type === "endcard").op.text, "Order on WhatsApp");
});

test("Festival goal works without a clip and uses the shared festival template", () => {
  const plan = AP.buildPlan("festival", { edl: normalizeEdl({ aspectRatio: "9:16", videoClips: [], audioClips: [] }) }, { festival: "diwali", shop: "Sharma Sweets", discount: "20" });
  assert.equal(plan.ok, true);
  const ops = plan.steps.map((s) => s.op.op);
  assert.ok(ops.includes("apply_template"));
  assert.ok(ops.includes("add_music"));
  assert.ok(!ops.includes("add_voiceover_tts"), "voice is a separate paid step");
  assert.ok(!plan.steps.find((s) => s.op.op === "add_music").op.path, "no CLI file path in the app");
});

test("no video: friendly error; no transcript: still a plan, with a tip", () => {
  assert.match(AP.buildPlan("short", { edl: normalizeEdl({ videoClips: [] }) }).error, /Add your video/);
  const p = project();
  const plan = AP.buildPlan("short", { edl: p.edl, words: [], durationSec: 150 }, {});
  assert.equal(plan.ok, true);
  assert.ok(plan.warnings.some((w) => /transcript/i.test(w)));
  assert.equal(plan.needs.transcript, true);
  assert.ok(!plan.steps.some((s) => s.op.op === "add_captions"));
});

test("price first: transcript minutes only, the rest free", () => {
  assert.equal(AP.estimate("short", { hasTranscript: false, transcriptMinutes: 2.5 }).credits, 3);
  assert.equal(AP.estimate("short", { hasTranscript: true, transcriptMinutes: 2.5 }).credits, 0);
  assert.equal(AP.estimate("festival", { hasTranscript: false, transcriptMinutes: 0 }).credits, 0);
  assert.match(AP.estimate("short", { hasTranscript: true }).text, /^Free/);
});

console.log("media finder core");

test("brollMoments: skips the hook and the end, spaced out, concrete words", () => {
  const p = project();
  const ms = MF.brollMoments(p.words, { durationSec: 150, maxCount: 4, everySec: 9 });
  assert.ok(ms.length >= 3);
  for (let i = 1; i < ms.length; i++) assert.ok(ms[i].atSec - ms[i - 1].atSec >= 9);
  assert.ok(ms[0].atSec >= 3.3);
  const qs = ms.map((m) => m.query).join(" | ");
  assert.ok(/money|rupee|food|coffee|gold|mumbai|train|flight|phone|mobile|bank|family/.test(qs), qs);
  assert.ok(!/\b(the|and|um|uh|today)\b/.test(qs), qs);
  // Hindi in Devanagari: hand the sentence to the server for keywords.
  const hi = "दोस्तों आज हम मुंबई की सड़कों पर खाना खाएंगे".split(" ").map((t, i) => ({ t, ts: 5 + i * 0.4, te: 5.3 + i * 0.4 }));
  const m2 = MF.brollMoments([{ t: "Hi", ts: 0, te: 0.3 }, ...hi, { t: "end", ts: 20, te: 20.3 }], { durationSec: 21 });
  assert.equal(m2.length, 1);
  assert.equal(m2[0].query, "");
  assert.match(m2[0].scene, /मुंबई/);
});

test("pickBest: shape, size, length and avoid list", () => {
  const res = [
    { id: "wide", kind: "image", downloadUrl: "https://x/1", width: 1920, height: 1080 },
    { id: "tall", kind: "image", downloadUrl: "https://x/2", width: 1080, height: 1920, license: { attributionRequired: false } },
    { id: "tiny", kind: "image", downloadUrl: "https://x/3", width: 300, height: 500 }
  ];
  assert.equal(MF.pickBest(res, { kind: "image", aspect: "9:16" }).id, "tall");
  assert.equal(MF.pickBest(res, { kind: "image", aspect: "16:9" }).id, "wide");
  assert.equal(MF.pickBest(res, { kind: "image", aspect: "9:16", avoidIds: ["tall"] }).id, "wide");
  const songs = [
    { id: "short", kind: "audio", downloadUrl: "https://x/a", durationSec: 25 },
    { id: "long", kind: "audio", downloadUrl: "https://x/b", durationSec: 140 }
  ];
  assert.equal(MF.pickBest(songs, { kind: "audio", minSec: 60 }).id, "long");
  assert.equal(MF.pickBest([], { kind: "image" }), null);
});

test("credits: kept per media, only for media still used, copyable text", () => {
  const edl = { videoClips: [{ mediaId: "m1" }], audioClips: [{ mediaId: "m3" }], webCredits: [] };
  MF.addCredit(edl, { id: "ov-1", kind: "image", title: "Lamps", creator: "Meera", sourceLabel: "Openverse / flickr", sourcePageUrl: "https://flickr.com/p/1", license: { code: "by", name: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/", attributionRequired: true }, credit: "Photo by Meera on Openverse / flickr (CC BY 2.0)" }, "m1");
  MF.addCredit(edl, { id: "px", kind: "image", title: "Gone", credit: "Photo by X on Pexels", license: { attributionRequired: false } }, "m2");
  MF.addCredit(edl, { id: "au", kind: "audio", title: "Song", credit: "Music by Kid on Openverse", license: { attributionRequired: true, url: "https://cc/by3" } }, "m3");
  const text = MF.creditsText(edl);
  assert.match(text, /^Credits:\n/);
  assert.match(text, /Photo by Meera.*flickr\.com\/p\/1.*licenses\/by\/2\.0/);
  assert.ok(!text.includes("Pexels"), "unused media left out");
  assert.equal(MF.needsCredit(edl).length, 2);
  assert.equal(MF.musicQuery("festive"), "festive celebration indian");
  assert.equal(MF.orientationForAspect("9:16"), "portrait");
});

console.log("quality report");

test("finds real problems on a raw project and every fix works in one go", () => {
  const p = project();
  const edl = normalizeEdl({ ...p.edl, captions: [{ id: "c1", startSec: 5, endSec: 5.2, text: "this caption is far too long to read in a fifth of a second on a phone" }], targetLufs: -23, enableLoudnorm: false, captionStyle: { yPct: 90, fontSize: 40 } });
  edl.audioClips.push({ id: "M", mediaId: "song", track: "A3", role: "music", startSec: 0, endSec: 150, timelineStartSec: 0, speed: 1, gainDb: -2 });
  const rep = AP.qualityReport(edl, { goal: "short", hasTranscript: true });
  const bad = Object.fromEntries(rep.filter((r) => !r.ok).map((r) => [r.id, r]));
  for (const id of ["shape", "length", "hook", "readable", "safe-captions", "loudness", "music"]) assert.ok(bad[id], `flags ${id}`);
  assert.ok(AP.score(rep) < 50);
  // Apply every fix as one plan.
  const steps = rep.filter((r) => r.fix).flatMap((r) => r.fix);
  const store = new EdlStore();
  store.edl = edl;
  const m = { ...media, song: { id: "song", kind: "audio", durationSec: 200, hasAudio: true } };
  const out = store.applyEditPlan(toEditPlan({ steps }, { allowLargeRemoval: true }), { media: m, transcripts: edl.transcripts });
  assert.equal(out.ok, true, JSON.stringify(out.validation?.errors));
  const after = AP.qualityReport(store.edl, { goal: "short", hasTranscript: true });
  const still = after.filter((r) => !r.ok).map((r) => r.id);
  for (const id of ["shape", "hook", "readable", "safe-captions", "loudness", "music"]) assert.ok(!still.includes(id), `${id} fixed (still: ${still})`);
  assert.ok(AP.score(after) > AP.score(rep));
});

test("a finished Autopilot Short scores high", () => {
  const p = project();
  const plan = AP.buildPlan("short", p, { topic: "3 money tips" });
  const r = resolveSteps(plan.steps);
  const store = new EdlStore();
  store.edl = normalizeEdl(p.edl);
  store.applyEditPlan(toEditPlan({ ...plan, steps: r.steps }, { allowLargeRemoval: true }), { media: r.media, transcripts: p.edl.transcripts });
  const rep = AP.qualityReport(store.edl, { goal: "short", hasTranscript: true, media: r.media });
  const fails = rep.filter((x) => !x.ok && x.level !== "tip").map((x) => `${x.id}: ${x.title} ${x.detail}`);
  assert.deepEqual(fails, []);
  assert.ok(AP.score(rep) >= 90, `score ${AP.score(rep)}`);
});

// 2.15.0 quality pass on realistic talks (Hinglish recipe, travel vlog, shop ad).
const talkWords = (sentences) => {
  const out = [];
  let t = 0.4;
  for (const sen of sentences) {
    for (const w of sen.split(/\s+/)) {
      const d = Math.max(0.15, w.length / 12 + 0.1);
      out.push({ t: w, ts: Math.round(t * 100) / 100, te: Math.round((t + d) * 100) / 100 });
      t += d + 0.13;
    }
    t += 0.6;
  }
  return out;
};
test("hook titles skip greetings and lead-ins and pick the line that makes people stay", () => {
  const h1 = AP.hookText(talkWords(["Hey guys kya haal hai", "Toh aaj main aapko bataunga ki 500 rupaye mein ghar pe pizza kaise banaye.", "Pehle aata lo."]), 0, "");
  assert.equal(h1, "500 rupaye mein ghar pe pizza kaise banaye");
  const h2 = AP.hookText(talkWords(["So um basically today we are going to Goa.", "Okay so like the flight was at 6 am.", "Did you know Goa has over 40 beaches?"]), 0, "");
  assert.equal(h2, "Did you know Goa has over 40 beaches?");
  const h3 = AP.hookText(talkWords(["Namaste ji main Sharma Sweets se bol raha hoon.", "Is Diwali humare kaju katli pe 20 percent off hai."]), 0, "");
  assert.match(h3, /^Diwali .*…$/);
  assert.ok(h3.length <= 42);
  assert.equal(AP.hookText(talkWords(["Hello friends", "namaste"]), 0, ""), "");
  assert.equal(AP.hookText([], 0, "Paisa kaise bachaye"), "Paisa kaise bachaye");
});
test("B-roll searches from Hinglish talk are real pictures, not verbs", () => {
  const words = talkWords(["Hey guys kya haal hai", "Toh aaj main aapko bataunga ki 500 rupaye mein ghar pe pizza kaise banaye.", "Pehle aata lo aur thoda paani daalo.", "Matlab dough soft hona chahiye.", "Ab isko 20 minute rest karne do.", "Phir tomato sauce lagao aur cheese daalo.", "Tawa pe dhakkan rakh ke 10 minute pakao.", "Bas ho gaya aapka pizza.", "Comment karke batao kaisa laga."]);
  const ms = MF.brollMoments(words, { maxCount: 5, everySec: 6 });
  const qs = ms.map((m) => m.query).join(" | ");
  assert.ok(ms.length >= 2, qs);
  for (const bad of ["bataunga", "rupaye", "chahiye", "minute", "daalo", "pakao", "rest"]) assert.ok(!qs.includes(bad), `"${bad}" in ${qs}`);
  assert.ok(/flour|water|cooking|tomato|pizza/.test(qs), qs);
});

console.log(`\n${passed} autopilot checks passed`);
