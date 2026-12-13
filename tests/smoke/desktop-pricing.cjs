#!/usr/bin/env node
// Belvoid Studio (desktop UI in a browser) — open AI pricing robot test with Playwright.
// Free user sees the one-time note and the plan comparison (₹150 at cost / ₹200 own AI) ->
// ₹150 plan: AI balance shows, Saver / Balanced / Best change every role's model, one role can
// be changed alone and reset -> Transcribe shows a ₹ estimate (no credits), the server gets the
// level + role models, the chip shows the real cost after -> ₹200 plan with a Gemini key: Find
// best clips runs on the user's own Gemini through the app bridge, never on our server, and the
// usage log shows who was paid.
//
//   bash tests/smoke/make-media.sh && node tests/smoke/desktop-pricing.cjs
//   SHOTS=/some/folder node tests/smoke/desktop-pricing.cjs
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

let plan = "none";
let balance = 100;
let autopay = { on: false, status: "none" };
const seen = { transcribeBodies: [], highlightsServer: 0, autopay: [] };
const PLANS = {
  atCost: { id: "ai_3m_150", plan: "at_cost", name: "Belvoid AI at cost", amountInr: 150, lifetime: false, termDays: 90 },
  ownAi: { id: "own_ai_3m_200", plan: "own_ai", name: "Your own AI", amountInr: 200, lifetime: false, termDays: 90 },
  lifetime: { id: "lifetime_1500", plan: "own_ai", name: "Belvoid Lifetime", amountInr: 1500, lifetime: true },
  upgrade: { id: "own_ai_upgrade_50", plan: "own_ai", name: "Upgrade to Your own AI", amountInr: 50, requires: "at_cost", lifetime: false },
  refundDays: 7
};
const SCRIPT = [["Namaste", 0.1, 0.5], ["doston,", 0.55, 0.9], ["aaj", 1.4, 1.7], ["baat", 2.35, 2.6], ["karenge.", 2.62, 2.95], ["Sabse", 4.8, 5.3], ["badi", 5.35, 5.7], ["galti.", 5.75, 6.1]];

