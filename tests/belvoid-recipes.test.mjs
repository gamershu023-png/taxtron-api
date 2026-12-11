// node tests/belvoid-recipes.test.mjs
// The 6 shared recipes (Copilot chips, Copilot server, belvoid CLI/MCP, skills/).
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

// Same file in web and desktop.
assert.equal(read("desktop/belvoid-recipes.js"), read("edit/belvoid-recipes.js"), "desktop/belvoid-recipes.js differs from edit/: run node scripts/sync-shared.mjs");
assert.ok(read("desktop/index.html").includes('<script src="belvoid-recipes.js"></script>'), "desktop loads the recipes");
assert.ok(read("edit/index.html").includes('src="/edit/belvoid-recipes.js"'), "web editor loads the recipes");

await import("../edit/belvoid-recipes.js");
const R = globalThis.BelvoidRecipes;
assert.ok(R, "BelvoidRecipes on globalThis");

const IDS = ["shorts-pack", "podcast-clips", "festival-offer", "hinglish-captions", "clean-talking-head", "youtube-chapters"];
assert.deepEqual(R.listRecipes().map((r) => r.id), IDS);

// Edit Ops v1 (thread A). Present once both branches are merged; until then the shape checks below still run.
const OPS_FILE = new URL("../edit/edit-ops.js", import.meta.url);
const Ops = fs.existsSync(OPS_FILE) ? await import(OPS_FILE.href) : null;
if (Ops) for (const op of R.opNames()) assert.ok(Ops.OP_NAMES.includes(op), `Edit Ops v1 has op ${op}`);
if (!Ops) console.log("(edit/edit-ops.js not on this branch: skipping validatePlan checks)");

// ---- a synthetic 6-minute talk with word timings
const SENT = [
  "Hello friends.",
  "Today we talk about money.",
  "Um the first mistake is spending everything you earn.",
  "The second mistake is never saving for an emergency.",
  "The third secret is to start investing early.",
  "That is all for today."
];
function talk(rounds) {
  const words = [];
  let t = 0;
  for (let k = 0; k < rounds; k++)
    for (const s of SENT)
      for (const w of s.split(" ")) {
        words.push({ t: w, ts: Math.round(t * 1000) / 1000, te: Math.round((t + 0.3) * 1000) / 1000 });
        t += 0.35 + (w.endsWith(".") ? (k % 3 === 2 && s === SENT[5] ? 3.2 : 1.1) : 0);
      }
  return { words, durationSec: Math.ceil(t + 1) };
}
const ctx = talk(18);
assert.ok(ctx.durationSec > 300 && ctx.durationSec < 420, `duration ${ctx.durationSec}`);

function opsDeep(steps) {
  const out = [];
  for (const s of steps) {
    out.push(s.op);
    if (s.op === R.OP.makeVariants) for (const v of s.args.variants) out.push(...opsDeep(v.steps));
  }
  return out;
}

// Every recipe builds a plan whose steps are { op, args, why } with known ops and a reason.
for (const id of IDS) {
  const plan = R.buildPlan(id, ctx, {});
  assert.equal(plan.recipe, id);
  assert.ok(Array.isArray(plan.steps) && plan.steps.length, `${id} has steps`);
  assert.equal(plan.version, "belvoid-edit-ops/1");
  assert.ok(!opsDeep(plan.steps).some((o) => ["export", "export_captions", "render"].includes(o)), "export is never a plan step");
  for (const op of opsDeep(plan.steps)) assert.ok(R.opNames().includes(op), `${id}: unknown op ${op}`);
  const walk = (steps) => steps.forEach((s) => {
    assert.ok(s.say && s.say.length > 5, `${id}: every step has a plain-language line`);
    assert.equal(typeof s.args, "object");
    if (s.op === R.OP.makeVariants) s.args.variants.forEach((v) => walk(v.steps));
  });
  walk(plan.steps);
  assert.doesNotThrow(() => JSON.stringify(plan), `${id} plan is JSON`);
  assert.equal(typeof plan.credits.total, "number");
}

