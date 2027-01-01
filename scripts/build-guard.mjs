// Builds belvoid.com into guard/*.html; middleware.js maps the addresses. "/" is the Belvoid home page with every
// product (home-page.mjs). Belvoid Guard lives at /guard, and its /security, /privacy, /terms, /docs, /support and
// /pricing addresses are fixed: Atlassian's listing links to them. Nothing outside belvoid.com loads, except Google Tag Manager after a visitor allows it (guard/consent.js).
//   node scripts/build-guard.mjs          write the pages
//   node scripts/build-guard.mjs --check  fail if a page is out of date (CI / tests)
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { sriYantraSvg, guardYantraSvg, GUARD_LAYERS } from "./guard-yantra.mjs";
import { PDF_PAGES, pdfRepairPages } from "./pdf-repair-pages.mjs";
import { GANTT_PAGES, ganttPages } from "./gantt-pages.mjs";
import { PLANS as DPDP_PLANS } from "../api/_lib/dpdp-plans.js";
import { VIDEO_PAGES, launchVideoPages } from "./launch-video-pages.mjs";
import { DPDP_PAGES, dpdpPages } from "./dpdp-pages.mjs";
import { LABELS_PAGES, labelsPages } from "./labels-pages.mjs";
import { PLANS as LABEL_PLANS } from "../api/_lib/labels-plans.js";
import { KIT_PAGES, webkitPages } from "./webkit-pages.mjs";
import { KIT } from "../api/_lib/webkit-plans.js";
import { GAME, GAME_PAGES, NAMES as GAME_DISTRICTS, raipurPages } from "./raipur-pages.mjs";
import { OPERATOR } from "./pdf-repair-pages.mjs";
import { PRODUCTS, GANTT_LISTING, productHero, icon } from "./site-products.mjs";
import { HOME_PAGE, ABOUT_PAGE, homePage, aboutPage } from "./home-page.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "guard");
const SITE = "https://belvoid.com";
const SUPPORT = "bliss@belvoid.com";
const UPDATED = "19 December 2026";
const SUBMITTED = "19 December 2026";
const EARLY = `mailto:${SUPPORT}?subject=Belvoid%20Guard%20launch%20access`;

export const PAGES = [
  HOME_PAGE,
  ABOUT_PAGE,
  { key: "guard", file: "guard.html", path: "/guard", name: "Belvoid Guard", lastmod: "2026-12-23", title: "Belvoid Guard: PII redaction and retention for Jira Cloud", description: "Masks card numbers, secrets and personal data in Jira Cloud and Jira Service Management, and purges stale tickets. Your data never leaves Atlassian." },
  { key: "pricing", file: "pricing.html", path: "/pricing", name: "Pricing", title: "Pricing | Belvoid Guard", description: "Free for up to 10 users. Standard $49 a month flat for 11 to 50 users, Advanced $99, then $1.25 or $1.75 per user. Planned, billed via the Marketplace." },
  { key: "security", file: "security.html", path: "/security", name: "Security", title: "Security and trust center | Belvoid Guard", description: "How Belvoid Guard keeps Jira data inside Atlassian: no external egress, an AES-256-GCM vault, audited reveal, four scopes and known limits." },
  { key: "docs", file: "docs.html", path: "/docs", name: "Documentation", title: "Documentation | Belvoid Guard", description: "Setup, every Jira scope and detection rule explained, custom rules, retention policies with JQL examples, audit log, limits and troubleshooting." },
  { key: "compare", file: "compare.html", path: "/compare", name: "Compare", title: "Belvoid Guard vs Atlassian Guard Premium | Compared", description: "A sourced comparison of Belvoid Guard, Atlassian Guard Premium and cleaning up Jira data by hand, with a checklist for judging any Marketplace app." },
  { key: "roadmap", file: "roadmap.html", path: "/roadmap", name: "Roadmap", title: "Roadmap | Belvoid Guard", description: "Belvoid Guard roadmap: Marketplace launch, a one-click GDPR and DSAR anonymizer for JSM (v1.1), then Confluence Cloud and Rovo hygiene (v1.2)." },
  { key: "changelog", file: "changelog.html", path: "/changelog", name: "Changelog", title: "Changelog | Belvoid Guard", description: "Every notable change to the Belvoid Guard app for Jira Cloud and to belvoid.com, newest first, with dates.", updated: "23 December 2026", lastmod: "2026-12-23" },
  { key: "support", file: "support.html", path: "/support", name: "Support", title: "Support | Belvoid Guard", description: "Email bliss@belvoid.com. We reply within 24 to 48 business hours. Security reports, status and changelog for Belvoid Guard." },
  { key: "privacy", file: "privacy.html", path: "/privacy", name: "Privacy", updated: "25 December 2026", lastmod: "2026-12-25", title: "Privacy policy | Belvoid Guard", description: "Belvoid Guard processes Jira content only inside Atlassian's Forge platform. No third-party subprocessors for the app. Website cookies only if you agree." },
  { key: "terms", file: "terms.html", path: "/terms", name: "Terms", title: "End user license agreement and terms | Belvoid Guard", description: "Terms for using Belvoid Guard on Jira Cloud and the belvoid.com website, alongside the Atlassian Marketplace Terms of Use." },
  ...PDF_PAGES,
  ...GANTT_PAGES,
  ...DPDP_PAGES,
  ...VIDEO_PAGES,
  ...LABELS_PAGES,
  ...KIT_PAGES,
  ...GAME_PAGES
];
// The cookie choice (guard/consent.js) changed these policies on 25 December 2026.
for (const p of PAGES) if (/\/privacy\.html$|^launch-videos\/terms\.html$/.test(p.file)) Object.assign(p, { updated: "25 December 2026", lastmod: "2026-12-25" });
Object.assign(PAGES.find((p) => p.key === "privacy" && p.path === "/privacy"), { updated: "1 January 2027", lastmod: "2027-01-01" }); // the Android app of the Raipur game

const P = Object.fromEntries(PAGES.map((p) => [p.key, p]));
const NOT_FOUND = { key: "404", path: "/404", name: "Not found", brand: "home", title: "Page not found | Belvoid", description: "This page doesn't exist on belvoid.com.", noindex: true };

const MARK = `<img src="/guard/belvoid-logo-96.png" alt="" width="28" height="28">`;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const ORG = { "@type": "Organization", "@id": SITE + "/#org", name: "Belvoid", url: SITE + "/", email: SUPPORT, logo: SITE + "/guard/belvoid-logo-512.png" };

// One entry per product: the name and menu in the header, and its part of the footer.
// Menu entries are [address, label, class]; "hide-sm" leaves the entry out on phones.
const BRANDS = {
  home: {
    site: "Belvoid", root: "/",
    nav: [
      ["/#products", "Products"],
      ["/#tips", "Tips", "hide-sm"],
      ["/#everything", "Everything", "hide-sm"],
      ["/about", "About"]
    ],
    cta: null,
    intro: `Software and services for the jobs that keep getting put off. An independent business in India.`,
    columns: [
      `<div><p class="foot-h">Free to use</p><a href="/guard#try">Ticket text tester</a><a href="/pdf-repair/checker">PDF checker</a><a href="/dpdp#make">Privacy notice maker</a><a href="/raipur">Raipur driving game</a></div>`,
      `<div><p class="foot-h">Company</p><a href="/about">About and contact</a><a href="/about#policies">Policies by product</a><a href="/support">Belvoid Guard support</a></div>`,
      `<div><p class="foot-h">Write to us</p><a href="mailto:${SUPPORT}">${SUPPORT}</a><a href="/about#contact">Phone and address</a></div>`
    ],
    fine: [
      `© 2026 Belvoid. Atlassian and Jira are trademarks of Atlassian. Belvoid is an independent business and is not affiliated with Atlassian or any government.`,
      `Belvoid Studio has been retired. Existing Studio customers: <a href="/legacy/studio-terms">Studio terms</a> · <a href="/legacy/studio-privacy">Studio privacy</a> · <a href="/legacy/studio-refunds">Studio refunds</a>`
    ]
  },
  guard: {
    site: "Belvoid Guard", root: "/guard",
    nav: [
      ["/guard#try", "Try it", "hide-sm"],
      ["/pricing", "Pricing"],
      ["/security", "Security"],
      ["/docs", "Docs"],
      ["/support", "Support", "hide-sm"]
    ],
    cta: ["/support", "Contact"],
    intro: `PII redaction and data retention for Jira Cloud, built on Atlassian Forge by Belvoid, an independent vendor. Submitted to the Atlassian Marketplace, pending review.`,
    columns: [
      `<div><p class="foot-h">Product</p><a href="/guard#how">How it works</a><a href="/pricing">Pricing</a><a href="/compare">Compare</a><a href="/roadmap">Roadmap</a><a href="/changelog">Changelog</a></div>`,
      `<div><p class="foot-h">Trust</p><a href="/security">Security</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/docs#limits">Known limits</a></div>`,
      `<div><p class="foot-h">Help</p><a href="/docs">Documentation</a><a href="/docs#troubleshooting">Troubleshooting</a><a href="/support">Support</a><a href="mailto:${SUPPORT}">${SUPPORT}</a></div>`
    ],
    fine: [
      `© 2026 Belvoid. Atlassian, Jira, Jira Service Management and Forge are trademarks of Atlassian. Belvoid is an independent vendor and is not affiliated with or endorsed by Atlassian.`,
      `Belvoid Studio has been retired from belvoid.com. Existing Studio customers: <a href="/legacy/studio-terms">Studio terms</a> · <a href="/legacy/studio-privacy">Studio privacy</a> · <a href="/legacy/studio-refunds">Studio refunds</a>`
    ]
  },
  pdf: {
    site: "Belvoid PDF repair", root: "/pdf-repair",
    nav: [
      ["/pdf-repair#prices", "Prices"],
      ["/pdf-repair/checker", "Free checker", "hide-sm"],
      ["/pdf-repair#sample", "Sample", "hide-sm"],
      ["/pdf-repair/delivery", "Delivery", "hide-sm"],
      ["/pdf-repair/refunds", "Refunds", "hide-sm"],
      ["/pdf-repair/contact", "Contact"]
    ],
    cta: [`mailto:${SUPPORT}?subject=Free%20PDF%20test`, "Free test"],
    intro: `Repaired PDFs for people who use screen readers. A service by Belvoid, an independent business in India.`,
    columns: [
      `<div><p class="foot-h">Service</p><a href="/pdf-repair#prices">Prices</a><a href="/pdf-repair/checker">Free PDF checker</a><a href="/pdf-repair#sample">Sample files</a><a href="/pdf-repair#how">How a job runs</a><a href="/pdf-repair#guides">Free guides</a></div>`,
      `<div><p class="foot-h">Policies</p><a href="/pdf-repair/terms">Terms and conditions</a><a href="/pdf-repair/privacy">Privacy policy</a><a href="/pdf-repair/refunds">Refunds and cancellation</a><a href="/pdf-repair/delivery">Shipping and delivery</a></div>`,
      `<div><p class="foot-h">Help</p><a href="/pdf-repair/contact">About and contact</a><a href="mailto:${SUPPORT}">${SUPPORT}</a></div>`
    ],
    fine: [
      `© 2026 Belvoid. We do not promise legal compliance, and nothing here is legal advice.`
    ]
  },
  dpdp: {
    site: "Belvoid DPDP Pack", root: "/dpdp",
    nav: [
      ["/dpdp#papers", "What is in it", "hide-sm"],
      ["/dpdp#price", "Price"],
      ["/dpdp#questions", "Questions", "hide-sm"],
      ["/dpdp/hindi", "हिन्दी"]
    ],
    cta: ["/dpdp#make", "Free notice"],
    intro: `Privacy notices and forms for small businesses in India. Made by Belvoid, an independent business in Raipur.`,
    columns: [
      `<div><p class="foot-h">Pack</p><a href="/dpdp#make">Make a free notice</a><a href="/dpdp#papers">What is in it</a><a href="/dpdp#price">Price</a><a href="/dpdp/hindi" lang="hi">हिन्दी</a></div>`,
      `<div><p class="foot-h">Policies</p><a href="/dpdp/terms">Terms</a><a href="/dpdp/terms#refunds">Refunds</a><a href="/dpdp/terms#delivery">Delivery</a><a href="/dpdp/privacy">Privacy</a></div>`,
      `<div><p class="foot-h">Help</p><a href="/dpdp/terms#contact">Contact</a><a href="mailto:${SUPPORT}">${SUPPORT}</a></div>`
    ],
    fine: [
      `© 2026 Belvoid. The pack is not legal advice and does not by itself make a business compliant. Belvoid is not part of the government.`
    ]
  },
  video: {
    site: "Belvoid Launch videos", root: "/launch-videos",
    nav: [
      ["/launch-videos#samples", "Samples"],
      ["/launch-videos#prices", "Prices"],
      ["/launch-videos#questions", "Questions", "hide-sm"],
      ["/launch-videos/terms", "Terms", "hide-sm"]
    ],
    cta: [`mailto:${SUPPORT}?subject=Launch%20video`, "Order"],
    intro: `Short launch videos for software companies. A service by Belvoid, an independent business in India.`,
    columns: [
      `<div><p class="foot-h">Service</p><a href="/launch-videos#samples">Samples</a><a href="/launch-videos#prices">Prices</a><a href="/launch-videos#how">How it works</a></div>`,
      `<div><p class="foot-h">Policies</p><a href="/launch-videos/terms">Terms</a><a href="/launch-videos/terms#refunds">Refunds and cancelling</a><a href="/launch-videos/terms#delivery">Delivery</a><a href="/launch-videos/terms#privacy">Privacy</a></div>`,
      `<div><p class="foot-h">Help</p><a href="/launch-videos/terms#contact">Contact</a><a href="mailto:${SUPPORT}">${SUPPORT}</a></div>`
    ],
    fine: [
      `© 2026 Belvoid.`
    ]
  },
  // Other pages link to it only once GANTT_LISTING is set in site-products.mjs.
  gantt: {
    site: "Belvoid Gantt", root: "/gantt",
    nav: [
      ["/gantt#features", "Features", "hide-sm"],
      ["/gantt#prices", "Prices"],
      ["/gantt/docs", "Guide"],
      ["/gantt/privacy", "Privacy", "hide-sm"]
    ],
    cta: ["/gantt/docs#support", "Contact"],
    intro: `Gantt chart and critical path for Jira Cloud, by Belvoid, an independent vendor in India.${GANTT_LISTING ? "" : " Not on the Atlassian Marketplace yet."}`,
    columns: [
      `<div><p class="foot-h">Product</p><a href="/gantt#features">Features</a><a href="/gantt#prices">Prices</a><a href="/gantt/docs">Guide</a><a href="/gantt/docs#limits">Known limits</a></div>`,
      `<div><p class="foot-h">Policies</p><a href="/gantt/privacy">Privacy policy</a><a href="/gantt/terms">Terms</a></div>`,
      `<div><p class="foot-h">Help</p><a href="/gantt/docs#support">Support</a><a href="mailto:${SUPPORT}">${SUPPORT}</a></div>`
    ],
    fine: [
      `© 2026 Belvoid. Atlassian and Jira are trademarks of Atlassian. Belvoid is not affiliated with or endorsed by Atlassian.`
    ]
  },
  labels: {
    site: "Belvoid Labels", root: "/labels",
    nav: [
      ["/labels/sizes", "Sizes"],
      ["/labels#price", "Price"],
      ["/labels/help", "Help", "hide-sm"]
    ],
    cta: ["/labels/make", "Make labels"],
    intro: `Address, price, barcode and QR labels from a spreadsheet. Made by Belvoid, an independent business in India.`,
    columns: [
      `<div><p class="foot-h">Print</p><a href="/labels/make">Label maker</a><a href="/labels/print-labels-from-excel">From Excel</a><a href="/labels/print-labels-from-google-sheets">From Google Sheets</a><a href="/labels/barcode-labels">Barcodes and QR</a></div>`,
      `<div><p class="foot-h">Help</p><a href="/labels/help">How it works</a><a href="/labels/labels-not-lining-up">Labels not lining up</a><a href="/labels/sizes">Label sizes</a><a href="mailto:${SUPPORT}">${SUPPORT}</a></div>`,
      `<div><p class="foot-h">Policies</p><a href="/labels/terms">Terms</a><a href="/labels/terms#refunds">Refunds</a><a href="/labels/privacy">Privacy</a><a href="/labels/terms#contact">Contact</a></div>`
    ],
    fine: [
      `© 2026 Belvoid. Avery, Excel and Google Sheets are trademarks of their owners, who have nothing to do with this product.`
    ]
  },
  game: {
    site: "Raipuriha", root: "/raipur",
    nav: [
      ["/raipur/about", "About"],
      ["/raipur/places", "Places"],
      ["/raipur/hindi", "हिन्दी"]
    ],
    cta: ["/raipur", "Play"],
    intro: `A free driving game on the real roads of Raipur and its neighbours. Made by Belvoid, an independent business in Raipur.`,
    columns: [
      `<div><p class="foot-h">Game</p><a href="/raipur">Play</a><a href="/raipur/about">About the game</a><a href="/raipur/places">Places</a><a href="/raipur/hindi" lang="hi">हिन्दी</a></div>`,
      `<div><p class="foot-h">Help</p><a href="/raipur/about#start">How to start</a><a href="/raipur/about#questions">Questions</a><a href="/privacy#raipur-game">Privacy</a></div>`,
      `<div><p class="foot-h">Write to us</p><a href="mailto:${SUPPORT}">${SUPPORT}</a></div>`
    ],
    fine: [
      `© 2026 Belvoid. Map © OpenStreetMap contributors, Overture Maps. Named places and businesses have nothing to do with this game.`
    ]
  },
  kit: {
    site: "Belvoid Website Kit", root: "/website-kit",
    nav: [
      ["/website-kit#inside", "क्या है", "hide-sm"],
      ["/website-kit#price", "दाम"],
      ["/website-kit#questions", "सवाल", "hide-sm"]
    ],
    cta: ["/website-kit/first-page", "मुफ़्त पाठ"],
    intro: `A Hindi kit for building your first website with free AI tools. Made by Belvoid, an independent business in India.`,
    columns: [
      `<div lang="hi"><p class="foot-h">किट</p><a href="/website-kit/first-page">मुफ़्त पहला पाठ</a><a href="/website-kit#inside">किट में क्या है</a><a href="/website-kit#price">दाम</a><a href="/website-kit#questions">सवाल</a></div>`,
      `<div><p class="foot-h">Policies</p><a href="/website-kit/terms">Terms</a><a href="/website-kit/terms#refunds">Refunds</a><a href="/website-kit/terms#delivery">Delivery</a><a href="/website-kit/privacy">Privacy</a></div>`,
      `<div><p class="foot-h">Help</p><a href="/website-kit/terms#contact">Contact</a><a href="mailto:${SUPPORT}">${SUPPORT}</a></div>`
    ],
    fine: [
      `© 2026 Belvoid. Gemini, ChatGPT, GitHub, Cloudflare and Instagram are trademarks of their owners, who have nothing to do with this kit. No income is promised.`
    ]
  }
};

