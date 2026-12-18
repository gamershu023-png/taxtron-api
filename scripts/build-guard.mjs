// Builds the Belvoid Guard vendor site into guard/*.html (served at /, /security, /privacy, /terms, /docs, /support
// by middleware.js). One shared header/footer, no external requests, no cookies, no analytics.
//   node scripts/build-guard.mjs          write the pages
//   node scripts/build-guard.mjs --check  fail if a page is out of date (CI / tests)
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "guard");
const SITE = "https://belvoid.com";
const SUPPORT = "bliss@belvoid.com";
const UPDATED = "18 December 2026";
const EARLY = `mailto:${SUPPORT}?subject=Belvoid%20Guard%20early%20access`;

export const PAGES = [
  { file: "index.html", path: "/", title: "Belvoid Guard: zero-egress PII redaction and data retention for Jira Cloud", description: "Belvoid Guard is an Atlassian Forge app that masks card numbers, secrets and personal data in Jira Cloud and Jira Service Management, and purges stale tickets on a schedule. Your data never leaves Atlassian." },
  { file: "security.html", path: "/security", title: "Security and trust center | Belvoid Guard", description: "How Belvoid Guard keeps Jira data inside Atlassian: Forge-only architecture with no external egress, AES-256-GCM vault, audited reveal, scopes, and vulnerability disclosure." },
  { file: "privacy.html", path: "/privacy", title: "Privacy policy | Belvoid Guard", description: "Belvoid Guard processes Jira content only inside Atlassian's Forge platform. No third-party subprocessors for the app runtime. This website sets no cookies." },
  { file: "terms.html", path: "/terms", title: "End user license agreement and terms | Belvoid Guard", description: "Terms for using Belvoid Guard on Jira Cloud and the belvoid.com website, alongside the Atlassian Marketplace Terms of Use." },
  { file: "docs.html", path: "/docs", title: "Documentation | Belvoid Guard", description: "Five-minute setup, every Jira scope explained, detection rules and custom regex syntax, retention policies with JQL examples, and the audit log." },
  { file: "support.html", path: "/support", title: "Support | Belvoid Guard", description: "Email bliss@belvoid.com. We reply within 24 to 48 business hours. Security reports, status and changelog for Belvoid Guard." }
];