// ---- Shorts pack: N non-overlapping vertical Shorts inside the video, 15-59 s each
{
  const plan = R.buildPlan("shorts-pack", ctx, { count: 3 });
  const mv = plan.steps.find((s) => s.op === R.OP.makeVariants);
  assert.equal(mv.args.variants.length, 3);
  const ranges = mv.args.variants.map((v) => v.ranges[0]).sort((a, b) => a[0] - b[0]);
  for (const [a, b] of ranges) {
    assert.ok(a >= 0 && b <= ctx.durationSec, "inside the video");
    assert.ok(b - a >= 15 && b - a <= 59.01, `length ${b - a}`);
  }
  for (let i = 1; i < ranges.length; i++) assert.ok(ranges[i][0] >= ranges[i - 1][1], "no overlap");
  for (const v of mv.args.variants) {
    const ops = v.steps.map((s) => s.op);
    assert.ok(!ops.includes(R.OP.keepRanges), "the variant's ranges do the keeping");
    assert.ok(ops.includes(R.OP.reframe) && ops.includes(R.OP.addCaptions) && ops.includes(R.OP.addTitle));
    assert.equal(v.steps.find((s) => s.op === R.OP.reframe).args.aspect, "9:16");
    assert.equal(v.steps.find((s) => s.op === R.OP.addTitle).args.atSec, 0, "variant seconds");
    assert.ok(!/\bUm\b/.test(v.title), "hook title skips fillers");
  }
  assert.equal(plan.outputs.length, 3);
  // AI best moments win over talk density, and are snapped to sentences.
  const hl = [{ ts: 100.2, te: 140, title: "The money mistake nobody talks about", score: 95 }];
  const p2 = R.buildPlan("shorts-pack", { ...ctx, highlights: hl }, { count: 1 });
  const v = p2.steps[0].args.variants[0];
  assert.ok(Math.abs(v.ranges[0][0] - 100) < 4, `starts near the pick (${v.ranges[0][0]})`);
  assert.ok(v.title.includes("The money mistake"));
  // count is clamped; too-short video gives a note, not a crash.
  assert.equal(R.resolveParams("shorts-pack", { count: 99 }).count, 5);
  const tiny = R.buildPlan("shorts-pack", { durationSec: 8, words: [] }, {});
  assert.equal(tiny.steps.length, 0);
  assert.ok(tiny.notes.length);
}

// ---- Podcast clips: pauses first, chapters on the full episode, then clips
{
  const plan = R.buildPlan("podcast-clips", ctx, { count: 4 });
  assert.deepEqual(plan.steps.slice(0, 2).map((s) => s.op), [R.OP.removeFillers, R.OP.removePauses]);
  const ch = plan.steps.find((s) => s.op === R.OP.addChapters);
  assert.ok(ch && ch.args.chapters[0].atSec === 0 && ch.args.chapters.length >= 3 && ch.args.chapters[0].title);
  const mv = plan.steps.find((s) => s.op === R.OP.makeVariants);
  assert.ok(mv.args.variants.length >= 3 && mv.args.variants.length <= 4);
  for (const v of mv.args.variants) assert.ok(v.ranges[0][1] - v.ranges[0][0] >= 20 && v.ranges[0][1] - v.ranges[0][0] <= 90.01);
  assert.equal(mv.args.variants[0].steps.find((s) => s.op === R.OP.reframe).args.fit, "blur");
}