const productLinks = (size) => PRODUCTS.map((p) => `<a href="${p.path}">${icon(p.key, size)}<span><b>${p.name}</b><span>${p.what}</span></span></a>`).join("");
const APPS = `<details class="apps"><summary aria-label="All Belvoid products"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">${[5, 12, 19].flatMap((y) => [5, 12, 19].map((x) => `<circle cx="${x}" cy="${y}" r="2"/>`)).join("")}</svg></summary><div class="apps-menu">${productLinks(36)}<a class="apps-all" href="/">Belvoid home</a></div></details>`;
const OG = { gantt: ["home/og-belvoid.png", "Belvoid: for the jobs that keep getting put off."], guard: ["og-belvoid-guard.png", "Belvoid Guard: redact PII and secrets in Jira. Your data never leaves Atlassian."], home: ["home/og-belvoid.png", "Belvoid: for the jobs that keep getting put off."], pdf: ["home/og-pdf.png", "Belvoid PDF repair: PDFs that a screen reader can read."], dpdp: ["home/og-dpdp.png", "Belvoid DPDP Pack: DPDP papers for your business, ready to print."], video: ["launch-videos/gantt.jpg", "A frame from a Belvoid launch video.", 1280, 720], labels: ["home/og-labels.png", "Belvoid Labels: from a list to a sheet of labels."], kit: ["home/og-kit.png", "Belvoid Website Kit: अपनी पहली वेबसाइट, अपने फ़ोन पर।"], game: ["raipur/og.jpg", "रइपुरिहा: an auto on a Raipur road in the free driving game."] };

