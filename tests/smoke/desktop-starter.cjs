#!/usr/bin/env node
// Belvoid Studio (desktop UI in a browser) — "Get top output" + first-run tour robot test.
// Starter: welcome button opens it -> goals + suggested looks -> price shown before running ->
// Make it applies the template (topic filled), makes the voiceover with the script, runs Autopilot
// with the goal and topic, then beat sync after Autopilot's Apply. Tour: 5 steps, Next/Back/Esc,
// shown once.
//
//   bash tests/smoke/make-media.sh && node tests/smoke/desktop-starter.cjs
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

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await serveRepo(ctx, { apiStub: (route) => route.fulfill({ status: 503, contentType: "application/json", body: "{}" }) });
  await ctx.addInitScript(() => {
    localStorage.setItem("belvoid_show_welcome", "1");
    localStorage.removeItem("belvoid_tour_done_v1");
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/desktop/index.html");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__?.starter && window.__TAXTRON_DESKTOP__?.tour && window.__belvoidAutopilot, null, { timeout: 30000 });

  // Robots never get the tour by themselves.
  await page.waitForSelector(".bv-welcome [data-act='top']", { timeout: 15000 });
  ok("no tour pops up for robots", !(await page.$("#bvTourCard")));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "1-welcome.png") });

  // Welcome -> Get top output.
  await page.click(".bv-welcome [data-act='top']");
  await page.waitForSelector(".bv-top");
  const goals = await page.$$eval("[data-goal]", (b) => b.map((x) => x.dataset.goal));
  ok("welcome button opens Get top output with all goals", goals.join() === "short,reel,youtube,ad,festival", goals.join());
  ok("Make it is off until there is a video", await page.$eval("#bvTopGo", (b) => b.disabled));

  const [ch] = await Promise.all([page.waitForEvent("filechooser"), page.click("[data-top='import']")]);
  await ch.setFiles([path.join(MEDIA, "talk.mp4")]);
  await page.waitForFunction(() => document.querySelector("[data-top='video']")?.classList.contains("ok"), null, { timeout: 20000 });
  ok("the video shows as ready after import", await page.$eval("#bvTopGo", (b) => !b.disabled));
  const tpls = await page.$$eval("[data-tpl]", (b) => b.map((x) => x.dataset.tpl));
  ok("Shorts suggests three looks + Just Autopilot", tpls.join() === "viral-hook,three-tips,myth-fact,none", tpls.join());
  await page.click("[data-goal='festival']");
  const fest = await page.$$eval("[data-tpl]", (b) => b.map((x) => x.dataset.tpl));
  ok("festival looks follow the calendar", fest.length === 4 && fest.includes("none"), fest.join());
  await page.click("[data-goal='short']");
  await page.click("[data-tpl='three-tips']");
  await page.fill("[data-top='topic']", "3 tips to save money");
  const price0 = await page.textContent("[data-top='price']");
  ok("price is shown before running (transcript 1 credit)", /About 1 credit/.test(price0) && /beat sync/.test(price0), price0);
  await page.check("[data-top='voice']");
  await page.fill("[data-top='script']", "Doston, aaj teen tips jo aapke paise bachayenge.");
  const price1 = await page.textContent("[data-top='price']");
  const btn = await page.textContent("#bvTopGo");
  ok("voiceover adds its price and the button shows the total", /AI voiceover: 1 credit/.test(price1) && /2 credits/.test(btn), `${price1} | ${btn}`);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "2-get-top-output.png") });

  // Spies: wallet, voiceover, Autopilot (network AI isn't reachable from the robot).
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    window.__calls = { voice: null, ap: null };
    d.voiceover.makeVoiceover = async (text, opts) => { window.__calls.voice = { text, opts }; return { ok: true }; };
    window.__belvoidAutopilot.go = async (goal, opts) => { window.__calls.ap = { goal, opts }; };
    d.beatSync.run = async (o) => { window.__calls.beat = o; return { moved: 2, bpm: 120 }; };
  });
  // Not enough credits -> stops before anything runs.
  await page.evaluate(() => { const w = window.__TAXTRON_DESKTOP__.walletClient; if (w) Object.defineProperty(w, "wallet", { value: { balance: 1 }, configurable: true }); });
  const undo0 = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.undoStack.length);
  await page.click("#bvTopGo");
  await page.waitForTimeout(300);
  const blocked = await page.evaluate(() => window.__calls.ap === null && window.__calls.voice === null);
  ok("too few credits: nothing runs, the dialog stays", blocked && Boolean(await page.$(".bv-top")));
  await page.evaluate(() => Object.defineProperty(window.__TAXTRON_DESKTOP__.walletClient, "wallet", { value: { balance: 50 }, configurable: true }));
  await page.click("#bvTopGo");
  await page.waitForFunction(() => window.__calls.ap, null, { timeout: 10000 });
  const calls = await page.evaluate(() => window.__calls);
  const e = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl);
  const tg = e.motionGraphics.filter((m) => m.templateId === "three-tips");
  ok("the look is applied with the topic filled in", tg.length > 0 && JSON.stringify(tg).includes("3 tips to save money"), `${tg.length} graphics`);
  ok("template is one Undo step", (await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.undoStack.length)) === undo0 + 1);
  ok("the voiceover gets the script, at the start", calls.voice && /Doston/.test(calls.voice.text) && calls.voice.opts.startAt === 0);
  ok("Autopilot runs with the goal and topic", calls.ap.goal === "short" && calls.ap.opts.topic === "3 tips to save money", JSON.stringify(calls.ap));
  await page.evaluate(() => document.dispatchEvent(new CustomEvent("belvoid:copilot-applied", { detail: { source: "autopilot" } })));
  await page.waitForFunction(() => window.__calls.beat, null, { timeout: 5000 }).catch(() => {});
  ok("beat sync runs after Autopilot's Apply", (await page.evaluate(() => window.__calls.beat?.mode)) === "snap");

  // AI menu + creator button.
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.applyUiMode?.("creator"));
  await page.click("[data-menu='AI']");
  const aiItems = await page.$$eval(".bv-menu.open .bv-menu-list *", (els) => els.map((x) => x.textContent).join("|"));
  ok("AI menu starts with Get top output", /Get top output/.test(aiItems));
  await page.keyboard.press("Escape");
  await page.mouse.click(5, 890);

  // Tour.
  await page.evaluate(() => { window.__BELVOID_TOUR_FORCE__ = true; document.querySelectorAll(".bv-modal-backdrop").forEach((m) => m.remove()); });
  const started = await page.evaluate(() => window.__TAXTRON_DESKTOP__.tour.maybeStart());
  const steps = await page.evaluate(() => window.__TAXTRON_DESKTOP__.tour.step());
  ok("first-run tour starts with 5 steps", started && steps === 5, `steps ${steps}`);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "3-tour.png") });
  const titles = [];
  for (let i = 0; i < 5; i++) {
    titles.push(await page.textContent("#bvTourCard h5"));
    if (i === 1) {
      await page.click("#bvTourCard [data-t='back']");
      const back = await page.textContent("#bvTourCard h5");
      ok("Back goes to the previous step", /^1/.test(back));
      await page.click("#bvTourCard [data-t='next']");
    }
    await page.click("#bvTourCard [data-t='next']");
  }
  ok("tour covers import, top output, timeline, AI, export", /Bring/.test(titles[0]) && /top output/.test(titles[1]) && /timeline/.test(titles[2]) && /AI/.test(titles[3]) && /Export/.test(titles[4]), titles.join(" / "));
  ok("tour closes after the last step and is not shown again", !(await page.$("#bvTourCard")) && (await page.evaluate(() => window.__TAXTRON_DESKTOP__.tour.maybeStart())) === false);
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.tour.start());
  await page.keyboard.press("Escape");
  ok("Help → Take the tour reopens it; Esc closes", !(await page.$("#bvTourCard")));

  const real = errors.filter((x) => !/Script error|Firebase|firebase|ResizeObserver/.test(x));
  ok("no page errors", real.length === 0, real.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
