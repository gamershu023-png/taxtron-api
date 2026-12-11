// node tests/bg-key.test.mjs — background removal helpers (desktop/bg-key-core.js).
import assert from "node:assert/strict";
import fs from "node:fs";

const k = await import("../desktop/bg-key-core.js");

// normalize: unknown modes off, defaults per mode, clamps
assert.equal(k.normalizeBgKey(null), null);
assert.equal(k.normalizeBgKey({ mode: "person" }), null);
assert.deepEqual(k.normalizeBgKey({ mode: "green" }), { mode: "green", color: "#00B140", similarity: 0.15, blend: 0.08, backdrop: "none", backdropColor: "#101826" });
assert.equal(k.normalizeBgKey({ mode: "blue" }).color, "#0047BB");
const c = k.normalizeBgKey({ mode: "color", color: "#ff00ff", similarity: 9, blend: -1, backdrop: "weird", backdropColor: "nope" });
assert.deepEqual([c.color, c.similarity, c.blend, c.backdrop, c.backdropColor], ["#FF00FF", 0.6, 0, "none", "#101826"]);

// keying: the key colour vanishes, skin/red stays, near-key is soft
const key = k.normalizeBgKey({ mode: "green" });
assert.equal(k.keyAlpha(0, 177, 64, key), 0);
assert.equal(k.keyAlpha(220, 40, 40, key), 1);
assert.equal(k.keyAlpha(224, 172, 150, key), 1); // skin tone
const soft = k.keyAlpha(40, 150, 80, key);
assert.ok(soft >= 0 && soft < 1, `near-green should be soft or gone, got ${soft}`);

// image data: alpha + despill
const px = new Uint8ClampedArray([0, 177, 64, 255, 220, 40, 40, 255]);
k.keyImageData(px, key);
assert.equal(px[3], 0);
assert.equal(px[7], 255);

// auto-detect from frame edges
function frame(w, h, edge, centre) {
  const d = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const inner = x > w * 0.3 && x < w * 0.7 && y > h * 0.2 && y < h * 0.8;
      d.set([...(inner ? centre : edge), 255], (y * w + x) * 4);
    }
  return d;
}
assert.equal(k.guessKeyColor(frame(64, 36, [0, 177, 64], [220, 40, 40]), 64, 36).mode, "green");
assert.equal(k.guessKeyColor(frame(64, 36, [10, 60, 200], [220, 40, 40]), 64, 36).mode, "blue");
assert.equal(k.guessKeyColor(frame(64, 36, [120, 120, 120], [220, 40, 40]), 64, 36), null); // grey wall: no guess

// the ffmpeg filter text matches what the Rust renderer builds
assert.equal(k.ffmpegKeyFilter({ mode: "green", similarity: 0.2, blend: 0.05 }), "format=yuva444p,chromakey=color=0x00B140:similarity=0.2:blend=0.05,despill=type=green,format=rgba");
assert.equal(k.ffmpegKeyFilter({ mode: "color", color: "#123456" }), "format=yuva444p,chromakey=color=0x123456:similarity=0.15:blend=0.08,format=rgba");
const rust = fs.readFileSync(new URL("../src-tauri/src/render_core.rs", import.meta.url), "utf8");
assert.ok(rust.includes('"format=yuva444p,chromakey=color=0x{}:similarity={}:blend={}{despill},format=rgba"'), "Rust key filter text changed: update ffmpegKeyFilter too");
assert.ok(rust.includes('"blue" => "0047BB"') && rust.includes('_ => "00B140"'), "default key colours match");

console.log("bg-key: all tests passed");
