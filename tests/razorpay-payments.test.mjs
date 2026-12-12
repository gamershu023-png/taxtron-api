// node tests/razorpay-payments.test.mjs — credit-pack checkout, verify, webhook and refunds against a stubbed Razorpay + in-memory Firestore.
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { Readable } from "node:stream";

process.env.RAZORPAY_KEY_ID = "rzp_test_dummy";
process.env.RAZORPAY_KEY_SECRET = "test_secret";
process.env.RAZORPAY_WEBHOOK_SECRET = "hook_secret";
delete process.env.FIREBASE_SERVICE_ACCOUNT;

const { default: handler } = await import("../api/export-payment.js");

/* ---------- in-memory Firestore ---------- */
function fakeDb() {
  const store = new Map();
  const ref = (path) => ({ path });
  const snap = (path) => ({ exists: store.has(path), data: () => (store.has(path) ? { ...store.get(path) } : undefined) });
  const write = (r, data, opts) => store.set(r.path, opts?.merge ? { ...(store.get(r.path) || {}), ...data } : { ...data });
  return {
    store,
    doc: ref,
    async runTransaction(fn) {
      const pending = [];
      const out = await fn({ get: async (r) => snap(r.path), set: (r, d, o) => pending.push([r, d, o]) });
      for (const p of pending) write(...p);
      return out;
    }
  };
}

/* ---------- stubbed Razorpay ---------- */
function fakeRazorpay() {
  const orders = new Map();
  const payments = new Map();
  let n = 0;
  const calls = [];
  const fetchImpl = async (url, init) => {
    const path = url.replace("https://api.razorpay.com/v1", "");
    calls.push(`${init.method} ${path}`);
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
      const p = payments.get(m[1]);
      p.status = "captured";
      return ok(p);
    }
    m = path.match(/^\/payments\/(.+)$/);
    if (m) return ok(payments.get(decodeURIComponent(m[1])));
    return { ok: false, status: 404, json: async () => ({ error: { description: "not found" } }) };
  };
  const pay = (orderId, { status = "captured", amount } = {}) => {
    const o = orders.get(orderId);
    const p = { id: `pay_${++n}`, order_id: orderId, amount: amount ?? o.amount, status, amount_refunded: 0, refund_status: null };
    payments.set(p.id, p);
    return p;
  };
  return { fetchImpl, orders, payments, pay, calls };
}

const adminAuth = { verifyIdToken: async (t) => ({ uid: t.replace(/^tok_/, "") }) };

async function call({ url = "/api/export-payment", query = {}, body, headers = {}, method = "POST", raw, db, rzp }) {
  const req = raw ? Readable.from([Buffer.from(raw)]) : {};
  Object.assign(req, { method, url, query, headers, _fetchImpl: rzp.fetchImpl, _adminDb: db, _adminAuth: adminAuth });
  if (!raw) req.body = body;
  let statusCode = 0;
  let json;
  const res = {
    setHeader() {},
    status(c) { statusCode = c; return this; },
    json(d) { json = d; return this; },
    end() { return this; }
  };
  await handler(req, res);
  return { status: statusCode, body: json };
}

// Credit packs are no longer sold (2.12.0), but orders paid before that must still verify, credit and
// refund. This makes an order the way the old create-order did (uid from the verified token in notes).
const { CREDIT_PACKS } = await import("../api/_lib/wallet.js");
async function oldOrder(rzp, uid, packId) {
  const pack = CREDIT_PACKS[packId];
  const res = await rzp.fetchImpl("https://api.razorpay.com/v1/orders", { method: "POST", body: JSON.stringify({ amount: pack.amountPaise, currency: "INR", notes: { product: "taxtron_credit_wallet", packId, packName: pack.name, uid, userId: uid, credits: String(pack.credits) } }) });
  const o = await res.json();
  return { status: 200, body: { orderId: o.id, amount: o.amount } };
}

const sign = (orderId, paymentId) => crypto.createHmac("sha256", "test_secret").update(`${orderId}|${paymentId}`).digest("hex");
const wallet = (db, uid) => db.store.get(`users/${uid}/wallet/main`);

