// belvoid.com home page: all products on one page. Built into guard/index.html by scripts/build-guard.mjs.
import { sriYantraSvg } from "./guard-yantra.mjs";
import { PRODUCTS, GANTT_LISTING, VISUALS, icon } from "./site-products.mjs";
import { TRADES, START_DATE } from "../api/_lib/dpdp-content.js";
import { DOC_LIST } from "../api/_lib/dpdp-pack.js";
import { PLANS as LABEL_PLANS } from "../api/_lib/labels-plans.js";
import { FREE_LABELS } from "../guard/labels/core.js";
import { KIT } from "../api/_lib/webkit-plans.js";
import { PLANS } from "../api/_lib/dpdp-plans.js";

const MAIL = "bliss@belvoid.com";
export const HOME_PAGE = {
  key: "home", brand: "home", file: "index.html", path: "/", name: "Home", lastmod: "2026-12-24",
  title: "Belvoid: Jira privacy, PDF repair, DPDP papers, labels and more",
  description: "An app that hides private data in Jira, PDF repair for screen readers, DPDP papers for Indian businesses, launch videos, a label maker, and a Hindi website kit."
};

const FOUR = Object.fromEntries(PRODUCTS.map((p) => [p.key, p]));
const YANTRA = sriYantraSvg({ cls: "yantra", label: "Sri Yantra, the Belvoid emblem" }).replace('role="img" aria-label="Sri Yantra, the Belvoid emblem"', 'aria-hidden="true"');

const panel = (key, { heading, text, facts, cta, cls = "" }) => `<article class="panel c-${key} ${cls}" id="${key}">
      <div class="panel-text">
        <p class="panel-name">${icon(key, 28)}${FOUR[key].name}</p>
        <h2>${heading}</h2>
        <p>${text}</p>
        <p class="panel-fact">${facts}</p>
        <div class="cta">${cta}</div>
      </div>
      <div class="stage"><div class="stage-yantra">${YANTRA}</div>${VISUALS[key]()}</div>
    </article>`;

const TIPS = [
  ["pdf", "Is your PDF only a picture?", "Open it and press Ctrl+A, or Command+A on a Mac. If no words light up, a screen reader has nothing to read.", "/pdf-repair/checker", "Check the whole file"],
  ["guard", "A key was pasted into a ticket?", "Replace the key first, then edit the ticket. Jira's History tab still shows the old text to people who can see the issue.", "/docs#limits", "What editing can't undo"],
  ["dpdp", "Give the notice before you ask", `From ${START_DATE.en}, India's law asks you to tell people what you collect and why, separately and in plain words, when you ask for permission.`, "/dpdp#make", "Make your notice"],
  ["video", "Make it work with the sound off", "Many people see a launch video on mute first. Put the main point in words on the screen, and add captions.", "/launch-videos#samples", "See how ours do it"],
  ["pdf", "Start in Word", "Use the built-in heading styles. In Word for Windows, tick “Document structure tags for accessibility” in the options when you save as PDF.", "/pdf-repair#sample", "See what tags change"],
  ["guard", "Not every long number is a card", "Real card numbers pass a checksum called Luhn. That is how a card and an order number can be told apart.", "/guard#try", "Try it on your own text"]
];

