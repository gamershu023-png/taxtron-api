// node tests/byok.test.mjs — "Your own AI": the ₹200 / 3-month pass (order, verify, webhook,
// extend, refund), the server's pass/brain answer, and the desktop loop (desktop/byok-core.js)
// against fake OpenRouter / Claude / Gemini answers. No network, no npm extras.
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { Readable } from "node:stream";

process.env.RAZORPAY_KEY_ID = "rzp_test_dummy";
process.env.RAZORPAY_KEY_SECRET = "test_secret";
process.env.RAZORPAY_WEBHOOK_SECRET = "hook_secret";
process.env.ANTHROPIC_API_KEY = "test-anthropic-key";
process.env.GEMINI_API_KEY = "test-key";
delete process.env.FIREBASE_SERVICE_ACCOUNT;
delete process.env.COPILOT_ENABLED;
delete process.env.BYOK_ENABLED;

const { default: payments } = await import("../api/export-payment.js");
const listen = (await import("../api/listen-analyze.js")).default;
const passLib = await import("../api/_lib/byok-pass.js");
const core = await import("../desktop/byok-core.js");

const DAY = 24 * 3600 * 1000;

/* ---------- in-memory Firestore (doc().get/set + transactions) ---------- */
function fakeDb() {
  const store = new Map();
  const snap = (path) => ({ exists: store.has(path), data: () => (store.has(path) ? structuredClone(store.get(path)) : undefined) });
  const write = (path, data, opts) => store.set(path, opts?.merge ? { ...(store.get(path) || {}), ...structuredClone(data) } : structuredClone(data));
  return {
    store,
    doc: (path) => ({ path, get: async () => snap(path), set: async (d, o) => write(path, d, o) }),
    async runTransaction(fn) {
      const pending = [];
      const out = await fn({ get: async (r) => snap(r.path), set: (r, d, o) => pending.push(() => write(r.path, d, o)), delete: (r) => pending.push(() => store.delete(r.path)) });
      for (const p of pending) p();
      return out;
    }
  };
}

/* ---------- stubbed Razorpay ---------- */
function fakeRazorpay() {
  const orders = new Map();
  const payments = new Map();
  let n = 0;
  const fetchImpl = async (url, init) => {
    const path = url.replace("https://api.razorpay.com/v1", "");
    const body = init.body ? JSON.parse(init.body) : null;
    const ok = (d) => ({ ok: true, status: 200, json: async () => d });
    if (init.method === "POST" && path === "/orders") {
      const o = { id: `order_${++n}`, amount: body.amount, currency: body.currency, notes: body.notes, status: "created" };
      orders.set(o.id, o);
      return ok(o);
    }
    let m = path.match(/^\/orders\/(.+)$/);
    if (m) return ok(orders.get(decodeURIComponent(m[1])));
    m = path.match(/^\/payments\/([^/]+)\/capture$/);
    if (m) {
      payments.get(m[1]).status = "captured";
      return ok(payments.get(m[1]));
    }
    m = path.match(/^\/payments\/(.+)$/);
    if (m) return ok(payments.get(decodeURIComponent(m[1])));
    return { ok: false, status: 404, json: async () => ({ error: { description: "not found" } }) };
  };
  const pay = (orderId, { status = "captured" } = {}) => {
    const o = orders.get(orderId);
    const p = { id: `pay_${++n}`, order_id: orderId, amount: o.amount, status, amount_refunded: 0, refund_status: null };
    payments.set(p.id, p);
    return p;
  };
  return { fetchImpl, orders, payments, pay };
}

const adminAuth = { verifyIdToken: async (t) => ({ uid: t.replace(/^tok_/, "") }) };

async function pay({ query = {}, body, headers = {}, raw, db, rzp }) {
  const req = raw ? Readable.from([Buffer.from(raw)]) : {};
  Object.assign(req, { method: "POST", url: "/api/export-payment", query, headers, _fetchImpl: rzp.fetchImpl, _adminDb: db, _adminAuth: adminAuth });
  if (!raw) req.body = body;
  const out = { status: 0, body: undefined };
  const res = { setHeader() {}, status(c) { out.status = c; return this; }, json(d) { out.body = d; return this; }, end() { return this; } };
  await payments(req, res);
  return out;
}
const sign = (o, p) => crypto.createHmac("sha256", "test_secret").update(`${o}|${p}`).digest("hex");
const hook = (event) => {
  const raw = JSON.stringify(event);
  return { raw, headers: { "x-razorpay-signature": crypto.createHmac("sha256", "hook_secret").update(raw).digest("hex") } };
};
const passDoc = (db, uid) => db.store.get(`users/${uid}/wallet/byok_pass`);

