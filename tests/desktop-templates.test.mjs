// Run: node tests/desktop-templates.test.mjs
// Desktop Templates & ideas (2.2.0): the shared files are identical in edit/ and desktop/,
// every template and text style converts to graphics the desktop export can draw, text never
// overlaps or runs past the video, and applying a template is one clean, repeatable step.
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), "utf8").replace(/\r\n/g, "\n");

// 1. Shared files: one source of truth, exact copies for the desktop bundle.
for (const f of ["template-library-data.js", "template-core.js"]) {
  assert.equal(read(`desktop/${f}`), read(`edit/${f}`), `desktop/${f} differs from edit/${f}: run node scripts/sync-shared.mjs`);
}
const html = read("desktop/index.html");
const iData = html.indexOf('src="template-library-data.js"');
const iCore = html.indexOf('src="template-core.js"');
const iApp = html.indexOf('src="app.js"');
assert.ok(iData > 0 && iCore > iData && iApp > iCore, "desktop index.html loads data, core, then app.js");

// Load the classic scripts the way the WebView does (globals on window).
globalThis.window = globalThis;
vm.runInThisContext(read("desktop/template-library-data.js"));
vm.runInThisContext(read("desktop/template-core.js"));
const DATA = globalThis.BelvoidTemplateData;
const CORE = globalThis.BelvoidTemplateCore;
assert.ok(DATA && CORE, "shared modules load");

const D = new URL("../desktop/", import.meta.url).href;
const { EdlStore, createInitialEdl, TRANSITION_TYPES, desktopTransition } = await import(D + "edl-store.js");
const { MG_TEMPLATES, formatCounterValue } = await import(D + "transitions-mg.js");
const { CAPTION_PRESETS } = await import(D + "captions-engine.js");
const T = await import(D + "template-studio.js");

// Kinds and grades the Rust exporter knows (read from the Rust source so the test follows the code).
// The pure renderer lives in render_core.rs (shared with the headless belvoid-engine), included by lib.rs.
const rust = read("src-tauri/src/lib.rs") + "\n" + (fs.existsSync(new URL("../src-tauri/src/render_core.rs", import.meta.url)) ? read("src-tauri/src/render_core.rs") : "");
const rustGrades = [...rust.split("fn build_color_filter")[1].split("exposure")[0].matchAll(/"([a-z_]+)" =>/g)].map((m) => m[1]);
const MG_KINDS = Object.keys(MG_TEMPLATES);
for (const k of ["list", "counter", "endcard"]) {
  assert.ok(MG_KINDS.includes(k), `MG_TEMPLATES has ${k}`);
  assert.ok(rust.includes(`"${k}" => {`), `lib.rs renders ${k}`);
}

