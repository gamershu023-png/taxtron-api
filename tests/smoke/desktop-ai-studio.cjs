#!/usr/bin/env node
// Belvoid Studio (desktop UI in a browser) — AI Studio end-to-end with Playwright.
// Imports a real 16:9 MP4, transcribes it (AI reply faked), removes fillers, cuts words by
// selecting text, makes voice-timed captions, runs Smart Reframe and the best-clip finder,
// and checks the timeline after each step.
//
//   bash tests/smoke/make-media.sh && node tests/smoke/desktop-ai-studio.cjs
//   SHOTS=/some/folder node tests/smoke/desktop-ai-studio.cjs   # also save screenshots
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

// talk.mp4 has a tone at 0-3 s, 5-8 s and 9.5-12 s (silence between). Fake words sit on the tone,
// a couple of them reported a little early so the timing refinement has something to fix.
const SCRIPT = [
  ["Namaste", 0.1, 0.5], ["doston,", 0.55, 0.9], ["um", 1.0, 1.3], ["aaj", 1.4, 1.7], ["hum", 1.75, 2.0], ["hum", 2.05, 2.3], ["baat", 2.35, 2.6], ["karenge.", 2.62, 2.95],
  ["Sabse", 4.8, 5.3], ["badi", 5.35, 5.7], ["galti", 5.75, 6.1], ["jo", 6.15, 6.3], ["log", 6.35, 6.6], ["karte", 6.65, 6.9], ["hain", 6.95, 7.2], ["₹500", 7.25, 7.9],
  ["uh", 9.6, 9.9], ["Subscribe", 10.0, 10.6], ["zaroor", 10.65, 11.1], ["karna.", 11.15, 11.8]
];
let transcribeCalls = 0;
let reframeCalls = 0;