/* 1. Pass order needs sign-in; price and uid are fixed by the server */
{
  const db = fakeDb(), rzp = fakeRazorpay();
  const r = await pay({ query: { action: "create-order" }, body: { packId: "byok_pass_3m" }, db, rzp });
  assert.equal(r.status, 401);
  const o = await pay({ query: { action: "create-order" }, body: { packId: "byok_pass_3m", uid: "mallory", amount: 1 }, headers: { authorization: "Bearer tok_alice" }, db, rzp });
  assert.equal(o.status, 200, JSON.stringify(o.body));
  assert.equal(o.body.amount, 20000);
  assert.equal(o.body.kind, "byok_pass");
  const notes = rzp.orders.get(o.body.orderId).notes;
  assert.equal(notes.uid, "alice");
  assert.equal(notes.product, "belvoid_byok_pass");
}

/* 2. Verify grants 90 days once; webhook replay does not double; buying again extends; refund takes 90 days back once */
{
  const db = fakeDb(), rzp = fakeRazorpay();
  const auth = { authorization: "Bearer tok_alice" };
  const o = await pay({ query: { action: "create-order" }, body: { packId: "byok_pass_3m" }, headers: auth, db, rzp });
  const p = rzp.pay(o.body.orderId, { status: "authorized" });
  const t0 = Date.now();
  const v = await pay({ query: { action: "verify-payment" }, body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: p.id, razorpay_signature: sign(o.body.orderId, p.id) }, headers: auth, db, rzp });
  assert.equal(v.status, 200, JSON.stringify(v.body));
  assert.equal(v.body.kind, "byok_pass");
  assert.equal(v.body.pass.active, true);
  assert.ok(Math.abs(Date.parse(v.body.pass.expiresAt) - (t0 + 90 * DAY)) < 60_000);
  assert.equal(rzp.payments.get(p.id).status, "captured", "authorized payment is captured");
  assert.equal(db.store.get("users/alice/wallet/main"), undefined, "a pass never adds credits");

  const ev = hook({ event: "payment.captured", payload: { payment: { entity: { id: p.id, order_id: o.body.orderId } } } });
  const w = await pay({ query: { action: "webhook" }, raw: ev.raw, headers: ev.headers, db, rzp });
  assert.equal(w.status, 200);
  assert.equal(w.body.alreadyGranted, true);
  assert.equal(passDoc(db, "alice").purchases, 1);
  const firstEnd = passDoc(db, "alice").expiresAtMs;

  const o2 = await pay({ query: { action: "create-order" }, body: { packId: "byok_pass_3m" }, headers: auth, db, rzp });
  const p2 = rzp.pay(o2.body.orderId);
  const ev2 = hook({ event: "order.paid", payload: { payment: { entity: { id: p2.id, order_id: o2.body.orderId } } } });
  const w2 = await pay({ query: { action: "webhook" }, raw: ev2.raw, headers: ev2.headers, db, rzp });
  assert.equal(w2.body.granted, true);
  assert.equal(passDoc(db, "alice").expiresAtMs, firstEnd + 90 * DAY, "renewal adds 90 days to the current end");

  const rf = hook({ event: "refund.processed", payload: { refund: { entity: { id: "rfnd_1", payment_id: p2.id, amount: 20000 } }, payment: { entity: { id: p2.id, order_id: o2.body.orderId } } } });
  const r1 = await pay({ query: { action: "webhook" }, raw: rf.raw, headers: rf.headers, db, rzp });
  assert.equal(r1.body.revoked, true);
  assert.equal(passDoc(db, "alice").expiresAtMs, firstEnd);
  const r2 = await pay({ query: { action: "webhook" }, raw: rf.raw, headers: rf.headers, db, rzp });
  assert.equal(r2.body.revoked, false, "refund replay does nothing");
  assert.equal(passDoc(db, "alice").expiresAtMs, firstEnd);

  // Someone else's payment cannot be verified onto another account.
  const vb = await pay({ query: { action: "verify-payment" }, body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: p.id, razorpay_signature: sign(o.body.orderId, p.id) }, headers: { authorization: "Bearer tok_bob" }, db, rzp });
  assert.equal(vb.status, 403);
}

