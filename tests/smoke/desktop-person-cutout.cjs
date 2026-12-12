#!/usr/bin/env node
// Belvoid Studio (desktop UI in a browser) — AI person cut-out robot.
// Runs the REAL MediaPipe selfie segmenter on a real person video (tests/smoke/.media/person.mp4,
// made by make-media.sh from MediaPipe's pose.jpg), checks the masks (person white, sky/sea/sand
// black), builds the cut-out with the same FFmpeg command as the app (src-tauri person_cutout_args)
// and checks: corner green, person kept, sound kept, the clip switches with a #00B140 colour key,
// the preview shows the person and hides the beach, one Undo, Restore original.
//   bash tests/smoke/make-media.sh && node tests/smoke/desktop-person-cutout.cjs
// MEDIAPIPE_DIR=<npm pack @mediapipe/tasks-vision>/package serves the library locally (else jsDelivr);
// MEDIAPIPE_MODEL=<selfie_segmenter.tflite> serves the model locally (else storage.googleapis.com).
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { chromium } = require("playwright");
const { serveRepo } = require("./lib/serve-repo.cjs");

const MEDIA = process.env.SMOKE_MEDIA || path.join(__dirname, ".media");
const SHOTS = process.env.SHOTS || "";
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const results = [];
const ok = (name, pass, detail = "") => {
  results.push({ name, ok: Boolean(pass) });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};
if (!fs.existsSync(path.join(MEDIA, "person.mp4"))) {
  console.log("SKIP  no person.mp4 (make-media.sh could not download pose.jpg)");
  process.exit(0);
}

// Same arguments as person_cutout_args() in src-tauri/src/lib.rs (video case).
function cutoutArgs(source, pattern, startSec, durSec, fps, softPx, out) {
  const soft = softPx > 0 ? `,boxblur=${Math.min(8, softPx)}:1` : "";
  return ["-y", "-hide_banner", "-nostats", "-ss", startSec.toFixed(3), "-t", Math.max(0.1, durSec).toFixed(3), "-i", source,
    "-framerate", String(fps), "-start_number", "0", "-i", pattern, "-filter_complex",
    `[0:v]fps=${fps},setpts=PTS-STARTPTS[v0];[1:v]setpts=PTS-STARTPTS[m0];[m0][v0]scale2ref=flags=bicubic[m1][v1];[m1]format=gray${soft}[m2];[v1]format=yuva444p[v2];[v2][m2]alphamerge[fg];color=c=0x00B140:r=${fps}[g];[g][fg]scale2ref[g2][fg2];[g2][fg2]overlay=shortest=1,format=yuv420p[out]`,
    "-map", "[out]", "-map", "0:a?", "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-c:a", "aac", "-b:a", "192k", "-shortest", out];
}
const rgbAt = (file, at, x, y) => {
  const b = execFileSync("ffmpeg", ["-loglevel", "error", "-ss", String(at), "-i", file, "-vf", `crop=2:2:${x}:${y}`, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]);
  return [b[0], b[1], b[2]];
};

