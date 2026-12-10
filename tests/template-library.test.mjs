// Run: node tests/template-library.test.mjs
// Checks the /edit template library: every template only uses looks the editor can draw,
// every {placeholder} has a fill-in box, and text graphics never overlap or run past the
// video on any length from 2 seconds to 5 minutes.
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root = new URL("../edit/", import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, root), "utf8");

const timers = [];
const doc = {
  readyState: "complete",
  querySelector: () => null,
  querySelectorAll: () => [],
  createElement: () => ({ setAttribute() {}, appendChild() {}, addEventListener() {}, style: {} }),
  addEventListener() {}
};
const win = {
  document: doc,
  localStorage: { getItem: () => null, setItem() {} },
  setTimeout: (fn) => timers.push(fn),
  clearInterval() {},
  setInterval: () => 0,
  location: { search: "", hash: "" },
  matchMedia: () => ({ matches: false })
};
win.window = win;
const ctx = vm.createContext({ window: win, document: doc, console, Math, Number, String, Object, Array, Set, Map, JSON, Date, URLSearchParams });
vm.runInContext(read("edl-engine.js"), ctx);
vm.runInContext(read("template-library-data.js"), ctx);
vm.runInContext(read("template-core.js"), ctx);
vm.runInContext(read("template-library.js"), ctx);

const EDL = win.TaxtronEDL;
const DATA = win.BelvoidTemplateData;
const LIB = win.BelvoidTemplateLibrary;
assert.ok(EDL && DATA && LIB, "modules load");

const studioHtml = read("index.html");
const optionValues = (selectId) => {
  const block = studioHtml.split(`id="${selectId}"`)[1].split("</select>")[0];
  return [...block.matchAll(/value="([^"]+)"/g)].map((m) => m[1]);
};
const THEMES = optionValues("captionStyleSelect");
const GRADES = optionValues("colorGradeSelect");
const TRANSITIONS = optionValues("defaultTransitionSelect");
const FAMILIES = ["brand", "vlog", "2d", "3d_captions", "3d_graphics"];
const CATS = DATA.CATEGORIES.map((c) => c.id);

assert.ok(DATA.TEMPLATES.length >= 40, `at least 40 templates (have ${DATA.TEMPLATES.length})`);
const ids = new Set();
for (const t of DATA.TEMPLATES) {
  const where = `template ${t.id}`;
  assert.ok(/^[a-z0-9-]+$/.test(t.id), `${where}: id is url-safe`);
  assert.ok(!ids.has(t.id), `${where}: id is unique`);
  ids.add(t.id);
  assert.ok(["9:16", "16:9", "1:1"].includes(t.aspect), `${where}: aspect`);
  assert.ok(FAMILIES.includes(t.family), `${where}: family ${t.family}`);
  assert.ok(THEMES.includes(t.caption.theme), `${where}: caption theme ${t.caption.theme}`);
  assert.ok(GRADES.includes(t.grade), `${where}: grade ${t.grade}`);
  assert.ok(TRANSITIONS.includes(t.transition), `${where}: transition ${t.transition}`);
  assert.ok(CATS.includes(t.cat) && t.cat !== "all", `${where}: category ${t.cat}`);
  assert.ok(t.name && t.does && t.prompt, `${where}: has name, description and AI direction`);
  assert.ok(t.scenes.length >= 1 && t.scenes[0].at === "start", `${where}: starts with an opening graphic`);

  const keys = new Set((t.fields || []).map((f) => f.key));
  const texts = [t.prompt, t.corner || ""];
  for (const s of t.scenes) {
    assert.ok(EDL.VALID_OVERLAY_TYPES.includes(s.ov.type), `${where}: overlay type ${s.ov.type}`);
    assert.ok(s.ov.type !== "slate", `${where}: no full-screen slate at the start`);
    texts.push(s.ov.title, s.ov.subtitle, ...(s.ov.bullets || []), String(s.ov.toValue ?? ""));
  }
  for (const txt of texts) {
    for (const m of String(txt).matchAll(/\{(\w+)\}/g)) {
      const k = m[1].charAt(0).toLowerCase() + m[1].slice(1);
      assert.ok(keys.has(k), `${where}: {${m[1]}} has a fill-in box`);
    }
  }

  const values = LIB.fieldValues(t, {});
  for (const D of [2, 3.5, 6, 8.5, 12, 15, 30, 60, 300]) {
    const ovs = LIB.buildTemplateOverlays(t, values, D);
    assert.ok(ovs.length >= 1, `${where} @${D}s: at least one graphic`);
    let prev = -1;
    for (const ov of ovs) {
      assert.ok(ov.startSec >= 0 && ov.endSec <= D + 1e-6, `${where} @${D}s: inside the video`);
      assert.ok(ov.endSec - ov.startSec >= 0.6, `${where} @${D}s: long enough to read`);
      assert.ok(ov.startSec >= prev, `${where} @${D}s: no overlap`);
      assert.ok(!/\{\w+\}/.test(ov.title + ov.subtitle + ov.bullets.join("")), `${where} @${D}s: placeholders filled`);
      assert.ok(Number.isFinite(ov.toValue), `${where}: counter value is a number`);
      prev = ov.endSec;
    }
    if (D >= 30) assert.equal(ovs.length, t.scenes.length, `${where} @${D}s: long videos keep every graphic`);
  }

  // The editor's own normaliser keeps creator-locked graphics exactly where we put them.
  const clips = new Map([["c1", { clipId: "c1", fileName: "talk.mp4", durationSec: 20, width: 1080, height: 1920 }]]);
  const edl = EDL.buildDefaultEdl([...clips.values()]);
  const raw = EDL.serializeEdlForApi(edl);
  raw.overlays = LIB.buildTemplateOverlays(t, values, 20).map((o) => ({ ...o, userLocked: true }));
  const norm = EDL.normalizeEdl(raw, clips);
  assert.equal(norm.overlays.length, raw.overlays.length, `${where}: editor keeps all graphics`);
}

// Placeholder fill: {Topic} capitalises, unknown keys stay visible.
assert.equal(LIB.fillText("{Topic} tips for {topic}", { topic: "editing" }), "Editing tips for editing");
assert.equal(LIB.fillText("Hi {nobody}", {}), "Hi {nobody}");

for (const pack of DATA.TEXT_PACKS) {
  assert.ok(pack.items.length >= 4, `text pack ${pack.id} has items`);
  for (const it of pack.items) assert.ok(EDL.VALID_OVERLAY_TYPES.includes(it.type) && it.title, `text pack ${pack.id}: ${it.title}`);
}
for (const L of ["en", "hinglish"]) {
  assert.ok(DATA.IDEAS.hooks[L].length >= 10 && DATA.IDEAS.titles[L].length >= 5, `ideas in ${L}`);
}

console.log(`template library: ${DATA.TEMPLATES.length} templates, ${DATA.TEXT_PACKS.reduce((a, p) => a + p.items.length, 0)} text styles, all checks passed`);
