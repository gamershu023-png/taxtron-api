#!/usr/bin/env node
// Belvoid Studio Web Lite (/edit) end-to-end test with a real browser (Playwright Chromium).
//
// Uses the editor like a person: opens it on a laptop and a phone screen, imports a real
// MP4 and a browser-recorded WebM, checks the pauses are found, runs AI Auto-Direct, and
// exports the free 720p MP4. Also checks the main pages fit a phone screen.
//
//   node tests/smoke/web-studio.cjs                       # this working copy, AI reply from fixtures/
//   node tests/smoke/web-studio.cjs --live https://taxtron.in        # the live site, AI reply faked
//   node tests/smoke/web-studio.cjs --live https://taxtron.in --ai   # live site + one real AI call (about Rs 1)
//
// Needs: npm i -D playwright (or a global one), and tests/smoke/make-media.sh run first.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { serveRepo } = require("./lib/serve-repo.cjs");

const args = process.argv.slice(2);
const liveIdx = args.indexOf("--live");
const LIVE = liveIdx >= 0 ? (args[liveIdx + 1] || "https://taxtron.in").replace(/\/+$/, "") : "";
const REAL_AI = args.includes("--ai");
const BASE = LIVE || "http://app.localhost";
const MEDIA = process.env.SMOKE_MEDIA || path.join(__dirname, ".media");
const OUT = process.env.SMOKE_OUT || path.join(__dirname, ".out");
const FIXTURE = fs.readFileSync(path.join(__dirname, "fixtures/auto-edit-reply.json"), "utf8");
fs.mkdirSync(OUT, { recursive: true });

const results = [];
const ok = (name, pass, detail = "") => {
  results.push({ name, ok: Boolean(pass), detail: String(detail) });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

// AI answers: the fixture (a real reply recorded from the live API) with the clip id swapped in.
let lastAutoEditAuth = null;
async function fakeAutoEdit(route) {
  lastAutoEditAuth = route.request().headers()["authorization"] || "";
  const body = JSON.parse(route.request().postData() || "{}");
  const clipId = body.clipsManifest?.[0]?.clipId || "clip_1";
  return route.fulfill({ status: 200, contentType: "application/json", body: FIXTURE.replaceAll("__CLIP_ID__", clipId) });
}

async function prepareContext(browser, viewport) {
  const ctx = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    isMobile: Boolean(viewport.mobile),
    hasTouch: Boolean(viewport.mobile)
  });
  if (!LIVE) {
    await serveRepo(ctx, {
      apiStub: (route, u) =>
        u.pathname.endsWith("/auto-edit")
          ? fakeAutoEdit(route)
          : route.fulfill({ status: 503, contentType: "application/json", body: '{"error":"API not served in local test"}' })
    });
  } else if (!REAL_AI) {
    await ctx.route(/\/api\/auto-edit$/, fakeAutoEdit);
  }
  return ctx;
}

const text = (p) => p.evaluate(() => document.body.textContent.replace(/\s+/g, " "));
const dismissNotice = (p) =>
  p.evaluate(() => [...document.querySelectorAll("button")].find((b) => /I Understand/.test(b.textContent) && b.offsetParent)?.click());