// ---- Festival offer: right template, values filled, no invented contact
{
  const text = "Diwali sale video for Sharma Sweets, 20% off";
  assert.equal(R.matchRecipe(text), "festival-offer");
  const p = R.paramsFromText("festival-offer", text);
  assert.deepEqual({ festival: p.festival, shop: p.shop, discount: p.discount }, { festival: "diwali", shop: "Sharma Sweets", discount: "20" });
  assert.equal(p.contact, undefined, "no contact invented");
  const plan = R.buildPlan("festival-offer", {}, p);
  const tpl = plan.steps.find((s) => s.op === R.OP.applyTemplate);
  assert.equal(tpl.args.templateId, "diwali-offer");
  assert.equal(tpl.args.fields.discount, "20");
  assert.equal(tpl.args.fields.contact, undefined, "empty fields are left out");
  assert.ok(plan.steps.find((s) => s.op === R.OP.addVoiceover).args.text.includes("20%"));
  assert.ok(plan.steps.find((s) => s.op === R.OP.addMusic).args.duck);
  assert.deepEqual(plan.outputs.map((o) => o.aspect), ["9:16", "16:9"]);
  assert.ok(plan.notes.some((n) => /How to order/.test(n)));
  // A festival without an offer template gets an offer callout; wishes without a discount do not.
  const holi = R.buildPlan("festival-offer", {}, { festival: "holi", discount: "15", shop: "Gupta Store" });
  assert.equal(holi.steps[0].args.templateId, "holi");
  assert.ok(holi.steps.some((s) => s.op === R.OP.addTitle && s.args.text === "15% OFF"));
  const wish = R.buildPlan("festival-offer", {}, { festival: "diwali", shop: "Sharma family" });
  assert.equal(wish.steps[0].args.templateId, "diwali-wishes");
  // From an agent (CLI/MCP) there is no voice/music generator: those steps need local files.
  const ag = R.buildPlan("festival-offer", {}, p, { via: "agent" });
  assert.deepEqual(ag.steps.map((s) => s.op), [R.OP.applyTemplate]);
  assert.ok(ag.notes.some((n) => n.includes("Script to record")) && ag.notes.some((n) => /music file/.test(n)));
  const agf = R.buildPlan("festival-offer", {}, { ...p, musicFile: "C:/m/festive.mp3", voiceFile: "C:/m/vo.wav" }, { via: "agent" });
  assert.equal(agf.steps.find((s) => s.op === R.OP.addMusic).args.path, "C:/m/festive.mp3");
  assert.equal(agf.steps.find((s) => s.op === R.OP.addVoiceover).args.path, "C:/m/vo.wav");
  // Template ids exist in the shared template library.
  const lib = read("edit/template-library-data.js");
  for (const id of ["diwali-offer", "diwali-wishes", "holi", "independence", "new-year", "xmas-sale"]) assert.ok(lib.includes(`id: "${id}"`), `template ${id}`);
  // Hindi voiceover is in Devanagari.
  const hi = R.buildPlan("festival-offer", {}, { festival: "diwali", shop: "शर्मा स्वीट्स", discount: "20", language: "hi" });
  assert.ok(/[ऀ-ॿ]/.test(hi.steps.find((s) => s.op === R.OP.addVoiceover).args.text));
}

// ---- Hinglish captions + the free romanizer
{
  const cases = {
    "क्या बात है भाई": "kya baat hai bhai",
    "आज हम बात करेंगे": "aaj hum baat karenge",
    "करना": "karna",
    "समझना": "samajhna",
    "भारत": "bharat",
    "काम": "kaam",
    "पानी": "pani",
    "बड़ी गलती": "badi galti",
    "पढ़ना": "padhna",
    "हिंदी": "hindi",
    "ज़िंदगी": "zindagi",
    "नमस्ते दोस्तों": "namaste doston",
    "subscribe करो": "subscribe karo",
    "१०० रुपये।": "100 rupaye.",
    "plain English stays": "plain English stays"
  };
  for (const [dev, rom] of Object.entries(cases)) assert.equal(R.romanizeHinglish(dev), rom, dev);
  const devWords = [{ t: "नमस्ते", ts: 0, te: 0.4 }, { t: "दोस्तों", ts: 0.5, te: 0.9 }];
  const plan = R.buildPlan("hinglish-captions", { words: devWords, durationSec: 2 }, {});
  assert.equal(plan.steps[0].args.script, "latin");
  assert.deepEqual(plan.steps[0].args.captions, [{ startSec: 0, endSec: 0.9, text: "namaste doston" }]);
  assert.equal(plan.steps.length, 1);
  assert.deepEqual(plan.outputs, [{ captions: "srt" }], ".srt is an output, not a step");
  // Already Roman: the transcript's words are used as they are.
  const latin = R.buildPlan("hinglish-captions", { words: [{ t: "kya", ts: 0, te: 0.3 }, { t: "baat", ts: 0.4, te: 0.7 }], durationSec: 2 }, {});
  assert.equal(latin.steps[0].args.captions, undefined);
  // Shorts with Roman captions from a Devanagari transcript: lines in the Short's own seconds.
  const devTalk = { durationSec: 60, words: Array.from({ length: 80 }, (_, i) => ({ t: i % 7 === 6 ? "है।" : "बात", ts: i * 0.7, te: i * 0.7 + 0.5 })) };
  const sp = R.buildPlan("shorts-pack", devTalk, { count: 1, script: "latin" });
  const v0 = sp.steps[0].args.variants[0];
  const caps = v0.steps.find((s) => s.op === R.OP.addCaptions).args.captions;
  assert.equal(caps[0].startSec, 0, "starts at the Short's first frame");
  assert.ok(caps.every((c) => !/[\u0900-\u097F]/.test(c.text) && c.text.split(" ").length <= 3));
  assert.ok(caps[caps.length - 1].endSec <= v0.ranges[0][1] - v0.ranges[0][0] + 0.01);
  assert.equal(plan.credits.total, 0, "cached transcript + local captions = free");
  assert.equal(R.estimateCredits("hinglish-captions", { durationSec: 600 }).transcript, 10);
  assert.equal(R.matchRecipe("hinglish subtitles lagao"), "hinglish-captions");
}

