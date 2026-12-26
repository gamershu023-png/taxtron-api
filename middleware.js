/* belvoid.com routing (Vercel Routing Middleware, runs before every page and API).
 *
 * Since 2026-12-23 "/" is the Belvoid home page for all products. Belvoid Guard (Jira Cloud PII redaction,
 * Atlassian Forge) is at /guard; the other products have their own paths. Guard's /security, /privacy, /terms, /docs,
 * /support and /pricing must keep working: the Atlassian Marketplace listing links to them.
 * Nothing from the old consumer site was deleted; it is gated here:
 *   - /, /about, /guard, /security, /privacy, /terms, /docs, /support (+ robots.txt, sitemap.xml, llms.txt) are rewritten to
 *     the static files in /guard/ (built by scripts/build-guard.mjs).
 *   - /legacy/studio-{terms,privacy,refunds} keep the old Studio policies reachable for existing customers
 *     (noindex), with the assets those pages need.
 *   - Every other page (Studio, edit, create, explore, tools, books, proof, ...) answers 410 Gone with
 *     X-Robots-Tag: noindex, nofollow, so search engines drop the consumer pages.
 *   - Every /api/* call answers 503 JSON, except /api/dpdp (DPDP Pack shop), /api/labels (Belvoid Labels shop), /api/website-kit (Website Kit shop), /api/count (visit totals), /api/game-save, /api/game-room and /api/game-relay (Raipur game) and the Razorpay webhook, which must keep working so refunds
 *     and auto-pay stop/cancel events from earlier Studio customers are still recorded.
 *
 * ENABLE_LEGACY_SITE=1 (Vercel env) switches back to the old behaviour: the consumer site, still paused by
 * the offline switch below unless BELVOID_SITE_OFFLINE=0 as well.
 */

import { NOT_FOUND_HTML } from "./guard/not-found.js";

const ALLOW = new Set(["/api/razorpay-webhook", "/favicon.ico", "/robots.txt"]);

const NEXT = () => new Response(null, { headers: { "x-middleware-next": "1" } });