function layout(page, body, { faq } = {}) {
  const key = page.brand || "guard", brand = BRANDS[key], { site, root } = brand;
  const nav = brand.nav
    .map(([href, label, cls]) => `<a href="${href}"${cls ? ` class="${cls}"` : ""}${href === page.path ? ' aria-current="page"' : ""}>${label}</a>`)
    .join("\n      ");
  const graph = [ORG];
  if (page.key === "home") {
    graph.push({ "@type": "WebSite", "@id": SITE + "/#website", name: "Belvoid", url: SITE + "/", publisher: { "@id": SITE + "/#org" } });
    graph.push({ "@type": "ItemList", name: "Belvoid products", itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: SITE + p.path })) });
  } else if (page.key === "guard") {
    graph.push({ "@type": "SoftwareApplication", name: "Belvoid Guard", applicationCategory: "SecurityApplication", operatingSystem: "Jira Cloud (Atlassian Forge)", description: page.description, url: SITE + page.path, publisher: { "@id": SITE + "/#org" } });
  } else if (page.path === "/pdf-repair") {
    graph.push({ "@type": "Service", name: "PDF repair", serviceType: "PDF accessibility repair", description: page.description, url: SITE + page.path, provider: { "@id": SITE + "/#org" }, offers: { "@type": "Offer", name: "Pilot, up to 40 pages", price: "99", priceCurrency: "USD" } });
  } else if (page.path === "/gantt") {
    graph.push({ "@type": "SoftwareApplication", name: "Belvoid Gantt", applicationCategory: "BusinessApplication", operatingSystem: "Jira Cloud (Atlassian Forge)", description: page.description, url: SITE + page.path, publisher: { "@id": SITE + "/#org" } });
  } else if (page.path === "/launch-videos") {
    graph.push({ "@type": "Service", name: "Launch videos", serviceType: "Software launch video production", description: page.description, url: SITE + page.path, provider: { "@id": SITE + "/#org" }, offers: { "@type": "Offer", name: "One 30-second video, first five clients", price: "149", priceCurrency: "USD" } });
  } else if (page.path === "/dpdp") {
    graph.push({ "@type": "Product", name: "DPDP Pack", description: page.description, url: SITE + page.path, brand: { "@id": SITE + "/#org" }, offers: { "@type": "Offer", price: String(DPDP_PLANS.single.paise / 100), priceCurrency: "INR", availability: "https://schema.org/InStock", url: SITE + "/dpdp#price" } });
  } else if (page.path === "/website-kit") {
    graph.push({ "@type": "Product", name: "Website Kit", description: page.description, inLanguage: "hi", url: SITE + page.path, brand: { "@id": SITE + "/#org" }, offers: { "@type": "Offer", price: String(KIT.paise / 100), priceCurrency: "INR", availability: "https://schema.org/InStock", url: SITE + "/website-kit#price" } });
  } else if (page.path === "/labels") {
    graph.push({ "@type": "WebApplication", name: "Belvoid Labels", applicationCategory: "BusinessApplication", operatingSystem: "Any modern browser", description: page.description, url: SITE + page.path, publisher: { "@id": SITE + "/#org" }, offers: [{ "@type": "Offer", name: "Free", price: "0", priceCurrency: "INR" }, { "@type": "Offer", name: "1 year", price: String(LABEL_PLANS.year.INR / 100), priceCurrency: "INR" }] });
  } else if (!page.noindex) {
    if (page.key === "pdf-checker") graph.push({ "@type": "WebApplication", name: "Belvoid PDF checker", applicationCategory: "UtilitiesApplication", operatingSystem: "Any modern browser", description: page.description, url: SITE + page.path, publisher: { "@id": SITE + "/#org" }, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } });
    graph.push({ "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: site, item: SITE + root },
      { "@type": "ListItem", position: 2, name: page.name, item: SITE + page.path }
    ] });
  }
  if (page.ld) graph.push(page.ld);
  if (faq) graph.push({ "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) });
  const ld = `\n<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>`;
  return `<!DOCTYPE html>
<html lang="${page.lang || "en"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${page.path}">`}${key === "game" ? '\n<meta name="robots" content="max-image-preview:large">' : ""}${Object.entries(page.alt || {}).map(([l, p]) => `\n<link rel="alternate" hreflang="${l}" href="${SITE}${p}">`).join("")}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${SITE}${page.path}">
<meta property="og:image" content="${SITE}/guard/${OG[key][0]}">
<meta property="og:image:alt" content="${OG[key][1]}">
<meta property="og:image:width" content="${OG[key][2] || 1200}">
<meta property="og:image:height" content="${OG[key][3] || 630}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/guard/${OG[key][0]}">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="theme-color" content="#ffffff">
<link rel="icon" type="image/png" sizes="192x192" href="/guard/favicon-192.png">
<link rel="apple-touch-icon" href="/guard/apple-touch-icon.png">
<link rel="preload" href="/guard/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/guard/guard.css">
<script defer src="/guard/site.js"></script>${page.key === "guard" ? '\n<link rel="modulepreload" href="/guard/engine/detector.js">\n<script type="module" src="/guard/home.js"></script>' : ""}${(page.scripts || []).map((x) => `\n<script defer src="${x}"></script>`).join("")}${page.module ? `\n<script type="module" src="${page.module}"></script>` : ""}${key === "game" ? '\n<link rel="stylesheet" href="/guard/raipur/pages.css">' : ""}${key === "dpdp" ? '\n<link rel="stylesheet" href="/guard/dpdp/dpdp.css">' : key === "kit" ? '\n<link rel="stylesheet" href="/guard/website-kit/kit.css">' : ""}${ld}
</head>
<body class="c-${key}">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap">
    <div class="brand"><a href="/" aria-label="Belvoid home">${MARK}${key === "home" ? "<span>Belvoid</span>" : ""}</a>${key === "home" ? "" : `<a class="brand-product" href="${root}">${site.replace("Belvoid ", "<span>Belvoid </span>")}</a>`}</div>
    <nav class="nav" aria-label="Main">
      ${nav}${brand.cta ? `
      <a class="btn btn-solid hide-sm" href="${brand.cta[0]}">${brand.cta[1]}</a>` : ""}
    </nav>
    ${APPS}
  </div>
</header>
<main id="main">
${body.trim()}
</main>
<footer>
  <div class="wrap">
    <div class="foot-products" role="navigation" aria-label="All products">${productLinks(32)}</div>
    <div class="foot">
      <div>
        <a class="brand" href="${root}">${MARK}${site}</a>
        <p style="margin-top:14px;max-width:34ch">${brand.intro}</p>
      </div>
      ${brand.columns.join("\n      ")}
    </div>
    <div class="fine">
      ${brand.fine.map((x) => `<span>${x}</span>`).join("\n      ")}
      ${key === "home" ? "" : '<span><a href="/">Belvoid home</a> · <a href="/about">About and contact</a></span>'}
      <span><a href="/privacy#cookies">Cookies</a></span>
    </div>
  </div>
</footer>
</body>
</html>
`;
}

function docPage(page, { eyebrow, heading, intro, toc, content }) {
  const tocHtml = toc.map(([id, label]) => `<a href="#${id}">${label}</a>`).join("");
  return layout(page, `
<div class="doc-head"><div class="wrap">
  <p class="eyebrow">${page.brand === "home" ? "" : icon(page.brand || "guard", 28)}${eyebrow}</p>
  <h1>${heading}</h1>
  <p class="lead">${intro}</p>
  <p class="meta">Last updated ${page.updated || UPDATED}</p>
</div></div>
<div class="wrap doc">
  <nav class="toc" aria-label="On this page"><p>On this page</p>${tocHtml}</nav>
  <article class="prose">
${content.trim()}
  </article>
</div>`);
}

const PRE_RELEASE = `<div class="callout"><strong>Pending Marketplace approval.</strong> Belvoid Guard was submitted to the Atlassian Marketplace on ${SUBMITTED} and is waiting for Atlassian's review. This page describes the submitted version. To hear the day it's listed, email <a href="${EARLY}">${SUPPORT}</a>.</div>`;

const faqHtml = (items) => items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ");

const GUARD_FAQ = [
  ["Does any Jira data leave Atlassian?", "No. Guard is a Forge app with no external domains in its manifest, no remote backend and no Connect modules. It reads and writes your Jira data only through Atlassian's own APIs and stores what it keeps in Forge storage on Atlassian's infrastructure. Belvoid has no server that receives your data."],
  ["Is it on the Atlassian Marketplace yet?", `It has been submitted and is waiting for Atlassian's review, which usually takes two to three weeks. Until it's listed it can't be installed. Email <a href="${EARLY}">${SUPPORT}</a> and we'll tell you the day it goes live.`],
  ["Is Belvoid part of Atlassian?", "No. Belvoid is an independent software vendor. Belvoid Guard is built on Atlassian's Forge platform and sold through the Atlassian Marketplace, but Belvoid is not affiliated with or endorsed by Atlassian."],
  ["Can a redacted value be recovered?", "On the Advanced plan, yes, by a Jira administrator or someone an administrator names. The original is encrypted with AES-256-GCM in your site's Forge storage, and every reveal is written to the audit log before the value is shown. On Standard there is no vault, so redaction can't be undone. Values removed by a retention policy are gone for good."],
  ["Does it remove the value from the issue history?", "No, and no app can. Redaction is an edit, so Jira's History tab still shows the earlier text to people who can see the issue. Guard also runs a few seconds after a save, so Jira may already have sent the original in a notification email. See <a href=\"/docs#limits\">known limits</a>."],
  ["Will it break my tickets' formatting?", "No. Jira stores text in Atlassian Document Format. Guard only changes the text pieces that contain a match, so tables, panels, mentions and links stay as they were."],
  ["How is this different from Atlassian Guard Premium?", "Atlassian Guard Premium is Atlassian's own security subscription. Its content scanning alerts on sensitive data and an admin redacts each finding by hand. Belvoid Guard masks automatically, can keep an encrypted original, and adds scheduled retention. If you already pay for Guard Premium, try it first. See the <a href=\"/compare\">comparison</a>."],
  ["Does Belvoid hold SOC 2 or ISO 27001 certification?", "Not today, and we won't claim it until it's true. Guard is designed to help you meet your own SOC 2, ISO 27001, HIPAA and GDPR obligations by keeping sensitive data out of tickets and giving you an exportable audit trail."]
];


const PRICE_CARDS = `<div class="grid-3">
      <div class="card price">
        <span class="tag">Free</span>
        <div class="amount">$0</div><div class="per">per month, up to 10 users, forever</div>
        <p class="muted">Full Standard features for small teams. Atlassian applies it automatically.</p>
      </div>
      <div class="card price featured">
        <span class="tag">Standard <span class="badge plan">Planned pricing</span></span>
        <div class="amount">$49</div><div class="per">per month flat for 11 to 50 users, then $1.25 per user per month above 50</div>
        <ul>
          <li>Real-time PII and secret redaction for Jira and Jira Service Management</li>
          <li>Summaries, descriptions, environment and comments</li>
          <li>Allowlists, per-project settings, custom rules</li>
          <li>30-day audit log and CSV export</li>
        </ul>
      </div>
      <div class="card price">
        <span class="tag">Advanced <span class="badge plan">Planned pricing</span></span>
        <div class="amount">$99</div><div class="per">per month flat for 11 to 50 users, then $1.75 per user per month above 50</div>
        <ul>
          <li>Everything in Standard</li>
          <li>AES-256-GCM encrypted vault with audited admin reveal</li>
          <li>Scheduled JQL retention with attachment purge</li>
          <li>Unlimited CSV compliance exports, audit log kept while installed</li>
        </ul>
      </div>
    </div>`;

const PRICE_EXAMPLES = `<div class="table-wrap"><table>
      <thead><tr><th>Jira users</th><th>Standard per month</th><th>Advanced per month</th></tr></thead>
      <tbody>
        <tr><td>1 to 10</td><td>$0</td><td>$0</td></tr>
        <tr><td>11 to 50</td><td>$49</td><td>$99</td></tr>
        <tr><td>100</td><td>$111.50 ($49 + 50 &times; $1.25)</td><td>$186.50 ($99 + 50 &times; $1.75)</td></tr>
        <tr><td>250</td><td>$299 ($49 + 200 &times; $1.25)</td><td>$449 ($99 + 200 &times; $1.75)</td></tr>
      </tbody>
    </table></div>`;

const STATUS_TABLE = `<div class="table-wrap"><table>
      <thead><tr><th>Step</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td>App built and tested on Jira Cloud</td><td>Done</td></tr>
        <tr><td>Atlassian "Runs on Atlassian" eligibility check</td><td>Passed</td></tr>
        <tr><td>Submitted to the Atlassian Marketplace</td><td>Done, ${SUBMITTED}</td></tr>
        <tr><td>Atlassian review and approval</td><td>Pending (usually 10 to 15 business days)</td></tr>
        <tr><td>Public listing and installs</td><td>After approval</td></tr>
        <tr><td>Advanced edition</td><td>Planned, needs Atlassian to enable editions</td></tr>
      </tbody>
    </table></div>`;

/* ---------------------------------------------------------------- Belvoid Guard */
const CHECK = `<svg class="check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SAMPLE = `Customer: I was charged twice on 4111 1111 1111 1111.
Please refund to the same card. Email me at priya.k@example.com
or call +91 98765 43210.

Agent: Verified PAN ABCPE1234F and IBAN GB82 WEST 1234 5698 7654 32.
US contractor SSN on file: 512-46-8823.

Dev: retried with aws_access_key_id = AKIAZ7QW3RTX9KLM2PVB
Order 4111 1111 1111 1112 is left alone: it fails the Luhn check.`;
const CATS = [["CARD", "Cards", true], ["SECRET", "Secrets", true], ["GOVID", "Government IDs", true], ["EMAIL", "Email", true], ["PHONE", "Phone", false]];

const guardHome = `${productHero("guard", {
  pill: '<a class="pill" href="#status"><span class="dot" aria-hidden="true"></span>Submitted to the Atlassian Marketplace. Pending review.</a>',
  heading: "Sensitive data out of Jira. Nothing out of Atlassian.",
  lead: "Belvoid Guard masks card numbers, API keys, government IDs and personal data in Jira issues and comments, and clears old tickets on a schedule. It runs entirely on Atlassian Forge, with no servers of ours and no outbound calls.",
  cta: '<a class="btn btn-solid" href="#try">Try the detector</a><a class="btn btn-line" href="/security">How we keep data safe</a>'
})}
<section class="trust-row" aria-label="Key facts">
  <div class="wrap">
    <div class="trust">
      <div><b>${CHECK}Zero egress</b><span>No external domains in the app manifest. Nothing to send data to.</span></div>
      <div><b>${CHECK}Four scopes</b><span>Read and write Jira work, app storage, personal-data reporting. <a href="/docs#scopes">See why</a>.</span></div>
      <div><b>${CHECK}Encrypted originals</b><span>AES-256-GCM vault inside your site's Forge storage (Advanced).</span></div>
      <div><b>${CHECK}Cookies only if you say yes</b><span>This website asks before it loads Google's visit statistics. The app has none.</span></div>
    </div>
  </div>
</section>

<section id="try" class="tint">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Try it in your browser</p>
      <h2>Paste a ticket. See what Guard would mask.</h2>
      <p class="lead">This box runs the same detector code as the app, right here on this page. What you type is never sent anywhere. The sample uses test values only.</p>
    </div>
    <fieldset class="cats" id="pg-cats">
      <legend>Detect</legend>
      ${CATS.map(([v, l, on]) => `<label><input type="checkbox" value="${v}"${on ? " checked" : ""}> ${l}</label>`).join("\n      ")}
    </fieldset>
    <div class="play">
      <div class="play-pane">
        <div class="play-head"><label for="pg-in">Ticket text</label><span><button type="button" id="pg-reset">Sample</button> <button type="button" id="pg-clear">Clear</button></span></div>
        <textarea id="pg-in" spellcheck="false" autocomplete="off">${esc(SAMPLE)}</textarea>
      </div>
      <div class="play-pane">
        <div class="play-head"><span>After Belvoid Guard</span></div>
        <pre class="play-out" id="pg-out" aria-live="polite">${esc(SAMPLE)}</pre>
        <div class="play-foot"><span id="pg-stats">Load the page with JavaScript on to run the detector.</span><span class="safe">${CHECK}Runs locally. Nothing is uploaded.</span></div>
      </div>
    </div>
    <p class="play-note">Phone numbers are off by default in the app too, because order and ticket numbers often look like phone numbers. In Jira, Guard also keeps the original in an encrypted vault on Advanced, and writes every change to the audit log.</p>
  </div>
</section>

<section id="yantra">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">The Guard yantra</p>
      <h2>Protection in layers, around the thing that matters.</h2>
      <p class="lead">A yantra is a diagram of concentric layers around a single point. Ours maps exactly how Belvoid Guard is built. Point at a layer to see where it sits.</p>
    </div>
    <div class="gy">
      ${guardYantraSvg()}
      <ol class="gy-list">
        ${GUARD_LAYERS.map(([k, t, d], i) => `<li data-l="${k}" tabindex="0"><span class="n" aria-hidden="true">${i === 0 ? "•" : i + 1}</span><div><b>${t}</b><span>${d}</span></div></li>`).join("\n        ")}
      </ol>
    </div>
  </div>
</section>

<section id="how" class="tint">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Two compliance jobs, one app</p>
      <h2>Mask it when it arrives. Clear it when it's no longer needed.</h2>
      <p class="lead">Most teams handle redaction and retention with separate tools, or by hand. Belvoid Guard does both inside your Jira site.</p>
    </div>
    <div class="grid-2">
      <div class="card">
        <span class="tag">Real-time redaction</span>
        <h3>Caught seconds after it's posted</h3>
        <p class="muted">When an issue is created or edited, or a comment is added, Guard scans the text and replaces sensitive values with tokens. On Advanced, the original is encrypted and kept in your site's Forge storage for an authorized reveal.</p>
        <ul>
          <li>Summary, description, environment and comments, in Jira and JSM</li>
          <li>Keeps tables, mentions, links and formatting intact</li>
          <li>Reveal limited to Jira admins and people you name</li>
          <li>Small text attachments are checked and flagged for review</li>
          <li>Every mask and reveal is written to the audit log</li>
        </ul>
      </div>
      <div class="card">
        <span class="tag">Scheduled retention</span>
        <h3>Old tickets cleared on your schedule</h3>
        <p class="muted">Write a retention policy in JQL, such as resolved support tickets older than 90 days. Each day Guard finds the matching issues, scrubs the fields you chose, can delete expired attachments, and records a SHA-256 certificate.</p>
        <ul>
          <li>Policies in plain JQL</li>
          <li>Runs daily in batches, safe to re-run</li>
          <li>Labels purged issues <code>belvoid-purged</code></li>
          <li>CSV export of the audit log for your auditors</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section id="architecture">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Zero-egress architecture</p>
      <h2>Everything runs inside Atlassian's Forge platform.</h2>
      <p class="lead">Detection, encryption, audit logging and scheduled purging all run as Forge functions on Atlassian's infrastructure. The app declares no external domains, no remote backend and no Connect modules, so there is nowhere for your data to go.</p>
    </div>
    <div class="boundary">
      <span class="boundary-label">Atlassian Cloud boundary</span>
      <div class="flow">
        <div class="node"><b>Jira and JSM events</b><span>Issue created or updated, comment added, attachment added</span></div>
        <div class="node"><b>Forge trigger</b><span>Ignores the app's own writes, so no loops</span></div>
        <div class="node"><b>Detection engine</b><span>Patterns, Luhn and mod-97 checks, entropy scoring</span></div>
        <div class="node"><b>Forge storage</b><span>AES-256-GCM vault, audit log, rules</span></div>
      </div>
      <div class="flow">
        <div class="node"><b>Daily schedule</b><span>Runs your retention policies</span></div>
        <div class="node"><b>JQL search</b><span>Batches of 50 issues</span></div>
        <div class="node"><b>Jira REST API</b><span>Writes masked text back, removes expired attachments</span></div>
        <div class="node"><b>Admin and issue panels</b><span>Rules, policies, audited reveal, CSV export</span></div>
      </div>
      <p class="outside">Outside the boundary: <s>external APIs</s> <s>AI services</s> <s>Belvoid servers</s> none are called.</p>
    </div>
  </div>
</section>

<section id="never" class="tint">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Our promises</p>
      <h2>What Belvoid will never do.</h2>
    </div>
    <div class="never">
      <div><b>Never see your tickets</b><span>We run no server that receives Jira data. Support works from the token, not the value.</span></div>
      <div><b>Never send text to AI</b><span>Detection is deterministic code. No model, ours or anyone's, reads your issues.</span></div>
      <div><b>Never sell or share data</b><span>There's nothing to sell: the app keeps what it stores inside your own Jira site.</span></div>
      <div><b>Never claim what isn't true</b><span>No certification badges we haven't earned. Known limits are <a href="/docs#limits">written down</a>.</span></div>
      <div><b>Never handle your payment</b><span>Atlassian bills you through the Marketplace, on your usual invoice.</span></div>
      <div><b>Never keep data after you leave</b><span>Uninstall, and Atlassian deletes the app's Forge storage, vault included.</span></div>
    </div>
  </div>
</section>

<section id="detection">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">What it detects</p>
      <h2>Deterministic checks, not guesses.</h2>
      <p class="lead">Because Guard never sends text to an outside AI service, precision comes from validators that rule out look-alikes. A random 16-digit order number fails the Luhn check and is left alone.</p>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Category</th><th>How it's confirmed</th><th>Replaced with</th></tr></thead>
      <tbody>
        <tr><td>Payment cards</td><td>13 to 19 digits that pass the Luhn checksum</td><td><code>[REDACTED:CARD:BV-xxxx]</code></td></tr>
        <tr><td>Cloud and API secrets</td><td>Known prefixes (AWS <code>AKIA</code>, Stripe <code>sk_live_</code>, GitHub <code>ghp_</code>, JWTs and dozens more) plus an entropy check</td><td><code>[REDACTED:SECRET:BV-xxxx]</code></td></tr>
        <tr><td>Government and bank IDs</td><td>US SSN with valid ranges, UK National Insurance, IBAN with mod-97, India PAN and Aadhaar (Verhoeff), and more</td><td><code>[REDACTED:GOVID:BV-xxxx]</code></td></tr>
        <tr><td>Contact details</td><td>Email addresses on by default; phone numbers off by default, switchable</td><td><code>[REDACTED:EMAIL:BV-xxxx]</code></td></tr>
        <tr><td>Your own rules</td><td>Admin-defined patterns with length and time limits</td><td><code>[REDACTED:CUSTOM:BV-xxxx]</code></td></tr>
      </tbody>
    </table></div>
    <p class="note">The full list, with examples, is in the <a href="/docs#detection">documentation</a>.</p>
  </div>
</section>

<section id="pricing" class="tint">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Pricing</p>
      <h2>Free for small teams. One flat price up to 50 users.</h2>
      <p class="lead">Billed by Atlassian through the Marketplace, on your existing Atlassian invoice.</p>
    </div>
    ${PRICE_CARDS}
    <p class="note">US dollars. Planned pricing: it takes effect when Atlassian approves it on the Marketplace listing, which always shows the final price. Advanced also needs Atlassian to enable editions for the app. <a href="/pricing">Full plan comparison and examples</a>.</p>
  </div>
</section>

<section id="status">
  <div class="wrap narrow">
    <div class="sec-head">
      <p class="eyebrow">Where we are</p>
      <h2>Launch status</h2>
    </div>
    ${STATUS_TABLE}
  </div>
</section>

<section id="faq" class="tint">
  <div class="wrap narrow">
    <div class="sec-head"><p class="eyebrow">Questions</p><h2>Before you install</h2></div>
    ${faqHtml(GUARD_FAQ)}
  </div>
</section>

<section>
  <div class="wrap band">
    <div><h2>Want to know the day it's live?</h2><p class="muted">Tell us your Jira Cloud site and team size. A person replies within 24 to 48 business hours.</p></div>
    <a class="btn btn-solid" href="${EARLY}">Get launch access</a>
  </div>
</section>`;

/* ---------------------------------------------------------------- Security */
const security = docPage(P.security, {
  eyebrow: "Security and trust center",
  heading: "Your Jira data stays on Atlassian's infrastructure.",
  intro: "Belvoid Guard is built only on Atlassian Forge. This page explains what that means, what the app stores, how it is encrypted, who can see it, and how to report a vulnerability.",
  toc: [["egress", "Zero egress"], ["data", "What the app stores"], ["encryption", "Encryption"], ["access", "Access and audit"], ["failures", "When something fails"], ["residency", "Data residency"], ["scopes", "Jira permissions"], ["practices", "Engineering practices"], ["limits", "Known limits"], ["compliance", "Certifications"], ["disclosure", "Report a vulnerability"]],
  content: `
${PRE_RELEASE}
<h2 id="egress">Zero egress, by design</h2>
<p>Every part of Belvoid Guard runs as a Forge function on Atlassian's platform. Its manifest is built to meet Atlassian's <a href="https://developer.atlassian.com/platform/forge/runs-on-atlassian/">Runs on Atlassian</a> requirements:</p>
<ul>
  <li><strong>No external domains.</strong> The manifest has no <code>permissions.external</code> section, so the Forge runtime blocks any outbound request.</li>
  <li><strong>No remote backend.</strong> There are no Forge remotes and no Belvoid servers in the data path.</li>
  <li><strong>No Connect modules.</strong> The app is pure Forge.</li>
  <li><strong>No outside AI.</strong> Detection uses deterministic rules that run inside the function. Text is never sent to a language model or any third party.</li>
</ul>
<p>We will run Atlassian's <code>forge eligibility</code> check before every release and publish the Runs on Atlassian badge here once Atlassian shows it on our listing.</p>

<h2 id="data">What the app stores</h2>
<p>Guard keeps three kinds of data, all in Forge hosted storage tied to your Jira site:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Data</th><th>Why</th><th>Kept until</th></tr></thead>
  <tbody>
    <tr><td>Encrypted originals</td><td>So an authorized admin can reveal a masked value (Advanced plan)</td><td>Purged by a retention policy, deleted by an admin, or the app is uninstalled</td></tr>
    <tr><td>Audit log</td><td>Who revealed what, and what each retention run changed</td><td>30 days on Standard, as configured on Advanced</td></tr>
    <tr><td>Configuration</td><td>Detection rules, allowlists and retention policies</td><td>Changed by an admin or the app is uninstalled</td></tr>
  </tbody>
</table></div>
<p>The app never writes issue content or detected values to Forge logs, so they do not appear in the developer logs Atlassian makes available to Belvoid.</p>

<h2 id="encryption">Encryption</h2>
<ul>
  <li><strong>Algorithm:</strong> AES-256-GCM using Node.js's built-in <code>crypto</code> module. No third-party crypto libraries.</li>
  <li><strong>Key:</strong> a random 32-byte master key generated on install and stored with Forge's secret storage (<code>storage.setSecret</code>), separate from the encrypted values. It never leaves your site's Forge storage.</li>
  <li><strong>Per value:</strong> a fresh random 96-bit IV for every encrypted value, stored with its ciphertext and 128-bit authentication tag. Any tampering makes decryption fail.</li>
  <li><strong>In transit and at rest:</strong> Forge storage and the Jira APIs are protected by Atlassian's platform encryption in addition to the vault layer.</li>
  <li><strong>Certificates:</strong> each redaction and retention run records a SHA-256 certificate over the counts, token IDs and redacted content, never the originals (a plain hash of a card number could be brute-forced). You can prove later that a record was scrubbed without keeping the record.</li>
</ul>

<h2 id="access">Access and audit</h2>
<ul>
  <li>Only people with the Administer Jira permission, or specific people an administrator adds in Guard's settings, can reveal an original value. The check runs on the server for every request.</li>
  <li>Every reveal writes an audit entry with the person's Atlassian account ID, the issue key, the token and the time, before the value is shown. If the entry can't be written, nothing is shown.</li>
  <li>The audit log is append-only: the app has no edit or delete path. Each entry is also signed with HMAC-SHA256 using a separate key in Forge secret storage, so any later change shows up as <em>MODIFIED</em> in the CSV export.</li>
  <li>Belvoid staff have no access to your Jira site, your Forge storage or your vault key. We don't build support tools that read customer data.</li>
</ul>

<h2 id="failures">When something fails</h2>
<p>If Jira rate-limits the app or a scan runs out of time, Guard doesn't just log an error. The issue or comment goes into a retry queue that the daily job works through, up to five attempts, and the failure is recorded in the audit log. In the worst case, sensitive text stays visible until the next daily run.</p>

<h2 id="residency">Data residency</h2>
<p>Guard stores data only in Forge hosted storage, which Atlassian keeps in the region of your Jira site where <a href="https://developer.atlassian.com/platform/forge/data-residency">Forge data residency</a> applies. Because nothing is sent elsewhere, Guard adds no new data location to your setup.</p>

<h2 id="scopes">Jira permissions</h2>
<p>Guard asks for four scopes, the fewest that let it do its job. It does not ask for Jira configuration or admin scopes. Each one is explained in the <a href="/docs#scopes">documentation</a>:</p>
<ul>
  <li><code>read:jira-work</code> to read issues, comments and attachments, run JQL searches, and check whether the person asking to reveal a value is a Jira administrator</li>
  <li><code>write:jira-work</code> to write masked text back, add the <code>belvoid-purged</code> label and remove expired attachments</li>
  <li><code>storage:app</code> to keep the vault, audit log and settings in Forge storage</li>
  <li><code>report:personal-data</code> to report the Atlassian account ids Guard stores (audit-log actors and the reveal list) to Atlassian's user privacy API every 7 days, and to erase accounts that were closed</li>
</ul>

<h2 id="practices">Engineering practices</h2>
<ul>
  <li>Writes made by the app are ignored by its own trigger, so a redaction can never set off another one.</li>
  <li>Custom patterns are checked when saved: at most 120 characters, no nested repeats, no backreferences or lookbehind, and at most one open-ended repeat. They run on 2 KB slices with a shared time budget, so one bad pattern can't stall a scan.</li>
  <li>More than 170 unit tests cover false positives, nested document structures, encryption round-trips, permissions and retention runs against a simulated Jira and storage. The first test pass on a live Jira site is still ahead of us.</li>
  <li>Dependencies are limited to Atlassian's Forge packages and are reviewed on every release.</li>
</ul>

<h2 id="limits">Known limits</h2>
<p>We'd rather you hear these from us than find them in an audit:</p>
<ul>
  <li><strong>Jira history keeps the old value.</strong> Redaction is an edit, so the issue's History tab still shows earlier text to people who can view the issue. No app can delete Jira history.</li>
  <li><strong>Seconds after save, not before.</strong> Forge triggers run after Jira saves the change, so the original may already be in a notification email or an outgoing webhook.</li>
  <li><strong>Standard has no vault.</strong> Without Advanced, a redaction can't be undone.</li>
  <li><strong>Fields covered:</strong> summary, description, environment and comments. Custom fields and worklog comments aren't scanned yet. Text attachments up to 1 MB are scanned and flagged, not edited.</li>
</ul>
<p>The full list is in the <a href="/docs#limits">documentation</a>.</p>

<h2 id="compliance">Certifications</h2>
<p>Belvoid does not currently hold SOC 2, ISO 27001 or similar certifications. We will list them here only once an independent audit is complete. Guard is designed to support your own compliance work under SOC 2, ISO 27001, HIPAA and GDPR, but using it does not by itself make you compliant.</p>

<h2 id="disclosure">Report a vulnerability</h2>
<p>Email <a href="mailto:${SUPPORT}?subject=%5BSecurity%5D%20Vulnerability%20report">${SUPPORT}</a> with <strong>[Security]</strong> in the subject. Please include the steps to reproduce and the impact you expect.</p>
<ul>
  <li>We acknowledge reports within 2 business days and keep you updated until the issue is fixed.</li>
  <li>Please give us a reasonable chance to fix the issue before sharing it publicly.</li>
  <li>We won't pursue legal action against good-faith research that avoids privacy harm, stays within your own Jira site and doesn't disrupt service.</li>
  <li>Don't test against Jira sites you don't own, and don't access other people's data.</li>
</ul>`
});

/* ---------------------------------------------------------------- Privacy */
const privacy = docPage(P.privacy, {
  eyebrow: "Privacy policy",
  heading: "Your Jira content stays inside Atlassian.",
  intro: "This policy covers the Belvoid Guard app for Jira Cloud and this website, belvoid.com. In short: the app processes your Jira data only inside Atlassian's Forge platform, and this website uses Google cookies only if you allow them.",
  toc: [["who", "Who we are"], ["app", "The Guard app"], ["subprocessors", "Subprocessors"], ["marketplace", "Marketplace and billing data"], ["website", "This website"], ["cookies", "Cookies and Google"], ["support", "Support emails"], ["rights", "Your rights"], ["changes", "Changes"], ["studio", "Belvoid Studio customers"]],
  content: `
<h2 id="who">Who we are</h2>
<p>Belvoid is an independent software vendor based in India. For questions about this policy or your data, email <a href="mailto:${SUPPORT}?subject=Privacy">${SUPPORT}</a>.</p>

<h2 id="app">The Guard app</h2>
<p>When your organization installs Belvoid Guard, your organization is the controller of the data in your Jira site. Guard acts on your instructions to scan and mask content. Specifically:</p>
<ul>
  <li><strong>What it reads:</strong> issue descriptions, comments and attachment metadata in the projects your administrators enable, plus the issues matched by your retention policies.</li>
  <li><strong>Where it runs:</strong> only in Atlassian's Forge runtime. End-user data never leaves Atlassian's infrastructure and is never sent to Belvoid or anyone else.</li>
  <li><strong>What it keeps:</strong> encrypted copies of masked values, an audit log (with the Atlassian account IDs of people who revealed values, and no names or emails) and your settings, all in Forge storage for your site. Account IDs are reported to Atlassian every 7 days and erased when an account is closed. Originals are destroyed when their issue or comment is deleted. See the <a href="/security#data">security page</a> for how long.</li>
  <li><strong>What Belvoid can see:</strong> none of that content. We have no backend that receives it, and the app does not log issue content or detected values.</li>
  <li><strong>On uninstall:</strong> Atlassian deletes the app's Forge storage for your site according to its platform data retention rules.</li>
</ul>

<h2 id="subprocessors">Subprocessors</h2>
<p><strong>Guard app runtime: none.</strong> Belvoid uses no third-party subprocessors to run the app. Atlassian hosts and runs the Forge platform as your existing cloud provider under your agreement with Atlassian.</p>
<p>For this website and for support, we use:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Provider</th><th>Purpose</th><th>Data</th></tr></thead>
  <tbody>
    <tr><td>Vercel</td><td>Hosts belvoid.com</td><td>Standard request logs such as IP address and browser type</td></tr>
    <tr><td>Google (Tag Manager and Analytics)</td><td>Visit statistics, only if you allow it</td><td>Pages you open, IP address, browser and device details, cookie ID</td></tr>
    <tr><td>Our email provider</td><td>Receives and sends support email</td><td>What you write to us and your email address</td></tr>
  </tbody>
</table></div>

<h2 id="marketplace">Marketplace and billing data</h2>
<p>Once Guard is on the Atlassian Marketplace, Atlassian handles purchases and billing. Atlassian shares licensing details with vendors, such as your site address, license tier and the technical and billing contacts on the license. We use them only to provide the app, support and licensing, and to send essential notices about the app. We don't sell them or use them for advertising.</p>

<h2 id="website">This website</h2>
<p>belvoid.com loads no outside analytics unless you allow it (see <a href="#cookies">Cookies and Google</a>). Fonts and styles are served from belvoid.com itself. Our host keeps standard server logs for security and reliability for a limited time.</p>
<p>We count what happens on this site with our own small counter, to learn which pages are useful. For each day and page it stores totals: visits, pages opened, clicks on buy, email and phone links, videos played, and that a free tool was used. For a visit from another site it adds one to that site's name, such as Google, or to "other". It stores no IP address, device ID, browser details, file or typed text, so the totals can't be linked to you. To stop abuse, a scrambled form of your IP address is held briefly in memory and is not saved. The totals are kept in a Google Firebase database. If your browser sends a Do Not Track or Global Privacy Control signal, we don't count you at all.</p>

<h2 id="cookies">Cookies and Google</h2>
<p>On your first visit we ask whether we may use Google Tag Manager. Until you allow it, nothing is requested from Google for it and no cookie is set. Your answer is kept on your own device.</p>
<p>If you allow it, Google's script loads on our pages and can run the statistics tools we set up there, such as Google Analytics. Google then receives the address of the page you open, the page you came from, your IP address and details of your browser and device, and can set cookies whose names start with <code>_ga</code>. It also learns that you scrolled, followed a link to another site, downloaded a file, or started or sent a form, but not what you typed. We tell Google that storage and use of your data for advertising is not allowed. Google may process this data outside your country. See <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses data from sites like ours</a>.</p>
<p>It never loads in the Belvoid Labels label maker or in the Website Kit reader, and it is not part of the Belvoid Guard or Belvoid Gantt apps. A Do Not Track or Global Privacy Control signal counts as "no", and we don't ask.</p>
<p data-cookies-now></p>
<div class="cta"><button type="button" class="btn btn-line" data-cookies="essential">Don't allow</button><button type="button" class="btn btn-line" data-cookies="analytics">Allow</button></div>
<p>Changing to "Don't allow" also deletes the Google cookies on belvoid.com.</p>

<h2 id="raipur-game">The Raipur game</h2>
<p>This part covers Raipuriha (रइपुरिहा), the Raipur driving game by Belvoid, at <a href="/raipur">belvoid.com/raipur</a> and as the Android app Chhattisgarh Grind: Raipuriha (com.belvoid.raipuriha). The app opens the same game, so the same rules apply. It shows no ads, sets no Google cookies, and does not ask for your location, contacts, camera or microphone. Districts you download stay on your phone until you remove them in the menu.</p>
<h3 id="raipur-delete">Delete your data: Chhattisgarh Grind: Raipuriha</h3>
<p><strong>In the game, at once:</strong></p>
<ol>
<li>Open the menu and tap your hero (the button says "Change hero, face, name").</li>
<li>Under "Save online", tap "Delete online copy". The online save is gone straight away.</li>
</ol>
<p><strong>By email:</strong> write to <a href="mailto:${SUPPORT}?subject=Delete%20my%20game%20data">${SUPPORT}</a> with the subject "Delete my game data". Tell us the code of your online save. We delete the save within 30 days and answer you. Without the code we may not be able to tell which save is yours.</p>
<p><strong>On your phone:</strong> in Android, open Settings, Apps, Chhattisgarh Grind, Storage, and clear the data. Removing the app does the same.</p>
<ul>
<li><strong>Deleted when you ask:</strong> the online save (hero's name, hero and face, coins, vehicles, day of the last change).</li>
<li><strong>Deleted without asking:</strong> an online save after a year without use, the codes and the count of your own servers after 7 days, connection details after about 10 minutes, as described below.</li>
<li><strong>Kept:</strong> a report that one player sends about another stays for 90 days, so that we can look into it, and is then deleted. Daily totals of visits stay, and contain nothing about you.</li>
</ul>
<h3>What the game keeps and why</h3>
<p>The game keeps your progress, and the district you choose, on your own device. Saving online is optional and off until you press the button for it. Then we store the hero's name you typed, which hero and face you chose, your coins and vehicles, and the day of the last change, in a Google Firebase database. We don't ask for an email address, phone number or account, and we don't store your IP address or location with the save. Use a nickname, not your full name.</p>
<p>You get a code that opens the save. We keep only a scrambled form of it, so we can't look up a lost code. The button "Delete online copy" in the game removes the save at once, and saves not used for a year are removed. Coins have no value outside the game.</p>
<p>Playing with others is optional too, and starts only when you go into the open world, make a server or room, or join one. There is no typed chat, voice or picture, only ready-made shouts. The place that others see is the place inside the game, never the real place of your phone.</p>
<p>The open world is for everybody, so the players there may be strangers. The game gives you a made-up name. The other players see that name, your hero and face, your vehicle, your place in the game and your shouts. They don't see the name you typed or your internet address (IP address), because everything passes through our server. The server doesn't store any of it. It keeps your internet address in memory while you are connected, to stop one connection from flooding the game. When your connection breaks or you change the map, it remembers your made-up name and place in memory for up to 90 seconds, so that you come back as the same player. You can hide any player with one tap.</p>
<p>On a server of your own, and in a room on the same Wi-Fi, the players see the name you typed, your hero and face, vehicle, place in the game and shouts. The phones talk to each other directly where they can, so the other players' devices see your IP address. To find each other over the internet, your device also asks a public address service of Cloudflare or Google, which sees your IP address too.</p>
<p>When you report a player, we store your reason, the name you saw, the map, whether it was the open world or a private server, and the time, for 90 days, so that we can look into it. The report doesn't say who sent it.</p>
<p>To introduce the phones, we store the connection details, which contain the IP address, until your friend has picked them up. What is left over is deleted when the server or room is closed, or after 10 minutes, the next time somebody makes or joins one. If two phones can't reach each other, our server passes the messages on and doesn't store them. Your own server can be opened again for 7 days, so we keep a scrambled form of its code and key for that long. To count three servers a week, your browser makes a random number and sends it when you make a server; we keep a scrambled form of it, with the times, until the 7 days are over. For rooms on the same Wi-Fi we keep a scrambled form of the internet address, so that other phones behind it can see the room's code. Playing with others is for people of 13 and older. Give a code or link only to people you know, and ask a parent first if you are under 18.</p>

<h2 id="support">Support emails</h2>
<p>If you email us, we use what you send only to answer you and to improve the app. Please don't send us customer data from your tickets. If you do by mistake, tell us and we'll delete it. We keep support threads for up to 24 months unless you ask us to delete them sooner.</p>

<h2 id="rights">Your rights</h2>
<p>Depending on where you live, including under the GDPR and India's Digital Personal Data Protection Act, you can ask to access, correct or delete the personal data we hold about you, or object to how we use it. Email <a href="mailto:${SUPPORT}?subject=Privacy%20request">${SUPPORT}</a> and we'll respond within 30 days. For data inside your Jira site, contact your Jira administrator, who controls it.</p>

<h2 id="changes">Changes</h2>
<p>If we change this policy we'll update the date at the top. For material changes affecting installed customers, we'll also notify the license contacts by email.</p>

<h2 id="studio">Belvoid Studio customers</h2>
<p>Belvoid Studio, our earlier video product, has been retired from belvoid.com. If you bought a Studio plan, the policy that applied to that purchase is still available at <a href="/legacy/studio-privacy">Studio privacy policy</a>, together with the <a href="/legacy/studio-terms">Studio terms</a> and <a href="/legacy/studio-refunds">Studio refund policy</a>.</p>`
});

/* ---------------------------------------------------------------- Terms */
const terms = docPage(P.terms, {
  eyebrow: "End user license agreement",
  heading: "Terms for using Belvoid Guard.",
  intro: "This agreement is between you (the organization that installs the app) and Belvoid. It sits alongside the Atlassian Marketplace Terms of Use, which govern how you buy apps through Atlassian.",
  toc: [["scope", "What this covers"], ["license", "License"], ["use", "Acceptable use"], ["data", "Your data"], ["fees", "Fees and trials"], ["support", "Support"], ["warranty", "Warranty"], ["liability", "Limits of liability"], ["term", "Term and ending"], ["general", "General"]],
  content: `
${PRE_RELEASE}
<h2 id="scope">What this covers</h2>
<p>These terms apply to the Belvoid Guard app for Jira Cloud and Jira Service Management (the "App") and to this website. When you get the App through the Atlassian Marketplace, the <a href="https://www.atlassian.com/licensing/marketplace/termsofuse">Atlassian Marketplace Terms of Use</a> also apply to the purchase. If the two conflict about the App itself, these terms apply, except where the Marketplace terms say they must take priority.</p>

<h2 id="license">License</h2>
<p>For as long as you hold a valid license, Belvoid grants you a non-exclusive, non-transferable right to install and use the App on the Jira Cloud sites covered by that license, for your internal business purposes and up to the licensed number of users. You may not resell, sublicense, reverse engineer (except where law allows), or remove notices from the App.</p>

<h2 id="use">Acceptable use</h2>
<p>Don't use the App to break the law, to violate anyone's rights, or to interfere with Atlassian's services. Detection rules and retention policies are yours to configure. You're responsible for choosing settings that fit your legal obligations, including any legal holds that require you to keep records.</p>

<h2 id="data">Your data</h2>
<p>You own your data. The App processes it only inside Atlassian's Forge platform and only to provide its features, as described in our <a href="/privacy">privacy policy</a> and <a href="/security">security page</a>. Retention policies permanently remove content, and Belvoid has no copy, so a purge cannot be undone by us. Test new policies on a small project first.</p>

<h2 id="fees">Fees and trials</h2>
<p>Paid tiers are billed by Atlassian through the Marketplace at the prices shown on the listing. The free tier for up to 10 users and any trial are provided as-is and may change with reasonable notice. Refunds for Marketplace purchases follow Atlassian's refund policy.</p>

<h2 id="support">Support</h2>
<p>Support is by email at <a href="mailto:${SUPPORT}">${SUPPORT}</a>. We aim to respond within 24 to 48 business hours (Monday to Friday, India business hours, excluding public holidays). See the <a href="/support">support page</a> for details. We may release updates that add, change or remove features. We'll give notice before removing a major feature.</p>

<h2 id="warranty">Warranty</h2>
<p>We'll provide the App with reasonable skill and care. Automated detection can miss values or flag values that aren't sensitive, so the App supports your controls and doesn't replace them. Apart from what's stated here, and to the extent the law allows, the App is provided "as is" without other warranties, express or implied.</p>

<h2 id="liability">Limits of liability</h2>
<p>To the extent the law allows, neither party is liable for indirect, incidental, special or consequential damages, or for lost profits or data, and Belvoid's total liability for any claim relating to the App is limited to the amount you paid for the App in the 12 months before the claim. These limits don't apply to liability that can't be limited by law.</p>

<h2 id="term">Term and ending</h2>
<p>This agreement lasts while you have the App installed under a valid license. You can stop at any time by uninstalling. We may suspend or end your use if you materially breach these terms and don't fix it within 30 days of notice. When it ends, Atlassian removes the App's stored data according to its platform rules.</p>

<h2 id="general">General</h2>
<p>These terms are governed by the laws of India. We may update them. The version in effect when you install or renew applies, and we'll give notice of material changes. Questions: <a href="mailto:${SUPPORT}?subject=Terms">${SUPPORT}</a>.</p>
<p>The <a href="/legacy/studio-terms">Belvoid Studio terms</a> continue to apply to purchases made for that retired product.</p>`
});

/* ---------------------------------------------------------------- Docs */
const docs = docPage(P.docs, {
  eyebrow: "Documentation",
  heading: "Set up Belvoid Guard in five minutes.",
  intro: "Install the app, turn on detection for your projects, and add your first retention policy. Every permission, rule and limit is explained below.",
  toc: [["setup", "Five-minute setup"], ["scopes", "Jira scopes"], ["fields", "What gets scanned"], ["detection", "Detection rules"], ["examples", "Rule examples"], ["custom", "Custom rules"], ["allowlist", "Allowlist and projects"], ["retention", "Retention policies"], ["jql", "JQL examples"], ["reveal", "Reveal and audit log"], ["editions", "Free, Standard, Advanced"], ["limits", "Known limits"], ["troubleshooting", "Troubleshooting"], ["uninstall", "Uninstalling"]],
  content: `
${PRE_RELEASE}
<h2 id="setup">Five-minute setup</h2>
<ol>
  <li><strong>Install.</strong> As a Jira administrator, install Belvoid Guard from the Atlassian Marketplace once the listing is approved, and approve the four scopes listed below.</li>
  <li><strong>Open the admin page.</strong> Go to <em>Jira settings → Apps → Belvoid Guard</em>. The Overview tab shows your edition, how many values have been masked and the latest audit entries.</li>
  <li><strong>Choose projects.</strong> On the <em>Detection rules and allowlist</em> tab, protect all projects, only some, or all but some. Cards, secrets, government IDs and email addresses are on by default. Phone numbers are off by default because many service desks need them. Any category can be switched per project.</li>
  <li><strong>Try it.</strong> In a protected project, add a comment containing the test card number <code>4111 1111 1111 1111</code>. A few seconds later it becomes <code>[REDACTED:CARD:BV-xxxx]</code> and the issue panel shows the redaction. You can also paste text into <em>Preview redaction</em> on the admin page to see what would be masked, without saving anything.</li>
  <li><strong>Add a retention policy</strong> (Advanced). On the <em>Retention policies</em> tab, add a JQL query and choose what to scrub. <em>Check JQL</em> validates the query and shows roughly how many issues match before you turn it on.</li>
</ol>

<h2 id="scopes">Jira scopes explained</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Scope</th><th>What Guard uses it for</th></tr></thead>
  <tbody>
    <tr><td><code>read:jira-work</code></td><td>Read issue summaries, descriptions and comments when they change, read small text attachments to check them, run the JQL searches in your retention policies, and check whether the person asking to reveal a value holds the Administer Jira permission.</td></tr>
    <tr><td><code>write:jira-work</code></td><td>Write the masked text back to the issue or comment, add the <code>belvoid-purged</code> label, and delete attachments when a policy says so.</td></tr>
    <tr><td><code>storage:app</code></td><td>Keep the encrypted vault, audit log, rules and policies in Forge storage for your site.</td></tr>
    <tr><td><code>report:personal-data</code></td><td>Report the Atlassian account ids Guard stores (audit-log actors and the reveal list) to Atlassian's user privacy API weekly, and erase accounts that were closed.</td></tr>
  </tbody>
</table></div>
<p>That's all. The app asks for no Jira configuration or admin scopes and no external network access, so it cannot send data outside Atlassian. See <a href="/security">Security</a>.</p>

<h2 id="fields">What gets scanned</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Where</th><th>What happens</th></tr></thead>
  <tbody>
    <tr><td>Summary</td><td>Masked in place when an issue is created or the summary changes</td></tr>
    <tr><td>Description, Environment</td><td>Masked in place. Tables, panels, mentions, links and formatting are kept</td></tr>
    <tr><td>Comments</td><td>Masked in place when a comment is added or edited. Comment visibility (for example internal notes in JSM) is kept</td></tr>
    <tr><td>Text attachments up to 1 MB</td><td>Read and flagged in the issue panel and audit log. Jira's API can't edit attachments, so the file stays as it is until an admin acts or a retention policy deletes it. File contents are never stored</td></tr>
    <tr><td>Custom fields, worklogs</td><td>Not scanned yet. See the <a href="/roadmap">roadmap</a></td></tr>
  </tbody>
</table></div>
<p>Guard's own edits are made with notifications turned off where Jira allows it, and they never trigger another scan.</p>

<h2 id="detection">Detection rules</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Rule</th><th>Matches</th><th>Default</th></tr></thead>
  <tbody>
    <tr><td>CARD</td><td>13 to 19 digit card numbers, with spaces or dashes, that pass the Luhn check and match a real card network's prefix and length</td><td>On</td></tr>
    <tr><td>SECRET</td><td>AWS, Stripe, GitHub, Slack, Google, Atlassian, OpenAI and Anthropic keys, JWTs, private key blocks, and values assigned to words like <em>password</em> or <em>api_key</em>. Each must also look random enough (entropy check)</td><td>On</td></tr>
    <tr><td>GOVID</td><td>US SSN (valid ranges only), UK National Insurance numbers, IBANs (mod-97 checked), India PAN and Aadhaar (Verhoeff checked)</td><td>On</td></tr>
    <tr><td>EMAIL</td><td>Email addresses</td><td>On</td></tr>
    <tr><td>PHONE</td><td>Phone numbers written with a + country code</td><td>Off</td></tr>
    <tr><td>CUSTOM</td><td>Your own patterns</td><td>On (once you add one)</td></tr>
  </tbody>
</table></div>

<h2 id="examples">Rule examples</h2>
<p>What gets masked, and look-alikes that are deliberately left alone:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Rule</th><th>Masked</th><th>Left alone</th></tr></thead>
  <tbody>
    <tr><td>CARD</td><td><code>4111 1111 1111 1111</code></td><td><code>4111 1111 1111 1112</code> (fails Luhn), order <code>1234567890123</code></td></tr>
    <tr><td>SECRET</td><td><code>AKIA</code> followed by 16 random characters, <code>password = "k9#Vq2!xLp7z"</code></td><td><code>password = "changeme"</code> (too short and not random), the word <code>token</code> on its own</td></tr>
    <tr><td>GOVID</td><td>IBAN <code>GB82 WEST 1234 5698 7654 32</code></td><td>The same IBAN with one digit changed (fails mod-97)</td></tr>
    <tr><td>EMAIL</td><td><code>priya@example.com</code></td><td>Addresses on an allowlisted domain, such as your own company's</td></tr>
    <tr><td>PHONE</td><td><code>+91 98765 43210</code></td><td><code>98765 43210</code> (no country code)</td></tr>
  </tbody>
</table></div>
<p>Each masked value becomes a token like <code>[REDACTED:CARD:BV-7Q2F]</code>. The category tells readers what was there, and the ID links the token to its audit entry and, on Advanced, to its encrypted original.</p>

<h2 id="custom">Custom rules</h2>
<p>Custom rules are JavaScript regular expressions, up to 50 per site. Allowed flags are <code>i</code>, <code>m</code>, <code>s</code> and <code>u</code>. To keep scans fast and safe, a pattern is checked when you save it:</p>
<ul>
  <li>at most 120 characters,</li>
  <li>no nested repeats such as <code>(a+)+</code> or <code>(a|b)*</code>,</li>
  <li>no backreferences or lookbehind,</li>
  <li>at most one open-ended repeat (<code>*</code>, <code>+</code> or <code>{n,}</code>), and it must not match empty text.</li>
</ul>
<p>Custom rules run over 2 KB slices of text with a shared time budget, so a single match can be at most about 256 characters. Prefer fixed lengths like <code>\\d{6}</code> over <code>\\d+</code>.</p>
<pre><code># Employee ID such as EMP-004512
EMP-\\d{6}

# Internal order reference such as ORD-7K2M9QX1
ORD[-_ ]?[A-Za-z0-9]{8}

# A specific customer account number format
\\bACCT\\d{10}\\b</code></pre>
<p>Each match becomes <code>[REDACTED:CUSTOM:BV-xxxx]</code>. Use <em>Test rule</em> to try a pattern on sample text before saving.</p>

<h2 id="allowlist">Allowlist and projects</h2>
<ul>
  <li><strong>Allowlist values</strong> (up to 500): exact values that are never masked, such as a public test card number or your support phone line.</li>
  <li><strong>Allowlist email domains</strong> (up to 100): addresses on these domains and their subdomains are never masked, for example your own company's.</li>
  <li><strong>Project scope:</strong> all projects, only listed projects, or all except listed ones.</li>
  <li><strong>Per-project overrides:</strong> turn any category on or off for one project, such as phone numbers on for an HR project only.</li>
</ul>

<h2 id="retention">Retention policies</h2>
<p>A retention policy (Advanced, up to 20 per site) is a JQL query plus what to do with the matching issues. Each day the app:</p>
<ol>
  <li>runs each active policy's JQL, 50 issues at a time, oldest first,</li>
  <li>permanently scrubs the fields you chose (summary, description, comments) with the same detection rules, keeping no vault copy,</li>
  <li>deletes attachments if the policy says so,</li>
  <li>destroys any encrypted originals already in the vault for that issue,</li>
  <li>adds the <code>belvoid-purged</code> label last, so the issue is skipped next time,</li>
  <li>records a SHA-256 certificate of the run in the audit log.</li>
</ol>
<p>Runs are safe to repeat. A run stops starting new issues before its 10-minute limit, and the next day carries on where it left off. JQL can be up to 1,000 characters and must not include <code>ORDER BY</code>, which Guard adds itself.</p>

<h2 id="jql">JQL examples</h2>
<pre><code># Resolved support tickets older than 90 days
project = SUP AND statusCategory = Done AND resolved &lt;= -90d

# Any done issue in HR projects older than a year
project in (HR, PEOPLE) AND statusCategory = Done AND updated &lt;= -365d

# Customer requests closed more than 30 days ago that still have attachments
project = HELP AND status = Closed AND resolved &lt;= -30d AND attachments IS NOT EMPTY

# Bug reports from customers, 2 years after creation
project = SUP AND issuetype = Bug AND created &lt;= -730d

# Skip anything on legal hold
project = SUP AND resolved &lt;= -180d AND (labels IS EMPTY OR labels != legal-hold)</code></pre>
<p>You don't need to exclude issues that were already purged: the app skips anything labelled <code>belvoid-purged</code>. Test a new policy on a small project first, because a purge can't be undone.</p>

<h2 id="reveal">Reveal and audit log</h2>
<p>On the Advanced plan, Jira administrators, and up to 50 people an administrator names in settings, see a <em>Reveal original</em> button in the issue panel. The check runs on the server for every request. Each reveal is logged with the person, issue, token and time before the value is shown.</p>
<p>The <em>Audit log</em> tab lists redactions, reveals, retention runs, flagged attachments, settings changes and errors. Press <em>Export CSV</em> on the same tab and copy the result (Forge's UI can't download files, so the CSV opens in a box to copy). Each row has an <code>integrity</code> column that reads <code>ok</code>, or <code>MODIFIED</code> if the entry was changed after it was written.</p>

<h2 id="editions">Free, Standard, Advanced</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Feature</th><th>Free (up to 10 users)</th><th>Standard ($49/month to 50 users)</th><th>Advanced ($99/month to 50 users)</th></tr></thead>
  <tbody>
    <tr><td>Real-time masking</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
    <tr><td>Attachment flagging</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
    <tr><td>Audit log</td><td>30 days</td><td>30 days</td><td>Kept while installed</td></tr>
    <tr><td>CSV export</td><td>Last 30 days</td><td>Last 30 days</td><td>Everything</td></tr>
    <tr><td>Encrypted vault and reveal</td><td>No</td><td>No</td><td>Yes</td></tr>
    <tr><td>Retention policies</td><td>No</td><td>No</td><td>Yes</td></tr>
  </tbody>
</table></div>
<p>Above 50 users, Standard adds $1.25 and Advanced $1.75 per user per month. These are planned prices, pending Atlassian approval; details on the <a href="/pricing">pricing page</a>.</p>

<h2 id="limits">Known limits</h2>
<ul>
  <li><strong>Jira history keeps old values.</strong> Redaction is an edit, so the issue's History tab still shows the earlier text. Apps can't delete Jira history.</li>
  <li><strong>After save, not before.</strong> Guard runs a few seconds after Jira saves the change, so the original may already be in a notification email or webhook that Jira sent.</li>
  <li><strong>Standard has no vault.</strong> Without Advanced, a redaction can't be undone.</li>
  <li><strong>Split values.</strong> A secret split across differently formatted text (half of it bold, for example) isn't joined back together. Private keys split over lines are handled.</li>
  <li><strong>Very long text.</strong> Text beyond 2,000,000 characters in one field isn't scanned (Jira fields hold about 32,000).</li>
  <li><strong>Phones</strong> are only detected with a + country code.</li>
  <li><strong>Fields:</strong> custom fields and worklog comments aren't scanned yet. Attachments are flagged, not edited.</li>
  <li><strong>Failures</strong> are retried by the daily job up to five times, so in the worst case data stays visible until the next daily run.</li>
</ul>

<h2 id="troubleshooting">Troubleshooting</h2>
<h3>A value wasn't masked</h3>
<ul>
  <li>Check the project is in scope and the category is on for that project, on the <em>Detection rules and allowlist</em> tab.</li>
  <li>Check the value isn't on the allowlist.</li>
  <li>Paste the text into <em>Preview redaction</em> on the admin page. If Preview masks it, look for an <em>error</em> entry in the audit log: the issue will be retried by the daily job.</li>
  <li>Card numbers must pass the Luhn check, and secrets must look random. Test values like <code>1234 5678 9012 3456</code> are ignored on purpose.</li>
</ul>
<h3>Something was masked that shouldn't be</h3>
<ul>
  <li>Add the exact value, or its email domain, to the allowlist. On Advanced, an admin can reveal the original from the issue panel and put it back by hand.</li>
  <li>Turn the category off for that project if it's routinely needed there, for example email in a customer support project.</li>
</ul>
<h3>Watchers got an email about Guard's edit</h3>
<p>Guard asks Jira not to notify anyone about its edits. Some sites don't allow that for apps, and then Jira sends its normal update email. The email shows the masked text, not the original.</p>
<h3>A retention policy didn't touch an issue</h3>
<ul>
  <li>Use <em>Check JQL</em> to confirm the query is valid and matches it. JQL runs as the app, which can see issues in every project the app has access to.</li>
  <li>The issue may already carry the <code>belvoid-purged</code> label.</li>
  <li>If a project's screens don't allow labels, Guard keeps its own record of purged issues instead, so the issue is still skipped next time.</li>
</ul>
<h3 id="panel-loading">The Belvoid Guard panel stays on grey loading bars</h3>
<p>Masking keeps working, because it runs on Atlassian's servers. Only the part that shows in your browser didn't load. Jira loads app screens from <code>*.cdn.prod.atlassian-dev.net</code> and doesn't retry if that load fails, a known Atlassian issue (<a href="https://jira.atlassian.com/browse/ECO-1823">ECO-1823</a>). Try these in order:</p>
<ol>
  <li><strong>DNS.</strong> Run <code>nslookup x.cdn.prod.atlassian-dev.net</code>. If it says <em>Query refused</em>, your router or internet provider's DNS is blocking it (we've seen this on some Jio home routers). Switch your DNS to <code>8.8.8.8</code> or <code>1.1.1.1</code> and reload.</li>
  <li><strong>Blockers.</strong> Ad blockers, Brave Shields, Pi-hole and company web filters can block it. Allow <code>atlassian-dev.net</code>.</li>
  <li><strong>VPN or proxy.</strong> Try once without it.</li>
  <li><strong>Microsoft Edge.</strong> If it loads only sometimes, turn off <em>Preload pages</em> under Settings, System and performance.</li>
  <li><strong>Still grey?</strong> Press F12, open the Console tab, reload the issue, and send the red lines to <a href="mailto:${SUPPORT}?subject=Panel%20stays%20on%20loading%20bars">${SUPPORT}</a>.</li>
</ol>
<h3>The admin page says I'm not allowed</h3>
<p>Settings and the audit log need the global <em>Administer Jira</em> permission. Project admin rights aren't enough.</p>

<h2 id="uninstall">Uninstalling</h2>
<p>Uninstalling stops all scanning and retention runs. Masked text stays masked in your issues. Atlassian removes the app's Forge storage, including the vault, according to its platform rules, after which masked values can no longer be revealed. Copy your audit log first if you need to keep it.</p>`
});

