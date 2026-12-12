#!/usr/bin/env node
// Belvoid Studio (desktop UI in a browser) — Copilot robot test with Playwright.
// Ask -> see the price -> live steps (the app runs the look tools the server asks for) -> plan ->
// preview (red removed in Before, gold added in After) -> save/export blocked while previewing ->
// untick a step -> Apply -> ONE Ctrl+Z undoes everything. The Copilot server is faked with the
// real contract (task "copilot", actions estimate/start/continue, signed state echoed back).
//
//   bash tests/smoke/make-media.sh && node tests/smoke/desktop-copilot.cjs
//   SHOTS=/some/folder node tests/smoke/desktop-copilot.cjs   # also save screenshots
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

// talk.mp4: tone 0-3 s, 5-8 s, 9.5-12 s. Fake words sit on the tone.
const SCRIPT = [
  ["Namaste", 0.1, 0.5], ["doston,", 0.55, 0.9], ["um", 1.0, 1.3], ["aaj", 1.4, 1.7], ["hum", 1.75, 2.0], ["baat", 2.35, 2.6], ["karenge.", 2.62, 2.95],
  ["Sabse", 5.0, 5.3], ["badi", 5.35, 5.7], ["galti", 5.75, 6.1], ["jo", 6.15, 6.3], ["log", 6.35, 6.6], ["karte", 6.65, 6.9], ["hain.", 6.95, 7.6],
  ["uh", 9.6, 9.9], ["Subscribe", 10.0, 10.6], ["zaroor", 10.65, 11.1], ["karna.", 11.15, 11.8]
];

const seen = { estimate: 0, start: null, continues: [], toolResults: {}, staleState: false };

function copilotStub(body) {
  if (body.action === "estimate") {
    seen.estimate += 1;
    const credits = { quick: 0, plan: 20, pro: 60 }[body.mode] ?? 20;
    return { ok: true, enabled: true, mode: body.mode, credits, free: body.mode === "plan", maxTurns: 8 };
  }
  if (body.action === "start") {
    seen.start = body;
    return {
      ok: true, status: "tool_calls", runId: body.runId, state: "st_1", turn: 1, turnsLeft: 7, credits: { charged: 0, balance: 120, free: true },
      calls: [
        { id: "c1", name: "get_project", input: {}, label: "Looking at your project" },
        { id: "c2", name: "get_transcript", input: {}, label: "Reading what is said" },
        { id: "c3", name: "find_silences", input: { minSec: 1 }, label: "Finding pauses" }
      ]
    };
  }
  if (body.action === "continue") {
    seen.continues.push(body);
    if (body.state !== "st_1" && body.state !== "st_2") seen.staleState = true;
    for (const r of body.results || []) seen.toolResults[r.id] = r;
    const sil = (seen.toolResults.c3?.output?.silences || []).filter((s) => s.endSec - s.startSec >= 1);
    return {
      ok: true, status: "plan", runId: body.runId, state: "st_2", turn: 2, turnsLeft: 6, credits: { charged: 0, balance: 120, free: true },
      plan: {
        title: body.reply ? "Clean up (kept the intro)" : "Clean up your talking head",
        summary: "Cut the long pauses and filler words, then add word-pop captions and a title.",
        steps: [
          ...sil.map((s, i) => ({ id: `cut${i}`, text: `Cut the pause at ${s.startSec.toFixed(1)} s`, reason: `${(s.endSec - s.startSec).toFixed(1)} s of silence`, op: { op: "cut_range", startSec: s.startSec + 0.15, endSec: s.endSec - 0.15 } })),
          { id: "fill", text: "Remove um and uh", reason: "Filler words slow the video down", op: { op: "remove_fillers" } },
          { id: "caps", text: "Add Creator Pop captions", reason: "Most people watch with the sound off", op: { op: "add_captions", style: "pop" } },
          { id: "title", text: 'Add the title "Sabse badi galti"', reason: "A hook in the first second", op: { op: "add_title", type: "intro", text: "Sabse badi galti", atSec: 0 } }
        ],
        warnings: []
      }
    };
  }
  return null;
}

