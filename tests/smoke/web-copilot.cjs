#!/usr/bin/env node
// Web editor (/edit) — Copilot robot. ✦ Copilot button -> real AI price shown first -> ask ->
// the page answers the server's look tools from the web project -> plan shown (studio-only steps
// greyed, bad steps red) -> Apply changes the video in ONE Undo -> money errors point to /pricing.
// The Copilot server is faked (scripted replies in the real contract); the plan runs through the
// real shared Edit Ops engine in the page.
//   node tests/smoke/web-copilot.cjs   (SHOTS=dir for screenshots)
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { serveRepo } = require("./lib/serve-repo.cjs");

const SHOTS = process.env.SHOTS || "";
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const results = [];
const ok = (name, pass, detail = "") => {
  results.push({ name, ok: Boolean(pass) });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

const server = { calls: [], mode: "ok", toolResults: null, startBody: null };
const json = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });

async function apiStub(route, u) {
  if (!u.pathname.endsWith("/ai-assist")) return json(route, 503, {});
  const body = JSON.parse(route.request().postData() || "{}");
  if (body.task !== "copilot") return json(route, 503, {});
  server.calls.push({ action: body.action, auth: route.request().headers().authorization || "" });
  if (body.action === "estimate") {
    return json(route, 200, { ok: true, enabled: true, mode: body.mode, credits: body.mode === "quick" ? 0 : 20, free: false, balance: 30, billing: "credits", aiBalanceInr: null, realCost: { model: body.mode === "quick" ? "claude-haiku-5-5" : "claude-sonnet-5-5", inr: 1.4, lowInr: 0.84, highInr: 2.52, usd: 0.015 } });
  }
  if (server.mode === "broke") return json(route, 402, { ok: false, code: "INSUFFICIENT_CREDITS", required: 20, balance: 3, error: "Not enough credits" });
  if (body.action === "start") {
    server.startBody = body;
    return json(route, 200, { ok: true, status: "tool_calls", runId: body.runId, state: "signed-state-1", calls: [{ id: "t1", name: "get_transcript", input: {} }, { id: "t2", name: "find_silences", input: { minSec: 0.6 } }], credits: { charged: 20, runPrice: 20, providerCost: { inr: 0.4, usd: 0.004, model: "claude-sonnet-5-5" } } });
  }
  if (body.action === "continue" && !body.reply) {
    server.toolResults = body.results;
    const dur = Number(server.startBody?.project?.durationSec) || 10;
    return json(route, 200, {
      ok: true,
      status: "plan",
      runId: body.runId,
      state: "signed-state-2",
      plan: {
        title: "Tighter, with a hook",
        summary: "Cut a slow middle part, add a hook title, a cinematic look and music.",
        steps: [
          { id: "s1", text: "Cut the slow part", reason: "Nothing is said here", op: { op: "cut_range", startSec: Math.round(dur * 0.4 * 100) / 100, endSec: Math.round(dur * 0.55 * 100) / 100 } },
          { id: "s2", text: "Hook title at the start", op: { op: "add_title", type: "intro", text: "Watch till the end", atSec: 0.2, durationSec: 2 } },
          { id: "s3", text: "Cinematic look", op: { op: "set_look", lookId: "teal_orange" } },
          { id: "s4", text: "Lo-fi music under everything", op: { op: "add_music", query: "lofi" } },
          { id: "s5", text: "Delete a clip that isn't there", op: { op: "delete_clip", clipId: "nope" } }
        ]
      },
      credits: { charged: 0, runPrice: 20, providerCost: { inr: 1.21, usd: 0.013, model: "claude-sonnet-5-5" } }
    });
  }
  if (body.action === "continue" && body.reply) {
    return json(route, 200, { ok: true, status: "plan", runId: body.runId, state: "signed-state-3", plan: { title: "Only the title", steps: [{ id: "s1", text: "Hook title", op: { op: "add_title", type: "callout", text: "Changed plan", atSec: 0.5 } }] }, credits: { charged: 0, runPrice: 20, providerCost: { inr: 1.4, usd: 0.015, model: "claude-sonnet-5-5" } } });
  }
  return json(route, 400, { ok: false, error: "unexpected" });
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await serveRepo(ctx, { apiStub });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/edit/index.html");
  await page.waitForFunction(() => window.BelvoidStudioBridge && window.BelvoidCopilotWeb && window.BelvoidEditOps && window.BelvoidCopilotWebCore, null, { timeout: 30000 });
  await page.evaluate(() => {
    // Signed in (fake token); the real Firebase SDK is not needed for this robot.
    window.TaxtronFirebase = { ...(window.TaxtronFirebase || {}), getCurrentUser: () => ({ uid: "robot", getIdToken: async () => "robot-token" }) };
    document.querySelectorAll(".modal-backdrop, .welcome-modal").forEach((m) => m.remove());
    window.BelvoidStudioBridge.loadSample();
  });
  await page.waitForFunction(() => window.BelvoidStudioBridge.hasClips(), null, { timeout: 20000 });
  ok("✦ Copilot button in the top bar", (await page.$(".topbar-center #bvwCopilotBtn")) !== null);

  await page.click("#bvwCopilotBtn");
  await page.waitForSelector("#bvwCpPrice", { timeout: 10000 });
  const price = (await page.textContent("#bvwCpPrice")).trim();
  ok("real AI price shows first, then what you pay", /^Real AI price ≈ ₹0\.84–₹2\.5 per run on Claude Sonnet 5\.5\. You pay: 20 credits \(you have 30\)/.test(price) && /With an AI plan \(from ₹129 a quarter\)/.test(price), price.slice(0, 150));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "web-copilot-1-ask.png") });

  const before = await page.evaluate(() => ({ dur: window.BelvoidStudioBridge.getDuration(), ovs: window.BelvoidStudioBridge.getOverlays().length }));
  await page.fill("#bvwCpAskText", "Make it tighter with a hook and a cinematic look");
  await page.click("#bvwCpAsk");
  await page.waitForSelector("#bvwCpApply", { timeout: 20000 });
  ok("signed-in calls carry the token, and say they come from the web editor", server.calls.filter((c) => c.action !== "estimate").every((c) => c.auth === "Bearer robot-token") && server.startBody?.app === "web");
  ok("the project snapshot is the web project in Edit Ops shape", server.startBody?.project?.app === "web editor" && server.startBody.project.video.length > 0 && Math.abs(server.startBody.project.durationSec - before.dur) < 0.05, `${server.startBody?.project?.durationSec} vs ${before.dur}`);
  ok("look tools answered from the page (transcript + pauses)", Array.isArray(server.toolResults) && server.toolResults.length === 2 && server.toolResults.every((r) => r.output && !r.isError), JSON.stringify(server.toolResults).slice(0, 160));
  const steps = await page.$$eval("#bvwCopilot li", (lis) => lis.map((l) => ({ cls: l.className, text: l.textContent })));
  ok("music step greyed: needs Belvoid Studio on PC", steps.some((s) => s.cls === "pc" && /Lo-fi music/.test(s.text) && /Belvoid Studio on PC/.test(s.text)));
  ok("impossible step shown red with the reason", steps.some((s) => s.cls === "bad" && /isn't there/.test(s.text) && /Can't do/.test(s.text)));
  const summary = (await page.textContent("#bvwCpSummary")).trim();
  ok("preview says what will change before anything changes", /^Removes \d+\.\d s/.test(summary) && /adds 1 title/.test(summary) && /new colour look/.test(summary), summary);
  ok("nothing changed yet", (await page.evaluate(() => window.BelvoidStudioBridge.getDuration())) === before.dur);
  const cost = (await page.textContent("#bvwCpCost")).trim();
  ok("real cost of this run shown with the plan", /Real AI cost of this run: ₹1\.2/.test(cost), cost);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "web-copilot-2-plan.png") });

  await page.click("#bvwCpApply");
  await page.waitForFunction(() => /Undo/.test(document.getElementById("bvwCpStatus")?.textContent || ""), null, { timeout: 5000 });
  const after = await page.evaluate(() => ({ dur: window.BelvoidStudioBridge.getDuration(), ovs: window.BelvoidStudioBridge.getOverlays(), grade: document.getElementById("colorGradeSelect")?.value }));
  ok("applied: shorter video, hook title, cinematic look", after.dur < before.dur - 0.5 && after.ovs.some((o) => o.title === "Watch till the end" && o.type === "headline_wall") && after.grade === "cinema_teal", `${before.dur} -> ${after.dur}, ${after.grade}`);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "web-copilot-3-applied.png") });
  await page.click("#undoBtn");
  const undone = await page.evaluate(() => ({ dur: window.BelvoidStudioBridge.getDuration(), ovs: window.BelvoidStudioBridge.getOverlays().length }));
  ok("one Undo puts everything back", Math.abs(undone.dur - before.dur) < 0.01 && undone.ovs === before.ovs, JSON.stringify(undone));

  // Change the plan in the same run (no new charge).
  await page.click("#undoBtn").catch(() => {});
  await page.evaluate(() => window.BelvoidStudioBridge.seek(0));
  await page.click("#bvwCpAsk");
  await page.waitForSelector("#bvwCpApply", { timeout: 20000 });
  await page.fill("[data-k=revtext]", "only the title please");
  await page.click("[data-k=revise]");
  await page.waitForFunction(() => /Only the title/.test(document.getElementById("bvwCopilot")?.textContent || ""), null, { timeout: 10000 });
  ok("Change the plan continues the same run", server.calls.filter((c) => c.action === "start").length === 2 && server.calls[server.calls.length - 1].action === "continue");

  // Out of credits: the reason and the way out (₹150 plan) are shown.
  server.mode = "broke";
  await page.click("#bvwCpAsk");
  await page.waitForFunction(() => document.querySelector("#bvwCopilot .err"), null, { timeout: 10000 });
  const err = await page.textContent("#bvwCopilot .err");
  ok("out of credits: plain reason and the ₹150 at-cost plan", /needs 20 credits and you have 3/.test(err) && /₹150/.test(err) && (await page.$('#bvwCopilot a[href="/pricing"]')) !== null, err);

  // Ctrl+J toggles, phone size fits.
  await page.keyboard.press("Control+j");
  ok("Ctrl+J closes it", await page.evaluate(() => document.getElementById("bvwCopilot").hidden));
  await page.setViewportSize({ width: 390, height: 844 });
  ok("phone: ✦ button visible in the top bar", await page.isVisible("#bvwCopilotBtnPhone"));
  await page.click("#bvwCopilotBtnPhone");
  const box = await page.$eval("#bvwCopilot", (el) => { const r = el.getBoundingClientRect(); return { l: r.left, r: r.right, w: innerWidth }; });
  ok("fits a phone screen", box.l >= 0 && box.r <= box.w, JSON.stringify(box));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "web-copilot-4-phone.png") });

  ok("no page errors", errors.length === 0, errors.join(" | "));
  await browser.close();
  const passed = results.filter((r) => r.ok).length;
  console.log(`\n${passed}/${results.length} checks passed`);
  process.exit(passed === results.length ? 0 : 1);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
