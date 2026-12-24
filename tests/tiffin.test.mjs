// Belvoid Tiffin: the book's rules (guard/tiffin/core.js) and the server (api/_lib/tiffin.js). No network, no npm.
//   node tests/tiffin.test.mjs
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { account, addDays, addMonths, bill, canChange, customerOp, customerView, isDate, kitchen, kitchenView, meals, newShop, ownerOp, phoneOf, today } from "../guard/tiffin/core.js";
import { demoBook } from "../guard/tiffin/demo.js";
import { WORDS } from "../guard/tiffin/words.js";
import { handleTiffin } from "../api/_lib/tiffin.js";
import { TIFFIN_PLANS } from "../api/_lib/tiffin-plans.js";

const ist = (s) => Date.parse(s + "+05:30");
let NOW = ist("2026-12-15T10:00:00");
let n = 0;
const ctx = (now = NOW) => ({ now, touch: new Set(), rid: (k) => ("r" + ++n).padEnd(k, "x").slice(0, k) });
const code = (c, fn) => assert.throws(fn, (e) => e.code === c, c);
const make = () => {
  const book = { shop: newShop({ now: NOW, kitchenKey: "k" }), c: {}, feed: [] };
  save(book, {}, NOW - 20 * 864e5);
  return book;
};
const save = (book, a, now) => ownerOp(book, "shop.save", { name: "Test <b>Tiffin</b>", phone: "+91 98765 43210", upi: "Test@YBL", lang: "hi", meals: { ...book.shop.meals }, off: { D: [0] }, ...a }, ctx(now));
const add = (book, plan, more = {}, now) => ownerOp(book, "cust.save", { name: "Rahul", start: "2026-12-01", plan, ...more }, ctx(now));
const PER = { type: "meal", q: { L: 1, D: 1 }, rate: { L: 60, D: 50 } };

/* dates */
assert.equal(today(ist("2026-12-15T00:01:00")), "2026-12-15");
assert.equal(today(ist("2026-12-14T23:59:00")), "2026-12-14");
assert.equal(addMonths("2027-01-31", 1), "2027-02-28");
assert.equal(addMonths("2026-12-15", 1), "2027-01-15");
assert.equal(addMonths("2026-01-01", -1), "2025-12-01");
assert.ok(isDate("2028-02-29") && !isDate("2027-02-29") && !isDate("2026-13-01") && !isDate(null));
assert.equal(phoneOf("+91 98765-43210"), "9876543210");
assert.equal(phoneOf("098765 43210"), "9876543210");
code("BAD_PHONE", () => phoneOf("12345"));