function apiStub(route, u) {
  const body = JSON.parse(route.request().postData() || "{}");
  if (u.pathname.endsWith("/transcribe")) {
    transcribeCalls += 1;
    const words = SCRIPT.filter(([, s]) => s < body.durationSec).map(([t, s, e]) => ({ t, s, e }));
    return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, words, language: "hinglish", creditsCharged: 1 }) });
  }
  if (u.pathname.endsWith("/ai-assist") && body.task === "reframe") {
    reframeCalls += 1;
    const points = body.frames.map((f) => ({ t: f.t, x: f.t < 6 ? 0.5 : 0.82, y: 0.4 }));
    return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, points, creditsCharged: 1 }) });
  }
  if (u.pathname.endsWith("/ai-assist") && body.task === "highlights") {
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true, clips: [{ startSentence: 1, endSentence: 2, title: "Sabse badi galti", hook: "Sabse badi galti jo log karte hain", reason: "Strong hook with a number", score: 91 }] })
    });
  }
  return route.fulfill({ status: 503, contentType: "application/json", body: "{}" });
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await serveRepo(ctx, { apiStub });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/desktop/index.html");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__?.ai, null, { timeout: 30000 });
  // Signed in with credits (the real sign-in needs Google).
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.walletClient.getBearerToken = async () => "tok_test";
    d.walletClient.refreshWallet = async () => {};
    // Pin the wallet: the real Firebase SDK's signed-out listener would reset it mid-test.
    const pinned = Object.assign({}, d.walletClient.wallet, { balance: 120 });
    Object.defineProperty(d.walletClient, "wallet", { configurable: true, get: () => pinned, set: (v) => { Object.assign(pinned, v || {}, { balance: pinned.balance }); } });
    document.querySelector(".bv-welcome-backdrop, .bv-welcome")?.remove();
    document.body.classList.remove("bv-welcome-open");
    document.querySelectorAll(".bv-modal-backdrop").forEach((m) => m.remove());
  });

  // Import a 16:9 video into the default 9:16 project.
  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await chooser.setFiles(path.join(MEDIA, "talk.mp4"));
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips.length > 0, null, { timeout: 20000 });
  await page.waitForFunction(() => {
    const m = [...window.__TAXTRON_DESKTOP__.state.mediaPool.values()][0];
    return m && m.durationSec > 11 && m.width === 1280;
  }, null, { timeout: 20000 });
  const total0 = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.getTotalDuration());
  ok("video imported on V1", total0 > 11.5, `${total0.toFixed(2)} s`);

  // Open the Transcript editor from the AI menu.
  await page.click(".bv-menu-trigger:has-text('AI')");
  await page.click(".bv-menu-item:has-text('Transcript Editor')");
  await page.waitForSelector(".bv-ai-drawer.open [data-ai=transcribe]");
  const btnText = await page.textContent("[data-ai=transcribe]");
  ok("transcribe button shows the credit price", /1 credit/.test(btnText), btnText.trim());
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "1-transcribe.png") });
  await page.click("[data-ai=transcribe]");
  await page.waitForSelector(".bv-ai-words .bv-w", { timeout: 30000 });
  const nWords = await page.$$eval(".bv-ai-words .bv-w", (els) => els.length);
  ok("transcript shows every word", nWords === SCRIPT.length, `${nWords} words, ${transcribeCalls} request(s)`);
  const refined = await page.evaluate(() => {
    const tr = Object.values(window.__TAXTRON_DESKTOP__.store.edl.transcripts)[0];
    return tr.words.find((w) => w.t === "Sabse");
  });
  ok("early word timing tightened onto the real voice", refined.s >= 4.9, `Sabse starts ${refined.s}s (reported 4.8)`);
  const fillerMarks = await page.$$eval(".bv-w.filler", (els) => els.map((e) => e.textContent));
  ok("fillers and stutters are marked", fillerMarks.includes("um") && fillerMarks.includes("uh") && fillerMarks.includes("hum"), fillerMarks.join(","));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "2-transcript.png") });

  // Remove fillers.
  await page.click("[data-ai=fillers]");
  await page.waitForTimeout(300);
  const afterFill = await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    return { total: d.store.getTotalDuration(), words: d.ai.timelineWords().map((w) => w.t) };
  });
  ok("Remove fillers cuts um/uh and the stutter", !afterFill.words.includes("um") && !afterFill.words.includes("uh") && afterFill.words.filter((w) => w === "hum").length === 1 && afterFill.total < total0 - 0.5, `${afterFill.total.toFixed(2)} s left`);

  // Select "jo log karte hain" by clicking + shift-clicking, then Delete.
  const idxJo = afterFill.words.indexOf("jo");
  await page.click(`.bv-w[data-i="${idxJo}"]`);
  await page.click(`.bv-w[data-i="${idxJo + 3}"]`, { modifiers: ["Shift"] });
  const selText = await page.textContent(".bv-ai-selcount");
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "3-select-words.png") });
  await page.keyboard.press("Delete");
  await page.waitForTimeout(300);
  const afterCut = await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    return { total: d.store.getTotalDuration(), words: d.ai.timelineWords().map((w) => w.t), clips: d.store.edl.videoClips.length };
  });
  ok("deleting selected words cuts them from the video", !afterCut.words.includes("jo") && !afterCut.words.includes("hain") && afterCut.words.includes("₹500") && afterCut.total < afterFill.total - 0.8, `${selText}; ${afterCut.total.toFixed(2)} s, ${afterCut.clips} clips`);

  // Undo restores, redo re-applies.
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.undo());
  const undone = await page.evaluate(() => window.__TAXTRON_DESKTOP__.ai.timelineWords().map((w) => w.t));
  ok("Ctrl+Z brings the words back (transcript kept)", undone.includes("jo") && undone.includes("hain"));
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.redo());

  // Captions from the voice.
  await page.click("[data-ai=captions]");
  const caps = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl.captions);
  const words = await page.evaluate(() => window.__TAXTRON_DESKTOP__.ai.timelineWords());
  const firstCapWord = caps[0]?.words?.[0];
  ok("captions are timed to the voice, word by word", caps.length >= 3 && caps.every((c) => c.words.length <= 3) && Math.abs(firstCapWord.startSec - words[0].ts) < 0.01, `${caps.length} lines`);

  // Smart Reframe (16:9 video in the 9:16 frame).
  await page.click("[data-ai=reframe]");
  await page.click(".bv-modal-actions .btn-primary");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips.some((c) => c.keyframes?.posX?.length >= 2 || Math.abs(c.posX) > 100), null, { timeout: 30000 });
  const rf = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips.map((c) => ({ posX: c.posX, keys: (c.keyframes?.posX || []).map((k) => k.v) })));
  const lastKeys = rf[rf.length - 1];
  const lastVal = lastKeys.keys.length ? lastKeys.keys[lastKeys.keys.length - 1] : lastKeys.posX;
  ok("Smart Reframe pans to the speaker on the right", lastVal < -500, `${reframeCalls} request(s); ${JSON.stringify(rf).slice(0, 120)}`);
  if (SHOTS) {
    await page.evaluate(() => {
      const d = window.__TAXTRON_DESKTOP__;
      d.state.playheadSec = 4.5;
      d.renderPreviewNow();
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(SHOTS, "4-captions-reframe.png") });
  }

  // Best clips: keep only the "Sabse badi galti" sentence.
  await page.click("[data-ai=highlights]");
  await page.selectOption("[data-hl=len]", "15-35");
  await page.click(".bv-modal-actions .btn-primary");
  await page.waitForSelector("[data-hl-use]", { timeout: 15000 });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "5-best-clips.png") });
  await page.click("[data-hl-use='0']");
  await page.waitForTimeout(300);
  const kept = await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    return { total: d.store.getTotalDuration(), words: d.ai.timelineWords().map((w) => w.t), title: d.store.edl.projectTitle };
  });
  ok("Keep only this clip leaves just that moment", kept.words[0] === "Sabse" && !kept.words.includes("Namaste") && kept.total < 8, `${kept.total.toFixed(2)} s: ${kept.words.join(" ")}`);

  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