// ---- Clean talking head: order and audio settings
{
  const plan = R.buildPlan("clean-talking-head", ctx, { loudness: -16 });
  assert.deepEqual(plan.steps.map((s) => s.op), [R.OP.removeFillers, R.OP.removePauses, R.OP.setAudio, R.OP.setLook]);
  assert.equal(plan.steps[2].args.targetLufs, -16);
  assert.equal(plan.steps[3].args.lookId, "clean_bright");
  assert.equal(plan.steps[1].args.minSec, 0.7);
  assert.ok(plan.steps[2].args.deHum && plan.steps[2].args.noiseGate);
  assert.ok(/About \d+ s of pauses/.test(plan.notes[0]));
  assert.equal(R.resolveParams("clean-talking-head", { loudness: -99 }).loudness, -14, "unknown enum -> default");
  const noFill = R.buildPlan("clean-talking-head", ctx, { fillers: "false" });
  assert.equal(noFill.steps[0].op, R.OP.removePauses);
  assert.equal(R.matchRecipe("video saaf kar do"), "clean-talking-head");
}

// ---- YouTube chapters: YouTube's rules
{
  const plan = R.buildPlan("youtube-chapters", ctx, {});
  const chs = plan.steps[0].args.chapters;
  assert.equal(chs[0].atSec, 0);
  assert.equal(chs[0].title, "Intro");
  assert.ok(chs.length >= 3);
  for (let i = 1; i < chs.length; i++) assert.ok(chs[i].atSec - chs[i - 1].atSec >= 10, "each chapter 10 s+");
  assert.ok(ctx.durationSec - chs[chs.length - 1].atSec >= 10);
  assert.ok(plan.chaptersText.startsWith("0:00 Intro\n"));
  assert.deepEqual(plan.notes, []);
  // Chapters written by the brain are kept, cleaned and start at 0:00.
  const own = R.chapterPlan({ durationSec: 300, chapters: [{ t: 3, label: "Welcome" }, { t: 60, label: "Mistakes" }, { t: 65, label: "too close" }, { t: 200, label: "Investing" }, { t: 295, label: "too late" }] });
  assert.deepEqual(own.chapters.map((c) => [c.t, c.label]), [[0, "Welcome"], [60, "Mistakes"], [200, "Investing"]]);
  assert.equal(own.text, "0:00 Welcome\n1:00 Mistakes\n3:20 Investing");
  const short = R.chapterPlan({ durationSec: 25, words: [] });
  assert.ok(short.problems.length, "too short for YouTube chapters");
  assert.equal(R.formatChapterTime(3725), "1:02:05");
}

