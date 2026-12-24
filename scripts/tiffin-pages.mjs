// Content of belvoid.com/tiffin, and the shells of the app's own screens. Built into guard/ by scripts/build-guard.mjs.
// The app itself is guard/tiffin/*.js; its rules are guard/tiffin/core.js; the server is api/_lib/tiffin.js.
import { OPERATOR } from "./pdf-repair-pages.mjs";
import { productHero } from "./site-products.mjs";
import { GRACE_DAYS, TIFFIN_PLANS, TRIAL_DAYS } from "../api/_lib/tiffin-plans.js";
import { FREE_CUSTOMERS as FREE } from "../guard/tiffin/core.js";

const UPDATED = "24 December 2026", MAIL = "bliss@belvoid.com";
const mail = (subject, text = MAIL) => `<a href="mailto:${MAIL}?subject=${encodeURIComponent(subject)}">${text}</a>`;
const MONTH = TIFFIN_PLANS.month.price, YEAR = TIFFIN_PLANS.year.price;
const page = (key, path, name, title, description, more) => ({ key: "tiffin-" + key, file: `tiffin/${key}.html`, path, name, title, description, brand: "tiffin", updated: UPDATED, lastmod: "2026-12-24", ...more });
export const TIFFIN_PAGES = [
  page("index", "/tiffin", "Belvoid Tiffin", "Tiffin service app: daily count, skips and bills | Belvoid", `For tiffin centres and messes in India. Customers skip a meal from a link, you see the exact count, and bills add up by themselves. Free for ${FREE} customers.`),
  page("hindi", "/tiffin/hindi", "हिन्दी", "टिफ़िन सेवा और मेस का ऐप: गिनती, छुट्टी और हिसाब | Belvoid", `ग्राहक लिंक से टिफ़िन बंद करें, आपको पक्की गिनती मिले और हिसाब अपने आप बने। ${FREE} ग्राहक तक मुफ़्त।`, { lang: "hi" }),
  page("help", "/tiffin/help", "Help", "Help | Belvoid Tiffin", "How to set up Belvoid Tiffin, add customers, set cut-off times, take payments and send the kitchen list, in Hindi and English."),
  page("terms", "/tiffin/terms", "Terms and refunds", "Terms, refunds and cancellation | Belvoid Tiffin", `Terms for Belvoid Tiffin: the free plan, ${MONTH} a month, how to turn auto-pay off, and refunds within 7 days.`),
  page("privacy", "/tiffin/privacy", "Privacy", "Privacy notice | Belvoid Tiffin", "What Belvoid Tiffin stores about tiffin services and their customers, who can see it, and how to have it deleted.")
];

