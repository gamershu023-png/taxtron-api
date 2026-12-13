// node tests/byok.test.mjs — AI plans (2.16.0): 3-month ₹150 "AI at cost" / ₹200 "Your own AI",
// ₹1,500 Lifetime, ₹50 upgrade, INR/USD (order, verify, webhook, refund), AI balance top-ups and
// at-cost billing (hold, settle, release), old 3-month passes, the server's plan/brain answer,
// and the desktop loop (desktop/byok-core.js) against fake OpenRouter / Claude / Gemini answers.
// No network, no npm extras.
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
const balanceLib = await import("../api/_lib/ai-balance.js");
const billing = await import("../api/_lib/ai-billing.js");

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
  Object.assign(req, { method: "POST", url: "/api/export-payment", query, headers, _fetchImpl: rzp.fetchImpl, _adminDb: db, _adminAuth: adminAuth, _skipRateLimit: true });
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

const balDoc = (db, uid) => db.store.get(`users/${uid}/wallet/ai_balance`);
const auth = (u) => ({ authorization: `Bearer tok_${u}` });
async function buy(db, rzp, uid, packId, { via = "verify" } = {}) {
  const o = await pay({ query: { action: "create-order" }, body: { packId }, headers: auth(uid), db, rzp });
  if (o.status !== 200) return { order: o };
  const p = rzp.pay(o.body.orderId, { status: "authorized" });
  if (via === "webhook") {
    const ev = hook({ event: "payment.captured", payload: { payment: { entity: { id: p.id, order_id: o.body.orderId } } } });
    return { order: o, payment: p, out: await pay({ query: { action: "webhook" }, raw: ev.raw, headers: ev.headers, db, rzp }) };
  }
  const v = await pay({ query: { action: "verify-payment" }, body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: p.id, razorpay_signature: sign(o.body.orderId, p.id) }, headers: auth(uid), db, rzp });
  return { order: o, payment: p, out: v };
}
const refundHook = (p, orderId, amount) => hook({ event: "refund.processed", payload: { refund: { entity: { id: `rfnd_${p.id}`, payment_id: p.id, amount } }, payment: { entity: { id: p.id, order_id: orderId } } } });

/* 1. Plan orders need sign-in; price and uid are fixed by the server; old ids sell the 3-month plans */
{
  const db = fakeDb(), rzp = fakeRazorpay();
  const r = await pay({ query: { action: "create-order" }, body: { packId: "ai_3m_150" }, db, rzp });
  assert.equal(r.status, 401);
  const o = await pay({ query: { action: "create-order" }, body: { packId: "ai_3m_150", uid: "mallory", amount: 1 }, headers: auth("alice"), db, rzp });
  assert.equal(o.status, 200, JSON.stringify(o.body));
  assert.equal(o.body.amount, 15000);
  assert.equal(o.body.currency, "INR");
  assert.equal(o.body.kind, "ai_plan");
  assert.equal(o.body.termDays, 90);
  assert.equal(o.body.autoRenew, false);
  const notes = rzp.orders.get(o.body.orderId).notes;
  assert.equal(notes.uid, "alice");
  assert.equal(notes.product, "belvoid_ai_unlock");
  const own = await pay({ query: { action: "create-order" }, body: { packId: "own_ai_3m_200" }, headers: auth("alice"), db, rzp });
  assert.equal(own.body.amount, 20000);
  const life = await pay({ query: { action: "create-order" }, body: { packId: "lifetime_1500" }, headers: auth("alice"), db, rzp });
  assert.equal(life.body.amount, 150000);
  assert.equal(life.body.lifetime, true);
  for (const [old, now, amt] of [["ai_unlock_150", "ai_3m_150", 15000], ["own_ai_200", "own_ai_3m_200", 20000], ["byok_pass_3m", "own_ai_3m_200", 20000]]) {
    const x = await pay({ query: { action: "create-order" }, body: { packId: old }, headers: auth("alice"), db, rzp });
    assert.equal(x.status, 200);
    assert.equal(x.body.packId, now, `old link ${old} now sells ${now}`);
    assert.equal(x.body.amount, amt);
  }
  const top = await pay({ query: { action: "create-order" }, body: { packId: "ai_balance_250" }, headers: auth("alice"), db, rzp });
  assert.equal(top.status, 403, "AI balance needs a plan first");
  assert.equal(top.body.code, "PLAN_REQUIRED");
  const packs = await pay({ query: { action: "packs" }, body: {}, headers: { "x-vercel-ip-country": "US" }, db, rzp });
  assert.equal(packs.body.displayCurrency, "USD");
  assert.equal(packs.body.plans.lifetime.amountInr, 1500);
  assert.equal(packs.body.plans.lifetime.amountUsd, 17.99);
  assert.equal(packs.body.plans.atCost.termDays, 90);
  assert.equal(packs.body.aiBalanceTopupsUsd.length, 4);
  const packsIn = await pay({ query: { action: "packs" }, body: {}, headers: { "x-vercel-ip-country": "IN" }, db, rzp });
  assert.equal(packsIn.body.displayCurrency, "INR");
}

