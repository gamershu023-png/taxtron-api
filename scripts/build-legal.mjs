#!/usr/bin/env node
/**
 * Builds the Belvoid legal and company pages from legal/pages/<slug>.html.
 *
 *   node scripts/build-legal.mjs          -> writes <slug>/index.html for every page
 *   node scripts/build-legal.mjs --check  -> exits 1 if a built page is out of date (CI)
 *
 * Each source file starts with a comment holding `title:` and `description:`, then the page body
 * (hero + policy cards). The header, policy tabs and footer are added here, so the tabs and the
 * footer stay the same on every page.
 *
 * BUSINESS FACTS: fill the empty values in FACTS below once and rebuild. Every page that shows them
 * picks them up. An empty value renders as a visible "being added" note (class="fill-in").
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PAGES as SEO_PAGES } from "./seo-pages.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const FACTS = {
  operator: "Raghav Shukla",
  businessForm: "sole proprietorship",
  tradeName: "Belvoid",
  // TODO(Raghav): fill these in, then run `node scripts/build-legal.mjs`.
  postalAddress: "", // full postal address of the business, e.g. "House no., street, city, state, PIN, India"
  city: "", // city whose courts will hear disputes, e.g. "Raipur, Chhattisgarh"
  gstin: "", // GSTIN if registered for GST; leave empty if not registered
  grievanceOfficer: "Raghav Shukla",
  grievanceDesignation: "Founder and Grievance Officer",
  grievanceEmail: "bliss@belvoid.com",
  supportEmail: "bliss@belvoid.com",
  altEmail: "hello@taxtron.in",
  phone: "+91 7587460166",
  hours: "Monday to Saturday, 10:00 AM to 7:00 PM IST",
  lastUpdated: "December 13, 2026"
};

function fact(key) {
  const v = String(FACTS[key] || "").trim();
  if (v) return v;
  const label = {
    postalAddress: "Postal address: being added",
    city: "the city where Belvoid is based, in India",
    gstin: "being added",
  }[key] || "being added";
  return `<span class="fill-in" data-fill="${key}">${label}</span>`;
}

export const PAGES = [
  { slug: "privacy", tab: "Privacy" },
  { slug: "terms", tab: "Terms" },
  { slug: "refund", tab: "Refunds" },
  { slug: "shipping", tab: "Pricing and delivery" },
  { slug: "cookies", tab: "Cookies" },
  { slug: "acceptable-use", tab: "Acceptable use" },
  { slug: "ai-content", tab: "AI content and copyright" },
  { slug: "your-data", tab: "Your data" },
  { slug: "grievance", tab: "Grievances" },
  { slug: "security", tab: "Security" },
  { slug: "contact", tab: "Contact" },
  { slug: "aboutus", tab: "About" },
  { slug: "brand-identity-disclaimer", tab: "Brand disclaimer" }
];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const escAttr = (s) => String(s).replace(/"/g, "&quot;");

function header() {
  return `  <header class="site-header" id="siteHeader">
    <div class="wrap header-row">
      <a href="/" class="brand" aria-label="Belvoid home">
        <img src="/assets/site/belvoid-mark-56.png" alt="" width="28" height="28" />
        <span class="brand-name">Belvoid</span>
      </a>

      <nav class="nav" id="siteNav" aria-label="Main">
        <a href="/studio">Studio</a>
        <a href="/pricing">Pricing</a>
        <a href="/edit">Web editor</a>
        <a href="/docs">Docs</a>
        <a href="/updates">Updates</a>
        <a href="/books">Books</a>
        <a href="/tools">Tools</a>
      </nav>

      <div class="header-actions">
        <button type="button" id="homeSignInBtn" class="link-btn">Sign in</button>
        <div id="homeAuthChip" class="account hidden">
          <img id="homeAuthAvatar" class="account-avatar" src="/assets/site/belvoid-mark-56.png" alt="" referrerpolicy="no-referrer" width="24" height="24" />
          <a href="/profile.html" id="homeAuthName" class="account-name">Account</a>
          <a href="/studio" id="homeAuthCredits" class="account-credits" title="AI credits in your Belvoid wallet">30 cr</a>
          <button type="button" id="homeSignOutBtn" class="link-btn small">Sign out</button>
        </div>
        <a class="btn btn-solid btn-sm js-download" href="https://github.com/gamershu023-png/taxtron-api/releases/latest">Download</a>
        <button type="button" class="menu-toggle" id="menuToggle" aria-expanded="false" aria-controls="siteNav">
          <span class="sr-only">Menu</span>
          <span class="menu-bars" aria-hidden="true"></span>
        </button>
      </div>
    </div>
  </header>`;
}

function tabs(active) {
  const links = PAGES.map((p) =>
    p.slug === active
      ? `      <a href="/${p.slug}" class="policy-tab active" aria-current="page">${p.tab}</a>`
      : `      <a href="/${p.slug}" class="policy-tab">${p.tab}</a>`
  ).join("\n");
  return `  <nav class="policy-tabs-wrap" aria-label="Policy navigation">
    <div class="policy-tabs">
${links}
    </div>
  </nav>`;
}

function footer() {
  return `  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <a href="/" class="brand" aria-label="Belvoid home">
          <img src="/assets/site/belvoid-mark-56.png" alt="" width="28" height="28" />
          <span class="brand-name">Belvoid</span>
        </a>
        <p>Creative software and publishing from India. Belvoid Studio runs on the Taxtron engine.</p>
        <p><a href="mailto:${FACTS.supportEmail}">${FACTS.supportEmail}</a><br /><a href="mailto:${FACTS.altEmail}">${FACTS.altEmail}</a></p>
      </div>
      <nav class="footer-col" aria-label="Product">
        <h4>Product</h4>
        <a href="/studio">Belvoid Studio</a>
        <a href="/pricing">Pricing</a>
        <a href="/edit">Web editor</a>
        <a href="/docs">Documentation</a>
        <a href="/updates">Updates</a>
        <a href="https://github.com/gamershu023-png/taxtron-api/releases" rel="noopener">Releases</a>
      </nav>
      <nav class="footer-col" aria-label="Belvoid">
        <h4>Belvoid</h4>
        <a href="/books">Books</a>
        <a href="/tools">Tools</a>
        <a href="/create">Creator suite</a>
        <a href="/explore/">Study hub</a>
        <a href="/aboutus">About</a>
        <a href="/contact">Contact</a>
        <a href="/grievance">Grievances</a>
      </nav>
      <nav class="footer-col" aria-label="Legal">
        <h4>Legal</h4>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="/refund">Refunds and cancellation</a>
        <a href="/shipping">Pricing and delivery</a>
        <a href="/cookies">Cookies</a>
        <a href="/acceptable-use">Acceptable use</a>
        <a href="/ai-content">AI content and copyright</a>
        <a href="/your-data">Your data</a>
        <a href="/security">Security</a>
        <a href="/brand-identity-disclaimer">Brand disclaimer</a>
      </nav>
    </div>
    <div class="wrap"><div class="footer-bottom">
      <span>© 2026 Belvoid · Operated by ${FACTS.operator} (${FACTS.businessForm}), India. Taxtron is a Belvoid brand.</span>
      <span>Payments by Razorpay</span>
    </div></div>
  </footer>`;
}

/** WebPage (AboutPage / ContactPage) + BreadcrumbList for search engines; names from scripts/seo-pages.mjs. */
function structuredData(slug, title, description) {
  const url = `https://belvoid.com/${slug}`;
  const name = (SEO_PAGES.find((p) => p.path === `/${slug}`) || {}).name || title;
  const type = slug === "aboutus" ? "AboutPage" : slug === "contact" ? "ContactPage" : "WebPage";
  const graph = [
    { "@type": type, "@id": `${url}#webpage`, url, name: title, description, inLanguage: "en-IN", isPartOf: { "@id": "https://belvoid.com/#website" }, publisher: { "@id": "https://belvoid.com/#organization" }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "Organization", "@id": "https://belvoid.com/#organization", name: "Belvoid", url: "https://belvoid.com/", logo: "https://belvoid.com/assets/site/belvoid-logo-512.png", email: "bliss@belvoid.com" },
    { "@type": "WebSite", "@id": "https://belvoid.com/#website", name: "Belvoid", url: "https://belvoid.com/" },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://belvoid.com/" }, { "@type": "ListItem", position: 2, name, item: url }] }
  ];
  return `{"@context":"https://schema.org","@graph":[\n    ${graph.map((n) => JSON.stringify(n)).join(",\n    ")}\n  ]}`.replace(/</g, "\\u003c");
}

