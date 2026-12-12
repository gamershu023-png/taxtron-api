#!/usr/bin/env node
// Belvoid Studio (desktop UI in a browser) — Belvoid Library robot test.
// The /api/library calls are answered by the REAL server code (api/_lib/content-library.js) with an
// in-memory library, a fake wallet and a stand-in AI, so the whole loop is exercised:
// open Library -> starter items show -> search -> nothing found -> Make with AI (2 credits) -> item
// published to the shared library -> a second search finds it -> add sticker (animated .apng),
// lower third with your name, 3D object and a transition on the cut -> preview draws them ->
// offline still shows the built-in library -> project EDL + saved files rendered by the real
// belvoid-engine (desktop renderer) to an MP4, frames checked.
//
//   bash tests/smoke/make-media.sh && node tests/smoke/desktop-library.cjs
//   (ENGINE=cli/engine/target/release/belvoid-engine for the real render step; SHOTS=dir for screenshots)
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { chromium } = require("playwright");
const { serveRepo, ROOT } = require("./lib/serve-repo.cjs");

const MEDIA = process.env.SMOKE_MEDIA || path.join(__dirname, ".media");
const SHOTS = process.env.SHOTS || "";
const ENGINE = process.env.ENGINE || path.join(ROOT, "cli/engine/target/release/belvoid-engine");
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

