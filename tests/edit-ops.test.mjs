// Run: node tests/edit-ops.test.mjs
// Belvoid Edit Ops v1 (edit/edit-ops.js): the shared op list, validator (40% removal guard),
// pure apply with base-time mapping, preview diff, tool schemas, and one-Undo apply in the store.
import assert from "node:assert/strict";
import fs from "node:fs";

const root = new URL("../", import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), "utf8").replace(/\r\n/g, "\n");
const Ops = await import(new URL("edit/edit-ops.js", root).href);
const { EdlStore, normalizeEdl } = await import(new URL("desktop/edl-store.js", root).href);
const { LOOK_PRESETS } = await import(new URL("desktop/color-fx.js", root).href).catch(() => ({}));

const near = (a, b, eps = 1e-3, msg = "") => assert.ok(Math.abs(a - b) <= eps, `${msg} ${a} != ${b}`);
const V = Ops.EDIT_OPS_VERSION;
const plan = (steps, extra = {}) => ({ version: V, steps, ...extra });
const v1 = (e) => e.videoClips.filter((c) => c.track === "V1").sort((a, b) => a.timelineStartSec - b.timelineStartSec);
let n = 0;
const test = (name, fn) => {
  fn();
  n += 1;
};

// Fixture: V1 = clip A (media a, 0-10s) then clip B (media b, 0-10s) => 20 s.
// A3 music 0-30 s, a V2 logo 14-16 s, a caption 12-13 s, a title 15-17 s, a marker at 18 s.
// Transcript for media a: words every second with an "um" at 4 s and a 2 s pause 6-8 s.
function fixture() {
  const words = [];
  for (const [t, w] of [[0.2, "hello"], [1.2, "friends"], [2.2, "today"], [3.2, "we"], [4.2, "um"], [5.2, "talk"], [8.2, "money"], [9.2, "tips."]]) words.push({ t: w, s: t, e: t + 0.6 });
  return normalizeEdl({
    aspectRatio: "16:9",
    fps: 30,
    videoClips: [
      { id: "A", mediaId: "a", name: "a.mp4", track: "V1", startSec: 0, endSec: 10, timelineStartSec: 0, speed: 1, hasAudio: true, peaks: [1, 2, 3] },
      { id: "B", mediaId: "b", name: "b.mp4", track: "V1", startSec: 0, endSec: 10, timelineStartSec: 10, speed: 1, hasAudio: true },
      { id: "LOGO", mediaId: "logo", name: "logo.png", kind: "image", track: "V2", startSec: 0, endSec: 2, timelineStartSec: 14, speed: 1 }
    ],
    audioClips: [{ id: "M", mediaId: "music", name: "bed.mp3", track: "A3", role: "music", startSec: 0, endSec: 30, timelineStartSec: 0, speed: 1 }],
    captions: [{ id: "C1", startSec: 12, endSec: 13, text: "hi there", words: [{ text: "hi", startSec: 12, endSec: 12.4 }, { text: "there", startSec: 12.5, endSec: 13 }] }],
    motionGraphics: [{ id: "G1", type: "callout", text: "Tip", startSec: 15, endSec: 17 }],
    markers: [{ id: "K1", t: 18, label: "end" }],
    transcripts: { a: { words } }
  });
}

// 1. Shared file: one source, exact desktop copy, no browser imports
test("shared copy", () => {
  assert.equal(read("desktop/edit-ops.js"), read("edit/edit-ops.js"), "desktop/edit-ops.js differs: run node scripts/sync-shared.mjs");
  const src = read("edit/edit-ops.js");
  assert.ok(!/^\s*import\s/m.test(src), "edit-ops.js has no imports");
  assert.ok(!/\bdocument\.|\bwindow\.|__TAURI__/.test(src), "edit-ops.js never touches the DOM or Tauri");
  assert.ok(globalThis.BelvoidEditOps && globalThis.BelvoidEditOps.validatePlan, "sets globalThis.BelvoidEditOps");
});