/* ---------------------------------------------------------------- Support */
const support = docPage(P.support, {
  eyebrow: "Support",
  heading: "Email us. A person replies within 24 to 48 hours.",
  intro: `Write to <a href="mailto:${SUPPORT}">${SUPPORT}</a> for setup help, questions about a detection, billing, or anything else about Belvoid Guard.`,
  toc: [["contact", "Contact"], ["sla", "Response times"], ["include", "What to include"], ["common", "Common problems"], ["security", "Security reports"], ["status", "Status"], ["changelog", "Changelog"]],
  content: `
<h2 id="contact">Contact</h2>
<p><a class="btn btn-solid" href="mailto:${SUPPORT}?subject=Belvoid%20Guard%20support">Email ${SUPPORT}</a></p>
<p>Launch access: Belvoid Guard is waiting for Atlassian Marketplace approval. Email us with <strong>Launch access</strong> in the subject, tell us your Jira Cloud site and team size, and we'll tell you the day it's listed.</p>

<h2 id="sla">Response times</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Kind of request</th><th>First response</th></tr></thead>
  <tbody>
    <tr><td>App not working, or masking something it shouldn't</td><td>Within 24 business hours</td></tr>
    <tr><td>Questions, setup help, billing</td><td>Within 48 business hours</td></tr>
    <tr><td>Security reports</td><td>Within 2 business days</td></tr>
  </tbody>
</table></div>
<p>Business hours are Monday to Friday, 10:00 to 19:00 India Standard Time (UTC+5:30), excluding public holidays.</p>

<h2 id="include">What to include</h2>
<ul>
  <li>Your Jira Cloud site address (for example <code>yourcompany.atlassian.net</code>)</li>
  <li>The issue key and roughly when it happened</li>
  <li>The token shown, for example <code>[REDACTED:CARD:BV-7Q2F]</code>, rather than the original value</li>
</ul>
<p><strong>Please don't send real card numbers, secrets or customer data.</strong> We don't need them, and we can't see your Jira data from our side.</p>

<h2 id="common">Common problems</h2>
<p>If the Belvoid Guard panel or admin page stays on grey loading bars, masking is still working. See <a href="/docs#panel-loading">the steps to fix it</a>. More fixes are in <a href="/docs#troubleshooting">troubleshooting</a>.</p>

<h2 id="security">Security reports</h2>
<p>Email <a href="mailto:${SUPPORT}?subject=%5BSecurity%5D%20Vulnerability%20report">${SUPPORT}</a> with <strong>[Security]</strong> in the subject. Our disclosure policy is on the <a href="/security#disclosure">security page</a>.</p>

<h2 id="status">Status</h2>
<p>Belvoid Guard runs entirely on Atlassian's Forge platform, so its availability follows Atlassian's. Check <a href="https://developer.status.atlassian.com/">Atlassian Developer status</a> for Forge and <a href="https://jira-software.status.atlassian.com/">Jira status</a> for Jira itself.</p>

<h2 id="changelog">Changelog</h2>
<p>Every notable change is listed on the <a href="/changelog">changelog</a>, and what's coming is on the <a href="/roadmap">roadmap</a>.</p>`
});

