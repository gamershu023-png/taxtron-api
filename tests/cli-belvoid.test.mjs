// Run: node tests/cli-belvoid.test.mjs
// The belvoid CLI, belvoid-engine and belvoid-mcp: presets match the app, sign-in loopback rules,
// and (when FFmpeg and the engine are available) a full run on a generated talking clip:
// new project -> silences -> transcribe (stand-in AI server) -> Edit Ops plan -> render -> frame ->
// SRT -> variants -> the MCP server over stdio. Builds the engine with cargo when it is missing.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(ROOT, "cli", "belvoid.mjs");
const MCP = path.join(ROOT, "cli", "belvoid-mcp.mjs");
let n = 0;
const ok = (name) => {
  n += 1;
  console.log(`ok ${n} - ${name}`);
};
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, `${msg}: ${a} vs ${b}`);

// ------------------------------------------------------------------ presets = the app's Export window
{
  const src = fs.readFileSync(path.join(ROOT, "desktop", "export-modal.js"), "utf8");
  const grab = (name, open, close) => {
    const i = src.indexOf(`export const ${name} = ${open}`);
    assert.ok(i >= 0, `${name} in export-modal.js`);
    let depth = 0;
    for (let j = src.indexOf(open, i); j < src.length; j++) {
      if (src[j] === open) depth++;
      if (src[j] === close && --depth === 0) return Function(`return ${src.slice(src.indexOf(open, i), j + 1)}`)();
    }
    throw new Error(name);
  };
  const P = await import(pathToFileURL(path.join(ROOT, "cli", "lib", "presets.mjs")).href);
  assert.deepEqual(P.PLATFORM_PRESETS, grab("PLATFORM_PRESETS", "[", "]"));
  assert.deepEqual(P.BITRATE_PRESETS, grab("BITRATE_PRESETS", "{", "}"));
  assert.equal(P.findPreset("reels").id, "shorts");
  ok("export presets match desktop/export-modal.js");
}

// ------------------------------------------------------------------ plan shapes go through Edit Ops
{
  const { normalizePlan } = await import(pathToFileURL(path.join(ROOT, "cli", "lib", "ops.mjs")).href);
  const a = await normalizePlan([{ op: "cut_range", startSec: 1, endSec: 2 }]);
  const b = await normalizePlan({ steps: [{ op: "cut_range", args: { startSec: 1, endSec: 2 }, why: "x" }] });
  const c = await normalizePlan({ steps: [{ id: "k", text: "x", op: { op: "cut_range", startSec: 1, endSec: 2 } }] });
  for (const p of [a, b, c]) assert.deepEqual(p.steps[0].args, { startSec: 1, endSec: 2 });
  ok("flat, recipe and Copilot step shapes all normalize");
}

// ------------------------------------------------------------------ sign-in loopback
{
  const { waitForBrowserCredential } = await import(pathToFileURL(path.join(ROOT, "cli", "lib", "auth.mjs")).href);
  let target = null;
  const pending = waitForBrowserCredential({ onUrl: (url, info) => (target = info), timeoutMs: 10_000 });
  while (!target) await new Promise((r) => setTimeout(r, 10));
  const base = `http://127.0.0.1:${target.port}`;
  const pre = await fetch(`${base}/callback`, { method: "OPTIONS", headers: { Origin: "https://taxtron.in" } });
  assert.equal(pre.status, 204);
  assert.equal(pre.headers.get("access-control-allow-origin"), "https://taxtron.in");
  assert.equal(pre.headers.get("access-control-allow-private-network"), "true");
  const evil = await fetch(`${base}/callback`, { method: "OPTIONS", headers: { Origin: "https://evil.example" } });
  assert.equal(evil.headers.get("access-control-allow-origin"), "https://taxtron.in");
  const bad = await fetch(`${base}/callback`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ state: "wrong", idToken: "x" }) });
  assert.equal(bad.status, 403);
  const good = await fetch(`${base}/callback`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ state: target.state, idToken: "google-id-token", email: "a@b.c" }) });
  assert.equal(good.status, 200);
  const got = await pending;
  assert.equal(got.idToken, "google-id-token");
  ok("login loopback: CORS for taxtron.in only, wrong state refused, right state accepted");
}