// 2. Every op is in the doc, has a tool definition and a valid JSON schema
test("specs and docs", () => {
  const doc = read("docs/edit-ops-v1.md");
  const tools = Ops.toolDefinitions();
  assert.equal(tools.length, Ops.OP_NAMES.length);
  for (const op of Ops.OP_NAMES) {
    assert.ok(doc.includes(`\`${op}\``), `docs/edit-ops-v1.md documents ${op}`);
    const t = tools.find((x) => x.name === op);
    assert.equal(t.input_schema.type, "object");
    assert.ok(t.description.length > 10);
    for (const r of t.input_schema.required) assert.ok(t.input_schema.properties[r], `${op}.${r} in properties`);
  }
  const ps = Ops.planSchema();
  assert.equal(ps.properties.steps.items.oneOf.length, Ops.OP_NAMES.length);
  JSON.stringify(ps);
  if (LOOK_PRESETS) {
    for (const [k, look] of Object.entries(Ops.LOOKS)) {
      assert.ok(LOOK_PRESETS[k], `look ${k} exists in color-fx.js`);
      assert.equal(LOOK_PRESETS[k].grade, look.grade, `look ${k} grade`);
      assert.deepEqual(LOOK_PRESETS[k].adj, look.adj, `look ${k} sliders`);
    }
  }
});

// 3. Plan shapes from Copilot server, CLI and panel all normalize the same way
test("normalize", () => {
  const a = Ops.normalizePlan(plan([{ id: "x", say: "cut", op: "cut_range", args: { startSec: 1, endSec: 2 } }]));
  const b = Ops.normalizePlan([{ id: "x", text: "cut", op: { op: "cut_range", startSec: 1, endSec: 2 } }]);
  const c = Ops.normalizePlan({ steps: [{ id: "x", reason: "cut", op: "cut_range", startSec: 1, endSec: 2 }] });
  for (const p of [b, c]) assert.deepEqual(p.steps, a.steps);
  assert.equal(b.version, V);
});

// 4. Validator: bad ops, args, ids, locked tracks, refused export
test("validator errors", () => {
  const e = fixture();
  const codes = (steps, ctx) => Ops.validatePlan(e, plan(steps), ctx).errors.map((x) => x.code);
  assert.deepEqual(codes([{ op: "explode", args: {} }]), ["UNKNOWN_OP"]);
  assert.deepEqual(codes([{ op: "export", args: {} }]), ["REFUSED_OP"]);
  assert.deepEqual(codes([{ op: "cut_range", args: { startSec: 1 } }]), ["MISSING_ARG"]);
  assert.deepEqual(codes([{ op: "cut_range", args: { startSec: "1", endSec: 2 } }]), ["BAD_ARG"]);
  assert.deepEqual(codes([{ op: "cut_range", args: { startSec: 25, endSec: 26 } }]), ["OUT_OF_RANGE"]);
  assert.deepEqual(codes([{ op: "set_speed", args: { clipId: "nope", speed: 2 } }]), ["CLIP_NOT_FOUND"]);
  assert.deepEqual(codes([{ op: "set_speed", args: { clipId: "A", speed: 9 } }]), ["BAD_ARG"]);
  assert.deepEqual(codes([{ op: "move_clip", args: { clipId: "A", toSec: 3 } }]), ["BAD_ARG"]);
  assert.deepEqual(codes([{ op: "move_clip", args: { clipId: "LOGO", track: "A2" } }]), ["BAD_ARG"]);
  assert.deepEqual(codes([{ op: "add_clip", args: { mediaId: "ghost", track: "V2", atSec: 1 } }]), ["MEDIA_UNKNOWN"]);
  assert.deepEqual(codes([{ op: "apply_template", args: { templateId: "diwali" } }]), ["NEEDS_CONTEXT"]);
  assert.deepEqual(codes([{ op: "add_title", args: { type: "intro", text: "x", atSec: 1, color: "red" } }]), ["BAD_ARG"]);
  assert.deepEqual(codes([{ id: "s", op: "add_marker", args: { atSec: 1 } }, { id: "s", op: "add_marker", args: { atSec: 2 } }]), ["DUPLICATE_ID"]);
  assert.deepEqual(Ops.validatePlan(e, { version: "x/9", steps: [{ op: "add_marker", args: { atSec: 1 } }] }).errors.map((x) => x.code), ["BAD_VERSION"]);
  const locked = fixture();
  locked.tracks.V2.locked = true;
  assert.deepEqual(Ops.validatePlan(locked, plan([{ op: "set_clip", args: { clipId: "LOGO", opacity: 0.5 } }])).errors.map((x) => x.code), ["LOCKED_TRACK"]);
  const noTr = fixture();
  delete noTr.transcripts;
  assert.deepEqual(Ops.validatePlan(noTr, plan([{ op: "remove_fillers", args: {} }])).errors.map((x) => x.code), ["NO_TRANSCRIPT"]);
  // transcript can come from ctx (CLI)
  assert.equal(Ops.validatePlan(noTr, plan([{ op: "remove_fillers", args: {} }]), { transcripts: fixture().transcripts }).ok, true);
  // extra args are warnings, not errors
  const w = Ops.validatePlan(e, plan([{ op: "add_marker", args: { atSec: 1, colour: "x" } }]));
  assert.equal(w.ok, true);
  assert.equal(w.warnings[0].code, "EXTRA_ARG");
});