const MARK = `<img src="/guard/belvoid-logo-96.png" alt="" width="28" height="28">`;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function layout(page, body) {
  const nav = [
    ["/security", "Security"],
    ["/docs", "Docs"],
    ["/#pricing", "Pricing", "hide-sm"],
    ["/support", "Support"]
  ]
    .map(([href, label, cls]) => `<a href="${href}"${cls ? ` class="${cls}"` : ""}${href === page.path ? ' aria-current="page"' : ""}>${label}</a>`)
    .join("\n      ");
  const ld = page.path === "/"
    ? `\n<script type="application/ld+json">${JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Belvoid Guard",
        applicationCategory: "SecurityApplication",
        operatingSystem: "Jira Cloud (Atlassian Forge)",
        description: page.description,
        url: SITE + "/",
        publisher: { "@type": "Organization", name: "Belvoid", url: SITE, email: SUPPORT, logo: SITE + "/assets/site/belvoid-logo-512.png" }
      })}</script>`
    : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${SITE}${page.path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Belvoid Guard">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${SITE}${page.path}">
<meta property="og:image" content="${SITE}/guard/og-belvoid-guard.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/guard/og-belvoid-guard.png">
<meta name="theme-color" content="#0b1018">
<link rel="icon" type="image/png" sizes="192x192" href="/guard/favicon-192.png">
<link rel="apple-touch-icon" href="/guard/apple-touch-icon.png">
<link rel="preload" href="/guard/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/guard/guard.css">${ld}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap">
    <a class="brand" href="/" aria-label="Belvoid Guard home">${MARK}Belvoid Guard <small>FOR JIRA CLOUD</small></a>
    <nav class="nav" aria-label="Main">
      ${nav}
      <a class="btn btn-solid hide-sm" href="${EARLY}">Early access</a>
    </nav>
  </div>
</header>
<main id="main">
${body.trim()}
</main>
<footer>
  <div class="wrap">
    <div class="foot">
      <div>
        <a class="brand" href="/">${MARK}Belvoid Guard</a>
        <p style="margin-top:14px;max-width:34ch">PII redaction and data retention for Jira Cloud, built on Atlassian Forge. Coming to the Atlassian Marketplace.</p>
      </div>
      <div><h4>Product</h4><a href="/#how">How it works</a><a href="/#pricing">Pricing</a><a href="/docs">Documentation</a></div>
      <div><h4>Trust</h4><a href="/security">Security</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
      <div><h4>Contact</h4><a href="/support">Support</a><a href="mailto:${SUPPORT}">${SUPPORT}</a></div>
    </div>
    <div class="fine">
      <span>© 2026 Belvoid. Atlassian, Jira, Jira Service Management and Forge are trademarks of Atlassian. Belvoid is an independent vendor and is not affiliated with or endorsed by Atlassian.</span>
      <span>Belvoid Studio has been retired from belvoid.com. Existing Studio customers: <a href="/legacy/studio-terms">Studio terms</a> · <a href="/legacy/studio-privacy">Studio privacy</a> · <a href="/legacy/studio-refunds">Studio refunds</a></span>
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
  <p class="eyebrow">${eyebrow}</p>
  <h1>${heading}</h1>
  <p class="lead">${intro}</p>
  <p class="meta">Last updated ${UPDATED}</p>
</div></div>
<div class="wrap doc">
  <nav class="toc" aria-label="On this page"><p>On this page</p>${tocHtml}</nav>
  <article class="prose">
${content.trim()}
  </article>
</div>`);
}

const PRE_RELEASE = `<div class="callout"><strong>Pre-release.</strong> Belvoid Guard is in development and is not yet listed on the Atlassian Marketplace. This page describes how the app is built and how it will behave at launch. Early-access installs are available on request at <a href="mailto:${SUPPORT}">${SUPPORT}</a>.</div>`;

/* ---------------------------------------------------------------- Home */
const home = `
<section class="hero first">
  <div class="wrap">
    <div>
      <p class="eyebrow">For Jira Cloud and Jira Service Management</p>
      <h1>Redact PII and secrets in Jira. Your data never leaves Atlassian.</h1>
      <p class="lead">Belvoid Guard finds card numbers, API keys, government IDs and personal data in issues and comments, masks them in place, and purges stale tickets on a schedule you set. It runs entirely on Atlassian Forge, with no external servers and no outbound network calls.</p>
      <div class="cta">
        <a class="btn btn-solid" href="${EARLY}">Request early access</a>
        <a class="btn btn-line" href="/security">Read the security model</a>
      </div>
      <p class="status"><span class="dot" aria-hidden="true"></span>In development. Coming to the Atlassian Marketplace.</p>
    </div>
    <figure style="margin:0">
      <div class="issue" role="img" aria-label="Illustration: a Jira Service Management ticket where a card number, an API key and an email address have been replaced with redaction tokens">
        <div class="issue-bar"><b>SUP-4821</b> Refund not received · Jira Service Management</div>
        <div class="issue-body">
          <div class="comment"><div class="avatar">PK</div><div><div class="who"><b>Priya K.</b> · customer</div>I was charged twice on card <span class="tok">[REDACTED:CARD:BV-7Q2F]</span>. Please refund to the same card. My email is <span class="tok">[REDACTED:EMAIL:BV-K91D]</span>.</div></div>
          <div class="comment"><div class="avatar">DM</div><div><div class="who"><b>Dev M.</b> · agent</div>Tried the payments API with <span class="tok">[REDACTED:SECRET:BV-3XA8]</span>, refund is queued.</div></div>
        </div>
        <div class="issue-foot"><span class="ok">3 values masked · originals in encrypted vault</span><span>SHA-256 a41f…9c0e</span></div>
      </div>
      <figcaption class="caption">Illustration of the issue view after Belvoid Guard has scanned a ticket.</figcaption>
    </figure>
  </div>
</section>

<section id="how">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Two compliance jobs, one app</p>
      <h2>Mask sensitive data as it arrives. Void it when it's no longer needed.</h2>
      <p class="lead">Most teams handle redaction and retention with separate tools, or by hand. Belvoid Guard does both inside your Jira site.</p>
    </div>
    <div class="grid-2">
      <div class="card">
        <span class="tag">Real-time redaction and vault</span>
        <h3>Catch it the moment it's posted</h3>
        <p class="muted">Seconds after an issue is created or updated, or a comment is added or edited, Guard scans the text and replaces sensitive values with tokens. The original value is encrypted and kept in your site's Forge storage so an authorized admin can reveal it if there's a real need.</p>
        <ul>
          <li>Works on summaries, descriptions and comments in Jira and JSM</li>
          <li>Keeps tables, mentions, links and formatting intact</li>
          <li>AES-256-GCM encrypted originals, reveal limited to admins</li>
          <li>Small text attachments are checked and flagged for review</li>
          <li>Every reveal is written to an audit log</li>
        </ul>
      </div>
      <div class="card">
        <span class="tag">Scheduled data retention</span>
        <h3>Purge what you no longer need</h3>
        <p class="muted">Write a retention policy in JQL, such as resolved support tickets older than 90 days. Each day Guard finds the matching issues, scrubs the fields you chose, can delete expired attachments, and records a SHA-256 certificate of what it did.</p>
        <ul>
          <li>Policies written in plain JQL</li>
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
      <p class="lead">Detection, encryption, audit logging and scheduled purging all run as Forge functions on Atlassian's infrastructure. The app declares no external domains, no remote backends and no Connect modules, so there is nowhere for your data to go.</p>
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
        <tr><td>Cloud and API secrets</td><td>Known prefixes (AWS <code>AKIA</code>, Stripe <code>sk_live_</code>, GitHub <code>ghp_</code>, JWTs) plus high-entropy check</td><td><code>[REDACTED:SECRET:BV-xxxx]</code></td></tr>
        <tr><td>Government IDs</td><td>US SSN with valid ranges, UK National Insurance, IBAN with mod-97 check, India PAN and Aadhaar</td><td><code>[REDACTED:GOVID:BV-xxxx]</code></td></tr>
        <tr><td>Contact details</td><td>Email addresses and international phone numbers, switchable per project</td><td><code>[REDACTED:EMAIL:BV-xxxx]</code></td></tr>
        <tr><td>Your own rules</td><td>Admin-defined patterns with length and time limits</td><td><code>[REDACTED:CUSTOM:BV-xxxx]</code></td></tr>
      </tbody>
    </table></div>
  </div>
</section>

<section id="pricing">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Pricing</p>
      <h2>Free for small teams. Simple per-user pricing after that.</h2>
      <p class="lead">Billing will run through the Atlassian Marketplace, on your existing Atlassian invoice.</p>
    </div>
    <div class="grid-3">
      <div class="card price">
        <span class="tag">Free</span>
        <div class="amount">$0</div><div class="per">up to 10 users, forever</div>
        <p class="muted">Everything in Standard for small teams.</p>
      </div>
      <div class="card price">
        <span class="tag">Standard</span>
        <div class="amount">$1.25</div><div class="per">per user per month</div>
        <ul>
          <li>Real-time redaction of issues and comments</li>
          <li>Jira and Jira Service Management</li>
          <li>30-day audit log</li>
        </ul>
      </div>
      <div class="card price featured">
        <span class="tag">Advanced</span>
        <div class="amount">$1.75</div><div class="per">per user per month</div>
        <ul>
          <li>Everything in Standard</li>
          <li>Encrypted vault with admin-only, audited reveal</li>
          <li>Scheduled JQL retention and attachment purge</li>
          <li>Unlimited CSV compliance exports</li>
        </ul>
      </div>
    </div>
    <p class="note">Planned launch pricing in US dollars. Final prices will be the ones shown on the Atlassian Marketplace listing.</p>
  </div>
</section>

<section id="faq">
  <div class="wrap" style="max-width:820px">
    <div class="sec-head"><p class="eyebrow">Questions</p><h2>Before you install</h2></div>
    <details><summary>Does any Jira data leave Atlassian?</summary><p>No. Guard is a Forge app with no external domains in its manifest, no remote backend and no Connect modules. It reads and writes your Jira data only through Atlassian's own APIs and stores what it keeps in Forge storage on Atlassian's infrastructure. Belvoid has no server that receives your data.</p></details>
    <details><summary>Is it on the Atlassian Marketplace yet?</summary><p>Not yet. Belvoid Guard is in development and will be submitted to the Atlassian Marketplace for review. If you'd like to try it early on a Jira Cloud site, email <a href="${EARLY}">${SUPPORT}</a>.</p></details>
    <details><summary>Can a redacted value be recovered?</summary><p>On the Advanced plan, yes, by an authorized admin. The original is encrypted with AES-256-GCM and kept in your site's Forge storage. Revealing it requires Jira admin rights (or being named by an admin) and is always written to the audit log, before the value is shown. Values removed by a retention policy are scrubbed for good.</p></details>
    <details><summary>Will it break my tickets' formatting?</summary><p>No. Jira stores text in Atlassian Document Format. Guard only changes the text pieces that contain a match, so tables, panels, mentions and links stay as they were.</p></details>
    <details><summary>Does Belvoid hold SOC 2 or ISO 27001 certification?</summary><p>Not today, and we won't claim it until it's true. Guard is designed to help you meet your own SOC 2, ISO 27001, HIPAA and GDPR obligations by keeping sensitive data out of tickets and giving you an exportable audit trail.</p></details>
  </div>
</section>

<section>
  <div class="wrap" style="display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between">
    <div><h2 style="margin:0 0 6px">Want Guard on your Jira site first?</h2><p class="muted" style="margin:0">Tell us your Jira Cloud site and team size. We reply within 24 to 48 business hours.</p></div>
    <a class="btn btn-solid" href="${EARLY}">Request early access</a>
  </div>
</section>`;

/* ---------------------------------------------------------------- Security */
const security = docPage(PAGES[1], {
  eyebrow: "Security and trust center",
  heading: "Your Jira data stays on Atlassian's infrastructure.",
  intro: "Belvoid Guard is built only on Atlassian Forge. This page explains what that means, what the app stores, how it is encrypted, who can see it, and how to report a vulnerability.",
  toc: [["egress", "Zero egress"], ["data", "What the app stores"], ["encryption", "Encryption"], ["access", "Access and audit"], ["residency", "Data residency"], ["scopes", "Jira permissions"], ["practices", "Engineering practices"], ["compliance", "Certifications"], ["disclosure", "Report a vulnerability"]],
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
  <li><strong>Certificates:</strong> each redaction and retention run records a SHA-256 hash of what changed, so you can prove later that a record was scrubbed without keeping the record.</li>
</ul>

<h2 id="access">Access and audit</h2>
<ul>
  <li>Only people with the Administer Jira permission, or specific people an administrator adds in Guard's settings, can reveal an original value. The check runs on the server for every request.</li>
  <li>Every reveal writes an audit entry with the person's Atlassian account ID, the issue key, the token and the time. Entries are append-only and can't be edited from the app.</li>
  <li>Belvoid staff have no access to your Jira site, your Forge storage or your vault key. We don't build support tools that read customer data.</li>
</ul>

<h2 id="residency">Data residency</h2>
<p>Guard stores data only in Forge hosted storage, which Atlassian keeps in the region of your Jira site where <a href="https://developer.atlassian.com/platform/forge/data-residency">Forge data residency</a> applies. Because nothing is sent elsewhere, Guard adds no new data location to your setup.</p>

<h2 id="scopes">Jira permissions</h2>
<p>Guard asks for three scopes, the fewest that let it do its job. It does not ask for Jira configuration or admin scopes. Each one is explained in the <a href="/docs#scopes">documentation</a>:</p>
<ul>
  <li><code>read:jira-work</code> to read issues, comments and attachments, run JQL searches, and check whether the person asking to reveal a value is a Jira administrator</li>
  <li><code>write:jira-work</code> to write masked text back, add the <code>belvoid-purged</code> label and remove expired attachments</li>
  <li><code>storage:app</code> to keep the vault, audit log and settings in Forge storage</li>
</ul>

<h2 id="practices">Engineering practices</h2>
<ul>
  <li>Writes made by the app are ignored by its own trigger, so a redaction can never set off another one.</li>
  <li>Custom patterns are limited in length and run time to protect against runaway regular expressions.</li>
  <li>Unit tests cover false positives, nested document structures and encryption round-trips, and run before every deploy.</li>
  <li>Dependencies are limited to Atlassian's Forge packages and are reviewed on every release.</li>
</ul>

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
const privacy = docPage(PAGES[2], {
  eyebrow: "Privacy policy",
  heading: "Your Jira content stays inside Atlassian.",
  intro: "This policy covers the Belvoid Guard app for Jira Cloud and this website, belvoid.com. In short: the app processes your Jira data only inside Atlassian's Forge platform, and this website sets no cookies.",
  toc: [["who", "Who we are"], ["app", "The Guard app"], ["subprocessors", "Subprocessors"], ["marketplace", "Marketplace and billing data"], ["website", "This website"], ["support", "Support emails"], ["rights", "Your rights"], ["changes", "Changes"], ["studio", "Belvoid Studio customers"]],
  content: `
<h2 id="who">Who we are</h2>
<p>Belvoid is an independent software vendor based in India. For questions about this policy or your data, email <a href="mailto:${SUPPORT}?subject=Privacy">${SUPPORT}</a>.</p>

<h2 id="app">The Guard app</h2>
<p>When your organization installs Belvoid Guard, your organization is the controller of the data in your Jira site. Guard acts on your instructions to scan and mask content. Specifically:</p>
<ul>
  <li><strong>What it reads:</strong> issue descriptions, comments and attachment metadata in the projects your administrators enable, plus the issues matched by your retention policies.</li>
  <li><strong>Where it runs:</strong> only in Atlassian's Forge runtime. End-user data never leaves Atlassian's infrastructure and is never sent to Belvoid or anyone else.</li>
  <li><strong>What it keeps:</strong> encrypted copies of masked values, an audit log (with the Atlassian account IDs of people who revealed values) and your settings, all in Forge storage for your site. See the <a href="/security#data">security page</a> for how long.</li>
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
    <tr><td>Our email provider</td><td>Receives and sends support email</td><td>What you write to us and your email address</td></tr>
  </tbody>
</table></div>

<h2 id="marketplace">Marketplace and billing data</h2>
<p>Once Guard is on the Atlassian Marketplace, Atlassian handles purchases and billing. Atlassian shares licensing details with vendors, such as your site address, license tier and the technical and billing contacts on the license. We use them only to provide the app, support and licensing, and to send essential notices about the app. We don't sell them or use them for advertising.</p>

<h2 id="website">This website</h2>
<p>belvoid.com sets no cookies and loads no analytics, advertising or tracking scripts. Fonts and styles are served from belvoid.com itself. Our host keeps standard server logs for security and reliability for a limited time.</p>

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
const terms = docPage(PAGES[3], {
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
const docs = docPage(PAGES[4], {
  eyebrow: "Documentation",
  heading: "Set up Belvoid Guard in five minutes.",
  intro: "Install the app, turn on detection for your projects, and add your first retention policy. Every permission the app asks for is explained below.",
  toc: [["setup", "Five-minute setup"], ["scopes", "Jira scopes explained"], ["detection", "Detection rules"], ["custom", "Custom rule syntax"], ["retention", "Retention policies"], ["jql", "JQL examples"], ["reveal", "Reveal and audit log"], ["uninstall", "Uninstalling"]],
  content: `
${PRE_RELEASE}
<h2 id="setup">Five-minute setup</h2>
<ol>
  <li><strong>Install.</strong> As a Jira administrator, install Belvoid Guard from the Atlassian Marketplace (or from the early-access link we send you) and approve the scopes listed below.</li>
  <li><strong>Open the admin page.</strong> Go to <em>Jira settings → Apps → Belvoid Guard</em>. The Overview tab shows whether the app is active and how many values it has masked.</li>
  <li><strong>Choose projects.</strong> Under <em>Detection rules</em>, pick the projects to protect. Cards, secrets, government IDs and email addresses are on by default. Phone numbers are off by default because many service desks need them. Any category can be switched on or off per project.</li>
  <li><strong>Try it.</strong> In a protected project, add a comment containing the test card number <code>4111 1111 1111 1111</code>. Within a few seconds it becomes <code>[REDACTED:CARD:BV-xxxx]</code> and the issue panel shows the redaction.</li>
  <li><strong>Add a retention policy</strong> (Advanced). Under <em>Retention policies</em>, add a JQL query and choose what to scrub. Use <em>Preview</em> to see how many issues match before you turn it on.</li>
</ol>

<h2 id="scopes">Jira scopes explained</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Scope</th><th>What Guard uses it for</th></tr></thead>
  <tbody>
    <tr><td><code>read:jira-work</code></td><td>Read issue summaries, descriptions and comments when they change, read small text attachments to check them, run the JQL searches in your retention policies, and check whether the person asking to reveal a value holds the Administer Jira permission.</td></tr>
    <tr><td><code>write:jira-work</code></td><td>Write the masked text back to the issue or comment, add the <code>belvoid-purged</code> label, and delete attachments when a policy says so.</td></tr>
    <tr><td><code>storage:app</code></td><td>Keep the encrypted vault, audit log, rules and policies in Forge storage for your site.</td></tr>
  </tbody>
</table></div>
<p>That's all. The app asks for no Jira configuration or admin scopes and no external network access, so it cannot send data outside Atlassian. See <a href="/security">Security</a>.</p>

<h2 id="detection">Detection rules</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Rule</th><th>Matches</th><th>Default</th></tr></thead>
  <tbody>
    <tr><td>CARD</td><td>13 to 19 digit card numbers, with spaces or dashes, that pass the Luhn check</td><td>On</td></tr>
    <tr><td>SECRET</td><td>AWS access keys, Stripe live keys, GitHub tokens, JWTs, and other long high-entropy strings next to words like <em>key</em> or <em>token</em></td><td>On</td></tr>
    <tr><td>GOVID</td><td>US SSN, UK National Insurance numbers, IBANs (mod-97 checked), India PAN and Aadhaar (Verhoeff checked)</td><td>On</td></tr>
    <tr><td>EMAIL</td><td>Email addresses</td><td>On</td></tr>
    <tr><td>PHONE</td><td>International phone numbers (+ country code)</td><td>Off</td></tr>
    <tr><td>CUSTOM</td><td>Your own patterns</td><td>None</td></tr>
  </tbody>
</table></div>
<p>Jira's API can't edit attachments, so Guard reads small text attachments (up to 1 MB), flags any that contain sensitive data in the issue panel and audit log, and leaves the decision to an admin. File contents are never stored.</p>
<p>Use the <em>Allowlist</em> to skip known safe values, such as your company's own support email or a public test card number.</p>

<h2 id="custom">Custom rule syntax</h2>
<p>Custom rules are JavaScript regular expressions. To keep scans fast and safe, a pattern can be at most 120 characters and each scan has a time limit. Patterns that could take too long, such as nested repeats like <code>(a+)+</code>, are rejected when you save them.</p>
<pre><code># Employee ID such as EMP-004512
EMP-\\d{6}

# Internal order reference such as ORD-7K2M9QX1
ORD[-_ ]?[A-Za-z0-9]{8}

# A specific customer account number format
\\bACCT\\d{10}\\b</code></pre>
<p>Each match is replaced with <code>[REDACTED:CUSTOM:BV-xxxx]</code>. Use <em>Test rule</em> to try a pattern on sample text before saving.</p>

<h2 id="retention">Retention policies</h2>
<p>A retention policy is a JQL query plus what to do with the matching issues. Each day the app:</p>
<ol>
  <li>runs each active policy's JQL in batches of 50 issues,</li>
  <li>scrubs the fields you chose (description, comments, or both) with the same detection rules,</li>
  <li>deletes attachments if the policy says so,</li>
  <li>adds the <code>belvoid-purged</code> label so the issue is skipped next time,</li>
  <li>records a SHA-256 certificate of the run in the audit log.</li>
</ol>
<p>Runs are safe to repeat. If a run stops part-way, the next run carries on where it left off.</p>

<h2 id="jql">JQL examples</h2>
<pre><code># Resolved support tickets older than 90 days
project = SUP AND statusCategory = Done AND resolved &lt;= -90d

# Any done issue in HR projects older than a year
project in (HR, PEOPLE) AND statusCategory = Done AND updated &lt;= -365d

# Customer requests closed more than 30 days ago that still have attachments
project = HELP AND status = Closed AND resolved &lt;= -30d AND attachments IS NOT EMPTY

# Skip anything on legal hold
project = SUP AND resolved &lt;= -180d AND (labels IS EMPTY OR labels != legal-hold)</code></pre>
<p>You don't need to exclude issues that were already purged: the app skips anything labelled <code>belvoid-purged</code>.</p>

<h2 id="reveal">Reveal and audit log</h2>
<p>On the Advanced plan, Jira administrators, and people an administrator names in settings, see a <em>Reveal original</em> button in the issue panel. Each reveal is logged with the person, issue, token and time. Export the full audit log as CSV from the admin page's <em>Audit log</em> tab.</p>

<h2 id="uninstall">Uninstalling</h2>
<p>Uninstalling stops all scanning and retention runs. Masked text stays masked in your issues. Atlassian removes the app's Forge storage, including the vault, according to its platform rules, after which masked values can no longer be revealed. Export your audit log first if you need to keep it.</p>`
});

/* ---------------------------------------------------------------- Support */
const support = docPage(PAGES[5], {
  eyebrow: "Support",
  heading: "Email us. A person replies within 24 to 48 hours.",
  intro: `Write to <a href="mailto:${SUPPORT}">${SUPPORT}</a> for setup help, questions about a detection, billing, or anything else about Belvoid Guard.`,
  toc: [["contact", "Contact"], ["sla", "Response times"], ["include", "What to include"], ["security", "Security reports"], ["status", "Status"], ["changelog", "Changelog"]],
  content: `
<h2 id="contact">Contact</h2>
<p><a class="btn btn-solid" href="mailto:${SUPPORT}?subject=Belvoid%20Guard%20support" style="color:#0b1018;text-decoration:none">Email ${SUPPORT}</a></p>
<p>Early access: email us with <strong>Early access</strong> in the subject and tell us your Jira Cloud site and team size.</p>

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

<h2 id="security">Security reports</h2>
<p>Email <a href="mailto:${SUPPORT}?subject=%5BSecurity%5D%20Vulnerability%20report">${SUPPORT}</a> with <strong>[Security]</strong> in the subject. Our disclosure policy is on the <a href="/security#disclosure">security page</a>.</p>

<h2 id="status">Status</h2>
<p>Belvoid Guard runs entirely on Atlassian's Forge platform, so its availability follows Atlassian's. Check <a href="https://developer.status.atlassian.com/">Atlassian Developer status</a> for Forge and <a href="https://jira-software.status.atlassian.com/">Jira status</a> for Jira itself.</p>

<h2 id="changelog">Changelog</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Date</th><th>Change</th></tr></thead>
  <tbody>
    <tr><td>18 Dec 2026</td><td>belvoid.com relaunched as the home of Belvoid Guard. App in development, early access on request.</td></tr>
  </tbody>
</table></div>`
});

const ROBOTS = `# belvoid.com: Belvoid Guard vendor site
User-agent: *
Allow: /
Disallow: /api/
Disallow: /legacy/

Sitemap: ${SITE}/sitemap.xml
`;

const SITEMAP = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>2026-12-18</lastmod></url>`).join("\n")}
</urlset>
`;

const LLMS = `# Belvoid Guard

> Belvoid Guard is an Atlassian Forge app for Jira Cloud and Jira Service Management that masks PII, payment cards and secrets in issues and comments, keeps encrypted originals in Forge storage, and purges stale tickets with JQL retention policies. It makes no external network calls. Status: in development, coming to the Atlassian Marketplace.

${PAGES.map((p) => `- [${p.title}](${SITE}${p.path}): ${p.description}`).join("\n")}

Contact: ${SUPPORT}
`;

export const OUTPUTS = {
  "index.html": layout(PAGES[0], home),
  "security.html": security,
  "privacy.html": privacy,
  "terms.html": terms,
  "docs.html": docs,
  "support.html": support,
  "robots.txt": ROBOTS,
  "sitemap.xml": SITEMAP,
  "llms.txt": LLMS
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes("--check");
  let stale = 0;
  for (const [name, text] of Object.entries(OUTPUTS)) {
    const file = join(OUT, name);
    const now = existsSync(file) ? readFileSync(file, "utf8") : null;
    if (now === text) continue;
    if (check) { console.error(`out of date: guard/${name} (run node scripts/build-guard.mjs)`); stale++; }
    else { writeFileSync(file, text); console.log(`wrote guard/${name}`); }
  }
  if (stale) process.exit(1);
  if (check) console.log("guard site: up to date");
}
