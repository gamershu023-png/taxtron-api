// belvoid.com/dpdp: the DPDP Pack shop, one page per kind of business, and its policies.
// Built into guard/ by scripts/build-guard.mjs. Prices come from api/_lib/dpdp-plans.js, facts from dpdp-content.js.
import { TRADES, ITEMS, SHARES, START_DATE, LAW_CHECKED } from "../api/_lib/dpdp-content.js";
import { DOC_LIST } from "../api/_lib/dpdp-pack.js";
import { PLANS, REFUND_DAYS, LICENCE_DAYS } from "../api/_lib/dpdp-plans.js";
import { GUIDES } from "./dpdp-guides.mjs";
import { OPERATOR } from "./pdf-repair-pages.mjs";
import { productHero, sellerNote } from "./site-products.mjs";

const MAIL = "bliss@belvoid.com";
const mail = (subject) => `<a href="mailto:${MAIL}?subject=${encodeURIComponent(subject)}">${MAIL}</a>`;
const N = DOC_LIST.length, ONE = PLANS.single.price, MANY = PLANS.adviser.price;
const aTrade = (t) => (/^O/.test(t.en) ? "an " : "a ") + (/^CA/.test(t.en) ? t.en : t.en.charAt(0).toLowerCase() + t.en.slice(1));
const page = (key, path, name, title, description, extra = {}) => ({ key: "dpdp-" + key, file: `dpdp/${key}.html`, path, name, title: `${title} | Belvoid`, description, brand: "dpdp", updated: LAW_CHECKED, lastmod: "2026-12-23", ...extra });

export const DPDP_PAGES = [
  page("index", "/dpdp", "DPDP Pack", "DPDP notice and consent form, English and Hindi", `Make a DPDP privacy notice for your shop, clinic, coaching centre or gym, free. The full pack of ${N} ready-to-print papers in English and Hindi is ${ONE}, once.`, { module: "/guard/dpdp/app.js" }),
  page("hindi", "/dpdp/hindi", "हिन्दी", "DPDP क़ानून: छोटे व्यवसाय के लिए सूचना और अनुमति पत्र", `अपनी दुकान, क्लिनिक, कोचिंग या जिम के लिए DPDP सूचना मुफ़्त बनाएँ। हिन्दी और अंग्रेज़ी में ${N} तैयार काग़ज़ ${ONE} में, एक बार भुगतान।`, { lang: "hi" }),
  ...TRADES.map((t) => page(t.slug, `/dpdp/${t.slug}`, t.en, `DPDP notice for ${aTrade(t)}`, `What the DPDP Act asks of ${aTrade(t)}, what to watch for, and a free notice to print. Notice, consent form and ${N - 2} more papers for ${ONE}.`, { trade: t })),
  ...GUIDES.map((g) => page(g.key, `/dpdp/${g.key}`, g.name, g.title, g.description, { lang: g.lang || "en" })),
  page("terms", "/dpdp/terms", "Terms, refunds and delivery", "DPDP Pack terms, refunds and delivery", `Terms for the DPDP Pack: what you get, instant online delivery, ${REFUND_DAYS}-day refund, and what the papers do not promise.`),
  page("privacy", "/dpdp/privacy", "Privacy", "DPDP Pack privacy notice", "What the DPDP Pack does with your answers and payment. Your answers are not stored on our server.")
];

const FAQ = [
  ["Does this law apply to a small business?", "Yes, if you keep people's details on a phone, a computer or an app, or you copy them there from paper. The Act has no general exemption for small businesses. The government can exempt some kinds of business by notification, so check for news before May 2027."],
  ["When does it start?", `The Rules were published in November 2025. The duties about notices, consent, security, lost data and people's rights start on ${START_DATE.en}.`],
  ["What are the penalties?", "The Data Protection Board can fine up to ₹250 crore for poor security that leads to a data breach, and up to ₹200 crore for not reporting a breach or for breaking the rules on children's data. These are the highest amounts. The Board has to look at how serious the case is."],
  ["Will this make my business compliant?", "No paper can do that by itself. The pack gives you the notices, forms and steps. You have to use them and keep your promises. It isn't legal advice, so ask a lawyer if your case is large or unusual."],
  ["Which languages do I get?", "The notice, permission form, messages, staff promise and signs come in English and Hindi. The other papers are for your own use and are in English. The law lets a customer ask for the notice in any of the 22 languages in the Eighth Schedule, and you would need a translation for those."],
  ["Can I edit the papers?", "Yes. Change your answers and make them again as often as you like for a year, or download the editable file and change it in Microsoft Word."],
  ["Do you give a GST invoice?", "Belvoid isn't registered for GST, so no GST is added and there is no GST invoice. Razorpay emails a payment receipt if you give it your email address."]
];