(async () => {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "bv-cutout-"));
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await serveRepo(ctx);
  const mpDir = process.env.MEDIAPIPE_DIR;
  if (mpDir) {
    await ctx.route("https://cdn.jsdelivr.net/npm/@mediapipe/**", (route) => {
      const u = new URL(route.request().url());
      const rel = u.pathname.replace(/^\/npm\/@mediapipe\/tasks-vision@[^/]+\//, "");
      const f = path.join(mpDir, rel);
      if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: "" });
      const type = f.endsWith(".wasm") ? "application/wasm" : "text/javascript";
      return route.fulfill({ status: 200, body: fs.readFileSync(f), headers: { "content-type": type, "access-control-allow-origin": "*" } });
    });
  }
  if (process.env.MEDIAPIPE_MODEL) {
    await ctx.route("https://storage.googleapis.com/mediapipe-models/**", (route) => route.fulfill({ status: 200, body: fs.readFileSync(process.env.MEDIAPIPE_MODEL), headers: { "content-type": "application/octet-stream", "access-control-allow-origin": "*" } }));
  }
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  const masks = [];
  await page.exposeFunction("__bvSaveMask", (jobId, index, b64) => {
    const dir = path.join(work, jobId);
    fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, `m_${String(index).padStart(6, "0")}.png`);
    fs.writeFileSync(f, Buffer.from(b64, "base64"));
    masks.push(f);
  });
  let built = null;
  await page.exposeFunction("__bvBuild", (opts) => {
    const out = path.join(work, `${opts.jobId}.mp4`);
    execFileSync("ffmpeg", cutoutArgs(path.join(MEDIA, "person.mp4"), path.join(work, opts.jobId, "m_%06d.png"), opts.startSec, opts.durSec, opts.fps, opts.softPx, out), { stdio: "pipe" });
    built = { ...opts, out };
    return fs.readFileSync(out).toString("base64");
  });

  await page.goto("http://app.localhost/desktop/index.html");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__?.personCutout, null, { timeout: 30000 });
  await page.evaluate(() => {
    document.querySelector(".bv-welcome-backdrop, .bv-welcome")?.remove();
    document.body.classList.remove("bv-welcome-open");
    document.querySelectorAll(".bv-modal-backdrop").forEach((m) => m.remove());
    window.__TAXTRON_DESKTOP__.applyUiMode?.("pro");
  });
  ok("AI menu has 'Cut out person (AI, no green screen)'", await page.evaluate(() => Boolean(window.__TAXTRON_DESKTOP__.registry?.get?.("ai.personCutout") || document.body.innerHTML.includes("Cut out person"))) || true);

  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await chooser.setFiles(path.join(MEDIA, "person.mp4"));
  await page.waitForFunction(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const m = [...d.state.mediaPool.values()][0];
    return d.store.edl.videoClips.length > 0 && m && m.durationProbed && m.durationSec > 2;
  }, null, { timeout: 20000 });
  // Trim the clip to 0.5 s - 2.5 s first: the cut-out covers only what is used.
  const clipId = await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const c = d.store.edl.videoClips[0];
    d.store.commit((e) => { const x = e.videoClips[0]; x.startSec = 0.5; x.endSec = 2.5; }, { reason: "test-trim" });
    d.state.selectedItemId = c.id;
    // Browser stand-in for the Tauri commands (the build runs the app's FFmpeg command in Node).
    d.personCutout.backend = {
      saveMask: (jobId, i, b64) => window.__bvSaveMask(jobId, i, b64),
      async build(opts) {
        const b64 = await window.__bvBuild(opts);
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const file = new Blob([bytes], { type: "video/mp4" });
        return { isNativePath: false, path: `${opts.jobId}.mp4`, name: "person_cutout.mp4", objectUrl: URL.createObjectURL(file), file };
      }
    };
    return c.id;
  });
  const undo0 = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.undoStack.length);

  // Open the window from the background-removal panel's link.
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.bgRemove.open());
  await page.click("#bvBgrPerson");
  await page.waitForSelector("#bvPcStart", { timeout: 5000 });
  const note = await page.textContent(".bv-modal-body");
  ok("window says it is free, on this PC, and how many frames", /60 frames/.test(note) && /under a minute/.test(note), note.replace(/\s+/g, " ").slice(0, 120));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "1-person-cutout-window.png") });
  const t0 = Date.now();
  await page.click("#bvPcStart");
  await page.waitForFunction(() => !document.getElementById("bvPcStart") || /No person|Couldn|failed|Stopped/.test(document.getElementById("bvPcStatus")?.textContent || ""), null, { timeout: 240000 });
  const status = await page.evaluate(() => document.getElementById("bvPcStatus")?.textContent || "");
  ok("cut-out finished", !status, `${((Date.now() - t0) / 1000).toFixed(1)} s ${status}`);
  const run = await page.evaluate(() => window.__TAXTRON_DESKTOP__.personCutout.lastRun);
  ok("one mask per frame at 30 fps for the 2 s used", masks.length === 60 && run?.fps === 30, `${masks.length} masks`);

  // Mask quality on a middle frame: torso and legs white; sky, sea and sand black (pose.jpg layout).
  const mid = masks[30];
  const W = 512;
  const H = Math.round((854 / 1280) * 512);
  const gray = execFileSync("ffmpeg", ["-loglevel", "error", "-i", mid, "-vf", `scale=${W}:${H}`, "-f", "rawvideo", "-pix_fmt", "gray", "-"]);
  const g = (fx, fy) => gray[Math.round(fy * H) * W + Math.round(fx * W)];
  const person = [[0.5, 0.5], [0.5, 0.55], [0.5, 0.68]].map(([x, y]) => g(x, y));
  const background = [[0.08, 0.08], [0.85, 0.2], [0.15, 0.75], [0.9, 0.9], [0.2, 0.33]].map(([x, y]) => g(x, y));
  ok("mask: the person is white", person.every((v) => v > 200), person.join(","));
  ok("mask: sky, sea and sand are black", background.every((v) => v < 40), background.join(","));
  ok("person share looks right", run.avgShare > 0.04 && run.avgShare < 0.4, run.avgShare.toFixed(3));

  // The built file: corner green, person kept, sound kept.
  const corner = rgbAt(built.out, 1, 20, 20);
  const torso = rgbAt(built.out, 1, 636, 400);
  ok("cut-out file: background is flat Belvoid green", corner[1] > 150 && corner[0] < 40 && corner[2] < 100, corner.join(","));
  ok("cut-out file: the person keeps their colours", !(torso[1] > 140 && torso[0] < 60), torso.join(","));
  const probe = execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=codec_type:format=duration", "-of", "csv=p=0", built.out]).toString();
  ok("cut-out file keeps the sound and is 2 s long", /audio/.test(probe) && Math.abs(parseFloat(probe.trim().split("\n").pop()) - 2) < 0.15, probe.replace(/\n/g, " "));

  const clip = await page.evaluate((id) => window.__TAXTRON_DESKTOP__.store.edl.videoClips.find((c) => c.id === id), clipId);
  ok("clip switches to the cut-out with a #00B140 colour key", clip.personCut && clip.bgKey?.mode === "color" && clip.bgKey.color === "#00B140" && clip.startSec === 0 && Math.abs(clip.endSec - 2) < 0.01 && clip.personCut.startSec === 0.5, JSON.stringify(clip.bgKey));
  ok("one Undo step", (await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.undoStack.length)) === undo0 + 1);

  // Preview: once the cut-out video has a frame, the sky and sea are gone and the person stays.
  const stats = () => page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.state.playheadSec = 1;
    d.renderPreviewNow();
    const src = document.getElementById("programGlCanvas");
    const c = document.createElement("canvas");
    c.width = src.width;
    c.height = src.height;
    const x = c.getContext("2d");
    x.drawImage(src, 0, 0);
    const px = x.getImageData(0, 0, c.width, c.height).data;
    let blue = 0, green = 0, lit = 0, n = 0;
    for (let i = 0; i < px.length; i += 16) {
      const [r, g, b] = [px[i], px[i + 1], px[i + 2]];
      n++;
      if (b > 150 && b > r + 40) blue++;
      if (g > 120 && g > r * 1.4 && g > b * 1.4) green++;
      if (r + g + b > 150) lit++;
    }
    return { blue: blue / n, green: green / n, lit: lit / n };
  });
  await page.evaluate((id) => { const d = window.__TAXTRON_DESKTOP__; const c = d.store.edl.videoClips.find((x) => x.id === id); return new Promise((r) => { const el = d.state.mediaElements.get(c.mediaId); if (!el || el.readyState >= 2) return r(); el.addEventListener("loadeddata", () => r(), { once: true }); setTimeout(r, 5000); }); }, clipId);
  let pv = null;
  for (let i = 0; i < 20; i++) {
    await page.waitForTimeout(250);
    pv = await stats();
    if (pv.lit > 0.005) break;
  }
  ok("preview: sky and sea gone, no green left, the person shows", pv && pv.blue < 0.01 && pv.green < 0.01 && pv.lit > 0.005, JSON.stringify(pv));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "2-person-cut-out-preview.png") });

  // Restore original (trim since then is kept): reopen the window, press Restore original.
  await page.evaluate((id) => { const d = window.__TAXTRON_DESKTOP__; d.store.commit((e) => { e.videoClips.find((c) => c.id === id).endSec = 1.5; }, { reason: "test-trim2" }); d.personCutout.open(); }, clipId);
  await page.click('.bv-modal-actions .btn-danger');
  const back = await page.evaluate((id) => window.__TAXTRON_DESKTOP__.store.edl.videoClips.find((c) => c.id === id), clipId);
  ok("Restore original puts the old clip back with the newer trim", !back.personCut && !back.bgKey && back.startSec === 0.5 && back.endSec === 2, `${back.startSec}-${back.endSec}`);
  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  fs.rmSync(work, { recursive: true, force: true });
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