// 5. The 40% removal guard
test("removal guard", () => {
  const e = fixture();
  const v = Ops.validatePlan(e, plan([{ op: "cut_range", args: { startSec: 0, endSec: 9 } }]));
  assert.equal(v.ok, false);
  assert.equal(v.needsConfirm, true);
  assert.equal(v.errors[0].code, "REMOVAL_GUARD");
  near(v.removedFraction, 0.45);
  const ok = Ops.validatePlan(e, plan([{ op: "cut_range", args: { startSec: 0, endSec: 9 } }], { allowLargeRemoval: true }));
  assert.equal(ok.ok, true);
  assert.equal(ok.warnings.some((w) => w.code === "LARGE_REMOVAL"), true);
  assert.equal(Ops.validatePlan(e, plan([{ op: "cut_range", args: { startSec: 0, endSec: 9 } }]), { allowLargeRemoval: true }).ok, true, "CLI ctx flag");
  // overlapping cuts are counted once; 40% exactly is allowed
  const v2 = Ops.validatePlan(e, plan([{ op: "cut_range", args: { startSec: 2, endSec: 8 } }, { op: "cut_range", args: { startSec: 4, endSec: 10 } }]));
  assert.equal(v2.ok, true);
  near(v2.removedSec, 8);
  // keep_ranges counts what it throws away
  const v3 = Ops.validatePlan(e, plan([{ op: "keep_ranges", args: { ranges: [[0, 5]] } }]));
  assert.equal(v3.errors[0].code, "REMOVAL_GUARD");
  near(v3.removedFraction, 0.75);
  // deleting a V1 clip is removal too
  assert.equal(Ops.validatePlan(e, plan([{ op: "delete_clip", args: { clipId: "A" } }])).errors[0].code, "REMOVAL_GUARD");
  // removing everything is never OK
  assert.ok(Ops.validatePlan(e, plan([{ op: "cut_range", args: { startSec: 0, endSec: 20 } }], { allowLargeRemoval: true })).errors.some((x) => x.code === "EMPTY_RESULT"));
  // variants keep small parts by design: no guard
  assert.equal(Ops.validatePlan(e, plan([{ op: "make_variants", args: { variants: [{ title: "S1", ranges: [[0, 3]] }, { title: "S2", ranges: [[12, 15]] }] } }])).ok, true);
});

