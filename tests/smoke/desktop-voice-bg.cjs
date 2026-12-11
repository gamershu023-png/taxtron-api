#!/usr/bin/env node
// Belvoid Studio (desktop UI in a browser) — AI voiceover + remove background robot test.
// Voiceover: write a script and translate it (server faked), see the credit price before running,
// a long script is split into 600-character parts, the parts are joined into one WAV on the
// Voiceover track (A2) at the playhead, and the note says which provider made it (Gemini stood
// in for Sarvam). Background: a green-screen clip, Auto-detect, live preview drops the green,
// Apply is one Undo step and the export payload carries the key.
//
//   bash tests/smoke/make-media.sh && node tests/smoke/desktop-voice-bg.cjs
//   SHOTS=/some/folder node tests/smoke/desktop-voice-bg.cjs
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

/** 1 s, 24 kHz mono 16-bit sine WAV as base64 (what Gemini TTS sends back after wrapping). */
function sineWav(sec = 1, rate = 24000) {
  const n = Math.round(sec * rate);
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(rate, 24);
  buf.writeUInt32LE(rate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) buf.writeInt16LE(Math.round(Math.sin((2 * Math.PI * 220 * i) / rate) * 9000), 44 + i * 2);
  return buf.toString("base64");
}
const WAV = sineWav(1);

const server = { voiceover: [], translate: 0, script: 0 };
function apiStub(route, u) {
  const body = JSON.parse(route.request().postData() || "{}");
  const json = (status, obj) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(obj) });
  if (u.pathname.endsWith("/ai-assist")) {
    if (body.task === "voiceover") {
      server.voiceover.push({ len: String(body.text || "").length, language: body.language, voice: body.voice, runId: body.runId });
      const cost = Math.max(1, Math.ceil(String(body.text || "").trim().length / 300));
      return json(200, { ok: true, audioBase64: WAV, mimeType: "audio/wav", model: "gemini-3.8-flash-tts", provider: "gemini", fellBack: ["sarvam"], creditsCharged: cost });
    }
    if (body.task === "translate") {
      server.translate += 1;
      return json(200, { ok: true, text: "Doston, aaj ka offer bilkul miss mat karna! Kaju katli par 20% off, sirf Sunday tak.", target: body.target, provider: "sarvam", fellBack: [], creditsCharged: 1 });
    }
    if (body.task === "voice_script") {
      server.script += 1;
      return json(200, { ok: true, text: "Ruko! Diwali aa gayi hai. Kaju katli par 20% off, sirf is Sunday tak.", provider: "claude", fellBack: [], creditsCharged: 1 });
    }
  }
  return json(503, {});
}

