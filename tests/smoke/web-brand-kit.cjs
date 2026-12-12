#!/usr/bin/env node
// Web editor (/edit) — Brand kit robot. 🎨 Brand kit chip in the Overlays tab -> fill in name,
// @handle, colour, upload a logo -> Save and apply: logo drawn in the chosen corner in the preview
// and in what the exporter draws, text graphics recoloured, one Undo takes it all back, templates
// fill in the shop name / @handle, Library items with a logo slot show up once a logo exists.
//   node tests/smoke/web-brand-kit.cjs   (SHOTS=dir for screenshots)
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { chromium } = require("playwright");
const { serveRepo } = require("./lib/serve-repo.cjs");

const SHOTS = process.env.SHOTS || "";
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const results = [];
const ok = (name, pass, detail = "") => {
  results.push({ name, ok: Boolean(pass) });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

(async () => {
  // A red square logo with a see-through border.
  const logo = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "bv-bk-")), "logo.png");
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-f", "lavfi", "-i", "color=c=red@1:s=200x200,format=rgba,drawbox=x=0:y=0:w=200:h=20:color=black@0:t=fill:replace=1", "-frames:v", "1", logo]);
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await serveRepo(ctx);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/edit/index.html");
  await page.waitForFunction(() => window.BelvoidStudioBridge && window.BelvoidBrandKitWeb && window.BelvoidTemplateLibrary, null, { timeout: 30000 });
  await page.evaluate(() => {
    localStorage.removeItem("belvoid_brand_kit_web_v1");
    document.querySelectorAll("[role=dialog], .modal-backdrop, .welcome-modal").forEach((m) => m.closest(".modal-backdrop, .welcome-modal, [role=dialog]")?.remove?.());
    window.BelvoidStudioBridge.loadSample();
  });
  await page.waitForFunction(() => window.BelvoidStudioBridge.hasClips(), null, { timeout: 20000 });
  ok("🎨 Brand kit chip sits in the Overlays tab", (await page.$("#tab-overlays #bvwBrandBtn")) !== null);
  // A text graphic to recolour.
  await page.evaluate(() => window.BelvoidStudioBridge.addOverlays([{ type: "callout_2d", startSec: 0.5, endSec: 3, title: "Hello", accentColor: "#38d6c4" }]));

  await page.evaluate(() => window.BelvoidBrandKitWeb.open());
  await page.fill('[data-f="name"]', "Sharma Sweets");
  await page.fill('[data-f="handle"]', "sharmasweets");
  await page.fill('[data-f="contact"]', "WhatsApp 98xxxxxx10");
  await page.$eval('[data-f="accent"]', (el) => { el.value = "#ff3366"; });
  await page.setInputFiles('[data-k="file"]', logo);
  await page.waitForSelector('[data-k="pic"] img');
  await page.selectOption('[data-f="logoCorner"]', "top-right");
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "web-brand-kit-1-window.png") });
  const undo0 = await page.evaluate(() => document.getElementById("undoBtn")?.disabled);
  await page.click('[data-k="apply"]');
  await page.waitForFunction(() => window.BelvoidBrandKitWeb.logoImage, null, { timeout: 5000 });
  const kit = await page.evaluate(() => window.BelvoidBrandKitWeb.kit);
  ok("kit saved: @ added to the handle, logo kept as a small PNG", kit.handle === "@sharmasweets" && /^data:image\/png/.test(kit.logoData) && kit.accent === "#FF3366");
  const ov = await page.evaluate(() => window.BelvoidStudioBridge.getOverlays().find((o) => o.type === "callout_2d"));
  ok("text graphics take the brand colour", ov && ov.accentColor.toLowerCase() === "#ff3366", ov && ov.accentColor);

  // The exporter and the preview draw the same function: check it on a clean canvas, then the preview.
  const drawn = await page.evaluate(() => {
    const cv = document.createElement("canvas");
    cv.width = 540;
    cv.height = 960;
    const c = cv.getContext("2d");
    const edl = { brandLogo: { corner: "top-right", size: 0.14, opacity: 1 } };
    window.TaxtronMotion.drawBrandLogo(c, edl, 540, 960);
    const at = (x, y) => [...c.getImageData(x, y, 1, 1).data];
    return { tr: at(540 - 22 - 30, 22 + 40), tl: at(40, 60), center: at(270, 480) };
  });
  ok("logo drawn in the top-right corner only", drawn.tr[0] > 200 && drawn.tr[1] < 40 && drawn.tl[3] === 0 && drawn.center[3] === 0, JSON.stringify(drawn));
  await page.evaluate(() => window.BelvoidStudioBridge.seek(1));
  await page.waitForTimeout(500);
  const pv = await page.evaluate(() => {
    window.TaxtronStudioRerender();
    const cv = document.getElementById("previewCanvas");
    const c = cv.getContext("2d");
    const W = cv.width;
    const side = Math.min(cv.width, cv.height) * 0.14;
    const m = Math.round(Math.min(cv.width, cv.height) * 0.04);
    const p = [...c.getImageData(Math.round(W - m - side / 2), Math.round(m + side * 0.6), 1, 1).data];
    return { p, edl: window.BelvoidStudioBridge.getOverlays && true };
  });
  ok("preview shows the logo in the corner", pv.p[0] > 180 && pv.p[1] < 90 && pv.p[2] < 110, pv.p.join(","));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "web-brand-kit-2-preview.png") });

  // One Undo takes the logo and colours back.
  await page.click("#undoBtn");
  await page.waitForTimeout(300);
  const after = await page.evaluate(() => {
    window.TaxtronStudioRerender();
    const o = window.BelvoidStudioBridge.getOverlays().find((x) => x.type === "callout_2d");
    return o && o.accentColor;
  });
  ok("one Undo takes it back", String(after).toLowerCase() === "#38d6c4", after);

  // Templates fill in the shop name and contact.
  await page.evaluate(() => window.BelvoidTemplateLibrary.open("templates", "shop-offer"));
  await page.waitForSelector('[data-field="shop"]', { timeout: 10000 });
  const shop = await page.inputValue('[data-field="shop"]');
  const contact = await page.inputValue('[data-field="contact"]');
  ok("templates fill in the brand name and contact", shop === "Sharma Sweets" && contact === "WhatsApp 98xxxxxx10", `${shop} | ${contact}`);
  await page.keyboard.press("Escape");

  // Library: logo items are usable once there is a logo.
  const logoItems = await page.evaluate(async () => {
    window.BelvoidLibrary.open("3d logo");
    for (let i = 0; i < 40 && !window.BelvoidLibrary.items.length; i++) await new Promise((r) => setTimeout(r, 100));
    return window.BelvoidLibrary.items.filter((i) => i.spec.layers.some((l) => l.type === "image")).length;
  });
  ok("Library shows logo items once the brand kit has a logo", logoItems > 0, `${logoItems}`);
  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