// 6. cut_range: ripple on every unlocked track, music keeps playing and is trimmed, captions/titles/markers move
test("cut_range apply", () => {
  const e = fixture();
  const { edl: out, report } = Ops.applyPlan(e, plan([{ id: "c", op: "cut_range", args: { startSec: 4, endSec: 6 } }]));
  assert.notEqual(out, e);
  assert.equal(e.videoClips.length, 3, "input untouched");
  const clips = v1(out);
  assert.equal(clips.length, 3);
  assert.deepEqual(clips.map((c) => [c.startSec, c.endSec, c.timelineStartSec]), [[0, 4, 0], [6, 10, 4], [0, 10, 8]]);
  assert.equal(clips[0].id, "A");
  assert.equal(clips[1].mediaId, "a");
  assert.equal(clips[1].peaks, e.videoClips[0].peaks, "waveform shared, not copied");
  near(Ops.videoDuration(out), 18);
  assert.equal(out.videoClips.find((c) => c.id === "LOGO").timelineStartSec, 12);
  assert.equal(out.captions[0].startSec, 10);
  assert.equal(out.captions[0].words[0].startSec, 10);
  assert.equal(out.motionGraphics[0].startSec, 13);
  assert.equal(out.markers[0].t, 16);
  const m = out.audioClips.find((c) => c.id === "M");
  assert.equal(m.startSec, 0);
  near(m.endSec, 18, 1e-3, "music trimmed to the new end");
  assert.ok(m.fadeOutSec > 0);
  assert.deepEqual(report.removedRanges, [[4, 6]]);
  assert.deepEqual(report.applied, ["c"]);
});

// 7. Base time: later steps still land where the plan meant after earlier cuts
test("base time mapping", () => {
  const e = fixture();
  const { edl: out } = Ops.applyPlan(
    e,
    plan([
      { op: "cut_range", args: { startSec: 2, endSec: 4 } },
      { op: "cut_range", args: { startSec: 12, endSec: 14 } },
      { op: "add_marker", args: { atSec: 15, label: "here" } },
      { op: "add_title", args: { type: "lowerthird", text: "Name", atSec: 10, durationSec: 4 } }
    ])
  );
  near(Ops.videoDuration(out), 16);
  assert.equal(out.markers.find((m) => m.label === "here").t, 11, "15 - 2 - 2");
  const g = out.motionGraphics.find((x) => x.text === "Name");
  assert.equal(g.startSec, 8);
  assert.equal(g.endSec, 10, "title end inside the second cut collapses to the cut point");
  // clip B lost its source 2-4 s
  const b = v1(out).filter((c) => c.mediaId === "b");
  assert.deepEqual(b.map((c) => [c.startSec, c.endSec]), [[0, 2], [4, 10]]);
});

// 8. Transcript macros: fillers and pauses
test("fillers and pauses", () => {
  const e = fixture();
  const v = Ops.validatePlan(e, plan([{ op: "remove_fillers", args: {} }, { op: "remove_pauses", args: { minSec: 1, keepSec: 0.4 } }]));
  assert.equal(v.ok, true, JSON.stringify(v.errors));
  const { edl: out, report } = Ops.applyPlan(e, plan([{ op: "remove_fillers", args: {} }, { op: "remove_pauses", args: { minSec: 1, keepSec: 0.4 } }]));
  const words = Ops.transcriptWords(out).map((w) => w.text);
  assert.ok(!words.includes("um"), "um removed");
  assert.deepEqual(words, ["hello", "friends", "today", "we", "talk", "money", "tips."]);
  const tw = Ops.transcriptWords(out);
  const gap = tw[5].ts - tw[4].te;
  near(gap, 0.4, 0.01, "pause shortened to keepSec");
  assert.ok(report.removedRanges.length >= 2);
  near(Ops.videoDuration(out), 20 - v.removedSec, 0.01, "validator removal matches the result");
});

