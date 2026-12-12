#!/usr/bin/env node
// Belvoid Studio (desktop UI in a browser) — AI dubbing robot. Server faked with the real
// contract (/transcribe words, /ai-assist translate + voiceover). Checks: AI menu entry, the real
// provider cost shows first, Studio listens first when there is no transcript, sentences are
// translated in one call, each line lands on A2 at the moment it was said, a long line is sped up
// to fit (max 1.3x), the original voice is turned down, and a split-line failure falls back to
// one sentence per call.
//   bash tests/smoke/make-media.sh && node tests/smoke/desktop-dub.cjs
const fs = require("fs");
const path = require("path");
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
function sineWav(sec, rate = 24000) {
  const n = Math.round(sec * rate);
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVE", 8); buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(rate, 24);
  buf.writeUInt32LE(rate * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) buf.writeInt16LE(Math.round(Math.sin((2 * Math.PI * 220 * i) / rate) * 9000), 44 + i * 2);
  return buf.toString("base64");
}
// talk.mp4: tone 0-3 s, 5-8 s, 9.5-12 s.
const SCRIPT = [["Namaste", 0.1, 0.5], ["doston.", 0.55, 0.9], ["Aaj", 1.4, 1.7], ["hum", 1.75, 2.0], ["baat", 2.05, 2.4], ["karenge.", 2.45, 2.95], ["Sabse", 5.0, 5.3], ["badi", 5.35, 5.7], ["galti.", 5.75, 6.4], ["Subscribe", 10.0, 10.6], ["karna.", 10.65, 11.4]];
const server = { transcribe: 0, translate: [], voiceover: [], mergeLines: false };
function apiStub(route, u) {
  const body = JSON.parse(route.request().postData() || "{}");
  const json = (status, obj) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(obj) });
  if (u.pathname.endsWith("/transcribe")) {
    server.transcribe++;
    return json(200, { ok: true, words: SCRIPT.filter(([, s]) => s < body.durationSec).map(([t, s, e]) => ({ t, s, e })), language: "hinglish", creditsCharged: 1 });
  }
  if (u.pathname.endsWith("/ai-assist") && body.task === "translate") {
    const lines = String(body.text).split("\n");
    server.translate.push(lines.length);
    const out = lines.map((l) => `[${body.target}] ${l}`);
    return json(200, { ok: true, text: server.mergeLines && lines.length > 1 ? out.join(" ") : out.join("\n"), provider: "sarvam", fellBack: [], creditsCharged: 1 });
  }
  if (u.pathname.endsWith("/ai-assist") && body.task === "voiceover") {
    server.voiceover.push({ text: body.text, language: body.language, voice: body.voice });
    // "Sabse badi galti." comes out long (3 s for a 1.4 s... slot of 4.6 s fits; the first line 2.5 s for a 1.3 s slot does not).
    const sec = /Namaste/.test(body.text) ? 2.5 : 1;
    return json(200, { ok: true, audioBase64: sineWav(sec), mimeType: "audio/wav", model: "sarvam-bulbul-v3", provider: "sarvam", fellBack: [], creditsCharged: 1 });
  }
  return json(503, {});
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await serveRepo(ctx, { apiStub });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/desktop/index.html");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__?.dub && window.__TAXTRON_DESKTOP__?.ai, null, { timeout: 30000 });
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.walletClient.getBearerToken = async () => "tok_test";
    d.walletClient.refreshWallet = async () => {};
    const pinned = Object.assign({}, d.walletClient.wallet, { balance: 80 });
    Object.defineProperty(d.walletClient, "wallet", { configurable: true, get: () => pinned, set: (v) => { Object.assign(pinned, v || {}, { balance: pinned.balance }); } });
    document.querySelector(".bv-welcome-backdrop, .bv-welcome")?.remove();
    document.body.classList.remove("bv-welcome-open");
    document.querySelectorAll(".bv-modal-backdrop").forEach((m) => m.remove());
    d.applyUiMode?.("pro");
  });
  await page.evaluate(() => [...document.querySelectorAll("#bvMenuBar .bv-menu-trigger")].find((b) => b.textContent.trim() === "AI")?.click());
  await page.waitForTimeout(150);
  const menu = await page.evaluate(() => [...document.querySelectorAll("#bvMenuBar .bv-menu-list")].map((l) => l.textContent).join(" | "));
  await page.keyboard.press("Escape");
  ok("AI menu lists Dub and Cut out person", /Dub into another language/.test(menu) && /Cut out person/.test(menu));

  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await chooser.setFiles(path.join(MEDIA, "talk.mp4"));
  await page.waitForFunction(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const m = [...d.state.mediaPool.values()][0];
    return d.store.edl.videoClips.length > 0 && m && m.durationProbed && m.durationSec > 11;
  }, null, { timeout: 20000 });

  await page.evaluate(() => window.__TAXTRON_DESKTOP__.dub.open());
  await page.waitForSelector("#bvDubPrice");
  const price = await page.textContent("#bvDubPrice");
  ok("real provider cost shows first, with each part and what you pay", /^Real provider cost ≈ ₹/.test(price.trim()) && /Translate \(Sarvam/.test(price) && /AI voice \(Sarvam Bulbul/.test(price) && /Listen \(Gemini/.test(price) && /You pay: about \d+ credits/.test(price), price.trim().slice(0, 160));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "1-dub-window.png") });
  await page.selectOption("#bvDubTarget", "en-IN");
  await page.selectOption("#bvDubVoice", "shubh");
  await page.click("#bvDubGo");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__.dub.lastRun || (document.getElementById("bvDubStatus")?.className || "").includes("err"), null, { timeout: 60000 });
  const status = await page.evaluate(() => { const el = document.getElementById("bvDubStatus"); return el && el.className.includes("err") ? el.textContent : ""; });
  ok("dub finished", !status, status);
  const run = await page.evaluate(() => window.__TAXTRON_DESKTOP__.dub.lastRun);
  ok("Studio listened first (no transcript yet)", server.transcribe > 0);
  ok("all 4 sentences translated in one call", server.translate.length === 1 && server.translate[0] === 4, JSON.stringify(server.translate));
  ok("each line spoken in English with the chosen voice", server.voiceover.length === 4 && server.voiceover.every((v) => v.language === "en-IN" && v.voice === "shubh" && /^\[en-IN\]/.test(v.text)));
  const clips = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl.audioClips.filter((c) => c.aiDub).map((c) => ({ t: c.timelineStartSec, speed: c.speed, track: c.track, pitch: c.preservePitch })).sort((a, b) => a.t - b.t));
  const starts = clips.map((c) => c.t);
  ok("each line sits where it was said, on the Voiceover track", clips.length === 4 && clips.every((c) => c.track === "A2") && Math.abs(starts[0] - 0.1) < 0.05 && Math.abs(starts[1] - 1.4) < 0.05 && Math.abs(starts[2] - 5) < 0.05 && Math.abs(starts[3] - 10) < 0.05, JSON.stringify(starts));
  ok("a long line is sped up to fit (max 1.3x, pitch kept), others play normally", clips[0].speed === 1.3 && clips[0].pitch && clips.slice(1).every((c) => c.speed === 1), clips.map((c) => c.speed).join(","));
  const orig = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips[0].gainDb);
  ok("original voice turned down to -24 dB", orig === -24, String(orig));
  ok("credits counted (listen + translate + 4 voice lines)", run.credits >= 5, String(run.credits));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "2-dubbed-timeline.png") });
  const undone = await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.store.undo();
    const after = { dubs: d.store.edl.audioClips.filter((c) => c.aiDub).length, gain: d.store.edl.videoClips[0].gainDb || 0 };
    d.store.redo();
    after.back = d.store.edl.audioClips.filter((c) => c.aiDub).length;
    return after;
  });
  ok("one Undo removes the whole dub, Redo brings it back", undone.dubs === 0 && undone.gain === 0 && undone.back === 4, JSON.stringify(undone));

  // Translator merges the lines: Studio falls back to one sentence per call.
  server.mergeLines = true;
  server.translate = [];
  server.voiceover = [];
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.dub.run({ scope: "video", target: "ta-IN", original: "mute" }));
  ok("merged translation -> one sentence per call", server.translate.length === 5 && server.translate.slice(1).every((n) => n === 1), JSON.stringify(server.translate));
  ok("mute option mutes the original", await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips[0].muteAudio === true));
  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