/* 3. Pass library edge cases: expired pass restarts from now; revoke never goes before the refund time */
{
  const db = fakeDb();
  const now = Date.parse("2026-12-11T00:00:00Z");
  db.store.set("users/u1/wallet/byok_pass", { expiresAtMs: now - 5 * DAY, purchases: 1 });
  const g = await passLib.grantByokPass(db, "u1", { paymentId: "pay_x", orderId: "o" }, now);
  assert.equal(Date.parse(g.expiresAt), now + 90 * DAY);
  const later = now + 80 * DAY;
  const rv = await passLib.revokeByokPass(db, "u1", { paymentId: "pay_x", refundId: "rf_x" }, later);
  assert.equal(rv.revoked, true);
  assert.equal(Date.parse(rv.expiresAt), later);
  assert.equal(rv.active, false);
  const never = await passLib.revokeByokPass(db, "u1", { paymentId: "pay_other", refundId: "rf_y" }, later);
  assert.equal(never.reason, "never_granted");
}

/* 4. Server: pass status + brain only for active passes */
async function assist(body, { user, db }) {
  const req = { method: "POST", query: { action: "assist" }, body, headers: { "x-real-ip": "1.2.3.4", ...(user ? { authorization: `Bearer tok_${user}` } : {}) }, _adminAuth: adminAuth, _adminDb: db, _skipRateLimit: true };
  const out = { status: 0, body: undefined };
  const res = { setHeader() {}, status(c) { out.status = c; return this; }, json(d) { out.body = d; return this; }, end() { return this; } };
  await listen(req, res);
  return out;
}
let brain;
{
  const db = fakeDb();
  const anon = await assist({ task: "copilot", action: "byok" }, { db });
  assert.equal(anon.status, 200);
  assert.equal(anon.body.signedIn, false);
  assert.equal(anon.body.brain, null);
  assert.equal(anon.body.offer.amountInr, 200);
  const none = await assist({ task: "copilot", action: "byok" }, { user: "carol", db });
  assert.equal(none.body.pass.active, false);
  assert.equal(none.body.brain, null);
  await passLib.grantByokPass(db, "carol", { paymentId: "pay_c" });
  const yes = await assist({ task: "copilot", action: "byok" }, { user: "carol", db });
  assert.equal(yes.body.pass.active, true);
  assert.ok(yes.body.brain.system.includes("Belvoid Copilot"));
  assert.ok(yes.body.brain.tools.some((t) => t.name === "submit_plan"));
  assert.ok(yes.body.brain.models.openrouter.length && yes.body.brain.models.gemini.length && yes.body.brain.models.anthropic.length);
  assert.ok(!JSON.stringify(yes.body).includes("test-anthropic-key"), "our own key is never in the answer");
  brain = yes.body.brain;
  process.env.BYOK_ENABLED = "false";
  const off = await assist({ task: "copilot", action: "byok" }, { user: "carol", db });
  assert.equal(off.body.brain, null);
  assert.equal(off.body.enabled, false);
  delete process.env.BYOK_ENABLED;
}

/* ---------- desktop loop ---------- */
const goodPlan = {
  title: "Clean up: 1 pause removed",
  summary: "Removes one pause.",
  steps: [{ text: "Cut 0:41 to 0:47", reason: "Long pause", op: { op: "cut_range", startSec: 41, endSec: 47 } }]
};
function memStorage() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
}
function fakeTransport(script) {
  const sent = [];
  const queue = [...script];
  const fn = async (req) => {
    sent.push({ ...req, json: JSON.parse(req.body) });
    const next = queue.shift();
    if (next === undefined) throw new Error("no more scripted answers");
    if (typeof next === "number") return { status: next, body: JSON.stringify({ error: { message: `boom ${next}` } }) };
    return { status: 200, body: JSON.stringify(typeof next === "function" ? next(JSON.parse(req.body)) : next) };
  };
  return { fn, sent, left: () => queue.length };
}
const claudeUsage = { input_tokens: 4000, output_tokens: 800, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 };

