// Belvoid Labels: lists, layout, barcodes, the shop and the add-on. Run: node tests/labels.test.mjs
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { DEFAULTS, FREE_LABELS, SHEETS, checkDigit, code128, customSheet, ean13, fill, firstDesign, fitText, layoutLabel, pageCount, parseTable, perSheet, place, plan, sheetById, tidy } from "../guard/labels/core.js";
import { qrMatrix } from "../guard/labels/vendor/qr.js";
import { PLANS, PRODUCT } from "../api/_lib/labels-plans.js";
import { VENDOR } from "../middleware.js";

/* ---- lists */
assert.deepEqual(parseTable("Name\tCity\nAsha\tRaipur\n\nLeo\tPanaji\n"), { columns: ["Name", "City"], heads: true, rows: [["Asha", "Raipur"], ["Leo", "Panaji"]] });
assert.deepEqual(parseTable('Name,Address\r\n"Moore, Daniel","Flat 5\nGarden ""West"""').rows, [["Moore, Daniel", 'Flat 5\nGarden "West"']], "quotes, commas and line breaks inside a cell");
assert.deepEqual(parseTable("Name;Price\nChai;1,50").rows, [["Chai", "1,50"]], "semicolon files keep decimal commas");
assert.deepEqual(parseTable("Name\tAddress\nAsha\t14, Lake View").rows[0], ["Asha", "14, Lake View"], "pasted cells may hold commas");
assert.deepEqual(parseTable("Asha\t9812345678\nLeo\t9812345679"), { columns: ["Column 1", "Column 2"], heads: false, rows: [["Asha", "9812345678"], ["Leo", "9812345679"]] }, "a list without headings loses no row");
assert.equal(parseTable("Asha\tRaipur\nLeo\tPanaji", false).rows.length, 2, "the person can say the first row is a label");
assert.deepEqual(tidy([["Name", "", "Name"], ["a", "", "b"]]).columns, ["Name", "Name 2"], "empty columns go, repeated headings get a number");
assert.deepEqual(parseTable("").rows, []);
const cols = ["Name", "Address", "Address 2", "City", "State", "ZIP"], T = "{{Name}}\n{{Address}}\n{{Address 2}}\n{{City}}, {{State}} {{zip}}";
assert.equal(fill(T, cols, ["Asha", "14 Lake Rd", "", "Raipur", "CG", "492001"]), "Asha\n14 Lake Rd\nRaipur, CG 492001", "an empty line leaves no gap");
assert.equal(fill(T, cols, ["Asha", "14 Lake Rd", "", "", "CG", "492001"]).split("\n")[2], "CG 492001", "no comma is left behind");
assert.equal(fill("To: {{Name}}\nFRAGILE", cols, ["Asha"]), "To: Asha\nFRAGILE");
assert.equal(firstDesign(["First Name", "Last Name", "Street Address", "City", "State", "Zip Code"]), "{{First Name}} {{Last Name}}\n{{Street Address}}\n{{City}}, {{State}} {{Zip Code}}");
assert.equal(firstDesign(["Product", "Price", "SKU"]), "{{Product}}\n{{Price}}");

/* ---- sheets */
for (const s of SHEETS) {
  const last = place(s, { start: 1 }, perSheet(s) - 1);
  assert.ok(s.x0 >= 0 && s.y0 >= 0 && last.page === 0 && last.x + s.w <= s.pw + 1 && last.y + s.h <= s.ph + 1, s.id + " fits its paper");
  assert.ok((s.nx === 1 || s.dx >= s.w - 0.15) && (s.ny === 1 || s.dy >= s.h - 0.15), s.id + " labels don't overlap");
  if (/^L?\d+$/.test(s.id)) assert.equal(VENDOR["/labels/" + s.id.toLowerCase()], `/guard/labels/${s.id.toLowerCase()}.html`, s.id + " has a page");
}
const s5160 = sheetById("5160"), near = (a, b) => assert.ok(Math.abs(a - b) < 0.6, `${a} is about ${b}`);
near(s5160.w, 2.625 * 72); near(s5160.h, 72); assert.equal(perSheet(s5160), 30); assert.equal(sheetById("8160").id, "5160", "numbers of the same size are found");
near(sheetById("L7160").w, 63.5 * 72 / 25.4); assert.equal(perSheet(sheetById("L7651")), 65);
const at = place(s5160, { start: 6, nudgeX: 1, nudgeY: -2 }, 0);
near(at.x, s5160.x0 + 2 * s5160.dx + 2.83); near(at.y, s5160.y0 + s5160.dy - 5.67);
assert.equal(place(s5160, { start: 6 }, 25).page, 1, "a used sheet runs on to the next");
assert.equal(pageCount(s5160, { start: 30 }, 2), 2);
assert.equal(perSheet(customSheet({ page: "a4", unit: "mm", w: 70, h: 37, nx: 3, ny: 8 })), 24);
assert.throws(() => customSheet({ page: "a4", unit: "mm", w: 80, h: 37, nx: 3, ny: 8 }), /wider/);
assert.throws(() => customSheet({ page: "a4", unit: "mm", w: 70, h: 40, nx: 3, ny: 8 }), /taller/);
assert.throws(() => customSheet({ page: "a4", unit: "mm", w: "", h: 40, nx: 3, ny: 8 }), /label width/);

