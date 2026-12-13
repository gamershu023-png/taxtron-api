#!/usr/bin/env node
// Belvoid Studio (desktop UI in a browser) — "Your own AI" robot test with Playwright.
// No pass -> Copilot says so and offers the window; pass bought -> connect OpenRouter (sign-in
// flow faked at the app bridge) and save a Gemini key -> the key never shows on the page ->
// pick "My OpenRouter" -> the price says 0 credits and shows a ₹ range -> the plan comes from
// the user's AI (faked provider) through the same preview and one-Undo Apply -> no credits spent
// -> spend guard stops a run over the monthly limit.
//
//   bash tests/smoke/make-media.sh && node tests/smoke/desktop-byok.cjs
//   SHOTS=/some/folder node tests/smoke/desktop-byok.cjs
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

let passActive = false;
const server = { byok: 0, copilotRuns: 0 };
const BRAIN = {
  version: "byok-brain/1",
  system: "You are Belvoid Copilot (test brain).",
  tools: [
    { name: "get_project", description: "project", input_schema: { type: "object", properties: {} } },
    { name: "find_silences", description: "pauses", input_schema: { type: "object", properties: { minSec: { type: "number" } } } },
    { name: "submit_plan", description: "plan", input_schema: { type: "object", properties: { title: { type: "string" } } } }
  ],
  toolLabels: { get_project: "Looking at your project", find_silences: "Finding pauses" },
  maxTurns: 8,
  modes: { quick: { effort: "low", maxTokens: 8000 }, plan: { effort: "medium", maxTokens: 16000 }, pro: { effort: "medium", maxTokens: 16000 } },
  models: {
    openrouter: [{ id: "anthropic/claude-sonnet-5.5", label: "Claude Sonnet 5.5 via OpenRouter (recommended)", input: 2, output: 10, default: true }],
    anthropic: [{ id: "claude-sonnet-5-5", label: "Claude Sonnet 5.5 (recommended)", input: 2, output: 10, default: true }],
    gemini: [{ id: "gemini-3-flash-preview", label: "Gemini 3 Flash (recommended, free tier)", input: 0.5, output: 3, default: true }]
  },
  inrPerUsd: 88
};

