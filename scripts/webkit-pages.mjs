// belvoid.com/website-kit: the Hindi "build your first website with AI" kit. Built into guard/ by scripts/build-guard.mjs.
// The free first lesson is here. The paid part is encrypted in api/_lib/webkit-content.js (see scripts/build-website-kit.mjs).
import { FACTS } from "../api/_lib/webkit-content.js";
import { KIT, REFUND_DAYS } from "../api/_lib/webkit-plans.js";
import { OPERATOR } from "./pdf-repair-pages.mjs";
import { productHero, sellerNote } from "./site-products.mjs";

const MAIL = "bliss@belvoid.com", UPDATED = "24 December 2026", PRICE = KIT.price;
const mail = (subject, text = MAIL) => `<a href="mailto:${MAIL}?subject=${encodeURIComponent(subject)}">${text}</a>`;
const page = (key, path, name, title, description, more) => ({ key: "kit-" + key, file: `website-kit/${key}.html`, path, name, title, description, brand: "kit", lang: "hi", updated: UPDATED, lastmod: "2026-12-24", ...more });

export const KIT_PAGES = [
  page("index", "/website-kit", "Website Kit", "AI से अपनी पहली वेबसाइट बनाएँ, हिन्दी में | Belvoid", `फ़ोन पर, मुफ़्त AI से अपनी वेबसाइट बनाना और online करना सीखें। पहला पाठ मुफ़्त। पूरी हिन्दी किट ${PRICE}, एक बार।`, { module: "/guard/website-kit/buy.js" }),
  page("first-page", "/website-kit/first-page", "मुफ़्त पहला पाठ", "AI से पहला वेब पेज बनाएँ: मुफ़्त पाठ | Belvoid", "अपना नाम और काम भरें, तैयार prompt कॉपी करें और मुफ़्त Gemini से अपना पहला वेब पेज बनवाएँ। कोडिंग या कंप्यूटर की ज़रूरत नहीं।", { module: "/guard/website-kit/first.js" }),
  page("terms", "/website-kit/terms", "Terms and refunds", "Terms, refunds and delivery | Belvoid Website Kit", `Terms for the Website Kit: what you get, instant online delivery, a full refund within ${REFUND_DAYS} days, and what the kit does not promise.`, { lang: "en" }),
  page("privacy", "/website-kit/privacy", "Privacy", "Privacy notice | Belvoid Website Kit", "What the Website Kit does with your answers, your photos and your payment. The pages you make never leave your browser.", { lang: "en" })
];

const N = FACTS.chapters + 1;
const FAQ = [
  ["क्या कंप्यूटर चाहिए?", "नहीं। सारे क़दम फ़ोन के ब्राउज़र के लिए लिखे हैं। कंप्यूटर हो तो कोड paste करना और आसान हो जाता है।"],
  ["क्या AI के लिए पैसे देने होंगे?", "नहीं। पाठ मुफ़्त Gemini या ChatGPT से पूरे हो जाते हैं। मुफ़्त AI की रोज़ की सीमा होती है, इसलिए कभी-कभी कुछ घंटे रुकना पड़ सकता है। अपना .in या .com नाम लेना चाहें तो उसके पैसे अलग हैं, और वह ज़रूरी नहीं है।"],
  ["यह वीडियो कोर्स है?", "नहीं। यह पढ़कर करने वाली किट है: छोटे पाठ, कॉपी करने वाले prompt और भरने वाले तैयार पेज। कोई live क्लास या certificate नहीं है।"],
  ["इससे कमाई होगी?", "इसका वादा हम नहीं करते। आप एक असली वेबसाइट बनाना और online करना सीखेंगे। उससे आगे क्या होगा, यह आपके काम पर है।"],
  ["यह किसने लिखी है?", "Belvoid ने, AI की मदद से। belvoid.com भी AI की मदद से बनी है। पहले पाठ और दुकान वाले prompt को हमने मुफ़्त Gemini पर चलाकर देखा है, और online करने के क़दम GitHub और Cloudflare की अपनी जानकारी से मिलाए हैं।"],
  ["पसंद न आए तो?", `${REFUND_DAYS} दिन के अंदर ईमेल करें, पूरा पैसा वापस। वजह बताना ज़रूरी नहीं।`],
  ["कितने समय तक खुलेगी?", "कोई आख़िरी तारीख़ नहीं है। पूरी किताब और अपने बनाए पेज आप डाउनलोड करके भी रख सकते हैं।"]
];
const RESTORE = `<details><summary>पहले से ख़रीदी है? किट फिर से खोलें</summary>
    <form id="again"><div><label class="lab" for="again-id">Payment ID</label><input id="again-id" name="paymentId" placeholder="pay_" autocomplete="off" required></div>
    <div><label class="lab" for="again-contact">भुगतान वाला फ़ोन या ईमेल</label><input id="again-contact" name="contact" required></div><button class="btn btn-solid" type="submit">किट खोलें</button></form>
    <p class="msgline" id="again-msg" role="status"></p></details>`;