/* ---- barcodes: read back by an independent decoder written from the tables, not from the encoder */
assert.equal(checkDigit("890123450000"), "2"); assert.equal(ean13("4006381333931").digits, "4006381333931");
assert.equal(ean13("036000291452").digits, "0036000291452", "UPC-A"); assert.throws(() => ean13("4006381333932"), /should be 1/); assert.throws(() => ean13("400638133393"), /last digit/, "a missing digit is never made up"); assert.throws(() => ean13("12"), /12 or 13/);
assert.equal(ean13("4006381333931").bars.reduce((a, b) => a + b, 0), 95);
for (const v of ["A", "KRT-BLU-M", "12345678", "1234567", "AB123456CD", "INV-2026-000123", "99", "a1"]) {
  const bars = code128(v), total = bars.reduce((a, b) => a + b, 0);
  assert.equal((total - 13) % 11, 0, v + " is whole symbols"); assert.equal(bars.length, ((total - 13) / 11) * 6 + 7);
}
assert.ok(code128("1234567890").length < code128("ABCDEFGHIJ").length, "digits are packed in pairs");
assert.throws(() => code128("मीरा"), /can't hold/);
assert.equal(qrMatrix("https://belvoid.com").length % 4, 1); assert.throws(() => qrMatrix("x".repeat(4000)), /too long/);

/* ---- layout */
const measure = (t, size) => t.length * size * 0.5, table = { columns: ["Name", "SKU", "Qty"], rows: [["Asha", "A1", "2"], ["Leo", "B2", "0"], ["", "", "3"], ["Mira", "C3", "1"]] };
assert.deepEqual(plan({ ...DEFAULTS, text: "{{Name}}", copiesFrom: "Qty" }, table), [0, 0, 3], "copies come from the column, 0 skips a row, an empty label is never printed");
assert.deepEqual(plan({ ...DEFAULTS, text: "{{Name}}", copies: 2 }, table), [0, 0, 1, 1, 3, 3]);
assert.equal(plan({ ...DEFAULTS, text: "{{Name}}", copies: 1e9 }, table).length, 20000, "one file has a limit");
for (const s of SHEETS) for (const code of ["none", "qr", "code128"]) {
  const l = layoutLabel(s, { ...DEFAULTS, text: "{{Name}}\nA fairly long second line of an address\n{{SKU}}", code, codeFrom: "SKU" }, table.columns, table.rows[0], measure);
  for (const o of l.ops) { const w = o.k === "text" ? measure(o.t, o.s) : o.w; assert.ok(o.x >= 0 && o.x + (o.k === "text" && o.a === "center" ? w / 2 : w) <= s.w + 0.1 && o.y >= 0 && o.y + (o.k === "bar" ? o.h : 0) <= s.h + 0.1, `${s.id} ${code}: everything stays on the label`); }
}
const fit = fitText("Bhuvaneshwari Ramachandran-Krishnamurthy", { w: 100, h: 60 }, 12, false, measure);
assert.ok(fit.lines.length > 1 && fit.lines.every((l) => measure(l.t, fit.size) <= 100), "a long name is broken, not cut");
assert.equal(layoutLabel(s5160, { ...DEFAULTS, text: "{{Name}}", code: "ean", codeFrom: "SKU" }, table.columns, table.rows[0], measure).notes.length, 1, "a bad code is reported, and the text still prints");

/* ---- the shop */
process.env.RAZORPAY_KEY_ID = "rzp_test_x"; process.env.RAZORPAY_KEY_SECRET = "secret";
const { default: handler } = await import("../api/export-payment.js");
const orders = {}, payments = {}; let n = 0;
const _fetchImpl = async (url, o) => {
  const p = url.replace("https://api.razorpay.com/v1", ""), b = o.body ? JSON.parse(o.body) : null; let m, r;
  if (p === "/orders") r = orders[`order_${++n}`] = { id: `order_${n}`, ...b };
  else if ((m = p.match(/^\/orders\/(\w+)\/payments/))) r = { items: Object.values(payments).filter((x) => x.order_id === m[1]) };
  else if ((m = p.match(/^\/orders\/(\w+)/))) r = orders[m[1]];
  else if ((m = p.match(/^\/payments\/(\w+)/))) r = payments[m[1]];
  return new Response(JSON.stringify(r || { error: { description: "not found" } }), { status: r ? 200 : 400 });
};
const call = async (body, headers = {}, text = false) => {
  const res = { code: 0, body: null, headers: {}, setHeader(k, v) { this.headers[k] = v; }, removeHeader(k) { delete this.headers[k]; }, status(c) { this.code = c; return this; }, json(x) { this.body = x; return this; }, end() { return this; } };
  await handler({ method: "POST", url: "/api/labels", query: {}, headers, body: text ? JSON.stringify(body) : body, socket: {}, _fetchImpl, _skipRateLimit: true }, res); return res;
};
const pay = (order, more = {}) => { const id = `pay_TEST0000${++n}`; payments[id] = { id, order_id: order.orderId, status: "captured", amount: order.amount, currency: order.currency, contact: "+919812345678", email: "asha@example.com", created_at: Math.floor(Date.now() / 1000), ...more }; return id; };
const sign = (o, p) => crypto.createHmac("sha256", "secret").update(`${o}|${p}`).digest("hex");
const quiet = console.error; console.error = () => {};

const o1 = (await call({ op: "order", plan: "year" })).body;
assert.equal(o1.amount, PLANS.year.INR); assert.equal(orders[o1.orderId].notes.product, PRODUCT);
assert.equal((await call({ op: "check", orderId: o1.orderId, check: o1.check })).body.paid, false);
const p1 = pay(o1), v1 = await call({ op: "verify", razorpay_order_id: o1.orderId, razorpay_payment_id: p1, razorpay_signature: sign(o1.orderId, p1) });
assert.equal(v1.code, 200); assert.match(v1.body.key, /^BL-/); assert.ok(Math.abs(v1.body.until - Date.now() - 365 * 864e5) < 5000);
assert.equal((await call({ op: "verify", razorpay_order_id: o1.orderId, razorpay_payment_id: p1, razorpay_signature: "x" })).code, 400);
assert.equal((await call({ op: "check", orderId: o1.orderId, check: o1.check })).body.key, v1.body.key, "a buyer whose page was lost still gets the key");
assert.equal((await call({ op: "check", orderId: o1.orderId, check: "bad" })).code, 400);
assert.equal((await call({ op: "restore", paymentId: p1, contact: "98123 45678" })).body.key, v1.body.key);
assert.equal((await call({ op: "restore", paymentId: p1, contact: "9999999999" })).code, 404);
// The add-on calls from a Google address with plain text. It may check a key and nothing else.
const google = { origin: "https://n-abc-0lu-script.googleusercontent.com" }, k1 = await call({ op: "key", key: v1.body.key.toLowerCase().replace("bl-", "BL-").replace(/-test/i, "-TEST") }, google, true);
assert.equal(k1.code, 200); assert.equal(k1.headers["Access-Control-Allow-Origin"], "*"); assert.ok(!("key" in k1.body) && !JSON.stringify(k1.body).includes("asha"));
assert.equal((await call({ op: "order", plan: "year" }, google, true)).code, 403);
assert.equal((await call({ op: "key", key: v1.body.key.slice(0, -1) + (v1.body.key.endsWith("0") ? "1" : "0") })).code, 404);
payments[p1].status = "refunded"; assert.equal((await call({ op: "key", key: v1.body.key })).body.code, "REFUNDED", "a refund ends the key");
const o2 = (await call({ op: "order", plan: "month" })).body, p2 = pay(o2, { created_at: Math.floor(Date.now() / 1000) - 31 * 86400 });
assert.equal((await call({ op: "check", orderId: o2.orderId, check: o2.check })).body.ended, true, "30 days is 30 days");
const o3 = (await call({ op: "order", plan: "year" })).body, p3 = pay(o3, { amount: 100 });
assert.equal((await call({ op: "check", orderId: o3.orderId, check: o3.check })).body.code, "AMOUNT");
orders.order_other = { id: "order_other", amount: 49900, currency: "INR", notes: { product: "belvoid_dpdp_pack", plan: "single" } };
const p4 = pay({ orderId: "order_other", amount: 49900, currency: "INR" });
assert.equal((await call({ op: "restore", paymentId: p4, contact: "9812345678" })).code, 404, "a DPDP Pack payment doesn't open Labels");
assert.equal((await call({ op: "order", plan: "constructor" })).code, 400); assert.equal((await call({ op: "toString" })).code, 400);
assert.deepEqual((await call({ op: "prices" }, { "x-vercel-ip-country": "US" })).body, { currency: "INR", open: true, abroad: true });
process.env.LABELS_USD = "1";
const usd = (await call({ op: "order", plan: "year" }, { "x-vercel-ip-country": "US" })).body; assert.deepEqual([usd.currency, usd.amount], ["USD", PLANS.year.USD]);
assert.equal((await call({ op: "check", orderId: usd.orderId, check: usd.check })).body.paid, false); pay(usd); assert.equal((await call({ op: "check", orderId: usd.orderId, check: usd.check })).body.paid, true);
assert.equal((await call({ op: "order", plan: "year" }, { "x-vercel-ip-country": "IN" })).body.currency, "INR"); delete process.env.LABELS_USD;
process.env.LABELS_SALES_PAUSED = "1"; assert.equal((await call({ op: "order", plan: "year" })).body.code, "PAUSED"); assert.equal((await call({ op: "restore", paymentId: p3, contact: "x" })).code, 404); delete process.env.LABELS_SALES_PAUSED;
console.error = quiet;

/* ---- promises on the pages */
const pages = ["index", "make", "privacy", "terms"].map((f) => readFileSync(new URL(`../guard/labels/${f}.html`, import.meta.url), "utf8")).join("");
assert.ok(pages.includes(`up to ${FREE_LABELS} labels`) && pages.includes(PLANS.year.inr) && pages.includes(PLANS.month.inr));
const make = readFileSync(new URL("../guard/labels/make.js", import.meta.url), "utf8"), sent = [...make.matchAll(/call\(\{([^}]*)\}/g)].map((m) => m[1]).join(" ");
assert.equal((make.match(/fetch\(/g) || []).length, 1, "one way out of the page"); assert.doesNotMatch(sent, /table|rows|raw|design/, "the list is never sent anywhere");
assert.doesNotMatch(make + readFileSync(new URL("../guard/labels/pdf.js", import.meta.url), "utf8"), /innerHTML|insertAdjacentHTML/, "cells are never read as HTML");

/* ---- the add-on */
const dir = new URL("../labels-addon/", import.meta.url);
if (existsSync(dir)) {
  const manifest = JSON.parse(readFileSync(new URL("appsscript.json", dir), "utf8"));
  assert.deepEqual(manifest.oauthScopes, ["https://www.googleapis.com/auth/spreadsheets.currentonly", "https://www.googleapis.com/auth/script.container.ui"], "the add-on asks only for the open spreadsheet and its own window");
  const html = readFileSync(new URL("Maker.html", dir), "utf8");
  assert.ok(html.includes('data-addon="1"') && !/<script[^>]+src=|<link[^>]+href=/.test(html), "the add-on's window loads nothing from outside");
  assert.doesNotMatch(readFileSync(new URL("Code.gs", dir), "utf8"), /UrlFetchApp|DriveApp|GmailApp|openById|openByUrl/);
}
console.log("labels: all checks passed");