/* 1b. Currency: USD outside India only when Razorpay USD is switched on; India always INR */
{
  const db = fakeDb(), rzp = fakeRazorpay();
  const us = { ...auth("sam"), "x-vercel-ip-country": "US" };
  delete process.env.RAZORPAY_USD_ENABLED;
  const off = await pay({ query: { action: "create-order" }, body: { packId: "own_ai_3m_200" }, headers: us, db, rzp });
  assert.equal(off.body.currency, "INR", "USD not switched on: charge INR");
  assert.equal(off.body.usdFallback, true);
  process.env.RAZORPAY_USD_ENABLED = "1";
  const on = await pay({ query: { action: "create-order" }, body: { packId: "own_ai_3m_200" }, headers: us, db, rzp });
  assert.equal(on.body.currency, "USD");
  assert.equal(on.body.amount, 249);
  const pick = await pay({ query: { action: "create-order" }, body: { packId: "own_ai_3m_200", currency: "INR" }, headers: us, db, rzp });
  assert.equal(pick.body.currency, "INR", "buyer abroad may choose INR");
  const india = await pay({ query: { action: "create-order" }, body: { packId: "own_ai_3m_200", currency: "USD" }, headers: { ...auth("ira"), "x-vercel-ip-country": "IN" }, db, rzp });
  assert.equal(india.body.currency, "INR", "India always pays in INR");
  // Paid in USD -> granted; amount checked in cents.
  const p = rzp.pay(on.body.orderId, { status: "authorized" });
  const v = await pay({ query: { action: "verify-payment" }, body: { razorpay_order_id: on.body.orderId, razorpay_payment_id: p.id, razorpay_signature: sign(on.body.orderId, p.id) }, headers: us, db, rzp });
  assert.equal(v.status, 200, JSON.stringify(v.body));
  assert.equal(v.body.plan, "own_ai");
  assert.equal(v.body.pass.lifetime, false);
  assert.ok(v.body.pass.daysLeft >= 89 && v.body.pass.daysLeft <= 90);
  // A USD order whose amount was tampered with is refused.
  const bad = await pay({ query: { action: "create-order" }, body: { packId: "lifetime_1500" }, headers: us, db, rzp });
  rzp.orders.get(bad.body.orderId).amount = 150000; // ₹ amount in a USD order
  const bp = rzp.pay(bad.body.orderId, { status: "authorized" });
  const bv = await pay({ query: { action: "verify-payment" }, body: { razorpay_order_id: bad.body.orderId, razorpay_payment_id: bp.id, razorpay_signature: sign(bad.body.orderId, bp.id) }, headers: us, db, rzp });
  assert.equal(bv.status, 409);
  // USD top-up adds ₹93 per dollar; refunding half takes back half.
  const t = await buy(db, rzp, "sam", "ai_balance_usd_5", {});
  assert.equal(t.order.body.currency, "USD");
  assert.equal(t.order.body.amount, 500);
  assert.equal((await balanceLib.getAiBalance(db, "sam")).balanceInr, 465);
  const rf = refundHook(t.payment, t.order.body.orderId, 250);
  await pay({ query: { action: "webhook" }, raw: rf.raw, headers: rf.headers, db, rzp });
  assert.equal((await balanceLib.getAiBalance(db, "sam")).balanceInr, 232.5);
  delete process.env.RAZORPAY_USD_ENABLED;
}

