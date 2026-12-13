#!/usr/bin/env node
// Belvoid Studio (desktop UI in a browser) — brand kit + beat sync robot test.
// Brand kit: fill name / handle / colour / logo -> Save & apply -> text graphics and captions take
// the brand colour, the logo sits in the corner on V6 for the whole video (one Undo) -> a template
// applied later is pre-filled from the kit and branded. Beat sync: 120 BPM music -> BPM found ->
// cuts move onto beats -> "every 2 beats" makes 1 s clips -> one Undo each.
//
//   bash tests/smoke/make-media.sh && node tests/smoke/desktop-brand-beat.cjs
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
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/desktop/index.html");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__?.brandKit && window.__TAXTRON_DESKTOP__?.beatSync && window.__TAXTRON_DESKTOP__?.templates, null, { timeout: 30000 });
  await page.evaluate(() => {
    localStorage.removeItem("belvoid_brand_kit_v1");
    document.querySelector(".bv-welcome-backdrop, .bv-welcome")?.remove();
    document.body.classList.remove("bv-welcome-open");
    document.querySelectorAll(".bv-modal-backdrop").forEach((m) => m.remove());
    window.__TAXTRON_DESKTOP__.applyUiMode?.("pro");
  });
  const D = () => page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl);

  // Video + music.
  const [ch] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await ch.setFiles([path.join(MEDIA, "talk.mp4")]);
  await page.waitForFunction(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const m = [...d.state.mediaPool.values()][0];
    return d.store.edl.videoClips.length > 0 && m && m.durationSec > 11;
  }, null, { timeout: 20000 });
  const [ch2] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await ch2.setFiles([path.join(MEDIA, "beat-music.wav")]);
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__.store.edl.audioClips.some((c) => /beat-music/.test(c.name)), null, { timeout: 20000 });

  // A hand-made badge to recolour.
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.store.commit((e) => {
      e.motionGraphics.push({ id: "mg_test", type: "callout", text: "SALE", subtext: "", startSec: 1, endSec: 3, color: "#0B1426", accent: "#38D6C4", position: "top" });
    }, { reason: "test" });
  });

  // ------------------------------------------------------------ brand kit
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.brandKit.open());
  await page.waitForSelector(".bv-brand");
  await page.fill('[data-k="name"]', "Sharma Sweets");
  await page.fill('[data-k="handle"]', "sharmasweets");
  await page.fill('[data-k="contact"]', "WhatsApp 98xxxxxx10");
  await page.fill('[data-k="accent"]', "#7a1fa2");
  await page.fill('[data-k="highlight"]', "#ffcc00");
  await page.selectOption('[data-k="font"]', "Segoe UI");
  const [logoChooser] = await Promise.all([page.waitForEvent("filechooser"), page.click("[data-pick]")]);
  await logoChooser.setFiles(path.join(MEDIA, "web-photo.jpg"));
  await page.waitForFunction(() => document.querySelector('[data-k="logoPath"]')?.value);
  await page.selectOption('[data-k="logoCorner"]', "bottom-right");
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "3-brand-kit.png") });
  const undo0 = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.undoStack.length);
  await page.click(".bv-modal-actions .btn-primary");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips.some((c) => c.brandLogo), null, { timeout: 10000 });
  let e = await D();
  const badge = e.motionGraphics.find((m) => m.id === "mg_test");
  ok("brand colour on text graphics, readable text on the badge", badge.accent === "#7A1FA2" && badge.color === "#FFFFFF", JSON.stringify(badge));
  ok("captions take the highlight colour and brand font", e.captionStyle.highlightColor === "#FFCC00" && e.captionStyle.fontName === "Segoe UI");
  const logo = e.videoClips.find((c) => c.brandLogo);
  const total = e.videoClips.filter((c) => c.track === "V1").reduce((m, c) => Math.max(m, c.timelineStartSec + (c.endSec - c.startSec) / (c.speed || 1)), 0);
  ok("logo on V6, bottom-right, whole video", logo.track === "V6" && logo.posX > 0 && logo.posY > 0 && Math.abs(logo.endSec - total) < 0.1 && logo.opacity === 0.9, `pos ${logo.posX},${logo.posY} len ${logo.endSec}`);
  ok("applying is one Undo step", (await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.undoStack.length)) === undo0 + 1);
  ok("the kit is saved for next time", /Sharma Sweets/.test(await page.evaluate(() => localStorage.getItem("belvoid_brand_kit_v1"))));
  const payload = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.toRustRenderPayload().videoClips.filter((c) => c.track === "V6").length);
  ok("the export includes the logo", payload === 1);
  // Applying again replaces the logo, never doubles it.
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.brandKit.applyNow());
  e = await D();
  ok("applying again keeps one logo", e.videoClips.filter((c) => c.brandLogo).length === 1);

  // A template later: fields pre-filled from the kit, brand colour kept.
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const tpl = window.BelvoidTemplateData.TEMPLATES.find((t) => t.id === "shop-offer");
    d.templates.open("templates", tpl.id);
  });
  await page.waitForSelector('[data-field="shop"]');
  const shopVal = await page.inputValue('[data-field="shop"]');
  ok("template fields are pre-filled from the brand kit", shopVal === "Sharma Sweets", shopVal);
  await page.click("[data-use]");
  await page.waitForTimeout(300);
  e = await D();
  const tg = e.motionGraphics.filter((m) => m.templateId === "shop-offer");
  ok("template graphics wear the brand colour and keep the logo", tg.length > 0 && tg.filter((m) => m.type !== "list").every((m) => m.accent === "#7A1FA2") && e.videoClips.filter((c) => c.brandLogo).length === 1, `${tg.length} graphics`);
  ok("the shop name from the kit is in the corner tag", tg.some((m) => m.cornerTag && /SHARMA SWEETS/.test(m.text)));

  // ------------------------------------------------------------ beat sync
  // Cut the video into 3 clips at off-beat times: 2.3 s and 4.1 s.
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.store.commit((x) => {
      const v = x.videoClips.find((c) => c.track === "V1");
      const mk = (id, s, e2, t) => ({ ...v, id, startSec: s, endSec: e2, timelineStartSec: t });
      x.videoClips = [...x.videoClips.filter((c) => c.track !== "V1"), mk("c1", 0, 2.3, 0), mk("c2", 3, 4.8, 2.3), mk("c3", 6, 10, 4.1)];
      const music = x.audioClips.find((c) => /beat-music/.test(c.name));
      music.timelineStartSec = 0;
      music.startSec = 0;
    }, { reason: "test-cuts" });
  });
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.beatSync.open());
  await page.waitForFunction(() => /BPM/.test(document.querySelector("#bvBeatInfo")?.textContent || ""), null, { timeout: 20000 });
  const info = await page.textContent("#bvBeatInfo");
  const bpm = Number((info.match(/([\d.]+) BPM/) || [])[1]);
  ok("finds the music's tempo (120 BPM)", Math.abs(bpm - 120) < 2.5, info);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "4-beat-sync.png") });
  const undo1 = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.undoStack.length);
  await page.click(".bv-modal-actions .btn-primary");
  await page.waitForFunction((n) => window.__TAXTRON_DESKTOP__.store.undoStack.length > n, undo1, { timeout: 15000 });
  e = await D();
  const starts = e.videoClips.filter((c) => c.track === "V1").sort((a, b) => a.timelineStartSec - b.timelineStartSec).map((c) => c.timelineStartSec);
  const onBeat = (t) => Math.abs(((t - 0.1) / 0.5) - Math.round((t - 0.1) / 0.5)) * 0.5 < 0.06;
  ok("cuts now land on beats", starts.slice(1).every(onBeat), starts.join(", "));
  ok("no gaps on the main track", e.videoClips.filter((c) => c.track === "V1").every((c) => c.endSec > c.startSec));
  await page.click(".edit-zone-timeline");
  await page.keyboard.press("Control+z");
  e = await D();
  ok("one Ctrl+Z puts the cuts back", e.videoClips.filter((c) => c.track === "V1").sort((a, b) => a.timelineStartSec - b.timelineStartSec)[1].timelineStartSec === 2.3);
  const every = await page.evaluate(() => window.__TAXTRON_DESKTOP__.beatSync.run({ mode: "every", every: 2, markers: true }));
  e = await D();
  const lens = e.videoClips.filter((c) => c.track === "V1").map((c) => (c.endSec - c.startSec) / (c.speed || 1));
  // The first clip runs from 0 s to the first beat pair (music starts at 0.1 s), the rest last 2 beats = 1 s.
  const cutsAt = lens.slice(0, -1).map((_, i) => lens.slice(0, i + 1).reduce((a, b) => a + b, 0));
  ok("every 2 beats: each cut on a beat, clips last about 1 s", cutsAt.every(onBeat) && lens.slice(1).every((l) => Math.abs(l - 1) < 0.08) && every.changed === 3, lens.map((l) => l.toFixed(2)).join(", "));
  ok("bar markers added", e.markers.filter((m) => m.beat).length >= 4);

  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