const LABEL_SHEETS = ["5160", "5161", "5162", "5163", "5164", "8165", "5167", "5168", "5366", "5395", "5371", "l7160", "l7161", "l7162", "l7163", "l7164", "l7165", "l7159", "l7651", "l7173", "l7168", "l7167"];
export const VENDOR = {
  "/": "/guard/index.html",
  "/index.html": "/guard/index.html",
  "/about": "/guard/about.html",
  "/guard": "/guard/guard.html",
  "/security": "/guard/security.html",
  "/privacy": "/guard/privacy.html",
  "/terms": "/guard/terms.html",
  "/docs": "/guard/docs.html",
  "/support": "/guard/support.html",
  "/pricing": "/guard/pricing.html",
  "/compare": "/guard/compare.html",
  "/roadmap": "/guard/roadmap.html",
  "/changelog": "/guard/changelog.html",
  "/pdf-repair": "/guard/pdf-repair/index.html",
  "/pdf-repair/checker": "/guard/pdf-repair/checker.html",
  "/pdf-repair/terms": "/guard/pdf-repair/terms.html",
  "/pdf-repair/privacy": "/guard/pdf-repair/privacy.html",
  "/pdf-repair/refunds": "/guard/pdf-repair/refunds.html",
  "/pdf-repair/delivery": "/guard/pdf-repair/delivery.html",
  "/pdf-repair/contact": "/guard/pdf-repair/contact.html",
  "/gantt": "/guard/gantt/index.html",
  "/gantt/docs": "/guard/gantt/docs.html",
  "/gantt/privacy": "/guard/gantt/privacy.html",
  "/gantt/terms": "/guard/gantt/terms.html",
  ...Object.fromEntries(["ada-pdf-deadline", "which-pdfs-to-fix", "agenda-packets", "scanned-pdfs", "school-district-pdfs", "web-company-guide"]
    .map((p) => [`/pdf-repair/${p}`, `/guard/pdf-repair/${p}.html`])),
  "/launch-videos": "/guard/launch-videos/index.html",
  "/launch-videos/terms": "/guard/launch-videos/terms.html",
  "/dpdp": "/guard/dpdp/index.html",
  ...Object.fromEntries(["hindi", "coaching-classes", "schools", "clinics", "gyms", "salons", "shops", "online-stores", "housing-societies", "hotels",
    "property-and-travel-agents", "accountants-and-offices", "consent-form-format",
    "whatsapp-messages", "hindi-notice-format", "parent-consent-form", "patient-consent-form",
    "data-breach-notice-format", "cctv-notice-format", "checklist", "terms", "privacy"].map((p) => [`/dpdp/${p}`, `/guard/dpdp/${p}.html`])),
  "/labels": "/guard/labels/index.html",
  "/labels/print-labels-from-excel": "/guard/labels/excel.html",
  "/labels/print-labels-from-google-sheets": "/guard/labels/google-sheets.html",
  "/labels/barcode-labels": "/guard/labels/barcode.html",
  "/labels/labels-not-lining-up": "/guard/labels/off-centre.html",
  ...Object.fromEntries(["make", "sizes", "help", "terms", "privacy", ...LABEL_SHEETS].map((p) => [`/labels/${p}`, `/guard/labels/${p}.html`])),
  "/website-kit": "/guard/website-kit/index.html",
  ...Object.fromEntries(["first-page", "read", "terms", "privacy"].map((p) => [`/website-kit/${p}`, `/guard/website-kit/${p}.html`])),
  "/raipur": "/guard/raipur/index.html", // the Raipur driving game (raipur-game/)
  ...Object.fromEntries(["about", "hindi", "places"].map((p) => [`/raipur/${p}`, `/guard/raipur/${p}.html`])),
  "/.well-known/assetlinks.json": "/guard/raipur/assetlinks.json", // tells Android that the Raipur game's app (raipur-game/android) is ours
  "/numbers": "/guard/numbers.html",
  "/8cdbe4667b972288a544ef54387011a2.txt": "/guard/8cdbe4667b972288a544ef54387011a2.txt", // shows search engines that IndexNow messages (.github/workflows/tell-search-engines.yml) are ours
  "/robots.txt": "/guard/robots.txt",
  "/sitemap.xml": "/guard/sitemap.xml",
  "/llms.txt": "/guard/llms.txt"
};
// Short addresses people type.
const REDIRECTS = { "/products": "/#products", "/contact": "/about#contact", "/raipuriha": "/raipur", "/raipur-game": "/raipur", "/game": "/raipur" };
const LEGACY_LEGAL = {
  "/legacy/studio-terms": "/terms/index.html",
  "/legacy/studio-privacy": "/privacy/index.html",
  "/legacy/studio-refunds": "/refund/index.html"
};
// Static files the vendor pages and the kept Studio policy pages load.
const PASS_PREFIXES = ["/guard/", "/assets/site/", "/assets/fonts/"];
const PASS_FILES = new Set(["/favicon.ico", "/legal.css", "/maintenance-notice.js"]);
const NOINDEX = "noindex, nofollow";
// First path segments of the old consumer site (and old repo files). These answer 410 Gone;
// any other unknown path is a plain 404. tests/site-offline.test.mjs checks this list covers
// every top-level entry in the repo, so a new folder can't slip through unnoticed.
export const LEGACY_SEGMENTS = new Set([ "ARCHITECTURE.md", "AUTOMATION_LOG.md", "ROADMAP_QUEUE.md", "SECURITY.md", "SELF_HEAL_LOG.md", "TREND_FEATURE_IDEAS.md", "aboutus", "acceptable-use", "admin.html", "ai", "ai-content", "ai1", "ai3", "belvoid-access", "belvoid-gantt", "belvoid-guard", "belvoid-launch", "bhilai", "books", "brand-identity-disclaimer", "card-ssrtx93", "cardshiva", "cli", "cloud-worker", "contact", "control", "convert", "convert.css", "convert.js", "cookies", "counter", "create", "desktop", "docs", "edit", "engine", "explore", "firestore.rules", "gh∫.png", "grievance", "gtaraipur", "index.html", "labels-addon", "legal", "lib", "library-admin", "login.html", "login2.html", "logo.gif", "logo1526tx.gif", "logo20526tx3.gif", "notifications", "package-lock.json", "package.json", "pricing", "privacy", "profile.html", "proof", "qr-room.jpeg", "qr-room.png", "raipur-game", "refund", "room", "scripts", "search", "security", "shipping", "skills", "src-tauri", "sri-yantra-engine.js", "status", "storage.rules", "studio", "supabase", "taxtron-app", "templates", "terms", "tests", "tools", "tools-admin", "trail2", "trial", "universe", "updates", "vercel.json", "why-Taxtron", "your-data", "∫ (1).png", "∫ (oldd).png", "∫.png", "∫old.png", "∫old2.png", "∫old3.png" ]);