// 8b. captions after cuts use only the words still heard
test("captions after cuts", () => {
  const out = Ops.applyOps(fixture(), plan([{ op: "remove_fillers", args: {} }, { op: "cut_range", args: { startSec: 2, endSec: 3 } }, { op: "add_captions", args: {} }]));
  const capWords = out.captions.flatMap((c) => c.text.split(" "));
  assert.deepEqual(capWords, Ops.transcriptWords(out).map((w) => w.text));
  assert.ok(!capWords.includes("um") && !capWords.includes("today"));
  const tw = Ops.transcriptWords(out);
  near(out.captions[0].words[0].startSec, tw[0].ts);
});

// 9. keep_ranges with clipId (source seconds, like applyKeepRanges)
test("keep_ranges clip", () => {
  const e = fixture();
  const { edl: out } = Ops.applyPlan(e, plan([{ op: "keep_ranges", args: { clipId: "B", ranges: [[1, 4], [6, 9]] } }]));
  const b = v1(out).filter((c) => c.mediaId === "b");
  assert.deepEqual(b.map((c) => [c.startSec, c.endSec, c.timelineStartSec]), [[1, 4, 10], [6, 9, 13]]);
  near(Ops.videoDuration(out), 16);
});

// 10. Clip ops: split, delete, move (overwrite), speed, freeze, set_clip, transitions
test("clip ops", () => {
  const e = fixture();
  let out = Ops.applyOps(e, plan([{ op: "split_at", args: { atSec: 5 } }]));
  assert.equal(v1(out).length, 3);
  out = Ops.applyOps(e, plan([{ op: "delete_clip", args: { clipId: "C1" } }, { op: "delete_clip", args: { clipId: "LOGO" } }]));
  assert.equal(out.captions.length, 0);
  assert.equal(out.videoClips.some((c) => c.id === "LOGO"), false);
  out = Ops.applyOps(e, plan([{ op: "delete_clip", args: { clipId: "B" } }]), { allowLargeRemoval: true });
  near(Ops.videoDuration(out), 10);
  assert.equal(out.markers[0].t, 10, "marker inside the deleted clip collapses to the cut");
  // move LOGO to V3 at 1 s; then a second clip onto it overwrites
  out = Ops.applyOps(e, plan([{ op: "move_clip", args: { clipId: "LOGO", track: "V3", toSec: 1 } }]));
  const logo = out.videoClips.find((c) => c.id === "LOGO");
  assert.deepEqual([logo.track, logo.timelineStartSec], ["V3", 1]);
  out = Ops.applyOps(e, plan([{ op: "add_clip", args: { mediaId: "logo", track: "V2", atSec: 14.5, durationSec: 1 } }]));
  const v2 = out.videoClips.filter((c) => c.track === "V2").sort((a, b) => a.timelineStartSec - b.timelineStartSec);
  assert.deepEqual(v2.map((c) => [c.timelineStartSec, +(c.timelineStartSec + (c.endSec - c.startSec)).toFixed(3)]), [[14, 14.5], [14.5, 15.5], [15.5, 16]], "overwrite splits what is under it");
  // speed: A at 2x -> 5 s, everything after moves 5 s earlier
  out = Ops.applyOps(e, plan([{ op: "set_speed", args: { clipId: "A", speed: 2 } }, { op: "add_marker", args: { atSec: 15, label: "m" } }]));
  near(Ops.videoDuration(out), 15);
  assert.equal(out.captions[0].startSec, 7);
  assert.equal(out.markers.find((m) => m.label === "m").t, 10, "base 15 -> 10 after the speed-up");
  // freeze: 2 s hold at 3 s inserts time
  out = Ops.applyOps(e, plan([{ op: "freeze_frame", args: { atSec: 3, durationSec: 2 } }]));
  const f = v1(out);
  assert.equal(f.length, 4);
  assert.equal(f[1].freeze, true);
  assert.deepEqual([f[1].startSec, f[1].timelineStartSec], [3, 3]);
  near(Ops.videoDuration(out), 22);
  assert.equal(out.captions[0].startSec, 14);
  out = Ops.applyOps(e, plan([{ op: "set_clip", args: { clipId: "A", gainDb: -3, fitMode: "blur" } }, { op: "set_transition", args: { type: "dissolve", durationSec: 0.4 } }]));
  assert.equal(out.videoClips.find((c) => c.id === "A").gainDb, -3);
  assert.equal(out.videoClips.find((c) => c.id === "B").transition, "dissolve");
});