(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await serveRepo(ctx, { apiStub });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/desktop/index.html");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__?.voiceover && window.__TAXTRON_DESKTOP__?.bgRemove, null, { timeout: 30000 });
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.walletClient.getBearerToken = async () => "tok_test";
    d.walletClient.refreshWallet = async () => {};
    const pinned = Object.assign({}, d.walletClient.wallet, { balance: 50 });
    Object.defineProperty(d.walletClient, "wallet", { configurable: true, get: () => pinned, set: (v) => { Object.assign(pinned, v || {}, { balance: pinned.balance }); } });
    localStorage.removeItem("belvoid_voiceover_settings");
    document.querySelector(".bv-welcome-backdrop, .bv-welcome")?.remove();
    document.body.classList.remove("bv-welcome-open");
    document.querySelectorAll(".bv-modal-backdrop").forEach((m) => m.remove());
    d.applyUiMode?.("pro");
  });

  // Import the talk video, park the playhead at 2 s.
  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await chooser.setFiles(path.join(MEDIA, "talk.mp4"));
  await page.waitForFunction(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const m = [...d.state.mediaPool.values()][0];
    return d.store.edl.videoClips.length > 0 && m && m.durationSec > 11;
  }, null, { timeout: 20000 });
  await page.evaluate(() => {
    window.__TAXTRON_DESKTOP__.state.playheadSec = 2;
  });

  // ------------------------------------------------------------ AI voiceover
  await page.evaluate(() => [...document.querySelectorAll("#bvMenuBar .bv-menu-trigger")].find((b) => b.textContent.trim() === "AI")?.click());
  await page.waitForTimeout(150);
  const menuItems = await page.evaluate(() => [...document.querySelectorAll("#bvMenuBar .bv-menu.open .bv-menu-list, #bvMenuBar .bv-menu-list")].map((l) => l.textContent).join(" | "));
  await page.keyboard.press("Escape");
  ok("AI menu lists AI Voiceover and Remove background", /AI Voiceover/.test(menuItems) && /Remove background/.test(menuItems));
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.voiceover.open());
  await page.waitForSelector("#bvVox");
  ok("empty script: the price rule is shown, Make is disabled", /1 credit per 300 characters/.test(await page.textContent("#bvVoxPrice")) && (await page.isDisabled("#bvVoxGo")));

  await page.fill("#bvVoxBrief", "Diwali offer at my sweet shop, 20% off kaju katli till Sunday");
  await page.click("#bvVoxWrite");
  await page.waitForFunction(() => /Ruko!/.test(document.querySelector("#bvVoxText").value));
  ok("Write script fills the script and says who wrote it", server.script === 1 && /Claude/.test(await page.textContent("#bvVoxStatus")));
  await page.selectOption("#bvVoxTarget", "hinglish");
  await page.click("#bvVoxTranslate");
  await page.waitForFunction(() => /Doston/.test(document.querySelector("#bvVoxText").value));
  ok("Translate to Hinglish replaces the script (Sarvam)", server.translate === 1 && /Sarvam/.test(await page.textContent("#bvVoxStatus")) && (await page.inputValue("#bvVoxLang")) === "hi-IN");

  // A long script (two parts) shows its price before running.
  const sentence = "Doston, aaj ka offer bilkul miss mat karna, kyunki aisi deal saal mein ek hi baar aati hai. ";
  const longScript = sentence.repeat(8).trim(); // ~760 characters
  await page.fill("#bvVoxText", longScript);
  const price = await page.textContent("#bvVoxPrice");
  const expectCost = await page.evaluate((t) => import("./voice-core.js").then((m) => ({ cost: m.scriptCost(t), parts: m.splitScript(t).length })), longScript);
  ok("price shows parts and credits before running", new RegExp(`in ${expectCost.parts} parts`).test(price) && new RegExp(`costs ${expectCost.cost} credits`).test(price) && /you have 50/.test(price), price.trim());
  ok("the Make button carries the price", new RegExp(`\\(${expectCost.cost} credits\\)`).test(await page.textContent("#bvVoxGo")));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "1-ai-voiceover.png") });

  const a2Before = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl.audioClips.filter((c) => c.track === "A2").length);
  await page.click("#bvVoxGo");
  await page.waitForFunction((n) => window.__TAXTRON_DESKTOP__.store.edl.audioClips.filter((c) => c.track === "A2").length > n, a2Before, { timeout: 20000 });
  const vo = await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const c = d.store.edl.audioClips.filter((x) => x.track === "A2").pop();
    const m = d.state.mediaPool.get(c.mediaId);
    return { start: c.timelineStartSec, ai: c.aiVoice, role: c.role, dur: m?.durationSec, name: m?.name };
  });
  ok("each part is at most 600 characters, sent one by one", server.voiceover.length === expectCost.parts && server.voiceover.every((p) => p.len <= 600 && p.language === "hi-IN"));
  ok("parts have their own run ids (a retry never double-charges)", new Set(server.voiceover.map((p) => p.runId)).size === server.voiceover.length);
  ok("one joined voiceover lands on A2 at the playhead", vo.start === 2 && vo.ai === true && vo.role === "dialogue" && Math.abs(vo.dur - (expectCost.parts * 1 + (expectCost.parts - 1) * 0.18)) < 0.08, JSON.stringify(vo));
  await page.waitForTimeout(300);
  const toast = await page.evaluate(() => document.getElementById("studioToast")?.textContent || "");
  ok("toast confirms where it went", /Voiceover track/.test(toast), toast.trim().slice(0, 90));

  // Credit check before running: too few credits -> nothing is sent.
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    Object.defineProperty(d.walletClient, "wallet", { configurable: true, get: () => ({ balance: 1 }), set() {} });
  });
  const sentBefore = server.voiceover.length;
  const short = await page.evaluate((t) => window.__TAXTRON_DESKTOP__.voiceover.makeVoiceover(t).then(() => "ran", (e) => String(e.message)), longScript);
  ok("not enough credits: stopped before any AI call", /needs \d+ credits and you have 1/.test(short) && server.voiceover.length === sentBefore, short);

  // ------------------------------------------------------------ remove background
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    Object.defineProperty(d.walletClient, "wallet", { configurable: true, get: () => ({ balance: 50 }), set() {} });
    d.store.edl.videoClips.splice(0);
    d.store.edl.audioClips.splice(0);
  });
  const [ch2] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await ch2.setFiles(path.join(MEDIA, "greenscreen.mp4"));
  await page.waitForFunction(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const c = d.store.edl.videoClips.find((x) => /greenscreen/.test(x.name));
    const el = c && d.state.mediaElements.get(c.mediaId);
    return c && el && el.readyState >= 2;
  }, null, { timeout: 20000 });
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.state.playheadSec = 1;
    d.renderPreviewNow();
  });
  await page.waitForTimeout(600);
  const cornerPx = () =>
    page.evaluate(() => {
      const d = window.__TAXTRON_DESKTOP__;
      d.renderPreviewNow();
      const src = document.getElementById("programGlCanvas");
      const c = document.createElement("canvas");
      c.width = src.width;
      c.height = src.height;
      const x = c.getContext("2d");
      x.drawImage(src, 0, 0);
      const p = (px, py) => [...x.getImageData(px, py, 1, 1).data].slice(0, 3);
      return { corner: p(Math.round(src.width * 0.06), Math.round(src.height * 0.5)), mode: src.style.display };
    });
  const before = await cornerPx();
  const undo0 = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.undoStack.length);
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.state.selectedItemId = d.store.edl.videoClips.find((x) => /greenscreen/.test(x.name)).id;
    d.bgRemove.open();
  });
  await page.waitForSelector(".bv-bgr");
  await page.click("#bvBgrAuto");
  const found = await page.textContent("#bvBgrStatus");
  ok("Auto-detect finds the green screen", /green background/.test(found), found.trim());
  await page.selectOption("#bvBgrBack", "color");
  await page.fill("#bvBgrBackColor", "#ff8800");
  await page.dispatchEvent("#bvBgrBackColor", "input");
  await page.waitForTimeout(300);
  const live = await cornerPx();
  const greenish = (p) => p[1] > 120 && p[1] > p[0] * 1.4 && p[1] > p[2] * 1.4;
  ok("live preview: the green is replaced by the backdrop", greenish(before.corner) && !greenish(live.corner) && live.corner[0] > 180, `before ${before.corner} after ${live.corner} (${live.mode || "gl"})`);
  ok("nothing is committed while you adjust", (await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.undoStack.length)) === undo0);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "2-remove-background.png") });
  await page.click(".bv-modal-actions .btn-primary");
  const applied = await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const c = d.store.edl.videoClips.find((x) => /greenscreen/.test(x.name));
    const payload = d.store.toRustRenderPayload();
    const pc = payload.videoClips.find((x) => /greenscreen/.test(x.sourcePath || ""));
    return { key: c.bgKey, undo: d.store.undoStack.length, payloadKey: pc?.bgKey };
  });
  ok("Apply stores the key as one Undo step", applied.key?.mode === "green" && applied.key.backdrop === "color" && applied.undo === undo0 + 1, JSON.stringify(applied.key));
  ok("the export payload carries the key for ffmpeg", applied.payloadKey?.mode === "green" && applied.payloadKey.backdropColor === "#FF8800", JSON.stringify(applied.payloadKey));
  await page.click(".edit-zone-timeline");
  await page.keyboard.press("Control+z");
  const undone = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips.find((x) => /greenscreen/.test(x.name)).bgKey);
  ok("Ctrl+Z turns it off again", !undone);

  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