// ------------------------------------------------------------------ end to end on a generated clip
const hasFfmpeg = spawnSync("ffmpeg", ["-version"]).status === 0;
const exe = process.platform === "win32" ? "belvoid-engine.exe" : "belvoid-engine";
const enginePath = path.join(ROOT, "cli", "engine", "target", "release", exe);
if (hasFfmpeg && !fs.existsSync(enginePath) && !process.env.BELVOID_ENGINE && spawnSync("cargo", ["--version"]).status === 0) {
  console.log("# building belvoid-engine (cargo build --release) ...");
  const b = spawnSync("cargo", ["build", "--release", "--manifest-path", path.join(ROOT, "cli", "engine", "Cargo.toml")], { stdio: "inherit" });
  assert.equal(b.status, 0, "engine build");
}
if (!hasFfmpeg || (!fs.existsSync(enginePath) && !process.env.BELVOID_ENGINE)) {
  console.log(`# skipping end-to-end part: ${hasFfmpeg ? "no belvoid-engine (needs cargo)" : "ffmpeg not installed"}`);
  console.log(`\n${n} CLI checks passed`);
  process.exit(0);
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "belvoid-cli-test-"));
const talk = path.join(dir, "talk.mp4");
const music = path.join(dir, "music.wav");
// 12 s, 1280x720, a tone with pauses at 3-5 s and 8-9.5 s (like tests/smoke/make-media.sh).
spawnSync("ffmpeg", ["-loglevel", "error", "-y", "-f", "lavfi", "-i", "testsrc2=size=1280x720:rate=30:duration=12", "-f", "lavfi", "-i", "sine=frequency=300:duration=12", "-af", "volume='if(between(t,3,5)+between(t,8,9.5),0,1)':eval=frame", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-shortest", talk]);
spawnSync("ffmpeg", ["-loglevel", "error", "-y", "-f", "lavfi", "-i", "sine=frequency=523:duration=20", "-af", "volume=0.3", music]);
assert.ok(fs.existsSync(talk) && fs.existsSync(music), "test media");

// Stand-in for taxtron.in/api/transcribe.
const words = [];
for (const [a, b, text] of [[0.2, 2.8, "hello everyone welcome um back"], [5.1, 7.9, "today three quick tips"], [9.6, 11.8, "follow for uh more"]]) {
  const ws = text.split(" ");
  ws.forEach((t, i) => words.push({ text: t, start: a + ((b - a) * i) / ws.length, end: a + ((b - a) * (i + 0.8)) / ws.length }));
}
let aiCalls = 0;
const ai = http.createServer((req, res) => {
  let body = "";
  req.on("data", (d) => (body += d));
  req.on("end", () => {
    aiCalls++;
    const b = JSON.parse(body || "{}");
    const auth = req.headers.authorization === "Bearer test-token";
    const okReq = auth && req.url === "/api/transcribe" && b.audioBase64 && b.durationSec > 0 && b.audioMimeType === "audio/mpeg";
    res.writeHead(okReq ? 200 : 400, { "Content-Type": "application/json" });
    res.end(JSON.stringify(okReq ? { words: words.filter((w) => w.start < b.durationSec), language: "en", creditsCharged: 1 } : { error: "bad request" }));
  });
});
await new Promise((r) => ai.listen(0, "127.0.0.1", r));
const env = { ...process.env, BELVOID_API: `http://127.0.0.1:${ai.address().port}/api`, BELVOID_TOKEN: "test-token", BELVOID_HOME: path.join(dir, "home") };

function belvoid(...args) {
  return new Promise((resolve) => {
    const p = spawn(process.execPath, [CLI, ...args], { cwd: dir, env });
    let out = "";
    let err = "";
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (err += d));
    p.on("close", (code) => {
      let json = null;
      try {
        json = JSON.parse(out);
      } catch {
        /* text output */
      }
      resolve({ code, json, out, err });
    });
  });
}
const must = async (...args) => {
  const r = await belvoid(...args);
  assert.equal(r.code, 0, `belvoid ${args.join(" ")} failed: ${r.out} ${r.err}`);
  return r.json;
};

try {
  const v = await must("version");
  assert.ok(v.engine.version && v.engine.ffmpeg && v.editOps, JSON.stringify(v));
  ok("version finds the engine, FFmpeg and Edit Ops");

  const probe = await must("probe", talk);
  near(probe.durationSec, 12, 0.1, "probe length");
  assert.equal(probe.width, 1280);
  assert.equal(probe.hasAudio, true);
  ok("probe");

  const proj = path.join(dir, "talk.belvoid");
  const info = await must("new", talk, "-o", proj);
  assert.equal(info.aspect, "16:9");
  assert.equal(info.video.length, 1);
  const clipId = info.video[0].id;
  const saved = JSON.parse(fs.readFileSync(proj, "utf8"));
  assert.equal(saved.format, "belvoid-project");
  assert.equal(saved.media[0].sourcePath, talk);
  assert.equal((await belvoid("new", talk, "-o", proj)).code, 1, "new never overwrites a project");
  ok("new makes a Studio project (same file format as the app) and never overwrites one");

  const sil = await must("silence", proj);
  assert.equal(sil.silences.length, 2, JSON.stringify(sil.silences));
  near(sil.silences[0].ts, 3, 0.15, "first pause");
  near(sil.silences[1].te, 9.5, 0.15, "second pause end");
  assert.equal(sil.silences[0].clipId, clipId);
  ok("silence finds the two pauses in timeline seconds");

  const est = await belvoid("transcribe", proj);
  assert.equal(est.code, 2);
  assert.equal(est.json.needsConfirmation, true);
  assert.equal(est.json.estimatedCredits, 1);
  assert.equal(aiCalls, 0, "no AI call before the user agrees");
  const tr = await must("transcribe", proj, "--yes");
  assert.equal(tr.transcribed[0].words, words.length);
  const again = await must("transcribe", proj, "--yes");
  assert.equal(again.transcribed.length, 0, "cached transcript is reused");
  const text = await belvoid("transcript", proj, "--text");
  assert.match(text.out, /hello everyone/);
  ok("transcribe asks first, sends the app's request, stores words, reuses the cache");

  // Guard: removing more than 40% needs the user's OK.
  const big = path.join(dir, "big.json");
  fs.writeFileSync(big, JSON.stringify({ steps: [{ op: "cut_range", args: { startSec: 0, endSec: 9 } }] }));
  const guarded = await belvoid("apply", proj, big);
  assert.equal(guarded.code, 3);
  assert.equal(guarded.json.needsConfirm, true);
  assert.equal(JSON.parse(fs.readFileSync(proj, "utf8")).edl.videoClips.length, 1, "project unchanged");
  ok("40% removal guard stops a big cut and leaves the project unchanged");

  const plan = path.join(dir, "plan.json");
  fs.writeFileSync(
    plan,
    JSON.stringify({
      title: "Clean up",
      steps: [
        { op: "cut_range", args: { startSec: 3.1, endSec: 4.9 }, why: "Long pause" },
        { op: "remove_fillers", args: {}, why: "um and uh" },
        { op: "add_captions", args: { style: "pop" } },
        { op: "set_look", args: { lookId: "teal_orange" } },
        { op: "add_title", args: { type: "intro", text: "Three tips", atSec: 0, durationSec: 2 } },
        { op: "add_music", args: { path: music, gainDb: -12 } }
      ]
    })
  );
  const applied = await must("apply", proj, plan);
  assert.equal(applied.applied, true);
  assert.ok(applied.lengthAfterSec < 10.3 && applied.lengthAfterSec > 9, `length ${applied.lengthAfterSec}`);
  assert.deepEqual(applied.warnings, []);
  assert.ok(fs.existsSync(`${proj}.bak`), "previous save kept");
  const after = await must("info", proj);
  assert.ok(after.captions > 0 && after.titles.length === 1 && after.look === "cinema_teal");
  assert.equal(after.audio.length, 1, "music bed added from a file path");
  assert.equal(after.media.length, 2);
  ok("apply: cut, fillers, captions, look, title and music in one change, old save kept as .bak");

  const mp4 = path.join(dir, "out.mp4");
  const r = await must("render", proj, mp4, "--res", "720", "--encoder", "libx264");
  near(r.totalDurationSec, applied.lengthAfterSec, 0.05, "render length");
  assert.equal(r.burnedCaptions, true);
  const outProbe = await must("probe", mp4);
  near(outProbe.durationSec, applied.lengthAfterSec, 0.15, "file length");
  assert.equal(outProbe.width, 1280);
  assert.equal(outProbe.height, 720);
  assert.ok(!fs.existsSync(path.join(dir, "out.partial.mp4")), "no partial file left");
  ok("render with the app's engine: right length, size, captions burned in");

  const short = await must("render", proj, path.join(dir, "short.mp4"), "--preset", "shorts", "--start", "1", "--duration", "2", "--encoder", "libx264");
  assert.equal(short.width, 1080);
  assert.equal(short.height, 1920);
  near(short.totalDurationSec, 2, 0.01, "preview window");
  const head = await must("render", proj, path.join(dir, "head.mp4"), "--duration", "1.5", "--res", "720", "--encoder", "libx264");
  near(head.totalDurationSec, 1.5, 0.01, "--duration alone starts at 0");
  ok("render --preset shorts re-fits to 9:16; --start/--duration renders a preview window");

  const frame = await must("frame", proj, "1", path.join(dir, "f.png"), "--max-width", "640");
  assert.ok(fs.statSync(frame.path).size > 1000);
  const fprobe = await must("probe", frame.path);
  assert.equal(fprobe.width, 640);
  ok("frame grabs a scaled PNG of the edit");

  const srt = await must("captions-srt", proj);
  assert.match(fs.readFileSync(srt.path, "utf8"), /00:00:00,\d{3} --> /);
  ok("captions-srt");

  // Variants: two Shorts stored on the project, rendered one by one.
  const vplan = path.join(dir, "variants.json");
  fs.writeFileSync(vplan, JSON.stringify({ steps: [{ op: "make_variants", args: { variants: [{ name: "Short A", ranges: [[0, 3]], steps: [{ op: "reframe", args: { aspect: "9:16" } }] }, { name: "Short B", ranges: [[5, 9]] }] } }] }));
  await must("apply", proj, vplan);
  const vars = await must("variants", proj);
  assert.deepEqual(vars.variants.map((x) => x.name), ["Short A", "Short B"]);
  const va = await must("render", proj, path.join(dir, "a.mp4"), "--variant", "1", "--encoder", "libx264", "--res", "720");
  near(va.totalDurationSec, 3, 0.1, "variant A length");
  assert.equal(va.height, 1280, "variant A is 9:16 (720 x 1280)");
  assert.equal(va.variant, "Short A");
  const bad = await belvoid("render", proj, "--variant", "9");
  assert.equal(bad.code, 1);
  assert.match(bad.json.error, /No variant 9/);
  ok("make_variants: variants stored, rendered by number with their own steps");

  // MCP over stdio, the way Claude Code talks to it.
  const mcp = spawn(process.execPath, [MCP], { cwd: dir, env, stdio: ["pipe", "pipe", "pipe"] });
  let buf = "";
  const waiting = new Map();
  const notes = [];
  mcp.stdout.on("data", (d) => {
    buf += d;
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const m = JSON.parse(buf.slice(0, i));
      buf = buf.slice(i + 1);
      if (m.id !== undefined && waiting.has(m.id)) waiting.get(m.id)(m);
      else notes.push(m);
    }
  });
  let id = 0;
  const rpc = (method, params) =>
    new Promise((res) => {
      id += 1;
      waiting.set(id, res);
      mcp.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id, method, params })}\n`);
    });
  const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } });
  assert.equal(init.result.serverInfo.name, "belvoid");
  mcp.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" })}\n`);
  const tools = (await rpc("tools/list", {})).result.tools.map((t) => t.name);
  for (const t of ["get_project", "new_project", "find_silences", "get_transcript", "transcribe", "plan_recipe", "apply_plan", "render", "preview_frame", "export_captions", "list_templates", "list_looks", "list_recipes", "describe_ops"]) assert.ok(tools.includes(t), t);
  const gp = await rpc("tools/call", { name: "get_project", arguments: { project: "talk.belvoid" } });
  assert.equal(gp.result.isError, false);
  assert.equal(JSON.parse(gp.result.content[0].text).variants.length, 2);
  const pf = await rpc("tools/call", { name: "preview_frame", arguments: { project: "talk.belvoid", atSec: 1 } });
  assert.equal(pf.result.content[1].type, "image");
  const guard = await rpc("tools/call", { name: "apply_plan", arguments: { project: "talk.belvoid", plan: { steps: [{ op: "cut_range", args: { startSec: 0, endSec: 8 } }] } } });
  assert.equal(JSON.parse(guard.result.content[0].text).needsConfirm, true);
  const rend = await rpc("tools/call", { name: "render", arguments: { project: "talk.belvoid", output: "mcp.mp4", res: 720, start: 0, duration: 1 }, _meta: { progressToken: "p1" } });
  assert.equal(rend.result.isError, false, rend.result.content[0].text);
  assert.ok(notes.some((m) => m.method === "notifications/progress" && m.params.progressToken === "p1"), "progress notifications");
  const missing = await rpc("tools/call", { name: "get_project", arguments: { project: "nope.belvoid" } });
  assert.equal(missing.result.isError, true);
  const unknown = await rpc("nope/method", {});
  assert.equal(unknown.error.code, -32601);
  mcp.stdin.end();
  ok("MCP server: handshake, tool list, look/edit/output calls, image preview, progress, errors");
} finally {
  ai.close();
  if (!process.env.KEEP_TEST_DIR) fs.rmSync(dir, { recursive: true, force: true });
  else console.log(`# test files kept in ${dir}`);
}

console.log(`\n${n} CLI checks passed`);
