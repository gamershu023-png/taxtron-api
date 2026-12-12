#!/usr/bin/env node
// Library admin page (/library-admin/) robot. /api/library is answered by the REAL server code
// (api/_lib/content-library.js) with an in-memory library holding AI items that wait for review.
// Checks: someone who is not an admin sees the server's "only the admin" note; the admin sees the
// waiting list with previews and quality; Approve makes an item live (search finds it), Hide hides
// it, Make Pro / Delete work, "Approve all good ones" approves every item scoring 70+.
//   node tests/smoke/web-library-admin.cjs   (SHOTS=dir for screenshots)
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
  const C = globalThis.BelvoidContentCore; // loaded by content-library.js
  const store = lib.memoryStore();
  const prompts = [["Diwali sale sticker 50% OFF", "sticker"], ["subscribe lower third", "lower_third"], ["neon title LIVE NOW", "title"], ["gold arrow callout", "callout"], ["purple wave background", "background"]];
  const ids = [];
  for (let i = 0; i < prompts.length; i++) {
    const r = await lib.publishSpec(store, C.proceduralFromPrompt(prompts[i][0], prompts[i][1], i), { source: "ai", uid: "someone", provider: "claude", prompt: prompts[i][0], forceStatus: "pending" });
    ids.push(r.item.id);
  }
  // One weak item that must NOT be approved by "Approve all good ones".
  await store.update(ids[4], { quality: 40 });
  const ADMIN = lib.SITE_ADMIN_UID;

  async function apiStub(route, u) {
    if (!u.pathname.endsWith("/api/library")) return route.fulfill({ status: 503, contentType: "application/json", body: "{}" });
    const r = route.request();
    let body = {};
    try { body = JSON.parse(r.postData() || "{}"); } catch { body = {}; }
    const req = {
      method: r.method(), query: { mode: "library", ...Object.fromEntries(u.searchParams) }, body, headers: { ...r.headers() },
      _libraryStore: store, _skipRateLimit: true,
      _adminAuth: { verifyIdToken: async (t) => ({ uid: t === "admin-token" ? ADMIN : "not-admin" }) }
    };
    const out = { status: 200, body: {} };
    const res = { setHeader() {}, status(c) { out.status = c; return this; }, json(d) { out.body = d; return this; }, end() { return this; } };
    await lib.handleLibrary(req, res, { env: { LIBRARY_AUTO_PUBLISH: "false" } });
    return route.fulfill({ status: out.status, contentType: "application/json", body: JSON.stringify(out.body) });
  }

  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await ctx.addInitScript(() => { window.__LIBADMIN_NO_FIREBASE__ = true; });
  await serveRepo(ctx, { apiStub });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/library-admin/");
  await page.waitForFunction(() => window.BelvoidLibraryAdmin, null, { timeout: 15000 });
  ok("signed out: asks to sign in", /Sign in to look after the library/.test(await page.textContent("#app")));

  await page.evaluate(() => window.BelvoidLibraryAdmin.useToken(async () => "user-token", "user@example.com"));
  await page.waitForSelector(".note.err", { timeout: 10000 });
  ok("non-admin sees the server's 'only the admin' answer", /Only the Belvoid admin/.test(await page.textContent(".note.err")));

  await page.evaluate(() => window.BelvoidLibraryAdmin.useToken(async () => "admin-token", "admin"));
  await page.waitForFunction(() => document.querySelectorAll(".item").length === 5, null, { timeout: 10000 });
  ok("admin sees the 5 waiting AI items", true);
  ok("tab counts are right", /Waiting5/.test((await page.textContent(".tab.on")).replace(/\s/g, "")));
  const ink = await page.evaluate(() => {
    const cv = document.querySelector(".item canvas");
    const d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++;
    return n;
  });
  ok("previews are drawn", ink > 2000, `${ink} px`);
  ok("prompt and quality show on the card", /Diwali sale sticker/.test(await page.textContent(".grid")) && (await page.$(".pill.q-lo")) !== null);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "1-library-admin-waiting.png") });

  // Approve the first one, then it is in search for everyone.
  await page.click(`.item[data-id="${ids[0]}"] [data-a="live"]`);
  await page.waitForFunction((id) => !document.querySelector(`.item[data-id="${id}"]`), ids[0]);
  ok("Approve makes it live", (await store.get(ids[0])).status === "live");
  const found = (await lib.searchLibrary(store, { q: "diwali sale" })).some((d) => d.id === ids[0]);
  ok("approved item is found by everyone's search", found);

  await page.click(`.item[data-id="${ids[1]}"] [data-a="tier"]`);
  await page.waitForTimeout(300);
  ok("Make Pro sets the tier", (await store.get(ids[1])).tier === "pro");
  await page.click(`.item[data-id="${ids[2]}"] [data-a="hidden"]`);
  await page.waitForTimeout(300);
  ok("Hide hides it", (await store.get(ids[2])).status === "hidden");
  await page.click(`.item[data-id="${ids[3]}"] [data-a="delete"]`);
  ok("Delete asks first", (await store.get(ids[3])) !== null && /Sure/.test(await page.textContent(`.item[data-id="${ids[3]}"] [data-a="delete"]`)));
  await page.click(`.item[data-id="${ids[3]}"] [data-a="delete"]`);
  await page.waitForTimeout(300);
  ok("second click deletes", (await store.get(ids[3])) === null);

  // "Approve all good ones": ids[1] (good) goes live, ids[4] (score 40) stays waiting.
  await page.click("#approveGood");
  await page.waitForFunction(() => /Approved: /.test(document.getElementById("note")?.textContent || ""), null, { timeout: 10000 });
  ok("Approve all good ones skips the weak item", (await store.get(ids[1])).status === "live" && (await store.get(ids[4])).status === "pending");

  await page.click('[data-tab="hidden"]');
  await page.waitForFunction(() => document.querySelectorAll(".item").length === 1, null, { timeout: 10000 });
  await page.click('.item [data-a="pending"]');
  await page.waitForTimeout(300);
  ok("Back to waiting from Hidden", (await store.get(ids[2])).status === "pending");
  await page.click('[data-tab="live"]');
  await page.waitForFunction(() => document.querySelectorAll(".item").length === 2, null, { timeout: 10000 });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "2-library-admin-live.png") });
  ok("Live tab lists the approved items", true);
  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
