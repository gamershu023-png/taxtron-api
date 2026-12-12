#!/usr/bin/env node
// Screenshots for the 2.12.0 "old pricing removed" change: home + Studio page pricing, the delivery
// policy, and the web editor's buy buttons. SHOTS=/folder node tests/smoke/shots-old-pricing.cjs
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { serveRepo } = require("./lib/serve-repo.cjs");

const SHOTS = process.env.SHOTS || path.join(__dirname, ".shots");
fs.mkdirSync(SHOTS, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 }, deviceScaleFactor: 2 });
  await serveRepo(ctx);
  const page = await ctx.newPage();
  const shot = async (url, sel, name) => {
    await page.goto(`http://app.localhost${url}`);
    await page.locator("button:has-text('I Understand')").click({ timeout: 1500 }).catch(() => {});
    await page.addStyleTag({ content: ".reveal{opacity:1!important;transform:none!important}" });
    const el = page.locator(sel).first();
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await el.screenshot({ path: path.join(SHOTS, name) });
    console.log("saved", name);
  };
  await shot("/", "#pricing", "home-pricing-after.png");
  await shot("/studio/", "#pricing", "studio-pricing-after.png");
  await shot("/shipping/", "article.policy-card:nth-of-type(2)", "delivery-policy-after.png");
  await page.goto("http://app.localhost/edit/");
  await page.waitForTimeout(1500);
  const card = page.locator(".inline-balance-card").first();
  if (await card.count()) {
    await card.scrollIntoViewIfNeeded().catch(() => {});
    await card.screenshot({ path: path.join(SHOTS, "web-editor-get-ai.png") }).catch((e) => console.log("skip editor", e.message));
  }
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
