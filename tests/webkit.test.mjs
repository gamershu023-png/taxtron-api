// Website Kit: the shop, keys, sealed text and the page filler. Run: node tests/webkit.test.mjs
// The paid text is sealed, so opening it for real is only checked when WEBKIT_CONTENT_KEY is set.
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { gzipSync } from "node:zlib";
import { fill, phone } from "../guard/website-kit/fill.js";
import { KIT, PRODUCT } from "../api/_lib/webkit-plans.js";
import { FACTS, SEALED } from "../api/_lib/webkit-content.js";
import { makeKey, readKey, unseal } from "../api/_lib/webkit-shop.js";

/* ---- filling a page */
assert.equal(phone("98123 45678"), "919812345678"); assert.equal(phone("+91 98123-45678"), "919812345678"); assert.equal(phone("०९८१२३४५६७८"), "919812345678");
const T = { html: '<h1>{{name}}</h1>{{#mail}}<a href="mailto:{{mail}}">m</a>{{/mail}}<ul>{{#items}}<li>{{1}}{{#2}} {{2}}{{/2}}</li>{{/items}}</ul><a href="{{site}}">s</a><a href="https://wa.me/{{tel:wa}}">w</a>', fields: [{ k: "items", type: "list" }] };
const page = fill(T, { name: '<script>x</script>"', items: "लड्डू | ₹360\n\nसमोसा", site: "javascript:alert(1)", wa: "9812345678" });
assert.equal(page, '<h1>&lt;script&gt;x&lt;/script&gt;&quot;</h1><ul><li>लड्डू ₹360</li><li>समोसा</li></ul><a href="#">s</a><a href="https://wa.me/919812345678">w</a>', "answers never become code, empty parts go");
assert.match(fill(T, { site: "instagram.com/x" }), /href="https:\/\/instagram\.com\/x"/);

/* ---- sealed text */
const key = crypto.randomBytes(32), iv = crypto.randomBytes(12), c = crypto.createCipheriv("aes-256-gcm", key, iv), data = Buffer.concat([c.update(gzipSync(JSON.stringify({ a: "पाठ" }))), c.final()]);
const sealed = Buffer.concat([iv, c.getAuthTag(), data]).toString("base64");
assert.deepEqual(unseal(sealed, key.toString("base64")), { a: "पाठ" });
for (const bad of ["", "abc", crypto.randomBytes(32).toString("base64")]) { assert.equal(unseal(sealed, bad), null); assert.equal(unseal(SEALED, bad), null); }
assert.ok(!/<html|नियम:/.test(Buffer.from(SEALED, "base64").toString("utf8")), "the paid text isn't readable in this public file");

/* ---- the shop */
const realKey = process.env.WEBKIT_CONTENT_KEY || "";
process.env.RAZORPAY_KEY_ID = "rzp_test_x"; process.env.RAZORPAY_KEY_SECRET = "secret"; delete process.env.WEBKIT_CONTENT_KEY; delete process.env.WEBKIT_SALES_PAUSED;
const { default: handler } = await import("../api/export-payment.js");
const orders = {}, payments = {}; let n = 0;
const _fetchImpl = async (url, o) => {
  const p = url.replace("https://api.razorpay.com/v1", ""), b = o.body ? JSON.parse(o.body) : null; let m, r;
  if (p === "/orders") r = orders[`order_${++n}`] = { id: `order_${n}`, ...b };
  else if ((m = p.match(/^\/orders\/(\w+)\/payments/))) r = { items: Object.values(payments).filter((x) => x.order_id === m[1]) };
  else if ((m = p.match(/^\/orders\/(\w+)/))) r = orders[m[1]];
  else if ((m = p.match(/^\/payments\/(\w+)\/capture/))) r = Object.assign(payments[m[1]], { status: "captured" });
  else if ((m = p.match(/^\/payments\/(\w+)/))) r = payments[m[1]];
  return new Response(JSON.stringify(r || { error: { description: "not found" } }), { status: r ? 200 : 400 });
};
const call = async (body, headers = {}) => {
  const res = { code: 0, body: null, setHeader() {}, removeHeader() {}, status(x) { this.code = x; return this; }, json(x) { this.body = x; return this; }, end() { return this; } };
  await handler({ method: "POST", url: "/api/website-kit", query: {}, headers, body, socket: {}, _fetchImpl, _skipRateLimit: true }, res); return res;
};
const newOrder = (product = PRODUCT) => { const id = `order_${++n}`; orders[id] = { id, amount: KIT.paise, currency: "INR", notes: { product, price: String(KIT.paise) } }; return id; };
const pay = (order_id, more = {}) => { const id = `pay_TEST0000${++n}`; payments[id] = { id, order_id, status: "captured", amount: KIT.paise, currency: "INR", contact: "+919812345678", email: "asha@example.com", ...more }; return id; };
const verify = (o, p) => call({ op: "verify", razorpay_order_id: o, razorpay_payment_id: p, razorpay_signature: crypto.createHmac("sha256", "secret").update(`${o}|${p}`).digest("hex") });
const quiet = console.error; console.error = () => {};