const FAQ = {
  en: [
    ["Do my customers need an app?", "No. You send each customer their own link on WhatsApp. It opens in the phone's browser, in Hindi or English, with no password."],
    ["What if someone skips after I've started cooking?", "You set a cut-off time for each meal, for example 8:00 in the morning for lunch. After that, the customer can't change that meal."],
    ["Does the money come to Belvoid?", "No. Customers pay straight to your own UPI ID, or in cash. You record the payment, and we never touch it or take a share."],
    ["My customers pay in different ways. Is that all right?", "Yes. A customer can pay per tiffin, a fixed price for the month, or for a card of 30 or any other number of tiffins. Each customer can have a different plan and price."],
    [`What happens after the first ${TRIAL_DAYS} days?`, `If you have up to ${FREE} customers, nothing changes and it stays free. With more than that, you need the ${MONTH} plan to keep making changes. If you don't take it, you can still see and download everything.`],
    ["Can I stop paying?", "Yes, from the plan page, at any time. No more money is taken, and the plan runs until the end of the days you've paid for."],
    ["Can my cook or delivery person use it?", "Yes. You get a separate link for them. It shows names, places and counts for today and tomorrow, but no phone numbers and no money."]
  ],
  hi: [
    ["क्या ग्राहक को ऐप डालना पड़ेगा?", "नहीं। आप हर ग्राहक को WhatsApp पर उनका अपना लिंक भेजते हैं। वह फ़ोन के ब्राउज़र में खुलता है, हिन्दी या अंग्रेज़ी में, बिना पासवर्ड के।"],
    ["खाना बनना शुरू होने के बाद कोई मना करे तो?", "हर समय के टिफ़िन के लिए आप एक समय तय करते हैं, जैसे दोपहर के लिए सुबह 8 बजे। उसके बाद ग्राहक वह टिफ़िन नहीं बदल सकता।"],
    ["क्या पैसा Belvoid के पास जाता है?", "नहीं। ग्राहक सीधे आपकी UPI ID पर या नकद देते हैं। आप भुगतान लिख देते हैं। हम उसमें से कुछ नहीं लेते।"],
    ["मेरे ग्राहक अलग-अलग तरह से पैसे देते हैं। चलेगा?", "हाँ। कोई हर टिफ़िन का दाम दे सकता है, कोई महीने का तय दाम, और कोई 30 टिफ़िन का कार्ड ले सकता है। हर ग्राहक का प्लान और दाम अलग हो सकता है।"],
    [`पहले ${TRIAL_DAYS} दिन के बाद क्या होगा?`, `${FREE} ग्राहक तक यह मुफ़्त ही रहेगा। उससे ज़्यादा हों तो बदलाव करते रहने के लिए ${MONTH} महीने का प्लान चाहिए। प्लान न लें, तब भी आप पूरा हिसाब देख और डाउनलोड कर सकते हैं।`],
    ["क्या भुगतान बंद कर सकते हैं?", "हाँ, प्लान वाले पेज से कभी भी। उसके बाद पैसा नहीं कटता, और जितने दिन का भुगतान हो चुका है उतने दिन प्लान चलता है।"],
    ["क्या रसोइया या डिलीवरी वाला इसे देख सकता है?", "हाँ, उनके लिए अलग लिंक है। उसमें आज और कल के नाम, जगह और गिनती दिखती है, फ़ोन नंबर और पैसे नहीं।"]
  ]
};
const T = {
  en: {
    h: "Know how many tiffins to cook, before you cook.",
    lead: "Customers skip a meal from a link on WhatsApp. Your count changes at once, and so does their bill.",
    try: "Try the demo", start: "Start free", note: `Free for up to ${FREE} customers. ${MONTH} a month after that. The app is in Hindi and English.`,
    who_h: "Three screens, one book", who: [
      ["You", "The day's count for each meal, who has skipped, who owes money, and a WhatsApp reminder in one tap.", "/tiffin/app#demo", "Open the owner's demo"],
      ["Your customer", "Their own page: skip a day, pause for a trip, see today's menu, check the account and pay you by UPI.", "/t#demo", "Open the customer's demo"],
      ["Your kitchen", "A list for the cook and the delivery person, by area, with notes like “less chilli”. It has no phone numbers and no prices.", "/k#demo", "Open the kitchen's demo"]],
    how_h: "Ready before the next meal", how: [["Sign in with Google", "Type the name of your service, your WhatsApp number and your UPI ID."], ["Add your customers", "Choose them from your phone's contacts or paste a list. Set the price once for everyone."], ["Send the links", "Each customer gets their own page on WhatsApp. From then on, they mark their own days off."]],
    price_h: "Price", cols: ["Plan", "What you get", "Price"], rows: [["Free", `Everything, for up to ${FREE} customers. For the first ${TRIAL_DAYS} days, for any number of customers.`, "₹0"], ["Monthly", "Everything, for up to 400 customers. Pay by UPI or card, automatically or one month at a time.", `${MONTH} a month`], ["Yearly", "The same, for 365 days", `${YEAR} a year`]], price_n: "No setup fee and no share of your sales. Full refund within 7 days of paying.",
    faq_h: "Questions", end_h: "Try it with your next ten customers", end: "It costs nothing, and you can delete it all in one step."
  },
  hi: {
    h: "खाना बनाने से पहले जानें, कितने टिफ़िन बनाने हैं।",
    lead: "ग्राहक WhatsApp पर मिले लिंक से टिफ़िन बंद करते हैं। आपकी गिनती उसी समय बदल जाती है, और उनका हिसाब भी।",
    try: "नमूना देखें", start: "मुफ़्त शुरू करें", note: `${FREE} ग्राहक तक मुफ़्त। उसके बाद ${MONTH} महीना। ऐप हिन्दी और अंग्रेज़ी में है।`,
    who_h: "तीन पेज, एक ही हिसाब", who: [
      ["आपके लिए", "हर समय की गिनती, किसने मना किया, किससे पैसे लेने हैं, और एक बार दबाकर WhatsApp पर याद दिलाना।", "/tiffin/app#demo", "मालिक का नमूना खोलें"],
      ["आपके ग्राहक के लिए", "उनका अपना पेज: किसी दिन का टिफ़िन बंद करें, बाहर जाते समय रोकें, आज का मेन्यू और हिसाब देखें, UPI से पैसे दें।", "/t#demo", "ग्राहक का नमूना खोलें"],
      ["आपकी रसोई के लिए", "रसोइए और डिलीवरी वाले की सूची, इलाक़े के हिसाब से, “कम मिर्च” जैसे नोट के साथ। इसमें फ़ोन नंबर और दाम नहीं होते।", "/k#demo", "रसोई का नमूना खोलें"]],
    how_h: "अगले टिफ़िन से पहले तैयार", how: [["Google से साइन इन करें", "अपनी सेवा का नाम, WhatsApp नंबर और UPI ID लिखें।"], ["ग्राहक जोड़ें", "फ़ोन के कॉन्टैक्ट से चुनें या सूची चिपकाएँ। दाम सबके लिए एक बार डालें।"], ["लिंक भेजें", "हर ग्राहक को WhatsApp पर उनका पेज मिलता है। आगे से छुट्टी वे ख़ुद लगाते हैं।"]],
    price_h: "दाम", cols: ["प्लान", "क्या मिलता है", "दाम"], rows: [["मुफ़्त", `सब कुछ, ${FREE} ग्राहक तक। पहले ${TRIAL_DAYS} दिन कितने भी ग्राहक।`, "₹0"], ["महीने का", "सब कुछ, 400 ग्राहक तक। UPI या कार्ड से, अपने आप या एक-एक महीना।", `${MONTH} महीना`], ["साल का", "वही सब, 365 दिन", `${YEAR} साल`]], price_n: "शुरू करने का कोई पैसा नहीं, और आपकी कमाई में कोई हिस्सा नहीं। भुगतान के 7 दिन के भीतर पूरा पैसा वापस।",
    faq_h: "सवाल", end_h: "अपने दस ग्राहकों के साथ आज़माएँ", end: "कोई पैसा नहीं लगता, और सब कुछ एक बार में मिटाया जा सकता है।"
  }
};