const results = [];
const ok = (name, pass, detail = "") => {
  results.push({ name, ok: Boolean(pass) });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

// A stand-in for the AI: answers like Claude/Gemini would, with a Belvoid Asset Spec.
const AI_DESIGN = {
  spec: {
    kind: "sticker",
    title: "Purple wizard hat",
    tags: ["wizard", "magic", "hat", "purple"],
    w: 600,
    h: 600,
    dur: 3,
    layers: [
      { type: "poly", x: 0.5, y: 0.45, w: 0.6, h: 0.62, pts: [[0, -0.5], [0.5, 0.5], [-0.5, 0.5]], fill: { type: "linear", angle: 90, stops: [[0, "#a855f7"], [1, "#581c87"]] }, enter: "pop", enterDur: 0.5, loopFx: "wiggle", loopSpeed: 1 },
      { type: "ellipse", x: 0.5, y: 0.78, w: 0.9, h: 0.16, fill: "#3b0764", enter: "pop", enterDur: 0.5 },
      { type: "star", x: 0.42, y: 0.5, w: 0.14, h: 0.14, n: 5, inner: 0.45, fill: "#fde047", glow: 0.03, enter: "pop", enterDur: 0.4, delay: 0.2, loopFx: "blink", loopSpeed: 1.3 },
      { type: "star", x: 0.6, y: 0.33, w: 0.09, h: 0.09, n: 5, inner: 0.45, fill: "#fde047", enter: "pop", enterDur: 0.4, delay: 0.3 },
      { type: "particles", x: 0.5, y: 0.4, w: 0.9, h: 0.8, count: 24, psize: 0.012, motion: "twinkle", speed: 0.67, shape: "spark", colors: ["#ffffff", "#fde047"], seed: 4 }
    ]
  }
};

(async () => {
  const lib = await import(path.join(ROOT, "api/_lib/content-library.js"));
  const store = lib.memoryStore();
  const wallet = new Map([["users/tester/wallet/main", { balance: 50 }]]);
  const db = {
    doc: (p) => ({ path: p, get: async () => ({ exists: wallet.has(p), data: () => wallet.get(p) }) }),
    async runTransaction(fn) {
      const pending = [];
      const out = await fn({ get: async (r) => ({ exists: wallet.has(r.path), data: () => ({ ...wallet.get(r.path) }) }), set: (r, d, o) => pending.push([r, d, o]) });
      for (const [r, d, o] of pending) wallet.set(r.path, o?.merge ? { ...(wallet.get(r.path) || {}), ...d } : { ...d });
      return out;
    }
  };
  let aiCalls = 0;
  const genAI = {
    getGenerativeModel: () => ({
      generateContent: async () => {
        aiCalls++;
        return { response: { text: () => JSON.stringify(AI_DESIGN), candidates: [{ finishReason: "STOP" }], usageMetadata: {} } };
      }
    })
  };
  let offline = false;
  async function apiStub(route, u) {
    if (!u.pathname.endsWith("/api/library")) return route.fulfill({ status: 503, contentType: "application/json", body: "{}" });
    if (offline) return route.abort();
    const r = route.request();
    let body = {};
    try {
      body = JSON.parse(r.postData() || "{}");
    } catch {
      body = {};
    }
    const req = {
      method: r.method(),
      query: { mode: "library", ...Object.fromEntries(u.searchParams) },
      body,
      headers: { ...r.headers(), "x-real-ip": "1.2.3.4" },
      _adminAuth: { verifyIdToken: async () => ({ uid: "tester" }) },
      _adminDb: db,
      _libraryStore: store,
      _skipRateLimit: true,
      _genAI: genAI
    };
    const out = { status: 200, body: {} };
    const res = { setHeader() {}, status(c) { out.status = c; return this; }, json(d) { out.body = d; return this; }, end() { return this; } };
    process.env.GEMINI_API_KEY = "stub";
    await lib.handleLibrary(req, res);
    return route.fulfill({ status: out.status, contentType: "application/json", body: JSON.stringify(out.body) });
  }

  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await serveRepo(ctx, { apiStub });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  if (process.env.DEBUG) page.on("console", (m) => console.log("console:", m.text()));
  await page.goto("http://app.localhost/desktop/index.html");
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__?.library, null, { timeout: 30000 });
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    document.querySelector(".bv-welcome-backdrop, .bv-welcome")?.remove();
    document.body.classList.remove("bv-welcome-open");
    document.querySelectorAll(".bv-modal-backdrop").forEach((m) => m.remove());
    d.applyUiMode?.("pro");
    d.walletClient.getBearerToken = async () => "tok_tester";
    d.walletClient.refreshWallet = async () => {};
    const pinned = Object.assign({}, d.walletClient.wallet, { balance: 50 });
    Object.defineProperty(d.walletClient, "wallet", { configurable: true, get: () => pinned, set: (v) => Object.assign(pinned, v || {}) });
    localStorage.removeItem("belvoid_library_mine_v1");
  });
  const D = () => page.evaluate(() => window.__TAXTRON_DESKTOP__.store.edl);

  // A video with one cut (for the transition).
  const [ch] = await Promise.all([page.waitForEvent("filechooser"), page.click("#editImportBtn")]);
  await ch.setFiles([path.join(MEDIA, "talk.mp4")]);
  await page.waitForFunction(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const m = [...d.state.mediaPool.values()][0];
    return d.store.edl.videoClips.length > 0 && m && m.durationSec > 11 && m.durationProbed;
  }, null, { timeout: 20000 });
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    const c = d.store.edl.videoClips[0];
    d.store.bladeSplitClip(c.id, 6);
  });
  let e = await D();
  if (e.videoClips.filter((c) => c.track === "V1").length < 2) {
    await page.evaluate(() => {
      const d = window.__TAXTRON_DESKTOP__;
      d.state.playheadSec = 6;
      d.state.selectedItemId = d.store.edl.videoClips[0].id;
      d.registry?.run?.("edit.split");
    });
    e = await D();
  }
  ok("video has a cut", e.videoClips.filter((c) => c.track === "V1").length >= 2, `${e.videoClips.length} clips`);

  // ------------------------------------------------------------ Library tab
  await page.click('.dock-tab[data-dock="library"]');
  await page.waitForFunction(() => document.querySelectorAll("#dock-library .bv-lib-card").length > 10, null, { timeout: 10000 });
  const first = await page.evaluate(() => document.querySelectorAll("#dock-library .bv-lib-card").length);
  ok("Library tab is never empty (starter items from the cloud)", first >= 20, `${first} items`);
  const thumbInk = await page.evaluate(() => {
    const cv = document.querySelector("#dock-library .bv-lib-card canvas");
    const d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
    return n;
  });
  ok("thumbnails are drawn", thumbInk > 500, `${thumbInk} px`);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "1-library-tab.png") });

  await page.click('#dock-library [data-kind="object3d"]');
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__.library.items.length && window.__TAXTRON_DESKTOP__.library.items.every((i) => i.kind === "object3d"));
  ok("3D filter", true);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "2-library-3d.png") });
  await page.click('#dock-library [data-kind=""]');

  // ------------------------------------------------------------ search -> nothing -> Make with AI
  await page.fill('#dock-library [data-lib="q"]', "purple wizard hat");
  await page.press('#dock-library [data-lib="q"]', "Enter");
  await page.waitForSelector('#dock-library [data-lib="make"]', { timeout: 10000 });
  ok("no match shows Make with AI with the price", /2 credits/.test(await page.textContent('#dock-library [data-lib="make"]')));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "3-nothing-found-make.png") });
  await page.click('#dock-library [data-lib="make"]');
  await page.waitForSelector("#dock-library .bv-lib-fill", { timeout: 20000 });
  ok("AI designed it once", aiCalls === 1, `${aiCalls} AI calls`);
  ok("2 credits charged", wallet.get("users/tester/wallet/main").balance === 48, `balance ${wallet.get("users/tester/wallet/main").balance}`);
  ok("published to the shared library", store.m.size === 1 && [...store.m.values()][0].status === "live");
  await page.waitForTimeout(1300);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "4-ai-made-it.png") });

  // Another creator searching finds it (free, no AI call).
  const again = await page.evaluate(async () => {
    const r = await fetch("https://taxtron.in/api/library?action=search&q=wizard%20hat");
    return r.json();
  });
  ok("next creator finds it in search", again.items?.[0]?.title === "Purple wizard hat");
  const gen2 = await page.evaluate(async () => {
    const r = await fetch("https://taxtron.in/api/library?action=generate", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer tok_x" }, body: JSON.stringify({ prompt: "purple wizard hat" }) });
    return r.json();
  });
  ok("asking again is free (library hit, no AI)", gen2.hit === true && gen2.creditsCharged === 0 && aiCalls === 1);

  // ------------------------------------------------------------ add the AI sticker
  await page.evaluate(() => (window.__TAXTRON_DESKTOP__.state.playheadSec = 1));
  await page.click('#dock-library [data-lib="add"]');
  if (process.env.DEBUG) { await page.waitForTimeout(4000); console.log("toast:", await page.textContent("#studioToast")); }
  await page.waitForFunction(() => window.__TAXTRON_DESKTOP__.store.edl.videoClips.some((c) => c.libAsset?.title === "Purple wizard hat"), null, { timeout: 90000 });
  e = await D();
  const hat = e.videoClips.find((c) => c.libAsset?.title === "Purple wizard hat");
  ok("sticker on an overlay track with its spec", hat && /^V[2-6]$/.test(hat.track) && hat.libAsset.spec.layers.length === 5, `${hat?.track}`);
  const hatMedia = await page.evaluate((id) => {
    const m = window.__TAXTRON_DESKTOP__.state.mediaPool.get(id);
    return { name: m?.name, kind: m?.kind };
  }, hat.mediaId);
  ok("animated item saved as .apng picture", /\.apng$/.test(hatMedia.name) && hatMedia.kind === "image", hatMedia.name);

  // ------------------------------------------------------------ lower third with a name, 3D object, transition
  async function addFromLibrary(q, match, values = {}, playhead = 0) {
    await page.evaluate((t) => (window.__TAXTRON_DESKTOP__.state.playheadSec = t), playhead);
    await page.evaluate(({ q }) => window.__TAXTRON_DESKTOP__.library.search(q), { q });
    await page.waitForFunction((m) => window.__TAXTRON_DESKTOP__.library.items.some((i) => new RegExp(m, "i").test(i.id + " " + i.title)), match, { timeout: 10000 });
    return page.evaluate(
      async ({ match, values }) => {
        const L = window.__TAXTRON_DESKTOP__.library;
        const it = L.items.find((i) => new RegExp(match, "i").test(i.id + " " + i.title));
        const id = await L.addItem(it, values);
        return { id, title: it.title, kind: it.kind };
      },
      { match, values }
    );
  }
  const lt = await addFromLibrary("name lower third", "lower_third_glass", { name: "Riya Sharma", role: "Founder, Belvoid" }, 2);
  const cube = await addFromLibrary("3d cube", "object3d_cube", {}, 7);
  if (process.env.DEBUG) console.log("after cube", JSON.stringify((await D()).videoClips.map((c) => [c.track, c.timelineStartSec, c.startSec, c.endSec, c.libAsset?.title])));
  const tr = await addFromLibrary("glitch transition", "transition_glitch", {}, 5.5);
  if (process.env.DEBUG) console.log("after tr", JSON.stringify((await D()).videoClips.map((c) => [c.track, c.timelineStartSec, c.startSec, c.endSec, c.libAsset?.title])));
  e = await D();
  const ltClip = e.videoClips.find((c) => c.id === lt.id);
  ok("lower third keeps the typed name", ltClip?.libAsset?.values?.name === "Riya Sharma" && ltClip.posY > 0);
  const trClip = e.videoClips.find((c) => c.id === tr.id);
  const cut = e.videoClips.filter((c) => c.track === "V1").sort((a, b) => a.timelineStartSec - b.timelineStartSec)[1].timelineStartSec;
  ok("transition is centred on the cut", trClip && Math.abs(trClip.timelineStartSec + (trClip.endSec - trClip.startSec) / 2 - cut) < 0.05, `cut ${cut}`);
  const cubeClip = e.videoClips.find((c) => c.id === cube.id);
  ok("3D object added and not cut by later items", cubeClip && cubeClip.timelineStartSec === 7 && cubeClip.startSec === 0, JSON.stringify(cubeClip && [cubeClip.timelineStartSec, cubeClip.startSec, cubeClip.endSec]));

  // Preview draws the library frame live.
  const live = await page.evaluate((id) => {
    const d = window.__TAXTRON_DESKTOP__;
    const c = d.store.edl.videoClips.find((x) => x.id === id);
    const cv = globalThis.__belvoidLibraryFrame(c, 1.0, 640, 360);
    const px = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data;
    let n = 0;
    for (let i = 3; i < px.length; i += 4) if (px[i] > 10) n++;
    return { w: cv.width, n };
  }, lt.id);
  ok("preview draws the lower third from its spec", live.n > 2000, JSON.stringify(live));
  await page.evaluate(() => {
    const d = window.__TAXTRON_DESKTOP__;
    d.state.playheadSec = 2.9;
    d.renderPreviewNow?.();
  });
  await page.waitForTimeout(500);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "5-on-timeline-preview.png") });

  // ------------------------------------------------------------ Make on this PC (free) + offline
  offline = true;
  await page.evaluate(() => window.__TAXTRON_DESKTOP__.library.search("diwali"));
  await page.waitForFunction(() => /Offline/.test(document.querySelector("#dock-library")?.textContent || ""), null, { timeout: 15000 });
  const offCount = await page.evaluate(() => window.__TAXTRON_DESKTOP__.library.items.length);
  ok("offline: built-in library still shows", offCount > 0, `${offCount} items`);
  await page.evaluate(() => {
    const L = window.__TAXTRON_DESKTOP__.library;
    L.ui.makeOpen = true;
    L.search("");
  });
  await page.waitForSelector('#dock-library [data-lib="prompt"]');
  await page.fill('#dock-library [data-lib="prompt"]', 'Holi festival sticker "HAPPY HOLI"');
  await page.click('#dock-library [data-lib="local"]');
  // An earlier item's fill panel can still be open: wait for the new one, not just any panel.
  await page.waitForFunction(() => /HOLI/i.test(document.querySelector("#dock-library .bv-lib-fill b")?.textContent || ""), null, { timeout: 15000 }).catch(() => {});
  const localTitle = await page.textContent("#dock-library .bv-lib-fill b");
  ok("Make on this PC works offline, free", /HOLI/i.test(localTitle), localTitle);
  offline = false;

  // ------------------------------------------------------------ real render with the desktop renderer
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "bv-lib-render-"));
  const dump = await page.evaluate(async () => {
    const d = window.__TAXTRON_DESKTOP__;
    const out = { edl: JSON.parse(JSON.stringify(d.store.edl)), files: {} };
    for (const c of out.edl.videoClips) {
      const m = d.state.mediaPool.get(c.mediaId);
      if (!m) continue;
      if (c.libAsset) {
        const b = await (await fetch(m.playbackUrl)).arrayBuffer();
        let bin = "";
        const u8 = new Uint8Array(b);
        for (let i = 0; i < u8.length; i += 0x8000) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
        out.files[c.mediaId] = { name: m.name, b64: btoa(bin) };
      } else out.files[c.mediaId] = { name: m.name, video: true };
    }
    const ref = d.getAspectDimensions ? d.getAspectDimensions(d.store.edl.aspectRatio, 1080) : { width: 1080, height: 1920 };
    out.ref = ref;
    return out;
  });
  const edl = dump.edl;
  for (const c of edl.videoClips) {
    const f = dump.files[c.mediaId];
    if (!f) continue;
    if (f.video) c.sourcePath = path.join(MEDIA, "talk.mp4");
    else {
      const p = path.join(work, f.name);
      fs.writeFileSync(p, Buffer.from(f.b64, "base64"));
      c.sourcePath = p;
    }
  }
  for (const a of edl.audioClips || []) a.sourcePath = path.join(MEDIA, "talk.mp4");
  const W = 640;
  const H = Math.round((W * (dump.ref.height || 1920)) / (dump.ref.width || 1080) / 2) * 2;
  Object.assign(edl, { width: W, height: H, fps: 30, refWidth: dump.ref.width || 1080 });
  fs.writeFileSync(path.join(work, "edl.json"), JSON.stringify(edl));
  if (fs.existsSync(ENGINE)) {
    const outMp4 = path.join(work, "library-render.mp4");
    try {
      execFileSync(ENGINE, ["render", path.join(work, "edl.json"), outMp4, "--encoder", "libx264", "--quiet"], { stdio: ["ignore", "pipe", "pipe"] });
      ok("real desktop renderer exports the library items", fs.existsSync(outMp4) && fs.statSync(outMp4).size > 50000);
      const px = (t, x, y) => {
        const o = execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-ss", String(t), "-i", outMp4, "-frames:v", "1", "-vf", `crop=1:1:${x}:${y}`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]);
        return Array.from(o);
      };
      // Frames for the record
      const sheet = path.join(SHOTS || work, "6-exported-frames.png");
      execFileSync("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", outMp4, "-vf", "select='eq(n\\,48)+eq(n\\,75)+eq(n\\,180)+eq(n\\,270)',scale=320:-2,tile=4x1:padding=6:color=white", "-frames:v", "1", "-vsync", "vfr", sheet]);
      ok("exported frame sheet written", fs.existsSync(sheet), sheet);
      // Compare against the same video rendered without library items: the items must change the picture.
      const plain = JSON.parse(JSON.stringify(edl));
      plain.videoClips = plain.videoClips.filter((c) => !c.libAsset);
      fs.writeFileSync(path.join(work, "plain.json"), JSON.stringify(plain));
      const plainMp4 = path.join(work, "plain.mp4");
      execFileSync(ENGINE, ["render", path.join(work, "plain.json"), plainMp4, "--encoder", "libx264", "--quiet"], { stdio: ["ignore", "pipe", "pipe"] });
      const frameAt = (file, t) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-ss", String(t), "-i", file, "-frames:v", "1", "-vf", "scale=64:-2", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]);
      const diff = (t) => {
        const a = frameAt(outMp4, t);
        const b = frameAt(plainMp4, t);
        let n = 0;
        for (let i = 0; i < Math.min(a.length, b.length); i += 3) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 60) n++;
        return n;
      };
      const d = { hat: diff(2.0), cube: diff(9.0), transition: diff(6.0), none: diff(11.5) };
      ok("exported video shows the sticker, lower third, 3D cube and transition", d.hat > 40 && d.cube > 20 && d.transition > 200 && d.none < 15, JSON.stringify(d));
      if (SHOTS) fs.copyFileSync(outMp4, path.join(SHOTS, "library-render.mp4"));
    } catch (err) {
      ok("real desktop renderer exports the library items", false, String(err.stderr || err.message).slice(0, 400));
    }
  } else console.log(`(skip real render: ${ENGINE} not built; cargo build --release in cli/engine)`);

  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