const tool = () => {
  const check = (name, id, en, hi) => `<label><input type="checkbox" name="${name}" value="${id}"><span>${en} <span class="hi" lang="hi">${hi}</span></span></label>`;
  const text = (name, en, hi, attrs = "") => `<div><label class="lab" for="f-${name}">${en} <span class="hi" lang="hi">${hi}</span></label><input id="f-${name}" name="${name}" type="text" ${attrs}></div>`;
  const data = Object.fromEntries(TRADES.map(({ id, items, shares, children, cctv }) => [id, { items, shares, children, cctv }]));
  return `
<section id="make"><div class="wrap">
  <div class="sec-head"><h2>Make your notice</h2><p class="lead">Fill this in once. Every paper uses the same answers.</p></div>
  <div class="maker">
    <form id="maker" novalidate>
      <div id="clients" hidden><label class="lab" for="client">Your clients, saved on this device</label>
        <select id="client"></select></div>
      <div><label class="lab" for="f-trade">Your business <span class="hi" lang="hi">आपका व्यवसाय</span></label>
        <select id="f-trade" name="trade">${TRADES.map((t) => `<option value="${t.id}">${t.en}</option>`).join("")}</select></div>
      ${text("name", "Business name", "व्यवसाय का नाम", 'autocomplete="organization" maxlength="90"')}
      ${text("address", "Address", "पता", 'autocomplete="street-address" maxlength="200"')}
      <div class="pair">
        ${text("person", "Who answers questions", "संपर्क व्यक्ति", 'autocomplete="name" maxlength="70"')}
        ${text("phone", "Their phone number", "फ़ोन नंबर", 'autocomplete="tel" inputmode="tel" maxlength="20"')}
      </div>
      <div class="pair">
        ${text("email", "Email, if you use one", "ईमेल", 'autocomplete="email" inputmode="email" maxlength="100"')}
        ${text("website", "Website, if you have one", "वेबसाइट", 'inputmode="url" maxlength="120"')}
      </div>
      <fieldset class="opts" id="items"><legend>What do you collect? <span class="hi" lang="hi">आप क्या जानकारी लेते हैं?</span></legend>
        <div id="items-main">${Object.entries(ITEMS).map(([id, i]) => check("items", id, i.en, i.hi)).join("")}</div>
        <details><summary>More kinds of information</summary><div id="items-more"></div></details>
      </fieldset>
      <fieldset class="opts"><legend>Who else gets it? <span class="hi" lang="hi">यह और किसे मिलती है?</span></legend>
        ${Object.entries(SHARES).map(([id, s]) => check("shares", id, s.en.charAt(0).toUpperCase() + s.en.slice(1), s.hi)).join("")}
      </fieldset>
      <fieldset class="opts"><legend>Also true for you? <span class="hi" lang="hi">क्या यह भी लागू है?</span></legend>
        <label><input type="checkbox" name="children"><span>Some of them are under 18 <span class="hi" lang="hi">कुछ लोग 18 साल से छोटे हैं</span></span></label>
        <label><input type="checkbox" name="cctv"><span>We have CCTV cameras <span class="hi" lang="hi">हमारे यहाँ CCTV है</span></span></label>
        <label><input type="checkbox" name="offers" checked><span>We send offers or news <span class="hi" lang="hi">हम ऑफ़र भेजते हैं</span></span></label>
      </fieldset>
      <div><button class="btn btn-solid" type="submit">Make my papers</button></div>
    </form>
    <div class="view">
      <label class="lab" for="doc">Your paper</label>
      <select id="doc"><option>Your notice appears here</option></select>
      <div class="paper"><iframe id="paper" class="blank" title="Preview of your paper" srcdoc="&lt;body style='font:16px sans-serif;color:#475467;padding:28px'&gt;Fill in the form and press Make my papers.&lt;/body&gt;"></iframe></div>
      <p class="msgline" id="msg" role="status"></p>
      <div class="cta">
        <button class="btn btn-line" type="button" id="print">Print or save as PDF</button>
        <button class="btn btn-line" type="button" id="print-all" data-paid hidden>Print all</button>
        <button class="btn btn-line" type="button" id="word" data-paid hidden>Download for Word</button>
        <button class="btn btn-solid" type="button" data-buy="single" data-free>Get all ${N} papers, ${ONE}</button>
      </div>
    </div>
  </div>
  <script type="application/json" id="trades-data">${JSON.stringify(data)}</script>
</div></section>`;
};

