// node tests/security.test.mjs — anti-abuse checks: verified sign-in only, run-id reuse, render callbacks,
// cloud-render input filtering, CORS, rate limits, admin gate, Pro AI images, legacy purchase recording.
import assert from "node:assert/strict";
import crypto from "node:crypto";

process.env.RAZORPAY_KEY_ID = "rzp_test_dummy";
process.env.RAZORPAY_KEY_SECRET = "test_secret";
process.env.MODAL_WEBHOOK_URL = "https://modal.example/trigger-render";
process.env.GEMINI_API_KEY = "test-key";
delete process.env.FIREBASE_SERVICE_ACCOUNT;
delete process.env.MODAL_WEBHOOK_SECRET;

const { resolveVerifiedUid } = await import("../api/_lib/firebase-admin.js");
const { reserveCredits } = await import("../api/_lib/wallet.js");
const { isSafeFetchUrl, safeEqual } = await import("../api/_lib/security.js");
const { setCors } = await import("../api/_lib/cors.js");
const renderStatus = (await import("../api/render-status.js")).default;
const { upsertJobState } = await import("../api/render-status.js");
const cloudRender = (await import("../api/cloud-render.js")).default;
const generate = (await import("../api/generate.js")).default;
const generateTemplate = (await import("../api/generate-template.js")).default;
const broll = (await import("../api/broll.js")).default;
const autoEdit = (await import("../api/auto-edit.js")).default;
const exportPayment = (await import("../api/export-payment.js")).default;

function fakeDb() {
  const store = new Map();
  const snap = (path) => ({ exists: store.has(path), data: () => (store.has(path) ? { ...store.get(path) } : undefined) });
  const write = (r, data, opts) => store.set(r.path, opts?.merge ? { ...(store.get(r.path) || {}), ...data } : { ...data });
  return {
    store,
    doc: (path) => ({ path, get: async () => snap(path) }),
    async runTransaction(fn) {
      const pending = [];
      const out = await fn({ get: async (r) => snap(r.path), set: (r, d, o) => pending.push([r, d, o]) });
      for (const p of pending) write(...p);
      return out;
    }
  };
}
const adminAuth = {
  verifyIdToken: async (t) => {
    if (!t.startsWith("tok_")) throw new Error("bad token");
    return { uid: t.slice(4) };
  }
};

async function call(handler, { method = "POST", body = {}, query = {}, headers = {}, db = null, ip = "1.1.1.1", skipRate = true, extra = {} } = {}) {
  const req = {
    method,
    url: "/api/x",
    query,
    body,
    headers: { "x-real-ip": ip, ...headers },
    _adminAuth: adminAuth,
    _skipRateLimit: skipRate,
    ...(db ? { _adminDb: db } : {}),
    ...extra
  };
  const out = { status: 0, body: undefined, headers: {} };
  const res = {
    setHeader(k, v) { out.headers[k.toLowerCase()] = v; },
    status(c) { out.status = c; return this; },
    json(d) { out.body = d; return this; },
    end() { return this; }
  };
  await handler(req, res);
  return out;
}

/* 1. A uid in the body is never trusted */
{
  const r = await resolveVerifiedUid({ headers: {}, body: { uid: "victim" }, _adminAuth: adminAuth });
  assert.deepEqual(r, { uid: "", verified: false });
  const ok = await resolveVerifiedUid({ headers: { authorization: "Bearer tok_alice" }, body: { uid: "victim" }, _adminAuth: adminAuth });
  assert.deepEqual(ok, { uid: "alice", verified: true });
  await assert.rejects(resolveVerifiedUid({ headers: { authorization: "Bearer junk" }, _adminAuth: adminAuth }), (e) => e.statusCode === 401);
}

/* 2. Paid AI tiers need a real sign-in, not a uid in the body */
{
  const r = await call(autoEdit, {
    body: { tier: "pro", uid: "victim", clipsManifest: [{ clipId: "c1", fileName: "a.mp4", durationSec: 10 }], prompt: "x" }
  });
  assert.equal(r.status, 401);
}

/* 3. A run id pays for one run only */
{
  const db = fakeDb();
  await reserveCredits(db, "alice", "essential", "run_1");
  await assert.rejects(reserveCredits(db, "alice", "essential", "run_1"), (e) => e.statusCode === 409 && e.code === "RUN_ID_REUSED");
  assert.equal(db.store.get("users/alice/wallet/main").balance, 30 - 12);
}