/* ---------------------------------------------------------------- Pricing */
const PRICING_FAQ = [
  ["Are these the final prices?", "These are our planned prices. They take effect when Atlassian approves them on the Marketplace listing. The listing always shows the final prices, and Atlassian bills you for them."],
  ["How does the flat price work?", "From 11 to 50 Jira users you pay one flat monthly price: $49 for Standard or $99 for Advanced. Above 50 users, each extra user adds $1.25 (Standard) or $1.75 (Advanced) per month. Atlassian counts users the same way it does for your Jira subscription."],
  ["How does the free tier work?", "Sites with up to 10 Jira users pay nothing and get everything in Standard. Atlassian sets this up as part of the Marketplace pricing, so there's nothing to claim."],
  ["Who bills me?", "Atlassian, through the Marketplace, on the same invoice as your other Atlassian apps. Belvoid never handles your payment details."],
  ["Can I switch between Standard and Advanced?", "Yes. Editions are changed in your Atlassian admin. Moving down from Advanced turns off the vault and retention, and values already masked can no longer be revealed through the app."],
  ["Is there a trial?", "Atlassian Marketplace apps come with a free trial, started from the listing once it's approved. Sites with up to 10 users don't need one: they pay nothing."]
];
const pricing = layout(P.pricing, `
<div class="doc-head"><div class="wrap">
  <p class="eyebrow">Pricing</p>
  <h1>Free for small teams. One flat price up to 50 users.</h1>
  <p class="lead">Belvoid Guard is billed by Atlassian through the Marketplace. Prices are in US dollars per month, and take effect when Atlassian approves them on the listing.</p>
</div></div>
<section><div class="wrap">
  ${PRICE_CARDS}
  <p class="note">Planned pricing, pending Atlassian's approval of the listing submitted on ${SUBMITTED}. Advanced also needs Atlassian to enable editions for the app. The Marketplace listing always shows the final prices.</p>
</div></section>
<section><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Examples</p><h2>What a site pays</h2></div>
  ${PRICE_EXAMPLES}
</div></section>
<section><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Compare plans</p><h2>What each edition includes</h2></div>
  <div class="table-wrap"><table>
    <thead><tr><th>Feature</th><th>Free</th><th>Standard</th><th>Advanced</th></tr></thead>
    <tbody>
      <tr><td>Users</td><td>Up to 10</td><td>Any ($49 flat to 50)</td><td>Any ($99 flat to 50)</td></tr>
      <tr><td>Cards, secrets, government IDs, email, phone</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
      <tr><td>Custom rules (up to 50)</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
      <tr><td>Jira and Jira Service Management</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
      <tr><td>Attachment flagging</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
      <tr><td>Audit log</td><td>30 days</td><td>30 days</td><td>Kept while installed</td></tr>
      <tr><td>CSV compliance export</td><td>Last 30 days</td><td>Last 30 days</td><td>Unlimited</td></tr>
      <tr><td>Encrypted vault and reveal</td><td>No</td><td>No</td><td>Yes</td></tr>
      <tr><td>Scheduled retention policies (up to 20)</td><td>No</td><td>No</td><td>Yes</td></tr>
      <tr><td>Data leaves Atlassian</td><td>Never</td><td>Never</td><td>Never</td></tr>
      <tr><td>Support</td><td>Email, 24 to 48 business hours</td><td>Email, 24 to 48 business hours</td><td>Email, 24 to 48 business hours</td></tr>
    </tbody>
  </table></div>
</div></section>
<section><div class="wrap" style="max-width:820px">
  <div class="sec-head"><p class="eyebrow">Billing questions</p><h2>Pricing FAQ</h2></div>
  ${faqHtml(PRICING_FAQ)}
</div></section>`, { faq: PRICING_FAQ });