/* 1. Credit packs are no longer sold: every pack id (and the old export packs) gets 410 with the new plans */
{
  const db = fakeDb(), rzp = fakeRazorpay();
  for (const body of [{ packId: "creator_550", uid: "someone" }, { packId: "agency_5200" }, { tier: "single_reel" }, {}]) {
    const r = await call({ query: { action: "create-order" }, body, headers: { authorization: "Bearer tok_alice" }, db, rzp });
    assert.equal(r.status, 410, JSON.stringify(body));
    assert.equal(r.body.code, "CREDIT_PACKS_RETIRED");
    assert.ok(r.body.plans && r.body.pricingUrl.includes("/pricing"));
  }
  assert.equal(rzp.orders.size, 0, "no Razorpay order is created");
}

/* 2. Happy path: order -> pay -> verify credits once; repeated verify does not double-credit */
{
  const db = fakeDb(), rzp = fakeRazorpay();
  const auth = { authorization: "Bearer tok_alice" };
  const o = await oldOrder(rzp, "alice", "creator_550");
  assert.equal(o.body.amount, 49900);

  const p = rzp.pay(o.body.orderId);
  const v1 = await call({
    query: { action: "verify-payment" },
    // Client lies about the pack: server must ignore it.
    body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: p.id, razorpay_signature: sign(o.body.orderId, p.id), packId: "agency_5200", uid: "mallory" },
    headers: auth, db, rzp
  });
  assert.equal(v1.status, 200, JSON.stringify(v1.body));
  assert.equal(v1.body.packId, "creator_550");
  assert.equal(v1.body.balance, 30 + 550);
  assert.equal(wallet(db, "alice").balance, 580);
  assert.equal(wallet(db, "mallory"), undefined);

  const v2 = await call({
    query: { action: "verify-payment" },
    body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: p.id, razorpay_signature: sign(o.body.orderId, p.id) },
    db, rzp
  });
  assert.equal(v2.body.alreadyCredited, true);
  assert.equal(wallet(db, "alice").balance, 580);

  // Webhook for the same payment: still credited once.
  const event = JSON.stringify({ event: "payment.captured", payload: { payment: { entity: { id: p.id, order_id: o.body.orderId } } } });
  const hook = await call({
    url: "/api/razorpay-webhook", query: { action: "webhook" }, raw: event,
    headers: { "x-razorpay-signature": crypto.createHmac("sha256", "hook_secret").update(event).digest("hex") }, db, rzp
  });
  assert.equal(hook.status, 200);
  assert.equal(hook.body.alreadyCredited, true);
  assert.equal(wallet(db, "alice").balance, 580);
}

/* 3. Bad signature, wrong account, and a cheaper payment are refused */
{
  const db = fakeDb(), rzp = fakeRazorpay();
  const o = await oldOrder(rzp, "bob", "agency_5200");
  const p = rzp.pay(o.body.orderId);
  const bad = await call({ query: { action: "verify-payment" }, body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: p.id, razorpay_signature: "00".repeat(32) }, db, rzp });
  assert.equal(bad.status, 400);
  const other = await call({
    query: { action: "verify-payment" },
    body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: p.id, razorpay_signature: sign(o.body.orderId, p.id) },
    headers: { authorization: "Bearer tok_eve" }, db, rzp
  });
  assert.equal(other.status, 403);
  const cheap = rzp.pay(o.body.orderId, { amount: 100 });
  const c = await call({ query: { action: "verify-payment" }, body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: cheap.id, razorpay_signature: sign(o.body.orderId, cheap.id) }, db, rzp });
  assert.equal(c.status, 409);
  assert.equal(wallet(db, "bob"), undefined, "nothing credited");
}

