// Content of belvoid.com/pdf-repair and its policies. Built into guard/ by scripts/build-guard.mjs.
// Prices must match belvoid-access/sales/build_offer.mjs.
import { productHero, USD_OPEN } from "./site-products.mjs";
import { GUIDES } from "./pdf-repair-guides.mjs";

export const OPERATOR = {
  name: "Raghav Shukla",
  phone: "+91 7587460166",
  address: "B-1/51 Lokmanya Grih Nirman Samiti, Rohinipuram, DD Nagar, Raipur, Chhattisgarh 492010, India" // public, given by Raghav for this page
};
const UPDATED = "23 December 2026";
const MAIL = "bliss@belvoid.com";
const mail = (subject, text = MAIL) => `<a href="mailto:${MAIL}?subject=${encodeURIComponent(subject)}">${text}</a>`;

const page = (key, path, name, title, description) => ({ key: "pdf-" + key, file: `pdf-repair/${key}.html`, path, name, title: `${title} | Belvoid PDF repair`, description, brand: "pdf", updated: UPDATED, lastmod: "2026-12-23" });
export const PDF_PAGES = [
  { ...page("index", "/pdf-repair", "PDF repair", "", "We repair public PDFs so screen readers can read them. $99 pilot for up to 40 pages, then $3 a text page or $6 a scanned page. A person checks every file."), title: "PDF repair for screen readers, from $3 a page | Belvoid" },
  { ...page("checker", "/pdf-repair/checker", "Free PDF checker", "", "Check up to 25 PDFs for missing tags, headings, table headers, picture descriptions and scanned pages. Free, no sign-up. Files stay in your browser."), title: "Free PDF accessibility checker, no upload | Belvoid", scripts: ["/guard/pdf-repair/vendor/pdfjs-3.11.174.min.js", "/guard/pdf-repair/vendor/pdf-lib-1.17.1.min.js"], module: "/guard/pdf-repair/checker.js" },
  ...GUIDES.map((g) => ({ ...page(g.key, `/pdf-repair/${g.key}`, g.name, "", g.description), title: `${g.title} | Belvoid` })),
  page("terms", "/pdf-repair/terms", "Terms", "Terms and conditions", "Terms for Belvoid's PDF repair service: what is included, prices, payment, your files, what is not promised and limits of liability."),
  page("privacy", "/pdf-repair/privacy", "Privacy", "Privacy policy", "What Belvoid's PDF repair service collects, who processes your files, how long they are kept and how to have them deleted."),
  page("refunds", "/pdf-repair/refunds", "Refunds", "Refund and cancellation policy", "Full refund on the pilot within 14 days of delivery, free cancellation before work starts, and how refunds are paid."),
  page("delivery", "/pdf-repair/delivery", "Delivery", "Shipping and delivery policy", "Repaired PDFs are delivered by email or download link. Nothing is shipped. Delivery times for the free test, the pilot and larger jobs."),
  page("contact", "/pdf-repair/contact", "About and contact", "About and contact", "Who runs Belvoid's PDF repair service and how to reach us by email, phone or post.")
];

const FAQ = [
  ["Will the PDF look different?", "It should look the same. The repair adds structure underneath the page. If a file names a font it does not include, we add an open font with the same letter widths, so small differences in letter shapes are possible."],
  ["Does this make our website legally compliant?", "We can't promise that, and nor can any tool or vendor. We repair the files you send. Your own lawyer or accessibility lead should decide what the law asks of you."],
  ["Do you use AI?", "Software does the first pass, and it can include AI, for example to draft a picture description. A person then checks the headings, tables, scanned text and picture descriptions before you get the file."],
  ["What can't you repair?", "Locked files, until the owner sends an unlocked copy. Damaged files, and files where the original program lost some letters, may need a new copy from the owner. We tell you before you pay for them."],
  ["How do I pay?", USD_OPEN
    ? "We email you a payment link in US dollars, handled by Razorpay. There is no subscription and nothing renews by itself."
    : "We can't take payments in US dollars yet, because Razorpay, our payment company, is still reviewing our request. You can send your files now. We do the free test and reply with the page count and price, and we email you when you can pay. Paid work starts after that. There is no subscription."]
];

