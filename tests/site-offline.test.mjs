// Offline switch (middleware.js) + payments pause (BELVOID_PAYMENTS_PAUSED). Run: node tests/site-offline.test.mjs
import assert from "node:assert/strict";
import mw from "../middleware.js";
import handler from "../api/export-payment.js";

const pass = (r) => r.headers.get("x-middleware-next") === "1";
delete process.env.BELVOID_SITE_OFFLINE;
const page = mw(new Request("https://belvoid.com/studio/"));
assert.equal(page.status, 503);
assert.match(await page.text(), /isn't available right now/);
const api = mw(new Request("https://belvoid.com/api/ai-assist", { method: "POST" }));
assert.equal(api.status, 503);
assert.equal((await api.json()).code, "SITE_OFFLINE");
assert.equal(mw(new Request("https://belvoid.com/api/create-export-order", { method: "POST" })).status, 503);
assert.ok(pass(mw(new Request("https://belvoid.com/api/razorpay-webhook", { method: "POST" }))));
assert.ok(pass(mw(new Request("https://belvoid.com/api/export-payment?action=webhook", { method: "POST" }))));
assert.ok(!pass(mw(new Request("https://belvoid.com/api/export-payment?action=create-order", { method: "POST" }))));
process.env.BELVOID_SITE_OFFLINE = "0";
assert.ok(pass(mw(new Request("https://belvoid.com/"))));
delete process.env.BELVOID_SITE_OFFLINE;

function fakeRes() {
  return { code: 0, body: null, headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; }, end() { return this; } };
}
process.env.BELVOID_PAYMENTS_PAUSED = "1";
const res = fakeRes();
await handler({ method: "POST", url: "/api/create-export-order", query: {}, headers: {}, body: { packId: "ai_unlock_150" }, socket: {} }, res);
assert.equal(res.code, 503);
assert.equal(res.body.code, "PAYMENTS_PAUSED");
delete process.env.BELVOID_PAYMENTS_PAUSED;
console.log("site offline: ok");
