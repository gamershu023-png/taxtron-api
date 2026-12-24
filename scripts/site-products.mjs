// The list of Belvoid products, used by every page of belvoid.com: the product menu in the header, the footer,
// the coloured top of each product's pages, and the home page. To add a product, add it here, add its menu and
// footer to BRANDS in build-guard.mjs, and give it a panel in home-page.mjs.
import { sriYantraSvg } from "./guard-yantra.mjs";

// The product logos, drawn in scripts/logo-marks.mjs. The colours are .c-<key> in guard/guard.css.
export { siteIcon as icon } from "./logo-marks.mjs";

export const PRODUCTS = [
  { key: "guard", name: "Belvoid Guard", short: "Guard", path: "/guard", what: "Private data out of Jira" },
  { key: "pdf", name: "PDF repair", short: "PDF repair", path: "/pdf-repair", what: "PDFs a screen reader can read" },
  { key: "dpdp", name: "DPDP Pack", short: "DPDP Pack", path: "/dpdp", what: "Privacy papers for Indian businesses" },
  { key: "video", name: "Launch videos", short: "Launch videos", path: "/launch-videos", what: "A finished video for your software" },
  { key: "tiffin", name: "Belvoid Tiffin", short: "Tiffin", path: "/tiffin", what: "Daily count and bills for tiffin services" }
];

const YANTRA = sriYantraSvg({ cls: "yantra", label: "Sri Yantra, the Belvoid emblem" });
const toggle = (label, on = true) => `<label class="sw"><input type="checkbox" role="switch"${on ? " checked" : ""}><i aria-hidden="true"></i><span>${label}</span></label>`;
const swap = (before, token) => `<span class="v-off">${before}</span><span class="v-on tok">${token}</span>`;
const tag = (text, left, top) => `<b class="v-on" style="left:${left}%;top:${top}%">${text}</b>`;

/** A working picture of each product. The switches are plain CSS, so they work without scripts. */
export const VISUALS = {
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
  tiffin: (lang = "en") => { const w = lang === "hi" ? ["कल के टिफ़िन", "दोपहर", "रात", "नेहा", "चाहिए", "नहीं चाहिए", "इस महीने", "नेहा का कल दोपहर का टिफ़िन बंद करें", "बने हुए नाम और दाम।"] : ["Tiffins for tomorrow", "Lunch", "Dinner", "Neha", "Coming", "Skipped", "This month", "Neha skips tomorrow's lunch", "Made-up names and prices."];
    return `<div class="viz"${lang === "hi" ? ' lang="hi"' : ""}>
      <div class="tcard"><p>${w[0]}</p><div class="tnums"><div><span>${w[1]}</span><b><span class="v-off">42</span><span class="v-on">41</span></b></div><div><span>${w[2]}</span><b>38</b></div></div>
        <div class="trow"><span><b>${w[3]}</b>${w[1]}</span><em class="v-off">${w[4]}</em><em class="v-on no">${w[5]}</em></div>
        <div class="trow"><span><b>${w[3]}</b>${w[6]}</span><strong><span class="v-off">₹2,460</span><span class="v-on">₹2,400</span></strong></div></div>
      ${toggle(w[7], false)}
      <p class="viz-note">${w[8]}</p>
    </div>`; }
};

/** The coloured top of a product page: words on one side, the product at work on the other, the Sri Yantra behind it. */
export const productHero = (key, { pill = "", heading, lead, cta, note = "", lang }) => `
<section class="phero c-${key}">
  <div class="wrap">
    <div class="phero-text">
      ${pill}
      <h1>${heading}</h1>
      <p class="lead">${lead}</p>
      <div class="cta">${cta}</div>
      ${note ? `<p class="note">${note}</p>` : ""}
    </div>
    <div class="stage"><div class="stage-yantra">${YANTRA}</div>${VISUALS[key](lang)}</div>
  </div>
</section>`;