/* 5. OpenRouter (Anthropic format): look -> plan -> revise, costs counted, body shape right */
{
  const storage = memStorage();
  const spend = core.createSpendLedger(storage);
  const t = fakeTransport([
    { content: [{ type: "text", text: "Looking." }, { type: "tool_use", id: "tu1", name: "get_transcript", input: {} }], stop_reason: "tool_use", usage: { ...claudeUsage, cost: 0.02 } },
    { content: [{ type: "tool_use", id: "tu2", name: "submit_plan", input: goodPlan }], stop_reason: "tool_use", usage: { ...claudeUsage, cost: 0.03 } },
    { content: [{ type: "tool_use", id: "tu3", name: "submit_plan", input: { ...goodPlan, title: "Revised" } }], stop_reason: "tool_use", usage: { ...claudeUsage, cost: 0.01 } }
  ]);
  const runner = core.createByokRunner({ brain, provider: "openrouter", model: "anthropic/claude-sonnet-5.5", transport: t.fn, spend, limits: { monthlyLimitInr: 500, runLimitInr: 60 } });
  const a = await runner.call({ action: "start", mode: "plan", runId: "r1", request: "remove pauses", project: { durationSec: 312 } });
  assert.equal(a.status, "tool_calls");
  assert.equal(a.calls[0].name, "get_transcript");
  assert.equal(a.calls[0].label, "Reading the transcript");
  assert.equal(a.credits.charged, 0);
  assert.equal(a.credits.byok, true);
  const first = t.sent[0];
  assert.equal(first.provider, "openrouter");
  assert.equal(first.json.model, "anthropic/claude-sonnet-5.5");
  assert.deepEqual(first.json.thinking, { type: "adaptive" });
  assert.equal(first.json.system[0].text, brain.system);
  assert.ok(first.json.messages[0].content[0].text.includes("<user_request>"));
  const b = await runner.call({ action: "continue", runId: "r1", results: [{ id: "tu1", output: { sentences: [] } }] });
  assert.equal(b.status, "plan");
  assert.equal(b.plan.steps[0].op.op, "cut_range");
  const second = t.sent[1].json.messages;
  assert.equal(second[2].content[0].type, "tool_result");
  assert.equal(second[2].content[0].tool_use_id, "tu1");
  const c = await runner.call({ action: "continue", runId: "r1", reply: "keep the intro" });
  assert.equal(c.plan.title, "Revised");
  assert.ok(t.sent[2].json.messages.at(-1).content.some((x) => x.type === "text" && x.text.includes("keep the intro")));
  assert.equal(c.credits.costUsd, 0.06, "OpenRouter's real cost is used");
  assert.equal(spend.get().runs, 1);
  assert.ok(spend.get().inr > 5 && spend.get().inr < 6);
}

/* 6. Claude key: bad plan goes back to the model; export is refused by the shape check */
{
  const t = fakeTransport([
    { content: [{ type: "tool_use", id: "b1", name: "submit_plan", input: { ...goodPlan, steps: [{ text: "Export", reason: "done", op: { op: "export" } }] } }], stop_reason: "tool_use", usage: claudeUsage },
    { content: [{ type: "tool_use", id: "b2", name: "submit_plan", input: goodPlan }], stop_reason: "tool_use", usage: claudeUsage }
  ]);
  const runner = core.createByokRunner({ brain, provider: "anthropic", model: "claude-haiku-5-5", transport: t.fn });
  const r = await runner.call({ action: "start", mode: "quick", request: "cut the pause and export" });
  assert.equal(r.status, "plan");
  const fix = t.sent[1].json.messages.at(-1).content[0];
  assert.equal(fix.is_error, true);
  assert.match(fix.content, /not allowed/);
  assert.equal(t.sent[0].json.cache_control.type, "ephemeral");
}

/* 7. Gemini: function calls with thought signatures are sent back exactly; costs from usageMetadata */
{
  const sigPart = { functionCall: { name: "get_project", args: {} }, thoughtSignature: "SIG-123" };
  const t = fakeTransport([
    { candidates: [{ content: { role: "model", parts: [sigPart] }, finishReason: "STOP" }], usageMetadata: { promptTokenCount: 9000, candidatesTokenCount: 300, thoughtsTokenCount: 200 } },
    { candidates: [{ content: { role: "model", parts: [{ functionCall: { name: "submit_plan", args: goodPlan }, thoughtSignature: "SIG-456" }] }, finishReason: "STOP" }], usageMetadata: { promptTokenCount: 9500, candidatesTokenCount: 700 } }
  ]);
  const runner = core.createByokRunner({ brain, provider: "gemini", model: "gemini-3-flash-preview", transport: t.fn });
  const a = await runner.call({ action: "start", mode: "plan", request: "clean it up" });
  assert.equal(a.status, "tool_calls");
  const req1 = t.sent[0].json;
  assert.equal(req1.systemInstruction.parts[0].text, brain.system);
  assert.ok(req1.tools[0].functionDeclarations.find((f) => f.name === "submit_plan").parametersJsonSchema);
  const b = await runner.call({ action: "continue", results: [{ id: a.calls[0].id, output: { tracks: 1 } }] });
  assert.equal(b.status, "plan");
  const contents = t.sent[1].json.contents;
  assert.deepEqual(contents[1], { role: "model", parts: [sigPart] }, "model turn echoed with its thought signature");
  assert.equal(contents[2].parts[0].functionResponse.name, "get_project");
  assert.match(contents[2].parts[0].functionResponse.response.result, /tracks/);
  const cost = core.usageCost("gemini", "gemini-3-flash-preview", { promptTokenCount: 1_000_000, candidatesTokenCount: 0 }, brain);
  assert.equal(cost.usd, 0.5);
}

