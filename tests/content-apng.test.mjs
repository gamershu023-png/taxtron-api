// node tests/content-apng.test.mjs — animated library items are saved as APNG (frames joined by
// content-core.assembleApng). This checks real FFmpeg reads them with transparency, the right frame
// count, and loops them when asked (-ignore_loop 0, as the desktop renderer does for .apng inputs).
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

await import("../edit/content-core.js");
const C = globalThis.BelvoidContentCore;

let ffmpeg = "ffmpeg";
try {
  execFileSync(ffmpeg, ["-version"], { stdio: "ignore" });
} catch {
  console.log("content-apng: ffmpeg not found, skipped");
  process.exit(0);
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bv-apng-"));
// 12 RGBA frames: a red square moving over a transparent background.
execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-filter_complex", "color=c=black@0.0:s=64x48:r=12:d=1,format=rgba[bg];color=c=red:s=20x20:r=12:d=1,format=rgba[sq];[bg][sq]overlay=x='t*40':y=8:format=auto,format=rgba", "-frames:v", "12", path.join(dir, "f%02d.png")]);
const frames = fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort().map((f) => new Uint8Array(fs.readFileSync(path.join(dir, f))));
assert.equal(frames.length, 12);

// CRC matches the PNG spec's check value
assert.equal(C.crc32(new TextEncoder().encode("123456789")), 0xcbf43926);

const apng = C.assembleApng(frames, { fps: 12 });
const out = path.join(dir, "anim.apng");
fs.writeFileSync(out, apng);
const chunks = C.readChunks(apng).map((c) => c.type);
assert.equal(chunks.filter((t) => t === "fcTL").length, 12);
assert.ok(chunks.includes("acTL") && chunks.includes("fdAT"));

// FFmpeg decodes every frame with alpha
const probe = execFileSync("ffprobe", ["-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=codec_name,pix_fmt,nb_read_frames,width,height", "-of", "json", out]).toString();
const st = JSON.parse(probe).streams[0];
assert.equal(st.codec_name, "apng");
assert.equal(st.pix_fmt, "rgba");
assert.equal(Number(st.nb_read_frames), 12);
assert.equal(st.width, 64);

// Pixel check: frame 0 top-left is transparent, the square is red and opaque.
const raw = execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-i", out, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgba", "-"]);
const px = (x, y) => Array.from(raw.subarray((y * 64 + x) * 4, (y * 64 + x) * 4 + 4));
assert.equal(px(60, 40)[3], 0, "background stays transparent");
assert.deepEqual(px(5, 12), [255, 0, 0, 255]);

// Looping: with -ignore_loop 0 a 1 s animation fills 3 s.
const looped = execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-ignore_loop", "0", "-i", out, "-t", "3", "-f", "null", "-"], { stdio: ["ignore", "pipe", "pipe"] });
void looped;
const count = execFileSync(ffmpeg, ["-hide_banner", "-ignore_loop", "0", "-i", out, "-t", "3", "-vf", "fps=12", "-f", "framecrc", "-"], { stdio: ["ignore", "pipe", "ignore"] })
  .toString()
  .split("\n")
  .filter((l) => /^0,/.test(l)).length;
assert.ok(count >= 35, `looped frames: ${count}`);

// Overlay on video keeps the transparency (what the desktop export does on V2+).
const comp = path.join(dir, "comp.png");
execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "color=c=blue:s=64x48:d=1", "-ignore_loop", "0", "-i", out, "-filter_complex", "[1:v]format=rgba[o];[0:v][o]overlay=0:0:eof_action=pass", "-frames:v", "1", comp]);
const c2 = execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-i", comp, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]);
const rgb = (x, y) => Array.from(c2.subarray((y * 64 + x) * 3, (y * 64 + x) * 3 + 3));
assert.ok(rgb(60, 40)[2] > 200 && rgb(60, 40)[0] < 30, "blue shows through the transparent part");
assert.ok(rgb(5, 12)[0] > 200 && rgb(5, 12)[2] < 40, "red square on top");

// Mismatched frames are refused (the app then falls back to a still PNG).
const small = new Uint8Array(execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "color=c=red:s=32x32", "-frames:v", "1", "-f", "image2pipe", "-c:v", "png", "-"]));
assert.throws(() => C.assembleApng([frames[0], small]), /differ/);

fs.rmSync(dir, { recursive: true, force: true });
console.log("content-apng: APNG assembly, alpha, frame count, looping and overlay pass");