function render(slug, src) {
  const meta = src.match(/^<!--([\s\S]*?)-->/);
  if (!meta) throw new Error(`${slug}: missing title/description comment`);
  const title = (meta[1].match(/title:\s*(.+)/) || [])[1]?.trim() || "Belvoid";
  const description = (meta[1].match(/description:\s*([\s\S]+?)\s*$/) || [])[1]?.trim().replace(/\s+/g, " ") || "";
  const body = src
    .slice(meta[0].length)
    .replace(/\{\{(\w+)\}\}/g, (_, k) => (k in FACTS ? fact(k) : `{{${k}}}`))
    .replace(/^\n+|\s+$/g, "");
  const extra = (meta[1].match(/script:\s*(.+)/) || [])[1]?.trim();
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Built by scripts/build-legal.mjs from legal/pages/${slug}.html. Edit the source, then rebuild. -->
  <!-- Google tag (gtag.js): loaded by consent.js only after the visitor allows analytics -->
  <script src="/assets/site/consent.js" defer></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', 'G-RYE7JTKQTB');
  </script>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0c0b0a" />
  <title>${esc(title)}</title>
  <meta name="description" content="${escAttr(description)}" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
  <link rel="canonical" href="https://belvoid.com/${slug}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Belvoid" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:title" content="${escAttr(title)}" />
  <meta property="og:description" content="${escAttr(description)}" />
  <meta property="og:url" content="https://belvoid.com/${slug}" />
  <meta property="og:image" content="https://belvoid.com/assets/home/og-belvoid-studio.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escAttr(title)}" />
  <meta name="twitter:description" content="${escAttr(description)}" />
  <meta name="twitter:image" content="https://belvoid.com/assets/home/og-belvoid-studio.jpg" />
  <script type="application/ld+json">
  ${structuredData(slug, title, description)}
  </script>
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/site/favicon-192.png" />
  <link rel="apple-touch-icon" href="/assets/site/apple-touch-icon.png" />
  <link rel="preload" href="/assets/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="/assets/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/assets/site/site.css" />
  <link rel="stylesheet" href="/legal.css" />
  <script>
    document.documentElement.classList.add("js");
    setTimeout(function () { if (!window.__belvoidHomeReady) document.documentElement.classList.remove("js"); }, 2500);
  </script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page-ambient" aria-hidden="true"></div>

${header()}

${tabs(slug)}

  <main class="legal-main" id="main">
${body}

    <p class="legal-note">This page is written in plain English. If a translation differs, the English version applies. Questions: <a href="mailto:${FACTS.supportEmail}">${FACTS.supportEmail}</a>.</p>
  </main>

${footer()}
  <script type="module" src="/assets/site/site.js"></script>${extra ? `\n  <script type="module" src="${extra}"></script>` : ""}
  <script src="/maintenance-notice.js" defer></script>
</body>
</html>
`;
}

export function buildAll({ check = false } = {}) {
  const stale = [];
  for (const { slug } of PAGES) {
    const src = fs.readFileSync(path.join(ROOT, "legal/pages", `${slug}.html`), "utf8");
    const html = render(slug, src);
    const out = path.join(ROOT, slug, "index.html");
    const current = fs.existsSync(out) ? fs.readFileSync(out, "utf8") : "";
    if (current !== html) {
      stale.push(slug);
      if (!check) {
        fs.mkdirSync(path.dirname(out), { recursive: true });
        fs.writeFileSync(out, html);
      }
    }
  }
  return stale;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes("--check");
  const stale = buildAll({ check });
  if (check && stale.length) {
    console.error(`Legal pages out of date: ${stale.join(", ")}. Run: node scripts/build-legal.mjs`);
    process.exit(1);
  }
  console.log(check ? "Legal pages are up to date." : `Built ${PAGES.length} legal pages (${stale.length} changed).`);
  const missing = Object.entries(FACTS).filter(([k, v]) => !String(v).trim()).map(([k]) => k);
  if (missing.length) console.log(`Still to fill in scripts/build-legal.mjs FACTS: ${missing.join(", ")}`);
}