assert.equal((await call({ op: "order" })).code, 503, "nothing is sold while the paid text can't be opened"); assert.equal(n, 0, "and no order is made");
assert.equal((await call({ op: "nope" })).code, 400);
assert.equal((await call({ op: "order" }, { origin: "https://evil.example" })).code, 403);
const o1 = newOrder(), p1 = pay(o1), v = await verify(o1, p1);
assert.equal(v.code, 200); assert.equal(v.body.key, makeKey("secret", p1)); assert.equal(readKey("secret", v.body.key), p1);
assert.equal(readKey("other", v.body.key), null); assert.equal(readKey("secret", v.body.key.slice(0, -1) + (v.body.key.endsWith("0") ? "1" : "0")), null);
assert.equal((await call({ op: "verify", razorpay_order_id: o1, razorpay_payment_id: p1, razorpay_signature: "x" })).code, 400);
assert.equal((await call({ op: "open", key: v.body.key })).code, 503, "a good key with no text says so");
assert.equal((await call({ op: "open", key: "BW-TEST00001-000000000000" })).code, 404);
const o2 = newOrder(), p2 = pay(o2, { status: "authorized" }); assert.equal((await verify(o2, p2)).code, 200); assert.equal(payments[p2].status, "captured");
const o3 = newOrder(); assert.equal((await verify(o3, pay(o3, { amount: 100 }))).code, 409);
const o4 = newOrder("belvoid_labels"); assert.equal((await verify(o4, pay(o4))).code, 404, "another product's payment doesn't open the kit");
assert.equal((await call({ op: "restore", paymentId: p1, contact: "98123 45678" })).body.key, v.body.key);
assert.equal((await call({ op: "restore", paymentId: p1, contact: "9000000000" })).code, 404); assert.equal((await call({ op: "restore", paymentId: "x", contact: "" })).code, 400);
assert.equal((await call({ op: "check", orderId: o1, check: "x" })).code, 400);
Object.assign(payments[p1], { amount_refunded: KIT.paise, refund_status: "full", status: "refunded" });
assert.equal((await call({ op: "open", key: v.body.key })).code, 409, "a refund closes the kit");

if (realKey) {
  process.env.WEBKIT_CONTENT_KEY = realKey;
  const o = (await call({ op: "order" })).body; assert.equal(o.amount, KIT.paise);
  assert.deepEqual((await call({ op: "check", orderId: o.orderId, check: o.check })).body, { paid: false });
  pay(o.orderId); const got = (await call({ op: "check", orderId: o.orderId, check: o.check })).body; assert.equal(got.paid, true);
  const kit = (await call({ op: "open", key: got.key })).body;
  assert.equal(kit.chapters.length, FACTS.chapters); assert.equal(kit.templates.length, FACTS.templates.length);
  assert.equal(kit.prompts.flatMap((g) => g[1]).length, FACTS.prompts);
  process.env.WEBKIT_SALES_PAUSED = "1"; assert.equal((await call({ op: "order" })).code, 503); assert.equal((await call({ op: "open", key: got.key })).code, 200, "buyers keep the kit while sales are paused");
}
console.error = quiet; console.log("website kit: ok" + (realKey ? "" : " (paid text not opened: no WEBKIT_CONTENT_KEY)"));