// [name, what, link, groups, price]
const EVERYTHING = [
  ["labels", "Belvoid Labels", "Address, price and barcode labels from a spreadsheet", "/labels", "india business free", "Free to start"],
  ["kit", "Website Kit", "Build your first website with AI, in Hindi", "/website-kit", "india", KIT.price],
  ["kit", "First web page lesson", "Make a page on your phone, in Hindi", "/website-kit/first-page", "india free", "Free"],
  ["dpdp", "Privacy notice maker", "One notice in English, ready to print", "/dpdp#make", "india free", "Free"],
  ["dpdp", "DPDP Pack", `${DOC_LIST.length} papers in your business's name`, "/dpdp", "india", PLANS.single.price],
  ["dpdp", "DPDP Pack for CAs", `For up to ${PLANS.adviser.businesses} client businesses`, "/dpdp#price", "india", PLANS.adviser.price],
  ["dpdp", "DPDP guides", `What to do in ${TRADES.length} kinds of business`, "/dpdp#trades", "india free", "Free"],
  ["pdf", "PDF repair", "Headings, tables and descriptions added for you", "/pdf-repair", "web", "From $3 a page"],
  ["pdf", "PDF checker", "Find what a screen reader misses", "/pdf-repair/checker", "web free", "Free"],
  ["pdf", "PDF repair for web companies", "We do the work under your name", "/pdf-repair#web-companies", "web", "From $3 a page"],
  ["video", "Launch video", "30 seconds, ready in 48 hours", "/launch-videos", "software", "From $149"],
  ["video", "Launch pack", "One main video and three short clips", "/launch-videos#prices", "software", "$449"],
  ["game", "Raipuriha", "Drive the real roads of Raipur, in your browser", "/raipur", "free", "Free game"],
  ...(GANTT_LISTING ? [["gantt", "Belvoid Gantt", "Timelines and critical path for Jira", "/gantt", "jira", "Free for 10 users"]] : []),
  ["guard", "Belvoid Guard", "Masks private data in Jira", "/guard", "jira", "In review"],
  ["guard", "Ticket text tester", "See what Guard would mask", "/guard#try", "jira free", "Free"]
];
const GROUPS = [["all", "Everything"], ["free", "Free"], ["jira", "Jira teams"], ["web", "Public websites"], ["india", "Businesses in India"], ["software", "Software companies"]];

