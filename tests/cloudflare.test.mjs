// belvoid.com on Cloudflare (scripts/cloudflare) behaves like Vercel. Run: node tests/cloudflare.test.mjs
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), CF = join(ROOT, "scripts/cloudflare"), DIST = join(CF, "dist");

for (const k of Object.keys(process.env)) if (/^(RAZORPAY|FIREBASE|WEBKIT|DPDP|LABELS|BELVOID|ENABLE_LEGACY)/.test(k)) delete process.env[k];
Object.assign(process.env, { RAZORPAY_KEY_ID: "rzp_test_x", RAZORPAY_KEY_SECRET: "test-secret", RAZORPAY_WEBHOOK_SECRET: "hook-secret" });
execFileSync("node", [join(CF, "build.mjs")]);

const { default: worker } = await import("../scripts/cloudflare/worker.mjs");
const { VENDOR } = await import("../middleware.js");
const { writeFor, encode, decode } = await import("../scripts/cloudflare/firestore-lite.mjs");
const { default: vercel } = await import("../vercel.json", { with: { type: "json" } });

const env = { ASSETS: { fetch: async (r) => {
  const f = join(DIST, decodeURIComponent(new URL(r.url).pathname));
  if (!existsSync(f) || !statSync(f).isFile()) return new Response(null, { status: 404 });
  return new Response(r.method === "HEAD" ? null : readFileSync(f), { headers: { "Content-Type": "x/y", "Cache-Control": "from-assets" } });
} } };
const get = (path, init = {}) => worker.fetch(new Request(path.startsWith("http") ? path : "https://belvoid.com" + path, init), env);

// Every page opens, with the headers vercel.json gives that address.
for (const [path, file] of Object.entries(VENDOR)) {
  const r = await get(path);
  assert.equal(r.status, 200, path);
  assert.deepEqual(Buffer.from(await r.arrayBuffer()), readFileSync(join(ROOT, file)), path);
  assert.equal(r.headers.get("x-content-type-options"), "nosniff", path);
  assert.equal(r.headers.get("x-middleware-rewrite"), null, path);
}
const csp = async (p) => (await get(p)).headers.get("content-security-policy");
for (const p of ["/", "/guard", "/pricing", "/dpdp/hindi", "/labels", "/labels/5160", "/website-kit/read", "/launch-videos", "/pdf-repair/checker"]) assert.match(await csp(p), /script-src 'self'/, p);
for (const p of ["/dpdp", "/labels/make", "/website-kit"]) assert.doesNotMatch(await csp(p), /script-src/, p + " loads Razorpay checkout");
assert.match((await get("/llms.txt")).headers.get("content-type"), /text\/plain/);
assert.match((await get("/legacy/studio-refunds")).headers.get("x-robots-tag"), /noindex/);
assert.equal((await get("/legacy/studio-refunds")).status, 200);

// Retired pages, unknown pages, redirects, internal files.
assert.equal((await get("/studio/")).status, 410);
assert.equal((await get("/nope")).status, 404);
assert.equal((await get("/guard/nope.png")).status, 404);
for (const p of ["/scripts/cloudflare/worker.mjs", "/package.json", "/api/_lib/webkit-content.js", "/belvoid-guard/README.md"]) assert.notEqual((await get(p)).status, 200, p);
for (const [from, status, to] of [["/contact", 308, "/about#contact"], ["/download", 307, vercel.redirects.find((r) => r.source === "/download").destination],
  ["https://taxtron.in/labels?x=1", 308, "https://belvoid.com/labels?x=1"], ["https://www.belvoid.com/dpdp", 308, "https://belvoid.com/dpdp"], ["http://belvoid.com/dpdp", 308, "https://belvoid.com/dpdp"]]) {
  const r = await get(from);
  assert.equal(r.status, status, from);
  assert.equal(r.headers.get("location"), to, from);
}
assert.equal((await get("/", { method: "POST" })).status, 405);
assert.equal((await get("/api/ai-assist", { method: "POST" })).status, 503);
assert.match((await get("https://belvoid-site.example.workers.dev/")).headers.get("x-robots-tag"), /noindex/);
assert.equal((await get("/")).headers.get("x-robots-tag"), null);