const docList = () => `<ul class="docs">${DOC_LIST.map((d) => `<li>${d.title}${d.free ? " <b>Free</b>" : ""}${d.id === "cctv" ? " (if you have cameras)" : ""}</li>`).join("")}</ul>`;
const tradeLinks = (skip) => `<div class="trades">${TRADES.filter((t) => t.id !== skip).map((t) => `<a href="/dpdp/${t.slug}">${t.en}</a>`).join("")}</div>`;

export function dpdpPages({ layout, docPage, yantra }) {
  const P = Object.fromEntries(DPDP_PAGES.map((p) => [p.key.slice(5), p]));
  const faq = FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ");
  const out = {};

  out["dpdp/index.html"] = layout(P.index, `
${productHero("dpdp", {
  heading: "DPDP papers for your business, ready to print.",
  lead: "India's data protection law asks you to tell customers what you do with their details, and to get their permission. Answer a few questions and get the notice, forms and messages with your name on them, in English and Hindi.",
  cta: '<a class="btn btn-solid" href="#make">Make a free notice</a><a class="btn btn-line" href="#price">See the full pack</a>',
  note: `The main duties start on ${START_DATE.en}. No account needed. <a href="/dpdp/hindi" lang="hi">हिन्दी में पढ़ें</a>`
})}
${tool()}
<section class="tint" id="papers"><div class="wrap">
  <div class="sec-head"><h2>What is in the pack</h2><p class="lead">Each paper is filled in from your answers.</p></div>
  ${docList()}
</div></section>
<section id="price"><div class="wrap">
  <div class="sec-head"><h2>Price</h2><p class="lead">Pay once. Nothing renews. UPI, cards and net banking work.</p></div>
  <div class="plans">
    <div class="card price featured"><h3>One business</h3><p class="amount">${ONE}</p><p class="per">once, for one business</p>
      <ul><li>All ${N} papers, in your business's name</li><li>Change and print again for a year</li><li>An editable copy for Word</li><li>Full refund within ${REFUND_DAYS} days</li></ul>
      <p></p><button class="btn btn-solid" type="button" data-buy="single">Buy for ${ONE}</button></div>
    <div class="card price"><h3>For CAs and advisers</h3><p class="amount">${MANY}</p><p class="per">once, for up to ${PLANS.adviser.businesses} client businesses</p>
      <ul><li>The same papers for each client</li><li>Your client list stays saved on your device</li><li>Set your own price for your clients</li><li>No Belvoid name on the papers</li><li>Full refund within ${REFUND_DAYS} days</li></ul>
      <p></p><button class="btn btn-line" type="button" data-buy="adviser">Buy for ${MANY}</button></div>
  </div>
  <div class="again"><details><summary>Already paid? Get my pack again</summary>
    <form id="again"><div><label class="lab" for="again-id">Payment ID</label><input id="again-id" name="paymentId" placeholder="pay_" autocomplete="off"></div>
    <div><label class="lab" for="again-contact">Phone or email you paid with</label><input id="again-contact" name="contact"></div><button class="btn btn-solid" type="submit">Open my pack</button></form>
    <p class="note" id="paid-id" hidden></p>
    <p class="msgline" id="again-msg" role="status"></p></details></div>
  ${sellerNote(OPERATOR)}
</div></section>
<section class="tint" id="trades"><div class="wrap">
  <div class="sec-head"><h2>Read what applies to you</h2></div>
  ${tradeLinks()}
  <h3 style="margin-top:36px">Free text to copy</h3>
  <div class="trades">${GUIDES.map((g) => `<a href="/dpdp/${g.key}"${g.lang ? ` lang="${g.lang}"` : ""}>${g.name}</a>`).join("")}</div>
</div></section>
<section id="questions"><div class="wrap narrow">
  <div class="sec-head"><h2>Questions</h2></div>
  <div>
    ${faq}
  </div>
</div></section>`, { faq: FAQ });

  for (const t of TRADES) {
    const low = t.people.en;
    out[`dpdp/${t.slug}.html`] = docPage(P[t.slug], {
      eyebrow: "DPDP Pack", heading: t.en, intro: `What India's data protection law asks of you, in plain words. The main duties start on ${START_DATE.en}.`,
      toc: [["notice", "Your notice"], ["watch", "Watch out for"], ["do", "What to do"], ["others", "Other businesses"]],
      content: `
<h2 id="notice">What your notice should say</h2>
<p>Before you ask ${low} for permission to use their details, give them a separate notice in plain language. It lists each thing you collect, why you need it, how to take permission back, how to use their rights, and how to complain to the Data Protection Board. A business like yours often collects these:</p>
<div class="table-wrap fit"><table><thead><tr><th scope="col">What</th><th scope="col">Why</th><th scope="col">हिन्दी</th></tr></thead><tbody>${t.items.map((id) => `<tr><td>${ITEMS[id].en}</td><td>${ITEMS[id].why.en}</td><td lang="hi">${ITEMS[id].hi}</td></tr>`).join("")}</tbody></table></div>
<p>If you don't need something in this list, stop collecting it. You can't lose what you don't have.</p>
<p><a class="btn btn-solid" href="/dpdp?trade=${t.id}#make">Make this notice free</a></p>
<h2 id="watch">Watch out for</h2>
${t.watch.map(([h, p]) => `<h3>${h.replace(/\.$/, "")}</h3><p>${p}</p>`).join("\n")}
<h2 id="do">What to do before ${START_DATE.en}</h2>
<ol>
<li>Put up a notice where ${low} give you their details.</li>
<li>Add a permission form to your admission, registration or booking form. Leave the boxes for offers and photos empty.</li>
${t.id === "clinic" ? "<li>For patients under 18, the Rules let a clinic use the details it needs to protect the child's health without this step. For anything else, such as photos or offers, get a parent's permission first.</li>\n" : t.children ? "<li>For anyone under 18, get a parent's or guardian's permission, and note how you checked that they are an adult.</li>\n" : ""}<li>Tell the people already in your records what you hold and how to say stop.</li>
<li>Decide who answers requests. You must answer complaints within 90 days.</li>
<li>If an adult with a disability has a lawful guardian, the guardian gives the permission.</li>
<li>Agree what your staff do if a phone is lost or a file goes to the wrong person. You must tell the affected people and the Board without delay, and send the Board full details within 72 hours.</li>
</ol>
<p>The <a href="/dpdp#papers">DPDP Pack</a> has a paper for each of these steps, with your name filled in, in English and Hindi where ${low} will read it. It costs ${ONE}, once.</p>
<p class="note">This page explains the law in general and isn't legal advice. Checked against the Act and the 2025 Rules on ${LAW_CHECKED}.</p>
<h2 id="others">Other businesses</h2>
${tradeLinks(t.id)}`
    });
  }

  for (const g of GUIDES) out[`dpdp/${g.key}.html`] = docPage(P[g.key], { eyebrow: "DPDP Pack", heading: g.heading, intro: g.intro, toc: g.toc, content: g.content });

  out["dpdp/hindi.html"] = docPage(P.hindi, {
    eyebrow: "DPDP Pack", heading: "छोटे व्यवसाय के लिए DPDP के तैयार काग़ज़", intro: `भारत के डेटा संरक्षण क़ानून के मुख्य नियम ${START_DATE.hi} से लागू होंगे। ग्राहक की जानकारी लेने वाले हर छोटे व्यवसाय को इसके लिए तैयार होना है।`,
    toc: [["what", "क़ानून क्या कहता है"], ["pack", "पैक में क्या है"], ["how", "कैसे बनाएँ"], ["note", "ध्यान रखें"]],
    content: `
<h2 id="what">क़ानून क्या कहता है</h2>
<ul>
<li>ग्राहक को सरल भाषा में बताएँ कि आप क्या जानकारी लेते हैं और क्यों।</li>
<li>जहाँ ज़रूरी हो, उनकी साफ़ अनुमति लें। ऑफ़र के लिए अनुमति अलग से लें।</li>
<li>18 साल से कम उम्र के बच्चे की जानकारी के लिए माता-पिता या अभिभावक की अनुमति लें।</li>
<li>ग्राहक अपनी जानकारी देखने, ठीक कराने या मिटाने को कह सकता है। शिकायत का जवाब 90 दिन के भीतर दें।</li>
<li>जानकारी चोरी या लीक हो जाए तो प्रभावित लोगों और डेटा संरक्षण बोर्ड को बिना देरी बताएँ। पूरी रिपोर्ट 72 घंटे में दें।</li>
</ul>
<p>जानकारी मोबाइल, कंप्यूटर या ऐप में रखी हो, या काग़ज़ से उनमें डाली गई हो, तो यह क़ानून लागू होता है।</p>
<h2 id="pack">पैक में क्या है</h2>
<p>दीवार या काउंटर के लिए सूचना, अनुमति पत्र, WhatsApp मैसेज, शिकायत रजिस्टर, कर्मचारी का वचन, जानकारी लीक होने पर क्या करें, CCTV का बोर्ड और बाक़ी काग़ज़। कुल ${N}, आपके व्यवसाय के नाम के साथ। ग्राहक और कर्मचारी जो पढ़ते हैं, वह हिन्दी और अंग्रेज़ी दोनों में है। आपके अपने काम के काग़ज़ अंग्रेज़ी में हैं।</p>
<h2 id="how">कैसे बनाएँ</h2>
<ol><li>अपना व्यवसाय चुनें और नाम, पता और फ़ोन नंबर लिखें।</li><li>आप जो जानकारी लेते हैं, उस पर निशान लगाएँ।</li><li>अंग्रेज़ी सूचना मुफ़्त छापें। हिन्दी सूचना और बाक़ी सभी काग़ज़ ${ONE} में लें। एक बार भुगतान, ${REFUND_DAYS} दिन में पूरा पैसा वापस।</li></ol>
<p><a class="btn btn-solid" href="/dpdp#make">सूचना बनाएँ</a></p>
<h2 id="note">ध्यान रखें</h2>
<p>ये काग़ज़ क़ानूनी सलाह नहीं हैं। इन्हें रखना काफ़ी नहीं है, इनमें लिखी बातों पर चलना भी ज़रूरी है। आपका काम बड़ा या अलग तरह का हो तो वकील से पूछें।</p>
<p>सवाल हों तो ${mail("DPDP Pack")} पर लिखें।</p>`
  });

  out["dpdp/terms.html"] = docPage(P.terms, {
    eyebrow: "DPDP Pack", heading: "Terms, refunds and delivery", intro: "By buying the DPDP Pack you agree to these terms.",
    toc: [["who", "Who you deal with"], ["get", "What you get"], ["delivery", "Delivery"], ["refunds", "Refunds and cancellation"], ["promise", "What we don't promise"], ["general", "General"], ["contact", "Contact"]],
    content: `
<h2 id="who">Who you deal with</h2>
<p>The DPDP Pack is sold by ${OPERATOR.name}, a sole proprietor in India who trades as Belvoid ("we"). You must be 18 or older and allowed to buy for the business.</p>
<h2 id="get">What you get</h2>
<p>You get the papers listed on the <a href="/dpdp#papers">DPDP Pack page</a>, filled in with your answers. You can change your answers and make the papers again for ${LICENCE_DAYS} days after you pay. Papers you have printed or downloaded are yours to keep using.</p>
<p>The ${ONE} pack is for one business, including its branches. The ${MANY} pack is for up to ${PLANS.adviser.businesses} client businesses of one adviser. You may edit the papers and charge your own clients. You may not resell the pack itself or publish the paid papers as templates.</p>
<p>Prices are in Indian rupees and are one-time. No GST is added because we aren't registered for GST.</p>
<h2 id="delivery">Delivery</h2>
<p>This is a digital product. It opens on the same page as soon as Razorpay confirms the payment, usually within a minute. Nothing is shipped. If it does not open, use Get my pack again with your payment ID, or email us the phone number you paid with and we will fix it within 2 business days.</p>
<h2 id="refunds">Refunds and cancellation</h2>
<p>If you don't want the pack for any reason, email ${mail("DPDP Pack refund")} within ${REFUND_DAYS} days of paying, with your payment ID. We refund the full amount to the way you paid. We send the refund within 3 business days, and your bank may take 5 to 10 business days to show it. Please stop using the paid papers after a refund.</p>
<h2 id="promise">What we don't promise</h2>
<p>The papers are templates. They are not legal advice, we are not lawyers, and we don't promise that using them makes your business meet any law. You are responsible for checking that what they say is true for you. We checked them against the Act and the 2025 Rules on ${LAW_CHECKED}, and the law can change after that.</p>
<p>To the extent the law allows, our total liability for a pack is limited to what you paid for it.</p>
<h2 id="general">General</h2>
<p>These terms are governed by the laws of India. The version on this page when you pay is the one that applies.</p>
<h2 id="contact">Contact</h2>
<p>${OPERATOR.name}, Belvoid<br>${OPERATOR.address}<br>${mail("DPDP Pack")}<br><a href="tel:${OPERATOR.phone.replace(/\s/g, "")}">${OPERATOR.phone}</a>, Monday to Friday, 10:00 to 19:00</p>`
  });

  out["dpdp/privacy.html"] = docPage(P.privacy, {
    eyebrow: "DPDP Pack", heading: "Privacy notice", intro: "What we do with your information when you use the DPDP Pack.",
    toc: [["answers", "Your answers"], ["payment", "Payment"], ["server", "Server records"], ["rights", "Your rights"]],
    content: `
<h2 id="answers">Your answers</h2>
<p>The business name, address, contact person, phone, email, website and choices you type are sent to our server to make the papers. The server sends the papers back and does not store or log your answers. Your browser keeps a copy on your own device so that you don't have to type them again. Clearing this site's data in your browser removes it.</p>
<h2 id="payment">Payment</h2>
<p>Razorpay takes the payment and receives your phone number, email and payment details. The payment window is filled in with the phone and email from the form, and you can change them. We can see your phone number, email, the amount and the payment status in Razorpay. We use them to open your pack, give refunds and keep accounts. We never see your full card number. We keep payment records for as long as tax law asks.</p>
<h2 id="server">Server records</h2>
<p>Our hosting provider, Vercel, keeps standard server logs, which include IP addresses. To stop abuse we also count requests, using a scrambled form of the IP address, in a Google Firebase database. These pages load Google Tag Manager, which can set cookies, only if you allow it. <a href="/privacy#cookies">See what it does and change your choice</a>. We also count page visits and clicks on buy, email and phone links as daily totals, without cookies and without keeping anything that identifies you. <a href="/privacy#website">How the count works</a>. Razorpay's own script loads only when you press a buy button.</p>
<h2 id="rights">Your rights</h2>
<p>You can ask what information we hold about you, have it corrected or deleted, take back your permission, or name someone to act for you. Write to ${OPERATOR.name} at ${mail("DPDP Pack privacy")} or call ${OPERATOR.phone}. We answer within 30 days. If our answer does not satisfy you, you can complain to the Data Protection Board of India.</p>`
  });
  return out;
}
