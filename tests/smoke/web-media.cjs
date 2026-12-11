#!/usr/bin/env node
// Web editor (/edit) — "Find free photos online" robot test with Playwright.
// Search (server faked with the real /api/media-search contract) -> licence badges -> + Add puts a
// full-screen picture at the playhead with its credit -> Copy credits -> paste-a-link needs sign-in.
//   bash tests/smoke/make-media.sh && node tests/smoke/web-media.cjs   (SHOTS=dir for screenshots)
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
const STOCK = "https://stock.example.test";
const seen = { search: [], resolve: [] };

function apiStub(route, u) {
  const body = JSON.parse(route.request().postData() || "{}");
  const json = (status, obj) => route.fulfill({ status, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(obj) });
  if (u.pathname.endsWith("/media-search")) {
    seen.search.push(body);
    const mk = (i, credit) => ({ id: `p${i}`, kind: "image", title: `${body.q} ${i}`, thumbUrl: `${STOCK}/web-photo.jpg?t${i}`, downloadUrl: `${STOCK}/web-photo.jpg?d${i}`, width: 1080, height: 1920, source: credit ? "openverse" : "pexels", sourceLabel: credit ? "Openverse / flickr" : "Pexels", sourcePageUrl: `${STOCK}/p/${i}`, creator: `Maker ${i}`, license: { attributionRequired: credit, name: credit ? "CC BY 2.0" : "Pexels License" }, credit: credit ? `Photo by Maker ${i} on Openverse / flickr (CC BY 2.0)` : `Photo by Maker ${i} on Pexels` });
    return json(200, { ok: true, results: [mk(1, true), mk(2, false), mk(3, false)], sources: {}, notices: [] });
  }
  if (u.pathname.endsWith("/media-resolve")) {
    seen.resolve.push(route.request().headers().authorization || "");
    return json(401, { error: "Sign in to add pictures or videos from a link.", code: "SIGN_IN" });
  }
  return json(503, {});
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await serveRepo(ctx, { apiStub });
  await ctx.route(`${STOCK}/**`, (route) => route.fulfill({ status: 200, body: fs.readFileSync(path.join(MEDIA, "web-photo.jpg")), headers: { "content-type": "image/jpeg", "access-control-allow-origin": "*" } }));
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/edit/index.html");
  await page.waitForFunction(() => window.BelvoidStudioBridge && window.BelvoidWebMedia && window.BelvoidMediaFinder, null, { timeout: 30000 });
  await page.evaluate(() => {
    document.querySelectorAll("[role=dialog], .modal-backdrop, .welcome-modal").forEach((m) => m.closest(".modal-backdrop, .welcome-modal, [role=dialog]")?.remove?.());
    window.BelvoidStudioBridge.loadSample();
  });
  await page.waitForFunction(() => window.BelvoidStudioBridge.hasClips(), null, { timeout: 20000 });
  ok("button sits in the B-roll panel", (await page.$("#bvwWebMediaBtn")) !== null);
  await page.evaluate(() => window.BelvoidWebMedia.open(""));
  await page.fill('.bvw-mf [data-mf="q"]', "chai");
  await page.click('.bvw-mf [data-mf="go"]');
  await page.waitForSelector(".bvw-mf-card", { timeout: 10000 });
  const badges = await page.$$eval(".bvw-mf-card .lic", (b) => b.map((x) => x.textContent));
  ok("results with Free / Credit badges", badges.length === 3 && badges.includes("Credit") && badges.includes("Free"), badges.join(","));
  ok("search asked for photos only", seen.search[0]?.kind === "image");
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "web-1-search.png") });
  const n0 = await page.evaluate(() => window.BelvoidStudioBridge.getBrolls().length);
  await page.evaluate(() => window.BelvoidStudioBridge.seek(2));
  await page.click('.bvw-mf [data-mf-add="0"]');
  const b = await page.evaluate(() => window.BelvoidStudioBridge.getBrolls());
  const added = b[b.length - 1];
  ok("+ Add puts a full-screen picture at the playhead, with its credit", b.length === n0 + 1 && added.layerMode === "fullscreen" && Math.abs(added.startSec - 2) < 0.6 && /Maker 1/.test(added.credit) && added.creditRequired, JSON.stringify({ s: added?.startSec, credit: added?.credit }));
  const credits = await page.evaluate(() => window.BelvoidWebMedia.creditsText());
  ok("Copy credits lists it", /^Credits:\nPhoto by Maker 1/.test(credits), credits.replace(/\n/g, " | "));
  await page.fill('.bvw-mf [data-mf="link"]', "https://news.example.org/story");
  await page.click('.bvw-mf [data-mf="link-go"]');
  await page.waitForTimeout(400);
  ok("paste a link goes to the server check (sign-in needed)", seen.resolve.length === 1);
  await page.keyboard.press("Escape");
  ok("Escape closes the panel", (await page.$(".bvw-mf")) === null);
  ok("undo takes the picture back", await page.evaluate((n) => { document.getElementById("undoBtn")?.click(); return window.BelvoidStudioBridge.getBrolls().length === n; }, n0));
  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
