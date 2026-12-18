// Vendor site routing + legacy offline switch (middleware.js) + payments pause (BELVOID_PAYMENTS_PAUSED). Run: node tests/site-offline.test.mjs
import assert from "node:assert/strict";
import mw from "../middleware.js";
import handler from "../api/export-payment.js";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const pass = (r) => r.headers.get("x-middleware-next") === "1";
const target = (r) => (r.headers.get("x-middleware-rewrite") || "").replace("https://belvoid.com", "");
const req = (path, init) => mw(new Request("https://belvoid.com" + path, init));
delete process.env.BELVOID_SITE_OFFLINE;
delete process.env.ENABLE_LEGACY_SITE;

// Vendor site (default): Belvoid Guard pages are served from /guard/.
for (const [path, file] of Object.entries({
  "/": "/guard/index.html", "/security": "/guard/security.html", "/security/": "/guard/security.html",
  "/privacy": "/guard/privacy.html", "/terms": "/guard/terms.html", "/docs": "/guard/docs.html",
  "/support": "/guard/support.html", "/robots.txt": "/guard/robots.txt", "/sitemap.xml": "/guard/sitemap.xml"
})) {
  const r = req(path);
  assert.equal(target(r), file, path);
  assert.ok(existsSync(join(ROOT, file)), file + " exists");
}
assert.ok(pass(req("/guard/guard.css")));
assert.ok(pass(req("/guard/fonts/geist-latin-wght-normal.woff2")));
// Old Studio policies stay reachable for existing customers, noindex.
const legal = req("/legacy/studio-refunds");
assert.equal(target(legal), "/refund/index.html");
assert.match(legal.headers.get("x-robots-tag"), /noindex/);
assert.ok(pass(req("/assets/site/site.css")));
// Legacy consumer pages: 410 Gone + noindex, nofollow. Files are still in the repo.
for (const path of ["/studio/", "/edit", "/create", "/explore/", "/tools/pdf-merge", "/books", "/proof", "/pricing", "/updates", "/download-old"]) {
  const r = req(path);
  assert.equal(r.status, 410, path);
  assert.equal(r.headers.get("x-robots-tag"), "noindex, nofollow", path);
}
assert.match(await req("/studio").text(), /has been retired/);
assert.ok(existsSync(join(ROOT, "studio/index.html")) && existsSync(join(ROOT, "edit/index.html")), "legacy files kept");
// APIs stay paused; the Razorpay webhook keeps working.
const api = req("/api/ai-assist", { method: "POST" });
assert.equal(api.status, 503);
assert.equal((await api.json()).code, "SITE_OFFLINE");
assert.equal(req("/api/create-export-order", { method: "POST" }).status, 503);
assert.ok(pass(req("/api/razorpay-webhook", { method: "POST" })));
assert.ok(pass(req("/api/export-payment?action=webhook", { method: "POST" })));
assert.ok(!pass(req("/api/export-payment?action=create-order", { method: "POST" })));
// Even with the old offline switch turned off, the vendor site stays in charge.
process.env.BELVOID_SITE_OFFLINE = "0";
assert.equal(req("/studio/").status, 410);
delete process.env.BELVOID_SITE_OFFLINE;

// ENABLE_LEGACY_SITE=1: back to the old consumer site, paused by the offline switch.
process.env.ENABLE_LEGACY_SITE = "1";
const page = req("/studio/");
assert.equal(page.status, 503);
assert.match(await page.text(), /isn't available right now/);
assert.equal(req("/api/ai-assist", { method: "POST" }).status, 503);
assert.ok(pass(req("/api/razorpay-webhook", { method: "POST" })));
process.env.BELVOID_SITE_OFFLINE = "0";
assert.ok(pass(req("/")));
delete process.env.BELVOID_SITE_OFFLINE;
delete process.env.ENABLE_LEGACY_SITE;

// Vendor pages are generated and up to date, honest and self-contained.
const { OUTPUTS } = await import("../scripts/build-guard.mjs");
for (const [name, text] of Object.entries(OUTPUTS)) assert.equal(readFileSync(join(ROOT, "guard", name), "utf8"), text, "guard/" + name + " out of date: node scripts/build-guard.mjs");
for (const name of ["index.html", "security.html", "privacy.html", "terms.html", "docs.html", "support.html"]) {
  const html = OUTPUTS[name];
  assert.match(html, /bliss@belvoid\.com/, name);
  assert.doesNotMatch(html, /support@belvoid/, name + " uses bliss@, not support@");
  assert.match(html, /\/guard\/belvoid-logo-96\.png/, name + " shows the Belvoid logo");
  assert.doesNotMatch(html, /<script[^>]+src=|https:\/\/fonts\.|googletagmanager|gtag\(/, name + " loads no third-party scripts");
  assert.doesNotMatch(html, /available on the Atlassian Marketplace|SOC 2 certified|ISO 27001 certified/i, name + " makes no claims that aren't true yet");
}
assert.match(OUTPUTS["index.html"], /Coming to the Atlassian Marketplace/);
assert.match(OUTPUTS["support.html"], /24 to 48/);
// Site must describe the scopes the Forge app really asks for (belvoid-guard/manifest.yml).
const manifest = readFileSync(join(ROOT, "belvoid-guard/manifest.yml"), "utf8");
for (const scope of ["read:jira-work", "write:jira-work", "manage:jira-configuration", "storage:app"]) {
  const inApp = new RegExp("^\\s+- " + scope + "\\s*$", "m").test(manifest);
  assert.equal(OUTPUTS["docs.html"].includes("<code>" + scope + "</code></td>"), inApp, scope + " in docs matches manifest");
}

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
