// The list of Belvoid products, used by every page of belvoid.com: the product menu in the header, the footer,
// the coloured top of each product's pages, and the home page. To add a product, add it here, add its menu and
// footer to BRANDS in build-guard.mjs, and give it a panel in home-page.mjs.
import { KIT } from "../api/_lib/webkit-plans.js";
import { PLANS as DPDP_PLANS } from "../api/_lib/dpdp-plans.js";
import { code128 } from "../guard/labels/core.js";
import { sriYantraSvg } from "./guard-yantra.mjs";

// The product logos, drawn in scripts/logo-marks.mjs. The colours are .c-<key> in guard/guard.css.
export { siteIcon as icon } from "./logo-marks.mjs";

// The address of Belvoid Gantt on the Atlassian Marketplace. Empty until Atlassian lists it. Filling it in is the
// one switch for the launch: the home page, every menu and footer, and the Gantt pages change with it.
// To look at the result first: GANTT_LISTING=https://marketplace.atlassian.com/ node scripts/build-guard.mjs
export const GANTT_LISTING = process.env.GANTT_LISTING || "";

// Payments in US dollars. Razorpay declined them on 1 January 2027, so PDF repair and Launch videos say they are closed and
// explain what is possible. If a way opens, change false to true and run scripts/build-guard.mjs. The terms already describe the
// normal way to pay. To look at the result first: USD_OPEN=1 node scripts/build-guard.mjs
export const USD_OPEN = process.env.USD_OPEN ? process.env.USD_OPEN === "1" : false;

// What people can use today comes first; an app still in review comes last. "need" and "price" make the short list at the
// top of the home page.
export const PRODUCTS = [
  { key: "labels", name: "Belvoid Labels", short: "Labels", path: "/labels", what: "Printed labels from a spreadsheet", need: "Print labels from a list", price: "Free to start" },
  { key: "kit", name: "Website Kit", short: "Website Kit", path: "/website-kit", what: "Build your first website, in Hindi", need: "Make my first website, in Hindi", price: KIT.price },
  { key: "dpdp", name: "DPDP Pack", short: "DPDP Pack", path: "/dpdp", what: "Privacy papers for Indian businesses", need: "Get DPDP papers for my business", price: DPDP_PLANS.single.price },
  { key: "pdf", name: "PDF repair", short: "PDF repair", path: "/pdf-repair", what: "PDFs a screen reader can read", need: "Fix PDFs for screen readers", price: "From $3 a page" },
  { key: "video", name: "Launch videos", short: "Launch videos", path: "/launch-videos", what: "A finished video for your software", need: "Get a launch video made", price: "From $149" },
  ...(GANTT_LISTING ? [{ key: "gantt", name: "Belvoid Gantt", short: "Gantt", path: "/gantt", what: "Project timelines for Jira", need: "Plan a Jira project on a timeline", price: "Free for 10 users" }] : []),
  { key: "guard", name: "Belvoid Guard", short: "Guard", path: "/guard", what: "Private data out of Jira", need: "Hide private data in Jira", price: "In review" }
];

// Under the buy buttons: who is selling, and where to ask first.
export const sellerNote = (operator, hi = false) => hi
  ? `<p class="note">बेचने वाले: ${operator.name}, Belvoid, रायपुर। ख़रीदने से पहले कुछ पूछना है? <a href="mailto:bliss@belvoid.com?subject=Website%20Kit">bliss@belvoid.com</a> पर लिखें, या <a href="/about#contact">फ़ोन नंबर और पता</a> देखें।</p>`
  : `<p class="note">Sold by ${operator.name}, Belvoid, Raipur. A question before you buy? Write to <a href="mailto:bliss@belvoid.com">bliss@belvoid.com</a>, or see our <a href="/about#contact">phone number and address</a>.</p>`;

const YANTRA = sriYantraSvg({ cls: "yantra", label: "Sri Yantra, the Belvoid emblem" });
const toggle = (label, on = true) => `<label class="sw"><input type="checkbox" role="switch"${on ? " checked" : ""}><i aria-hidden="true"></i><span>${label}</span></label>`;
const swap = (before, token) => `<span class="v-off">${before}</span><span class="v-on tok">${token}</span>`;
const tag = (text, left, top) => `<b class="v-on" style="left:${left}%;top:${top}%">${text}</b>`;

