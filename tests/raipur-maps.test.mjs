// The maps of the Raipur game: every map has its files and page text, and every main temple can be built and entered.
// Run: node tests/raipur-maps.test.mjs
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { MAPS } from "../scripts/raipur-pages.mjs";
import { REGIONS } from "../raipur-game/src/places.js";
import { MORE_REGIONS, MORE_SHRINES } from "../raipur-game/src/more.js";

const at = (p) => new URL(p, import.meta.url), built = readFileSync(at("../raipur-game/src/temples.js"), "utf8"), hills = readFileSync(at("../raipur-game/src/devi.js"), "utf8"), places = readFileSync(at("../guard/raipur/places.html"), "utf8");
for (const m of MAPS) {
  const dir = m.id === "raipur" ? "" : m.id + "/";
  for (const f of ["map.json", "roads.bin", "buildings.bin"]) assert.ok(existsSync(at(`../guard/raipur/${dir}${f}`)), `${m.id}: ${f} is missing`);
  assert.match(places, new RegExp(`id="${m.id}"[^]*?<p>[^ <]`), `${m.id}: no line in MAP_NOTES`);
}
for (const [id, s] of Object.entries(MORE_SHRINES)) {
  const r = MORE_REGIONS[s.reg]; if (!s.main) continue;
  assert.ok(r, `${id}: unknown map ${s.reg}`);
  assert.ok(s.st || r.temples.some((t) => t[0] === id) || new RegExp(`^  ${id}\\(S, p, sign`, "m").test(built) || hills.includes(`raise(S, p, '${id}'`), `${id}: nothing builds this temple, so nobody can go in`);
}
for (const id of Object.keys(MORE_REGIONS)) assert.ok(Object.values(MORE_SHRINES).some((s) => s.main && s.reg === id), `${id}: no main temple`);
// Signs on the roads and the map of all maps: from every map you can drive to every other one, and every map has a metro.
const links = JSON.parse(readFileSync(at("../raipur-game/src/links.json"))), world = JSON.parse(readFileSync(at("../guard/raipur/world.json"))), seen = new Set(["raipur"]);
for (const id of seen) for (const l of links[id]) seen.add(l[5]);
for (const m of MAPS) {
  assert.ok(seen.has(m.id), `${m.id}: no road leads there (run raipur-game/build-links.cjs)`);
  assert.ok(links[m.id]?.length, `${m.id}: no road leads out`);
  assert.ok(world.metro[m.id]?.length > 3 && world.hub[m.id], `${m.id}: missing on the map of all maps`);
}
// My district: 33 cards, each with a real place of its map, and a mountain skyline for every map.
const cards = [...readFileSync(at("../raipur-game/src/zila.js"), "utf8").split("const CARD")[1].split("\n];")[0].matchAll(/^ {2}\['(\w+)', '(\w+)', /gm)];
assert.equal(cards.length, 33);
for (const [, map, id] of cards) assert.ok(REGIONS[map]?.places.concat(REGIONS[map].big || []).some((q) => q[0] === id), `${map}: My district points to ${id}, which is not on that map`);
for (const m of MAPS) assert.ok(existsSync(at(`../guard/raipur/${m.id === "raipur" ? "" : m.id + "/"}far.bin`)), `${m.id}: no skyline (far.py)`);
console.log("raipur maps: all passed");