const { exampleAnswers } = await import("../api/_lib/dpdp-pack.js");
const { TRADES } = await import("../api/_lib/dpdp-content.js");
const base = exampleAnswers(TRADES[0]);

// Shops: price by country, order, verify, and a visitor can't fake their country.
const calls = [], realFetch = globalThis.fetch;
globalThis.fetch = async (u, init) => {
  calls.push([String(u), init]);
  if (String(u).endsWith("/v1/orders")) return Response.json({ id: "order_1", ...JSON.parse(init.body) });
  if (String(u).endsWith("/v1/orders/order_1")) return Response.json({ id: "order_1", amount: 49900, currency: "INR", notes: { product: calls[0] && JSON.parse(calls[0][1].body).notes.product, plan: "solo" } });
  throw new Error("unexpected call " + u);
};
const post = (path, body, headers = {}) => get(path, { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body), headers: { "Content-Type": "application/json", origin: "https://belvoid.com", ...headers } });
let r = await post("/api/dpdp", { op: "notice", answers: base });
assert.equal(r.status, 200);
assert.ok((await r.json()).docs);
const { PLANS } = await import("../api/_lib/dpdp-plans.js");
r = await post("/api/dpdp", { op: "order", plan: Object.keys(PLANS)[0] });
assert.equal(r.status, 200);
assert.equal((await r.json()).orderId, "order_1");
assert.match(calls[0][1].headers.Authorization, /^Basic /);
assert.equal((await post("/api/dpdp", { op: "order" }, { origin: "https://evil.example" })).status, 403);
assert.equal((await post("/api/dpdp", "{bad")).status, 400);
r = await post("/api/labels", { op: "prices" }, { "cf-ipcountry": "US", "x-vercel-ip-country": "IN" });
assert.deepEqual(await r.json(), { currency: "INR", open: true, abroad: true });
r = await post("/api/labels", JSON.stringify({ op: "prices" }), { "Content-Type": "text/plain", origin: "https://script.googleusercontent.com", "cf-ipcountry": "IN" });
assert.equal(r.headers.get("access-control-allow-origin"), "*");
assert.equal((await r.json()).abroad, false);
r = await get("https://t.workers.dev/api/dpdp", { method: "POST", body: JSON.stringify({ op: "notice", answers: base }), headers: { "Content-Type": "application/json", origin: "https://t.workers.dev" } });
assert.equal(r.status, 200, "a test address can use its own shop");

// Webhook: the signature covers the exact bytes, spaces and Hindi included.
const raw = '{ "event" : "payment.failed",  "note":"नमस्ते" }';
const sign = (s) => crypto.createHmac("sha256", "hook-secret").update(s).digest("hex");
r = await post("/api/razorpay-webhook", raw, { "x-razorpay-signature": sign(raw) });
assert.deepEqual([r.status, (await r.json()).ignored], [200, "payment.failed"]);
assert.equal((await post("/api/razorpay-webhook", raw, { "x-razorpay-signature": sign(raw + " ") })).status, 400);
globalThis.fetch = realFetch;

// Firestore writes.
assert.deepEqual(decode(encode({ a: [1, 1.5, "x", null, true], b: { c: {} } })), { a: [1, 1.5, "x", null, true], b: { c: {} } });
assert.throws(() => encode({ a: undefined }), /can't store value\.a/);
assert.deepEqual(writeFor("n", { a: 1, "/p": { x: 2, e: {} } }, { merge: true }).updateMask.fieldPaths, ["a", "`/p`.x", "`/p`.e"]);
console.log("cloudflare: ok");