function apiStub(route, u) {
  const body = JSON.parse(route.request().postData() || "{}");
  const json = (status, obj) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(obj) });
  if (u.pathname.endsWith("/transcribe")) {
    const words = SCRIPT.filter(([, s]) => s < body.durationSec).map(([t, s, e]) => ({ t, s, e }));
    return json(200, { ok: true, words, language: "hinglish", creditsCharged: 1 });
  }
  if (u.pathname.endsWith("/ai-assist") && body.task === "copilot") {
    const reply = copilotStub(body);
    if (reply) return json(200, reply);
  }
  return json(503, {});
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await serveRepo(ctx, { apiStub });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/desktop/index.html");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__?.ai && window.__belvoidCopilot, null, { timeout: 30000 });
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.walletClient.getBearerToken = async () => "tok_test";
    d.walletClient.refreshWallet = async () => {};
    // Pin the test wallet: when the real Firebase SDK loads (CI can reach it), its signed-out
    // listener would otherwise reset the balance to empty in the middle of the test.
    const pinned = Object.assign({}, d.walletClient.wallet, { balance: 120 });
    Object.defineProperty(d.walletClient, "wallet", { configurable: true, get: () => pinned, set: (v) => { Object.assign(pinned, v || {}, { balance: pinned.balance }); } });
    localStorage.removeItem("belvoid_copilot_first_plan_used");
    document.querySelector(".bv-welcome-backdrop, .bv-welcome")?.remove();
    document.body.classList.remove("bv-welcome-open");
    document.querySelectorAll(".bv-modal-backdrop").forEach((m) => m.remove());
    d.applyUiMode?.("pro");
  });

  ok("Copilot button in the top bar", await page.isVisible("#bvCopilotBtn"));

  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await chooser.setFiles(path.join(MEDIA, "talk.mp4"));
  await page.waitForFunction(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const m = [...d.state.mediaPool.values()][0];
    return d.store.edl.videoClips.length > 0 && m && m.durationSec > 11;
  }, null, { timeout: 20000 });
  const total0 = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.getTotalDuration());
  const undo0 = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.undoStack.length);

  // Ctrl+J opens the panel.
  await page.click(".edit-zone-timeline");
  await page.keyboard.press("Control+j");
  await page.waitForSelector(".bv-cp.open", { timeout: 5000 });
  ok("Ctrl+J opens Copilot with 4 recipe chips", (await page.$$eval(".bv-cp-chip", (b) => b.length)) === 4);

  await page.fill('[data-cp="input"]', "Clean up my video: remove pauses and filler words, add captions");
  await page.waitForFunction(() => /first plan is free/.test(document.querySelector('[data-cp="est"]')?.textContent || ""), null, { timeout: 5000 });
  const est = await page.textContent('[data-cp="est"]');
  ok("price shown before sending (first plan free + transcript minute)", /first plan is free/.test(est) && /1 to listen/.test(est) && seen.estimate > 0, est.trim());
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "1-ask.png") });

  // Typing in the box must not fire editor shortcuts (S = split, Space = play).
  const clipsBefore = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips.length);
  await page.click('[data-cp="input"]');
  await page.keyboard.type(" s");
  const clipsAfterTyping = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips.length);
  ok("typing in Copilot doesn't trigger editor shortcuts", clipsAfterTyping === clipsBefore);
  await page.fill('[data-cp="input"]', "Clean up my video: remove pauses and filler words, add captions");

  await page.click('[data-cp="send"]');
  await page.waitForSelector('[data-cp-card="plan"]', { timeout: 30000 }).catch(async (e) => {
    // Say why there is no plan (the panel's own words, page errors, what the fake server saw).
    const panel = await page.evaluate(() => (document.querySelector(".bv-cp")?.innerText || "").slice(-1500)).catch(() => "");
    console.log("Copilot panel says:\n" + panel);
    console.log("page errors:", errors.slice(0, 5));
    console.log("server saw:", JSON.stringify({ estimate: seen.estimate, start: Boolean(seen.start), continues: seen.continues.length, toolResults: Object.fromEntries(Object.entries(seen.toolResults).map(([k, v]) => [k, v.isError ? String(v.output).slice(0, 200) : "ok"])) }));
    throw e;
  });
  ok("server asked for look tools and got real results",
    seen.start?.project?.video?.length === 1 && seen.toolResults.c1?.output?.video?.length === 1 && seen.toolResults.c2?.output?.words === SCRIPT.length && (seen.toolResults.c3?.output?.silences || []).length >= 2,
    `transcript words ${seen.toolResults.c2?.output?.words}, pauses ${(seen.toolResults.c3?.output?.silences || []).length}`);
  ok("signed state echoed back on continue", seen.continues.length === 1 && !seen.staleState && seen.continues[0].runId === seen.start.runId);
  const nSteps = await page.$$eval(".bv-cp-plan li", (l) => l.length);
  ok("plan card shows numbered steps with reasons", nSteps >= 5 && (await page.$$eval(".bv-cp-why", (e) => e.length)) >= 5, `${nSteps} steps`);
  const unchanged = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.getTotalDuration());
  ok("nothing changed before Apply", Math.abs(unchanged - total0) < 0.01);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "2-plan.png") });

  // Preview: After view shows gold items, Before shows red stripes.
  await page.click('[data-cp="preview"]');
  await page.waitForSelector(".bv-cp-added", { timeout: 5000 });
  const prevState = await page.evaluate(() => ({ total: window.__TAXTRON_DESKTOP__.store.getTotalDuration(), gold: document.querySelectorAll(".bv-cp-added").length, bar: getComputedStyle(document.querySelector(".bv-cp-bar")).display }));
  ok("preview plays the edit with gold marks on new items", prevState.total < total0 - 2 && prevState.gold >= 3 && prevState.bar === "flex", `${prevState.total.toFixed(2)} s, ${prevState.gold} gold`);
  if (SHOTS) {
    await page.evaluate(() => {
      const d = window.__TAXTRON_DESKTOP__;
      d.state.playheadSec = 0.6;
      d.updatePlayheadUi?.();
      d.renderPreviewNow?.();
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(SHOTS, "3-preview-after-gold.png") });
  }
  await page.click('.bv-cp-card [data-cp="before"]');
  await page.waitForSelector(".track-lane .bv-cp-removed", { timeout: 5000 });
  const red = await page.evaluate(() => ({ n: document.querySelectorAll('.track-lane[data-track="V1"] .bv-cp-removed').length, total: window.__TAXTRON_DESKTOP__.store.getTotalDuration() }));
  ok("Before view shows removed parts as red stripes", red.n >= 3 && Math.abs(red.total - total0) < 0.01, `${red.n} red marks`);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "4-preview-before-red.png") });

  // Save / export are blocked while previewing (export never automatic, never of a preview).
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.registry?.run?.("export.video"));
  await page.keyboard.press("Control+e");
  await page.waitForTimeout(200);
  const exportOpen = await page.evaluate(() => Boolean(document.querySelector(".bv-modal-backdrop .bv-export, #bvExportModal.open, .bv-export-modal")));
  ok("export is blocked while previewing", !exportOpen);

  // Untick the title step: preview refreshes without it.
  await page.click('.bv-cp-card [data-cp="after"]');
  await page.uncheck('[data-step="title"]');
  await page.waitForTimeout(200);
  const noTitle = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl.motionGraphics.length);
  ok("unticking a step removes it from the preview", noTitle === 0);

  // Apply = one Undo step.
  await page.click('.bv-cp-card [data-cp="apply"]');
  await page.waitForSelector('[data-cp-card="applied"]', { timeout: 5000 });
  const applied = await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    return { total: d.store.getTotalDuration(), undo: d.store.undoStack.length, caps: d.store.edl.captions.length, words: d.ai.timelineWords().map((w) => w.t), previewing: document.body.classList.contains("bv-cp-previewing") };
  });
  ok("Apply puts the edit in as ONE undo step", applied.undo === undo0 + 1 && applied.caps > 0 && !applied.words.includes("um") && applied.total < total0 - 2 && !applied.previewing, `${applied.total.toFixed(2)} s, undo ${undo0}->${applied.undo}`);
  const tip = await page.textContent('[data-cp-card="applied"]');
  ok("after Apply: Ctrl+Z tip and a separate Export button", /Ctrl\+Z/.test(tip) && (await page.isVisible('[data-cp-card="applied"] [data-cp="export"]')));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "5-applied.png") });

  await page.click(".edit-zone-timeline");
  await page.keyboard.press("Control+z");
  await page.waitForTimeout(200);
  const undone = await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    return { total: d.store.getTotalDuration(), caps: d.store.edl.captions.length, words: d.ai.timelineWords().map((w) => w.t) };
  });
  ok("one Ctrl+Z undoes everything Copilot did", Math.abs(undone.total - total0) < 0.01 && undone.caps === 0 && undone.words.includes("um"), `${undone.total.toFixed(2)} s`);

  // Errors are plain: out of credits.
  await page.evaluate(() => {
    window.__TAXTRON_DESKTOP__.walletClient.wallet.balance = 2;
    localStorage.setItem("belvoid_copilot_first_plan_used", "1");
    window.__belvoidCopilot.ui.serverEstimate = {};
  });
  await page.click('[data-cp="again"]').catch(() => {});
  await page.selectOption('[data-cp="mode"]', "pro");
  await page.fill('[data-cp="input"]', "Make 3 Shorts with a story order");
  await page.click('[data-cp="send"]');
  await page.waitForSelector(".bv-cp-warn", { timeout: 5000 });
  const warn = await page.textContent(".bv-cp-warn");
  ok("not enough credits: plain message before any request", /needs about 60 credits and you have 2/.test(warn), warn.trim());

  // Recipe chips come from the shared recipe file (skills / CLI) when it is loaded, and a chip
  // sends its recipe brief so the server follows the recipe.
  const hasRecipes = await page.evaluate(() => Boolean(window.BelvoidRecipes?.copilotStart));
  if (hasRecipes) {
    await page.click('[data-cp="again"]').catch(() => {});
    await page.evaluate(() => {
      window.__TAXTRON_DESKTOP__.walletClient.wallet.balance = 120;
    });
    await page.selectOption('[data-cp="mode"]', "auto");
    const chipIds = await page.$$eval(".bv-cp-chip", (b) => b.map((x) => x.dataset.recipe));
    ok("chips come from the shared recipes", chipIds.join(",") === "shorts-pack,clean-talking-head,hinglish-captions,festival-offer", chipIds.join(","));
    seen.start = null;
    await page.click('.bv-cp-chip[data-recipe="clean-talking-head"]');
    await page.waitForSelector('[data-cp-card="plan"]', { timeout: 30000 });
    ok("a chip sends its recipe brief and mode", seen.start?.recipeId === "clean-talking-head" && seen.start.recipeBrief.length > 50 && seen.start.mode === "plan", `${seen.start?.recipeId} ${seen.start?.mode}`);
  }

  // Belvoid Library in Copilot: search_library (the app's own search) + add_sticker {libraryId}.
  {
    const found = await page.evaluate(async () => {
      const d = window.__TAXTRON_DESKTOP__;
      const items = await d.library.copilotSearch("name lower third", "lower_third");
      return items.map((i) => ({ id: i.id, kind: i.kind || i.spec.kind, pro: Boolean(i.spec.preview) }));
    });
    ok("Copilot's library search finds lower thirds (offline: built-in items)", found.length > 0 && found.every((i) => i.kind === "lower_third" && !i.pro), `${found.length} items`);
    await page.click('[data-cp="again"]').catch(() => {});
    await page.evaluate(async (libId) => {
      await window.__belvoidCopilot.showPlan({ title: "Name card", summary: "Add a lower third with your name.", steps: [{ id: "lt", text: "Add a name lower third", reason: "Say who you are", op: { op: "add_sticker", libraryId: libId, values: { name: "Aman Verma" }, atSec: 1 } }] }, { request: "add my name Aman Verma as a lower third" });
    }, found[0].id);
    await page.waitForSelector('[data-cp-card="plan"]', { timeout: 30000 });
    const chk = await page.evaluate(() => { const c = window.__belvoidCopilot.ui.check; const st = window.__belvoidCopilot.ui.plan.steps[0].op; return { ok: c.ok, mediaId: st.mediaId, scale: st.scale, posY: st.posY }; });
    ok("the Library step is drawn on this PC and sized like the Library tab does", chk.ok && chk.mediaId && chk.scale > 0 && chk.posY > 0, JSON.stringify(chk));
    await page.click('.bv-cp-card [data-cp="apply"]');
    await page.waitForTimeout(500);
    const clip = await page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips.find((c) => c.libAsset));
    ok("Apply puts the Library item on an overlay track with its spec (exact preview)", clip && clip.track !== "V1" && clip.libAsset.values.name === "Aman Verma" && Math.abs(clip.timelineStartSec - 1) < 0.05, clip ? `${clip.track} ${clip.timelineStartSec}` : "none");
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "copilot-library-lower-third.png") });
  }
  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