// 2. Every template converts cleanly at every video length.
const LENGTHS = [2, 3.5, 6, 8.5, 12, 20, 35, 60, 120, 300];
let graphicsChecked = 0;
for (const tpl of DATA.TEMPLATES) {
  const where = `template ${tpl.id}`;
  const values = CORE.fieldValues(tpl, {});
  const cap = T.captionStyleFor(tpl);
  assert.ok(CAPTION_PRESETS[cap.preset], `${where}: caption preset ${cap.preset}`);
  assert.ok(cap.yPct >= 20 && cap.yPct <= 88 && cap.fontSize > 30, `${where}: caption size/position`);
  const look = T.colorFor(tpl);
  assert.ok(look.grade === "none" || rustGrades.includes(look.grade), `${where}: grade ${look.grade} rendered by lib.rs`);
  const tr = desktopTransition(tpl.transition);
  assert.ok(TRANSITION_TYPES.includes(tr), `${where}: transition`);
  if (tpl.transition !== "cut") assert.notEqual(tr, "cut", `${where}: ${tpl.transition} keeps a transition on desktop`);
  for (const len of LENGTHS) {
    const gs = T.templateGraphics(tpl, values, len);
    const timed = gs.filter((g) => !g.cornerTag).sort((a, b) => a.startSec - b.startSec);
    assert.ok(timed.length >= 1, `${where} @${len}s: at least one graphic`);
    for (const g of gs) {
      graphicsChecked += 1;
      assert.ok(MG_KINDS.includes(g.type) && g.type !== "progress", `${where}: kind ${g.type}`);
      assert.ok(g.startSec >= 0 && g.endSec > g.startSec && g.endSec <= len + 1e-6, `${where} @${len}s: ${g.text} timed ${g.startSec}-${g.endSec}`);
      assert.ok(g.text && !/\{\w+\}/.test(g.text + g.subtext + (g.bullets || []).join(" ")), `${where}: placeholders filled`);
      assert.equal(g.templateId, tpl.id);
      assert.ok(/^#[0-9A-F]{6}$/.test(g.color) && /^#[0-9A-F]{6}$/.test(g.accent), `${where}: colours`);
      if (g.type === "list") assert.ok(g.bullets.length >= 1, `${where}: list has lines`);
      if (g.type === "counter") assert.ok(Number.isFinite(g.toValue), `${where}: counter value`);
    }
    for (let i = 1; i < timed.length; i++) {
      assert.ok(timed[i].startSec >= timed[i - 1].endSec - 1e-6, `${where} @${len}s: graphics overlap`);
    }
  }
}

// 3. Text & titles: every chip converts.
let chips = 0;
for (const pack of DATA.TEXT_PACKS) {
  for (const item of pack.items) {
    const g = T.overlayToGraphic({ ...CORE.buildOverlay(item, {}, "#38D6C4"), startSec: 1, endSec: 3 });
    assert.ok(MG_KINDS.includes(g.type), `${pack.id}: ${item.title}`);
    chips += 1;
  }
}

// 4. Applying: one undo step, aspect + look set, re-apply replaces, hand-made graphics stay.
const store = new EdlStore();
store.addMediaToTimeline({ id: "m1", kind: "video", name: "a.mp4", sourcePath: "/a.mp4", durationSec: 20, durationProbed: true, hasAudio: true }, "V1");
store.addMediaToTimeline({ id: "m2", kind: "video", name: "b.mp4", sourcePath: "/b.mp4", durationSec: 10, durationProbed: true, hasAudio: true }, "V1");
store.commit((d) => d.motionGraphics.push({ id: "hand", type: "callout", text: "MINE", startSec: 1, endSec: 2 }));
assert.equal(T.videoLength(store.edl), 30);
const dims = (ar) => (ar === "16:9" ? { width: 1920, height: 1080 } : ar === "1:1" ? { width: 1080, height: 1080 } : { width: 1080, height: 1920 });
const yt = DATA.TEMPLATES.find((t) => t.aspect === "16:9" && t.transition !== "cut");
const undoDepth = store.undoStack.length;
let n = 0;
store.commit((d) => (n = T.applyTemplateToDraft(d, yt, CORE.fieldValues(yt, {}), { getAspectDimensions: dims })), { reason: "template-apply" });
assert.equal(store.undoStack.length, undoDepth + 1, "one undo step");
assert.equal(store.edl.aspectRatio, "16:9");
assert.equal(store.edl.width, 1920);
assert.ok(n >= 1 && store.edl.motionGraphics.filter((m) => m.templateId === yt.id).length === n);
assert.ok(store.edl.motionGraphics.some((m) => m.id === "hand"), "hand-made graphic kept");
const v1 = store.edl.videoClips.filter((c) => c.track === "V1").sort((a, b) => a.timelineStartSec - b.timelineStartSec);
assert.equal(v1[0].transition, "cut");
assert.equal(v1[1].transition, desktopTransition(yt.transition));
assert.equal(store.edl.templateLook.id, yt.id);
assert.equal(store.edl.templateLook.pending, false);
// Re-apply another template: previous template text is replaced, not stacked.
const other = DATA.TEMPLATES.find((t) => t.id !== yt.id && t.aspect === "9:16");
store.commit((d) => T.applyTemplateToDraft(d, other, CORE.fieldValues(other, { hook: "My own words" }), { getAspectDimensions: dims }), { reason: "template-apply" });
assert.equal(store.edl.motionGraphics.filter((m) => m.templateId === yt.id).length, 0);
assert.ok(store.edl.motionGraphics.filter((m) => m.templateId === other.id).length >= 1);
assert.equal(store.edl.aspectRatio, "9:16");
store.undo();
assert.equal(store.edl.templateLook.id, yt.id, "undo brings the earlier template back");
store.undo();
assert.ok(!store.edl.templateLook && store.edl.motionGraphics.length === 1, "undo removes the template completely");

// No footage yet: look is set, graphics pending.
const empty = createInitialEdl();
assert.equal(T.applyTemplateToDraft(empty, yt, CORE.fieldValues(yt, {}), { getAspectDimensions: dims }), 0);
assert.equal(empty.templateLook.pending, true);
assert.equal(empty.motionGraphics.length, 0);

// 5. Export payload carries the new graphic fields to Rust.
store.commit((d) =>
  d.motionGraphics.push(
    { id: "l", type: "list", text: "Recap", bullets: ["a", "", "b"], startSec: 2, endSec: 4 },
    { id: "c", type: "counter", text: "NOW", prefix: "₹", toValue: 149999, startSec: 5, endSec: 7 }
  )
);
const payload = store.toRustRenderPayload({});
const pl = payload.motionGraphics.find((m) => m.type === "list");
const pc = payload.motionGraphics.find((m) => m.type === "counter");
assert.deepEqual(pl.bullets, ["a", "b"]);
assert.equal(pc.prefix, "₹");
assert.equal(pc.toValue, 149999);

// 6. Counter numbers match lib.rs format_counter_value.
assert.equal(formatCounterValue(149999, 0, 149999, "₹"), "1,49,999");
assert.equal(formatCounterValue(1234567, 0, 1234567, ""), "1,234,567");
assert.equal(formatCounterValue(4.5, 0, 4.5, ""), "4.5");
assert.equal(formatCounterValue(999, 0, 999, "₹"), "999");

// 7. AI / web transition names map onto the desktop set.
assert.equal(desktopTransition("whip_pan"), "whip");
assert.equal(desktopTransition("zoom_in"), "zoom");
assert.equal(desktopTransition("nonsense"), "cut");

// 8. Ideas writer works offline and is repeatable.
const a = CORE.writeIdeas("home workout", "hinglish", "shorts", 1);
const b = CORE.writeIdeas("home workout", "hinglish", "shorts", 1);
assert.deepEqual(a, b);
assert.equal(a.hooks.length, 6);
assert.ok(a.plan.includes("home workout") && a.tags.length > 2);

console.log(`desktop templates: ${DATA.TEMPLATES.length} templates x ${LENGTHS.length} lengths (${graphicsChecked} graphics), ${chips} text styles, all checks passed`);