export function tiffinPages({ layout, docPage }) {
  const P = Object.fromEntries(TIFFIN_PAGES.map((p) => [p.key.slice(7), p])), out = {};
  for (const [lang, file] of [["en", "index"], ["hi", "hindi"]]) {
    const w = T[lang], cta = `<a class="btn btn-solid" href="/tiffin/app#demo">${w.try}</a><a class="btn btn-line" href="/tiffin/login">${w.start}</a>`;
    out[`tiffin/${file}.html`] = layout(P[file], `
${productHero("tiffin", { heading: w.h, lead: w.lead, cta, note: w.note, lang })}

<section id="screens"><div class="wrap">
  <div class="sec-head"><h2>${w.who_h}</h2></div>
  <div class="grid-3">
    ${w.who.map(([h, t, href, a]) => `<div class="card"><h3>${h}</h3><p class="muted">${t}</p><a href="${href}">${a}</a></div>`).join("\n    ")}
  </div>
</div></section>

<section class="tint" id="how"><div class="wrap">
  <div class="sec-head"><h2>${w.how_h}</h2></div>
  <div class="prose"><ol>
    ${w.how.map(([b, t]) => `<li><strong>${b}.</strong> ${t}</li>`).join("\n    ")}
  </ol></div>
</div></section>

<section id="price"><div class="wrap">
  <div class="sec-head"><h2>${w.price_h}</h2></div>
  <div class="table-wrap fit"><table>
    <thead><tr>${w.cols.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead>
    <tbody>${w.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
  </table></div>
  <p class="note">${w.price_n}</p>
</div></section>

<section class="tint" id="questions"><div class="wrap narrow">
  <h2>${w.faq_h}</h2>
  <div>${FAQ[lang].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ")}</div>
</div></section>

<section><div class="wrap band"><div><h2>${w.end_h}</h2><p class="muted">${w.end}</p></div><div class="cta" style="margin:0">${cta}</div></div></section>`, { faq: FAQ[lang] });
  }

  out["tiffin/help.html"] = docPage(P.help, {
    eyebrow: "Belvoid Tiffin", heading: "Help", intro: "How to run your day with Belvoid Tiffin. हिन्दी में नीचे पढ़ें।",
    toc: [["first", "Your first day"], ["plans", "Three kinds of plan"], ["skips", "Skips and cut-off times"], ["money", "Payments and accounts"], ["fix", "When something looks wrong"], ["hi", "हिन्दी में मदद"], ["ask", "Ask us"]],
    content: `
<h2 id="first">Your first day</h2>
<ol>
<li><a href="/tiffin/login">Sign in with Google</a> and type the name of your service, your WhatsApp number and your UPI ID.</li>
<li>In Settings, tick the meals you make, set the cut-off time for each, and mark any day you're closed every week.</li>
<li>In Customers, press Add many at once. Choose contacts from your phone, or paste one customer per line, and set the price they share.</li>
<li>Open a customer and press Send their page link. WhatsApp opens with the message ready.</li>
<li>In Settings, send the kitchen link to your cook or delivery person.</li>
</ol>
<p>To keep the app on your phone, open Chrome's menu and choose Add to Home screen.</p>
<h2 id="plans">Three kinds of plan</h2>
<ul>
<li><strong>Price per tiffin.</strong> The customer pays only for what they take.</li>
<li><strong>Fixed price per month.</strong> The full price is added on the same date every month, counted from their start date. You can take some money off for each skipped meal.</li>
<li><strong>Card of tiffins.</strong> For example 30 tiffins for ₹1,650. A skipped tiffin stays on the card. When it runs out, the next card is added.</li>
</ul>
<p>If you change a plan or price, choose whether it starts today or whether you are fixing a mistake from the start. When you change a month or a card part-way, the unused part goes back into the customer's account.</p>
<h2 id="skips">Skips and cut-off times</h2>
<p>A customer can change a meal until your cut-off time. You can change any meal at any time: tap a count on the Today screen to go from one to two, to none, and back.</p>
<p>If you close the kitchen for a day, press Close for that meal on the Today screen. Customers on a price per tiffin aren't charged. Customers on a monthly price get the same amount back as for a skip.</p>
<h2 id="money">Payments and accounts</h2>
<p>The customer's page opens their UPI app with the amount filled in, and the money goes straight to your UPI ID. Some UPI apps block links to personal UPI IDs. The page also shows your QR code and UPI ID, which always work.</p>
<p>When a customer says they have paid, you see it on the Money screen. Check your UPI app, then press Received. Nothing is marked as paid until you do that.</p>
<h2 id="fix">When something looks wrong</h2>
<ul>
<li><strong>A bill looks too high.</strong> Open the customer and read the month line by line. A wrong start date or an old balance is the usual reason, and Edit fixes both.</li>
<li><strong>A link reached the wrong person.</strong> Open the customer and press Make a new link. The old one stops working at once.</li>
<li><strong>There is no internet.</strong> You can still see what was saved last. Changes need a connection.</li>
</ul>
<div lang="hi">
<h2 id="hi">हिन्दी में मदद</h2>
<ol>
<li><a href="/tiffin/login">Google से साइन इन करें</a>। अपनी सेवा का नाम, WhatsApp नंबर और UPI ID लिखें।</li>
<li>सेटिंग में चुनें कि आप किस-किस समय का टिफ़िन बनाते हैं, ग्राहक कब तक बदल सकते हैं, और हर हफ़्ते की छुट्टी कब है।</li>
<li>ग्राहक वाले पेज पर “एक साथ कई जोड़ें” दबाएँ। फ़ोन के कॉन्टैक्ट से चुनें या हर लाइन में एक नाम और नंबर लिखें।</li>
<li>ग्राहक का नाम खोलकर “पेज का लिंक भेजें” दबाएँ। WhatsApp में मैसेज तैयार मिलेगा।</li>
<li>सेटिंग से रसोई की सूची का लिंक अपने रसोइए या डिलीवरी वाले को भेजें।</li>
</ol>
<p>गिनती बदलनी हो तो “आज” वाले पेज पर उस नाम के आगे की गिनती दबाएँ। कोई कहे कि पैसे दे दिए, तो पहले अपना UPI ऐप देखें, फिर “मिल गए” दबाएँ। लिंक ग़लत आदमी को चला जाए तो “नया लिंक बनाएँ” दबाएँ, पुराना उसी समय बंद हो जाएगा।</p>
</div>
<h2 id="ask">Ask us</h2>
<p>Write to ${mail("Belvoid Tiffin")} in Hindi or English, or call <a href="tel:${OPERATOR.phone.replace(/\s/g, "")}">${OPERATOR.phone}</a>, Monday to Friday, 10:00 to 19:00.</p>`
  });

  out["tiffin/terms.html"] = docPage(P.terms, {
    eyebrow: "Belvoid Tiffin", heading: "Terms, refunds and cancellation", intro: "By using Belvoid Tiffin you agree to these terms.",
    toc: [["who", "Who you deal with"], ["plan", "Free and paid plans"], ["auto", "Auto-pay and cancellation"], ["refunds", "Refunds"], ["delivery", "Delivery"], ["yours", "Your customers and your data"], ["promise", "What we don't promise"], ["general", "General"], ["contact", "Contact"]],
    content: `
<h2 id="who">Who you deal with</h2>
<p>Belvoid Tiffin is run by ${OPERATOR.name}, a sole proprietor in India who trades as Belvoid ("we"). You must be 18 or older and run the tiffin service, or be allowed to act for it. We don't cook, sell or deliver food. What you and your customers owe each other is between you.</p>
<h2 id="plan">Free and paid plans</h2>
<p>Everything is free for ${TRIAL_DAYS} days from your first sign-in. After that it stays free for up to ${FREE} customers. Customers you have stopped don't count. With more than ${FREE}, the plan costs ${MONTH} for a month or ${YEAR} for a year, for up to 400 customers.</p>
<p>If a paid plan ends, everything keeps working for ${GRACE_DAYS} more days. After that, if you have more than ${FREE} customers, you and your customers can't change meals. You can still see and download every account, record payments, and stop or delete customers.</p>
<p>Prices are in Indian rupees. No GST is added because we aren't registered for GST.</p>
<h2 id="auto">Auto-pay and cancellation</h2>
<p>With auto-pay, Razorpay charges ${MONTH} on the day you turn it on and then every month, for up to 5 years. You can turn it off at any time on the <a href="/tiffin/plan">plan page</a> or in your UPI app. Nothing more is charged after that, and the plan runs until the end of the month you've paid for. A single month or year never renews by itself.</p>
<p>If we raise the price, a running auto-pay stays at its old price until you start a new one.</p>
<h2 id="refunds">Refunds</h2>
<p>If you change your mind, email ${mail("Belvoid Tiffin refund")} within 7 days of any payment, including an auto-pay charge. We refund the full amount to the way you paid. We send it within 3 business days, and your bank may take 5 to 10 business days to show it.</p>
<h2 id="delivery">Delivery</h2>
<p>This is an online service. A paid plan starts as soon as Razorpay confirms the payment, usually within a minute. Nothing is shipped.</p>
<h2 id="yours">Your customers and your data</h2>
<p>The customer list and accounts are yours. Add only people who buy tiffins from you, and use their numbers only for that. Tell them that you keep their name, number and account in this app. You can download everything or delete it in Settings.</p>
<p>Each customer's link opens their page without a password, so send it only to them. If it reaches someone else, make a new link.</p>
<h2 id="promise">What we don't promise</h2>
<p>We work to keep the service running and correct, but we can't promise it will never be down or wrong. Keep your own copy of important accounts with the download button. To the extent the law allows, our total liability is limited to what you paid us in the last 12 months.</p>
<h2 id="general">General</h2>
<p>We may stop an account that is used to cheat people, send spam or attack the service. If we ever close Belvoid Tiffin, we will tell you at least 30 days before by email and refund paid days you couldn't use. These terms are governed by the laws of India.</p>
<h2 id="contact">Contact</h2>
<p>${OPERATOR.name}, Belvoid<br>${OPERATOR.address}<br>${mail("Belvoid Tiffin")}<br><a href="tel:${OPERATOR.phone.replace(/\s/g, "")}">${OPERATOR.phone}</a>, Monday to Friday, 10:00 to 19:00</p>`
  });

  out["tiffin/privacy.html"] = docPage(P.privacy, {
    eyebrow: "Belvoid Tiffin", heading: "Privacy notice", intro: "What Belvoid Tiffin stores, why, and who can see it.",
    toc: [["owner", "If you run a tiffin service"], ["customer", "If you are a customer"], ["where", "Where it is kept"], ["device", "On your device"], ["delete", "Deleting"], ["rights", "Your rights"]],
    content: `
<h2 id="owner">If you run a tiffin service</h2>
<p>When you sign in with Google, we receive your name, picture address and email from Google. We keep your email and an account number from Google, so that you find the same book when you sign in again. We also store what you type: the name of your service, your phone number, UPI ID, meals, prices, menus, customers and payments.</p>
<p>If you buy a plan, Razorpay takes the payment and receives your phone number, email and payment details. We see the amount, the status, your phone number and email there, but never your full card number or UPI PIN. We keep payment records for as long as tax law asks.</p>
<h2 id="customer">If you are a customer</h2>
<p>Your tiffin service decides what to store about you: usually your name, phone number, area, food choice, the meals you took or skipped, and what you paid. We keep it for them and use it only to run this service. We don't send you advertising and we don't sell or share it.</p>
<p>Your page opens with a secret link. Anyone who has the link can open it, so don't pass it on. The kitchen's list shows your name, area, food choice, note and meals, but not your phone number or account.</p>
<p>To have something corrected or removed, ask your tiffin service. If they don't help, write to us.</p>
<h2 id="where">Where it is kept</h2>
<p>The book is stored in Google Firebase and the website runs on Vercel. Their servers can be outside India. Vercel keeps standard server logs, which include IP addresses. To stop abuse we also count requests, using a scrambled form of the IP address. We open an account's data only to fix a problem you ask us about or to keep the service safe.</p>
<h2 id="device">On your device</h2>
<p>Signing in sets one cookie that keeps you signed in for up to 180 days. Your browser also keeps the language you chose and, for owners, a copy of the book so that it opens without internet. Signing out removes the cookie and that copy. Google's sign-in window and Razorpay's payment window set their own cookies. There is no advertising or outside analytics. We count page visits as daily totals, without keeping anything that identifies you. <a href="/privacy#website">How the count works</a>.</p>
<h2 id="delete">Deleting</h2>
<p>An owner can delete one customer or the whole account in the app. It is erased from our database at once. Copies in our provider's backups, if there are any, disappear within 30 days.</p>
<h2 id="rights">Your rights</h2>
<p>You can ask what we hold about you, have it corrected or deleted, take back your permission, or name someone to act for you. Write to ${OPERATOR.name} at ${mail("Belvoid Tiffin privacy")} or call ${OPERATOR.phone}. We answer within 30 days. If our answer doesn't satisfy you, you can complain to the Data Protection Board of India.</p>`
  });
  return out;
}

