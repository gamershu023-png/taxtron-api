// Web editor Copilot adapter: web edit list <-> Belvoid Edit Ops v1, with the real shared op engine.
// Run: node tests/copilot-web.test.mjs
import assert from "node:assert/strict";
import * as Ops from "../edit/edit-ops.js";
import "../edit/copilot-web-core.js";

const W = globalThis.BelvoidCopilotWebCore;

// Two clips: A (10 s) then B (6 s). Words: A says "hello um world" then a long pause then "this is great";
// B is at audio offset 10.
const clips = [
  { clipId: "A", fileName: "a.mp4", durationSec: 10 },
  { clipId: "B", fileName: "b.mp4", durationSec: 6 }
];
const words = [
  { text: "hello", startSec: 0.2, endSec: 0.6 },
  { text: "um", startSec: 0.7, endSec: 1.0 },
  { text: "world", startSec: 1.1, endSec: 1.5 },
  { text: "this", startSec: 5.0, endSec: 5.3 },
  { text: "is", startSec: 5.35, endSec: 5.5 },
  { text: "great.", startSec: 5.55, endSec: 6.0 },
  { text: "second", startSec: 10.5, endSec: 11.0 },
  { text: "clip", startSec: 11.1, endSec: 11.5 }
];
const offsets = new Map([["A", 0], ["B", 10]]);
const web = {
  projectTitle: "Test",
  colorGrade: "none",
  cuts: [
    { clipId: "A", startSec: 0, endSec: 10, speed: 1, transition: "cut", zoomPunch: true, editedStart: 0 },
    { clipId: "B", startSec: 0, endSec: 6, speed: 1, transition: "dissolve", zoomPunch: false, editedStart: 10 }
  ],
  captions: [{ startSec: 0.2, endSec: 1.5, words: [{ text: "hello", startSec: 0.2, endSec: 0.6 }, { text: "world", startSec: 1.1, endSec: 1.5 }] }],
  overlays: [{ type: "headline_wall", startSec: 12, endSec: 14, title: "Big news", subtitle: "", accentColor: "#38d6c4", userLocked: true }],
  musicTrack: { url: "https://x/m.mp3" }
};
const ctx = { clips, words, offsets, aspect: "9:16" };

// ---- to Edit Ops
const ops = W.toOpsEdl(web, ctx);
assert.equal(ops.videoClips.length, 2);
assert.deepEqual(ops.videoClips.map((c) => [c.id, c.mediaId, c.timelineStartSec, c.transition]), [["v1", "A", 0, "cut"], ["v2", "B", 10, "dissolve"]]);
assert.equal(ops.transcripts.A.words.length, 6);
assert.deepEqual(ops.transcripts.B.words[0], { t: "second", s: 0.5, e: 1 });
assert.equal(Ops.videoDuration(ops), 16);
assert.equal(Ops.transcriptWords(ops).length, 8);
assert.equal(ops.motionGraphics[0].type, "intro");
console.log("  ✓ web edit list becomes an Edit Ops project with transcripts per clip");

// ---- split plan
const plan = {
  steps: [
    { id: "s1", op: { op: "remove_fillers" } },
    { id: "s2", op: { op: "remove_pauses", minSec: 1, keepSec: 0.3 } },
    { id: "s3", op: { op: "add_title", type: "callout", text: "Watch this", atSec: 0.5, durationSec: 2 } },
    { id: "s4", op: { op: "add_music", query: "lofi" } },
    { id: "s5", op: { op: "set_look", lookId: "teal_orange" } },
    { id: "s6", op: { op: "set_caption_style", preset: "pop" } }
  ]
};
const split = W.splitPlan(plan);
assert.deepEqual(split.web.map((s) => s.id), ["s1", "s2", "s3", "s5", "s6"]);
assert.deepEqual(split.studio.map((s) => s.id), ["s4"]);
console.log("  ✓ music/B-roll steps are kept for Studio on PC");