/* 2. 3-month at cost: no credits; replay safe; Your own AI becomes the ₹50 upgrade (same end date); refund goes back one step */
{
  const db = fakeDb(), rzp = fakeRazorpay();
  const a = await buy(db, rzp, "alice", "ai_3m_150");
  assert.equal(a.out.status, 200, JSON.stringify(a.out.body));
  assert.equal(a.out.body.kind, "ai_plan");
  assert.equal(a.out.body.plan, "at_cost");
  assert.equal(a.out.body.pass.lifetime, false);
  assert.ok(a.out.body.pass.expiresAt, "3-month plan has an end date");
  assert.equal(rzp.payments.get(a.payment.id).status, "captured");
  assert.equal(db.store.get("users/alice/wallet/main"), undefined, "a plan never adds credits");
  const ev = hook({ event: "payment.captured", payload: { payment: { entity: { id: a.payment.id, order_id: a.order.body.orderId } } } });
  const w = await pay({ query: { action: "webhook" }, raw: ev.raw, headers: ev.headers, db, rzp });
  assert.equal(w.status, 200);
  assert.equal(w.body.alreadyGranted, true);
  assert.equal(passDoc(db, "alice").purchases, 1);
  const end1 = passDoc(db, "alice").timedUntilMs;

  const up = await buy(db, rzp, "alice", "own_ai_3m_200", { via: "webhook" });
  assert.equal(up.order.body.amount, 5000, "on AI at cost: the Your own AI button charges only the ₹50 upgrade");
  assert.equal(up.order.body.packId, "own_ai_upgrade_50");
  assert.equal(up.out.body.granted, true);
  assert.equal(passDoc(db, "alice").plan, "own_ai");
  assert.equal(passDoc(db, "alice").timedUntilMs, end1, "upgrade keeps the end date");
  const st = await passLib.getPassStatus(db, "alice");
  assert.equal(st.ownAi, true);
  assert.equal(st.active, true);
  const done = await pay({ query: { action: "create-order" }, body: { packId: "own_ai_upgrade_50" }, headers: auth("alice"), db, rzp });
  assert.equal(done.status, 409);
  assert.equal(done.body.code, "ALREADY_UNLOCKED");
  const lower = await pay({ query: { action: "create-order" }, body: { packId: "ai_3m_150" }, headers: auth("alice"), db, rzp });
  assert.equal(lower.status, 409, "on Your own AI, renew Your own AI (not the cheaper plan)");
  assert.equal(lower.body.code, "RENEW_SAME_PLAN");

  const rf = refundHook(up.payment, up.order.body.orderId, 5000);
  const r1 = await pay({ query: { action: "webhook" }, raw: rf.raw, headers: rf.headers, db, rzp });
  assert.equal(r1.body.revoked, true);
  assert.equal(passDoc(db, "alice").plan, "at_cost", "refunding the upgrade goes back to AI at cost");
  assert.equal(passDoc(db, "alice").timedUntilMs, end1);
  const r2 = await pay({ query: { action: "webhook" }, raw: rf.raw, headers: rf.headers, db, rzp });
  assert.equal(r2.body.revoked, false, "refund replay does nothing");
  assert.equal(passDoc(db, "alice").plan, "at_cost");

  const vb = await pay({ query: { action: "verify-payment" }, body: { razorpay_order_id: a.order.body.orderId, razorpay_payment_id: a.payment.id, razorpay_signature: sign(a.order.body.orderId, a.payment.id) }, headers: auth("bob"), db, rzp });
  assert.equal(vb.status, 403, "someone else's payment cannot be verified onto another account");

  // Lifetime on top of a 3-month plan; then nothing more to buy; refund of lifetime goes back to the 3-month plan.
  const L = await buy(db, rzp, "alice", "lifetime_1500");
  assert.equal(L.out.status, 200, JSON.stringify(L.out.body));
  assert.equal(L.out.body.pass.lifetime, true);
  assert.equal(L.out.body.pass.expiresAt, null);
  for (const id of ["ai_3m_150", "own_ai_3m_200", "lifetime_1500", "own_ai_upgrade_50"]) {
    const x = await pay({ query: { action: "create-order" }, body: { packId: id }, headers: auth("alice"), db, rzp });
    assert.equal(x.status, 409, `${id} after Lifetime`);
  }
  const rl = refundHook(L.payment, L.order.body.orderId, 150000);
  await pay({ query: { action: "webhook" }, raw: rl.raw, headers: rl.headers, db, rzp });
  const back = await passLib.getPassStatus(db, "alice");
  assert.equal(back.plan, "at_cost");
  assert.equal(back.lifetime, false);
}

/* 2b. 3-month terms: stack, expire, refund takes 3 months off, old lifetime unlocks stay for life */
{
  const db = fakeDb();
  const now = Date.parse("2026-12-14T00:00:00Z");
  await passLib.grantPlan(db, "kim", { paymentId: "pay_k1", productId: "own_ai_3m_200" }, now);
  let s = await passLib.getPassStatus(db, "kim", now);
  assert.equal(s.plan, "own_ai");
  assert.equal(s.daysLeft, 90);
  await passLib.grantPlan(db, "kim", { paymentId: "pay_k2", productId: "own_ai_3m_200" }, now + 30 * DAY);
  s = await passLib.getPassStatus(db, "kim", now + 30 * DAY);
  assert.equal(s.daysLeft, 150, "renewing adds 3 months on top of what is left");
  assert.equal((await passLib.getPassStatus(db, "kim", now + 181 * DAY)).plan, "none", "ends after 180 days");
  assert.equal((await passLib.getPassStatus(db, "kim", now + 181 * DAY)).expired, true);
  await passLib.revokePlan(db, "kim", { paymentId: "pay_k2", refundId: "rf_k2" }, now + 31 * DAY);
  s = await passLib.getPassStatus(db, "kim", now + 31 * DAY);
  assert.equal(s.daysLeft, 59, "refunding one renewal takes its 3 months off");
  assert.equal(passLib.purchaseCheck(passLib.PLANS.own_ai, { ...s, expiresAtMs: now + 400 * DAY }, now)?.code, "TOO_FAR_AHEAD");

  // Unlocks sold 2026-12-12..13 (one-time, lifetime) keep working for life.
  db.store.set("users/old150/wallet/byok_pass", { plan: "at_cost", purchases: 1, unlockedAt: "2026-12-12T10:00:00Z" });
  db.store.set("users/old200/wallet/byok_pass", { plan: "own_ai", purchases: 1 });
  const o1 = await passLib.getPassStatus(db, "old150", now + 3650 * DAY);
  assert.equal(o1.plan, "at_cost");
  assert.equal(o1.lifetime, true);
  assert.equal((await passLib.getPassStatus(db, "old200", now + 3650 * DAY)).plan, "own_ai");
  // Old lifetime at-cost + ₹50 upgrade = lifetime own AI.
  await passLib.grantPlan(db, "old150", { paymentId: "pay_o1", productId: "own_ai_upgrade_50" }, now);
  const o2 = await passLib.getPassStatus(db, "old150", now + 3650 * DAY);
  assert.equal(o2.plan, "own_ai");
  assert.equal(o2.lifetime, true);
  // An old order created before the change (packId ai_unlock_150) still grants a lifetime unlock when paid.
  await passLib.grantPlan(db, "late", { paymentId: "pay_l", productId: "ai_unlock_150" }, now);
  assert.equal((await passLib.getPassStatus(db, "late", now + 3650 * DAY)).plan, "at_cost");
  assert.equal(passLib.planSpecForOrder({ product: "belvoid_ai_unlock", packId: "ai_unlock_150" }).lifetime, true);
  // A refund of a grant made by the old code (no snapshot) goes back to its planBefore.
  db.store.set("users/oldr/wallet/byok_pass", { plan: "own_ai", purchases: 1 });
  db.store.set("users/oldr/wallet/byok_pass/tx/grant_pay_or", { kind: "grant", productId: "own_ai_200", plan: "own_ai", planBefore: "none" });
  await passLib.revokePlan(db, "oldr", { paymentId: "pay_or", refundId: "rf_or" }, now);
  assert.equal((await passLib.getPassStatus(db, "oldr", now)).plan, "none");
}