// 11. Text, look, sound, format
test("text look format", () => {
  const e = fixture();
  const out = Ops.applyOps(
    e,
    plan([
      { op: "reframe", args: { aspect: "9:16", fit: "blur", keyframes: { A: [{ t: 0, posX: -100 }, { t: 5, posX: 100 }] } } },
      { op: "add_captions", args: { style: "pop", language: "en" } },
      { op: "set_caption_style", args: { highlightColor: "#FFD400", yPct: 70 } },
      { op: "set_look", args: { lookId: "golden_hour", adjust: { vignette: 0.1 } } },
      { op: "set_audio", args: { targetLufs: -14, deHum: true, humFreq: 50 } },
      { op: "add_chapters", args: { chapters: [{ atSec: 0, title: "Intro" }, { atSec: 10, title: "Money" }] } },
      { op: "add_title", args: { type: "progress", text: "progress", atSec: 0 } }
    ])
  );
  assert.equal(out.aspectRatio, "9:16");
  assert.equal(out.width, 1080);
  assert.equal(v1(out)[0].fitMode, "blur");
  assert.equal(out.videoClips.find((c) => c.id === "A").keyframes.posX.length, 2);
  assert.ok(out.captions.length >= 3, "captions from transcript");
  assert.ok(out.captions.every((c) => c.text.split(" ").length <= 3), "vertical: 3 words a line");
  assert.ok(out.captions[0].words[0].startSec >= 0);
  assert.equal(out.captionStyle.preset, "pop");
  assert.equal(out.captionStyle.highlightColor, "#FFD400");
  assert.equal(out.colorGrade, "warm_vlog");
  assert.equal(out.colorAdjust.vignette, 0.1);
  assert.equal(out.colorAdjust.temperature, 0.45);
  assert.equal(out.deHum, true);
  assert.deepEqual(out.markers.map((m) => m.label), ["Intro", "Money", "end"]);
  const prog = out.motionGraphics.find((g) => g.type === "progress");
  assert.equal(prog.endSec, 20);
  // apply_template goes through ctx
  const t = Ops.applyOps(e, plan([{ op: "apply_template", args: { templateId: "diwali_sale", fields: { offer: "20%" } } }]), {
    applyTemplate: (d, id, f) => {
      d.templateLook = { id, values: f };
      return 1;
    }
  });
  assert.deepEqual(t.templateLook, { id: "diwali_sale", values: { offer: "20%" } });
});

// 12. Media ops: unresolved until resolvePlan fills mediaId
test("media resolve", async () => {});
{
  const e = fixture();
  const p = plan([{ id: "m", op: "add_music", args: { mood: "upbeat" } }, { id: "v", op: "add_voiceover_tts", args: { text: "Namaste", atSec: 1, language: "hi-IN" } }]);
  const v = Ops.validatePlan(e, p);
  assert.equal(v.ok, true);
  assert.deepEqual(v.unresolved, ["m", "v"]);
  assert.throws(() => Ops.applyPlan(e, p), /need media/);
  const { plan: resolved, media } = await Ops.resolvePlan(p, {
    add_music: async () => ({ mediaId: "song", media: { kind: "audio", durationSec: 60, name: "song.mp3" } }),
    add_voiceover_tts: async (a) => ({ mediaId: "tts1", media: { kind: "audio", durationSec: 2.5, name: `vo ${a.language}` } })
  });
  assert.equal(p.steps[0].args.mediaId, undefined, "input plan unchanged");
  const { edl: out, report } = Ops.applyPlan(e, resolved, { media });
  const song = out.audioClips.find((c) => c.mediaId === "song");
  assert.equal(song.track, "A3");
  near(song.endSec, 20, 1e-3, "music fitted to the video");
  assert.ok(song.timelineStartSec === 0);
  assert.equal(out.audioClips.some((c) => c.id === "M" && c.track === "A3" && c.endSec > 20), false, "old bed overwritten where they overlap");
  const vo = out.audioClips.find((c) => c.mediaId === "tts1");
  assert.deepEqual([vo.track, vo.timelineStartSec, vo.endSec], ["A2", 1, 2.5]);
  assert.ok(report.addedIds.includes(song.id) && report.addedIds.includes(vo.id));
  assert.equal(out.enableSidechainDucking, true);
  n += 1;
}

