#!/usr/bin/env node
// Belvoid Proof robot: records with Chromium's fake camera, seals, opens the verified link and
// checks it like a stranger would, then tries to cheat (altered file, altered upload, altered
// signed details) and makes sure every cheat is caught. Runs the real /api/proof code in-process
// with an in-memory Firestore, Auth and file store.
//
//   node tests/smoke/web-proof.cjs          SHOTS=/some/folder node tests/smoke/web-proof.cjs
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const { chromium, devices } = require("playwright");
const { serveRepo, ROOT } = require("./lib/serve-repo.cjs");

const SHOTS = process.env.SHOTS || "";
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const results = [];
const ok = (name, pass, detail = "") => {
  results.push({ name, ok: Boolean(pass) });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

/* ---------- a fake Firebase SDK served in place of www.gstatic.com ---------- */
const SDK = fs.mkdtempSync(path.join(os.tmpdir(), "proof-sdk-"));
fs.writeFileSync(path.join(SDK, "firebase-app.js"), `
const apps = [];
export function initializeApp(cfg) { const a = { name: "[DEFAULT]", options: cfg }; apps.push(a); return a; }
export function getApps() { return apps; }
export function getApp() { return apps[0]; }
`);
fs.writeFileSync(path.join(SDK, "firebase-auth.js"), `
const S = (globalThis.__fakeAuth = globalThis.__fakeAuth || { user: null, subs: [] });
const user = () => ({ uid: "userA", displayName: "Robot Tester", email: "robot@gmail.com", getIdToken: async () => "tok-a" });
export function getAuth() { return { get currentUser() { return S.user; } }; }
export class GoogleAuthProvider { setCustomParameters() {} }
export function onAuthStateChanged(_a, cb) { S.subs.push(cb); setTimeout(() => cb(S.user), 0); return () => {}; }
function emit() { for (const cb of S.subs) cb(S.user); }
export async function signInWithPopup() { S.user = user(); emit(); return { user: S.user }; }
export async function signInWithRedirect() { S.user = user(); emit(); }
export async function signOut() { S.user = null; emit(); }
if (localStorage.getItem("fakeSignedIn") === "1") S.user = user();
`);
process.env.FIREBASE_SDK_DIR = SDK;

(async () => {
  const { handleProof } = await import(path.join(ROOT, "api/_lib/proof.js"));
  const { fakeDb, fakeAuth, fakeStorage, fakeReqRes } = await import(path.join(ROOT, "tests/lib/proof-fakes.mjs"));
  const db = fakeDb();
  const auth = fakeAuth({ "tok-a": "userA" });
  const storage = fakeStorage("http://store.localhost");
  const env = { PROOF_SIGNING_KEY: crypto.randomBytes(32).toString("base64") };
  let tamperNextUpload = false;
  let tamperView = false;

  async function apiStub(route, u) {
    if (!u.pathname.startsWith("/api/proof")) return route.fulfill({ status: 503, body: "{}" });
    const r = route.request();
    const h = r.headers();
    let body;
    try {
      body = r.postData() ? JSON.parse(r.postData()) : undefined;
    } catch {
      body = undefined;
    }
    const { req, res } = fakeReqRes({
      method: r.method(),
      query: Object.fromEntries(u.searchParams),
      body,
      headers: { authorization: h.authorization || "", origin: h.origin || "", "user-agent": h["user-agent"] || "", "x-vercel-ip-country": "IN", "x-vercel-ip-city": "Bhilai" },
      deps: { _adminDb: db, _adminAuth: auth, _proofStorage: storage, _skipRateLimit: true }
    });
    await handleProof(req, res, { env });
    let out = res.body;
    if (tamperView && u.searchParams.get("action") === "view" && out && out.payload) out = { ...out, payload: { ...out.payload, durationSec: out.payload.durationSec + 30 } };
    return route.fulfill({ status: res.statusCode, contentType: "application/json", body: JSON.stringify(out ?? {}) });
  }

  const CORS = { "access-control-allow-origin": "*", "access-control-allow-methods": "PUT, GET, HEAD, OPTIONS", "access-control-allow-headers": "content-type" };
  async function storeRoute(route) {
    const r = route.request();
    const u = new URL(r.url());
    if (r.method() === "OPTIONS") return route.fulfill({ status: 204, headers: CORS });
    const key = decodeURIComponent(u.pathname.replace(/^\/(upload|file)\//, ""));
    if (r.method() === "PUT" && u.pathname.startsWith("/upload/")) {
      const buf = Buffer.from(r.postDataBuffer() || []);
      if (tamperNextUpload) {
        buf[Math.floor(buf.length / 2)] ^= 0xff;
        tamperNextUpload = false;
      }
      storage.put(key, buf);
      return route.fulfill({ status: 200, headers: CORS, body: "" });
    }
    const b = storage.objects.get(key);
    if (!b) return route.fulfill({ status: 404, headers: CORS, body: "" });
    return route.fulfill({ status: 200, headers: { ...CORS, "content-type": "video/webm", "content-length": String(b.length) }, body: b });
  }

  const browser = await chromium.launch({ args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", "--autoplay-policy=no-user-gesture-required"] });

  async function newCtx(opts = {}) {
    const ctx = await browser.newContext({
      viewport: { width: 1360, height: 900 },
      deviceScaleFactor: SHOTS ? 2 : 1,
      permissions: ["camera", "microphone", "geolocation"],
      geolocation: { latitude: 21.19041, longitude: 81.28495, accuracy: 15 },
      acceptDownloads: true,
      ...opts
    });
    await serveRepo(ctx, { apiStub });
    await ctx.route("http://store.localhost/**", storeRoute);
    return ctx;
  }

  async function recordOnce(page, { seconds = 4, ticks = 2, scenario = "unboxing", title = "", geo = false } = {}) {
    await page.click(`.scenario-card:has(input[value="${scenario}"])`);
    if (title) await page.fill("#proofTitle", title);
    if (geo) await page.check("#wantGeo");
    await page.waitForTimeout(1700); // bot timing check: real people take longer than 1.5 s
    await page.click("#openCamBtn");
    await page.waitForFunction(() => document.documentElement.dataset.proofStep === "stepCamera", null, { timeout: 15000 });
    await page.waitForTimeout(600);
    await page.click("#recBtn");
    await page.waitForFunction(() => window.__proofState.recorder && window.__proofState.session, null, { timeout: 10000 });
    const items = await page.$$("#checkList button");
    for (let i = 0; i < Math.min(ticks, items.length); i++) {
      await page.waitForTimeout(700);
      await items[i].click();
    }
    await page.waitForTimeout(Math.max(500, seconds * 1000 - ticks * 700));
    await page.click("#recBtn");
    await page.waitForFunction(() => document.documentElement.dataset.proofStep === "stepReview", null, { timeout: 15000 });
    await page.waitForFunction(() => !document.querySelector("#sealBtn").disabled, null, { timeout: 15000 });
  }

  /* ================= 1. record, seal, share ================= */
  const ctx = await newCtx();
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  await page.goto("http://app.localhost/proof/");
  await page.waitForFunction(() => document.documentElement.dataset.proofReady === "1", null, { timeout: 15000 });
  ok("page loads: 5 scenarios, signed-out note, 3 free a month", (await page.$$(".scenario-card")).length === 5 && /3 of 3 free proofs/.test(await page.textContent("#quotaLine")) && !(await page.$eval("#signedOut", (e) => e.hidden)));
  ok("no gallery upload anywhere on the recorder", (await page.$$('#recorder input[type="file"]')).length === 0);
  await page.locator("button:has-text('Essential only')").click({ timeout: 3000 }).catch(() => {});
  await page.waitForTimeout(1300);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "1-proof-home.png") });
  await page.click("#openCamBtn");
  ok("asks to pick a scenario first", /Pick what you are recording/.test(await page.textContent("#proofMsg")));

  await page.click('.scenario-card:has(input[value="unboxing"])');
  await page.fill("#proofTitle", "Order 4021, phone from the shop");
  await page.check("#wantGeo");
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "2-proof-setup.png") });
  await page.waitForTimeout(1700);
  await page.click("#openCamBtn");
  await page.waitForFunction(() => document.documentElement.dataset.proofStep === "stepCamera", null, { timeout: 15000 });
  ok("Open camera signs in with Google first, then opens the camera", (await page.textContent("#whoName")).includes("Robot Tester"));
  await page.waitForTimeout(700);
  const preview = await page.evaluate(() => {
    const c = document.querySelector("#camCanvas");
    return { w: c.width, h: c.height };
  });
  ok("camera preview draws into the canvas", preview.w > 100 && preview.h > 100, `${preview.w}x${preview.h}`);
  await page.click("#recBtn");
  await page.waitForFunction(() => window.__proofState.recorder && window.__proofState.session, null, { timeout: 10000 });
  const code = await page.textContent("#codeBox b");
  ok("pressing record gets a fresh Belvoid code from the server", /^[A-Z0-9]{3}-[A-Z0-9]{3}$/.test(code), code);
  const items = await page.$$("#checkList button");
  ok("unboxing checklist has 7 items", items.length === 7);
  await page.waitForTimeout(900);
  await items[0].click();
  await page.waitForTimeout(900);
  await items[1].click();
  await page.waitForTimeout(1600);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "3-proof-recording.png") });
  await page.click("#recBtn");
  await page.waitForFunction(() => document.documentElement.dataset.proofStep === "stepReview", null, { timeout: 15000 });
  await page.waitForFunction(() => !document.querySelector("#sealBtn").disabled, null, { timeout: 15000 });
  const st = await page.evaluate(() => ({ stamp: window.__proofState.stamp, mime: window.__proofState.mime, size: window.__proofState.blob.size, dur: window.__proofState.durationSec, poster: Boolean(window.__proofState.poster) }));
  ok("recording made with the code drawn into the frames", st.stamp === "burned-in" && st.size > 10000 && st.dur >= 3, `${st.mime}, ${st.size} bytes, ${st.dur}s`);

  // The burned-in band really is in the recorded video: dark band with the gold line at the bottom.
  const band = await page.evaluate(async () => {
    const v = document.querySelector("#reviewVideo");
    await new Promise((r) => (v.readyState >= 2 ? r() : v.addEventListener("loadeddata", r, { once: true })));
    v.currentTime = 1.5;
    await new Promise((r) => v.addEventListener("seeked", r, { once: true }));
    const c = document.createElement("canvas");
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    const g = c.getContext("2d");
    g.drawImage(v, 0, 0);
    const bandH = Math.max(26, Math.round(c.height * 0.055));
    const dark = g.getImageData(Math.round(c.width * 0.8), c.height - Math.round(bandH * 0.15), 1, 1).data;
    let goldRow = false;
    for (let y = c.height - bandH - 2; y <= c.height - bandH + 3; y++) {
      const p = g.getImageData(Math.round(c.width * 0.5), y, 1, 1).data;
      if (p[0] > 150 && p[1] > 110 && p[1] < 200 && p[2] < 140) goldRow = true;
    }
    return { dark: Array.from(dark.slice(0, 3)), goldRow, w: c.width, h: c.height };
  });
  ok("the code band is inside the recorded video itself", band.goldRow && band.dark.every((x) => x < 60), JSON.stringify(band));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "4-proof-review.png") });

  await page.click("#sealBtn");
  await page.waitForFunction(() => document.documentElement.dataset.proofStep === "stepDone", null, { timeout: 20000 });
  const link = await page.textContent("#doneLink");
  ok("sealed: a verified link is shown", /^https:\/\/belvoid\.com\/proof\/v\/#p[a-z2-7]{20}\.[A-Za-z0-9_-]{22}$/.test(link), link);
  const id = link.split("#")[1].split(".")[0];
  const doc = db._store.get(`proofs/${id}`);
  const stored = storage.objects.get(doc.key);
  ok("server stored the exact bytes recorded (fingerprints equal)", stored && crypto.createHash("sha256").update(stored).digest("hex") === doc.payload.sha256 && doc.payload.sha256 === (await page.evaluate(() => window.__proofState.sha256)));
  ok("seal holds code, checklist, phone location, connection area, poster", doc.payload.code === code && doc.payload.checklist.length === 2 && doc.payload.location.device && doc.payload.location.device.lat === 21.19041 && doc.payload.location.network.city === "Bhilai" && Boolean(doc.poster), JSON.stringify(doc.payload.checklist));
  ok("title kept", doc.payload.title === "Order 4021, phone from the shop");
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "5-proof-sealed.png") });

  const [dl] = await Promise.all([page.waitForEvent("download"), page.click("#pdfBtn")]);
  const pdfPath = path.join(os.tmpdir(), `proof-${id}.pdf`);
  await dl.saveAs(pdfPath);
  const pdf = fs.readFileSync(pdfPath);
  let pdfText = "";
  try {
    pdfText = execFileSync("pdftotext", ["-layout", pdfPath, "-"]).toString();
  } catch {
    pdfText = pdf.toString("latin1");
  }
  ok("PDF report downloads with the code, fingerprint and honest limits", pdf.slice(0, 5).toString() === "%PDF-" && pdfText.includes(code) && pdfText.includes(doc.payload.sha256.slice(0, 40)) && /not a legal certificate/.test(pdfText), `${pdf.length} bytes`);
  if (SHOTS) fs.copyFileSync(pdfPath, path.join(SHOTS, "proof-report.pdf"));

  await page.waitForFunction(() => document.querySelectorAll("#mineList li").length === 1, null, { timeout: 10000 });
  ok("Your proofs lists it, 2 of 3 free left", /2 of 3 free proofs/.test(await page.textContent("#quotaLine")));
  ok("no page errors on the recorder", errors.length === 0, errors.join(" | "));

  /* ================= 2. the verified link, as a stranger ================= */
  const vctx = await newCtx({ permissions: [] });
  const v = await vctx.newPage();
  const verrors = [];
  v.on("pageerror", (e) => verrors.push(String(e.message || e)));
  const localLink = link.replace("https://belvoid.com", "http://app.localhost");
  await v.goto(localLink);
  await v.waitForFunction(() => document.documentElement.dataset.proofReady === "1", null, { timeout: 15000 });
  await v.locator("button:has-text('Essential only')").click({ timeout: 2000 }).catch(() => {});
  const verdictText = await v.textContent("#verdict");
  ok("verified page: signature checks out", (await v.evaluate(() => document.documentElement.dataset.verdict)) === "ok", verdictText.replace(/\s+/g, " ").slice(0, 110));
  ok("verified page shows code, times, checklist and location", (await v.textContent("#vFacts")).includes(code) && (await v.$$("#vChecklist button")).length === 2 && /21\.19041/.test(await v.textContent("#vFacts")));
  ok("honest limits shown on the link", /not a legal certificate/.test(await v.textContent("#notList")));
  await v.click("#checkStoredBtn");
  await v.waitForFunction(() => document.documentElement.dataset.fileCheck, null, { timeout: 15000 });
  ok("stored video re-checked in the browser: matches", (await v.evaluate(() => document.documentElement.dataset.fileCheck)) === "match");
  if (SHOTS) await v.screenshot({ path: path.join(SHOTS, "6-verified-link.png"), fullPage: true });

  // TAMPER TEST: one changed byte in a copy of the video must fail.
  const altered = Buffer.from(stored);
  altered[Math.floor(altered.length / 3)] ^= 0x01;
  await v.evaluate(() => delete document.documentElement.dataset.fileCheck);
  await v.setInputFiles("#fileInput", { name: "edited-copy.webm", mimeType: "video/webm", buffer: altered });
  await v.waitForFunction(() => document.documentElement.dataset.fileCheck, null, { timeout: 15000 });
  ok("TAMPER: a copy with one changed byte is reported as NOT matching", (await v.evaluate(() => document.documentElement.dataset.fileCheck)) === "mismatch" && /does NOT match/.test(await v.textContent("#checkResult")));
  if (SHOTS) await v.locator(".file-check").screenshot({ path: path.join(SHOTS, "7-tamper-caught.png") });
  await v.evaluate(() => delete document.documentElement.dataset.fileCheck);
  await v.setInputFiles("#fileInput", { name: "original.webm", mimeType: "video/webm", buffer: stored });
  await v.waitForFunction(() => document.documentElement.dataset.fileCheck, null, { timeout: 15000 });
  ok("the untouched original copy matches", (await v.evaluate(() => document.documentElement.dataset.fileCheck)) === "match");

  // TAMPER TEST: the signed details changed on the way (length +30 s) must fail the signature.
  tamperView = true;
  await v.reload();
  await v.waitForFunction(() => document.documentElement.dataset.proofReady === "1", null, { timeout: 15000 });
  ok("TAMPER: changed details fail the signature check", (await v.evaluate(() => document.documentElement.dataset.verdict)) === "bad" && /does not match/.test(await v.textContent("#verdict")));
  tamperView = false;
  await v.goto("http://app.localhost/proof/v/#pnotareallinkatall22.short");
  await v.waitForFunction(() => document.documentElement.dataset.proofReady === "1");
  ok("a broken link says so", /not complete/.test(await v.textContent("#verdict")));
  ok("no page errors on the verified page", verrors.length === 0, verrors.join(" | "));

  /* ================= 3. owner controls: link off, new link, delete ================= */
  const row = page.locator(`#mineList li[data-id="${id}"]`);
  await row.locator("button:has-text('Turn link off')").click();
  await page.waitForFunction(() => /link off/.test(document.querySelector("#mineList").textContent));
  await v.goto(localLink);
  await v.waitForFunction(() => document.documentElement.dataset.proofReady === "1");
  ok("turned-off link stops working", /turned this link off/.test(await v.textContent("#verdict")));
  await row.locator("button:has-text('New link')").click();
  await page.waitForFunction(() => /link on/.test(document.querySelector("#mineList").textContent));
  const newFrag = db._store.get(`proofs/${id}`).shareToken;
  await v.goto(`http://app.localhost/proof/v/#${id}.${newFrag}`);
  await v.waitForFunction(() => document.documentElement.dataset.proofReady === "1");
  ok("new link works", (await v.evaluate(() => document.documentElement.dataset.verdict)) === "ok");
  await v.goto(localLink);
  await v.waitForFunction(() => document.documentElement.dataset.proofReady === "1");
  ok("old link never comes back", /not valid/.test(await v.textContent("#verdict")));
  await row.locator("button:has-text('Delete')").click();
  ok("delete asks for a second tap (no pop-up)", /Tap again/.test(await row.textContent()));
  await row.locator("button:has-text('Tap again')").click();
  await page.waitForFunction(() => document.querySelectorAll("#mineList li").length === 0);
  ok("delete removes the video file and the record", !storage.objects.has(doc.key) && !db._store.has(`proofs/${id}`));

  /* ================= 4. cheating the upload, and limits ================= */
  await page.click("#anotherBtn");
  tamperNextUpload = true;
  await recordOnce(page, { seconds: 2, ticks: 0, scenario: "selling" });
  await page.click("#sealBtn");
  await page.waitForFunction(() => document.documentElement.dataset.proofStep === "stepReview" && !document.querySelector("#proofMsg").hidden, null, { timeout: 20000 });
  ok("TAMPER: a file changed during upload is refused, not sealed", /does not match the fingerprint/.test(await page.textContent("#proofMsg")));

  db._store.set("proof_usage/userA", { month: new Date().toISOString().slice(0, 7), started: 3, sealed: 3 });
  await page.click("#againBtn");
  await page.waitForFunction(() => document.documentElement.dataset.proofStep === "stepCamera", null, { timeout: 15000 });
  await page.waitForTimeout(500);
  await page.click("#recBtn");
  await page.waitForFunction(() => !document.querySelector("#proofMsg").hidden, null, { timeout: 10000 });
  ok("after 3 free proofs this month, recording is refused with a clear message", /used your 3 free proofs/.test(await page.textContent("#proofMsg")) && !(await page.evaluate(() => Boolean(window.__proofState.recorder))));
  db._store.delete("proof_usage/userA");
  await page.click("#cancelCamBtn");

  /* ================= 5. older browsers: no canvas recording, no recorder at all ================= */
  const fctx = await newCtx();
  await fctx.addInitScript(() => {
    localStorage.setItem("fakeSignedIn", "1");
    HTMLCanvasElement.prototype.captureStream = undefined;
    const orig = MediaRecorder.isTypeSupported.bind(MediaRecorder);
    MediaRecorder.isTypeSupported = (t) => (t.startsWith("video/mp4") ? false : orig(t));
  });
  const f = await fctx.newPage();
  await f.goto("http://app.localhost/proof/");
  await f.waitForFunction(() => document.documentElement.dataset.proofReady === "1");
  await recordOnce(f, { seconds: 2, ticks: 1, scenario: "move" });
  const fs1 = await f.evaluate(() => ({ stamp: window.__proofState.stamp, mime: window.__proofState.mime, code: document.querySelector("#codeBox").textContent }));
  await f.click("#sealBtn");
  await f.waitForFunction(() => document.documentElement.dataset.proofStep === "stepDone", null, { timeout: 20000 });
  ok("fallback (no canvas capture, WebM only, like older Android): plain camera, code shown to say aloud, still seals", fs1.stamp === "none" && /webm/.test(fs1.mime) && /Say this code/.test(fs1.code), fs1.mime);

  const nctx = await newCtx();
  await nctx.addInitScript(() => {
    delete window.MediaRecorder;
  });
  const n = await nctx.newPage();
  await n.goto("http://app.localhost/proof/");
  await n.waitForFunction(() => document.documentElement.dataset.proofReady === "1");
  await n.click('.scenario-card:has(input[value="rental"])');
  await n.click("#openCamBtn");
  ok("a browser that cannot record gets iPhone / Android advice", /iOS 14\.5/.test(await n.textContent("#proofMsg")));

  /* ================= 6. phone screens ================= */
  const pctx = await browser.newContext({ ...devices["Pixel 7"], permissions: ["camera", "microphone"] });
  await serveRepo(pctx, { apiStub });
  await pctx.route("http://store.localhost/**", storeRoute);
  await pctx.addInitScript(() => localStorage.setItem("fakeSignedIn", "1"));
  const ph = await pctx.newPage();
  await ph.goto("http://app.localhost/proof/");
  await ph.waitForFunction(() => document.documentElement.dataset.proofReady === "1");
  const overflow = await ph.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  ok("phone: no sideways scrolling", overflow <= 1, `${overflow}px`);
  if (SHOTS) {
    await ph.locator("#recorder").scrollIntoViewIfNeeded();
    await ph.screenshot({ path: path.join(SHOTS, "8-phone-setup.png") });
  }
  await recordOnce(ph, { seconds: 2, ticks: 1, scenario: "rental" });
  await ph.click("#sealBtn");
  await ph.waitForFunction(() => document.documentElement.dataset.proofStep === "stepDone", null, { timeout: 20000 });
  const phLink = (await ph.textContent("#doneLink")).replace("https://belvoid.com", "http://app.localhost");
  await ph.goto(phLink);
  await ph.waitForFunction(() => document.documentElement.dataset.proofReady === "1");
  ok("phone: record, seal and open the link", (await ph.evaluate(() => document.documentElement.dataset.verdict)) === "ok" && (await ph.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)) <= 1);
  if (SHOTS) await ph.screenshot({ path: path.join(SHOTS, "9-phone-verified.png"), fullPage: true });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} Proof robot checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
