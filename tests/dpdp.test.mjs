// DPDP Pack: documents, licence keys and the Razorpay purchase, with a stand-in Razorpay. Run: node tests/dpdp.test.mjs
import assert from "node:assert/strict";
import crypto from "node:crypto";
import handler from "../api/export-payment.js";
import { buildPack, cleanAnswers, exampleAnswers, DOC_LIST } from "../api/_lib/dpdp-pack.js";
import { TRADES, ITEMS, SHARES, KEEP, SERVICES } from "../api/_lib/dpdp-content.js";
import { signLicence, readLicence } from "../api/_lib/dpdp-shop.js";
import { PLANS } from "../api/_lib/dpdp-plans.js";

/* documents */
for (const i of Object.values(ITEMS)) assert.ok(i.en && i.hi && i.why.en && i.why.hi && KEEP[i.keep], i.en);
for (const t of TRADES) {
  assert.ok(t.items.every((i) => ITEMS[i]) && t.shares.every((s) => SHARES[s]) && t.watch.length === 3 && SERVICES[t.id].en && SERVICES[t.id].hi, t.id);
  const docs = buildPack(exampleAnswers(t), { paid: true });
  assert.equal(docs.length, DOC_LIST.length - (t.cctv ? 0 : 1), t.id);
  for (const d of docs) assert.doesNotMatch(d.html, /undefined|null|\[object|NaN/, `${t.id} ${d.id}`);
  for (const id of ["notice-en", "notice-hi"]) {
    const n = docs.find((d) => d.id === id).html;
    // Rule 3: each item and its purpose, how to withdraw, how to use rights, how to complain, and a contact.
    for (const i of t.items) assert.ok(n.includes(ITEMS[i][id.slice(-2)]) && n.includes(ITEMS[i].why[id.slice(-2)]));
    assert.match(n, /Data Protection Board of India/); assert.match(n, /98765 43210/); assert.match(n, /90/); assert.match(n, /dpbi\.gov\.in/); assert.ok(n.includes(SERVICES[t.id][id.slice(-2)]));
  }
  const consent = docs.find((d) => d.id === "consent-en").html;
  assert.equal(/lawful guardian/.test(consent), Boolean(t.children), t.id + " parent part only for children");
  assert.doesNotMatch(consent, /&#9745;|&#9746;/, "no box is ticked in advance");
}
const base = exampleAnswers(TRADES[0]);
assert.deepEqual(buildPack(base).map((d) => d.id), ["notice-en"], "only the English notice is free");
const evil = buildPack({ ...base, name: "<img src=x onerror=alert(1)>", person: "A\u202eB\n\"'" }, { paid: true });
for (const d of evil) { assert.ok(!d.html.includes("<img"), d.id); assert.ok(!d.html.includes("\u202e")); }
for (const [k, v] of [["name", " "], ["phone", "call me"], ["email", "a@b"], ["items", ["nope"]], ["trade", "__proto__"], ["website", "javascript:alert(1)"]]) {
  assert.throws(() => cleanAnswers({ ...base, [k]: v }), (e) => e.statusCode === 400 && e.field === k, k);
}

/* licence keys */
const key = signLicence("s", { paymentId: "pay_1", plan: "single" });
assert.equal(readLicence("s", key).plan, "single");
assert.equal(readLicence("other", key), null);
assert.equal(readLicence("s", key.slice(0, -1) + (key.endsWith("0") ? "1" : "0")), null);
assert.equal(readLicence("s", key, Date.now() + 366 * 864e5), null, "expires");
for (const junk of ["", "a", "a.b.c", null, {}]) assert.equal(readLicence("s", junk), null);

/* shop */
process.env.RAZORPAY_KEY_ID = "rzp_test_x"; process.env.RAZORPAY_KEY_SECRET = "secret";
process.env.BELVOID_PAYMENTS_PAUSED = "1"; // the retired Studio's switch must not close this shop
const orders = {}, payments = {};
const razorpay = async (url, init) => {
  const path = new URL(url).pathname.replace("/v1", ""), body = init.body && JSON.parse(init.body);
  if (path.endsWith("/payments")) { const o = path.split("/")[2]; return { ok: true, status: 200, json: async () => ({ items: Object.values(payments).filter((p) => p.order_id === o) }) }; }
  const json = (d, status = 200) => ({ ok: status < 400, status, json: async () => d });
  if (path === "/orders") { const o = { id: "order_" + Object.keys(orders).length, ...body }; orders[o.id] = o; return json(o); }
  const [, kind, id, act] = path.split("/");
  const hit = (kind === "orders" ? orders : payments)[id];
  if (!hit) return json({ error: { description: "The id provided does not exist" } }, 400);
  if (act === "capture" && hit.autoCaptured) { hit.status = "captured"; return json({ error: { description: "This payment has already been captured" } }, 400); }
  if (act === "capture") { assert.equal(body.amount, hit.amount); hit.status = "captured"; return json(hit); }
  return json(hit);
};
async function call(body, headers = {}) {
  const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(c) { this.code = c; return this; }, json(d) { this.data = d; return this; }, end() { return this; } };
  await handler({ method: "POST", url: "/api/dpdp", query: { action: "dpdp" }, headers, body, _skipRateLimit: true, _fetchImpl: razorpay }, res);
  return { status: res.code, ...res.data };
}
const sign = (o, p) => crypto.createHmac("sha256", "secret").update(`${o}|${p}`).digest("hex");
function pay(orderId, id, extra = {}) { payments[id] = { id, order_id: orderId, amount: orders[orderId].amount, currency: "INR", status: "captured", email: "Shop@Example.com", contact: "+919876543210", ...extra }; return { op: "verify", razorpay_order_id: orderId, razorpay_payment_id: id, razorpay_signature: sign(orderId, id) }; }

assert.equal((await call({ op: "notice", answers: base })).docs.length, 1);
assert.equal((await call({ op: "notice", answers: { ...base, phone: "" } })).field, "phone");
assert.equal((await call({ op: "pack", answers: base, key: "x.y" })).code, "LOCKED");
assert.equal((await call({ op: "order", plan: "constructor" })).code, "BAD_PLAN");
const o = await call({ op: "order", plan: "single" });
assert.equal(o.amount, 49900); assert.equal(PLANS.single.price, "₹499");
assert.deepEqual(orders[o.orderId].notes, { product: "belvoid_dpdp_pack", plan: "single" }, "no buyer details in the order");
const good = pay(o.orderId, "pay_AAAAAAAAAA", { status: "authorized" });
assert.equal((await call({ ...good, razorpay_signature: "0".repeat(64) })).code, "BAD_SIGNATURE");
const v = await call(good);
assert.ok(v.key, "verified, and an authorized payment is captured");
assert.equal((await call({ op: "pack", key: v.key, answers: base })).docs.length, DOC_LIST.length - 1);
// restore
for (const contact of ["shop@example.com", "98765 43210", "+91 98765-43210"]) assert.ok((await call({ op: "restore", paymentId: "pay_AAAAAAAAAA", contact })).key, contact);
for (const contact of ["", "other@example.com", "43210", "9999999999"]) assert.equal((await call({ op: "restore", paymentId: "pay_AAAAAAAAAA", contact })).code, "NOT_FOUND", contact);
assert.equal((await call({ op: "restore", paymentId: "pay_ZZZZZZZZZZ", contact: "9876543210" })).code, "NOT_FOUND");
assert.equal((await call({ op: "restore", paymentId: "../orders", contact: "9876543210" })).code, "BAD_ID");
// refunded, someone else's product, wrong amount, not captured
payments.pay_AAAAAAAAAA.amount_refunded = 49900;
assert.equal((await call({ op: "restore", paymentId: "pay_AAAAAAAAAA", contact: "9876543210" })).code, "REFUNDED");
orders.order_other = { id: "order_other", amount: 49900, currency: "INR", notes: { product: "ai_plan" } };
assert.equal((await call(pay("order_other", "pay_BBBBBBBBBB"))).code, "NOT_FOUND");
const o2 = await call({ op: "order", plan: "adviser" });
assert.equal((await call(pay(o2.orderId, "pay_CCCCCCCCCC", { amount: 100 }))).code, "AMOUNT");
assert.equal((await call(pay(o2.orderId, "pay_DDDDDDDDDD", { status: "created" }))).code, "PENDING");
// Paid by UPI after the page was gone: the order itself opens the pack, but only for the browser that made it.
const o3 = await call({ op: "order", plan: "adviser" }), ask = { op: "check", orderId: o3.orderId, check: o3.check };
assert.deepEqual(await call(ask), { status: 200, paid: false });
pay(o3.orderId, "pay_EEEEEEEEEE", { status: "failed" });
assert.equal((await call(ask)).paid, false, "a failed attempt opens nothing");
pay(o3.orderId, "pay_FFFFFFFFFF", { status: "authorized", autoCaptured: true, created_at: Math.floor(Date.now() / 1000) - 300 * 86400 });
const late = await call(ask);
assert.equal(late.plan, "adviser", "found, although Razorpay captured it first"); assert.equal(late.paymentId, "pay_FFFFFFFFFF");
assert.ok(readLicence("secret", late.key).expires < Date.now() + 66 * 864e5, "the year runs from the payment, not from the day it is opened again");
for (const check of ["", "0".repeat(64), o.check]) assert.equal((await call({ ...ask, check })).code, "BAD_ORDER");
assert.equal((await call({ ...ask, orderId: "../payments" })).code, "BAD_ORDER");
payments.pay_FFFFFFFFFF.created_at -= 100 * 86400;
assert.equal((await call({ op: "restore", paymentId: "pay_FFFFFFFFFF", contact: "9876543210" })).code, "EXPIRED");
payments.pay_FFFFFFFFFF.email = "void@razorpay.com";
assert.equal((await call({ op: "restore", paymentId: "pay_FFFFFFFFFF", contact: "void@razorpay.com" })).code, "NOT_FOUND", "Razorpay's filler email opens nothing");
for (const origin of ["https://spam.example", "https://belvoid.com.spam.example"]) assert.equal((await call({ op: "order", plan: "single" }, { origin })).code, "FOREIGN_SITE", "other websites can't open orders");
assert.ok((await call({ op: "order", plan: "single" }, { origin: "https://belvoid.com" })).orderId);
process.env.DPDP_SALES_PAUSED = "1";
assert.equal((await call({ op: "order", plan: "single" })).code, "PAUSED");
assert.equal((await call({ op: "nope" })).code, "BAD_OP");
console.log("dpdp: all passed");