const GONE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>This page has been retired | Belvoid</title>
<link rel="icon" type="image/png" href="/guard/favicon-192.png">
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  html, body { margin: 0; height: 100%; }
  body { display: grid; place-items: center; padding: 24px; background: #fff; color: #101828;
    font: 16px/1.6 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  main { max-width: 520px; }
  p.code { font: 500 12px/1 ui-monospace, Menlo, Consolas, monospace; letter-spacing: .06em; color: #5d6879; margin: 0 0 18px; }
  h1 { font-size: clamp(26px, 5vw, 34px); line-height: 1.15; letter-spacing: -.02em; margin: 0 0 14px; font-weight: 600; }
  p { margin: 0 0 12px; color: #475467; }
  a { color: #1d4ed8; text-underline-offset: 3px; }
  .btn { display: inline-block; margin-top: 14px; background: #0b1220; color: #fff; text-decoration: none;
    font-weight: 600; font-size: 14px; padding: 11px 18px; border-radius: 999px; }
</style>
</head>
<body>
<main>
  <p class="code">410 GONE</p>
  <h1>This page has been retired.</h1>
  <p>Belvoid Studio and the earlier free tools are no longer offered here. Belvoid now makes a privacy app for Jira, repairs PDFs for screen readers, sells DPDP papers for businesses in India, makes launch videos, prints labels from spreadsheets, and teaches beginners to build a website in Hindi.</p>
  <p>Bought a Studio plan? Your <a href="/legacy/studio-terms">terms</a>, <a href="/legacy/studio-privacy">privacy policy</a> and <a href="/legacy/studio-refunds">refund policy</a> are still available. Questions: <a href="mailto:bliss@belvoid.com">bliss@belvoid.com</a>.</p>
  <a class="btn" href="/">See what Belvoid makes</a>
</main>
</body>
</html>`;

const PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Belvoid is being rebuilt</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  html, body { margin: 0; height: 100%; }
  body {
    display: grid; place-items: center; padding: 24px;
    background: radial-gradient(ellipse at 50% 30%, #1d1530 0%, #0b0a10 60%);
    color: #ece8f4; font: 16px/1.6 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  }
  main { max-width: 520px; text-align: center; }
  .mark {
    width: 56px; height: 56px; margin: 0 auto 28px; border-radius: 50%;
    border: 1px solid #c9a24a; box-shadow: 0 0 40px rgba(201,162,74,.25);
    display: grid; place-items: center; color: #c9a24a; font-size: 22px; letter-spacing: .5px;
  }
  h1 { font-size: clamp(26px, 5vw, 36px); line-height: 1.2; margin: 0 0 14px; font-weight: 600; }
  p { margin: 0 0 12px; color: #b9b2c8; }
  a { color: #c9a24a; }
  small { display: block; margin-top: 28px; color: #7d768c; font-size: 13px; }
</style>
</head>
<body>
<main>
  <div class="mark" aria-hidden="true">B</div>
  <h1>Belvoid isn't available right now</h1>
  <p>We're rebuilding the whole site and Belvoid Studio from the ground up. The site, Studio, AI tools and payments are paused until then.</p>
  <p>Nothing will be charged while we're away. If you bought something earlier, it is safe.</p>
  <p>Questions? Write to <a href="mailto:bliss@belvoid.com">bliss@belvoid.com</a>.</p>
  <small>Thank you for waiting. We'll be back soon.</small>
</main>
</body>
</html>`;

function flag(name, fallback) {
  const v = String(process.env[name] ?? fallback).trim().toLowerCase();
  return !["0", "false", "no", "off", ""].includes(v);
}
const offline = () => flag("BELVOID_SITE_OFFLINE", "1");
const legacyEnabled = () => flag("ENABLE_LEGACY_SITE", "0");

function isWebhook(path, url) {
  if (path === "/api/razorpay-webhook") return true;
  return path === "/api/export-payment" && (url.searchParams.get("action") || "").toLowerCase() === "webhook";
}

function apiPaused(request) {
  const common = { "Retry-After": "86400", "Cache-Control": "no-store", "X-Robots-Tag": NOINDEX };
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: common });
  return new Response(
    JSON.stringify({ error: "This service is no longer available on belvoid.com.", code: "SITE_OFFLINE" }),
    { status: 503, headers: { ...common, "Content-Type": "application/json; charset=utf-8" } }
  );
}

const rewrite = (request, dest, extra = {}) =>
  new Response(null, { headers: { "x-middleware-rewrite": new URL(dest, request.url).toString(), ...extra } });

function vendorSite(request) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (isWebhook(path, url)) return NEXT();
  if (path === "/api/count") return NEXT();  // visit totals (api/_lib/site-counts.js)
  if (path === "/api/game-save") return NEXT(); // Raipur game, optional online save (api/_lib/game-save.js)
  if (path === "/api/game-room") return NEXT(); // Raipur game, rooms for friends (api/_lib/game-rooms.js)
  if (path === "/api/game-relay") return NEXT(); // Raipur game, friends whose phones can't connect directly (api/_lib/game-relay.js)
  if (path === "/api/labels") return NEXT(); // Belvoid Labels shop (api/_lib/labels-shop.js)
  if (path === "/api/website-kit") return NEXT(); // Website Kit shop (api/_lib/webkit-shop.js)
  if (path === "/api/dpdp") return NEXT();   // DPDP Pack shop (api/_lib/dpdp-shop.js)
  if (path === "/api" || path.startsWith("/api/")) return apiPaused(request);
  if (REDIRECTS[path]) return new Response(null, { status: 308, headers: { Location: REDIRECTS[path] } });
  if (VENDOR[path]) return rewrite(request, VENDOR[path]);
  // Phone keyboards type /Raipur, and chat apps take the full stop after a link along.
  const typed = path.toLowerCase().replace(/(?:[.,;:!?)'"*]|%22|%e0%a5%a4)+$/, "");
  if (typed !== path && typed.length > 1 && (VENDOR[typed] || REDIRECTS[typed])) return new Response(null, { status: 308, headers: { Location: REDIRECTS[typed] || typed + url.search } });
  if (LEGACY_LEGAL[path]) return rewrite(request, LEGACY_LEGAL[path], { "X-Robots-Tag": NOINDEX });
  if (PASS_FILES.has(path) || PASS_PREFIXES.some((p) => url.pathname.startsWith(p))) return NEXT();
  let first = "";
  try { first = decodeURIComponent(url.pathname.split("/")[1] || ""); } catch { first = ""; }
  if (LEGACY_SEGMENTS.has(first)) {
    return new Response(request.method === "HEAD" ? null : GONE, {
      status: 410,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=3600", "X-Robots-Tag": NOINDEX }
    });
  }
  return new Response(request.method === "HEAD" ? null : NOT_FOUND_HTML, {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=600", "X-Robots-Tag": NOINDEX }
  });
}

function legacySite(request) {
  if (!offline()) return NEXT();
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (ALLOW.has(path) || isWebhook(path, url)) return NEXT();
  if (path.startsWith("/api/") || path === "/api") {
    const common = { "Retry-After": "86400", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: common });
    return new Response(
      JSON.stringify({ error: "Belvoid is paused while it is being rebuilt. Please try again later.", code: "SITE_OFFLINE" }),
      { status: 503, headers: { ...common, "Content-Type": "application/json; charset=utf-8" } }
    );
  }
  return new Response(request.method === "HEAD" ? null : PAGE, {
    status: 503,
    headers: { "Retry-After": "86400", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "Content-Type": "text/html; charset=utf-8" }
  });
}

export default function middleware(request) {
  return legacyEnabled() ? legacySite(request) : vendorSite(request);
}