// 13. Variants: one plan per Short, each starts with its keep_ranges
test("variants", () => {
  const p = plan([
    { op: "make_variants", args: { variants: [{ title: "Short 1", ranges: [[0, 3]] }, { title: "Short 2", ranges: [[12, 16]] }] } },
    { op: "reframe", args: { aspect: "9:16" } }
  ]);
  const vs = Ops.planVariants(p);
  assert.equal(vs.length, 2);
  assert.equal(vs[1].title, "Short 2");
  const out = Ops.applyOps(fixture(), vs[1], { allowLargeRemoval: true });
  near(Ops.videoDuration(out), 4);
  assert.equal(out.aspectRatio, "9:16");
  // stored on the project (CLI renders one with --variant), main edit unchanged
  const r = Ops.normalizePlan({ version: V, steps: [{ op: "make_variants", args: { variants: [
    { name: "Hook", range: { start: 12, end: 16 }, why: "best moment", steps: [{ op: "add_title", args: { type: "intro", text: "Wait for it", atSec: 0 }, why: "hook" }] },
    { title: "Tip", ranges: [[0, 3]] }] } }] });
  assert.deepEqual(r.steps[0].args.variants[0].ranges, [[12, 16]]);
  assert.equal(r.steps[0].args.variants[0].steps[0].say, "hook");
  const stored = Ops.applyOps(fixture(), r);
  assert.equal(Ops.videoDuration(stored), 20, "main edit untouched");
  assert.equal(stored.variants.length, 2);
  const hook = Ops.materializeVariant(stored, "Hook");
  near(Ops.videoDuration(hook), 4);
  assert.equal(hook.motionGraphics.find((g) => g.text === "Wait for it").startSec, 0, "variant step times are variant seconds");
  assert.equal(hook.captions[0].startSec, 0, "caption at 12 s is now at 0");
  assert.equal(hook.variants, undefined);
  assert.equal(Ops.videoDuration(Ops.materializeVariant(stored, 1)), 3);
  assert.throws(() => Ops.materializeVariant(stored, 5), /No variant/);
});

// 14. Preview diff: red removed spans (before-time), gold added ids
test("diff", () => {
  const e = fixture();
  const pv = Ops.previewPlan(e, plan([{ op: "cut_range", args: { startSec: 4, endSec: 6 } }, { op: "add_title", args: { type: "intro", text: "Hi", atSec: 0 } }]));
  assert.equal(pv.ok, true);
  const red = pv.diff.removed.filter((r) => r.track === "V1");
  assert.deepEqual(red.map((r) => [r.tlStart, r.tlEnd]), [[4, 6]]);
  assert.equal(pv.diff.addedIds.length, 2, "right half of A + the title");
  assert.ok(pv.diff.addedIds.some((id) => pv.edl.motionGraphics.some((g) => g.id === id)));
  assert.ok(pv.diff.changedIds.includes("A"));
  assert.equal(pv.diff.durationAfter, 18);
  const bad = Ops.previewPlan(e, plan([{ op: "cut_range", args: { startSec: 0, endSec: 15 } }]));
  assert.equal(bad.ok, false);
  assert.equal(bad.edl, null);
});

// 15. Locked tracks are never cut or moved by a cut
test("locked", () => {
  const e = fixture();
  e.tracks.V2.locked = true;
  const { edl: out } = Ops.applyPlan(e, plan([{ op: "cut_range", args: { startSec: 1, endSec: 3 } }]));
  assert.equal(out.videoClips.find((c) => c.id === "LOGO").timelineStartSec, 14);
});