/* pay per tiffin: 15 days, Sunday dinners (6 and 13 December 2026) off */
{
  const book = make(), id = add(book, PER), c = book.c[id];
  assert.equal(book.shop.name, "Test b Tiffin /b".replace(/\s+/g, " "));
  assert.equal(book.shop.upi, "test@ybl");
  assert.equal(account(c, book.shop, "2026-12-15").balance, 15 * 60 + 13 * 50);
  ownerOp(book, "meal.set", { id, date: "2026-12-10", meal: "L", q: 0 }, ctx());
  ownerOp(book, "meal.set", { id, date: "2026-12-11", meal: "D", q: 3 }, ctx());
  assert.equal(account(c, book.shop, "2026-12-15").balance, 14 * 60 + 15 * 50);
  ownerOp(book, "meal.set", { id, date: "2026-12-11", meal: "D", q: 1 }, ctx());
  assert.equal(c.days["2026-12-11D"], undefined, "going back to the usual leaves nothing behind");
  ownerOp(book, "pay.add", { id, amt: 1000, how: "cash" }, ctx());
  assert.equal(account(c, book.shop, "2026-12-15").balance, 14 * 60 + 13 * 50 - 1000);
  // Changing the weekly day off now must not change what was already billed.
  save(book, { off: { D: [0, 1], L: [0] } });
  assert.equal(account(c, book.shop, "2026-12-15").balance, 14 * 60 + 13 * 50 - 1000);
  assert.equal(meals(c, book.shop, "2026-12-20", "L"), 0);
  assert.equal(meals(c, book.shop, "2026-12-21", "D"), 0);
  // A new price from today leaves the past alone; "from the start" corrects it.
  ownerOp(book, "cust.save", { id, name: "Rahul", start: "2026-12-01", plan: { ...PER, rate: { L: 70, D: 50 } }, planFrom: "today" }, ctx());
  assert.equal(account(c, book.shop, "2026-12-15").balance, 13 * 60 + 70 + 13 * 50 - 1000);
  ownerOp(book, "cust.save", { id, name: "Rahul", start: "2026-12-01", plan: { ...PER, rate: { L: 70, D: 50 } }, planFrom: "today" }, ctx());
  assert.equal(c.plans.length, 2, "saving again without a change adds nothing");
  ownerOp(book, "cust.save", { id, name: "Rahul", start: "2026-12-01", plan: { ...PER, rate: { L: 80, D: 50 } }, planFrom: "start" }, ctx());
  assert.equal(account(c, book.shop, "2026-12-15").balance, 14 * 80 + 13 * 50 - 1000);
  // Closed for a day; stopped customers cost nothing afterwards.
  ownerOp(book, "shop.close", { date: "2026-12-15", meal: "L", on: true }, ctx());
  assert.equal(account(c, book.shop, "2026-12-15").balance, 13 * 80 + 13 * 50 - 1000);
  ownerOp(book, "cust.stop", { id, end: "2026-12-05" }, ctx());
  assert.equal(account(c, book.shop, "2026-12-31").balance, 5 * 80 + 5 * 50 - 1000);
  assert.equal(kitchen(book, "2026-12-15").rows.length, 0);
}
/* a month's bill adds up to the balance, over a month's edge */
{
  const book = make(), id = add(book, PER, { start: "2026-11-20", open: 200 }), c = book.c[id];
  ownerOp(book, "pay.add", { id, amt: 500, how: "upi", date: "2026-12-02" }, ctx());
  const nov = bill(c, book.shop, "2026-11", NOW), dec = bill(c, book.shop, "2026-12", NOW);
  assert.equal(nov.before, 200);
  assert.equal(dec.before, nov.balance);
  assert.equal(dec.before + dec.lines.reduce((x, l) => x + l.a, 0), dec.balance);
  assert.equal(dec.balance, account(c, book.shop, "2026-12-15").balance);
}
/* fixed price a month: charged on the same date, skips give money back, a change part-way gives back the unused days */
{
  const book = make(); save(book, { off: {} }, NOW - 20 * 864e5);
  const id = add(book, { type: "month", q: { L: 1, D: 1 }, price: 3000, back: 40, extra: 60 }, { start: "2026-11-10" }), c = book.c[id];
  assert.equal(account(c, book.shop, "2026-12-09").balance, 3000);
  assert.equal(account(c, book.shop, "2026-12-10").balance, 6000);
  ownerOp(book, "meal.set", { id, date: "2026-12-11", meal: "L", q: 0 }, ctx());
  ownerOp(book, "meal.set", { id, date: "2026-12-12", meal: "L", q: 2 }, ctx());
  assert.equal(account(c, book.shop, "2026-12-15").balance, 6000 - 40 + 60);
  ownerOp(book, "cust.save", { id, name: "R", start: "2026-11-10", plan: PER, planFrom: "today" }, ctx());
  const left = Math.round(3000 * 26 / 31); // 15 December to 10 January
  assert.equal(account(c, book.shop, "2026-12-15").balance, 6000 + 20 - left + 110);
}
/* a card of tiffins */
{
  const book = make(); save(book, { off: {} }, NOW - 20 * 864e5);
  const id = add(book, { type: "pack", q: { L: 1, D: 1 }, price: 1500, size: 20 }), c = book.c[id];
  assert.deepEqual([10, 11].map((d) => { const a = account(c, book.shop, "2026-12-" + d); return [a.balance, a.left]; }), [[1500, 0], [3000, 18]]);
}
/* what customers may do, and until when: lunch until 8:00, dinner until 15:00 the same day */
{
  const book = make(), id = add(book, PER), c = book.c[id], can = (op, a, now = NOW) => customerOp(book, id, op, a, ctx(now));
  assert.ok(!canChange(book.shop, "2026-12-15", "L", NOW) && canChange(book.shop, "2026-12-15", "D", NOW));
  code("TOO_LATE", () => can("my.meal", { date: "2026-12-15", meal: "L", q: 0 }));
  can("my.meal", { date: "2026-12-15", meal: "D", q: 0 });
  assert.equal(kitchen(book, "2026-12-15").total.D, 0);
  assert.equal(book.feed[0].k, "skip");
  code("CLOSED", () => can("my.meal", { date: "2026-12-20", meal: "D", q: 1 }));
  code("BAD_COUNT", () => can("my.meal", { date: "2026-12-16", meal: "L", q: 9 }));
  code("BAD_OP", () => can("pay.add", { id, amt: 5000 }));
  code("BAD_OP", () => can("constructor", {}));
  can("my.meal", { date: "2026-12-15", meal: "D", q: 1 });
  assert.deepEqual(c.days, {});
  // Pausing from today can't take back a lunch that is already cooked, and coming back can't order one that wasn't.
  can("my.pause", { from: "2026-12-15", to: "2026-12-18" });
  assert.deepEqual([meals(c, book.shop, "2026-12-15", "L"), meals(c, book.shop, "2026-12-15", "D"), meals(c, book.shop, "2026-12-18", "D"), meals(c, book.shop, "2026-12-19", "L")], [1, 0, 0, 1]);
  code("PAUSED_ALREADY", () => can("my.pause", { from: "2026-12-18", to: "2026-12-22" }));
  const later = ist("2026-12-16T12:00:00");
  can("my.resume", { from: "2026-12-15" }, later);
  assert.deepEqual([["15", "D"], ["16", "L"], ["16", "D"], ["17", "L"]].map(([d, m]) => meals(c, book.shop, "2026-12-" + d, m)), [0, 0, 1, 1]);
  assert.equal(account(c, book.shop, "2026-12-16").balance, 15 * 60 + 13 * 50);
  can("my.paid", { amt: 700 });
  assert.equal(account(c, book.shop, "2026-12-15").entries.filter((e) => e.k === "paid").length, 0, "a claim is not a payment");
  ownerOp(book, "pay.add", { id, amt: 700, claim: c.claims[0].id }, ctx());
  assert.equal(c.claims.length, 0);
  // One customer never sees another, the notes, or the link's key.
  add(book, PER, { name: "Secret Person", phone: "9812345678" });
  assert.ok(!/Secret|9812345678|"key"|"note"|kitchen/.test(JSON.stringify(customerView(book, id))));
  assert.ok(!/9812345678|"key"|balance|pays/.test(JSON.stringify(kitchenView(book, NOW))));
}
/* bad input is refused */
{
  const book = make();
  code("NO_NAME", () => add(book, PER, { name: " " })); code("NO_PRICE", () => add(book, { type: "meal", q: { L: 1 }, rate: {} })); code("NO_MEALS", () => add(book, { ...PER, q: {} }));
  code("BAD_COUNT", () => add(book, { ...PER, q: { L: -1 } })); code("BAD_AMOUNT", () => add(book, { type: "month", q: { L: 1 }, price: 1e9 })); code("BAD_DATE", () => add(book, PER, { start: "2020-01-01" }));
  code("NO_CUSTOMER", () => ownerOp(book, "cust.delete", { id: "__proto__" }, ctx())); code("BAD_OP", () => ownerOp(book, "__proto__", {}, ctx())); code("BAD_UPI", () => save(book, { upi: "a&am=1@x y" }));
  code("LOCKED", () => ownerOp(book, "cust.save", {}, { ...ctx(), locked: true }));
  assert.equal(Object.keys(book.c).length, 0);
  const ids = ownerOp(book, "cust.many", { list: [{ name: "A", phone: "9876543210" }, { name: "B", phone: "0771 222" }], plan: PER, start: "2026-12-15" }, ctx());
  assert.deepEqual(ids.map((i) => book.c[i].phone), ["9876543210", ""]);
}
/* words: both languages, the same blanks */
for (const [k, w] of Object.entries(WORDS)) { assert.equal(w.length, 2, k); assert.deepEqual(...w.map((x) => (x.match(/\{\w+\}/g) || []).sort()), k); }
for (const d of ["2026-12-24T09:00:00", "2027-03-01T23:30:00", "2026-12-27T14:00:00"]) assert.equal(Object.keys(demoBook(ist(d)).c).length, 10, "the demo opens on any day");

