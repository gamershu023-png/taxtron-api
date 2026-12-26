// The maps of the Raipur game: every map has its files and page text, and every main temple can be built and entered.
// Run: node tests/raipur-maps.test.mjs
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { MAPS } from "../scripts/raipur-pages.mjs";
import { MORE_REGIONS, MORE_SHRINES } from "../raipur-game/src/more.js";

const at = (p) => new URL(p, import.meta.url), built = readFileSync(at("../raipur-game/src/temples.js"), "utf8"), places = readFileSync(at("../guard/raipur/places.html"), "utf8");
for (const m of MAPS) {
  const dir = m.id === "raipur" ? "" : m.id + "/";
  for (const f of ["map.json", "roads.bin", "buildings.bin"]) assert.ok(existsSync(at(`../guard/raipur/${dir}${f}`)), `${m.id}: ${f} is missing`);
  assert.match(places, new RegExp(`id="${m.id}"[^]*?<p>[^ <]`), `${m.id}: no line in MAP_NOTES`);
}
for (const [id, s] of Object.entries(MORE_SHRINES)) {
  const r = MORE_REGIONS[s.reg]; if (!s.main) continue;
  assert.ok(r, `${id}: unknown map ${s.reg}`);
  assert.ok(r.temples.some((t) => t[0] === id) || new RegExp(`^  ${id}\\(S, p, sign`, "m").test(built), `${id}: nothing builds this temple, so nobody can go in`);
}
for (const id of Object.keys(MORE_REGIONS)) assert.ok(Object.values(MORE_SHRINES).some((s) => s.main && s.reg === id), `${id}: no main temple`);
console.log("raipur maps: all passed");
