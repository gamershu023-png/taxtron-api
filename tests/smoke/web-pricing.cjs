#!/usr/bin/env node
// belvoid.com/pricing robot: the plans (₹150 at cost / ₹200 own AI), the side-by-side example
// costs, the Saver / Balanced / Best role table and the live model price table all come from
// edit/ai-prices.js and render without errors, on a laptop and a phone. Arriving from the app
// with ?buy=own_ai_200 points at the right button.
//
//   node tests/smoke/web-pricing.cjs          SHOTS=/some/folder node tests/smoke/web-pricing.cjs
const fs = require("fs");
const path = require("path");
const { chromium, devices } = require("playwright");
const { serveRepo } = require("./lib/serve-repo.cjs");

const SHOTS = process.env.SHOTS || "";
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const results = [];
const ok = (name, pass, detail = "") => {
  results.push({ name, ok: Boolean(pass) });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await serveRepo(ctx);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/pricing/?buy=own_ai_200#plans");
  await page.waitForFunction(() => document.documentElement.dataset.pricingReady === "1", null, { timeout: 15000 });

  await page.locator("button:has-text('I Understand')").click({ timeout: 3000 }).catch(() => {});
  const plans = await page.textContent(".plan-grid");
  ok("three plans: Free, ₹150 at cost, ₹200 own AI", /₹0/.test(plans) && /₹150/.test(plans) && /₹200/.test(plans) && /zero markup/.test(plans));
  ok("buy buttons for both plans and four AI balance amounts", (await page.$$('[data-buy-pack^="ai_unlock_150"], [data-buy-pack="own_ai_200"]')).length === 2 && (await page.$$('[data-buy-pack^="ai_balance_"]')).length === 4);
  const ex = await page.textContent('[data-ex="atcost"]');
  const nums = (ex.match(/₹([\d.,]+)/g) || []).map((x) => Number(x.slice(1).replace(/,/g, "")));
  ok("typical-video example costs go up Saver < Balanced < Best", nums.length === 3 && nums[0] < nums[1] && nums[1] < nums[2], ex.trim());
  const cmpRows = await page.$$eval("#compareTable tbody tr", (r) => r.map((x) => x.textContent));
  ok("side-by-side table has real ₹ examples per plan", cmpRows.length >= 8 && cmpRows.some((t) => /Transcribe 10 minutes/.test(t) && /₹\d/.test(t)), `${cmpRows.length} rows`);
  const roleRows = await page.$$eval("#rolesTable tbody tr", (r) => r.map((x) => x.textContent));
  ok("roles table: 7 roles + total, models per level", roleRows.length === 8 && /Claude Haiku 5\.5/.test(roleRows[0]) && /Claude Opus 5\.5/.test(roleRows[0]), roleRows[0].replace(/\s+/g, " ").slice(0, 90));
  ok("importance dots shown", (await page.$$("#rolesTable .imp")).length === 7);
  const priceRows = await page.$$eval("#pricesTable tbody tr", (r) => r.map((x) => x.textContent));
  ok("model price table lists Claude, Gemini and Sarvam", priceRows.length >= 10 && priceRows.some((t) => /Sonnet 5\.5/.test(t) && /\$2/.test(t)) && priceRows.some((t) => /Bulbul/.test(t)), `${priceRows.length} rows`);
  ok("sources and checked date shown", /checked 2026-/.test(await page.textContent("#pricesNote")) && (await page.$$("#pricesSources a")).length === 4);
  const status = await page.textContent("#packStatus");
  ok("arriving from the app explains what to do", /same Google account/.test(status), status.trim());
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "web-pricing-plans.png") });
  await page.locator("#rolesTable").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "web-pricing-roles.png") });
  const nav = await page.$$eval(".nav a", (a) => a.map((x) => x.textContent.trim()));
  ok("Pricing is in the site menu", nav.includes("Pricing"));

  await page.goto("http://app.localhost/pricing/?buy=creator_550");
  await page.waitForFunction(() => document.documentElement.dataset.pricingReady === "1");
  ok("old credit-pack links explain that packs are replaced", /replaced by real AI prices/.test(await page.textContent("#packStatus")));

  // 2.12.0: the old credit packs are gone from every page; Auto-Cut shows real ₹ prices.
  // Legal pages may still name the retired packs in a "no longer sold" sentence; nothing else may.
  const OLD_PRICES = /₹199|₹499|₹1,499|₹3,999/;
  const OLD_NAMES = /Starter 200|Creator 550|Studio Pro 1800|Agency 5200/;
  const OLD_BTNS = '[data-buy-pack^="starter_"], [data-buy-pack^="creator_"], [data-buy-pack^="studio_pro"], [data-buy-pack^="agency_"], [data-buy-tier^="starter_"], [data-buy-tier^="creator_"], [data-buy-tier^="studio_pro"]';
  for (const url of ["/", "/studio/", "/terms/", "/shipping/", "/refund/", "/contact/", "/aboutus/", "/privacy/", "/docs/", "/profile.html", "/edit/"]) {
    await page.goto(`http://app.localhost${url}`, { waitUntil: "domcontentloaded" });
    const oldButtons = (await page.$$(OLD_BTNS)).length;
    const sentences = (await page.textContent("body")).replace(/\s+/g, " ").split(/(?<=[.!?])\s/);
    const bad = sentences.filter((t) => OLD_PRICES.test(t) || (OLD_NAMES.test(t) && !/no longer|sold until|bought before|earlier/i.test(t)));
    ok(`${url}: no old credit-pack buttons or prices`, oldButtons === 0 && bad.length === 0, bad[0] ? bad[0].slice(0, 120) : `${oldButtons} buttons`);
  }
  await page.goto("http://app.localhost/");
  ok("home page Auto-Cut tiers show real ₹ prices", /≈ ₹4/.test(await page.textContent("#pricing")) && (await page.$$('#pricing [data-buy-pack="ai_unlock_150"]')).length === 1);

  const phone = await browser.newContext({ ...devices["iPhone 13"] });
  await serveRepo(phone);
  const pp = await phone.newPage();
  pp.on("pageerror", (e) => errors.push(String(e.message || e)));
  await pp.goto("http://app.localhost/pricing/");
  await pp.waitForFunction(() => document.documentElement.dataset.pricingReady === "1");
  const overflow = await pp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  ok("phone: no sideways scrolling (tables scroll inside their box)", overflow <= 1, `${overflow}px`);
  if (SHOTS) await pp.screenshot({ path: path.join(SHOTS, "web-pricing-phone.png"), fullPage: false });
  const stacked = await pp.evaluate(() => {
    const t = document.getElementById("compareTable");
    const td = t.querySelector("tbody tr td:nth-child(3)");
    const r = td.getBoundingClientRect();
    return { cls: t.className, label: td.dataset.label, right: r.right, w: innerWidth };
  });
  ok("phone: plan comparison stacks into cards, plan 1 column fully on screen", /stack/.test(stacked.cls) && /AI at cost/.test(stacked.label) && stacked.right <= stacked.w, JSON.stringify(stacked));

  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