export const homePage = ({ layout, operator }) => layout(HOME_PAGE, `
<section class="home-hero">
  <div class="wrap">
    <div>
      <h1>For the jobs that keep getting put off.</h1>
      <p class="lead">Small tools and services that get them done. What do you need today?</p>
      <ul class="needs">
        ${PRODUCTS.filter((p) => p.need).map((p) => `<li><a href="${p.path}"><span>${p.need}</span><em>${p.price}</em></a></li>`).join("\n        ")}
      </ul>
    </div>
    <div class="gates" style="--n:${PRODUCTS.length}">
      ${sriYantraSvg({ label: "Sri Yantra, the Belvoid emblem" })}
      ${PRODUCTS.map((p, i) => `<a class="gate" style="--i:${i}" href="#${p.key}">${icon(p.key, 56)}<span>${p.short}</span></a>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="panels" id="products" aria-label="Products">
  <div class="wrap">
    ${panel("labels", { cls: "wide", heading: "From a list to a sheet of labels.", text: "Paste cells from Excel or Google Sheets, pick your label sheet and print. Addresses, prices, barcodes and QR codes, in any language. Your list stays on your computer.", facts: `Free for up to ${FREE_LABELS} labels a file. No limit for ${LABEL_PLANS.month.inr} for 30 days or ${LABEL_PLANS.year.inr} for a year, paid once.`, cta: '<a class="btn btn-solid" href="/labels/make">Make labels</a><a class="btn btn-line" href="/labels">About Belvoid Labels</a>' })}
    ${panel("kit", { cls: "wide flip", heading: "Your first website, made on your phone.", text: "A Hindi kit for students and beginners. Copy a prompt, let a free AI tool build the page, then put it online. There are lessons, ready prompts and five pages to fill in.", facts: `The first lesson is free. The whole kit costs ${KIT.price}, once.`, cta: '<a class="btn btn-solid" href="/website-kit/first-page">Try the free lesson</a><a class="btn btn-line" href="/website-kit">About the Website Kit</a>' })}
    ${panel("dpdp", { heading: "DPDP papers, ready to print.", text: "Answer a few questions and get the notices, forms and messages India's data protection law asks for, with your business's name on them.", facts: `The English notice is free. All ${DOC_LIST.length} papers cost ${PLANS.single.price}, once.`, cta: '<a class="btn btn-solid" href="/dpdp#make">Make a free notice</a><a class="btn btn-line" href="/dpdp">About the DPDP Pack</a>' })}
    ${panel("pdf", { heading: "PDFs that a screen reader can read.", text: "Agendas, budgets and forms can look fine on screen and still say nothing out loud. We add the structure they're missing, and a person checks every paid file.", facts: "$99 for the first 40 pages, then from $3 a page.", cta: '<a class="btn btn-solid" href="/pdf-repair/checker">Check a PDF free</a><a class="btn btn-line" href="/pdf-repair">About PDF repair</a>' })}
    ${panel("video", { cls: "wide", heading: "A launch video in 48 hours.", text: "Thirty seconds that show your real product solving a real problem. We write it, animate it and send files for your site, LinkedIn and Shorts.", facts: "From $149. You pay after you approve it.", cta: '<a class="btn btn-solid" href="/launch-videos#samples">Watch three samples</a><a class="btn btn-line" href="/launch-videos">About launch videos</a>' })}
${GANTT_LISTING ? "    " + panel("gantt", { cls: "wide flip", heading: "See what a delay does before it reaches Jira.", text: "Move one task and everything that waits for it moves too. You see every new date on one list, and nothing changes in Jira until you say so.", facts: "On the Atlassian Marketplace. Free for up to 10 users.", cta: `<a class="btn btn-solid" href="${GANTT_LISTING}">Get it on the Marketplace</a><a class="btn btn-line" href="/gantt">About Belvoid Gantt</a>` }) + "\n" : ""}    ${panel("guard", { cls: GANTT_LISTING ? "wide" : "wide flip", heading: "Private data out of Jira tickets.", text: "Customers paste card numbers and developers paste keys. Belvoid Guard masks them seconds after they're posted, and everything stays inside Atlassian.", facts: "In review at the Atlassian Marketplace. Free for up to 10 users once it's listed.", cta: '<a class="btn btn-solid" href="/guard#try">Try it on your text</a><a class="btn btn-line" href="/guard">About Belvoid Guard</a>' })}
  </div>
</section>

<section class="tips" id="tips">
  <div class="wrap tips-head">
    <div><h2>Six things you can do today</h2><p class="lead">No sign-up, and nothing to buy.</p></div>
    <div class="tips-nav" hidden><button type="button" data-tips="-1" aria-label="Previous tips">←</button><button type="button" data-tips="1" aria-label="More tips">→</button></div>
  </div>
  <ul class="tips-row" tabindex="0" aria-label="Tips">
    ${TIPS.map(([key, h, t, href, a]) => `<li class="tip c-${key}">${icon(key, 28)}<h3>${h}</h3><p>${t}</p><a href="${href}">${a}</a></li>`).join("\n    ")}
  </ul>
</section>

<section class="tint" id="everything">
  <div class="wrap">
    <div class="sec-head"><h2>Everything we offer</h2></div>
    <div class="filters" role="group" aria-label="Show" hidden>${GROUPS.map(([id, label], i) => `<button type="button" data-show="${id}" aria-pressed="${i === 0}">${label}</button>`).join("")}</div>
    <ul class="every">
      ${EVERYTHING.map(([key, name, what, href, groups, price]) => `<li data-in="${groups}"><a href="${href}">${key === "game" ? `<img src="/guard/raipur/icon-192.png" alt="" width="40" height="40" loading="lazy" style="border-radius:9px">` : icon(key, 40)}<span><b>${name}</b><span>${what}</span></span><em>${price}</em></a></li>`).join("\n      ")}
    </ul>
${GANTT_LISTING ? "" : `    <p class="note">Next: Belvoid Gantt, project timelines for Jira. It isn't out yet.</p>
`}  </div>
</section>

<section id="company">
  <div class="wrap band">
    <div><h2>A small company you can write to</h2><p class="muted">Belvoid is an independent business in Raipur, India, run by ${operator.name}. Write to us about any product and a person replies within two business days.</p><p class="muted">We also made <a href="/raipur">Raipuriha</a>, a free driving game on the real roads of Raipur.</p></div>
    <div class="cta" style="margin:0"><a class="btn btn-solid" href="mailto:${MAIL}">Email us</a><a class="btn btn-line" href="/about">About and contact</a></div>
  </div>
</section>`);

export const ABOUT_PAGE = {
  key: "about", brand: "home", file: "about.html", path: "/about", name: "About and contact", lastmod: "2026-12-23", updated: "23 December 2026",
  title: "About and contact | Belvoid",
  description: "Who runs Belvoid, what it makes, how to reach us, and where to find the terms, privacy and refund policy for each product."
};
export const aboutPage = ({ docPage, operator }) => docPage(ABOUT_PAGE, {
  eyebrow: "Belvoid", heading: "About and contact",
  intro: "Belvoid is a small independent business in India. We make software and services for jobs that people know they should do and rarely get to.",
  toc: [["contact", "Contact"], ["who", "Who we are"], ["policies", "Policies by product"], ["yantra", "The Sri Yantra"], ["studio", "Belvoid Studio customers"]],
  content: `
<h2 id="contact">Contact</h2>
<div class="table-wrap fit"><table><tbody>
  <tr><td>Email</td><td><a href="mailto:${MAIL}">${MAIL}</a></td></tr>
  <tr><td>Phone</td><td><a href="tel:${operator.phone.replace(/\s/g, "")}">${operator.phone}</a></td></tr>
  <tr><td>Hours</td><td>Monday to Friday, 10:00 to 19:00 India Standard Time (UTC+5:30)</td></tr>
  <tr><td>Address</td><td>${operator.address}</td></tr>
</tbody></table></div>
<p>Email is the fastest way to reach us. Tell us which product you're writing about. For Belvoid Guard, the <a href="/support">support page</a> says what to include.</p>
<h2 id="who">Who we are</h2>
<p>${operator.name} runs Belvoid as a sole proprietor and is responsible for everything on this site. Belvoid isn't part of Atlassian, any government, or any other company named here.</p>
<p>We use AI tools in parts of our work, and the PDF repair and launch video pages say how. We don't claim certifications we don't hold, and we don't promise that a product makes you legally compliant.</p>
<h2 id="policies">Policies by product</h2>
<div class="table-wrap fit"><table>
  <thead><tr><th scope="col">Product</th><th scope="col">Policies</th></tr></thead>
  <tbody>
    <tr><td>Belvoid Guard</td><td><a href="/terms">Terms</a>, <a href="/privacy">privacy</a>, <a href="/security">security</a>. Atlassian handles billing.</td></tr>
${GANTT_LISTING ? `    <tr><td>Belvoid Gantt</td><td><a href="/gantt/terms">Terms</a>, <a href="/gantt/privacy">privacy</a>. Atlassian handles billing.</td></tr>
` : ""}    <tr><td>PDF repair</td><td><a href="/pdf-repair/terms">Terms</a>, <a href="/pdf-repair/privacy">privacy</a>, <a href="/pdf-repair/refunds">refunds</a>, <a href="/pdf-repair/delivery">delivery</a></td></tr>
    <tr><td>DPDP Pack</td><td><a href="/dpdp/terms">Terms</a>, <a href="/dpdp/privacy">privacy</a>, <a href="/dpdp/terms#refunds">refunds</a>, <a href="/dpdp/terms#delivery">delivery</a></td></tr>
    <tr><td>Launch videos</td><td><a href="/launch-videos/terms">Terms</a>, <a href="/launch-videos/terms#privacy">privacy</a>, <a href="/launch-videos/terms#refunds">refunds</a>, <a href="/launch-videos/terms#delivery">delivery</a></td></tr>
    <tr><td>Belvoid Labels</td><td><a href="/labels/terms">Terms</a>, <a href="/labels/privacy">privacy</a>, <a href="/labels/terms#refunds">refunds</a></td></tr>
    <tr><td>Website Kit</td><td><a href="/website-kit/terms">Terms</a>, <a href="/website-kit/privacy">privacy</a>, <a href="/website-kit/terms#refunds">refunds</a></td></tr>
  </tbody>
</table></div>
<p>This website uses Google cookies only if you allow them. It also counts visits and clicks on buy, email and phone links as daily totals, and that count keeps nothing that identifies you. The <a href="/privacy#website">privacy policy</a> has the details.</p>
<h2 id="yantra">The Sri Yantra</h2>
<p>The figure on our pages is the Sri Yantra, a traditional Indian diagram of interlocking triangles drawn around a single point. We use it as Belvoid's emblem.</p>
<h2 id="studio">Belvoid Studio customers</h2>
<p>Belvoid Studio, our earlier video editor, is retired. If you bought a plan, your <a href="/legacy/studio-terms">terms</a>, <a href="/legacy/studio-privacy">privacy policy</a> and <a href="/legacy/studio-refunds">refund policy</a> are still here.</p>`
});
