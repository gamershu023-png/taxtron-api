#!/usr/bin/env node
// Belvoid Studio (desktop UI in a browser) — Web media + Autopilot robot test with Playwright.
//  Web tab: search -> licence badges -> + Add a photo (lands on V2 with a credit) -> music on A3
//  under the voice -> paste a link (server check) -> Copy credits.
//  Autopilot: goal picker with the price first -> transcript -> plan in the Copilot panel with web
//  B-roll + music fetched -> preview starts by itself -> Apply = ONE Undo -> quality check with a
//  score -> Fix all on a broken project -> Export all button for multi-Shorts.
// The server (/api/media-search, /api/media-resolve, /api/transcribe) is faked with the real contract
// and "stock site" files are served from tests/smoke/.media.
//
//   bash tests/smoke/make-media.sh && node tests/smoke/desktop-autopilot.cjs
//   SHOTS=/some/folder node tests/smoke/desktop-autopilot.cjs   # also save screenshots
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

// talk.mp4: tone 0-3 s, 5-8 s, 9.5-12 s.
const SCRIPT = [
  ["So", 0.1, 0.3], ["today", 0.35, 0.7], ["three", 0.75, 1.0], ["money", 1.05, 1.4], ["tips.", 1.45, 1.9], ["um", 2.0, 2.3], ["Listen", 2.4, 2.9],
  ["First", 5.0, 5.3], ["drink", 5.35, 5.6], ["chai", 5.65, 6.0], ["at", 6.05, 6.2], ["home", 6.25, 6.6], ["not", 6.65, 6.9], ["cafes.", 6.95, 7.6],
  ["uh", 9.6, 9.9], ["Then", 10.0, 10.3], ["invest", 10.35, 10.8], ["gold.", 10.85, 11.5]
];