export const VIEWER = `<div class="viewer" id="viewer">
  <label class="lab" for="v-code">AI का दिया पूरा कोड यहाँ paste करें</label>
  <textarea id="v-code" rows="7" spellcheck="false" autocomplete="off" placeholder="&lt;!DOCTYPE html&gt;"></textarea>
  <div class="cta"><button type="button" class="btn btn-solid" id="v-show">पेज देखें</button><button type="button" class="btn btn-line" id="v-save" hidden>index.html डाउनलोड करें</button></div>
  <p class="msgline" id="v-msg" role="status"></p>
  <div class="phone" id="v-phone" hidden><iframe id="v-frame" title="आपका पेज" sandbox=""></iframe></div>
</div>`;

export function webkitPages({ layout, docPage }) {
  const P = Object.fromEntries(KIT_PAGES.map((p) => [p.key.slice(4), p])), out = {};
  const shot = (f, alt, cap) => `<figure class="shot"><img src="/guard/website-kit/${f}.webp" width="390" height="700" alt="${alt}" loading="lazy"><figcaption>${cap}</figcaption></figure>`;

  out["website-kit/index.html"] = layout(P.index, `
${productHero("kit", {
  heading: "अपनी पहली वेबसाइट, अपने फ़ोन पर।",
  lead: "मुफ़्त AI से पेज बनवाना, उसे सुधारना और सबके लिए online करना, सरल हिन्दी में। कोडिंग नहीं आती तो भी चलेगा।",
  cta: `<a class="btn btn-solid" href="/website-kit/first-page">पहला पाठ मुफ़्त करें</a><a class="btn btn-line" href="#price">पूरी किट, ${PRICE}</a>`,
  note: "पहले पाठ के लिए खाता, ईमेल या पैसा नहीं चाहिए।"
})}
<section id="results"><div class="wrap">
  <div class="sec-head"><h2>एक prompt से इतना बनता है</h2><p class="lead">ये दोनों पेज मुफ़्त Gemini ने हमारे prompt से एक ही बार में बनाए। इन्हें सजाया नहीं गया है। नाम और दाम नमूने के हैं।</p></div>
  <div class="shots">${shot("gemini-shop", "साहू स्वीट्स नाम की दुकान का पेज, दाम की सूची और नीचे तीन बटन के साथ", "दुकान वाला prompt, किट में")}${shot("gemini-portfolio", "आरती साहू का परिचय पेज: क्या आता है, मेरा काम और संपर्क", "परिचय वाला prompt, मुफ़्त पाठ में")}</div>
</div></section>
<section class="tint" id="inside"><div class="wrap">
  <div class="sec-head"><h2>किट में क्या है</h2></div>
  <div class="inside">
    <div><h3>${N} छोटे पाठ</h3><ol class="lessons"><li><a href="/website-kit/first-page">पहला पेज बनाना</a> <b>मुफ़्त</b></li>${FACTS.titles.map((t) => `<li>${t}</li>`).join("")}</ol></div>
    <div><h3>${FACTS.templates.length} तैयार पेज, बस भरने हैं</h3><p>नाम, दाम और फ़ोटो भरें, और अपनी फ़ाइल डाउनलोड करें। AI की ज़रूरत भी नहीं।</p><ul>${FACTS.templates.map(([, n, w]) => `<li><b>${n}</b>: ${w}</li>`).join("")}</ul>
      <h3>${FACTS.prompts} prompt, कॉपी करने को तैयार</h3><p>नया पेज बनाने, एक चीज़ बदलने, रूप सुधारने और गलती ठीक करने के लिए। ज़्यादातर में सिर्फ़ [ ] के अंदर की बात बदलनी है।</p></div>
  </div>
</div></section>
<section id="templates"><div class="wrap">
  <div class="sec-head"><h2>तैयार पेज</h2><p class="lead">रंग और हर शब्द आप बदल सकते हैं।</p></div>
  <div class="shots five">${FACTS.templates.map(([id, n]) => shot("t-" + id, `तैयार पेज: ${n}, नमूने की जानकारी के साथ`, n)).join("")}</div>
</div></section>
<section class="tint" id="price"><div class="wrap">
  <div class="sec-head"><h2>दाम</h2><p class="lead">एक बार भुगतान। अपने आप दोबारा पैसे नहीं कटते। UPI, कार्ड और net banking चलते हैं।</p></div>
  <div class="card price featured kit-price"><h3>पूरी Website Kit</h3><p class="amount">${PRICE}</p><p class="per">एक बार, एक व्यक्ति के लिए</p>
    <ul><li>सारे ${N} पाठ, ${FACTS.prompts} prompt और ${FACTS.templates.length} तैयार पेज</li><li>भुगतान के बाद इसी फ़ोन पर तुरंत खुलती है</li><li>अपने बनाए पेज कहीं भी इस्तेमाल करें</li><li>${REFUND_DAYS} दिन में पूरा पैसा वापस</li></ul>
    <p></p><button class="btn btn-solid" type="button" data-buy="kit">${PRICE} में ख़रीदें</button>
    <p class="msgline" id="buy-msg" role="status"></p></div>
  <p class="insta callout" id="insta" hidden>आप Instagram के अंदर हैं। भुगतान और डाउनलोड ठीक से चलें, इसके लिए ऊपर तीन बिंदु दबाकर <b>Open in external browser</b> चुनें।</p>
  <div class="again">${RESTORE}</div>
  <p class="note">ख़रीदने से पहले <a href="/website-kit/terms" lang="en">Terms and refunds</a> पढ़ लें।</p>
  ${sellerNote(OPERATOR, true)}
</div></section>
<section id="questions"><div class="wrap narrow">
  <div class="sec-head"><h2>सवाल</h2></div>
  <div>${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ")}</div>
</div></section>`, { faq: FAQ });

  const field = (name, label, value, hint) => `<div><label class="lab" for="p-${name}">${label}</label><input id="p-${name}" name="${name}" placeholder="${value}" maxlength="200" autocomplete="off">${hint ? `<p class="hint">${hint}</p>` : ""}</div>`;
  out["website-kit/first-page.html"] = docPage(P["first-page"], {
    eyebrow: "Website Kit, पाठ 1", heading: "आज अपना पहला वेब पेज बनाएँ", intro: "क़रीब 15 मिनट का काम। चाहिए बस एक फ़ोन और internet।",
    toc: [["bharo", "1. अपनी बात भरें"], ["bhejo", "2. AI को भेजें"], ["dekho", "3. अपना पेज देखें"], ["badlo", "4. एक बदलाव करें"], ["aage", "आगे क्या"]],
    content: `
<h2 id="bharo">1. अपनी बात भरें</h2>
<p>AI को जितना साफ़ बताएँगे, पेज उतना अच्छा बनेगा। नीचे भरें, prompt अपने आप तैयार होगा। Prompt का मतलब है AI को दिया गया लिखित काम।</p>
<form class="kit-form" id="maker">
${field("name", "नाम", "आरती साहू")}
${field("who", "आप कौन हैं", "B.Com दूसरे साल की छात्रा, रायपुर")}
${field("can", "आपको क्या आता है", "Tally, Excel, पोस्टर बनाना")}
${field("did", "आपने क्या किया है", "कॉलेज फ़ेस्ट के 6 पोस्टर, एक दुकान का महीने का हिसाब", "छोटा काम भी चलेगा, पर सच्चा हो।")}
${field("mail", "ईमेल", "aarti@example.com", "यह पेज पर दिखेगा। फ़ोन नंबर या घर का पता यहाँ न लिखें।")}
<div><label class="lab" for="p-colour">रंग</label><select id="p-colour" name="colour"><option>गहरा हरा</option><option>गहरा नीला</option><option>गहरा लाल</option><option>भूरा</option></select></div>
<button class="btn btn-solid" type="submit">मेरा prompt बनाएँ</button>
</form>
<div id="ready" hidden><pre class="ask" id="prompt"></pre></div>
<p class="hint">आपकी भरी हुई बातें इसी पेज पर रहती हैं। हम तक नहीं आतीं।</p>
<h2 id="bhejo">2. AI को भेजें</h2>
<ol>
<li><a href="https://gemini.google.com/app" target="_blank" rel="noopener">Gemini</a> या <a href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT</a> खोलें। दोनों मुफ़्त चलते हैं।</li>
<li>कॉपी किया हुआ prompt paste करें और भेज दें।</li>
<li>आधा-एक मिनट में कोड आएगा। कोड के डिब्बे के कोने में कॉपी का निशान दबाएँ।</li>
</ol>
<p>पूरा कोड समझना ज़रूरी नहीं है। वह <code>&lt;!DOCTYPE html&gt;</code> से शुरू और <code>&lt;/html&gt;</code> पर ख़त्म होना चाहिए।</p>
<h2 id="dekho">3. अपना पेज देखें</h2>
${VIEWER}
<p class="hint">कोड सिर्फ़ आपके फ़ोन में खुलता है। अभी इसे कोई और नहीं देख सकता।</p>
<h2 id="badlo">4. एक बदलाव करें</h2>
<p>उसी चैट में लौटें और एक ही चीज़ बदलवाएँ। नमूना:</p>
<pre class="ask">इसी पेज में सिर्फ़ यह एक बदलाव करो: शीर्षक और बड़ा करो और हिस्सों के बीच ज़्यादा जगह रखो।

बाकी कुछ मत बदलो। पूरी फ़ाइल का कोड शुरू से आख़िर तक दोबारा दो, सिर्फ़ बदला हुआ हिस्सा नहीं।</pre>
<p>नया कोड फिर से ऊपर के डिब्बे में डालकर देखें। अब <b>index.html डाउनलोड करें</b> दबाकर अपना पेज सेव कर लें।</p>
<p>आख़िर में हर लाइन ख़ुद पढ़ें। AI कभी-कभी ऐसी बात जोड़ देता है जो आपने नहीं कही।</p>
<h2 id="aage">आगे क्या</h2>
<p>आपका पेज बन गया। यह अभी सिर्फ़ आपके फ़ोन में है। पूरी किट में आप इसे एक पक्का पता देकर सबके लिए खोलते हैं, फ़ोटो, WhatsApp बटन और फ़ॉर्म जोड़ते हैं, और दुकान, कोचिंग या निमंत्रण के पेज बनाते हैं।</p>
<p><a class="btn btn-solid" href="/website-kit#price">पूरी किट देखें, ${PRICE}</a></p>
<p class="hint">Gemini, ChatGPT: इनके नाम इनकी कंपनियों के हैं, जिनसे Belvoid का कोई संबंध नहीं है। ChatGPT के लिए 13 साल का होना ज़रूरी है, और 18 से कम हों तो माता-पिता की अनुमति।</p>`
  });

  // The reader. It holds nothing paid: the text comes from the server for a good key. Not in the page list, so it stays out of search.
  out["website-kit/read.html"] = layout({ ...page("read", "/website-kit/read", "किट", "आपकी Website Kit | Belvoid", "ख़रीदी हुई Website Kit यहाँ खुलती है।", { module: "/guard/website-kit/read.js" }), noindex: true }, `
<div class="wrap kit-lock" id="lock"><h1>अपनी किट खोलें</h1><p id="lock-msg" role="status">खोल रहे हैं…</p>
  <div class="again" id="lock-form" hidden><form id="again"><div><label class="lab" for="again-id">Payment ID</label><input id="again-id" name="paymentId" placeholder="pay_" autocomplete="off" required></div>
    <div><label class="lab" for="again-contact">भुगतान वाला फ़ोन या ईमेल</label><input id="again-contact" name="contact" required></div><button class="btn btn-solid" type="submit">किट खोलें</button></form>
    <p class="msgline" id="again-msg" role="status"></p><p><a href="/website-kit#price">किट के बारे में</a></p></div></div>
<div class="wrap reader" id="reader" hidden>
  <nav id="list" aria-label="पाठ"></nav>
  <article class="prose" id="article" tabindex="-1"></article>
</div>
<template id="viewer-html">${VIEWER}</template>`);

  out["website-kit/terms.html"] = docPage(P.terms, {
    eyebrow: "Website Kit", heading: "Terms, refunds and delivery", intro: "By buying the Website Kit you agree to these terms.",
    toc: [["who", "Who you deal with"], ["get", "What you get"], ["delivery", "Delivery"], ["refunds", "Refunds"], ["you", "Your part"], ["promise", "What we don't promise"], ["contact", "Contact"]],
    content: `
<h2 id="who">Who you deal with</h2>
<p>The Website Kit is sold by ${OPERATOR.name}, a sole proprietor in India who trades as Belvoid ("we"). If you are under 18, ask a parent or guardian to buy it for you.</p>
<h2 id="get">What you get</h2>
<p>You get the lessons, prompts and fill-in pages listed on the <a href="/website-kit#inside">Website Kit page</a>, in Hindi, for one person. It is written material. It has no video, live class, certificate or personal coaching.</p>
<p>The price is ${PRICE}, paid once. It never renews. No GST is added because we aren't registered for GST. There is no end date on your access. If we ever close the kit, we will say so on its page at least 30 days before, so that you can download it.</p>
<p>The websites you make with it are yours, for any lawful purpose, including paid work for other people. Please don't resell, publish or share the kit itself, its prompts as a collection, or its blank page templates.</p>
<h2 id="delivery">Delivery</h2>
<p>This is a digital product. It opens in your browser as soon as Razorpay confirms the payment, usually within a minute. Nothing is shipped. If it doesn't open, use your payment ID under "किट फिर से खोलें", or email us the phone number you paid with, and we'll fix it within 2 business days.</p>
<h2 id="refunds">Refunds</h2>
<p>If you don't want the kit for any reason, email ${mail("Website Kit refund")} within ${REFUND_DAYS} days of paying, with your payment ID. We refund the full amount to the way you paid. We send it within 3 business days, and your bank may take 5 to 10 business days to show it. The kit closes after a refund. This doesn't limit any right the law gives you.</p>
<h2 id="you">Your part</h2>
<p>You are responsible for the websites you make: that what they say is true, and that you may use the names, photos and details on them. Don't use the kit to copy another person's or company's site, or to collect passwords or bank details.</p>
<h2 id="promise">What we don't promise</h2>
<p>We don't promise income, clients, a job, or a place in Google's results. The lessons use services run by other companies, such as Gemini, ChatGPT, GitHub, Cloudflare and Google. They set their own rules, ages, limits and prices and can change them. We checked the steps on 24 December 2026. AI tools make mistakes, so read a page before you publish it.</p>
<p>The kit was written with the help of AI. To the extent the law allows, our total liability is limited to what you paid. The laws of India apply.</p>
<h2 id="contact">Contact</h2>
<p>${OPERATOR.name}, Belvoid<br>${OPERATOR.address}<br>${mail("Website Kit")}<br><a href="tel:${OPERATOR.phone.replace(/\s/g, "")}">${OPERATOR.phone}</a>, Monday to Friday, 10:00 to 19:00</p>`
  });

  out["website-kit/privacy.html"] = docPage(P.privacy, {
    eyebrow: "Website Kit", heading: "Privacy notice", intro: "The pages you make stay in your browser. We only see your payment.",
    toc: [["pages", "Your pages and photos"], ["device", "On your device"], ["pay", "Your payment"], ["others", "Other services"], ["site", "This website"], ["rights", "Your rights"]],
    content: `
<h2 id="pages">Your pages and photos</h2>
<p>What you type into the forms, the code you paste and the photos you choose are handled inside your browser. They are never sent to us.</p>
<h2 id="device">On your device</h2>
<p>Your browser remembers your key, which lessons you have finished, and the words you filled in, until you clear its data. Photos are not remembered. The private link you can save contains your key, so don't share it.</p>
<h2 id="pay">Your payment</h2>
<p>Razorpay takes the payment and receives your phone number, email if you give one, and payment details, under <a href="https://razorpay.com/privacy/" rel="noopener">its own privacy policy</a>. We can see your phone number, email, the amount and the payment status in Razorpay. We use them to open your kit, give refunds and keep the accounts the law asks for. We don't send marketing.</p>
<h2 id="others">Other services</h2>
<p>The lessons send you to other companies' tools, such as Gemini and GitHub. What you type there is covered by their policies. Don't give an AI tool passwords, one-time codes, Aadhaar numbers or bank details.</p>
<h2 id="site">This website</h2>
<p>These pages load Google Tag Manager, which can set cookies, only if you allow it. <a href="/privacy#cookies">See what it does and change your choice</a>. The payment window loads from Razorpay only when you press buy. Our hosting provider, Vercel, keeps standard server logs, which include IP addresses. We count visits and clicks as daily totals that don't identify you. <a href="/privacy#website">How the count works</a>.</p>
<h2 id="rights">Your rights</h2>
<p>You can ask what we hold about you, have it corrected or deleted where the law lets us, or take back your permission. Write to ${OPERATOR.name} at ${mail("Website Kit privacy")}. We answer within 30 days. If our answer doesn't satisfy you, you can complain to the Data Protection Board of India.</p>`
  });
  return out;
}