// 16. Store: one Undo for the whole plan; failed validation changes nothing
test("store one undo", () => {
  const s = new EdlStore();
  s.replaceEdl(fixture());
  const before = JSON.stringify(s.edl);
  const depth = s.undoStack.length;
  const r = s.applyEditPlan(plan([{ op: "remove_fillers", args: {} }, { op: "cut_range", args: { startSec: 15, endSec: 16 } }, { op: "add_captions", args: {} }, { op: "set_look", args: { lookId: "teal_orange" } }]));
  assert.equal(r.ok, true, JSON.stringify(r.validation.errors));
  assert.equal(s.undoStack.length, depth + 1, "one undo step");
  assert.notEqual(JSON.stringify(s.edl), before);
  s.undo();
  assert.equal(JSON.stringify(s.edl), before, "Ctrl+Z restores everything");
  const bad = s.applyEditPlan(plan([{ op: "cut_range", args: { startSec: 0, endSec: 19 } }]));
  assert.equal(bad.ok, false);
  assert.equal(bad.validation.needsConfirm, true);
  assert.equal(JSON.stringify(s.edl), before);
  assert.equal(s.canRedo(), true, "a refused plan does not touch history");
});

// 17. project summary for get_project
test("summary", () => {
  const sum = Ops.projectSummary(fixture());
  assert.equal(sum.durationSec, 20);
  assert.equal(sum.hasTranscript, true);
  assert.equal(sum.video.length, 3);
  assert.equal(sum.audio[0].role, "music");
});

// 20. auto zoom punch-ins and clear voice
test("zoom punches + clear voice", () => {
  const auto = Ops.applyPlan(fixture(), plan([{ op: "add_zoom_punches", args: { everySec: 3 } }])).edl;
  const a = auto.videoClips.find((c) => c.id === "A");
  const keys = a.keyframes.scale;
  assert.ok(keys.length >= 8 && keys.length % 4 === 0, `punches from sentence starts (${keys.length} keys)`);
  assert.ok(keys.some((k) => k.v > 1.1), "zooms in");
  assert.equal(keys[0].v, 1, "starts at the clip's own scale");
  near(Ops.videoDuration(auto), 20, 1e-6, "zoom never changes the length");
  // Explicit times are base seconds: after a cut, they move with the edit.
  const cut = Ops.applyPlan(fixture(), plan([{ op: "cut_range", args: { startSec: 1, endSec: 3 } }, { op: "add_zoom_punches", args: { atSecs: [12], strength: 1.2 } }])).edl;
  const b = cut.videoClips.find((c) => c.id === "B");
  near(b.keyframes.scale[0].t, 2, 1e-3, "base 12 s = 2 s into clip B, which now starts at 8 s");
  near(b.keyframes.scale[1].v, 1.2);
  // A second pass over the same spot is left alone; bad args are refused.
  const twice = Ops.applyPlan(cut, plan([{ op: "add_zoom_punches", args: { atSecs: [10] } }]));
  assert.equal(twice.edl.videoClips.find((c) => c.id === "B").keyframes.scale.length, 4);
  assert.equal(Ops.validatePlan(fixture(), plan([{ op: "add_zoom_punches", args: { strength: 3 } }])).ok, false);
  assert.equal(Ops.validatePlan(fixture(), plan([{ op: "add_zoom_punches", args: { atSecs: [99] } }])).ok, false);
  const audio = Ops.applyPlan(fixture(), plan([{ op: "set_audio", args: { clearVoice: 2 } }])).edl;
  assert.equal(audio.voiceDenoise, 2);
  const shape = Ops.validatePlan(fixture(), plan([{ op: "set_audio", args: { clearVoice: 5 } }]));
  assert.equal(shape.ok, false);
});

console.log(`edit-ops: ${n} groups passed`);