/* 3. AI balance top-ups: rupee for rupee, replay safe, refund takes it back once */
{
  const db = fakeDb(), rzp = fakeRazorpay();
  await buy(db, rzp, "dev", "ai_3m_150");
  const t = await buy(db, rzp, "dev", "ai_balance_250");
  assert.equal(t.order.body.amount, 25000);
  assert.equal(t.out.status, 200, JSON.stringify(t.out.body));
  assert.equal(t.out.body.kind, "ai_balance");
  assert.equal(t.out.body.aiBalanceInr, 250);
  const ev = hook({ event: "payment.captured", payload: { payment: { entity: { id: t.payment.id, order_id: t.order.body.orderId } } } });
  await pay({ query: { action: "webhook" }, raw: ev.raw, headers: ev.headers, db, rzp });
  assert.equal((await balanceLib.getAiBalance(db, "dev")).balanceInr, 250, "webhook after verify does not add twice");
  const rf = refundHook(t.payment, t.order.body.orderId, 25000);
  await pay({ query: { action: "webhook" }, raw: rf.raw, headers: rf.headers, db, rzp });
  await pay({ query: { action: "webhook" }, raw: rf.raw, headers: rf.headers, db, rzp });
  assert.equal((await balanceLib.getAiBalance(db, "dev")).balanceInr, 0);
}

/* 3b. At-cost billing: hold, real cost settled, failure released, low balance refused, over-balance covered */
{
  const db = fakeDb();
  await passLib.grantPlan(db, "eve", { paymentId: "pay_e", productId: "ai_unlock_150" });
  await balanceLib.topUpAiBalance(db, "eve", { paymentId: "pay_t", amountInr: 10 });
  const req = {};
  const ok1 = await billing.billAction({ req, db, uid: "eve", task: "highlights", estimateInput: { sentences: 120, count: 5 }, credits: 3, runId: "r1", kind: "highlights" }, async () => {
    billing.meter(req, { provider: "gemini", model: "gemini-3.8-flash", usage: { promptTokenCount: 10_000, candidatesTokenCount: 1_000 } });
    return { clips: [] };
  });
  // 10K in × $0.75/M + 1K out × $3.75/M = $0.0075 + $0.00375 = $0.01125 = ₹1.046
  assert.equal(ok1.billing.mode, "at_cost");
  assert.ok(Math.abs(ok1.billing.cost.usd - 0.01125) < 1e-6, JSON.stringify(ok1.billing.cost));
  assert.ok(Math.abs(ok1.billing.aiBalanceInr - (10 - ok1.billing.cost.inr)) < 0.0002, JSON.stringify(ok1.billing));
  const fields = billing.billingFields(ok1.billing);
  assert.equal(fields.creditsCharged, 0);
  assert.equal(fields.billing, "at_cost");
  assert.equal(db.store.get("users/eve/wallet/main"), undefined, "plan holders never touch credits");
  const before = (await balanceLib.getAiBalance(db, "eve")).balanceInr;
  await assert.rejects(billing.billAction({ req, db, uid: "eve", task: "highlights", estimateInput: { sentences: 120 }, runId: "r2" }, async () => {
    throw new Error("AI busy");
  }));
  assert.equal((await balanceLib.getAiBalance(db, "eve")).balanceInr, before, "a failed action costs nothing");
  await assert.rejects(billing.billAction({ req, db, uid: "eve", task: "copilot", estimateInput: { mode: "pro" }, runId: "r3", model: "claude-opus-5-5" }, async () => ({})).then(() => balanceLib.holdAiCost(db, "eve", { runId: "big", holdInr: 1000 })), (e) => e.code === "AI_BALANCE_LOW" && e.status === 402);
  const over = await billing.billAction({ req, db, uid: "eve", task: "translate", estimateInput: { chars: 100 }, runId: "r4", model: "claude-haiku-5-5" }, async () => {
    billing.meter(req, { provider: "claude", model: "claude-opus-5-5", usage: { input_tokens: 4_000_000, output_tokens: 0 } });
    return {};
  });
  assert.equal(over.billing.aiBalanceInr, 0, "balance never goes below zero");
  assert.ok(over.billing.absorbedInr > 0, "Belvoid covers what the balance can't");

  // Without a plan: old credits at old prices, refunded on failure.
  const db2 = fakeDb();
  db2.store.set("users/fay/wallet/main", { balance: 10 });
  const req2 = {};
  const c = await billing.billAction({ req: req2, db: db2, uid: "fay", task: "highlights", credits: 3, runId: "c1", kind: "highlights" }, async () => ({}));
  assert.equal(c.billing.mode, "credits");
  assert.equal(c.billing.creditsCharged, 3);
}