// ---- apply with the shared engine, back to web
const editPlan = { version: Ops.EDIT_OPS_VERSION, steps: split.web.map((s) => { const { op, ...args } = s.op; return { id: s.id, op, args }; }) };
const v = Ops.validatePlan(ops, editPlan, W.opsContext(ctx));
assert.equal(v.ok, true, JSON.stringify(v.errors));
const { edl: after } = Ops.applyPlan(ops, editPlan, W.opsContext(ctx));
const out = W.fromOpsEdl(after, web, ctx);
const next = out.edl;
// "um" (0.7-1.0) is gone, the 3.5 s pause (1.5-5.0) is shortened to 0.3 s.
const total = W.webDuration(next);
assert.ok(total < 16 - 0.3 - 3 && total > 11, `duration ${total}`);
assert.ok(next.cuts.every((c) => c.clipId === "A" || c.clipId === "B"));
const aCuts = next.cuts.filter((c) => c.clipId === "A");
assert.ok(aCuts.length >= 3, "A is cut around the filler and the pause");
assert.ok(!aCuts.some((c) => c.startSec < 0.85 && c.endSec > 0.85), "no cut still covers the filler");
assert.equal(next.cuts.find((c) => c.clipId === "B").transition, "dissolve", "untouched transition stays");
assert.equal(next.cuts[0].zoomPunch, true, "the first piece keeps its zoom");
assert.equal(next.colorGrade, "cinema_teal");
assert.equal(out.captionTheme, "kinetic_pop");
assert.equal(next.musicTrack.url, "https://x/m.mp3", "music the plan did not touch stays");
const titles = next.overlays.filter((o) => o.title === "Watch this");
assert.equal(titles.length, 1);
assert.equal(titles[0].type, "callout_2d");
const big = next.overlays.find((o) => o.title === "Big news");
assert.ok(big && big.startSec < 12 - 3, `the old title moved with the cut (${big?.startSec})`);
assert.equal(big.accentColor, "#38d6c4", "the old title keeps its look");
assert.equal(next.captions.length, 1);
console.log("  ✓ fillers and pauses cut, title added, look + caption style mapped, untouched things kept");

const sum = W.summarize(web, next, out);
assert.match(sum.text, /^Removes \d+\.\d s/);
assert.match(sum.text, /adds 1 title/);
assert.match(sum.text, /new colour look/);
console.log("  ✓ summary:", sum.text);

// ---- zoom punch-ins split cuts where the zoom starts and ends
{
  const plain = { ...web, cuts: [{ clipId: "A", startSec: 0, endSec: 10, speed: 1, transition: "cut", zoomPunch: false, editedStart: 0 }], overlays: [], captions: [] };
  const o = W.toOpsEdl(plain, { clips, words: [], offsets, aspect: "9:16" });
  const p = { version: Ops.EDIT_OPS_VERSION, steps: [{ id: "z", op: "add_zoom_punches", args: { atSecs: [3], holdSec: 1.2 } }] };
  const res = Ops.applyPlan(o, p, W.opsContext(ctx)).edl;
  const back = W.fromOpsEdl(res, plain, ctx).edl;
  assert.equal(back.cuts.length, 3, JSON.stringify(back.cuts.map((c) => [c.startSec, c.endSec, c.zoomPunch])));
  assert.deepEqual(back.cuts.map((c) => c.zoomPunch), [false, true, false]);
  assert.ok(Math.abs(back.cuts[1].startSec - 3) < 0.05, String(back.cuts[1].startSec));
  assert.equal(W.webDuration(back), 10);
  console.log("  ✓ zoom punch-ins become zoomed pieces at the right moment, length unchanged");
}

// ---- captions from the transcript, reframe, speed clamp
{
  const plain = { ...web, captions: [], overlays: [] };
  const o = W.toOpsEdl(plain, ctx);
  const p = { version: Ops.EDIT_OPS_VERSION, steps: [{ id: "c", op: "add_captions", args: {} }, { id: "r", op: "reframe", args: { aspect: "1:1" } }, { id: "sp", op: "set_speed", args: { clipId: "v2", speed: 2 } }] };
  const vv = Ops.validatePlan(o, p, W.opsContext(ctx));
  assert.equal(vv.ok, true, JSON.stringify(vv.errors));
  const res = Ops.applyPlan(o, p, W.opsContext(ctx)).edl;
  const r = W.fromOpsEdl(res, plain, ctx);
  assert.ok(r.edl.captions.length >= 2 && r.edl.captions.every((c) => c.words.length && c.userLocked));
  assert.equal(r.aspect, "1:1");
  assert.equal(r.captionsOn, true);
  assert.equal(r.edl.cuts[1].speed, 1.75, "web editor speed limit");
  console.log("  ✓ captions from the transcript, new shape, speed kept within the web editor's limits");
}

console.log("copilot-web: all checks passed");

// ---- look tools
{
  const o = W.toOpsEdl(web, ctx);
  const p = W.lookTool("get_project", {}, o, ctx, Ops);
  assert.equal(p.durationSec, 16);
  assert.equal(p.app, "web editor");
  assert.ok(p.canDo.includes("remove_fillers"));
  const t = W.lookTool("get_transcript", {}, o, ctx, Ops);
  assert.equal(t.words, 8);
  assert.match(t.text, /^\[0\.20\] hello um world \[5\.00\] this is great\. \[10\.50\] second clip$/);
  const sil = W.lookTool("find_silences", { minSec: 1 }, o, ctx, Ops);
  assert.ok(sil.silences.some((x) => x.startSec === 1.5 && x.endSec === 5), JSON.stringify(sil.silences));
  assert.equal(W.lookTool("search_library", { q: "x" }, o, ctx, Ops).items.length, 0);
  assert.throws(() => W.lookTool("hack", {}, o, ctx, Ops));
  console.log("  ✓ look tools answer from the web project");
}
console.log("copilot-web: look tools passed");