/* ------------------------------------------------------------------ server */
process.env.RAZORPAY_KEY_SECRET = "secret";
const docs = new Map(), DELETE = Symbol("delete");
const refOf = (path) => ({ path, get: async () => snapOf(path), set: async (v, o) => write(path, v, o), update: async (v) => patch(path, v) });
const snapOf = (path) => ({ exists: docs.has(path), data: () => structuredClone(docs.get(path)) });
const write = (p, v, o) => docs.set(p, o?.merge ? { ...docs.get(p), ...v } : structuredClone(v));
const patch = (p, v) => { const d = docs.get(p); assert.ok(d, "update needs a document"); for (const [k, x] of Object.entries(v)) { const [a, b] = k.split("."); if (b) { if (x === DELETE) delete d[a][b]; else d[a][b] = x; } else d[a] = structuredClone(x); } };
const db = {
  DELETE, doc: refOf, runTransaction: async (fn) => { const jobs = []; const r = await fn({ get: async (x) => snapOf(x.path), set: (x, v, o) => jobs.push(() => write(x.path, v, o)), update: (x, v) => jobs.push(() => patch(x.path, v)) }); jobs.forEach((j) => j()); return r; },
  batch: () => { const jobs = []; return { delete: (x) => jobs.push(() => docs.delete(x.path)), commit: async () => jobs.forEach((j) => j()) }; }
};
const rzp = { orders: {}, payments: {}, subs: {}, calls: [], subsOff: false };
const rapi = async (method, path, data) => {
  rzp.calls.push(method + " " + path);
  const bad = (m) => { throw Object.assign(new Error(m), { statusCode: 400 }); };
  if (method === "POST" && path === "/orders") { const o = { id: "order_" + ++n, ...data }; rzp.orders[o.id] = o; return o; }
  if (method === "POST" && path === "/plans") return rzp.subsOff ? bad("The requested URL was not found") : { id: "plan_1" };
  if (method === "POST" && path === "/subscriptions") { const o = { id: "sub_" + ++n, status: "created", paid_count: 0, current_end: null, ...data }; rzp.subs[o.id] = o; return o; }
  let m;
  if ((m = path.match(/^\/subscriptions\/(\w+)\/cancel$/))) { rzp.subs[m[1]].status = "cancelled"; return rzp.subs[m[1]]; }
  if ((m = path.match(/^\/subscriptions\/(\w+)$/))) return rzp.subs[m[1]] || bad("none");
  if ((m = path.match(/^\/orders\/(\w+)\/payments$/))) return { items: Object.values(rzp.payments).filter((p) => p.order_id === m[1]) };
  if ((m = path.match(/^\/orders\/(\w+)$/))) return rzp.orders[m[1]] || bad("none");
  if ((m = path.match(/^\/payments\/(\w+)\/capture$/))) { rzp.payments[m[1]].status = "captured"; return rzp.payments[m[1]]; }
  if ((m = path.match(/^\/payments\/(\w+)$/))) return rzp.payments[m[1]] || bad("none");
  throw new Error("unexpected " + path);
};
const auth = { verifyIdToken: async (x) => { if (!/^good/.test(x)) throw new Error("bad"); return { uid: x, email: x + "@example.com" }; } };
const jar = {};
async function call(who, body, { origin = "https://belvoid.com" } = {}) {
  const out = { status: 200, headers: {} };
  const res = { setHeader: (k, v) => { out.headers[k] = v; }, status(x) { out.status = x; return res; }, json(x) { out.body = structuredClone(x); return res; } };
  try { await handleTiffin({ headers: { origin, cookie: jar[who] || "" }, _adminDb: db, _adminAuth: auth, _skipRateLimit: true }, body, res, { api: rapi, keys: () => ({ keyId: "rzp_x", keySecret: "secret", testMode: false }), now: NOW }); }
  catch (e) { if (!e.statusCode) throw e; out.status = e.statusCode; out.body = { code: e.code }; }
  if (out.headers["Set-Cookie"]) jar[who] = out.headers["Set-Cookie"].split(";")[0];
  return out;
}
const does = (who, op, args) => call(who, { op: "do", do: op, args });
const refused = async (p, c) => assert.equal((await p).body.code, c);
const pay = (o, more = {}) => { const id = "pay_" + ++n; rzp.payments[id] = { id, order_id: o.id, amount: o.amount, currency: "INR", status: "captured", ...more }; return { razorpay_order_id: o.id, razorpay_payment_id: id, razorpay_signature: crypto.createHmac("sha256", "secret").update(`${o.id}|${id}`).digest("hex") }; };