// Belvoid Gantt: four tasks that wait for each other and one that doesn't. x is the day in January 2027.
const ganttRows = (cls, tasks, end) => {
  const x = (day) => 118 + (day - 4) * 20;
  const bars = tasks.map(([, from, to, critical], i) => `<rect x="${x(from) + 1}" y="${50 + i * 44}" width="${(to - from + 1) * 20 - 2}" height="22" rx="5" fill="${critical ? "#de350b" : "#0c66e4"}"/>`).join("");
  const links = tasks.slice(0, 3).map(([, , to], i) => `<path d="M${x(to) + 12} ${72 + i * 44}v33h${x(tasks[i + 1][1]) - x(to) - 13}" fill="none" stroke="#8a94a6" stroke-width="1.5"/>`).join("");
  return `<g class="${cls}">${links}${bars}<path d="M${x(end) + 20} 34v232" stroke="#101828" stroke-width="1.5" stroke-dasharray="4 4"/><text x="${x(end) + 14}" y="286" text-anchor="end" font-weight="600">Ends ${end} January</text></g>`;
};
const ganttPicture = () => {
  const names = ["Design", "Build", "Test", "Launch", "Help pages"];
  const days = [4, 11, 18].map((d) => `<text x="${118 + (d - 4) * 20}" y="24" fill="#5b6678">${d} Jan</text>`).join("");
  const weekends = [9, 16].map((d) => `<rect x="${118 + (d - 4) * 20}" y="34" width="40" height="232" fill="#f1f3f7"/>`).join("");
  return `<svg viewBox="0 0 500 300" width="500" height="300" role="img" aria-label="Example plan. When Design moves by three work days, Build, Test and Launch move with it, and the end moves from 15 to 20 January." style="width:100%;height:auto;font:13px var(--sans)" fill="#101828">${weekends}${days}${names.map((n, i) => `<text x="16" y="${66 + i * 44}">${n}</text>`).join("")}${ganttRows("v-off", [["Design", 4, 6, 1], ["Build", 7, 12, 1], ["Test", 13, 14, 1], ["Launch", 15, 15, 1], ["Help pages", 7, 13]], 15)}${ganttRows("v-on", [["Design", 7, 11, 1], ["Build", 12, 15, 1], ["Test", 18, 19, 1], ["Launch", 20, 20, 1], ["Help pages", 7, 13]], 20)}</svg>`;
};