/* ---------------------------------------------------------------- Compare */
const compare = docPage(P.compare, {
  eyebrow: "Compare",
  heading: "How Belvoid Guard compares.",
  intro: "A fair look at the other ways to keep sensitive data out of Jira, including Atlassian's own product. If another option fits you better, use it.",
  toc: [["summary", "At a glance"], ["atlassian", "Atlassian Guard Premium"], ["manual", "Doing it by hand"], ["apps", "Other Marketplace apps"], ["sources", "Sources"]],
  content: `
<h2 id="summary">At a glance</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Question</th><th>Belvoid Guard</th><th>Atlassian Guard Premium</th><th>By hand</th></tr></thead>
  <tbody>
    <tr><td>Finds sensitive data</td><td>Automatically, seconds after save</td><td>Automatically (content scanning alerts)</td><td>Only if someone notices</td></tr>
    <tr><td>Removes it</td><td>Automatically, in place</td><td>An admin redacts each finding</td><td>Edit each issue</td></tr>
    <tr><td>Can recover the original</td><td>Yes, on Advanced (encrypted vault, audited)</td><td>No, redaction is permanent</td><td>No</td></tr>
    <tr><td>Removes it from Jira history</td><td>No</td><td>Yes, per Atlassian's article</td><td>No</td></tr>
    <tr><td>Scheduled retention by JQL</td><td>Yes, on Advanced</td><td>Not described in the sources below</td><td>No</td></tr>
    <tr><td>Covers Confluence</td><td>Not yet (<a href="/roadmap">planned for v1.2</a>)</td><td>Yes</td><td>-</td></tr>
    <tr><td>How you buy it</td><td>Marketplace app: free to 10 users, then from $49 a month (planned, pending approval)</td><td>Atlassian Guard subscription</td><td>Staff time</td></tr>
    <tr><td>Status</td><td>Submitted, pending Marketplace approval</td><td>Generally available</td><td>-</td></tr>
  </tbody>
</table></div>
<p class="meta">Checked 18 December 2026 against the public sources listed below. Products change: check the current docs before you decide.</p>

<h2 id="atlassian">Atlassian Guard Premium</h2>
<p>Atlassian Guard is Atlassian's own security subscription. Its Premium plan adds data classification, threat detection and data loss prevention. For Jira, content scanning raises an alert when a work item is created or edited with credentials, financial data or identity data, and Jira automation can react to the alert, for example by commenting or creating a follow-up ticket.</p>
<p>According to Atlassian's community article, redaction there is a manual action: an admin reviews each finding and selects <em>Redact</em>, which permanently deletes the data, including from the field's history. That is something Belvoid Guard can't do, because Forge apps can't edit Jira history.</p>
<p><strong>Choose Atlassian Guard Premium</strong> if you already pay for it, need Confluence covered today, or must remove values from issue history. <strong>Choose Belvoid Guard</strong> if you want masking without an admin clicking each finding, a way to recover an original under audit, or JQL-based retention on Jira Service Management tickets. They can also run side by side.</p>

<h2 id="manual">Doing it by hand</h2>
<p>Many teams ask agents to delete card numbers and passwords when they spot them. That's free, but it depends on someone noticing, leaves no consistent audit trail, and doesn't scale to old tickets. A one-off JQL search for things like <code>text ~ "password"</code> is a good way to see how big the problem is before you buy anything.</p>

<h2 id="apps">Other Marketplace apps</h2>
<p>There are several PII and data-loss-prevention apps for Jira on the Atlassian Marketplace. We haven't tested them, so we won't rate them. When you compare any of them, including ours, check:</p>
<ul>
  <li><strong>Runs on Atlassian badge.</strong> Shown on the listing when an app sends no data outside Atlassian. Without it, ask where your data goes.</li>
  <li><strong>Data egress</strong> in the listing's Privacy and Security tab: does the app send ticket text to its own servers or an AI service?</li>
  <li><strong>What happens to the original value:</strong> deleted, masked, or encrypted for recovery, and who can see it.</li>
  <li><strong>Retention:</strong> can it clean up old tickets on a schedule, or only new ones?</li>
  <li><strong>Known limits</strong> such as Jira history and notification emails. A vendor who doesn't mention them may not have thought about them.</li>
</ul>

<h2 id="sources">Sources</h2>
<ul>
  <li>Atlassian, <a href="https://www.atlassian.com/blog/announcements/guard-premium">Introducing Atlassian Guard Premium</a></li>
  <li>Atlassian Community, <a href="https://community.atlassian.com/forums/Articles/Delete-or-delegate-redaction-and-automation-now-available-for/ba-p/3002612">Delete or delegate: redaction and automation now available</a></li>
  <li>Atlassian Developer, <a href="https://developer.atlassian.com/platform/forge/runs-on-atlassian/">Runs on Atlassian</a></li>
  <li>Belvoid Guard <a href="/docs#limits">known limits</a> and <a href="/security">security model</a></li>
</ul>
<p>Spotted something out of date? Email <a href="mailto:${SUPPORT}?subject=Comparison%20page">${SUPPORT}</a> and we'll fix it.</p>`
});