await refused(call("a", { op: "book" }), "SIGN_IN");
await refused(call("a", { op: "login", token: "bad" }), "SIGN_IN");
await refused(call("a", { op: "login", token: "good1" }, { origin: "https://evil.example" }), "FOREIGN_SITE");
await refused(call("a", { op: "constructor" }), "BAD_OP");
const li = await call("a", { op: "login", token: "good1", lang: "hi" });
assert.match(li.headers["Set-Cookie"], /HttpOnly; Secure; SameSite=Lax/);
await call("b", { op: "login", token: "good2" });
const A = (await call("a", { op: "book" })).body, B = (await call("b", { op: "book" })).body;
assert.notEqual(A.id, B.id);
await call("a2", { op: "login", token: "good1" });
assert.equal((await call("a2", { op: "book" })).body.id, A.id, "signing in again finds the same book");
assert.equal(A.plan.state, "trial");
const real = jar.a; jar.a = real.slice(0, -1) + (real.endsWith("0") ? "1" : "0");
await refused(call("a", { op: "book" }), "SIGN_IN"); jar.a = real;

const shop = { name: "Annapurna", phone: "9876543210", upi: "anna@ybl", lang: "en", meals: A.book.shop.meals, off: {} };
assert.deepEqual((await does("a", "shop.save", shop)).body.code, undefined);
await does("b", "shop.save", { ...shop, name: "Other" });
let r = await does("a", "cust.save", { name: "Rahul", phone: "9812345678", start: "2026-12-01", plan: PER });
const id = r.body.result, cust = r.body.book.c[id], token = A.id + id + cust.key;
assert.equal(token.length, 25);
let my = await call("x", { op: "my", token });
assert.equal(my.body.cust.name, "Rahul"); assert.equal(my.body.cust.key, undefined);
await refused(call("x", { op: "my", token: token.slice(0, -1) + (token.endsWith("a") ? "b" : "a") }), "BAD_LINK");
await refused(call("x", { op: "my", token: B.id + id + cust.key }), "BAD_LINK");
await refused(call("x", { op: "my-do", token: "nope", do: "my.meal" }), "BAD_LINK");
my = await call("x", { op: "my-do", token, do: "my.meal", args: { date: "2026-12-16", meal: "L", q: 0 } });
assert.equal(my.body.cust.days["2026-12-16L"][0], 0);
r = await call("a", { op: "book" });
assert.equal(r.body.book.feed[0].id, id);
await refused(call("x", { op: "my-do", token, do: "pay.add", args: { id, amt: 1 } }), "BAD_OP");
await refused(does("b", "pay.add", { id, amt: 1 }), "NO_CUSTOMER");
const k = await call("x", { op: "kitchen", token: A.id + r.body.book.shop.kitchen });
assert.equal(k.body.days[1].total.L, 0); assert.equal(k.body.days[0].rows[0].name, "Rahul");
await refused(call("x", { op: "kitchen", token: A.id + "x".repeat(12) }), "BAD_LINK");
await does("a", "cust.link", { id });
await refused(call("x", { op: "my", token }), "BAD_LINK");