const seen = { searches: [], resolves: 0, transcribes: 0 };
const STOCK = "https://stock.example.test";
function stockResults(body) {
  const q = String(body.q || body.scene || "stuff");
  const photo = (i, attr) => ({
    id: `test-photo-${q}-${i}`, kind: "image", title: `${q} photo ${i}`, thumbUrl: `${STOCK}/web-photo.jpg?t=${i}`, downloadUrl: `${STOCK}/web-photo.jpg?d=${encodeURIComponent(q)}${i}`,
    width: 1080, height: 1920, source: attr ? "openverse" : "pexels", sourceLabel: attr ? "Openverse / flickr" : "Pexels", sourcePageUrl: `${STOCK}/page/${i}`, creator: `Maker ${i}`,
    license: attr ? { code: "by", name: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/", commercial: true, attributionRequired: true } : { code: "pexels", name: "Pexels License", commercial: true, attributionRequired: false },
    credit: attr ? `Photo by Maker ${i} on Openverse / flickr (CC BY 2.0)` : `Photo by Maker ${i} on Pexels`
  });
  if (body.kind === "audio") {
    return [{ id: `test-song-${q}`, kind: "audio", title: "Sunny Day", downloadUrl: `${STOCK}/web-song.mp3`, previewUrl: `${STOCK}/web-song.mp3`, durationSec: 40, source: "openverse", sourceLabel: "Openverse / jamendo", creator: "Kid Beats", license: { code: "by", name: "CC BY 3.0", url: "https://creativecommons.org/licenses/by/3.0/", attributionRequired: true }, credit: "Music by Kid Beats on Openverse / jamendo (CC BY 3.0)" }];
  }
  const out = [photo(1, true), photo(2, false), photo(3, false)];
  if (body.kind === "video" || body.kind === "all") {
    out.unshift({ id: `test-clip-${q}`, kind: "video", title: `${q} clip`, thumbUrl: `${STOCK}/web-photo.jpg`, previewUrl: `${STOCK}/web-clip.mp4`, downloadUrl: `${STOCK}/web-clip.mp4?q=${encodeURIComponent(q)}`, width: 720, height: 1280, durationSec: 5, source: "pexels", sourceLabel: "Pexels", creator: "Clip Maker", license: { code: "pexels", name: "Pexels License", attributionRequired: false }, credit: "Video by Clip Maker on Pexels" });
  }
  return out;
}

function apiStub(route, u) {
  const body = JSON.parse(route.request().postData() || "{}");
  const json = (status, obj) => route.fulfill({ status, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(obj) });
  if (u.pathname.endsWith("/transcribe")) {
    seen.transcribes += 1;
    const words = SCRIPT.filter(([, s]) => s < body.durationSec).map(([t, s, e]) => ({ t, s, e }));
    return json(200, { ok: true, words, language: "en", creditsCharged: 1 });
  }
  if (u.pathname.endsWith("/media-search")) {
    seen.searches.push(body);
    return json(200, { ok: true, q: body.q || "scene", kind: body.kind, results: stockResults(body), sources: { pexels: true, pixabay: false, openverse: true, wikimedia: true }, notices: [] });
  }
  if (u.pathname.endsWith("/media-resolve")) {
    seen.resolves += 1;
    if (!/^Bearer /.test(route.request().headers().authorization || "")) return json(401, { error: "Sign in to add pictures or videos from a link." });
    if (/10\.0\.0\.1|localhost/.test(body.url)) return json(422, { ok: false, error: "That link points to a private network address, so it was blocked for safety." });
    return json(200, { ok: true, url: `${STOCK}/web-photo.jpg?from=link`, kind: "image", pageUrl: body.url, pageTitle: "A news story" });
  }
  return json(503, {});
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await serveRepo(ctx, { apiStub });
  // "Stock site" CDN (added after serveRepo, so it wins)
  await ctx.route(`${STOCK}/**`, (route) => {
    const u = new URL(route.request().url());
    const f = path.join(MEDIA, path.basename(u.pathname));
    if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: "" });
    const type = { ".jpg": "image/jpeg", ".mp4": "video/mp4", ".mp3": "audio/mpeg" }[path.extname(f)] || "application/octet-stream";
    return route.fulfill({ status: 200, body: fs.readFileSync(f), headers: { "content-type": type, "access-control-allow-origin": "*" } });
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/desktop/index.html");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__?.ai && window.__belvoidCopilot && window.__belvoidWebMedia && window.__belvoidAutopilot, null, { timeout: 30000 });
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.walletClient.getBearerToken = async () => "tok_test";
    d.walletClient.refreshWallet = async () => {};
    // Pin the test wallet: when the real Firebase SDK loads (CI can reach it), its signed-out
    // listener would otherwise reset the balance to empty in the middle of the test.
    const pinned = Object.assign({}, d.walletClient.wallet, { balance: 120 });
    Object.defineProperty(d.walletClient, "wallet", { configurable: true, get: () => pinned, set: (v) => { Object.assign(pinned, v || {}, { balance: pinned.balance }); } });
    localStorage.removeItem("belvoid_autopilot_last");
    document.querySelector(".bv-welcome-backdrop, .bv-welcome")?.remove();
    document.body.classList.remove("bv-welcome-open");
    document.querySelectorAll(".bv-modal-backdrop").forEach((m) => m.remove());
    d.applyUiMode?.("pro");
  });
  const D = (fn, arg) => page.evaluate(fn, arg);

  ok("Autopilot button in the top bar", await page.isVisible("#bvAutopilotBtn"));
  ok("Web tab in the left dock", await page.isVisible('.dock-tab[data-dock="web"]'));

  // ---------------------------------------------------------------- import the talk
  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await chooser.setFiles(path.join(MEDIA, "talk.mp4"));
  await page.waitForFunction(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const m = [...d.state.mediaPool.values()][0];
    return d.store.edl.videoClips.length > 0 && m && m.durationSec > 11;
  }, null, { timeout: 20000 });

  // ---------------------------------------------------------------- Web tab
  await page.click('.dock-tab[data-dock="web"]');
  await page.fill('#dock-web [data-wm="q"]', "chai");
  await page.click('#dock-web [data-wm="go"]');
  await page.waitForSelector("#dock-web .bv-wm-card", { timeout: 10000 }).catch(async () => {
    // Slow CI: the tab may still have been loading its search code. Say what it showed, try once more.
    console.log("web tab said:", await page.textContent('#dock-web [data-wm="note"]').catch(() => "?"));
    await page.waitForFunction(() => window.BelvoidMediaFinder, null, { timeout: 10000 });
    await page.fill('#dock-web [data-wm="q"]', "chai");
    await page.click('#dock-web [data-wm="go"]');
    await page.waitForSelector("#dock-web .bv-wm-card", { timeout: 15000 });
  });
  const cards = await page.$$eval("#dock-web .bv-wm-card", (c) => c.length);
  const badges = await page.$$eval("#dock-web .bv-wm-lic", (b) => b.map((x) => x.textContent));
  ok("search shows results with plain licence badges", cards >= 3 && badges.includes("Free") && badges.includes("Credit"), `${cards} cards, ${badges.join(",")}`);
  ok("search sent the project's shape (portrait for 9:16) and no API key", seen.searches[0]?.orientation === (await D(() => (window.__TAXTRON_DESKTOP__.store.edl.aspectRatio === "16:9" ? "landscape" : "portrait"))) && !JSON.stringify(seen.searches[0]).includes("key"));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "1-web-media-search.png") });

  await D(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.state.playheadSec = 4;
  });
  await page.hover("#dock-web .bv-wm-card >> nth=0");
  await page.click('#dock-web [data-wm-add="0"]');
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips.some((c) => c.track !== "V1"), null, { timeout: 15000 });
  const added = await D(() => {
    const e = window.__TAXTRON_DESKTOP__.store.edl;
    const c = e.videoClips.find((x) => x.track !== "V1");
    return { track: c.track, at: c.timelineStartSec, dur: c.endSec - c.startSec, credits: (e.webCredits || []).length, credit: (e.webCredits || [])[0]?.credit };
  });
  ok("+ Add puts the photo on an overlay track at the playhead for 3 s", /^V[2-5]$/.test(added.track) && Math.abs(added.at - 4) < 0.1 && Math.abs(added.dur - 3) < 0.05, JSON.stringify(added));
  ok("the credit is kept on the project", added.credits === 1 && /Maker 1/.test(added.credit || ""), added.credit);

  await page.click('#dock-web [data-wm-kind="audio"]');
  await page.waitForSelector('#dock-web [data-wm-add="0"]', { timeout: 10000 });
  await page.click('#dock-web [data-wm-add="0"]');
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__.store.edl.audioClips.some((c) => c.track === "A3"), null, { timeout: 15000 });
  const music = await D(() => {
    const e = window.__TAXTRON_DESKTOP__.store.edl;
    const c = e.audioClips.find((x) => x.track === "A3");
    const v1End = Math.max(...e.videoClips.filter((x) => x.track === "V1").map((x) => x.timelineStartSec + (x.endSec - x.startSec) / (x.speed || 1)));
    return { gain: c.gainDb, len: c.endSec - c.startSec, total: v1End, duck: e.enableSidechainDucking };
  });
  ok("music goes on A3 under the voice, trimmed to the video, ducked", music.gain <= -15 && music.len <= music.total + 0.05 && music.duck, JSON.stringify(music));

  // Paste a link (browser mode: server checks it, private addresses refused)
  await page.fill('#dock-web [data-wm="link"]', "https://10.0.0.1/admin.png");
  await page.click('#dock-web [data-wm="link-go"]');
  await page.waitForTimeout(400);
  const toastBlocked = await page.textContent("#studioToast").catch(() => "");
  ok("a private-network link is refused with a plain reason", /private network/i.test(toastBlocked || ""), (toastBlocked || "").trim().slice(0, 90));
  const vBefore = await D(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips.length);
  await page.fill('#dock-web [data-wm="link"]', "https://news.example.org/story/123");
  await page.click('#dock-web [data-wm="link-go"]');
  await page.waitForFunction((n) => window.__TAXTRON_DESKTOP__.store.edl.videoClips.length > n, vBefore, { timeout: 15000 });
  ok("a web page link adds its main picture", seen.resolves >= 2);
  const copy = await D(() => window.__belvoidWebMedia.copyCredits());
  ok("Copy credits lists the items that need a credit", /^Credits:/.test(copy) && /Kid Beats/.test(copy) && /Maker 1/.test(copy), copy.split("\n").length + " lines");
  ok("rights note shown next to Paste a link", /permission/i.test(await page.textContent("#dock-web .bv-wm-link")));

  // reset the project to just the talk
  await D(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.store.commit((e) => {
      e.videoClips = e.videoClips.filter((c) => c.track === "V1");
      e.audioClips = e.audioClips.filter((c) => c.track !== "A3");
      e.webCredits = [];
      e.aspectRatio = "16:9";
    }, { reason: "test-reset" });
    d.syncProjectChrome?.();
  });

  // ---------------------------------------------------------------- Autopilot
  await page.click("#bvAutopilotBtn");
  await page.waitForSelector(".bv-ap-goal", { timeout: 5000 });
  const goals = await page.$$eval(".bv-ap-goal", (b) => b.map((x) => x.dataset.goal));
  ok("goal picker shows 5 goals", goals.join(",") === "short,reel,youtube,ad,festival", goals.join(","));
  await page.click('.bv-ap-goal[data-goal="short"]');
  const price = await page.textContent(".bv-ap-price");
  ok("price shown before anything is spent (transcript only)", /About 1 credit/.test(price) && /free/i.test(price), price.trim());
  await page.fill('[data-ap-f="topic"]', "3 money tips");
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "2-autopilot-goals.png") });
  const undo0 = await D(() => window.__TAXTRON_DESKTOP__.store.undoStack.length);
  const before = await D(() => JSON.stringify({ v: window.__TAXTRON_DESKTOP__.store.edl.videoClips.length, a: window.__TAXTRON_DESKTOP__.store.edl.aspectRatio }));
  await page.click(".bv-modal-actions .btn-primary");
  await page.waitForSelector('[data-cp-card="plan"]', { timeout: 30000 });
  await page.waitForFunction(() => document.body.classList.contains("bv-cp-previewing"), null, { timeout: 10000 }).catch(() => {});
  const plan = await D(() => {
    const cp = window.__belvoidCopilot;
    return { steps: cp.ui.plan.steps.map((s) => ({ op: s.op.op, mediaId: s.op.mediaId || "" })), previewing: Boolean(cp.preview), title: cp.ui.plan.title };
  });
  ok("transcript fetched once (1 credit)", seen.transcribes >= 1);
  ok("Autopilot plan opens in the Copilot panel", /Autopilot: YouTube Short/.test(plan.title) && plan.steps.length >= 8, `${plan.steps.length} steps: ${plan.steps.map((s) => s.op).join(",")}`);
  const media = plan.steps.filter((s) => ["add_broll", "add_music"].includes(s.op));
  ok("B-roll and music were found online and filled in before preview", media.length >= 2 && media.every((s) => s.mediaId), JSON.stringify(media));
  ok("preview started by itself (nothing applied yet)", plan.previewing && (await D(() => window.__TAXTRON_DESKTOP__.store.undoStack.length)) === undo0);
  if (SHOTS) {
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(SHOTS, "3-autopilot-plan-preview.png") });
  }
  await page.click('.bv-cp [data-cp="apply"]');
  await page.waitForSelector('[data-cp-card="applied"] [data-ap-report]', { timeout: 10000 });
  const after = await D(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const e = d.store.edl;
    return { aspect: e.aspectRatio, caps: e.captions.length, broll: e.videoClips.filter((c) => c.track !== "V1").length, music: e.audioClips.filter((c) => c.track === "A3").length, titles: (e.motionGraphics || []).length, lufs: e.targetLufs, yPct: e.captionStyle.yPct, undo: d.store.undoStack.length, credits: (e.webCredits || []).length };
  });
  ok("Apply: 9:16, captions, B-roll, music, hook title, -14 LUFS", after.aspect === "9:16" && after.caps > 0 && after.broll >= 1 && after.music === 1 && after.titles >= 1 && after.lufs === -14, JSON.stringify(after));
  ok("captions sit in the safe zone for Shorts", after.yPct <= 72 && after.yPct >= 15, String(after.yPct));
  ok("Apply is ONE undo step", after.undo === undo0 + 1, `${undo0} -> ${after.undo}`);
  const scoreText = await page.textContent('[data-ap-report] .bv-ap-score');
  ok("quality check shows a high score", parseInt(scoreText, 10) >= 85, scoreText);
  if (SHOTS) {
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(SHOTS, "4-autopilot-done-quality.png") });
  }
  await page.keyboard.press("Escape");
  await page.click("#timelineScroll, .timeline-area, body", { position: { x: 5, y: 5 } }).catch(() => {});
  await D(() => document.activeElement?.blur?.());
  await page.keyboard.press("Control+z");
  const undone = await D(() => JSON.stringify({ v: window.__TAXTRON_DESKTOP__.store.edl.videoClips.length, a: window.__TAXTRON_DESKTOP__.store.edl.aspectRatio }));
  ok("one Ctrl+Z takes the whole Autopilot edit back", undone === before, `${before} vs ${undone}`);

  // ---------------------------------------------------------------- quality check + Fix all on a raw project
  await D(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.store.commit((e) => {
      e.enableLoudnorm = false;
      e.targetLufs = -23;
      e.captionStyle.yPct = 92;
      e.captions = [{ id: "cx", startSec: 5, endSec: 5.2, text: "a very long caption that nobody can read in such a short time on a phone screen" }];
    }, { reason: "test-broken" });
    window.__belvoidAutopilot.run.goal = "short";
  });
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.registry?.run?.("quality.check") ?? window.__belvoidAutopilot.openCheck());
  await page.waitForSelector('[data-ap="check"] [data-ap-report]', { timeout: 5000 });
  const s1 = parseInt(await page.textContent('[data-ap="check"] .bv-ap-score'), 10);
  const issues = await page.$$eval('[data-ap="check"] .bv-ap-item.warn', (x) => x.length);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "5-quality-check-before-fix.png") });
  await page.click('[data-ap="check"] [data-ap-fix="all"]');
  await page.waitForTimeout(300);
  const s2 = parseInt(await page.textContent('[data-ap="check"] .bv-ap-score'), 10);
  const fixed = await D(() => {
    const e = window.__TAXTRON_DESKTOP__.store.edl;
    return { lufs: e.targetLufs, norm: e.enableLoudnorm, y: e.captionStyle.yPct, aspect: e.aspectRatio };
  });
  ok("quality check finds the problems in plain words", issues >= 3 && s1 < 70, `${issues} issues, score ${s1}`);
  ok("Fix all fixes them in one go", s2 > s1 && fixed.norm && fixed.lufs === -14 && fixed.y <= 72 && fixed.aspect === "9:16", `${s1} -> ${s2} ${JSON.stringify(fixed)}`);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "6-quality-check-after-fix.png") });
  await page.keyboard.press("Escape");

  // ---------------------------------------------------------------- Export all (multi-Shorts)
  await D(async () => {
    const cp = window.__belvoidCopilot;
    await cp.showPlan({ title: "Make 2 Shorts", steps: [{ id: "v", text: "Make 2 Shorts", op: { op: "make_variants", variants: [{ name: "Short 1", ranges: [[0, 6]] }, { name: "Short 2", ranges: [[5, 11.5]] }] } }] }, { request: "Make 2 shorts", source: "copilot" });
    cp.apply();
  });
  await page.waitForSelector('[data-cp="export-all"]', { timeout: 5000 });
  const exLabel = await page.textContent('[data-cp="export-all"]');
  ok("Export all button for the Shorts shelf", /Export all 2/.test(exLabel), exLabel.trim());
  await page.click('[data-cp="export-all"]');
  await page.waitForTimeout(300);
  const t = await page.textContent("#studioToast").catch(() => "");
  ok("Export all in the browser says it needs the PC app (renders need FFmpeg)", /needs the Belvoid Studio app/i.test(t || ""), (t || "").trim().slice(0, 80));

  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
