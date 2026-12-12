#!/usr/bin/env node
// Web editor (/edit) — Belvoid Library robot test. /api/library is answered by the REAL server code
// (api/_lib/content-library.js) with an in-memory library. Checks: ✨ Library chip in the Overlays
// tab -> never empty -> search -> fill in a name -> + Add puts a `belvoid_asset` overlay at the
// playhead (one undo step) -> the preview draws it -> AI needs sign-in -> "Make it here (free)" works.
//   bash tests/smoke/make-media.sh && node tests/smoke/web-library.cjs   (SHOTS=dir for screenshots)
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { serveRepo, ROOT } = require("./lib/serve-repo.cjs");

const SHOTS = process.env.SHOTS || "";
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const results = [];
const ok = (name, pass, detail = "") => {
  results.push({ name, ok: Boolean(pass) });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

(async () => {
  const lib = await import(path.join(ROOT, "api/_lib/content-library.js"));
  const store = lib.memoryStore();
  let generateCalls = 0;
  async function apiStub(route, u) {
    if (!u.pathname.endsWith("/api/library")) return route.fulfill({ status: 503, contentType: "application/json", body: "{}" });
    const r = route.request();
    let body = {};
    try {
      body = JSON.parse(r.postData() || "{}");
    } catch {
      body = {};
    }
    if (body.action === "generate") generateCalls++;
    const req = { method: r.method(), query: { mode: "library", ...Object.fromEntries(u.searchParams) }, body, headers: { ...r.headers() }, _libraryStore: store, _skipRateLimit: true, _adminAuth: { verifyIdToken: async () => ({ uid: "u" }) } };
    const out = { status: 200, body: {} };
    const res = { setHeader() {}, status(c) { out.status = c; return this; }, json(d) { out.body = d; return this; }, end() { return this; } };
    await lib.handleLibrary(req, res);
    return route.fulfill({ status: out.status, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(out.body) });
  }

  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await serveRepo(ctx, { apiStub });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/edit/index.html");
  await page.waitForFunction(() => window.BelvoidStudioBridge && window.BelvoidLibrary && window.BelvoidContentCore, null, { timeout: 30000 });
  await page.evaluate(() => {
    document.querySelectorAll("[role=dialog], .modal-backdrop, .welcome-modal").forEach((m) => m.closest(".modal-backdrop, .welcome-modal, [role=dialog]")?.remove?.());
    window.BelvoidStudioBridge.loadSample();
  });
  await page.waitForFunction(() => window.BelvoidStudioBridge.hasClips(), null, { timeout: 20000 });
  ok("✨ Library chip sits in the Overlays tab", (await page.$("#tab-overlays #bvwLibraryBtn")) !== null);

  await page.evaluate(() => window.BelvoidLibrary.open(""));
  await page.waitForFunction(() => document.querySelectorAll(".bvw-lib-card").length > 10, null, { timeout: 10000 });
  const n = await page.$$eval(".bvw-lib-card", (c) => c.length);
  ok("library is never empty", n >= 20, `${n} items`);
  ok("logo items (need the PC brand kit) are hidden on the web", await page.evaluate(() => window.BelvoidLibrary.items.every((i) => !i.spec.layers.some((l) => l.type === "image"))));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "web-1-library.png") });

  await page.fill('.bvw-lib [data-l="q"]', "name lower third");
  await page.press('.bvw-lib [data-l="q"]', "Enter");
  await page.waitForFunction(() => window.BelvoidLibrary.items[0]?.kind === "lower_third", null, { timeout: 10000 });
  await page.click(".bvw-lib-card >> nth=0");
  await page.waitForSelector(".bvw-lib-fill");
  await page.fill('.bvw-lib-fill [data-field="name"]', "Aman Verma");
  await page.waitForTimeout(800);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "web-2-fill-in.png") });
  const before = await page.evaluate(() => window.BelvoidStudioBridge.getOverlays().length);
  await page.evaluate(() => window.BelvoidStudioBridge.seek(1.5));
  await page.click('.bvw-lib-fill [data-l="add"]');
  await page.waitForTimeout(300);
  const ovs = await page.evaluate(() => window.BelvoidStudioBridge.getOverlays());
  const added = ovs.find((o) => o.type === "belvoid_asset");
  ok("+ Add puts a library overlay at the playhead with the typed name", ovs.length === before + 1 && added && Math.abs(added.startSec - 1.5) < 0.6 && added.asset?.values?.name === "Aman Verma", JSON.stringify({ s: added?.startSec, v: added?.asset?.values }));
  ok("panel closes after adding", (await page.$(".bvw-lib")) === null);

  // The preview draws it: compare the preview canvas with and without the overlay drawn.
  const drawn = await page.evaluate(() => {
    const M = window.TaxtronMotion;
    const ov = window.BelvoidStudioBridge.getOverlays().find((o) => o.type === "belvoid_asset");
    const cv = document.createElement("canvas");
    cv.width = 360;
    cv.height = 640;
    const c = cv.getContext("2d");
    M.drawMotionOverlay(c, ov, ov.startSec + 1.2, 360, 640);
    const d = c.getImageData(0, 0, 360, 640).data;
    let ink = 0;
    let lowHalf = 0;
    for (let y = 0; y < 640; y++)
      for (let x = 0; x < 360; x++)
        if (d[(y * 360 + x) * 4 + 3] > 20) {
          ink++;
          if (y > 320) lowHalf++;
        }
    return { ink, lowHalf };
  });
  ok("the lower third is drawn in the lower part of the frame", drawn.ink > 1500 && drawn.lowHalf / drawn.ink > 0.9, JSON.stringify(drawn));
  await page.waitForTimeout(600);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "web-3-on-video.png") });

  // AI needs sign-in; the free maker works without it.
  await page.evaluate(() => window.BelvoidLibrary.open("purple wizard hat"));
  await page.waitForSelector('.bvw-lib [data-l="make"]', { timeout: 10000 });
  await page.click('.bvw-lib [data-l="make"]');
  await page.waitForFunction(() => /Sign in/.test(document.querySelector(".bvw-lib")?.textContent || ""), null, { timeout: 10000 });
  ok("Make with AI asks to sign in first (nothing sent)", generateCalls === 0);
  await page.fill('.bvw-lib [data-l="prompt"]', 'neon title "LIVE NOW"');
  await page.click('.bvw-lib [data-l="local"]');
  await page.waitForSelector(".bvw-lib-fill");
  const t = await page.textContent(".bvw-lib-fill b");
  ok("Make it here (free) designs a title in the browser", /LIVE NOW/i.test(t), t);
  await page.click('.bvw-lib-fill [data-l="add"]');
  ok("undo takes it back", await page.evaluate(() => { const n = window.BelvoidStudioBridge.getOverlays().length; document.getElementById("undoBtn")?.click(); return window.BelvoidStudioBridge.getOverlays().length === n - 1; }));
  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