/* 4. Checkout closed / payment failed: nothing is credited; an authorized payment is captured */
{
  const db = fakeDb(), rzp = fakeRazorpay();
  const o = await oldOrder(rzp, "cara", "starter_200");
  const failed = rzp.pay(o.body.orderId, { status: "failed" });
  const f = await call({ query: { action: "verify-payment" }, body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: failed.id, razorpay_signature: sign(o.body.orderId, failed.id) }, db, rzp });
  assert.equal(f.status, 402);
  assert.equal(wallet(db, "cara"), undefined);
  const auth = rzp.pay(o.body.orderId, { status: "authorized" });
  const a = await call({ query: { action: "verify-payment" }, body: { razorpay_order_id: o.body.orderId, razorpay_payment_id: auth.id, razorpay_signature: sign(o.body.orderId, auth.id) }, db, rzp });
  assert.equal(a.status, 200);
  assert.ok(rzp.calls.some((c) => c.endsWith("/capture")));
  assert.equal(wallet(db, "cara").balance, 230);
}

/* 5. Webhook alone credits (user closed the tab), then a refund takes the credits back once */
{
  const db = fakeDb(), rzp = fakeRazorpay();
  const o = await oldOrder(rzp, "dev", "studio_pro_1800");
  const p = rzp.pay(o.body.orderId);
  const hookSig = (s) => crypto.createHmac("sha256", "hook_secret").update(s).digest("hex");
  const paid = JSON.stringify({ event: "order.paid", payload: { order: { entity: rzp.orders.get(o.body.orderId) }, payment: { entity: p } } });
  const h1 = await call({ url: "/api/razorpay-webhook", query: { action: "webhook" }, raw: paid, headers: { "x-razorpay-signature": hookSig(paid) }, db, rzp });
  assert.equal(h1.body.credited, true);
  assert.equal(wallet(db, "dev").balance, 1830);
  assert.equal(wallet(db, "dev").ultraUnlocked, true);

  const forged = await call({ url: "/api/razorpay-webhook", query: { action: "webhook" }, raw: paid, headers: { "x-razorpay-signature": hookSig(paid + " ") }, db, rzp });
  assert.equal(forged.status, 400);

  // User spends 100, then half the pack is refunded.
  db.store.get("users/dev/wallet/main").balance = 1730;
  const refund = JSON.stringify({ event: "refund.processed", payload: { refund: { entity: { id: "rfnd_1", payment_id: p.id, amount: 74950 } }, payment: { entity: p } } });
  const r1 = await call({ url: "/api/razorpay-webhook", query: { action: "webhook" }, raw: refund, headers: { "x-razorpay-signature": hookSig(refund) }, db, rzp });
  assert.equal(r1.body.creditsRemoved, 900);
  assert.equal(wallet(db, "dev").balance, 830);
  const r2 = await call({ url: "/api/razorpay-webhook", query: { action: "webhook" }, raw: refund, headers: { "x-razorpay-signature": hookSig(refund) }, db, rzp });
  assert.equal(r2.body.alreadyReversed, true);
  assert.equal(wallet(db, "dev").balance, 830);

  // A payment refunded before anyone verified it is never credited.
  const o2 = await oldOrder(rzp, "dev", "starter_200");
  const p2 = rzp.pay(o2.body.orderId);
  p2.amount_refunded = 19900; p2.refund_status = "full";
  const v = await call({ query: { action: "verify-payment" }, body: { razorpay_order_id: o2.body.orderId, razorpay_payment_id: p2.id, razorpay_signature: sign(o2.body.orderId, p2.id) }, db, rzp });
  assert.equal(v.status, 409);
  assert.equal(wallet(db, "dev").balance, 830);
}

/* 6. Public price list and missing keys */
{
  const db = fakeDb(), rzp = fakeRazorpay();
  const packs = await call({ url: "/api/credit-packs", query: { action: "packs" }, method: "GET", db, rzp });
  assert.deepEqual(packs.body.packs, [], "no credit packs on sale");
  assert.equal(packs.body.creditPacksRetired, true);
  assert.ok(packs.body.plans && packs.body.aiBalanceTopups.length === 4);
  delete process.env.RAZORPAY_KEY_SECRET;
  const r = await call({ query: { action: "create-order" }, body: { packId: "ai_unlock_150" }, headers: { authorization: "Bearer tok_x" }, db, rzp });
  assert.equal(r.status, 503);
  process.env.RAZORPAY_KEY_SECRET = "test_secret";
}

console.log("razorpay payments: ok");