/* 4. Render callbacks need the shared secret; links only go to the job owner */
{
  let r = await call(renderStatus, { body: { jobId: "job1", stage: "ready", downloadUrl: "https://evil.example/x.mp4" } });
  assert.equal(r.status, 503, "no secret configured -> callbacks refused");
  process.env.MODAL_WEBHOOK_SECRET = "s3cret-value";
  r = await call(renderStatus, { body: { jobId: "job1", stage: "ready", downloadUrl: "https://evil.example/x.mp4" }, headers: { "x-taxtron-webhook-secret": "wrong" } });
  assert.equal(r.status, 403);
  upsertJobState("job2", { userId: "alice", stage: "ready", downloadUrl: "https://firebasestorage.googleapis.com/x" });
  r = await call(renderStatus, { method: "GET", query: { jobId: "job2" } });
  assert.equal(r.body.job.downloadUrl, undefined, "anonymous poll gets no link");
  r = await call(renderStatus, { method: "GET", query: { jobId: "job2" }, headers: { authorization: "Bearer tok_bob" } });
  assert.equal(r.body.job.downloadUrl, undefined, "other user gets no link");
  r = await call(renderStatus, { method: "GET", query: { jobId: "job2" }, headers: { authorization: "Bearer tok_alice" } });
  assert.equal(r.body.job.downloadUrl, "https://firebasestorage.googleapis.com/x");
}

/* 5. Cloud render: sign-in required, own files only, no forged refunds, fixed bucket + callback */
{
  let dispatched = null;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    dispatched = { url, body: JSON.parse(init.body) };
    return { ok: true, status: 200, json: async () => ({ ok: true, status: "transcribing" }) };
  };
  try {
    const body = {
      userId: "victim",
      edl: { cuts: [{ clipId: "c1", startSec: 0, endSec: 5 }], totalDuration: 5 },
      storageBucket: "someone-elses-bucket",
      inputPaths: { c1: "edit-uploads/alice/job/input.mp4", c2: "edit-uploads/victim/job/input.mp4", c3: "edit-uploads/alice/../victim/x" },
      inputUrls: { c1: "https://firebasestorage.googleapis.com/v0/b/x/o/y", c2: "http://169.254.169.254/latest", c3: "https://127.0.0.1/x" },
      musicUrl: "file:///etc/passwd",
      creditPreDeducted: true
    };
    let r = await call(cloudRender, { body });
    assert.equal(r.body.cloudConfigured, false, "anonymous -> browser fallback");
    assert.equal(dispatched, null);

    r = await call(cloudRender, { body, headers: { authorization: "Bearer tok_alice", "x-forwarded-host": "attacker.example" } });
    assert.equal(r.body.cloudConfigured, true);
    const p = dispatched.body;
    assert.equal(p.userId, "alice");
    assert.equal(p.creditPreDeducted, false);
    assert.equal(p.storageBucket, "taxtron-ai.firebasestorage.app");
    assert.deepEqual(p.inputPaths, { c1: "edit-uploads/alice/job/input.mp4" });
    assert.deepEqual(p.inputUrls, { c1: "https://firebasestorage.googleapis.com/v0/b/x/o/y" });
    assert.equal(p.musicUrl, "");
    assert.equal(p.callbackUrl, "https://project-0wxuy.vercel.app/api/render-status");
    assert.ok(p.outputPath.startsWith("edit-renders/alice/"));
    assert.equal(p.brandLogo, null, "no logo sent -> none");

    // Brand kit logo: only a small inline picture in a known corner; never a URL to fetch.
    const png = "data:image/png;base64,iVBORw0KGgo=";
    r = await call(cloudRender, { body: { ...body, brandLogo: { corner: "top-right", size: 9, opacity: 0.5, png } }, headers: { authorization: "Bearer tok_alice" } });
    assert.deepEqual(dispatched.body.brandLogo, { corner: "top-right", size: 0.3, opacity: 0.5, png });
    for (const bad of [{ corner: "top-right", png: "https://169.254.169.254/x.png" }, { corner: "middle", png }, { corner: "top-right", png: `data:image/svg+xml;base64,PHN2Zz4=` }, { corner: "top-right", png: `data:image/png;base64,${"A".repeat(900_001)}` }]) {
      r = await call(cloudRender, { body: { ...body, brandLogo: bad }, headers: { authorization: "Bearer tok_alice" } });
      assert.equal(dispatched.body.brandLogo, null, JSON.stringify(bad).slice(0, 60));
    }
  } finally {
    globalThis.fetch = realFetch;
  }
}

/* 6. CORS only answers our own sites (public manifest excepted) */
{
  const h = {};
  const res = { setHeader: (k, v) => (h[k] = v) };
  setCors({ headers: { origin: "https://evil.example" } }, res);
  assert.equal(h["Access-Control-Allow-Origin"], undefined);
  setCors({ headers: { origin: "https://random-app.vercel.app" } }, res);
  assert.equal(h["Access-Control-Allow-Origin"], undefined);
  setCors({ headers: { origin: "https://belvoid.com" } }, res);
  assert.equal(h["Access-Control-Allow-Origin"], "https://belvoid.com");
  setCors({ headers: { origin: "http://tauri.localhost" } }, res);
  assert.equal(h["Access-Control-Allow-Origin"], "http://tauri.localhost");
  setCors({ headers: { origin: "https://project-0wxuy-git-main-team.vercel.app" } }, res);
  assert.equal(h["Access-Control-Allow-Origin"], "https://project-0wxuy-git-main-team.vercel.app");
  const h2 = {};
  setCors({ headers: { origin: "https://evil.example" } }, { setHeader: (k, v) => (h2[k] = v) }, { anyOrigin: true });
  assert.equal(h2["Access-Control-Allow-Origin"], "*");
}