/* ---------------------------------------------------------------- Roadmap */
const roadmap = docPage(P.roadmap, {
  eyebrow: "Roadmap",
  heading: "What's built, what's next.",
  intro: "Where Belvoid Guard is today and what we plan to build. Plans can change. Nothing below is promised until it ships and appears in the changelog.",
  toc: [["built", "Built"], ["next", "Next"], ["v11", "v1.1 DSAR anonymizer"], ["planned", "v1.2 Confluence and Rovo"], ["later", "Later"], ["ideas", "Suggest something"]],
  content: `
<h2 id="built">Built and submitted</h2>
<ul>
  <li>Real-time masking of summaries, descriptions, environment and comments in Jira and Jira Service Management</li>
  <li>Detection for cards, cloud and API secrets, government and bank IDs, email, phone, and custom rules</li>
  <li>AES-256-GCM vault with audited reveal for Jira admins and people you name</li>
  <li>Daily JQL retention with attachment deletion and SHA-256 certificates</li>
  <li>Signed, append-only audit log with CSV export</li>
  <li>Retry queue so a failed scan is picked up by the daily job</li>
  <li>Passed Atlassian's Runs on Atlassian eligibility check; submitted to the Atlassian Marketplace on ${SUBMITTED}</li>
</ul>

<h2 id="next">Next: v1.0 Marketplace approval</h2>
<ul>
  <li>Atlassian Marketplace review and approval</li>
  <li>Public listing, free trials and the free tier for sites up to 10 users</li>
  <li>Advanced edition, once Atlassian enables editions for the app</li>
</ul>

<h2 id="v11">v1.1 (next): one-click GDPR and DSAR anonymizer</h2>
<p>Right-to-be-forgotten for Jira Service Management Cloud, started from the admin page:</p>
<ul>
  <li>Find every ticket, comment and attachment linked to a customer's email address</li>
  <li>Scrub that person's data from comments and fields, and delete their attachments</li>
  <li>Export a signed SHA-256 deletion certificate for your records</li>
</ul>
<p>Work starts as soon as v1.0 enters Atlassian's review. Like the rest of the app, it runs entirely on Atlassian.</p>

<h2 id="planned">v1.2 (planned): Confluence Cloud and Rovo hygiene</h2>
<ul>
  <li>Confluence Cloud support: the same masking and retention for pages and comments</li>
  <li>Atlassian Rovo pre-indexing hygiene: scrub legacy tickets and pages before Rovo indexes sensitive data</li>
</ul>

<h2 id="later">Later</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Item</th><th>What it means</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td>Custom fields</td><td>Scan text custom fields as well as the built-in ones</td><td>Planned</td></tr>
    <tr><td>Worklog comments</td><td>Mask sensitive values in time-tracking comments</td><td>Planned</td></tr>
  </tbody>
</table></div>

<h2 id="ideas">Suggest something</h2>
<p>Tell us what your auditors or customers ask for: <a href="mailto:${SUPPORT}?subject=Roadmap%20idea">${SUPPORT}</a>.</p>`
});

