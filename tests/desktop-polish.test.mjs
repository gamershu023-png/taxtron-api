// Studio polish: export presets, sticker catalogue, and that every new command has a menu or key.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PLATFORM_PRESETS, matchPlatformPreset, BITRATE_PRESETS, RESOLUTIONS, FRAME_RATES } from "../desktop/export-modal.js";
import { STICKERS } from "../desktop/effects-browser.js";
import { KEYMAP } from "../desktop/shortcuts.js";

const ids = new Set();
for (const p of PLATFORM_PRESETS) {
  assert(!ids.has(p.id), `duplicate preset ${p.id}`);
  ids.add(p.id);
  assert(RESOLUTIONS.some((r) => r.value === p.res), `${p.id}: unknown resolution`);
  assert(FRAME_RATES.includes(p.fps), `${p.id}: unknown fps`);
  assert(BITRATE_PRESETS[p.bitrate], `${p.id}: unknown bitrate`);
  assert(p.aspect === null || ["16:9", "9:16", "1:1", "4:5"].includes(p.aspect), `${p.id}: bad aspect`);
}
assert.equal(matchPlatformPreset({ res: 1080, fps: 30, bitrate: "social" }, "9:16")?.id, "shorts");
assert.equal(matchPlatformPreset({ res: 2160, fps: 30, bitrate: "high" }, "16:9")?.id, "youtube4k");
assert.equal(matchPlatformPreset({ res: 720, fps: 30, bitrate: "small" }, "4:5")?.id, "share");
assert.equal(matchPlatformPreset({ res: 1080, fps: 60, bitrate: "quality" }, "16:9"), null);

const sids = new Set();
for (const s of STICKERS) {
  assert(!sids.has(s.id), `duplicate sticker ${s.id}`);
  sids.add(s.id);
  assert(s.w >= 64 && s.h >= 64 && s.w <= 1024 && s.h <= 1024, `${s.id}: size`);
  assert(["buttons", "tags", "shapes", "emoji"].includes(s.group), `${s.id}: group`);
}

const combos = KEYMAP.map((k) => k[0]);
assert.equal(new Set(combos).size, combos.length, "a key is bound twice");
for (const id of ["edit.trimStart", "edit.trimEnd", "app.preferences"]) assert(KEYMAP.some((k) => k[1] === id), `${id} has no key`);

const shell = readFileSync(new URL("../desktop/belvoid-shell.js", import.meta.url), "utf8");
for (const id of ["edit.trimStart", "edit.trimEnd", "app.preferences", "effects.open", "sticker.subscribe"]) assert(shell.includes(`"${id}"`), `${id} missing from menus`);
const html = readFileSync(new URL("../desktop/index.html", import.meta.url), "utf8");
assert(html.includes('href="polish.css"') && html.includes('id="dock-effects"') && html.includes('data-dock="effects"'));

console.log(`desktop polish: ${PLATFORM_PRESETS.length} export presets, ${STICKERS.length} stickers, keys and menus ok`);