// ---- Routing, briefs and credits
assert.equal(R.matchRecipe("Make 3 Shorts from this video"), "shorts-pack");
assert.equal(R.matchRecipe("is video se 3 shorts bana do"), "shorts-pack");
assert.equal(R.matchRecipe("Clip my podcast"), "podcast-clips");
assert.equal(R.matchRecipe("add chapters"), "youtube-chapters");
assert.equal(R.matchRecipe("hello"), null);
assert.equal(R.matchRecipe(""), null);
assert.equal(R.paramsFromText("shorts-pack", "make 4 reels").count, 4);
for (const r of R.listRecipes()) {
  const brief = R.recipeBrief(r.id, {});
  assert.ok(brief.length > 80, `${r.id} brief`);
  assert.ok(!/\{\w+\}/.test(brief), `${r.id} brief has every placeholder filled: ${brief}`);
  for (const s of r.says) assert.equal(R.matchRecipe(s), r.id, `"${s}" -> ${r.id}`);
}
assert.equal(R.recipeBrief("festival-offer", { shop: "Sharma Sweets", discount: "20" }).startsWith("Make a Diwali video for Sharma Sweets with 20% off"), true);
// 10-minute video, no transcript yet: Copilot = 10 transcript + 20 plan; outside agent = transcript + best moments only.
assert.deepEqual(
  (({ transcript, ai, total }) => ({ transcript, ai, total }))(R.estimateCredits("shorts-pack", { durationSec: 600 })),
  { transcript: 10, ai: 20, total: 30 }
);
assert.equal(R.estimateCredits("shorts-pack", { durationSec: 600 }, { via: "agent" }).ai, 3);
// Copilot server prices per mode: quick 0, plan 20, pro 60.
assert.deepEqual(R.listRecipes().map((r) => r.mode), ["plan", "plan", "quick", "quick", "plan", "quick"]);
assert.equal(R.estimateCredits("youtube-chapters", { durationSec: 600, hasTranscript: true }).total, 0);
assert.equal(R.estimateCredits("festival-offer", {}).total, 0);
assert.equal(R.estimateCredits("shorts-pack", { durationSec: 600, hasTranscript: true }, { mode: "pro" }).total, 60);

// Copilot server shape: [{id, text, reason, op:{op, ...fields}}], variants converted too.
{
  const plan = R.buildPlan("shorts-pack", ctx, { count: 2 });
  const cs = R.toCopilotSteps(plan);
  assert.equal(cs.length, 1);
  assert.equal(cs[0].op.op, R.OP.makeVariants);
  assert.ok(cs[0].id && cs[0].text && cs[0].reason);
  const inner = cs[0].op.variants[0].steps;
  assert.equal(inner[0].op.op, R.OP.removeFillers);
  assert.deepEqual(inner[1].op, { op: R.OP.removePauses, ...plan.steps[0].args.variants[0].steps[1].args });
  assert.ok(!("args" in inner[0]) && !("args" in inner[0].op));
  const ids = new Set();
  const walk = (st) => st.forEach((s) => { assert.ok(!ids.has(s.id), "unique step ids"); ids.add(s.id); if (s.op.variants) s.op.variants.forEach((v) => walk(v.steps)); });
  walk(cs);
  const flat = R.toCopilotSteps(R.buildPlan("clean-talking-head", ctx, {}));
  assert.deepEqual(flat[2].op, { op: R.OP.setAudio, targetLufs: -14, loudnorm: true, deHum: true, noiseGate: true, noiseGateDb: -42 });
  assert.equal(flat[2].id, "s3");
  const start = R.copilotStart("shorts-pack", ctx, { count: 3 });
  assert.equal(start.mode, "plan");
  assert.equal(start.recipeId, "shorts-pack");
  assert.ok(start.recipeBrief.length <= 20000 && start.recipeBrief.includes("Baseline plan") && start.recipeBrief.includes('"op":"make_variants"'));
  // A 3-hour transcript still fits: the baseline is dropped before the brief is cut.
  const long = R.copilotStart("podcast-clips", { ...talk(20), durationSec: 10800 }, {});
  assert.ok(long.recipeBrief.length <= 20000);
}
assert.equal(R.estimateCredits("shorts-pack", { durationSec: 600, hasTranscript: true, highlights: [{}] }, { via: "agent" }).total, 0);
// Recipe prices match the AI Studio price list.
const core = read("desktop/transcript-core.js");
assert.ok(new RegExp(`transcribePerMin:\\s*${R.PRICES.transcribePerMin}\\b`).test(core));
assert.ok(new RegExp(`highlights:\\s*${R.PRICES.highlightsPer20Min}\\b`).test(core));