async function webLiteFlow(browser, vp) {
  const tag = `[${vp.name}]`;
  const ctx = await prepareContext(browser, vp);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`${BASE}/edit`, { waitUntil: "load" });
  await page.waitForTimeout(3000);
  await dismissNotice(page);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  ok(`${tag} /edit opens and fits the screen`, overflow <= 2, `sideways overflow ${overflow}px`);
  const hidden = await page.evaluate(() => {
    const r = document.querySelector(".brand-logo")?.getBoundingClientRect();
    if (!r) return "no logo";
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return top && top.closest(".brand-link") ? "" : `covered by ${top?.className || top?.tagName}`;
  });
  ok(`${tag} logo visible in the top bar`, !hidden, hidden);

  await page.locator("#fileInput").setInputFiles(path.join(MEDIA, "talk.mp4"));
  await page.waitForFunction(() => /1 cuts •[^•]*•[^•]*•[^•]*• 12\.00s/.test(document.body.textContent), null, { timeout: 30000 }).catch(() => {});
  ok(`${tag} import a 12 s MP4`, /1 cuts •[^•]*•[^•]*•[^•]*• 12\.00s/.test(await text(page)));
  // On the live site the first visit runs a real speech analysis (Whisper + Gemini, up to 60 s)
  // before the cached answer is used, so give it time.
  await page.waitForFunction(() => /2 silence gaps/.test(document.body.textContent), null, { timeout: LIVE ? 75000 : 20000 }).catch(() => {});
  ok(`${tag} finds the 2 pauses`, /2 silence gaps/.test(await text(page)));

  if (vp.name === "laptop" && !LIVE) {
    // Credits pill: a guest sees the sign-in offer, not a balance, and the pill explains what costs credits.
    const pill = await page.evaluate(() => ({
      text: document.getElementById("creditsCountLabel")?.textContent || "",
      title: document.getElementById("creditsPillBtn")?.title || ""
    }));
    ok(`${tag} credits pill tells guests about sign-in and what is free`, /^Sign in: 30 free AI cr$/.test(pill.text) && /browser preview export are free/.test(pill.title), pill.text);
    // A signed-in user's AI Auto-Cut must carry their sign-in token, or the server runs it free
    // as a guest and the credits never go down (bug reported 2026-12-13).
    await page.evaluate(() => {
      const fb = (window.TaxtronFirebase = window.TaxtronFirebase || {});
      fb.getCurrentUser = () => ({ uid: "robot", getIdToken: async () => "robot-token" });
    });
  }
  lastAutoEditAuth = null;
  await page.evaluate(() => document.getElementById("autoEditBtn").click());
  await page.waitForFunction(() => /[2-9]\d* cuts • \d+ B-roll • [1-9]\d* captions/.test(document.body.textContent), null, { timeout: 150000 }).catch(() => {});
  const summary = (await text(page)).match(/\d+ cuts • \d+ B-roll • \d+ captions • \d+ FX • [\d.]+s/)?.[0] || "";
  ok(`${tag} AI Auto-Direct cuts and captions the clip`, /^([2-9]|\d\d+) cuts .* ([1-9]\d*) captions/.test(summary), summary || "no edit applied");
  await page.screenshot({ path: path.join(OUT, `web-${vp.name}-after-ai.png`) });
  if (vp.name === "laptop" && !LIVE) {
    ok(`${tag} signed-in AI Auto-Cut sends the sign-in token (so credits are charged)`, lastAutoEditAuth === "Bearer robot-token", lastAutoEditAuth || "no token sent");
  }

  // Ready-made template on top of the AI edit: fill in a word, apply, check the graphics.
  await page.evaluate(() => document.getElementById("tplLibOpenBtn")?.click());
  await page.locator('[data-tpl="shop-offer"]').click({ timeout: 10000 }).catch(() => {});
  await page.locator('[data-field="shop"]').fill("Robot Sweets", { timeout: 10000 }).catch(() => {});
  await page.locator(".tpl-use").click({ timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(800);
  const tplState = await page.evaluate(() => {
    const ov = window.BelvoidStudioBridge ? window.BelvoidStudioBridge.getOverlays() : [];
    return {
      titles: ov.map((o) => o.title),
      grade: document.getElementById("colorGradeSelect")?.value,
      prompt: (document.getElementById("directorPrompt")?.value || "").includes("Robot Sweets")
    };
  });
  ok(
    `${tag} ready-made template adds its text graphics`,
    tplState.titles.includes("NOW ONLY") && tplState.titles.includes("DM TO ORDER") && tplState.grade === "punchy_brand" && tplState.prompt,
    tplState.titles.join(", ")
  );
  await page.screenshot({ path: path.join(OUT, `web-${vp.name}-template.png`) });

  await page.evaluate(() => (document.getElementById("openExportBtn")?.offsetParent ? document.getElementById("openExportBtn").click() : document.querySelector('[data-sheet="export"]')?.click()));
  await page.waitForTimeout(800);
  await page.evaluate(() => document.getElementById("export720Btn").click());
  await page
    .waitForFunction(() => !document.getElementById("exportResultBox").classList.contains("hidden"), null, { timeout: 180000 })
    .catch(() => {});
  const ex = await page.evaluate(async () => {
    const a = document.getElementById("exportDownloadLink");
    const shown = !document.getElementById("exportResultBox").classList.contains("hidden");
    let size = 0;
    if (shown && a?.href) size = (await (await fetch(a.href)).blob()).size;
    return { shown, size, label: document.getElementById("exportProgressLabel")?.textContent || "" };
  });
  ok(`${tag} free 720p export makes an MP4`, ex.shown && ex.size > 50000, `${(ex.size / 1e6).toFixed(2)} MB, "${ex.label.trim()}"`);
  ok(`${tag} no crashes in the page`, errors.length === 0, errors.join(" | ").slice(0, 300));
  await ctx.close();
}

async function webmImport(browser) {
  // Screen recorders, WhatsApp Web and other browser recordings save WebM with no length in
  // the header. Record one in the page itself and import it.
  const ctx = await prepareContext(browser, { width: 1280, height: 800 });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/edit`, { waitUntil: "load" });
  await page.waitForTimeout(2000);
  await dismissNotice(page);
  const b64 = await page.evaluate(async () => {
    const c = document.createElement("canvas");
    c.width = 640;
    c.height = 360;
    const g = c.getContext("2d");
    const ac = new AudioContext();
    await ac.resume();
    const osc = ac.createOscillator();
    const dest = ac.createMediaStreamDestination();
    osc.connect(dest);
    osc.start();
    const stream = c.captureStream(30);
    stream.addTrack(dest.stream.getAudioTracks()[0]);
    const rec = new MediaRecorder(stream, { mimeType: "video/webm" });
    const chunks = [];
    rec.ondataavailable = (e) => chunks.push(e.data);
    const t0 = performance.now();
    const iv = setInterval(() => {
      g.fillStyle = `hsl(${((performance.now() - t0) / 25) % 360},60%,40%)`;
      g.fillRect(0, 0, 640, 360);
    }, 33);
    rec.start(250);
    await new Promise((r) => setTimeout(r, 5000));
    rec.stop();
    await new Promise((r) => (rec.onstop = r));
    clearInterval(iv);
    const bytes = new Uint8Array(await new Blob(chunks).arrayBuffer());
    let s = "";
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(s);
  });
  const file = path.join(OUT, "browser-recording.webm");
  fs.writeFileSync(file, Buffer.from(b64, "base64"));
  await page.locator("#fileInput").setInputFiles(file);
  await page.waitForFunction(() => /1 cuts •/.test(document.body.textContent), null, { timeout: 30000 }).catch(() => {});
  const s = (await text(page)).match(/\d+ cuts • [^•]*•[^•]*•[^•]*• [\d.]+s/)?.[0] || "not imported";
  const secs = Number(s.match(/([\d.]+)s$/)?.[1] || 0);
  ok("[desktop] import a browser-recorded WebM (no length in file)", secs > 3 && secs < 8, s);
  await ctx.close();
}

async function phonePages(browser) {
  const ctx = await prepareContext(browser, { width: 390, height: 844, mobile: true });
  for (const p of ["/", "/studio", "/updates", "/studio/auth", "/status"]) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(`${BASE}${p}`, { waitUntil: "load" }).catch((e) => ({ status: () => String(e) }));
    await page.waitForTimeout(1500);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth).catch(() => -1);
    ok(`[phone] ${p} opens and fits`, res?.status?.() === 200 && overflow >= 0 && overflow <= 2 && !errors.length,
      `HTTP ${res?.status?.()}, overflow ${overflow}px${errors.length ? `, errors: ${errors.join(" | ").slice(0, 200)}` : ""}`);
    await page.close();
  }
  await ctx.close();
}

(async () => {
  for (const m of ["talk.mp4"]) {
    if (!fs.existsSync(path.join(MEDIA, m))) {
      console.error(`Missing ${path.join(MEDIA, m)}. Run tests/smoke/make-media.sh first.`);
      process.exit(2);
    }
  }
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  try {
    await webLiteFlow(browser, { name: "laptop", width: 1440, height: 900 });
    await webLiteFlow(browser, { name: "phone", width: 360, height: 780, mobile: true });
    await webmImport(browser);
    await phonePages(browser);
  } finally {
    await browser.close();
  }
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${failed.length ? `${failed.length} of ${results.length} checks FAILED` : `All ${results.length} checks passed`} (${LIVE || "local working copy"}${LIVE && REAL_AI ? ", real AI" : ""})`);
  fs.writeFileSync(path.join(OUT, "web-results.json"), JSON.stringify(results, null, 2));
  if (process.env.GITHUB_STEP_SUMMARY) {
    const rows = results.map((r) => `| ${r.ok ? "✅" : "❌"} | ${r.name} | ${r.detail.replace(/\|/g, "/")} |`).join("\n");
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Web editor (${LIVE || "this commit"})\n\n| | Check | Detail |\n|---|---|---|\n${rows}\n\n`);
  }
  process.exit(failed.length ? 1 : 0);
})();