/* past the trial: 15 customers stay free, the 16th needs the plan */
const list = (m) => Array.from({ length: m }, (_, i) => ({ name: "P" + i }));
await does("a", "cust.many", { list: list(14), plan: PER, start: "2026-12-15" });
NOW += 31 * 864e5;
assert.deepEqual([(r = await call("a", { op: "book" })).body.plan.state, r.body.plan.locked, r.body.plan.active], ["free", false, 15]);
r = await does("a", "cust.save", { name: "Sixteenth", start: today(NOW), plan: PER });
assert.equal(r.status, 200); assert.equal(r.body.plan.locked, true);
await refused(does("a", "menu.save", { date: today(NOW), menu: { L: "x" } }), "LOCKED");
const t2 = A.id + id + r.body.book.c[id].key;
assert.equal((await call("x", { op: "my", token: t2 })).body.locked, true);
await refused(call("x", { op: "my-do", token: t2, do: "my.meal", args: { date: addDays(today(NOW), 1), meal: "L", q: 0 } }), "LOCKED");
assert.equal((await does("a", "pay.add", { id, amt: 100 })).status, 200, "money can always be recorded");

/* one month, once */
let o = (await call("a", { op: "order", plan: "month" })).body;
assert.equal(o.amount, 19900);
let sig = pay(rzp.orders[o.orderId]);
await refused(call("a", { op: "verify", ...sig, razorpay_signature: "0".repeat(64) }), "BAD_SIGNATURE");
await refused(call("b", { op: "verify", ...sig }), "NOT_FOUND");
r = await call("a", { op: "verify", ...sig });
assert.equal(r.body.plan.state, "paid"); assert.equal(r.body.plan.paidUntil, NOW + 30 * 864e5);
r = await call("a", { op: "verify", ...sig });
assert.equal(r.body.plan.paidUntil, NOW + 30 * 864e5, "the same payment counts once");
o = (await call("a", { op: "order", plan: "year" })).body;
await refused(call("a", { op: "verify", ...pay({ id: o.orderId, amount: 100 }) }), "AMOUNT");
await refused(call("a", { op: "verify", ...pay({ id: o.orderId, amount: 199900 }, { amount_refunded: 199900, status: "refunded" }) }), "REFUNDED");
await refused(call("a", { op: "order", plan: "toString" }), "BAD_PLAN");
rzp.payments = {};
/* the page was lost after paying: opening the app collects it, and an authorised payment is captured */
pay({ id: o.orderId, amount: 199900 }, { status: "authorized" });
NOW += 60e3;
const until = r.body.plan.paidUntil;
r = await call("a", { op: "book" });
assert.equal(r.body.plan.paidUntil, until + 365 * 864e5);
assert.equal((await call("a", { op: "book" })).body.plan.paidUntil, until + 365 * 864e5);

