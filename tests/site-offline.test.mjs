// Vendor site routing + legacy offline switch (middleware.js) + payments pause (BELVOID_PAYMENTS_PAUSED). Run: node tests/site-offline.test.mjs
import assert from "node:assert/strict";
import mw, { LEGACY_SEGMENTS, VENDOR } from "../middleware.js";
import handler from "../api/export-payment.js";
import { existsSync, readFileSync, mkdtempSync, cpSync, writeFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const pass = (r) => r.headers.get("x-middleware-next") === "1";
const target = (r) => (r.headers.get("x-middleware-rewrite") || "").replace("https://belvoid.com", "");
const req = (path, init) => mw(new Request("https://belvoid.com" + path, init));
delete process.env.BELVOID_SITE_OFFLINE;
delete process.env.ENABLE_LEGACY_SITE;

// belvoid.com (default): "/" is the home page for all products; pages are served from /guard/.
for (const [path, file] of Object.entries({
  "/": "/guard/index.html", "/about": "/guard/about.html", "/guard": "/guard/guard.html", "/guard/": "/guard/guard.html", "/security": "/guard/security.html", "/security/": "/guard/security.html",
  "/privacy": "/guard/privacy.html", "/terms": "/guard/terms.html", "/docs": "/guard/docs.html",
  "/support": "/guard/support.html", "/robots.txt": "/guard/robots.txt", "/sitemap.xml": "/guard/sitemap.xml",
  "/pricing": "/guard/pricing.html", "/compare": "/guard/compare.html", "/roadmap": "/guard/roadmap.html", "/changelog": "/guard/changelog.html",
  "/pdf-repair": "/guard/pdf-repair/index.html", "/pdf-repair/": "/guard/pdf-repair/index.html", "/pdf-repair/terms": "/guard/pdf-repair/terms.html",
  "/pdf-repair/checker": "/guard/pdf-repair/checker.html", "/pdf-repair/privacy": "/guard/pdf-repair/privacy.html", "/pdf-repair/refunds": "/guard/pdf-repair/refunds.html",
  "/launch-videos": "/guard/launch-videos/index.html", "/launch-videos/": "/guard/launch-videos/index.html", "/launch-videos/terms": "/guard/launch-videos/terms.html",
  "/pdf-repair/delivery": "/guard/pdf-repair/delivery.html", "/pdf-repair/contact": "/guard/pdf-repair/contact.html",
  "/gantt": "/guard/gantt/index.html", "/gantt/docs": "/guard/gantt/docs.html", "/gantt/privacy": "/guard/gantt/privacy.html", "/gantt/terms": "/guard/gantt/terms.html"
})) {
  const r = req(path);
  assert.equal(target(r), file, path);
  assert.ok(existsSync(join(ROOT, file)), file + " exists");
}
assert.ok(pass(req("/guard/guard.css")));
for (const [from, to] of [["/products", "/#products"], ["/contact", "/about#contact"]]) { assert.equal(req(from).status, 308); assert.equal(req(from).headers.get("location"), to); }
// as phones type them: capital first letter, a full stop taken along, query kept
for (const [from, to] of [["/Raipur", "/raipur"], ["/RAIPUR/?vs=boat.90", "/raipur?vs=boat.90"], ["/raipur.", "/raipur"], ["/raipur।", "/raipur"], ["/Labels/Make", "/labels/make"], ["/Raipuriha", "/raipur"], ["/game", "/raipur"]]) { assert.equal(req(from).status, 308, from); assert.equal(req(from).headers.get("location"), to); }
for (const p of ["/Raipurx", "/."]) assert.notEqual(req(p).status, 308, p);
assert.ok(pass(req("/guard/fonts/geist-latin-wght-normal.woff2")));
// Old Studio policies stay reachable for existing customers, noindex.
const legal = req("/legacy/studio-refunds");
assert.equal(target(legal), "/refund/index.html");
assert.match(legal.headers.get("x-robots-tag"), /noindex/);
assert.ok(pass(req("/assets/site/site.css")));
// Legacy consumer pages: 410 Gone + noindex, nofollow. Files are still in the repo.
for (const path of ["/studio/", "/edit", "/create", "/explore/", "/tools/pdf-merge", "/books", "/proof", "/updates", "/admin.html", "/belvoid-guard/README.md", "/SECURITY.md"]) {
  const r = req(path);
  assert.equal(r.status, 410, path);
  assert.equal(r.headers.get("x-robots-tag"), "noindex, nofollow", path);
}
assert.match(await req("/studio").text(), /has been retired/);
// Unknown paths (typos) get a real 404 with the vendor-styled page, not the "retired" page.
const nf = req("/securty");
assert.equal(nf.status, 404);
assert.match(nf.headers.get("x-robots-tag"), /noindex/);
assert.match(await nf.text(), /can't find that page/);
assert.equal(req("/%E0%A4%A").status, 404, "bad percent-encoding does not throw");
// Every top-level entry in the repo is either part of the vendor site or listed as legacy (410).
const VENDOR_TOP = new Set(["guard", "api", "assets", "favicon.ico", "robots.txt", "sitemap.xml", "llms.txt", "middleware.js", "legal.css", "maintenance-notice.js", ".github", ".gitignore", ".vercelignore"]);
const tops = new Set(execFileSync("git", ["ls-files", "-z"], { cwd: ROOT }).toString().split("\0").filter(Boolean).map((f) => f.split("/")[0]));
for (const t of tops) assert.ok(VENDOR_TOP.has(t) || LEGACY_SEGMENTS.has(t), `top-level "${t}" must be in LEGACY_SEGMENTS (middleware.js) or VENDOR_TOP`);
assert.ok(existsSync(join(ROOT, "studio/index.html")) && existsSync(join(ROOT, "edit/index.html")), "legacy files kept");
// APIs stay paused; the Razorpay webhook keeps working.
const api = req("/api/ai-assist", { method: "POST" });
assert.equal(api.status, 503);
assert.equal((await api.json()).code, "SITE_OFFLINE");
assert.equal(req("/api/create-export-order", { method: "POST" }).status, 503);
assert.ok(pass(req("/api/dpdp", { method: "POST" })), "the DPDP Pack shop is open");
assert.ok(pass(req("/api/labels", { method: "POST" })), "the Belvoid Labels shop is open");
assert.ok(pass(req("/api/website-kit", { method: "POST" })), "the Website Kit shop is open");
assert.ok(!pass(req("/api/export-payment?action=labels", { method: "POST" })));
assert.ok(pass(req("/api/count", { method: "POST" })), "visit totals are open");
assert.ok(pass(req("/api/game-save", { method: "POST" })), "the Raipur game's online save is open");
assert.ok(pass(req("/api/game-room", { method: "POST" })), "the Raipur game's rooms are open");
assert.ok(pass(req("/api/game-relay", {})), "the Raipur game's relay is open");
assert.equal(target(req("/numbers")), "/guard/numbers.html");
assert.ok(!pass(req("/api/export-payment?action=dpdp", { method: "POST" })));
for (const p of (await import("../scripts/build-guard.mjs")).DPDP_PAGES) assert.equal(target(req(p.path)), "/guard/" + p.file, p.path + " is routed");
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
const { PAGES } = await import("../scripts/build-guard.mjs");
for (const name of [...PAGES.map((p) => p.file), "404.html"]) {
  const html = OUTPUTS[name];
  assert.match(html, /bliss@belvoid\.com/, name);
  assert.doesNotMatch(html, /support@belvoid/, name + " uses bliss@, not support@");
  assert.match(html, /\/guard\/belvoid-logo-96\.png/, name + " shows the Belvoid logo");
  assert.doesNotMatch(html, /<script[^>]+src="(?!\/guard\/)|https:\/\/fonts\.|googletagmanager|gtag\(/, name + " loads no third-party scripts");
  assert.doesNotMatch(html, /available on the Atlassian Marketplace|SOC 2 certified|ISO 27001 certified/i, name + " makes no claims that aren't true yet");
}
assert.match(OUTPUTS["guard.html"], /Submitted to the Atlassian Marketplace\. Pending review\./);
// The home page shows every product, and every page links to all of them.
const { PRODUCTS, USD_OPEN } = await import("../scripts/site-products.mjs");
assert.deepEqual(PRODUCTS.map((p) => p.path), ["/labels", "/website-kit", "/dpdp", "/pdf-repair", "/launch-videos", "/guard"]);
for (const p of PRODUCTS) assert.ok(OUTPUTS["index.html"].includes(`<li><a href="${p.path}"><span>${p.need}</span>`), p.name + " is in the short list at the top of the home page");
for (const f of ["dpdp/index.html", "labels/index.html", "website-kit/index.html"]) assert.match(OUTPUTS[f], /Raghav Shukla, Belvoid[\s\S]{0,160}bliss@belvoid\.com/, f + " says who sells it, next to the price");
for (const p of PRODUCTS) {
  assert.ok(OUTPUTS["index.html"].includes(`id="${p.key}"`) && OUTPUTS["index.html"].includes(`href="#${p.key}"`), p.name + " has a panel on the home page");
  for (const x of PAGES) assert.ok(OUTPUTS[x.file].includes(`<a href="${p.path}">`), x.file + " links " + p.name);
}
assert.match(OUTPUTS["index.html"], /In review at the Atlassian Marketplace/);
for (const x of [OUTPUTS["index.html"], ...PRODUCTS.map((p) => OUTPUTS[PAGES.find((y) => y.path === p.path).file])]) assert.match(x, /aria-label="Sri Yantra, the Belvoid emblem"/);
// Every picture, clip and script a page uses is in the repo.
for (const p of PAGES) for (const [, f] of OUTPUTS[p.file].matchAll(/(?:src|poster|content)="(?:https:\/\/belvoid\.com)?(\/guard\/[^"?]+)(?:\?v=\w+)?"/g)) assert.ok(existsSync(join(ROOT, f)), `${p.file}: ${f} exists`);
// Prices on the home page are the ones on the product pages. Old links to the Guard page's sections still land there.
for (const [price, file] of [["$99", "pdf-repair/index.html"], ["$3 a page", "pdf-repair/index.html"], ["$149", "launch-videos/index.html"], ["$449", "launch-videos/index.html"]]) assert.ok(OUTPUTS["index.html"].includes(price) && OUTPUTS[file].includes(price), price);
{
  const site = readFileSync(join(ROOT, "guard/site.js"), "utf8");
  for (const [, id] of OUTPUTS["guard.html"].matchAll(/<section[^>]* id="([^"]+)"/g)) assert.ok(site.includes(`"#${id}"`), `site.js sends /#${id} to /guard#${id}`);
}
assert.match(OUTPUTS["support.html"], /24 to 48/);
// The numbers page is private: out of search, the sitemap and every other page. Titles and descriptions fit search results.
assert.match(OUTPUTS["numbers.html"], /<meta name="robots" content="noindex">/);
for (const [f, x] of Object.entries(OUTPUTS)) if (f !== "numbers.html") assert.ok(!x.includes("/numbers"), f + " doesn't mention the numbers page");
for (const p of PAGES) { assert.ok(p.title.length <= 64, p.path + " title is short"); assert.ok(p.description.length <= 160, p.path + " description is short"); }
for (const p of PAGES) assert.equal(target(req(p.path)), "/guard/" + p.file, p.path + " is routed");
// Sitemap lists every page; every internal link points at a real page or anchor.
for (const p of PAGES) assert.match(OUTPUTS["sitemap.xml"], new RegExp(`<loc>https://belvoid.com${p.path}</loc>`), p.path);
const ids = Object.fromEntries(PAGES.map((p) => [p.path, new Set([...OUTPUTS[p.file].matchAll(/ id="([^"]+)"/g)].map((m) => m[1]))]));
// The Raipur game is built by raipur-game/build.mjs, not by build-guard.mjs, so it isn't in PAGES.
assert.equal(target(req("/raipur")), "/guard/raipur/index.html"); assert.ok(existsSync(join(ROOT, "guard/raipur/index.html"))); ids["/raipur"] = new Set();
{ // Search engines and AI assistants: the game page has its title, facts as data and text without JavaScript, and links its three pages.
  const { GAME, GAME_PAGES, GAME_LD } = await import("../scripts/raipur-pages.mjs"), html = readFileSync(join(ROOT, "guard/raipur/index.html"), "utf8");
  assert.ok(GAME.title.length <= 64 && GAME.description.length <= 160); assert.ok(html.includes(`<title>${GAME.title}</title>`) && html.includes(`content="${GAME.description}"`), "run node raipur-game/build.mjs");
  assert.equal(JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]).name, GAME_LD.name); assert.match(html, /<noscript>.*Raipur driving game/);
  for (const p of GAME_PAGES) assert.ok(html.includes(`href="https://belvoid.com${p.path}"`), "the game links " + p.path);
  const key = readFileSync(join(ROOT, ".github/workflows/tell-search-engines.yml"), "utf8").match(/KEY: (\w+)/)[1]; assert.equal(target(req(`/${key}.txt`)), `/guard/${key}.txt`); assert.equal(readFileSync(join(ROOT, `guard/${key}.txt`), "utf8"), key);
}
for (const p of PAGES) {
  for (const [, href] of OUTPUTS[p.file].matchAll(/href="(\/[^"]*)"/g)) {
    if (href.startsWith("/guard/") || href.startsWith("/legacy/")) continue;
    const [full, hash] = href.split("#"), path = full.split("?")[0];
    assert.ok(ids[path || "/"], `${p.file}: link ${href} goes to a page that exists`);
    if (hash) assert.ok(ids[path || "/"].has(hash), `${p.file}: anchor ${href} exists`);
  }
}
// PDF repair: every page links all the policies a payment provider looks for, and the prices match the offer we send.
for (const p of PAGES.filter((x) => x.brand === "pdf")) {
  for (const x of ["terms", "privacy", "refunds", "delivery", "contact"]) assert.ok(OUTPUTS[p.file].includes(`href="/pdf-repair/${x}"`), `${p.file} links ${x}`);
  assert.match(OUTPUTS[p.file], /<nav class="nav" aria-label="Main">\s*<a href="\/pdf-repair#prices"/, p.file + " has a working menu");
  assert.doesNotMatch(OUTPUTS[p.file], /ADA compliant|guarantee/i, p.file + " promises no legal compliance");
}
assert.match(OUTPUTS["pdf-repair/index.html"], /aria-label="Sri Yantra, the Belvoid emblem"/, "PDF repair page shows the Sri Yantra");
assert.match(OUTPUTS["pdf-repair/contact.html"], /<td>Address<\/td><td>[^<]*492010, India<\/td>/, "contact page shows the postal address");
const offer = readFileSync(join(ROOT, "belvoid-access/sales/build_offer.mjs"), "utf8");
for (const price of ["$99", "$3 a page", "$6 a page"]) assert.ok(offer.includes(price) && OUTPUTS["pdf-repair/index.html"].includes(price), price + " matches the offer");
assert.match(OUTPUTS["pdf-repair/index.html"], /id="web-companies"[\s\S]*does not mention Belvoid/, "PDF repair page speaks to web companies");
assert.doesNotMatch(readFileSync(join(ROOT, "belvoid-access/engine/deliver.py"), "utf8"), /belvoid/i, "the customer report stays unbranded, as the page promises");
for (const f of ["sample-before.pdf", "sample-after.pdf"]) assert.ok(existsSync(join(ROOT, "guard/pdf-repair", f)));
// Belvoid Gantt: the guide explains exactly the app's scopes, the prices match the listing, and nothing claims a release.
{
  const scopes = [...readFileSync(join(ROOT, "belvoid-gantt/manifest.yml"), "utf8").matchAll(/^    - ([a-z]+:[a-z:-]+)$/gm)].map((m) => m[1]);
  const table = OUTPUTS["gantt/docs.html"].match(/<h2 id="permissions">[\s\S]*?<\/table>/)[0];
  assert.deepEqual([...table.matchAll(/<td><code>([^<]+)/g)].map((m) => m[1]).sort(), scopes.sort(), "gantt guide explains every scope");
  const listing = JSON.parse(readFileSync(join(ROOT, "belvoid-gantt/listing/listing.json"), "utf8"));
  const { GANTT_TIERS } = await import("../scripts/gantt-pages.mjs");
  assert.deepEqual(GANTT_TIERS.map(([, price]) => (price === "Free" ? 0 : Number(price.slice(1)))), listing.pricingUsdPerUserPerMonth.map((tier) => tier.price), "gantt prices match the listing");
  for (const [, src] of OUTPUTS["gantt/index.html"].matchAll(/<img src="(\/guard\/gantt\/[^"?]+)/g)) assert.ok(existsSync(join(ROOT, src)), src);
}
// The launch switch (GANTT_LISTING in site-products.mjs): with it on, every page links to the app and none says "not released".
{
  const url = "https://marketplace.atlassian.com/apps/test";
  const run = (env) => JSON.parse(execFileSync(process.execPath, ["--input-type=module", "-e", `const { OUTPUTS, PAGES } = await import(${JSON.stringify(new URL("../scripts/build-guard.mjs", import.meta.url).href)}); process.stdout.write(JSON.stringify([OUTPUTS, PAGES.map((p) => p.file)]))`], { env: { ...process.env, ...env }, maxBuffer: 1 << 26 }));
  const [on, files] = run({ GANTT_LISTING: url });
  for (const f of files) {
    assert.ok(on[f].includes('<a href="/gantt">'), f + " links Belvoid Gantt after the launch");
    assert.doesNotMatch(on[f], /It isn't out yet|Not on the Atlassian Marketplace yet|Not released yet|Planned prices/, f + " is up to date after the launch");
  }
  for (const f of ["index.html", "gantt/index.html"]) assert.ok(on[f].includes(`href="${url}"`), f + " links the listing");
  assert.match(on["index.html"], /id="gantt"/);
}
// Launch videos: samples, captions and prices are there, and the page is open about AI.
for (const key of ["gantt", "guard", "pdf"]) for (const type of ["mp4", "jpg", "vtt"]) {
  assert.ok(OUTPUTS["launch-videos/index.html"].includes(`/guard/launch-videos/${key}.${type}`) && existsSync(join(ROOT, `guard/launch-videos/${key}.${type}`)), `${key}.${type} is on the page and in the repo`);
}
for (const price of ["$149", "$249", "$449"]) assert.ok(OUTPUTS["launch-videos/index.html"].includes(`<td>${price}</td>`), price);
assert.match(OUTPUTS["launch-videos/index.html"], /the voice is computer made/);
// Razorpay declined international payments on 1 January 2027: launch videos can only be paid from India until USD_OPEN is true.
for (const [f, text] of [["launch-videos/index.html", "For now, we can only take payments from India"], ["launch-videos/index.html", "We can't take payments from outside India right now"], ["launch-videos/terms.html", "We can't take payments from outside India right now"]]) {
  assert.equal(OUTPUTS[f].includes(text), !USD_OPEN, f + " says who can pay");
}
// While USD_OPEN is false (site-products.mjs), PDF repair says so near the prices.
for (const f of ["pdf-repair/index.html"]) {
  assert.equal(OUTPUTS[f].includes("Payments in US dollars aren't open yet"), !USD_OPEN, f + " tells the truth about dollar payments");
  assert.equal(OUTPUTS[f].includes("We can't take payments in US dollars yet"), !USD_OPEN, f + " answers how to pay");
}
// PDF checker: runs in the browser with our own copy of pdf.js, sends nothing, and its prices are the ones on the page.
{
  for (const f of ["checker.js", "checker-core.js", "vendor/pdfjs-3.11.174.min.js", "vendor/pdfjs-3.11.174.worker.min.js", "vendor/pdf-lib-1.17.1.min.js"]) assert.ok(existsSync(join(ROOT, "guard/pdf-repair", f)), f);
  const core = readFileSync(join(ROOT, "guard/pdf-repair/checker-core.js"), "utf8"), ui = readFileSync(join(ROOT, "guard/pdf-repair/checker.js"), "utf8");
  assert.match(core, /isEvalSupported: false/);
  assert.doesNotMatch(core + ui.replace('fetch("/guard/pdf-repair/sample-before.pdf")', ""), /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|innerHTML/, "the checker sends nothing and never writes file text as HTML");
  const { explain, verdict, estimate, PRICE } = await import("data:text/javascript;base64," + Buffer.from(core).toString("base64"));
  for (const x of [`$${PRICE.pilot}`, `$${PRICE.text} a page`, `$${PRICE.scanned} a page`, `${PRICE.pilotPages} pages`]) assert.ok(OUTPUTS["pdf-repair/index.html"].includes(x), x);
  const good = { pages: 4, picturePages: [], headings: 5, tables: 1, tablesNoHeader: 0, pictures: 1, picturesNoText: 0, fields: 0, fieldsNoLabel: 0, structured: true, tagged: true, language: "en-US", title: "Agenda", showsTitle: true };
  const none = { ...good, structured: false, tagged: false, headings: 0, tables: 0, pictures: 0, language: null, title: "" };
  assert.equal(verdict(good).state, "ok");
  assert.equal(verdict({ ...good, title: "Microsoft Word - agenda.docx" }).state, "check");
  assert.equal(verdict(none).text, "A screen reader gets no structure to follow.");
  assert.equal(verdict({ ...none, picturePages: [1, 2, 3, 4] }).text, "A screen reader can read nothing in this file.");
  assert.equal(explain({ ...good, tablesNoHeader: 1 }).find((f) => f.name === "Tables").state, "bad");
  const scans = (k) => Array.from({ length: k }, (_, i) => i + 1);
  // The worked example in the web company guide: 200 text pages and 50 scans.
  assert.equal(estimate([{ ...none, pages: 250, picturePages: Array.from({ length: 50 }, (_, i) => i + 1) }]).total, 759);
  assert.ok(OUTPUTS["pdf-repair/web-company-guide.html"].includes("about $759"));
  assert.deepEqual(estimate([good]), { files: 0, pages: 0, scanned: 0, total: 0, free: false, forms: false });
  assert.equal(estimate([none]).free, true);
  assert.equal(estimate([{ ...none, locked: true }]).files, 0, "locked files are never priced");
  assert.equal(estimate([{ ...none, pages: 40 }]).total, 99);
  assert.equal(estimate([{ ...none, pages: 100, picturePages: scans(50) }, good]).total, 99 + 10 * 6 + 50 * 3);
}
// Prices are always labelled as planned wherever they appear.
for (const p of PAGES) if (/\$1\.25|\$1\.75/.test(OUTPUTS[p.file])) assert.match(OUTPUTS[p.file], /[Pp]lanned/, p.file + " labels prices as planned");
for (const p of PAGES) if (/\$1\.25/.test(OUTPUTS[p.file])) assert.match(OUTPUTS[p.file], /pending/i, p.file + " says Standard pricing is pending approval");
// The home page playground's browser copy of the detector masks the sample like the app does.
{
  const dir = mkdtempSync(join(tmpdir(), "guard-browser-engine-"));
  writeFileSync(join(dir, "package.json"), '{"type":"module"}');
  for (const f of ["detector.js", "patterns.js"]) writeFileSync(join(dir, f), readFileSync(join(ROOT, "guard/engine", f), "utf8"));
  const { createDetector } = await import(pathToFileURL(join(dir, "detector.js")).href);
  const found = createDetector({})("card 4111 1111 1111 1111, order 4111 1111 1111 1112, AKIAZ7QW3RTX9KLM2PVB, eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0In0.c2lnbmF0dXJlc2lnbmF0dXJl").map((m) => m.ruleId);
  assert.deepEqual(found, ["card", "aws-access-key", "jwt"], "browser detector copy works, including JWT decoding without Buffer");
  assert.match(OUTPUTS["guard.html"], /<script type="module" src="\/guard\/home\.js\?v=\w{10}"><\/script>/);
  assert.ok(existsSync(join(ROOT, "guard/home.js")));
}
// Rule examples in the docs match what the app's detector really does.
const eng = mkdtempSync(join(tmpdir(), "guard-engine-"));
for (const f of readdirSync(join(ROOT, "belvoid-guard/src/engine"))) {
  const src = readFileSync(join(ROOT, "belvoid-guard/src/engine", f), "utf8").replace(/from '(\.\/[A-Za-z]+)'/g, "from '$1.js'");
  writeFileSync(join(eng, f), src);
}
writeFileSync(join(eng, "package.json"), '{"type":"module"}');
const { createDetector } = await import(join(eng, "detector.js"));
const detect = createDetector({ categories: { PHONE: true } });
const unesc = (h) => h.replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const ex = OUTPUTS["docs.html"].slice(OUTPUTS["docs.html"].indexOf('id="examples"'), OUTPUTS["docs.html"].indexOf('id="custom"'));
let checked = 0;
for (const row of ex.matchAll(/<tr><td>([A-Z]+)<\/td><td>(.*?)<\/td><td>(.*?)<\/td><\/tr>/g)) {
  const [, rule, masked, left] = row;
  for (const [, code] of masked.matchAll(/<code>(.*?)<\/code>/g)) {
    const v = unesc(code);
    if (v === "AKIA") continue; // described in words ("AKIA followed by 16 random characters")
    assert.ok(detect(v).some((m) => m.category === rule), `docs say ${rule} masks ${v}`);
    checked++;
  }
  for (const [, code] of left.matchAll(/<code>(.*?)<\/code>/g)) {
    assert.equal(detect(unesc(code)).length, 0, `docs say ${unesc(code)} is left alone`);
    checked++;
  }
}
assert.ok(checked >= 10, "rule examples were checked");
// Site must describe the scopes the Forge app really asks for (belvoid-guard/manifest.yml).
const manifest = readFileSync(join(ROOT, "belvoid-guard/manifest.yml"), "utf8");
for (const scope of ["read:jira-work", "write:jira-work", "manage:jira-configuration", "storage:app"]) {
  const inApp = new RegExp("^\\s+- " + scope + "\\s*$", "m").test(manifest);
  assert.equal(OUTPUTS["docs.html"].includes("<code>" + scope + "</code></td>"), inApp, scope + " in docs matches manifest");
}

// Every page may run only belvoid.com's own scripts and, after a yes, Google Tag Manager (tests/consent.test.mjs).
// The exceptions open Razorpay's payment window.
const OUTSIDE = ["/dpdp", "/labels/make", "/website-kit"];
const RULES = JSON.parse(readFileSync(join(ROOT, "vercel.json"), "utf8")).headers.filter((h) => !h.has);
for (const path of Object.keys(VENDOR).filter((p) => !/\.(txt|xml|html|json)$/.test(p))) {
  let csp = "";
  for (const h of RULES) if (new RegExp(`^${h.source}$`).test(path)) csp = h.headers.find((x) => x.key === "Content-Security-Policy")?.value || csp;
  assert.ok(csp.includes("frame-ancestors 'self'"), path);
  assert.equal(/script-src 'self'( https:\/\/www\.googletagmanager\.com)?;/.test(csp), !OUTSIDE.includes(path), "script rule on " + path);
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