/* 3c. Legacy 3-month pass: active -> Your own AI for life; expired -> no plan */
{
  const db = fakeDb();
  const now = Date.parse("2026-12-12T00:00:00Z");
  db.store.set("users/old1/wallet/byok_pass", { expiresAtMs: now + 80 * DAY, purchases: 1 });
  db.store.set("users/old2/wallet/byok_pass", { expiresAtMs: now - 5 * DAY, purchases: 1 });
  const s1 = await passLib.getPassStatus(db, "old1", now);
  assert.equal(s1.plan, "own_ai");
  assert.equal(s1.lifetime, true);
  assert.equal((await passLib.getPassStatus(db, "old1", now + 365 * DAY)).plan, "own_ai", "upgraded for life");
  assert.equal((await passLib.getPassStatus(db, "old2", now)).plan, "none");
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
  assert.match(core.estimateRun({ provider: "gemini", model: "gemini-3.8-flash", brain }).text, /free tier/);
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

/* 9. AI Auto-Cut (2.12.0): plan holders pay the real token cost from the AI balance, no credits */
{
  const autoEdit = (await import("../api/auto-edit.js")).default;
  const prices = await import("../edit/ai-prices.js");
  const edl = { projectTitle: "T", cuts: [{ clipId: "c1", startSec: 0, endSec: 8, transition: "cut" }], captions: [], overlays: [] };
  const genAI = {
    getGenerativeModel() {
      return { async generateContent() { return { response: { text: () => JSON.stringify(edl), candidates: [{ finishReason: "STOP" }], usageMetadata: { promptTokenCount: 10_000, candidatesTokenCount: 2_000 } } }; } };
    }
  };
  const run = async (db, uid, runId, extra = {}) => {
    const req = { method: "POST", url: "/api/auto-edit", query: {}, headers: { "x-real-ip": "9.9.9.9", authorization: `Bearer tok_${uid}` }, _adminAuth: adminAuth, _adminDb: db, _skipRateLimit: true, _genAI: genAI, ...extra,
      body: { tier: "essential", runId, bypassCache: true, clipsManifest: [{ clipId: "c1", fileName: "a.mp4", durationSec: 10 }], prompt: `cut ${runId}` } };
    const out = { status: 0, body: undefined };
    const res = { setHeader() {}, status(c) { out.status = c; return this; }, json(d) { out.body = d; return this; }, end() { return this; } };
    await autoEdit(req, res);
    return out;
  };
  const db = fakeDb();
  await passLib.grantPlan(db, "gus", { paymentId: "pay_g", productId: "ai_unlock_150" });
  await balanceLib.topUpAiBalance(db, "gus", { paymentId: "pay_gt", amountInr: 50 });
  const r = await run(db, "gus", "ac1");
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.billing, "at_cost");
  assert.equal(r.body.creditsCharged, 0);
  assert.ok(r.body.cost.inr > 0 && r.body.cost.inr <= prices.AUTO_CUT_CAP_INR, JSON.stringify(r.body.cost));
  assert.ok(Math.abs(r.body.aiBalanceInr - (50 - r.body.cost.inr)) < 0.001, "balance pays exactly the real cost");
  assert.equal(r.body.wallet, undefined);
  assert.equal(db.store.get("users/gus/wallet/main"), undefined, "no credits touched");
  // Not enough balance for the hold: refused before any AI runs.
  const db2 = fakeDb();
  await passLib.grantPlan(db2, "hal", { paymentId: "pay_h", productId: "ai_unlock_150" });
  const low = await run(db2, "hal", "ac2");
  assert.equal(low.status, 402);
  assert.equal(low.body.code, "AI_BALANCE_LOW");
  // No plan: welcome credits at the old fixed price.
  const db3 = fakeDb();
  const c = await run(db3, "ivy", "ac3");
  assert.equal(c.status, 200, JSON.stringify(c.body));
  assert.equal(c.body.wallet.charged, prices.AUTO_CUT_CREDITS.essential);
  assert.equal(c.body.billing, undefined);
  // Estimates are shown from the same table.
  assert.ok(prices.autoCutEstimate("essential").inr < prices.autoCutEstimate("pro").inr);
}

