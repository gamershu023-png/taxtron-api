// node tests/starter.test.mjs — "Get top output" helpers (desktop/starter-core.js) + tour steps.
import assert from "node:assert/strict";
const s = await import("../desktop/starter-core.js");
globalThis.window = globalThis;
await import("../edit/template-library-data.js");
const ids = globalThis.BelvoidTemplateData.TEMPLATES.map((t) => t.id);
let n = 0;
const t = (name, fn) => { fn(); n++; console.log("ok", name); };

t("every suggested template exists in the library", () => {
  for (const list of Object.values(s.STARTER_TEMPLATES)) for (const id of list) assert.ok(ids.includes(id), id);
  for (const m of [1, 3, 6, 9, 10, 12]) for (const id of s.festivalTemplates(new Date(2026, m - 1, 5))) assert.ok(ids.includes(id), `${id} (month ${m})`);
});
t("festival picks follow the calendar", () => {
  assert.equal(s.festivalTemplates(new Date(2026, 9, 20))[0], "diwali-offer");
  assert.equal(s.festivalTemplates(new Date(2026, 11, 20))[0], "new-year");
  assert.equal(s.festivalTemplates(new Date(2026, 2, 1))[0], "holi");
  assert.equal(s.festivalTemplates(new Date(2026, 7, 1))[0], "independence");
});
t("templatesForGoal filters to available and falls back to short", () => {
  assert.deepEqual(s.templatesForGoal("short", { available: ["three-tips"] }), ["three-tips"]);
  assert.deepEqual(s.templatesForGoal("nope"), s.STARTER_TEMPLATES.short);
  assert.equal(s.templatesForGoal("festival", { date: new Date(2026, 9, 1) })[0], "diwali-offer");
});
t("price adds transcript + voiceover, everything else free", () => {
  const e = s.starterEstimate({ autopilotCredits: 2, voiceCredits: 1, beatSync: true, brand: true });
  assert.equal(e.credits, 3);
  assert.match(e.text, /About 3 credits/);
  assert.match(e.text, /beat sync/);
  assert.match(e.text, /your brand/);
  const f = s.starterEstimate({});
  assert.equal(f.credits, 0);
  assert.match(f.text, /^Free\./);
});
t("topic goes into the template's main text field", () => {
  const T = globalThis.BelvoidTemplateData.TEMPLATES;
  const by = (id) => T.find((x) => x.id === id);
  assert.equal(s.topicFieldOf(by("three-tips")), "topic");
  assert.equal(s.topicFieldOf(by("viral-hook")), "hook");
  assert.equal(s.topicFieldOf(by("yt-explainer")), "title");
  assert.equal(s.topicFieldOf(by("shop-offer")), null);
});
const tour = await import("../desktop/tour.js");
assert.equal(tour.TOUR_STEPS.length, 5);
const fake = { getBoundingClientRect: () => ({ width: 50, height: 20, top: 10, left: 10, bottom: 30, right: 60 }) };
globalThis.innerWidth = 1200; globalThis.innerHeight = 800;
const got = tour.resolveSteps(tour.TOUR_STEPS, (sel) => (sel === "#creatorTopBtn" ? null : fake));
assert.equal(got.length, 5, "falls back to the AI menu when the creator button is hidden");
assert.equal(tour.resolveSteps(tour.TOUR_STEPS, () => null).length, 0);
console.log(`starter: ${n + 1} checks passed`);