/* every month by itself */
rzp.subsOff = true;
const err = console.error; console.error = () => {};
await refused(call("b", { op: "auto" }), "NO_AUTO");
console.error = err; rzp.subsOff = false;
const sub = (await call("b", { op: "auto" })).body.subscriptionId;
assert.equal(rzp.subs[sub].notes.shop, B.id);
const subSig = { razorpay_subscription_id: sub, razorpay_payment_id: "pay_s", razorpay_signature: crypto.createHmac("sha256", "secret").update(`pay_s|${sub}`).digest("hex") };
await refused(call("a", { op: "verify", ...subSig }), "NOT_FOUND");
rzp.subs[sub].status = "authenticated";
r = await call("b", { op: "verify", ...subSig });
assert.equal(r.body.plan.paidUntil, NOW + 2 * 864e5, "open while the first charge goes through"); assert.ok(r.body.plan.auto);
await refused(call("b", { op: "auto" }), "AUTO_ON"); await refused(call("b", { op: "erase", name: "Other" }), "STOP_AUTO_FIRST");
const charge = () => Object.assign(rzp.subs[sub], { status: "active", paid_count: rzp.subs[sub].paid_count + 1, current_end: Math.floor((NOW + 30 * 864e5) / 1000) });
NOW += 864e5; charge();
r = await call("b", { op: "book" });
assert.equal(r.body.plan.paidUntil, rzp.subs[sub].current_end * 1000);
rzp.calls.length = 0; await call("b", { op: "book" }); assert.equal(rzp.calls.length, 0, "Razorpay is only asked near the end of the month");
NOW += 30 * 864e5; charge();
assert.equal((await call("b", { op: "book" })).body.plan.paidUntil, rzp.subs[sub].current_end * 1000, "the next month is found without a webhook");
r = await call("b", { op: "stop" });
assert.equal(rzp.subs[sub].status, "cancelled"); assert.equal(r.body.plan.auto, null); assert.equal(r.body.plan.state, "paid", "paid days are kept");
process.env.TIFFIN_SALES_PAUSED = "1"; await refused(call("b", { op: "order", plan: "month" }), "PAUSED"); delete process.env.TIFFIN_SALES_PAUSED;

/* erase */
await refused(call("b", { op: "erase", name: "wrong" }), "NAME_MISMATCH");
const kept = jar.b;
assert.equal((await call("b", { op: "erase", name: "other" })).status, 200);
jar.b = kept; await refused(call("b", { op: "book" }), "SIGN_IN");
assert.deepEqual([...docs.keys()].filter((x) => /good2/.test(x) || x.endsWith(B.id)), []);
assert.equal(TIFFIN_PLANS.month.paise, 19900);
console.log("tiffin: all checks passed");