/* 7. Free AI proxy is rate limited per IP */
{
  const big = await call(generate, { body: { topic: "x".repeat(20001) } });
  assert.equal(big.status, 413);
}
{
  const { enforceRateLimit } = await import("../api/_lib/security.js");
  const statuses = [];
  for (let i = 0; i < 4; i++) {
    const out = { s: 0 };
    const res = { setHeader() {}, status(c) { out.s = c; return this; }, json() { return this; } };
    const blocked = await enforceRateLimit({ headers: { "x-real-ip": "8.8.4.4" } }, res, [{ name: "t", limit: 3, windowSec: 60 }], { persist: false });
    statuses.push(blocked ? out.s : 200);
  }
  assert.deepEqual(statuses, [200, 200, 200, 429]);
}
{
  // Finished rate-limit counters are deleted, and a broken database never breaks the request.
  const { sweepExpiredLimits } = await import("../api/_lib/security.js");
  const gone = [], now = 1e12;
  const docs = [{ ref: "a" }, { ref: "b" }];
  const db = {
    collection: (c) => ({ where: (f, o, v) => { assert.deepEqual([c, f, o, +v], ["_rate_limits", "expireAt", "<", now]); return { limit: (n) => ({ get: async () => ({ empty: false, docs: docs.slice(0, n) }) }) }; } }),
    batch: () => ({ delete: (r) => gone.push(r), commit: async () => {} })
  };
  assert.equal(await sweepExpiredLimits(db, now), 2);
  assert.deepEqual(gone, ["a", "b"]);
  assert.equal(await sweepExpiredLimits({}), 0);
}

/* 8. Admin template generator needs the admin's real token */
{
  let r = await call(generateTemplate, { body: { topic: "car detailing", adminUid: "VxlPIeqMleUaw0cXuFM9TBbuhqt2" } });
  assert.equal(r.status, 403);
  r = await call(generateTemplate, { body: { topic: "car detailing", adminUid: "VxlPIeqMleUaw0cXuFM9TBbuhqt2" }, headers: { authorization: "Bearer tok_mallory" } });
  assert.equal(r.status, 403);
}

/* 9. Pro AI images: the client's "hasProCredits" flag is ignored */
{
  let r = await call(broll, { query: { action: "generate" }, body: { mode: "pro_ai", prompt: "city", hasProCredits: true } });
  assert.equal(r.status, 401);
  const db = fakeDb();
  db.store.set("users/bob/wallet/main", { balance: 0 });
  r = await call(broll, { query: { action: "generate" }, body: { mode: "pro_ai", prompt: "city", hasProCredits: true }, headers: { authorization: "Bearer tok_bob" }, db });
  assert.equal(r.status, 403);
}

/* 10. Legacy per-export purchases are recorded by the server, once per payment */
{
  const db = fakeDb();
  const order = { id: "order_L1", amount: 5000, currency: "INR", notes: { tier: "single_reel", userId: "carol" } };
  const payment = { id: "pay_L1", order_id: "order_L1", amount: 5000, status: "captured" };
  const fetchImpl = async (url) => {
    const ok = (d) => ({ ok: true, status: 200, json: async () => d });
    if (url.includes("/orders/")) return ok(order);
    return ok(payment);
  };
  const sig = crypto.createHmac("sha256", "test_secret").update("order_L1|pay_L1").digest("hex");
  const body = { razorpay_order_id: "order_L1", razorpay_payment_id: "pay_L1", razorpay_signature: sig };
  let r = await call(exportPayment, { query: { action: "verify-payment" }, body, db, extra: { _fetchImpl: fetchImpl } });
  assert.equal(r.status, 200);
  assert.equal(r.body.serverRecorded, true);
  assert.equal(db.store.get("users/carol").videoExportCredits, 1);
  r = await call(exportPayment, { query: { action: "verify-payment" }, body, db, headers: { authorization: "Bearer tok_dave" }, extra: { _fetchImpl: fetchImpl } });
  assert.equal(r.body.alreadyRecorded, true);
  assert.equal(db.store.get("users/carol").videoExportCredits, 1);
  assert.equal(db.store.get("users/dave"), undefined, "a replay cannot credit a second account");
}

/* 11. Helpers */
assert.equal(isSafeFetchUrl("https://images.pexels.com/a.jpg"), true);
assert.equal(isSafeFetchUrl("http://example.com"), false);
assert.equal(isSafeFetchUrl("https://localhost/x"), false);
assert.equal(isSafeFetchUrl("https://10.0.0.1/x"), false);
assert.equal(isSafeFetchUrl("https://[::1]/x"), false);
assert.equal(isSafeFetchUrl("https://metadata.google.internal/x"), false);
assert.equal(safeEqual("abc", "abc"), true);
assert.equal(safeEqual("abc", "abd"), false);
assert.equal(safeEqual("", ""), false);

console.log("security: all checks passed");