const CHECKER_FAQ = [
  ["Do you see or keep my files?", "No. The checker runs inside your browser, and the files are never uploaded. We don't see the names, the text or the results unless you email them to us."],
  ["Is this a full accessibility test?", "No. It is a quick look at the problems that stop people most often. A full test uses the PDF/UA rules, and a person has to judge things like reading order and whether a description makes sense."],
  ["A file passed. Is our website compliant?", "This tool can't tell you that, and passing it is not legal proof of anything. Use it to find the files that need work first."],
  ["Which PDFs should we fix first?", "Start with files people need today: current forms, agendas, budgets and notices. Old files kept only as a record may be treated differently under the rules. Ask your own lawyer or accessibility lead."]
];

export function pdfRepairPages({ layout, docPage, yantra }) {
  const P = Object.fromEntries(PDF_PAGES.map((p) => [p.key.slice(4), p]));
  const faq = FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ");
  const index = layout(P.index, `
${productHero("pdf", {
  heading: "PDFs that a screen reader can read.",
  lead: "We repair agendas, budgets, notices and forms for public websites, and for the web teams that run them. The page looks the same. Underneath, it gets the headings, tables and descriptions it was missing.",
  cta: `<a class="btn btn-solid" href="/pdf-repair/checker">Check a PDF now, free</a><a class="btn btn-line" href="mailto:${MAIL}?subject=${encodeURIComponent("Free PDF test")}">Email a PDF for a free test repair</a>`,
  note: "The checker runs in your browser and uploads nothing. The free test repair is one public PDF of up to 5 pages, with no payment details."
})}

<section class="tint" id="sample"><div class="wrap">
  <div class="sec-head"><h2>One notice, before and after</h2>
  <p class="lead">This is a made-up two-page notice with a table, a chart and a scanned form. Open both files and try them with your own screen reader.</p></div>
  <div class="table-wrap fit"><table>
    <thead><tr><th scope="col">What we checked</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
    <tbody>
      <tr><td>Problems found by the veraPDF checker</td><td>66</td><td>0</td></tr>
      <tr><td>Headings to jump between</td><td>0</td><td>6</td></tr>
      <tr><td>Tables a screen reader can follow</td><td>0</td><td>1</td></tr>
      <tr><td>Pages that are only a picture of text</td><td>1</td><td>0</td></tr>
      <tr><td>Description of the chart</td><td>None</td><td>Bar chart of average home water use by year. 2023: 41. 2024: 38. 2025: 34. 2026: 31.</td></tr>
    </tbody>
  </table></div>
  <div class="cta">
    <a class="btn btn-line" href="/guard/pdf-repair/sample-before.pdf">Open the original PDF</a>
    <a class="btn btn-line" href="/guard/pdf-repair/sample-after.pdf">Open the repaired PDF</a>
  </div>
</div></section>

<section id="prices"><div class="wrap">
  <div class="sec-head"><h2>Prices</h2><p class="lead">All prices are in US dollars. You pay per page, once.</p></div>
  <div class="table-wrap fit"><table>
    <thead><tr><th scope="col">Work</th><th scope="col">Price</th><th scope="col">Delivery</th></tr></thead>
    <tbody>
      <tr><td>Free test</td><td>$0 for one public PDF of up to 5 pages</td><td>3 business days</td></tr>
      <tr><td>Pilot</td><td>$99 for up to 40 pages from one website, text or scanned</td><td>5 business days</td></tr>
      <tr><td>Text pages</td><td>$3 a page after the pilot</td><td>Date agreed before you pay</td></tr>
      <tr><td>Scanned pages</td><td>$6 a page after the pilot</td><td>Date agreed before you pay</td></tr>
      <tr><td>Special files</td><td>Fillable forms, large drawings and very complex tables are quoted after we see them</td><td>Date agreed before you pay</td></tr>
    </tbody>
  </table></div>
  ${USD_OPEN ? "" : `<p class="note"><strong>Payments in US dollars aren't open yet.</strong> The checker and the free test work today. <a href="mailto:${MAIL}?subject=${encodeURIComponent("PDF repair order")}">Send us your files</a> and we'll reply with a price, then email you when you can pay. Paid work starts after that.</p>
  `}<p class="note">Not happy with the pilot? You get the $99 back. See the <a href="/pdf-repair/refunds">refund policy</a>.</p>
</div></section>

<section class="tint" id="how"><div class="wrap">
  <div class="sec-head"><h2>How a job runs</h2></div>
  <div class="prose"><ol>
    <li><strong>You send the PDFs,</strong> or a link to the page that lists them. We reply with the page count and the exact price.</li>
    <li><strong>You pay</strong> through a payment link we email you${USD_OPEN ? "" : " once payments in US dollars open"}.</li>
    <li><strong>Software does the first pass.</strong> It reads scanned pages, adds tags and repairs fonts.</li>
    <li><strong>A person checks</strong> the headings, tables, scanned text and picture descriptions.</li>
    <li><strong>You get the repaired files and a report</strong> that shows what each file had before and after. If you find a mistake, we fix it free.</li>
  </ol></div>
</div></section>

<section id="web-companies"><div class="wrap">
  <div class="sec-head"><h2>For web companies</h2><p>You build websites for towns, schools or districts, and their PDFs need work too. We do that part for you.</p></div>
  <div class="prose"><ul>
    <li><strong>You keep the client.</strong> We deal only with you, and we do not contact your clients.</li>
    <li><strong>You set your own price.</strong> You pay us $3 a text page and $6 a scanned page. What you charge is up to you.</li>
    <li><strong>It goes out under your name.</strong> The report that comes with the files does not mention Belvoid.</li>
    <li><strong>Start small.</strong> Send one public PDF for a free test, then try a $99 pilot of up to 40 pages.</li>
  </ul></div>
</div></section>

<section class="tint" id="guides"><div class="wrap">
  <div class="sec-head"><h2>Free guides</h2><p>Plain steps and text to copy, for towns, schools and the people who run their websites.</p></div>
  <div class="trades">${GUIDES.map((g) => `<a href="/pdf-repair/${g.key}">${g.name}</a>`).join("")}</div>
</div></section>

<section id="questions"><div class="wrap narrow">
  <div class="sec-head"><h2>Questions</h2></div>
  <div>
    ${faq}
  </div>
</div></section>`, { faq: FAQ });

  const terms = docPage(P.terms, {
    eyebrow: "PDF repair", heading: "Terms and conditions",
    intro: "These terms cover Belvoid's PDF repair service. By paying for a job or sending files for the free test, you agree to them.",
    toc: [["who", "Who you deal with"], ["service", "What you get"], ["price", "Prices and payment"], ["files", "Your files"], ["promise", "What we don't promise"], ["changes", "Corrections and refunds"], ["liability", "Limits of liability"], ["general", "General"]],
    content: `
<h2 id="who">Who you deal with</h2>
<p>The service is run by ${OPERATOR.name}, a sole proprietor in India who trades as Belvoid ("we"). Contact details are on the <a href="/pdf-repair/contact">contact page</a>. "You" means the person or organization ordering the work. You must be 18 or older and allowed to order for your organization.</p>
<h2 id="service">What you get</h2>
<p>We repair the PDFs you send so that screen readers can use them. That includes reading scanned pages, adding tags for headings, lists, tables and pictures, describing pictures, and repairing fonts where possible. A person checks each paid file. You receive the repaired PDFs and a report.</p>
<p>We don't change the meaning of a document, remove passwords, or edit locked files. If a file can't be repaired, we tell you and don't charge for its pages.</p>
<h2 id="price">Prices and payment</h2>
<p>Current prices are on the <a href="/pdf-repair#prices">PDF repair page</a>. We confirm the page count, total price and delivery date by email before you pay, and that email is the order. Payment is in advance, in US dollars, through a Razorpay payment link. Each payment is one-time. There is no subscription. Your bank may add its own fees.</p>
<h2 id="files">Your files</h2>
<p>You keep all rights in your documents, including the repaired versions. You confirm that you're allowed to send them to us. Please send only documents that are public or meant to be published. Don't send files with private personal, medical or financial information. The <a href="/pdf-repair/privacy">privacy policy</a> explains how files are handled and deleted.</p>
<h2 id="promise">What we don't promise</h2>
<p>We don't promise that a file, a website or an organization meets any law, including the Americans with Disabilities Act, and our reports are not legal advice. We check each file with the veraPDF tool and by hand, but no check finds every problem, and screen readers differ.</p>
<h2 id="changes">Corrections and refunds</h2>
<p>If you find a mistake in our work, tell us within 14 days of delivery and we fix it free. The <a href="/pdf-repair/refunds">refund and cancellation policy</a> and the <a href="/pdf-repair/delivery">delivery policy</a> are part of these terms.</p>
<h2 id="liability">Limits of liability</h2>
<p>To the extent the law allows, neither side is liable for indirect or consequential loss, and our total liability for a job is limited to what you paid for it. These limits don't apply where the law doesn't allow them. Keep your original files.</p>
<h2 id="general">General</h2>
<p>These terms are governed by the laws of India. The version on this page when you order is the one that applies to that order. Questions: ${mail("PDF repair terms")}.</p>`
  });

  const privacy = docPage(P.privacy, {
    eyebrow: "PDF repair", heading: "Privacy policy",
    intro: "This policy covers the PDF repair service. Belvoid Guard for Jira has its own <a href=\"/privacy\">privacy policy</a>.",
    toc: [["collect", "What we collect"], ["use", "How we use it"], ["share", "Who else processes it"], ["keep", "How long we keep it"], ["rights", "Your choices"], ["site", "This website"]],
    content: `
<h2 id="collect">What we collect</h2>
<ul>
  <li><strong>Contact details:</strong> your name, work email, organization, and what you write to us.</li>
  <li><strong>Your PDFs:</strong> the files you send, any text and pictures in them, and the repaired versions.</li>
  <li><strong>Order records:</strong> page counts, prices, dates and payment status. Card details are entered on Razorpay's page. We never see or store your full card number.</li>
</ul>
<h2 id="use">How we use it</h2>
<p>We use this information to quote, do the work, deliver it, answer you, and keep the records that tax and accounting law requires. We don't sell it, use it for advertising, or publish your files. We don't name you as a customer unless you agree in writing.</p>
<h2 id="share">Who else processes it</h2>
<ul>
  <li><strong>Razorpay</strong> processes payments and refunds.</li>
  <li><strong>Our email and file storage providers</strong> carry messages and files.</li>
  <li><strong>Cloud computing and AI providers</strong> may process a file during the first pass, for example to read a page or draft a picture description. If you don't want AI used on your files, tell us before we start.</li>
</ul>
<p>We may also share information when the law requires it. We work from India, and these providers may process data in India, the United States or other countries.</p>
<h2 id="keep">How long we keep it</h2>
<p>We delete your PDFs and our working copies within 30 days after delivery, so that we can fix anything you flag. Ask us to delete them sooner and we will. Emails and order records are kept as long as tax and accounting law requires.</p>
<h2 id="rights">Your choices</h2>
<p>You can ask to see, correct or delete the information we hold about you. Write to ${mail("PDF repair privacy")} and we reply within 30 days. ${OPERATOR.name} handles privacy questions and complaints.</p>
<h2 id="site">This website</h2>
<p>These pages load Google Tag Manager, which can set cookies, only if you allow it. <a href="/privacy#cookies">See what it does and change your choice</a>. We also count page visits and clicks on buy, email and phone links as daily totals, without cookies and without keeping anything that identifies you. <a href="/privacy#website">How the count works</a>. The <a href="/pdf-repair/checker">free PDF checker</a> reads files inside your browser and doesn't send them to us. Our hosting provider, Vercel, keeps standard server logs, which include IP addresses, to run and protect the site.</p>`
  });

  const refunds = docPage(P.refunds, {
    eyebrow: "PDF repair", heading: "Refund and cancellation policy",
    intro: "If the pilot isn't right for you, you get your money back.",
    toc: [["pilot", "Pilot"], ["other", "Other jobs"], ["cancel", "Cancelling"], ["how", "How refunds are paid"]],
    content: `
<h2 id="pilot">Pilot ($99)</h2>
<p>If you're not happy with the pilot files for any reason, email us within 14 days of delivery and we refund the full $99.</p>
<h2 id="other">Other jobs</h2>
<ul>
  <li>If a file has a mistake, tell us within 14 days of delivery. We fix it free. If we can't fix it, we refund the pages affected.</li>
  <li>If we find that a file can't be repaired, we refund its pages.</li>
  <li>If we miss the agreed delivery date, you can cancel the files we haven't delivered and get a refund for them.</li>
</ul>
<h2 id="cancel">Cancelling</h2>
<p>Cancel before we start work and you get a full refund. If work has started, you pay only for the pages already finished, and we refund the rest. For the pilot, the full refund above still applies. Nothing renews by itself, so there is no subscription to cancel.</p>
<h2 id="how">How refunds are paid</h2>
<p>Email ${mail("PDF repair refund")} with your order date and the reason. We reply within 2 business days. Approved refunds are sent within 3 business days to the card or account you paid with, through Razorpay. Your bank can then take about 5 to 10 business days to show it. The amount in your own currency can differ slightly if exchange rates changed.</p>`
  });

  const delivery = docPage(P.delivery, {
    eyebrow: "PDF repair", heading: "Shipping and delivery policy",
    intro: "This is a digital service. We deliver files online and never ship anything, so there are no shipping charges.",
    toc: [["how", "How files arrive"], ["when", "Delivery times"], ["problems", "If something goes wrong"]],
    content: `
<h2 id="how">How files arrive</h2>
<p>We email the repaired PDFs and the report to the address you ordered from. If they are too large for email, we send a private download link.</p>
<h2 id="when">Delivery times</h2>
<div class="table-wrap fit"><table>
  <thead><tr><th scope="col">Work</th><th scope="col">Delivered within</th></tr></thead>
  <tbody>
    <tr><td>Free test</td><td>3 business days after we receive the file</td></tr>
    <tr><td>Pilot, up to 40 pages</td><td>5 business days after payment and files</td></tr>
    <tr><td>Larger jobs</td><td>The date we agree by email before you pay</td></tr>
  </tbody>
</table></div>
<p>Business days are Monday to Friday, except public holidays in India. If we expect a delay, we email you before the date passes.</p>
<h2 id="problems">If something goes wrong</h2>
<p>If your files haven't arrived on time, check your spam folder, then write to ${mail("PDF repair delivery")}. We send them again at no cost. If we miss the agreed date, the <a href="/pdf-repair/refunds#other">refund policy</a> applies.</p>`
  });

  const contact = docPage(P.contact, {
    eyebrow: "PDF repair", heading: "About and contact",
    intro: "Belvoid is a small independent business in India. We make software and repair public documents so more people can read them.",
    toc: [["contact", "Contact"], ["about", "Who we are"]],
    content: `
<h2 id="contact">Contact</h2>
<div class="table-wrap fit"><table>
  <tbody>
    <tr><td>Email</td><td>${mail("PDF repair")}</td></tr>
    <tr><td>Phone</td><td><a href="tel:${OPERATOR.phone.replace(/\s/g, "")}">${OPERATOR.phone}</a></td></tr>
    <tr><td>Hours</td><td>Monday to Friday, 10:00 to 19:00 India Standard Time (UTC+5:30)</td></tr>
    <tr><td>Business</td><td>Belvoid, run by ${OPERATOR.name}, sole proprietor</td></tr>${OPERATOR.address ? `\n    <tr><td>Address</td><td>${OPERATOR.address}</td></tr>` : ""}
  </tbody>
</table></div>
<p>We reply to emails within 2 business days. Email is the fastest way to reach us from the United States.</p>
<h2 id="about">Who we are</h2>
<p>${OPERATOR.name} runs Belvoid and is responsible for the PDF repair service. <a href="/">See everything Belvoid makes</a>.</p>
<p>We don't claim any government approval or accessibility certification. You can judge the work from the <a href="/pdf-repair#sample">sample files</a> or a free test on your own PDF.</p>`
  });

  const checker = layout(P.checker, `
<section class="hero ck-hero"><div class="wrap">
  <div class="hero-yantra ck-yantra">${yantra}</div>
  <h1>What does a screen reader miss in your PDF?</h1>
  <p class="lead">Choose a PDF and see in a few seconds. It is free, there is no sign-up, and your file never leaves your browser.</p>
  <div class="ck-drop" id="ck-drop">
    <label class="btn btn-solid" for="ck-file">Choose PDFs</label>
    <input type="file" id="ck-file" accept="application/pdf,.pdf" multiple aria-describedby="ck-hint">
    <p id="ck-hint">or drop them here. Up to 25 files at once.</p>
    <button type="button" class="ck-link" id="ck-sample">No file ready? Check our sample notice</button>
  </div>
  <p class="note" id="ck-status" role="status"></p>
  <p class="note" id="ck-page" aria-hidden="true"></p>
  <noscript><p class="note">The checker needs JavaScript. You can also <a href="mailto:${MAIL}?subject=${encodeURIComponent("Free PDF test")}">email us a PDF</a>.</p></noscript>
</div></section>

<div class="wrap narrow ck-results">
  <div id="ck-out"></div>
  <div class="ck-next" id="ck-next" hidden></div>
</div>

<section class="tint" id="checks"><div class="wrap">
  <div class="sec-head"><h2>What it checks</h2></div>
  <div class="table-wrap fit"><table>
    <thead><tr><th scope="col">Check</th><th scope="col">Why it matters</th></tr></thead>
    <tbody>
      <tr><td>Readable text</td><td>A scanned page is a photo. Without text behind it, a screen reader is silent.</td></tr>
      <tr><td>Structure</td><td>Tags say what is a heading, a list or a table, and in which order to read.</td></tr>
      <tr><td>Headings</td><td>People jump from heading to heading instead of listening to every page.</td></tr>
      <tr><td>Tables</td><td>With header cells, a number is read together with its row or column name.</td></tr>
      <tr><td>Pictures</td><td>A chart or a map needs a description in words.</td></tr>
      <tr><td>Form fields</td><td>Each box needs a label that says what to type.</td></tr>
      <tr><td>Language and title</td><td>They set the right voice and tell people which file they opened.</td></tr>
    </tbody>
  </table></div>
</div></section>

<section id="guides"><div class="wrap">
  <div class="sec-head"><h2>What to do next</h2></div>
  <div class="trades">${GUIDES.map((g) => `<a href="/pdf-repair/${g.key}">${g.name}</a>`).join("")}</div>
</div></section>

<section class="tint" id="questions"><div class="wrap narrow">
  <div class="sec-head"><h2>Questions</h2></div>
  <div>
    ${CHECKER_FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ")}
  </div>
</div></section>`, { faq: CHECKER_FAQ });

  const guides = Object.fromEntries(GUIDES.map((g) => [`pdf-repair/${g.key}.html`, docPage(P[g.key], { eyebrow: "PDF repair guide", heading: g.heading, intro: g.intro, toc: g.toc, content: g.content })]));
  return { ...guides, "pdf-repair/checker.html": checker, "pdf-repair/index.html": index, "pdf-repair/terms.html": terms, "pdf-repair/privacy.html": privacy, "pdf-repair/refunds.html": refunds, "pdf-repair/delivery.html": delivery, "pdf-repair/contact.html": contact };
}
