// The Android app of the Raipur game: which look a phone starts with, and that site and app belong together.
// Run: node tests/raipur-app.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8"), app = read("raipur-game/src/app.js");
const chip = new Function(app.slice(app.indexOf("function chip"), app.indexOf("/** Once, and only")) + "return chip")();
for (const [name, mem, want] of [["ANGLE (Qualcomm, Adreno (TM) 740, OpenGL ES 3.2)", 8, "high"], ["Adreno (TM) 830", 8, "high"], ["Mali-G715", 8, "high"], ["Immortalis-G720 MC12", 8, "high"], ["Xclipse 940", 8, "high"], ["Mali-G78", 8, "high"],
  ["Adreno (TM) 740", 4, "mid"], ["Adreno (TM) 695", 8, "mid"], ["Adreno (TM) 642L", 8, "mid"], ["Mali-G610 MC4", 8, "mid"], ["Mali-G77", 8, "mid"],
  ["Adreno (TM) 619", 8, "low"], ["Adreno (TM) 610", 4, "low"], ["Mali-G57 MC2", 8, "low"], ["Mali-G52", 4, "low"], ["PowerVR Rogue GE8320", 4, "low"], ["Adreno (TM) 740", 2, "low"], ["", undefined, "low"]]) assert.equal(chip(name, mem), want, `${name}, ${mem} GB`);
const links = JSON.parse(read("guard/raipur/assetlinks.json"))[0].target, gradle = read("raipur-game/android/app/build.gradle");
assert.ok(gradle.includes(`applicationId '${links.package_name}'`)); for (const f of links.sha256_cert_fingerprints) assert.match(f, /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/);
assert.ok(JSON.parse(read("vercel.json")).headers.some((h) => h.source === "/guard/raipur/sw.js" && h.headers.some((x) => x.key === "Service-Worker-Allowed" && x.value === "/raipur")), "sw.js may look after /raipur");
// Every district of the game is offered for download, and the files are named the way sw.js keeps them.
const { DISTRICTS, DIVISIONS, divOf } = await import("../raipur-game/src/places.js"), built = read("guard/raipur/app.js"); for (const d of DISTRICTS) for (const id of d[2]) assert.ok(built.includes(`"${id}"`), `${id} is missing in guard/raipur/app.js: node raipur-game/build.mjs`);
for (const d of DISTRICTS) assert.ok(DIVISIONS[divOf(d)], `${d[1]} has no division, so the app would not list it`);
assert.match(read("raipur-game/src/sw.js"), /NAME = 'raipur-1'/); assert.match(app, /caches\.open\('raipur-1'\)/);
console.log("raipur app: all passed");