/* 10. 1-year auto-pay (2.17.0): ₹129 / ₹150 every 3 months x4 via Razorpay Subscriptions */
{
  const base = fakeRazorpay();
  const plans = new Map(), subs = new Map(), invoices = new Map();
  let k = 0, planCreates = 0;
  const ok = (d) => ({ ok: true, status: 200, json: async () => d });
  const rzp = {
    ...base,
    subs,
    async fetchImpl(url, init) {
      const path = url.replace("https://api.razorpay.com/v1", "");
      const body = init.body ? JSON.parse(init.body) : null;
      if (init.method === "GET" && path.startsWith("/plans")) return ok({ items: [...plans.values()] });
      if (init.method === "POST" && path === "/plans") {
        planCreates++;
        const pl = { id: `plan_${++k}`, ...body };
        plans.set(pl.id, pl);
        return ok(pl);
      }
      if (init.method === "POST" && path === "/subscriptions") {
        const sb = { id: `sub_${++k}`, plan_id: body.plan_id, total_count: body.total_count, paid_count: 0, status: "created", notes: body.notes, customer_notify: body.customer_notify };
        subs.set(sb.id, sb);
        return ok(sb);
      }
      let m = path.match(/^\/subscriptions\/([^/]+)\/cancel$/);
      if (m) {
        const sb = subs.get(m[1]);
        if (sb.status === "cancelled") return { ok: false, status: 400, json: async () => ({ error: { description: "already cancelled" } }) };
        sb.status = "cancelled";
        sb.cancelBody = body;
        return ok(sb);
      }
      m = path.match(/^\/subscriptions\/(.+)$/);
      if (m) return ok(subs.get(decodeURIComponent(m[1])));
      m = path.match(/^\/invoices\/(.+)$/);
      if (m) return ok(invoices.get(decodeURIComponent(m[1])));
      return base.fetchImpl(url, init);
    },
    charge(subId, { currency = "INR" } = {}) {
      const sb = subs.get(subId);
      const pl = plans.get(sb.plan_id);
      const inv = { id: `inv_${++k}`, subscription_id: subId };
      invoices.set(inv.id, inv);
      const p = { id: `pay_${++k}`, order_id: `order_inv_${k}`, invoice_id: inv.id, amount: pl.item.amount, currency, status: "captured", amount_refunded: 0, refund_status: null };
      base.payments.set(p.id, p);
      sb.paid_count++;
      sb.status = sb.paid_count >= sb.total_count ? "completed" : "active";
      sb.charge_at = Math.floor(Date.now() / 1000) + 91 * 86400;
      return p;
    }
  };
  const db = fakeDb();
  const subSign = (p, s) => crypto.createHmac("sha256", "test_secret").update(`${p}|${s}`).digest("hex");
  const wh = async (event) => {
    const e = hook(event);
    return pay({ query: { action: "webhook" }, raw: e.raw, headers: e.headers, db, rzp });
  };
  const start = async (uid, packId, headers = {}) => pay({ query: { action: "create-order" }, body: { packId }, headers: { ...auth(uid), ...headers }, db, rzp });

  // Sign-in needed; subscription made for 4 cycles with uid in its notes.
  assert.equal((await start("", "ai_autopay_129").catch(() => ({ status: 401 }))).status, 401);
  const s1 = await start("ana", "ai_autopay_129");
  assert.equal(s1.status, 200, JSON.stringify(s1.body));
  assert.equal(s1.body.kind, "ai_autopay");
  assert.equal(s1.body.amount, 12900);
  assert.equal(s1.body.autoRenew, true);
  assert.equal(s1.body.cycles, 4);
  const sub = subs.get(s1.body.subscriptionId);
  assert.equal(sub.total_count, 4, "1-year commitment = 4 charges");
  assert.equal(sub.notes.uid, "ana");
  assert.equal(sub.notes.product, "belvoid_ai_autopay");
  assert.equal(plans.get(sub.plan_id).period, "monthly");
  assert.equal(plans.get(sub.plan_id).interval, 3);
  // A second start reuses the cached Razorpay plan.
  await start("bob", "ai_autopay_129");
  assert.equal(planCreates, 1);

  // First charge: verify (signed payment|subscription) + webhook + payment.captured grant once.
  const p1 = rzp.charge(sub.id);
  const bad = await pay({ query: { action: "verify-payment" }, body: { razorpay_payment_id: p1.id, razorpay_subscription_id: sub.id, razorpay_signature: "00" }, headers: auth("ana"), db, rzp });
  assert.equal(bad.status, 400);
  const other = await pay({ query: { action: "verify-payment" }, body: { razorpay_payment_id: p1.id, razorpay_subscription_id: sub.id, razorpay_signature: subSign(p1.id, sub.id) }, headers: auth("mallory"), db, rzp });
  assert.equal(other.status, 403);
  const v = await pay({ query: { action: "verify-payment" }, body: { razorpay_payment_id: p1.id, razorpay_subscription_id: sub.id, razorpay_signature: subSign(p1.id, sub.id) }, headers: auth("ana"), db, rzp });
  assert.equal(v.status, 200, JSON.stringify(v.body));
  assert.equal(v.body.plan, "at_cost");
  assert.equal(v.body.pass.autopay.on, true);
  assert.ok(v.body.pass.daysLeft >= 91 && v.body.pass.daysLeft <= 92, "a charge adds 92 days");
  const w = await wh({ event: "subscription.charged", payload: { subscription: { entity: { id: sub.id } }, payment: { entity: { id: p1.id } } } });
  assert.equal(w.body.alreadyGranted, true, "webhook after verify does not double-grant");
  const pc = await wh({ event: "payment.captured", payload: { payment: { entity: { id: p1.id, invoice_id: p1.invoice_id, order_id: p1.order_id } } } });
  assert.equal(pc.body.kind, "ai_autopay");
  assert.equal(pc.body.alreadyGranted, true);
  const until1 = passDoc(db, "ana").timedUntilMs;

  // Renewal charge from the webhook adds 92 more days.
  const p2 = rzp.charge(sub.id);
  const w2 = await wh({ event: "subscription.charged", payload: { subscription: { entity: { id: sub.id } }, payment: { entity: { id: p2.id } } } });
  assert.equal(w2.body.granted, true);
  assert.equal(passDoc(db, "ana").timedUntilMs - until1, 92 * DAY);
  assert.equal(passDoc(db, "ana").autopay.paidCount, 2);

  // Same plan again: refused. ₹50 upgrade / one-time plan 2 on AI at cost auto-pay: switch instead.
  assert.equal((await start("ana", "ai_autopay_129")).body.code, "AUTOPAY_ALREADY_ON");
  const up = await start("ana", "own_ai_upgrade_50");
  assert.equal(up.status, 409);
  assert.equal(up.body.code, "AUTOPAY_SWITCH");
  assert.equal(up.body.switchTo, "own_ai_autopay_150");
  assert.equal((await start("ana", "own_ai_3m_200")).body.code, "AUTOPAY_SWITCH");

  // A failing charge: pending, then halted -> auto-pay off and the subscription cancelled; plan keeps its days.
  await wh({ event: "subscription.pending", payload: { subscription: { entity: { id: sub.id } } } });
  assert.equal(passDoc(db, "ana").autopay.status, "pending");
  const st = await pay({ query: { action: "autopay" }, body: { op: "status" }, headers: auth("ana"), db, rzp });
  assert.equal(st.body.autopay.failing, true);
  await wh({ event: "subscription.halted", payload: { subscription: { entity: { id: sub.id } } } });
  assert.equal(passDoc(db, "ana").autopay.status, "halted");
  assert.equal(sub.status, "cancelled", "halted subscription is cancelled at Razorpay");
  assert.equal((await passLib.getPlanStatus(db, "ana")).autopay.on, false);
  assert.equal((await passLib.getPlanStatus(db, "ana")).plan, "at_cost", "paid days stay");
  // A late "activated" never revives an ended subscription.
  await wh({ event: "subscription.activated", payload: { subscription: { entity: { id: sub.id } } } });
  assert.equal(passDoc(db, "ana").autopay.status, "halted");

  // Switch: start AI at cost auto-pay again, then Your own AI auto-pay; the old one is cancelled after the new charge.
  const s3 = await start("ana", "ai_autopay_129");
  const p3 = rzp.charge(s3.body.subscriptionId);
  await wh({ event: "subscription.charged", payload: { subscription: { entity: { id: s3.body.subscriptionId } }, payment: { entity: { id: p3.id } } } });
  assert.equal(passDoc(db, "ana").autopay.subscriptionId, s3.body.subscriptionId);
  const s4 = await start("ana", "own_ai_autopay_150");
  assert.equal(s4.status, 200, JSON.stringify(s4.body));
  assert.equal(s4.body.amount, 15000);
  const p4 = rzp.charge(s4.body.subscriptionId);
  const before4 = passDoc(db, "ana").timedUntilMs;
  await wh({ event: "subscription.charged", payload: { subscription: { entity: { id: s4.body.subscriptionId } }, payment: { entity: { id: p4.id } } } });
  assert.equal(subs.get(s3.body.subscriptionId).status, "cancelled", "old auto-pay stopped");
  assert.equal(passDoc(db, "ana").autopay.subscriptionId, s4.body.subscriptionId);
  assert.equal(passDoc(db, "ana").timedPlan, "own_ai");
  assert.equal(passDoc(db, "ana").timedUntilMs - before4, 92 * DAY, "days left carry over");
  // The old subscription's cancelled event does not touch the new record.
  await wh({ event: "subscription.cancelled", payload: { subscription: { entity: { id: s3.body.subscriptionId } } } });
  assert.equal(passDoc(db, "ana").autopay.status, "active");
  // Own AI auto-pay on: AI at cost auto-pay is a downgrade -> refused.
  assert.equal((await start("ana", "ai_autopay_129")).body.code, "AUTOPAY_DOWNGRADE");

  // Turn off from Studio / site: cancelled at once, nothing more charged, days kept.
  const offBy = await pay({ query: { action: "autopay" }, body: { op: "cancel" }, headers: auth("ana"), db, rzp });
  assert.equal(offBy.status, 200, JSON.stringify(offBy.body));
  assert.equal(offBy.body.cancelled, true);
  assert.equal(subs.get(s4.body.subscriptionId).status, "cancelled");
  assert.equal(subs.get(s4.body.subscriptionId).cancelBody.cancel_at_cycle_end, false);
  assert.equal(offBy.body.autopay.on, false);
  assert.equal(offBy.body.pass.plan, "own_ai");
  const again = await pay({ query: { action: "autopay" }, body: { op: "cancel" }, headers: auth("ana"), db, rzp });
  assert.equal(again.body.alreadyOff, true);
  assert.equal((await pay({ query: { action: "autopay" }, body: { op: "cancel" }, db, rzp })).status, 401);

  // Refund of an auto-pay charge: its 92 days come off and auto-pay stops.
  const s5 = await start("cy", "own_ai_autopay_150");
  const p5 = rzp.charge(s5.body.subscriptionId);
  await wh({ event: "subscription.charged", payload: { subscription: { entity: { id: s5.body.subscriptionId } }, payment: { entity: { id: p5.id } } } });
  assert.equal((await passLib.getPlanStatus(db, "cy")).plan, "own_ai");
  const rf = await wh({ event: "refund.processed", payload: { refund: { entity: { id: "rfnd_cy", payment_id: p5.id, amount: 15000 } }, payment: { entity: { id: p5.id, invoice_id: p5.invoice_id, order_id: p5.order_id } } } });
  assert.equal(rf.body.kind, "ai_autopay", JSON.stringify(rf.body));
  assert.equal(rf.body.revoked, true);
  assert.equal((await passLib.getPlanStatus(db, "cy")).plan, "none");
  assert.equal(subs.get(s5.body.subscriptionId).status, "cancelled");
  assert.equal(passDoc(db, "cy").autopay.cancelledBy, "refund");

  // After the 4th charge the subscription completes: auto-pay off, nothing more charged.
  const s6 = await start("dee", "ai_autopay_129");
  for (let i = 0; i < 4; i++) {
    const pi = rzp.charge(s6.body.subscriptionId);
    await wh({ event: "subscription.charged", payload: { subscription: { entity: { id: s6.body.subscriptionId } }, payment: { entity: { id: pi.id } } } });
  }
  await wh({ event: "subscription.completed", payload: { subscription: { entity: { id: s6.body.subscriptionId } } } });
  const dee = await passLib.getPlanStatus(db, "dee");
  assert.equal(dee.autopay.on, false);
  assert.equal(dee.autopay.status, "completed");
  assert.ok(dee.daysLeft >= 367 && dee.daysLeft <= 368, "4 charges = 368 days");

  // USD abroad when switched on; Lifetime holders can't start auto-pay; amount mismatch refused.
  process.env.RAZORPAY_USD_ENABLED = "1";
  const us = await start("eli", "own_ai_autopay_150", { "x-vercel-ip-country": "US" });
  assert.equal(us.body.currency, "USD");
  assert.equal(us.body.amount, 189);
  delete process.env.RAZORPAY_USD_ENABLED;
  await passLib.grantPlan(db, "fay", { paymentId: "pay_fay", productId: "lifetime_1500" });
  assert.equal((await start("fay", "ai_autopay_129")).body.code, "ALREADY_UNLOCKED");
  const s7 = await start("gil", "ai_autopay_129");
  const p7 = rzp.charge(s7.body.subscriptionId);
  base.payments.get(p7.id).amount = 100;
  const bad7 = await wh({ event: "subscription.charged", payload: { subscription: { entity: { id: s7.body.subscriptionId } }, payment: { entity: { id: p7.id } } } });
  assert.equal(bad7.status, 409);
  assert.equal((await passLib.getPlanStatus(db, "gil")).plan, "none");

  // Price list and plan status carry auto-pay.
  const packs = await pay({ query: { action: "packs" }, body: {}, db, rzp });
  assert.equal(packs.body.plans.atCostAutopay.amountInr, 129);
  assert.equal(packs.body.plans.ownAiAutopay.amountInr, 150);
  assert.equal(packs.body.plans.ownAiAutopay.amountUsd, 1.89);
  assert.equal(packs.body.plans.atCostAutopay.autoRenew, true);
  assert.equal(packs.body.plans.atCost.autoRenew, false);
  assert.equal(packs.body.plans.lifetime.amountInr, 1500, "Lifetime unchanged");
}

console.log("byok: all tests passed");