function apiStub(route, u) {
  const body = JSON.parse(route.request().postData() || "{}");
  const json = (status, obj) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(obj) });
  if (u.pathname.endsWith("/ai-assist") && body.task === "copilot" && body.action === "byok") {
    const own = plan === "own_ai";
    return json(200, {
      ok: true,
      signedIn: true,
      enabled: true,
      pass: { plan, active: own, ownAi: own, atCost: plan !== "none", unlocked: plan !== "none", lifetime: false, daysLeft: plan === "none" ? null : 5, expiresAt: plan === "none" ? null : new Date(Date.now() + 5 * 864e5).toISOString(), autopay },
      aiBalanceInr: plan === "none" ? null : balance,
      aiSpentInr: plan === "none" ? null : 100 - balance,
      plans: PLANS,
      brain: null
    });
  }
  if (u.pathname.endsWith("/autopay")) {
    seen.autopay.push(body.op);
    if (body.op === "cancel") autopay = { ...autopay, on: false, status: "cancelled", nextChargeAt: null, chargesLeft: 0, endedReason: "user" };
    return json(200, { ok: true, cancelled: body.op === "cancel", message: "Auto-pay is off. Nothing more will be charged.", autopay, pass: { plan, autopay } });
  }
  if (u.pathname.endsWith("/transcribe")) {
    seen.transcribeBodies.push(body);
    const words = SCRIPT.filter(([, s]) => s < body.durationSec).map(([t, s, e]) => ({ t, s, e }));
    if (plan === "none") return json(200, { ok: true, words, language: "hinglish", creditsCharged: 1 });
    const inr = 0.0123;
    balance = Math.round((balance - inr) * 10000) / 10000;
    return json(200, { ok: true, words, language: "hinglish", creditsCharged: 0, billing: "at_cost", cost: { inr, usd: inr / 93, model: body.ai?.models?.transcriber || "gemini-3.8-flash", provider: "gemini", tokens: { input: 420, output: 160 } }, aiBalanceInr: balance, belvoidCoveredInr: 0 });
  }
  if (u.pathname.endsWith("/ai-assist") && body.task === "highlights") {
    seen.highlightsServer += 1;
    return json(500, { ok: false });
  }
  return json(503, {});
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await ctx.addInitScript(() => {
    window.__BELVOID_PRICING_INTRO_FORCE__ = true;
    const vault = {};
    const log = (window.__ownLog = { calls: [] });
    window.__belvoidByokBridge = {
      status: async (p) => ({ provider: p, saved: Boolean(vault[p]), hint: vault[p] ? `…${vault[p].slice(-4)}` : null, storage: "memory" }),
      save: async (p, key) => {
        vault[p] = key;
        return { provider: p, saved: true, hint: `…${key.slice(-4)}`, storage: "memory" };
      },
      clear: async (p) => {
        delete vault[p];
        return { provider: p, saved: false, hint: null };
      },
      listModels: async () => ({ status: 200, body: "{}" }),
      connectOpenRouter: async () => ({ provider: "openrouter", saved: false }),
      cancelConnect: async () => {},
      call: async ({ provider, model, body }) => {
        const req = JSON.parse(body);
        log.calls.push({ provider, model, hasKey: body.includes("AIzaSyRobot") });
        const clips = { clips: [{ startSentence: 1, endSentence: 2, title: "Sabse badi galti", hook: "Sabse badi galti", reason: "Strong hook", score: 90 }] };
        return {
          status: 200,
          body: JSON.stringify({
            candidates: [{ content: { parts: [{ text: JSON.stringify(clips) }] }, finishReason: "STOP" }],
            usageMetadata: { promptTokenCount: 1800, candidatesTokenCount: 120, thoughtsTokenCount: 40, totalTokenCount: 1960 },
            _sentSchema: Boolean(req.generationConfig)
          })
        };
      }
    };
  });
  await serveRepo(ctx, { apiStub });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/desktop/index.html");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__?.ai && window.__belvoidByok && window.__belvoidOwnAi, null, { timeout: 30000 });
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.walletClient.getBearerToken = async () => "tok_test";
    d.walletClient.refreshWallet = async () => {};
    const pinned = Object.assign({}, d.walletClient.wallet, { balance: 30 });
    Object.defineProperty(d.walletClient, "wallet", { configurable: true, get: () => pinned, set: (v) => { Object.assign(pinned, v || {}, { balance: pinned.balance }); } });
    localStorage.removeItem("belvoid_ai_roles_v1");
    localStorage.removeItem("belvoid_byok_spend_v1");
    document.querySelector(".bv-welcome-backdrop, .bv-welcome")?.remove();
    document.body.classList.remove("bv-welcome-open");
    d.applyUiMode?.("pro");
  });

  // 1. First run: the short note on how AI is priced, once.
  await page.waitForSelector(".bv-pricing-intro", { timeout: 15000 });
  const intro = await page.textContent(".bv-pricing-intro");
  ok("first-run note explains free editing, ₹150 / ₹200 for 3 months and ₹1,500 Lifetime", /Editing stays free/.test(intro) && /₹150/.test(intro) && /₹200/.test(intro) && /₹1,500/.test(intro) && /3 months/.test(intro) && /zero markup/.test(intro));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "1-first-run-note.png") });
  await page.click(".bv-pricing-intro .bv-modal-actions button:has-text('See plans')");
  await page.waitForSelector(".bv-byok .bv-plans");
  const plansText = await page.textContent(".bv-plans");
  ok("AI & costs compares Free, ₹150 / ₹200 for 3 months and ₹1,500 Lifetime", /₹0/.test(plansText) && /₹150/.test(plansText) && /₹200/.test(plansText) && /₹1,500/.test(plansText) && /does not renew by itself/.test(plansText) && /zero markup/.test(plansText));
  ok("plan cards show typical-video costs per level", /Saver/.test(plansText) && /Best/.test(plansText) && /₹\d+(\.\d+)?/.test(plansText));
  ok("buy buttons: 3 months and 1-year auto-pay for both plans, Lifetime", (await page.$$eval('[data-byok="buy"]', (b) => b.map((x) => x.dataset.buy))).join() === "ai_3m_150,ai_autopay_129,own_ai_3m_200,own_ai_autopay_150,lifetime_1500");
  ok("auto-pay prices ₹129 / ₹150 every 3 months, 4 payments, stop anytime", /₹129/.test(plansText) && /every 3 months on 1-year auto-pay \(4 payments, stop early anytime, no fee\)/.test(plansText));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "2-plans.png") });
  const introAgain = await page.evaluate(() => localStorage.getItem("belvoid_pricing_intro_v2"));
  ok("the note is shown only once", introAgain === "1");
  // 2.12.0: no credit packs anywhere; Auto-Cut shows welcome credits without a plan.
  const tierCosts = () => page.$$eval("#aiCutTierSelector .tier-cost, #copilotTierSelector .tier-cost", (els) => els.map((e) => e.textContent.trim()));
  const noPlanCosts = await tierCosts();
  ok("without a plan, Auto-Cut tiers show welcome credits (12 / 45 / 90)", noPlanCosts.length === 6 && /^12 cr$/.test(noPlanCosts[0]) && /45 cr/.test(noPlanCosts[1]) && /90 cr/.test(noPlanCosts[2]), noPlanCosts.join(" | "));
  const buyLabels = await page.$$eval("[data-buy-credits]", (b) => b.map((x) => x.textContent.trim()));
  ok("old Buy credits buttons are now Get AI", buyLabels.length >= 2 && buyLabels.every((t) => t === "Get AI") && !/credit pack/i.test(await page.textContent("body")), buyLabels.join(","));

  // 2. ₹150 plan: balance, levels, roles.
  plan = "at_cost";
  await page.click('[data-byok="refresh"]');
  await page.waitForSelector("[data-byok-balance]");
  ok("AI balance is shown for the ₹150 plan", /₹100/.test(await page.textContent("[data-byok-balance]")));
  await page.waitForFunction(() => /at cost/.test(document.querySelector("#aiCutTierSelector .tier-cost")?.textContent || ""), null, { timeout: 5000 }).catch(() => {});
  const planCosts = await tierCosts();
  ok("with the ₹150 plan, Auto-Cut tiers show the real ₹ price, not credits", planCosts.every((t) => /≈ ₹[\d.]+ at cost/.test(t) && !/cr\b/.test(t)), planCosts.slice(0, 3).join(" | "));
  ok("Auto-Cut badge shows the plan", /AI at cost|Your own AI/.test(await page.textContent("#aiCutUltraStatus")));
  ok("on AI at cost: renew, auto-pay, the ₹50 upgrade and Lifetime are offered", (await page.$$eval('[data-byok="buy"]', (b) => b.map((x) => x.dataset.buy))).join() === "ai_3m_150,ai_autopay_129,own_ai_upgrade_50,own_ai_autopay_150,lifetime_1500");
  ok("plan shows days left and its end date (no auto-renew)", /5 days left/.test(await page.textContent(".bv-plans")) && /will not renew by itself/.test(await page.textContent("[data-byok-pass]")));
  ok("a week before the end: renewal reminder", await page.evaluate(() => localStorage.getItem("belvoid.renewReminder") === new Date().toISOString().slice(0, 10)));
  const dirModel = (lvl) => page.evaluate(() => document.querySelector('[data-role-model="director"]').value);
  ok("Balanced is the default level (director = Sonnet 5.5)", (await dirModel()) === "claude-sonnet-5-5");
  await page.click('[data-level="saver"]');
  ok("Saver puts the director on Haiku 5.5", (await dirModel()) === "claude-haiku-5-5");
  await page.click('[data-level="best"]');
  ok("Best puts the director on Opus 5.5", (await dirModel()) === "claude-opus-5-5");
  const costs = await page.$$eval(".bv-level", (b) => b.map((x) => Number((x.textContent.match(/≈ ₹([\d.,]+)/) || [])[1]?.replace(/,/g, ""))));
  ok("level prices go up: Saver < Balanced < Best", costs[0] < costs[1] && costs[1] < costs[2], costs.join(" < "));
  await page.click('[data-level="balanced"]');
  await page.selectOption('[data-role-model="transcriber"]', "gemini-3.1-flash-lite");
  await page.waitForSelector('[data-role-reset="transcriber"]');
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("belvoid_ai_roles_v1")));
  ok("one role can be changed alone and is saved", saved.level === "balanced" && saved.models.transcriber === "gemini-3.1-flash-lite");
  const roleRows = await page.$$eval(".bv-roles tbody tr", (r) => r.length);
  ok("every AI role is listed with importance", roleRows >= 7 && (await page.$$(".bv-roles .bv-imp")).length >= 7, `${roleRows} roles`);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "3-levels-and-roles.png") });
  await page.click('[data-role-reset="transcriber"]');
  ok("reset goes back to the level's recommendation", !(await page.evaluate(() => JSON.parse(localStorage.getItem("belvoid_ai_roles_v1")).models.transcriber)));
  const ptable = await page.textContent("[data-byok-prices]");
  ok("price table lists Claude, Gemini and Sarvam prices", /Sonnet 5\.5/.test(ptable) && /Gemini 3\.8 Flash/.test(ptable) && /Bulbul/.test(ptable) && /\$2/.test(ptable));
  // 2b. 1-year auto-pay on: status, next charge, switch instead of the ₹50 upgrade, turn off in two presses.
  autopay = { on: true, status: "active", plan: "at_cost", packId: "ai_autopay_129", currency: "INR", amount: 12900, nextChargeAt: new Date(Date.now() + 2 * 864e5).toISOString(), nextChargeAtMs: Date.now() + 2 * 864e5, paidCount: 1, totalCount: 4, chargesLeft: 3 };
  await page.click('[data-byok="refresh"]');
  await page.waitForSelector(".bv-autopay");
  const apText = await page.textContent(".bv-autopay");
  ok("auto-pay status: amount, next charge, payments left", /Auto-pay is on/.test(apText) && /₹129/.test(apText) && /3 of 4 payments left/.test(apText), apText.replace(/\s+/g, " ").trim().slice(0, 120));
  ok("auto-pay pill on the plan", /auto-pay on/.test(await page.textContent(".bv-plans")));
  ok("on AI at cost auto-pay: switch auto-pay to Your own AI, no ₹50 upgrade", (await page.$$eval('[data-byok="buy"]', (b) => b.map((x) => x.dataset.buy))).join() === "ai_3m_150,own_ai_autopay_150,lifetime_1500");
  ok("a few days before the charge: auto-pay reminder", await page.evaluate(() => String(localStorage.getItem("belvoid.renewReminder") || "").startsWith("ap:")));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "6-autopay-on.png") });
  await page.click('[data-byok="autopay-off"]');
  ok("turning off asks once more", seen.autopay.length === 0 && (await page.textContent('[data-byok="autopay-off"]')).includes("Yes, turn off"));
  await page.click('[data-byok="autopay-off"]');
  await page.waitForFunction(() => !document.querySelector(".bv-autopay"), null, { timeout: 5000 }).catch(() => {});
  ok("auto-pay turned off from Studio", seen.autopay.includes("cancel") && !(await page.$(".bv-autopay")), seen.autopay.join());
  autopay = { on: false, status: "none" };
  await page.click(".bv-byok-modal [data-close]");

  // 3. Transcribe at cost: ₹ estimate on the button, level sent to the server, real cost after.
  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await chooser.setFiles(path.join(MEDIA, "talk.mp4"));
  await page.waitForFunction(() => {
    const m = [...window.__TAXTRON_DESKTOP__.state.mediaPool.values()][0];
    return window.__TAXTRON_DESKTOP__.store.edl.videoClips.length > 0 && m && m.durationSec > 11;
  }, null, { timeout: 20000 });
  await page.click(".bv-menu-trigger:has-text('AI')");
  await page.click(".bv-menu-item:has-text('Transcript Editor')");
  await page.waitForSelector(".bv-ai-drawer.open [data-ai=transcribe]");
  const btn = await page.textContent("[data-ai=transcribe]");
  ok("Transcribe shows a ₹ estimate at cost, not credits", /≈ ₹[\d.]+ at cost/.test(btn) && !/credit/.test(btn), btn.trim());
  await page.click("[data-ai=transcribe]");
  await page.waitForSelector(".bv-ai-words .bv-w", { timeout: 30000 });
  const tb = seen.transcribeBodies[0] || {};
  ok("the server gets the level and role models", tb.ai?.level === "balanced" && typeof tb.ai?.models === "object", JSON.stringify(tb.ai));
  await page.waitForFunction(() => /real cost/.test(document.getElementById("bvCostChip")?.textContent || ""));
  const chip = await page.textContent("#bvCostChip");
  ok("after the run the chip shows the real cost and new balance", /real cost ₹0\.01/.test(chip) && /from your AI balance/.test(chip) && /balance now ₹/.test(chip), chip.replace(/\s+/g, " ").trim());
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "4-real-cost-after.png") });

  // 4. ₹200 plan with a Gemini key: best clips run on the user's own Gemini.
  plan = "own_ai";
  await page.evaluate(() => window.__belvoidByok.refreshPass({ force: true }));
  await page.evaluate(() => window.__belvoidByok.open());
  await page.waitForSelector('[data-byok-key="gemini"]');
  await page.fill('[data-byok-key="gemini"]', "AIzaSyRobotRobotRobotRobotRobot1234");
  await page.click('[data-byok="save"][data-p="gemini"]');
  await page.waitForSelector('.prov[data-prov="gemini"] .pill.ok');
  ok("saving a key switches AI to the user's Gemini", await page.isChecked('input[name="bvByokEngine"][value="gemini"]'));
  ok("the key never appears on the page", !(await page.content()).includes("AIzaSyRobotRobot"));
  await page.click(".bv-byok-modal [data-close]");
  const label = await page.evaluate(() => window.__belvoidOwnAi.priceLabel("highlights", { sentences: 20 }, 3));
  ok("price label names the user's Gemini", /on your Gemini/.test(label), label);
  const clips = await page.evaluate(async () => {
    const sentences = [
      { ts: 0, te: 3, text: "Namaste doston, aaj baat karenge." },
      { ts: 4.8, te: 6.1, text: "Sabse badi galti jo log karte hain." },
      { ts: 6.2, te: 8, text: "Paise bachane ka sabse aasaan tareeka." },
      { ts: 10, te: 11.8, text: "Subscribe zaroor karna." }
    ];
    return window.__belvoidOwnAi.route("ai-assist", { task: "highlights", sentences, count: 1, minSec: 1, maxSec: 30 }, async () => {
      throw new Error("server should not be used");
    });
  });
  const calls = await page.evaluate(() => window.__ownLog.calls);
  ok("best clips ran on the user's Gemini, not on Belvoid", calls.length === 1 && calls[0].provider === "gemini" && seen.highlightsServer === 0 && clips?.clips?.length === 1, `${calls.length} call(s) ${calls[0]?.model || ""}`);
  ok("the app sends the key, the page never does", calls.every((c) => !c.hasKey));
  ok("own-AI result carries a real cost from the token counts", clips?.cost?.inr > 0 && clips?.billing === "own_ai", `₹${clips?.cost?.inr}`);
  await page.evaluate(() => window.__belvoidByok.open());
  await page.waitForSelector(".bv-log");
  const logText = await page.textContent("[data-byok-log]");
  ok("usage log shows both actions and who was paid", /Your Gemini/.test(logText) && /AI balance/.test(logText), logText.replace(/\s+/g, " ").slice(0, 160));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "5-own-ai-usage-log.png") });

  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