/* ---------------------------------------------------------------- Changelog */
const changelog = docPage(P.changelog, {
  eyebrow: "Changelog",
  heading: "What changed, newest first.",
  intro: "Notable changes to Belvoid Guard and to this website. App release notes will also appear on the Atlassian Marketplace listing once it is approved.",
  toc: [["2026-12-25", "25 December 2026"], ["2026-12-23", "23 December 2026"], ["2026-12-19", "19 December 2026"], ["2026-12-18", "18 December 2026"]],
  content: `
<h2 id="2026-12-25">25 December 2026</h2>
<h3>Website</h3>
<ul>
  <li>The website now asks whether it may use Google Tag Manager for visit statistics. It loads only if you allow it. The <a href="/privacy#cookies">privacy policy</a> explains it. The Belvoid Guard app is not affected.</li>
</ul>

<h2 id="2026-12-23">23 December 2026</h2>
<h3>Website</h3>
<ul>
  <li>belvoid.com now opens with every Belvoid product. Belvoid Guard has its own page at <a href="/guard">belvoid.com/guard</a>. The documentation, support, security, privacy and terms pages keep their addresses.</li>
  <li>The website now counts visits and clicks on buy, email and phone links as daily totals, with no cookies and nothing that identifies a visitor. The <a href="/privacy#website">privacy policy</a> explains it. The Belvoid Guard app is not affected.</li>
</ul>

<h2 id="2026-12-19">19 December 2026</h2>
<h3>App</h3>
<ul>
  <li>Submitted to the Atlassian Marketplace for review. Scopes are now four, adding <code>report:personal-data</code> so the app can honour Atlassian's personal data reporting.</li>
  <li>A value repeated in one field or comment, including an email that Jira also turns into a mailto link, now gets one token.</li>
</ul>
<h3>Website</h3>
<ul>
  <li>New, lighter design for belvoid.com.</li>
  <li>Added an in-browser redaction playground on the home page. It runs the app's own detector locally and sends nothing anywhere.</li>
  <li>Added the Guard yantra, a diagram of the app's protection layers and its four scopes, and a launch status table.</li>
</ul>

<h2 id="2026-12-18">18 December 2026</h2>
<h3>Website</h3>
<ul>
  <li>Docs: added steps for when the Belvoid Guard panel stays on grey loading bars.</li>
  <li>belvoid.com relaunched as the home of Belvoid Guard, with security, privacy, terms, documentation and support pages.</li>
  <li>Added pricing, comparison, roadmap and changelog pages, deeper documentation with examples and troubleshooting, and a known-limits section.</li>
  <li>Belvoid Studio and the earlier consumer tools were retired from belvoid.com. Studio customers' terms, privacy and refund policies stay available.</li>
</ul>
<h3>App</h3>
<ul>
  <li>Forge app built: real-time masking, encrypted vault and audited reveal, daily JQL retention, signed audit log, retry queue for failed scans.</li>
  <li>Scopes reduced to three: <code>read:jira-work</code>, <code>write:jira-work</code> and <code>storage:app</code>.</li>
  <li>Custom rules hardened against slow patterns: checked when saved and run on 2 KB slices with a shared time budget.</li>
</ul>`
});

/* ---------------------------------------------------------------- 404 */
const notFound = layout(NOT_FOUND, `
<div class="doc-head" style="border-bottom:0;padding-bottom:96px"><div class="wrap">
  <p class="eyebrow">404</p>
  <h1>We can't find that page.</h1>
  <p class="lead">It may have moved, or the link may be mistyped. These are the places most people are looking for:</p>
  <div class="cta">
    <a class="btn btn-solid" href="/">Belvoid home</a>
    <a class="btn btn-line" href="/#everything">Everything we offer</a>
    <a class="btn btn-line" href="/about">Contact</a>
  </div>
</div></div>`);

// Raghav's private page with the visit totals. Not in the menus, sitemap or PAGES; it shows nothing without its key.
const numbers = layout({ key: "numbers", path: "/numbers", name: "Numbers", brand: "home", title: "Numbers | Belvoid", description: "Daily visit totals for belvoid.com.", noindex: true, module: "/guard/numbers.js" }, `
<div class="doc-head"><div class="wrap">
  <p class="eyebrow">Private</p>
  <h1>Numbers</h1>
  <p class="lead" id="n-status" role="status">Loading…</p>
</div></div>
<div class="wrap" style="padding-block:36px 72px">
  <div id="n-controls" hidden>
    <p><label>Show <select id="n-range"><option value="1">today</option><option value="7" selected>the last 7 days</option><option value="30">the last 30 days</option><option value="90">the last 90 days</option></select></label></p>
    <p><label><input type="checkbox" id="n-skip"> Don't count my own visits from this device</label></p>
  </div>
  <div class="prose" id="n-out" style="max-width:none"></div>
  <p class="note">A visit is someone arriving from another site, an email or a typed address. Days follow India time. Browsers that ask not to be tracked aren't counted, so the real numbers are a little higher.</p>
</div>`);

const ROBOTS = `# belvoid.com: Belvoid and its products
User-agent: *
Allow: /
Disallow: /api/
Disallow: /legacy/

Sitemap: ${SITE}/sitemap.xml
`;

const SITEMAP = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${p.lastmod || "2026-12-19"}</lastmod></url>`).join("\n")}
  <url><loc>${SITE}/raipur</loc><lastmod>2027-01-01</lastmod></url>
</urlset>
`;

const LLMS = `# Belvoid

> Belvoid is an independent business in India. It makes Belvoid Guard for Jira Cloud, a PDF repair service, the DPDP Pack, launch videos, Belvoid Labels, a label maker for spreadsheets, and the Website Kit, a Hindi course in building a first website.

${[HOME_PAGE, ABOUT_PAGE].map((p) => `- [${p.title}](${SITE}${p.path}): ${p.description}`).join("\n")}

## Belvoid Guard, an app for Jira Cloud

Belvoid Guard is an Atlassian Forge app for Jira Cloud and Jira Service Management that masks PII, payment cards and secrets in issues and comments, keeps encrypted originals in Forge storage, and purges stale tickets with JQL retention policies. It makes no external network calls. Status: submitted to the Atlassian Marketplace on ${SUBMITTED}, pending Atlassian review. Belvoid is an independent vendor, not affiliated with Atlassian.

${PAGES.filter((p) => !p.brand).map((p) => `- [${p.title}](${SITE}${p.path}): ${p.description}`).join("\n")}

## Belvoid Gantt, a second app for Jira Cloud${GANTT_LISTING ? "" : " (not on the Atlassian Marketplace yet)"}

${GANTT_PAGES.map((p) => `- [${p.title}](${SITE}${p.path}): ${p.description}`).join("\n")}

## PDF repair, a separate Belvoid service

${PDF_PAGES.map((p) => `- [${p.title}](${SITE}${p.path}): ${p.description}`).join("\n")}

## Launch videos, a separate Belvoid service

${VIDEO_PAGES.map((p) => `- [${p.title}](${SITE}${p.path}): ${p.description}`).join("\n")}

## DPDP Pack, privacy papers for small businesses in India

${DPDP_PAGES.map((p) => `- [${p.title}](${SITE}${p.path}): ${p.description}`).join("\n")}

## Belvoid Labels, printed labels from a spreadsheet

${LABELS_PAGES.map((p) => `- [${p.title}](${SITE}${p.path}): ${p.description}`).join("\n")}

## Website Kit, build your first website with AI, in Hindi

${KIT_PAGES.map((p) => `- [${p.title}](${SITE}${p.path}): ${p.description}`).join("\n")}

## Raipuriha (रइपुरिहा), a free driving game set in Raipur, Chhattisgarh

Raipuriha, also called Chhattisgarh Grind, is a free 3D open-world driving game that runs in the browser, on phones and computers. It uses the real road map of Raipur, Naya Raipur, Bhilai and ${GAME_DISTRICTS.length} districts of Chhattisgarh with their villages: ${GAME_DISTRICTS.join(", ")}. Chhattisgarhi and English. Released on 24 December 2026. No download, no account, no APK. Building looks are approximate and all metro lines and the bullet train are imagined. It is Belvoid's own game and has no connection with Grand Theft Auto.

- [Play Raipuriha](${SITE}/raipur): ${GAME.description}
${GAME_PAGES.map((p) => `- [${p.title}](${SITE}${p.path}): ${p.description}`).join("\n")}

Contact: ${SUPPORT}
`;

// The playground on /guard runs the app's own detector in the browser. These are copies of
// belvoid-guard/src/engine/{detector,patterns}.js with ESM-browser fixes: explicit .js import and
// a tiny Buffer stand-in for JWT header decoding (atob + TextDecoder).
const ENGINE_SRC = join(ROOT, "belvoid-guard", "src", "engine");
const BROWSER_BUFFER = `// Generated by scripts/build-guard.mjs from belvoid-guard/src/engine/patterns.js. Do not edit.
const Buffer = { from: (s) => ({ toString: () => new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0))) }) };
`;
const engineDetector = "// Generated by scripts/build-guard.mjs from belvoid-guard/src/engine/detector.js. Do not edit.\n" +
  readFileSync(join(ENGINE_SRC, "detector.js"), "utf8").replace("from './patterns';", "from './patterns.js';");
const enginePatterns = BROWSER_BUFFER + readFileSync(join(ENGINE_SRC, "patterns.js"), "utf8");

export { DPDP_PAGES };
const RAW = {
  "engine/detector.js": engineDetector,
  "engine/patterns.js": enginePatterns,
  "index.html": homePage({ layout, operator: OPERATOR }),
  "about.html": aboutPage({ docPage, operator: OPERATOR }),
  "guard.html": layout(P.guard, guardHome, { faq: GUARD_FAQ }),
  "pricing.html": pricing,
  "compare.html": compare,
  "roadmap.html": roadmap,
  "changelog.html": changelog,
  "404.html": notFound,
  "numbers.html": numbers,
  "not-found.js": `// Generated by scripts/build-guard.mjs: the 404 page, imported by middleware.js.\nexport const NOT_FOUND_HTML = ${JSON.stringify(notFound)};\n`,
  "security.html": security,
  "privacy.html": privacy,
  "terms.html": terms,
  "docs.html": docs,
  "support.html": support,
  ...pdfRepairPages({ layout, docPage, yantra: sriYantraSvg({ label: "Sri Yantra, the Belvoid emblem" }) }),
  ...ganttPages({ layout, docPage }),
  ...launchVideoPages({ layout, docPage, yantra: sriYantraSvg({ label: "Sri Yantra, the Belvoid emblem" }) }),
  ...dpdpPages({ layout, docPage, yantra: sriYantraSvg({ label: "Sri Yantra, the Belvoid emblem" }) }),
  ...labelsPages({ layout, docPage }),
  ...webkitPages({ layout, docPage }),
  ...raipurPages({ layout }),
  "robots.txt": ROBOTS,
  "sitemap.xml": SITEMAP,
  "llms.txt": LLMS
};
// Files a page loads get ?v=<hash of the file>, and vercel.json lets browsers keep those addresses for a year. A changed
// file gets a new address. The detector is left alone: home.js imports it without a version, so it would load twice.
const versions = {};
const version = (path) => (versions[path] ||= createHash("sha256").update(readFileSync(join(ROOT, path))).digest("hex").slice(0, 10));
const stamp = (html) => html.replace(/((?:src|href|poster)=\\?")(\/guard\/(?!engine\/|fonts\/)[^"?\\]+\.(?:css|js|png|jpg|webp|mp4|vtt))(\\?")/g, (_, a, path, b) => `${a}${path}?v=${version(path)}${b}`);
export const OUTPUTS = Object.fromEntries(Object.entries(RAW).map(([name, text]) => [name, /\.html$|^not-found\.js$/.test(name) ? stamp(text) : text]));

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes("--check");
  let stale = 0;
  for (const [name, text] of Object.entries(OUTPUTS)) {
    const file = join(OUT, name);
    const now = existsSync(file) ? readFileSync(file, "utf8") : null;
    if (now === text) continue;
    if (check) { console.error(`out of date: guard/${name} (run node scripts/build-guard.mjs)`); stale++; }
    else { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, text); console.log(`wrote guard/${name}`); }
  }
  if (stale) process.exit(1);
  if (check) console.log("guard site: up to date");
}