/** A working picture of each product. The switches are plain CSS, so they work without scripts. */
const BARS = (() => { let x = 0; const b = code128("KRT-BLU-M"), d = b.map((n, i) => { const p = i % 2 ? "" : `M${x} 0h${n}v30h-${n}z`; x += n; return p; }).join(""); return `<svg viewBox="0 0 ${x} 30" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`; })();
export const VISUALS = {
  gantt: () => `<div class="viz">
      <div style="background:#fff;border-radius:10px;box-shadow:var(--shadow);overflow:hidden">${ganttPicture()}</div>
      ${toggle("Design runs 3 work days late")}
      <p class="viz-note">An example plan. Red tasks decide the end date.</p>
    </div>`,
  guard: () => `<div class="viz">
      <div class="issue">
        <div class="issue-bar"><b>SUP-241</b> Charged twice for order 8841</div>
        <div class="issue-body">
          <div class="comment"><span class="avatar" aria-hidden="true">P</span><div><div class="who"><b>Priya</b>, customer</div>I was charged twice on ${swap("4111 1111 1111 1111", "[REDACTED:CARD:BV-7Q2F]")}. Email me at ${swap("priya.k@example.com", "[REDACTED:EMAIL:BV-M4XT]")}.</div></div>
          <div class="comment"><span class="avatar" aria-hidden="true">D</span><div><div class="who"><b>Dev</b>, engineering</div>Retried with key ${swap("AKIAZ7QW3RTX9KLM2PVB", "[REDACTED:SECRET:BV-9HRD]")}. Refund is on its way.</div></div>
        </div>
      </div>
      ${toggle("Guard is on")}
      <p class="viz-note">An example ticket with test values.</p>
    </div>`,
  pdf: () => `<div class="viz">
      <div class="sheet"><img src="/guard/home/notice.webp" width="771" height="901" alt="A made-up public notice with headings, a table of water rates and a bar chart.">
        <div class="tags" aria-hidden="true">${tag("Heading 1", 62, 5)}${tag("Heading 2", 33, 16.5)}${tag("Heading 2", 44, 28)}${tag("Table with headers", 64, 46.5)}${tag("Heading 2", 38, 48.5)}${tag("Picture, described", 66, 64)}${tag("Heading 2", 33, 90)}</div></div>
      ${toggle("Show what the repair adds")}
      <p class="viz-note">A made-up notice. The page looks the same either way.</p>
    </div>`,
  dpdp: () => `<div class="viz">
      <div class="sheet"><img class="v-off" src="/guard/home/dpdp-en.webp" width="950" height="765" alt="The free notice in English for an example coaching class: what it collects, why, and who sees it."><img class="v-on" src="/guard/home/dpdp-hi.webp" width="950" height="765" alt="The same notice in Hindi." lang="hi"></div>
      ${toggle('<span lang="hi">हिन्दी में देखें</span>', false)}
      <p class="viz-note">Filled in for a made-up coaching class.</p>
    </div>`,
  video: () => `<div class="viz">
      <div class="reel"><video class="loop" muted loop playsinline preload="none" width="960" height="540" poster="/guard/home/clips.jpg" aria-label="Short silent clips from three launch videos"><source src="/guard/home/clips.mp4" type="video/mp4"></video>
        <button type="button" class="loop-btn" hidden>Pause</button></div>
      <p class="viz-note">Silent clips from the videos for our own products. <a href="/launch-videos#samples">Play them with sound</a>.</p>
    </div>`,
  labels: () => `<div class="viz">
      <div class="lab"><div class="lab-list"><p>Your list</p><table><tr><td>Cotton kurta</td><td>₹799</td></tr><tr><td>Brass diya</td><td>₹349</td></tr><tr><td>Masala chai</td><td>₹180</td></tr></table></div>
        <div class="lab-sheet">${[["Cotton kurta", "₹799"], ["Brass diya", "₹349"], ["Masala chai", "₹180"]].flatMap((x) => [x, x]).map(([n, p]) => `<span><b>${n}</b>${p}<i class="v-on">${BARS}</i></span>`).join("")}</div></div>
      ${toggle("Add barcodes", true)}
      <p class="viz-note">Made-up products and prices.</p>
    </div>`,
  kit: () => `<div class="viz kitviz" lang="hi">
      <div class="msg v-off">मेरे लिए एक दुकान की एक पेज की वेबसाइट बनाओ।<br>दुकान का नाम: साहू स्वीट्स<br>क्या मिलता है और दाम: गुलाब जामुन 1 किलो ₹320, बेसन लड्डू 1 किलो ₹360, समोसा ₹12…</div>
      <img class="v-on" src="/guard/website-kit/gemini-shop.webp" width="390" height="700" alt="उसी prompt से मुफ़्त Gemini का बनाया दुकान का पेज">
      ${toggle("AI का जवाब देखें")}
      <p class="viz-note">मुफ़्त Gemini का असली जवाब। नाम और दाम नमूने के हैं।</p>
    </div>`
};

/** The coloured top of a product page: words on one side, the product at work on the other, the Sri Yantra behind it. */
export const productHero = (key, { pill = "", heading, lead, cta, note = "" }) => `
<section class="phero c-${key}">
  <div class="wrap">
    <div class="phero-text">
      ${pill}
      <h1>${heading}</h1>
      <p class="lead">${lead}</p>
      <div class="cta">${cta}</div>
      ${note ? `<p class="note">${note}</p>` : ""}
    </div>
    <div class="stage"><div class="stage-yantra">${YANTRA}</div>${VISUALS[key]()}</div>
  </div>
</section>`;