// ---- skills/: one SKILL.md per recipe, naming the recipe id and real CLI / MCP commands
for (const id of IDS) {
  const p = `skills/belvoid-${id}/SKILL.md`;
  assert.ok(fs.existsSync(new URL(`../${p}`, import.meta.url)), `${p} exists`);
  const md = read(p);
  const fm = md.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(fm, `${p} has front matter`);
  assert.ok(new RegExp(`^name: belvoid-${id}$`, "m").test(fm[1]), `${p} name`);
  const desc = fm[1].match(/^description: (.+)$/m);
  assert.ok(desc && desc[1].length > 40 && desc[1].length <= 1024, `${p} description`);
  assert.ok(md.includes(`plan_recipe`) && md.includes(`belvoid recipe ${id}`), `${p} uses the shared recipe`);
  assert.ok(md.includes("apply_plan") && md.includes("belvoid apply"), `${p} applies through the validator`);
  assert.ok(!/\bexport_captions\b[^`]*plan|add `?export/.test(md), `${p} never puts export in a plan`);
}
assert.ok(fs.existsSync(new URL("../skills/README.md", import.meta.url)), "setup guide");

// ---- Every recipe plan passes the real Edit Ops v1 validator and applies (when edit-ops.js is here).
if (Ops) {
  const media = "m1";
  const edl = {
    aspectRatio: "16:9",
    videoClips: [{ id: "c1", mediaId: media, track: "V1", startSec: 0, endSec: ctx.durationSec, timelineStartSec: 0 }],
    audioClips: [],
    captions: [],
    markers: [],
    transcripts: { [media]: { words: ctx.words.map((w) => ({ t: w.t, s: w.ts, e: w.te })) } }
  };
  const opsCtx = { media: { [media]: { kind: "video", durationSec: ctx.durationSec, hasAudio: true } }, applyTemplate: () => {}, allowUnresolved: true };
  for (const id of IDS) {
    const plan = R.buildPlan(id, ctx, id === "festival-offer" ? { shop: "Sharma Sweets", discount: "20", contact: "Call 98xxxxxx10" } : {});
    const v = Ops.validatePlan(edl, plan, opsCtx);
    assert.ok(v.ok, `${id} validates: ${JSON.stringify(v.errors)}`);
    const extra = v.warnings.filter((w) => w.code === "EXTRA_ARG" || w.code === "SCRIPT");
    assert.deepEqual(extra, [], `${id}: no unknown args`);
    const { edl: out } = Ops.applyPlan(edl, plan, opsCtx);
    if (plan.steps.some((s) => s.op === R.OP.makeVariants)) {
      assert.ok(out.variants.length >= 3, `${id} stores its variants`);
      for (let i = 0; i < out.variants.length; i++) assert.doesNotThrow(() => Ops.materializeVariant(out, i, opsCtx), `${id} variant ${i + 1} builds`);
    }
    // The Copilot server shape normalizes to the same plan.
    const viaServer = Ops.validatePlan(edl, { version: plan.version, steps: R.toCopilotSteps(plan) }, opsCtx);
    assert.ok(viaServer.ok, `${id} in server shape validates: ${JSON.stringify(viaServer.errors)}`);
  }
  // Clean talking head on a pause-heavy talk stays under the 40% guard.
  const cv = Ops.validatePlan(edl, R.buildPlan("clean-talking-head", ctx, {}), opsCtx);
  assert.ok(cv.removedFraction > 0.05 && cv.removedFraction < 0.4, `clean removes ${cv.removedFraction}`);
}

console.log("belvoid-recipes: all tests passed");