function apiStub(route, u) {
  const body = JSON.parse(route.request().postData() || "{}");
  const json = (status, obj) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(obj) });
  if (u.pathname.endsWith("/ai-assist") && body.task === "copilot") {
    if (body.action === "byok") {
      server.byok += 1;
      const exp = new Date(Date.now() + 90 * 86400000).toISOString();
      return json(200, { ok: true, signedIn: true, enabled: true, pass: passActive ? { plan: "own_ai", active: true, ownAi: true, atCost: true, lifetime: true, expiresAt: null, daysLeft: null } : { plan: "none", active: false }, aiBalanceInr: passActive ? 50 : null, offer: { id: "own_ai_200", amountInr: 200, lifetime: true }, plans: { atCost: { id: "ai_unlock_150", amountInr: 150 }, ownAi: { id: "own_ai_200", amountInr: 200 }, upgrade: { id: "own_ai_upgrade_50", amountInr: 50 } }, brain: passActive ? BRAIN : null });
    }
    if (body.action === "estimate") return json(200, { ok: true, enabled: true, mode: body.mode, credits: 20, free: false, maxTurns: 8 });
    server.copilotRuns += 1; // must stay 0: own-AI runs never hit our Copilot server
    return json(500, { ok: false });
  }
  return json(503, {});
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  // The fake app side: a key store the page cannot read, and a fake provider.
  await ctx.addInitScript(() => {
    // Kept in sessionStorage so it survives a reload, like the real Credential Manager.
    const vault = new Proxy(JSON.parse(sessionStorage.getItem("fakeVault") || "{}"), {
      set(t, k, v) { t[k] = v; sessionStorage.setItem("fakeVault", JSON.stringify(t)); return true; },
      deleteProperty(t, k) { delete t[k]; sessionStorage.setItem("fakeVault", JSON.stringify(t)); return true; }
    });
    const hint = (p, k) => (p === "openrouter" ? "sk-or-…" : p === "anthropic" ? "sk-ant-…" : "…") + k.slice(-4);
    const log = (window.__byokLog = { calls: [], connects: 0 });
    let turn = 0;
    window.__belvoidByokBridge = {
      status: async (p) => ({ provider: p, saved: Boolean(vault[p]), hint: vault[p] ? hint(p, vault[p]) : null, storage: "memory" }),
      save: async (p, key) => {
        if (p === "gemini" && key.length < 30) throw new Error("That doesn't look like a Gemini API key.");
        vault[p] = key;
        return { provider: p, saved: true, hint: hint(p, key), storage: "memory" };
      },
      clear: async (p) => {
        delete vault[p];
        return { provider: p, saved: false, hint: null };
      },
      listModels: async (p) => ({ status: 200, body: JSON.stringify(p === "openrouter" ? { data: { limit: 5, usage: 0.12 } } : { models: [{}, {}, {}] }) }),
      connectOpenRouter: async (limitUsd) => {
        log.connects += 1;
        log.limit = limitUsd;
        vault.openrouter = "sk-or-v1-robotkey0000000000000000abcd";
        return { provider: "openrouter", saved: true, hint: hint("openrouter", vault.openrouter), storage: "memory" };
      },
      cancelConnect: async () => {},
      call: async ({ provider, model, body }) => {
        const req = JSON.parse(body);
        log.calls.push({ provider, model, hasKeyInBody: JSON.stringify(req).includes("robotkey"), lastMsg: req.messages?.[req.messages.length - 1] });
        turn += 1;
        const usage = { input_tokens: 9000, output_tokens: 900, cost: 0.021 };
        if (turn % 2 === 1) {
          return { status: 200, body: JSON.stringify({ content: [{ type: "text", text: "Let me look." }, { type: "tool_use", id: `t${turn}a`, name: "get_project", input: {} }, { type: "tool_use", id: `t${turn}b`, name: "find_silences", input: { minSec: 1 } }], stop_reason: "tool_use", usage }) };
        }
        const res = req.messages[req.messages.length - 1].content.find((c) => c.tool_use_id && c.tool_use_id.endsWith("b"));
        const sil = (JSON.parse(res?.content || "{}").silences || []).filter((s) => s.endSec - s.startSec >= 1);
        const plan = {
          title: "Clean up with your own AI",
          summary: "Cuts the long pauses.",
          steps: [
            ...sil.map((s) => ({ text: `Cut the pause at ${s.startSec.toFixed(1)} s`, reason: "Silence", op: { op: "cut_range", startSec: s.startSec + 0.15, endSec: s.endSec - 0.15 } })),
            { text: "Add Creator Pop captions", reason: "Sound-off viewers", op: { op: "add_captions", style: "pop" } }
          ]
        };
        return { status: 200, body: JSON.stringify({ content: [{ type: "tool_use", id: `t${turn}p`, name: "submit_plan", input: plan }], stop_reason: "tool_use", usage }) };
      }
    };
  });
  await serveRepo(ctx, { apiStub });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/desktop/index.html");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__?.ai && window.__belvoidCopilot && window.__belvoidByok, null, { timeout: 30000 });
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.walletClient.getBearerToken = async () => "tok_test";
    d.walletClient.refreshWallet = async () => {};
    // Pin the test wallet: when the real Firebase SDK loads (CI can reach it), its signed-out
    // listener would otherwise reset the balance to empty in the middle of the test.
    const pinned = Object.assign({}, d.walletClient.wallet, { balance: 120 });
    Object.defineProperty(d.walletClient, "wallet", { configurable: true, get: () => pinned, set: (v) => { Object.assign(pinned, v || {}, { balance: pinned.balance }); } });
    localStorage.removeItem("belvoid_byok_v1");
    localStorage.removeItem("belvoid_byok_spend_v1");
    localStorage.removeItem("belvoid_byok_brain_v1");
    document.querySelector(".bv-welcome-backdrop, .bv-welcome")?.remove();
    document.body.classList.remove("bv-welcome-open");
    document.querySelectorAll(".bv-modal-backdrop").forEach((m) => m.remove());
    d.applyUiMode?.("pro");
  });

  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await chooser.setFiles(path.join(MEDIA, "talk.mp4"));
  await page.waitForFunction(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const m = [...d.state.mediaPool.values()][0];
    return d.store.edl.videoClips.length > 0 && m && m.durationSec > 11;
  }, null, { timeout: 20000 });
  const total0 = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.getTotalDuration());
  const undo0 = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.undoStack.length);

  // 1. Open Copilot: "thinks with" menu offers Belvoid credits and the setup entry.
  await page.click(".edit-zone-timeline");
  await page.keyboard.press("Control+j");
  await page.waitForSelector(".bv-cp.open");
  const opts = await page.$$eval('[data-cp="engine"] option', (o) => o.map((x) => x.textContent));
  ok("Copilot has a 'thinks with' menu (credits + Your own AI)", opts[0] === "Belvoid credits" && opts.includes("Your own AI…"), opts.join(" | "));

  // 2. Open the window from the menu. No pass yet.
  await page.selectOption('[data-cp="engine"]', "__setup");
  await page.waitForSelector(".bv-byok");
  await page.waitForFunction(() => /Free/.test(document.querySelector("[data-byok-pass] .pill")?.textContent || ""));
  const passText = await page.textContent("[data-byok-pass]");
  ok("window shows the plans (₹150 / ₹200 for 3 months, ₹1,500 Lifetime)", /₹150/.test(passText) && /₹200/.test(passText) && /₹1,500/.test(passText) && /3 months/.test(passText));
  ok("OpenRouter is first and marked Recommended", (await page.$$eval(".prov", (p) => p.map((x) => x.dataset.prov))).join() === "openrouter,anthropic,gemini" && (await page.isVisible('.prov[data-prov="openrouter"] .rec')));

  // 3. Connect OpenRouter (sign-in flow is the app's job) and save a Gemini key.
  await page.fill("[data-byok-limit]", "7");
  await page.click('[data-byok="connect"]');
  await page.waitForSelector('.prov[data-prov="openrouter"] .pill.ok');
  const conn = await page.evaluate(() => window.__byokLog);
  ok("Connect with OpenRouter passes the spend limit and shows only a hint", conn.connects === 1 && conn.limit === 7 && /sk-or-…abcd/.test(await page.textContent('.prov[data-prov="openrouter"]')));
  await page.fill('[data-byok-key="gemini"]', "short");
  await page.click('[data-byok="save"][data-p="gemini"]');
  await page.waitForSelector('[data-byok-msg="gemini"].err');
  ok("a bad key is refused in plain words", /Gemini API key/.test(await page.textContent('[data-byok-msg="gemini"]')));
  await page.fill('[data-byok-key="gemini"]', "AIzaSyRobotRobotRobotRobotRobot1234");
  await page.click('[data-byok="save"][data-p="gemini"]');
  await page.waitForSelector('.prov[data-prov="gemini"] .pill.ok');
  const html = await page.content();
  ok("saved keys never appear on the page", !html.includes("AIzaSyRobotRobot") && !html.includes("robotkey"));
  await page.click('[data-byok="test"][data-p="openrouter"]');
  await page.waitForSelector('[data-byok-msg="openrouter"].ok');
  ok("Test connection reports the OpenRouter limit", /Limit \$5/.test(await page.textContent('[data-byok-msg="openrouter"]')));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "1-your-own-ai-window.png") });
  await page.click(".bv-byok-modal [data-close]");

  // 4. Without a plan, asking with "My OpenRouter" explains and offers the window; our Copilot server is not used.
  await page.selectOption('[data-cp="engine"]', "openrouter");
  await page.fill('[data-cp="input"]', "Clean up my video: remove the pauses and add captions");
  await page.click('[data-cp="send"]');
  await page.waitForSelector('.bv-cp-card [data-cp="own-ai"]');
  const warnText = await page.textContent(".bv-cp-warn");
  ok("no pass: plain message with a button to the window", /needs the (Your own AI plan|₹200 plan)/.test(warnText), warnText.slice(0, 140));
  await page.click('.bv-cp-card [data-cp="again"]');

  // 5. Pass bought on the site -> check again -> the estimate shows 0 credits and a ₹ range.
  passActive = true;
  await page.evaluate(() => window.__belvoidByok.refreshPass({ force: true }));
  await page.fill('[data-cp="input"]', "Clean up my video: remove the pauses and add captions");
  await page.waitForFunction(() => /0 credits/.test(document.querySelector('[data-cp="est"]')?.textContent || ""));
  const est = await page.textContent('[data-cp="est"]');
  ok("price says 0 credits and a ₹ range on your OpenRouter account", /0 credits/.test(est) && /₹\d/.test(est) && /OpenRouter/.test(est), est.trim());
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "2-ask-with-own-ai.png") });

  // 6. Run: look tools run in the app, plan from the user's AI, same preview + Apply.
  await page.click('[data-cp="send"]');
  await page.waitForSelector('[data-cp-card="plan"]', { timeout: 30000 });
  const log = await page.evaluate(() => window.__byokLog);
  ok("the run went to the user's own AI, not to Belvoid's Copilot server", log.calls.length === 2 && log.calls.every((c) => c.provider === "openrouter" && c.model === "anthropic/claude-sonnet-5.5") && server.copilotRuns === 0);
  ok("tool results from the real project went back to the AI", /silences/.test(JSON.stringify(log.calls[1].lastMsg)));
  ok("nothing changed before Apply", Math.abs((await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.getTotalDuration())) - total0) < 0.01);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "3-plan-from-own-ai.png") });
  await page.click('.bv-cp-card [data-cp="apply"]');
  await page.waitForSelector('[data-cp-card="applied"]');
  const after = await page.evaluate(() => ({ total: window.__TAXTRON_DESKTOP__.store.getTotalDuration(), undo: window.__TAXTRON_DESKTOP__.store.undoStack.length, bal: window.__TAXTRON_DESKTOP__.walletClient.wallet.balance }));
  ok("Apply is one Undo step and no credits were spent", after.undo === undo0 + 1 && after.total < total0 - 1 && after.bal === 120, `${after.total.toFixed(2)} s, balance ${after.bal}`);
  const spent = await page.evaluate(() => window.__belvoidByok.spend.get());
  ok("this month's spend counts OpenRouter's reported cost", spent.runs === 1 && Math.abs(spent.inr - 0.042 * 88) < 0.05, `₹${spent.inr}`);
  await page.click(".edit-zone-timeline");
  await page.keyboard.press("Control+z");
  ok("one Ctrl+Z undoes it", Math.abs((await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.getTotalDuration())) - total0) < 0.01);

  // 7. Spend guard: a low monthly limit stops the next run before any call.
  await page.evaluate(() => {
    const p = JSON.parse(localStorage.getItem("belvoid_byok_v1"));
    window.__belvoidByok.setEngine("openrouter");
    localStorage.setItem("belvoid_byok_v1", JSON.stringify({ ...p, engine: "openrouter", monthlyLimitInr: 2 }));
  });
  await page.reload();
  await page.waitForFunction(() => window.__belvoidCopilot && window.__belvoidByok);
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.walletClient.getBearerToken = async () => "tok_test";
    document.querySelectorAll(".bv-modal-backdrop, .bv-welcome-backdrop").forEach((m) => m.remove());
  });
  const callsBefore = await page.evaluate(() => window.__byokLog.calls.length);
  await page.evaluate(() => window.__belvoidByok.refreshKeys());
  await page.evaluate(() => window.__belvoidCopilot.open({ focus: false }));
  const [ch2] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await ch2.setFiles(path.join(MEDIA, "talk.mp4"));
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips.length > 0, null, { timeout: 20000 });
  await page.evaluate(() => window.__belvoidCopilot.send("Remove the pauses"));
  await page.waitForSelector(".bv-cp-warn", { timeout: 10000 });
  const guard = await page.textContent(".bv-cp-warn");
  ok("spend guard stops a run over the monthly limit, before any AI call", /monthly limit of ₹2/.test(guard) && (await page.evaluate(() => window.__byokLog.calls.length)) === callsBefore, guard.trim());
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "4-spend-guard.png") });

  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
