// belvoid.com visit totals (api/_lib/site-counts.js, guard/site.js). Run: node tests/site-counts.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import handler from "../api/export-payment.js";
import { handleCount, sourceOf, dayOf } from "../api/_lib/site-counts.js";
import { OUTPUTS } from "../scripts/build-guard.mjs";

const saved = {};
const merge = (a, b) => { for (const [k, v] of Object.entries(b)) if (v && typeof v === "object") merge((a[k] ||= {}), v); else a[k] = (a[k] || 0) + v; };
const _adminDb = {
  runTransaction() { throw new Error("the counter must not save rate limits (they hold a hashed IP address)"); },
  doc() { return this.runTransaction(); },
  collection: (c) => ({ doc: (id) => ({ id: `${c}/${id}`, async set(d, o) { assert.deepEqual(o, { merge: true }); merge((saved[`${c}/${id}`] ||= {}), d); } }) }),
  getAll: async (...refs) => refs.map((r) => ({ exists: r.id in saved, data: () => saved[r.id] }))
};
const now = Date.parse("2026-12-23T20:00:00Z");   // already the 24th in India
const UA = "Mozilla/5.0 (Windows NT 10.0) Chrome/140";
let n = 0;
async function call(method, body, headers = {}, extra = {}) {
  const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(c) { this.code = c; return this; }, json(d) { this.body = d; return this; }, end() { return this; } };
  await handleCount({ method, body, query: extra.query || {}, headers: { "user-agent": UA, origin: "https://belvoid.com", "x-forwarded-for": extra.ip || `10.0.${n >> 8}.${n++ & 255}`, ...headers }, _adminDb }, res, { now, increment: (x) => x });
  return res;
}
const day = "site_counts/2026-12-24";

assert.equal(dayOf(now), "2026-12-24");
assert.equal((await call("POST", { p: "/dpdp", e: "view" })).code, 204);
await call("POST", { p: "/dpdp", e: "visit", r: "www.google.co.in" });
await call("POST", JSON.stringify({ p: "/dpdp", e: "buy" }));
await call("POST", { p: "/", e: "visit", r: "" });
assert.deepEqual(saved, { [day]: { pages: { "/dpdp": { view: 1, visit: 1, buy: 1 }, "/": { visit: 1 } }, from: { google: 1, direct: 1 } } }, "only totals are saved");

// Made-up pages and events, bots and odd bodies are ignored and leave no text behind.
const before = JSON.stringify(saved);
for (const b of [{ p: "/nope", e: "view" }, { p: "/", e: "hack" }, { p: "__proto__", e: "view" }, { p: "/", e: "constructor" }, { p: "/numbers", e: "view" }, null, "x{", { p: ["/"], e: 1 }]) assert.equal((await call("POST", b)).code, 204);
for (const ua of ["Googlebot/2.1", "curl/8", "HeadlessChrome/140"]) await call("POST", { p: "/", e: "view" }, { "user-agent": ua });
assert.equal(JSON.stringify(saved), before);

for (const [h, s] of [["", "direct"], ["mail.google.com", "email"], ["gemini.google.com", "AI chat"], ["google.com", "google"], ["notgoogle.com", "other"], ["l.instagram.com", "instagram"], ["evil.example<script>", "other"], ["t.co", "x"], ["belvoid.atlassian.net", "atlassian"]]) assert.equal(sourceOf(h), s, h);

// One address can't flood the totals.
let last;
for (let i = 0; i < 81; i++) last = await call("POST", { p: "/about", e: "view" }, {}, { ip: "9.9.9.9" });
assert.equal(last.code, 429);
assert.equal(saved[day].pages["/about"].view, 80);

// Reading needs the key.
// Scripts and other websites can't add to the totals.
{ const were = JSON.stringify(saved);
  for (const origin of ["", "null", "https://spam.example", "https://belvoid.com.spam.example"]) assert.equal((await call("POST", { p: "/dpdp", e: "buy" }, { origin })).code, 204);
  assert.equal(JSON.stringify(saved), were, "nothing counted"); }

for (const headers of [{}, { authorization: "Bearer wrong" }, { authorization: "Bearer " }]) { const r = await call("GET", null, headers); assert.equal(r.code, 401); assert.ok(!r.body.days); }
if (process.env.NUMBERS_KEY) {
  const r = await call("GET", null, { authorization: `Bearer ${process.env.NUMBERS_KEY}` }, { query: { days: "3" } });
  assert.deepEqual(r.body.days.map((d) => d.day), ["2026-12-24", "2026-12-23", "2026-12-22"]);
  assert.equal(r.body.days[0].pages["/dpdp"].buy, 1);
}
assert.equal((await call("DELETE")).code, 405);

// The address reaches the counter, not the payment code.
{ const res = { setHeader() {}, status(c) { this.code = c; return this; }, json(d) { this.body = d; return this; }, end() { return this; } };
  await handler({ method: "GET", url: "/api/count", query: { action: "count" }, headers: {}, _adminDb }, res); assert.equal(res.code, 401); assert.equal(res.body.code, "BAD_KEY"); }

// What the pages promise about the counter (the cookie choice is in guard/consent.js): no cookie, nothing kept on the device, tracking signals respected, no old "no analytics" claim.
const site = readFileSync(new URL("../guard/site.js", import.meta.url), "utf8");
assert.doesNotMatch(site, /document\.cookie|setItem|sessionStorage|indexedDB|innerHTML/);
assert.match(site, /globalPrivacyControl/); assert.match(site, /doNotTrack/);
for (const f of ["privacy.html", "pdf-repair/privacy.html", "launch-videos/terms.html", "dpdp/privacy.html", "gantt/privacy.html", "about.html"]) assert.match(OUTPUTS[f], /daily totals|For each day and page it stores totals/, f + " tells visitors about the count");
for (const [f, x] of Object.entries(OUTPUTS)) assert.doesNotMatch(x, /loads? no analytics|No tracking here/i, f);
console.log("site counts: all passed");