/* 8. Gemini schema fallback, provider errors in plain words, spend limits */
{
  const t = fakeTransport([400, { candidates: [{ content: { parts: [{ text: "Which part should I cut?" }] }, finishReason: "STOP" }], usageMetadata: {} }]);
  t.fn.bodyOverride = null;
  const orig = t.fn;
  const wrapped = async (req) => {
    const r = await orig(req);
    return r.status === 400 ? { status: 400, body: JSON.stringify({ error: { message: 'Invalid JSON payload received. Unknown name "parametersJsonSchema"' } }) } : r;
  };
  const runner = core.createByokRunner({ brain, provider: "gemini", model: "gemini-3.1-flash-lite", transport: wrapped });
  const m = await runner.call({ action: "start", request: "cut it" });
  assert.equal(m.status, "message");
  assert.ok(t.sent[1].json.tools[0].functionDeclarations[0].parameters, "retried with the older schema field");
  assert.ok(!JSON.stringify(t.sent[1].json.tools).includes("additionalProperties"));

  const bad = core.createByokRunner({ brain, provider: "openrouter", model: "anthropic/claude-sonnet-5.5", transport: fakeTransport([401]).fn });
  await assert.rejects(bad.call({ action: "start", request: "x" }), (e) => e.status === 401 && e.code === "BYOK_KEY");
  const broke = core.createByokRunner({ brain, provider: "openrouter", model: "anthropic/claude-sonnet-5.5", transport: fakeTransport([402]).fn });
  await assert.rejects(broke.call({ action: "start", request: "x" }), (e) => e.code === "BYOK_NO_CREDIT");

  const storage = memStorage();
  const spend = core.createSpendLedger(storage);
  spend.add({ inr: 499.5, usd: 5.67 });
  const capped = core.createByokRunner({ brain, provider: "anthropic", model: "claude-opus-5-5", transport: fakeTransport([]).fn, spend, limits: { monthlyLimitInr: 400 } });
  await assert.rejects(capped.call({ action: "start", request: "x" }), (e) => e.code === "BYOK_LIMIT");

  const big = { input_tokens: 2_000_000, output_tokens: 100_000 };
  const loop = fakeTransport([{ content: [{ type: "tool_use", id: "x1", name: "get_project", input: {} }], stop_reason: "tool_use", usage: big }]);
  const perRun = core.createByokRunner({ brain, provider: "anthropic", model: "claude-opus-5-5", transport: loop.fn, limits: { runLimitInr: 50 } });
  const r = await perRun.call({ action: "start", request: "x" });
  assert.equal(r.status, "tool_calls");
  await assert.rejects(perRun.call({ action: "continue", results: [{ id: "x1", output: {} }] }), (e) => e.code === "BYOK_RUN_LIMIT");

  await assert.rejects(() => Promise.resolve().then(() => core.createByokRunner({ brain: null, provider: "gemini", model: "x", transport: async () => ({}) })), (e) => e.code === "BYOK_NO_PASS");
}

/* 9. Estimates, prefs, brain cache */
{
  const e = core.estimateRun({ provider: "anthropic", model: "claude-sonnet-5-5", mode: "plan", transcriptMinutes: 5, brain });
  assert.ok(e.lowInr > 0 && e.highInr > e.lowInr && e.highInr < 30, JSON.stringify(e));
  assert.match(core.estimateRun({ provider: "gemini", model: "gemini-3-flash-preview", brain }).text, /free tier/);
  const s = memStorage();
  assert.equal(core.loadPrefs(s).engine, "credits");
  core.savePrefs(s, { ...core.loadPrefs(s), engine: "gemini", monthlyLimitInr: "abc" });
  assert.equal(core.loadPrefs(s).engine, "gemini");
  assert.equal(core.loadPrefs(s).monthlyLimitInr, 500);
  assert.equal(core.chosenModel(core.loadPrefs(s), "openrouter", brain), "anthropic/claude-sonnet-5.5");
  core.cacheBrain(s, { brain, pass: { active: true, expiresAt: new Date(Date.now() + DAY).toISOString() } });
  assert.ok(core.cachedBrain(s)?.brain);
  assert.equal(core.cachedBrain(s, Date.now() + 2 * DAY), null);
}

console.log("byok: all tests passed");