/** The app's own screens: no site menu, and nothing in them until the script has run. Secret links stay out of search, and vercel.json keeps them out of referrers. */
const shell = ({ title, script, description = "", body = '<main id="app"><p class="quiet mid" style="padding-top:30vh">…</p></main>', app = false, count = false }) => `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="robots" content="noindex">${description ? `
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="https://belvoid.com/guard/logos/tiffin/icon-512.png">` : ""}
<meta name="theme-color" content="#f6f9f1">
<link rel="icon" type="image/png" sizes="192x192" href="/guard/logos/tiffin/icon-192.png">
<link rel="apple-touch-icon" href="/guard/logos/tiffin/icon-square-1024.png">${app ? '\n<link rel="manifest" href="/guard/tiffin/app.webmanifest">' : ""}
<link rel="stylesheet" href="/guard/tiffin/app.css">${count ? '\n<script defer src="/guard/site.js"></script>' : ""}
<script type="module" src="/guard/tiffin/${script}.js"></script>
</head>
<body>
<noscript>इस पेज के लिए JavaScript चालू करें। Please turn on JavaScript.</noscript>
${body}
</body>
</html>
`;
export const tiffinScreens = () => ({
  "tiffin/app.html": shell({ title: "Belvoid Tiffin", script: "app", app: true, count: true, body: '<main id="app"><p class="quiet mid" style="padding-top:30vh">…</p></main>\n<dialog id="sheet"></dialog>' }),
  "tiffin/login.html": shell({ title: "Sign in | Belvoid Tiffin", script: "login", count: true }),
  "tiffin/plan.html": shell({ title: "Plan | Belvoid Tiffin", script: "plan", count: true }),
  "tiffin/my.html": shell({ title: "आपका टिफ़िन", script: "my", description: "किसी दिन का टिफ़िन बंद करें और अपना हिसाब देखें। Skip a tiffin and see your account." }),
  "tiffin/kitchen.html": shell({ title: "रसोई की सूची", script: "kitchen", description: "आज और कल किसको कितने टिफ़िन। Today's and tomorrow's tiffin list." }),
  "tiffin/app.webmanifest": JSON.stringify({ name: "Belvoid Tiffin", short_name: "Tiffin", start_url: "/tiffin/app", scope: "/tiffin/", display: "standalone", background_color: "#f6f9f1", theme_color: "#f6f9f1", icons: [192, 512].map((n) => ({ src: `/guard/logos/tiffin/icon-${n}.png`, sizes: `${n}x${n}`, type: "image/png" })).concat({ src: "/guard/logos/tiffin/icon-square-1024.png", sizes: "1024x1024", type: "image/png", purpose: "maskable" }) }, null, 2) + "\n"
});
