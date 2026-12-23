/**
 * DPDP Pack: turns a small business's answers into ready-to-print privacy papers.
 * Pure functions, no storage: buildPack(answers) -> [{ id, title, use, lang, html }].
 * The notice poster is free; everything else is sent only to buyers (dpdp-shop.js).
 */
import { ITEMS, SHARES, SERVICES, BOARD_SITE, KEEP, START_DATE, LAW_CHECKED, tradeById, TRADES } from "./dpdp-content.js";

export const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const line = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
const bad = (message, field) => Object.assign(new Error(message), { statusCode: 400, code: "BAD_ANSWERS", field });

/** Check and tidy what the form sent. Throws a 400 with a plain message. */
export function cleanAnswers(raw = {}) {
  const trade = tradeById(raw.trade);
  if (!trade) throw bad("Choose your kind of business.", "trade");
  const a = {
    trade,
    name: line(raw.name, 90), address: line(raw.address, 200), person: line(raw.person, 70),
    phone: line(raw.phone, 20), email: line(raw.email, 100), website: line(raw.website, 120),
    children: Boolean(raw.children), cctv: Boolean(raw.cctv), offers: Boolean(raw.offers),
    items: Object.keys(ITEMS).filter((id) => Array.isArray(raw.items) && raw.items.includes(id)),
    shares: Object.keys(SHARES).filter((id) => Array.isArray(raw.shares) && raw.shares.includes(id))
  };
  if (!a.name) throw bad("Enter the name of your business.", "name");
  if (!a.address) throw bad("Enter your address.", "address");
  if (!a.person) throw bad("Enter the name of the person who will answer privacy questions.", "person");
  if (!/^\+?[\d][\d\s-]{6,17}$/.test(a.phone)) throw bad("Enter a phone number with 7 to 15 digits.", "phone");
  if (a.email && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(a.email)) throw bad("Check the email address.", "email");
  if (a.website && !/^(https?:\/\/)?[a-z0-9.-]+\.[a-z]{2,}(\/\S*)?$/i.test(a.website)) throw bad("Check the website address.", "website");
  if (!a.items.length) throw bad("Tick at least one thing you collect.", "items");
  return a;
}

const reach = (a, lang) => [a.phone, a.email].filter(Boolean).map(esc).join(lang === "hi" ? " या " : " or ");
const join = (list, lang) => list.length < 2 ? list.join("") : list.slice(0, -1).join(", ") + (lang === "hi" ? " और " : " and ") + list.at(-1);
const shares = (a, lang) => join(a.shares.map((id) => SHARES[id][lang]), lang);
const itemRows = (a, lang) => a.items.map((id) => `<tr><td>${ITEMS[id][lang]}</td><td>${ITEMS[id].why[lang]}</td></tr>`).join("");
const head = (a, title, sub = "") => `<header><p class="biz">${esc(a.name)}</p><h1>${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ""}</header>`;
const foot = (a) => `<footer>${esc(a.name)} · ${esc(a.address)}</footer>`;
const blank = (label, w = "100%") => `<p class="blank" style="width:${w}"><span>${label}</span></p>`;
const box = (text) => `<p class="tick"><span class="box">&#9744;</span> ${text}</p>`;

/* ---------------------------------------------------------------- notice */

function noticeEn(a) {
  return `${head(a, "How we use your personal information", `For our ${a.trade.people.en}`)}
<table><thead><tr><th>What we collect</th><th>Why we need it</th></tr></thead><tbody>${itemRows(a, "en")}</tbody></table>
<p><strong>What it lets us do for you:</strong> ${SERVICES[a.trade.id].en}.</p>
${a.cctv ? "<p><strong>CCTV:</strong> cameras record the premises for safety.</p>" : ""}
<p><strong>Who else sees it:</strong> ${a.shares.length ? `only those who need it for this work: ${shares(a, "en")}. We also give information when the law requires it.` : "no one outside our business, unless the law requires it."} We do not sell your information.</p>
<p><strong>How long we keep it:</strong> for as long as we need it for the work above or the law asks us to keep it. Then we delete it.</p>
${a.offers ? "<p><strong>Offers:</strong> we send offers only if you say yes. Saying no does not affect our service to you.</p>" : ""}
${a.children ? "<p><strong>Under 18:</strong> we ask a parent or guardian for permission first.</p>" : ""}
<section class="rights"><h2>You can</h2><ul>
<li>ask what information we have about you and who has received it</li>
<li>ask us to correct, update or delete it</li>
<li>take back your permission at any time, as easily as you gave it</li>
<li>name someone to use these rights for you if you die or cannot act for yourself</li></ul>
<p class="call">Speak to <strong>${esc(a.person)}</strong>: ${reach(a, "en")}</p>${a.website ? `<p>Website: ${esc(a.website)}</p>` : ""}
<p>We answer every request and complaint within 90 days. If you are not satisfied with our answer, you can complain to the Data Protection Board of India, ${BOARD_SITE}. You can ask us for this notice in another Indian language.</p></section>
${foot(a)}`;
}

function noticeHi(a) {
  return `${head(a, "हम आपकी निजी जानकारी का उपयोग कैसे करते हैं", `हमारे ${a.trade.people.hi} के लिए सूचना`)}
<table><thead><tr><th>हम क्या लेते हैं</th><th>क्यों लेते हैं</th></tr></thead><tbody>${itemRows(a, "hi")}</tbody></table>
<p><strong>इससे हम आपको क्या सेवा देते हैं:</strong> ${SERVICES[a.trade.id].hi}।</p>
${a.cctv ? "<p><strong>CCTV:</strong> सुरक्षा के लिए परिसर में कैमरे रिकॉर्डिंग करते हैं।</p>" : ""}
<p><strong>यह जानकारी और कौन देखता है:</strong> ${a.shares.length ? `केवल वे लोग और कंपनियाँ जिन्हें इस काम के लिए इसकी ज़रूरत है: ${shares(a, "hi")}। क़ानून के अनुसार ज़रूरी होने पर भी हम जानकारी देते हैं।` : "हमारे व्यवसाय के बाहर कोई नहीं, जब तक क़ानून के अनुसार ज़रूरी न हो।"} हम आपकी जानकारी बेचते नहीं हैं।</p>
<p><strong>हम इसे कब तक रखते हैं:</strong> जब तक ऊपर लिखे काम के लिए ज़रूरी हो या क़ानून रखने को कहे। उसके बाद हम इसे मिटा देते हैं।</p>
${a.offers ? "<p><strong>ऑफ़र:</strong> हम ऑफ़र तभी भेजते हैं जब आप हाँ कहें। मना करने से हमारी सेवा पर कोई असर नहीं पड़ता।</p>" : ""}
${a.children ? "<p><strong>18 साल से कम उम्र:</strong> हम पहले माता-पिता या अभिभावक से अनुमति लेते हैं।</p>" : ""}
<section class="rights"><h2>आपके अधिकार</h2><ul>
<li>पूछें कि हमारे पास आपकी कौन-सी जानकारी है और वह किसे दी गई है</li>
<li>उसे ठीक करने, अपडेट करने या मिटाने को कहें</li>
<li>अपनी अनुमति कभी भी वापस लें, उतनी ही आसानी से जितनी आसानी से दी थी</li>
<li>किसी व्यक्ति को नामित करें जो आपकी मृत्यु या असमर्थता की स्थिति में इन अधिकारों का उपयोग कर सके</li></ul>
<p class="call">संपर्क करें: <strong>${esc(a.person)}</strong>, ${reach(a, "hi")}</p>${a.website ? `<p>वेबसाइट: ${esc(a.website)}</p>` : ""}
<p>हम हर अनुरोध और शिकायत का जवाब 90 दिन के भीतर देते हैं। जवाब से संतुष्ट न होने पर आप भारतीय डेटा संरक्षण बोर्ड (Data Protection Board of India, ${BOARD_SITE}) से शिकायत कर सकते हैं। आप यह सूचना किसी दूसरी भारतीय भाषा में भी माँग सकते हैं।</p></section>
${foot(a)}`;
}

/* ---------------------------------------------------------------- consent form */

function consentEn(a) {
  const list = a.items.map((id) => ITEMS[id].en.toLowerCase().replace(/^pan /, "PAN ")).join("; ");
  return `${head(a, "Permission form", "Attach to your admission, registration or booking form")}
<p>We have given you our notice, "How we use your personal information". It explains what we collect, why, and your rights. Please read it before you sign.</p>
<p><strong>What we collect:</strong> ${list}.</p>
${box("I have read the notice, or it was read to me. I agree to the use of this information for the purposes in the notice.")}
<h2>Your choice</h2><p>You can leave these empty. It will not affect the service.</p>
${a.offers ? box("Send me offers and news by phone, SMS or WhatsApp.") : ""}
${box("You may use my photo or name on your social media, website or posters.")}
${a.items.includes("biometric") ? box("You may use my fingerprint or face for attendance or entry. I know I can ask for a card, PIN or register instead.") : ""}
<div class="two">${blank("Name")}${blank("Mobile number")}</div><div class="two">${blank("Signature")}${blank("Date")}</div>
${a.children ? `<h2>If the person is under 18</h2><p>A parent or lawful guardian must sign here.</p>${box("I am the parent or lawful guardian and I am over 18. I agree to the use of my child's information as described in the notice, and to the choices ticked above.")}
<div class="two">${blank("Parent or guardian's name")}${blank("Relationship")}</div><div class="two">${blank("Signature")}${blank("Date")}</div>
<p class="office"><strong>Office use:</strong> how we checked that the parent is an adult: &#9744; ID seen, not copied. Type of ID: ____________ &nbsp; &#9744; already in our records &nbsp; &#9744; other: ____________ &nbsp; Checked by: ____________</p>` : ""}
<p class="small">To take back your permission, call or message ${esc(a.person)} on ${reach(a, "en")}. One message is enough.</p>${foot(a)}`;
}

function consentHi(a) {
  const list = a.items.map((id) => ITEMS[id].hi).join("; ");
  return `${head(a, "अनुमति पत्र", "इसे अपने प्रवेश, पंजीकरण या बुकिंग फ़ॉर्म के साथ लगाएँ")}
<p>हमने आपको अपनी सूचना "हम आपकी निजी जानकारी का उपयोग कैसे करते हैं" दी है। उसमें लिखा है कि हम क्या लेते हैं, क्यों लेते हैं और आपके अधिकार क्या हैं। कृपया हस्ताक्षर करने से पहले उसे पढ़ें।</p>
<p><strong>हम क्या लेते हैं:</strong> ${list}।</p>
${box("मैंने सूचना पढ़ ली है, या मुझे पढ़कर सुनाई गई है। सूचना में लिखे कामों के लिए इस जानकारी के उपयोग की मैं अनुमति देता/देती हूँ।")}
<h2>आपकी इच्छा</h2><p>इन्हें ख़ाली छोड़ सकते हैं। सेवा पर कोई असर नहीं पड़ेगा।</p>
${a.offers ? box("मुझे फ़ोन, SMS या WhatsApp पर ऑफ़र और समाचार भेजें।") : ""}
${box("आप मेरी फ़ोटो या नाम अपने सोशल मीडिया, वेबसाइट या पोस्टर पर लगा सकते हैं।")}
${a.items.includes("biometric") ? box("हाज़िरी या प्रवेश के लिए आप मेरी उँगली की छाप या चेहरे का उपयोग कर सकते हैं। मुझे पता है कि मैं इसकी जगह कार्ड, PIN या रजिस्टर माँग सकता/सकती हूँ।") : ""}
<div class="two">${blank("नाम")}${blank("मोबाइल नंबर")}</div><div class="two">${blank("हस्ताक्षर")}${blank("तारीख़")}</div>
${a.children ? `<h2>18 साल से कम उम्र होने पर</h2><p>यहाँ माता-पिता या क़ानूनी अभिभावक हस्ताक्षर करें।</p>${box("मैं पिता/माता या क़ानूनी अभिभावक हूँ और मेरी उम्र 18 साल से अधिक है। सूचना में लिखे अनुसार अपने बच्चे की जानकारी के उपयोग और ऊपर चुने गए विकल्पों की मैं अनुमति देता/देती हूँ।")}
<div class="two">${blank("माता-पिता या अभिभावक का नाम")}${blank("रिश्ता")}</div><div class="two">${blank("हस्ताक्षर")}${blank("तारीख़")}</div>
<p class="office"><strong>कार्यालय के लिए:</strong> अभिभावक के बालिग़ होने की जाँच: &#9744; पहचान पत्र देखा, कॉपी नहीं ली। कौन-सा: ____________ &nbsp; &#9744; पहले से रिकॉर्ड में है &nbsp; &#9744; अन्य: ____________ &nbsp; जाँचने वाले: ____________</p>` : ""}
<p class="small">अनुमति वापस लेने के लिए ${esc(a.person)} को ${reach(a, "hi")} पर फ़ोन या मैसेज करें। एक मैसेज काफ़ी है।</p>${foot(a)}`;
}

/* ---------------------------------------------------------------- messages */

const bubble = (title, text) => `<h2>${title}</h2><p class="msg">${text}</p>`;
function messages(a) {
  const n = esc(a.name), p = esc(a.person), r = reach(a, "en"), rh = reach(a, "hi");
  const en = a.items.map((id) => ITEMS[id].en.toLowerCase().replace(/^pan /, "PAN ")).join("; "), hi = a.items.map((id) => ITEMS[id].hi).join("; ");
  return `${head(a, "WhatsApp and SMS messages", "Copy, paste and send. Send one message to one person or a broadcast list, not to a group.")}
${bubble("1. To people already in your records", `Hello from ${n}. We hold some information about you: ${en}. We use it only to serve you, bill you and keep the records the law asks for. You can ask to see, correct or delete it, or take back your permission, at any time. Just message ${p} on ${r}. If our answer does not satisfy you, you can complain to the Data Protection Board of India, ${BOARD_SITE}.`)}
${bubble("1. पहले से मौजूद ग्राहकों के लिए", `नमस्ते, ${n} की ओर से। हमारे पास आपकी यह जानकारी है: ${hi}। हम इसका उपयोग केवल आपकी सेवा, बिल और क़ानून के अनुसार ज़रूरी रिकॉर्ड के लिए करते हैं। आप इसे कभी भी देखने, ठीक कराने या मिटाने को कह सकते हैं, या अपनी अनुमति वापस ले सकते हैं। ${p} को ${rh} पर मैसेज करें। जवाब से संतुष्ट न होने पर आप भारतीय डेटा संरक्षण बोर्ड (${BOARD_SITE}) से शिकायत कर सकते हैं।`)}
${a.offers ? bubble("2. To ask before sending offers", `Hello from ${n}. May we send you offers and news on this number, about twice a month? Reply YES to agree. If you don't reply, we won't send them. You can reply STOP at any time.`) + bubble("2. ऑफ़र भेजने से पहले पूछने के लिए", `नमस्ते, ${n} की ओर से। क्या हम आपको इस नंबर पर महीने में लगभग दो बार ऑफ़र और समाचार भेज सकते हैं? सहमत हों तो YES लिखें। जवाब न मिलने पर हम नहीं भेजेंगे। आप कभी भी STOP लिखकर बंद करा सकते हैं।`) : ""}
${bubble("3. When someone says stop", `Done. We have taken you off our list and will not send you offers. We may still message you about a service you are using. ${n}`)}
${bubble("3. जब कोई बंद करने को कहे", `हो गया। हमने आपका नंबर सूची से हटा दिया है और अब ऑफ़र नहीं भेजेंगे। जो सेवा आप ले रहे हैं, उसके बारे में मैसेज आ सकता है। ${n}`)}
${bubble("4. When someone asks to see, correct or delete their information", `We have received your request today. We will answer as soon as we can, and no later than 90 days. To keep your information safe we may first confirm that it is you. Questions: ${p}, ${r}.`)}
${bubble("4. जब कोई अपनी जानकारी देखने, ठीक कराने या मिटाने को कहे", `आपका अनुरोध आज मिल गया है। हम जल्द से जल्द, और अधिकतम 90 दिन में जवाब देंगे। आपकी जानकारी की सुरक्षा के लिए हम पहले पुष्टि कर सकते हैं कि अनुरोध आपका ही है। संपर्क: ${p}, ${rh}।`)}
${bubble("5. When you can delete only part of it", `We have deleted the information we no longer need. The law asks us to keep some records for a set time, such as [bills / treatment records]. We will keep only those, use them for nothing else, and delete them when the time ends. ${p}, ${r}.`)}
${bubble("5. जब केवल कुछ जानकारी मिटाई जा सके", `जिस जानकारी की ज़रूरत नहीं रही, वह हमने मिटा दी है। क़ानून के अनुसार कुछ रिकॉर्ड तय समय तक रखने होते हैं, जैसे [बिल / इलाज के रिकॉर्ड]। हम केवल वही रखेंगे, किसी और काम में नहीं लेंगे और समय पूरा होने पर मिटा देंगे। ${p}, ${rh}।`)}
${foot(a)}`;
}

/* ---------------------------------------------------------------- the rest */

function requests(a) {
  const rows = Array.from({ length: 9 }, (_, i) => `<tr class="tall"><td>${i + 1}</td>${"<td></td>".repeat(6)}</tr>`).join("");
  return `${head(a, "Request form and register", "निजी जानकारी से जुड़ा अनुरोध")}
<p>Fill this in when someone asks about their information. Don't make them fill it in: a phone call or message counts as a request.</p>
<div class="two">${blank("Name / नाम")}${blank("Mobile / मोबाइल")}</div>
<p>The person wants to / अनुरोध:</p>
${box("See what information we have / जानकारी देखना")}${box("Correct or update it / ठीक या अपडेट कराना")}${box("Delete it / मिटाना")}${box("Take back permission / अनुमति वापस लेना")}${box("Name another person to act for them / किसी को नामित करना")}${box("Make a complaint / शिकायत करना")}
<div class="two">${blank("Received by and date / किसने लिया, तारीख़")}${blank("Answer by (within 90 days) / जवाब की अंतिम तारीख़")}</div>
<h2>Register</h2><table class="grid"><thead><tr><th>No.</th><th>Date</th><th>Name</th><th>What they asked</th><th>What we did</th><th>Date answered</th><th>Sign</th></tr></thead><tbody>${rows}</tbody></table>
<p class="small">Every reply must carry the contact of the person who answers privacy questions: ${esc(a.person)}, ${reach(a, "en")}.</p>${foot(a)}`;
}

function dataRegister(a) {
  const rows = a.items.map((id) => `<tr><td>${ITEMS[id].en}</td><td>${ITEMS[id].why.en}</td><td></td><td></td><td>${KEEP[ITEMS[id].keep]}</td></tr>`).join("");
  return `${head(a, "Our data register", "One page that shows what you hold, where it is and when it goes")}
<table class="grid"><thead><tr><th>What</th><th>Why</th><th>Where it is kept (write it in)</th><th>Who can open it (write it in)</th><th>When to delete it</th></tr></thead><tbody>${rows}${a.cctv ? "<tr><td>CCTV recordings</td><td>Safety of the premises</td><td></td><td></td><td>Set the recorder's period with your lawyer's advice, because of the 1-year rule below</td></tr>" : ""}</tbody></table>
<p><strong>Goes outside the business to:</strong> ${a.shares.length ? shares(a, "en") : "no one"}.</p>
<p><strong>The 1-year rule.</strong> Rule 8(3) of the DPDP Rules asks businesses to keep personal data and the logs of its use for at least 1 year from the date of use, for certain government purposes. So stop using data when someone asks, but check this rule with your adviser before you erase the last copy.</p>
<p>The periods above are starting points. Confirm them with your accountant or lawyer, then sign.</p>
<div class="two">${blank("Checked by")}${blank("Date. Check again in 12 months")}</div>${foot(a)}`;
}

function breach(a) {
  const n = esc(a.name), p = esc(a.person);
  return `${head(a, "If data is lost or leaked: the first 72 hours", "Keep this page where your staff can find it")}
<p>A lost phone, a hacked account, a report sent to the wrong number or a stolen register that you also keep on a computer can all count.</p>
<ol><li><strong>First hour.</strong> Tell ${p} on ${esc(a.phone)}. Change passwords, sign out other devices and lock or erase the lost phone. Don't delete evidence.</li>
<li><strong>Write down</strong> what happened, when, whose information it was, how many people and who found out.</li>
<li><strong>Without delay, tell each affected person</strong> with the message below.</li>
<li><strong>Without delay, tell the Data Protection Board of India</strong> (${BOARD_SITE}) what happened, when, where, how large it is and the likely effect.</li>
<li><strong>Within 72 hours of knowing, send the Board the full report:</strong> updated details, the cause, what you did to limit harm, what you found about who caused it, how you will stop it happening again, and a report on the messages you sent to people.</li>
<li><strong>If money or accounts are at risk,</strong> tell the bank and call the cyber crime helpline, 1930. Ask your adviser whether CERT-In must also be told. Its time limit is much shorter, 6 hours.</li></ol>
${bubble("Message to each affected person", `Important message from ${n}. On [date and time], [what happened, for example: a phone with our customer list was stolen]. The information involved is [list]. This may lead to [for example: unwanted calls or fraud messages]. We have [what you did]. Please [what they should do, for example: do not share any OTP and ignore calls that claim to be from us]. Questions: ${p}, ${reach(a, "en")}.`)}
${bubble("प्रभावित व्यक्ति के लिए मैसेज", `${n} की ओर से ज़रूरी सूचना। [तारीख़ और समय] को [क्या हुआ, जैसे: हमारे ग्राहकों की सूची वाला फ़ोन चोरी हो गया]। इसमें आपकी यह जानकारी थी: [सूची]। इससे [जैसे: अनचाहे कॉल या धोखाधड़ी के मैसेज] का ख़तरा हो सकता है। हमने [आपने क्या किया]। कृपया [उन्हें क्या करना चाहिए, जैसे: कोई OTP न बताएँ और हमारे नाम से आने वाले कॉल पर भरोसा न करें]। संपर्क: ${p}, ${reach(a, "hi")}।`)}
<p class="small">These duties start on ${START_DATE.en}. The law has no minimum size for a breach: even one person's data counts.</p>${foot(a)}`;
}

function staff(a) {
  return `${head(a, "Staff promise / कर्मचारी का वचन", "One copy for each person who can see customer information")}
<ol><li>I will use people's information only for my work.<br><span lang="hi">मैं लोगों की जानकारी का उपयोग केवल अपने काम के लिए करूँगा/करूँगी।</span></li>
<li>I will not copy, photograph or forward it to my own phone, email or any group.<br><span lang="hi">मैं इसकी कॉपी या फ़ोटो नहीं लूँगा/लूँगी और इसे अपने फ़ोन, ईमेल या किसी ग्रुप में नहीं भेजूँगा/भेजूँगी।</span></li>
<li>I will not share passwords, and I will lock the screen and put registers away.<br><span lang="hi">मैं पासवर्ड किसी को नहीं बताऊँगा/बताऊँगी, स्क्रीन लॉक रखूँगा/रखूँगी और रजिस्टर सँभालकर रखूँगा/रखूँगी।</span></li>
<li>If someone asks to see, correct or delete their information, I will tell ${esc(a.person)} the same day.<br><span lang="hi">कोई अपनी जानकारी देखने, ठीक कराने या मिटाने को कहे तो मैं उसी दिन ${esc(a.person)} को बताऊँगा/बताऊँगी।</span></li>
<li>If anything is lost, stolen or sent to the wrong person, I will say so at once.<br><span lang="hi">कुछ खो जाए, चोरी हो जाए या ग़लत व्यक्ति को चला जाए तो मैं तुरंत बताऊँगा/बताऊँगी।</span></li>
<li>When I leave, I will return or delete everything I have.<br><span lang="hi">काम छोड़ते समय मैं सारी जानकारी लौटा दूँगा/दूँगी या मिटा दूँगा/दूँगी।</span></li></ol>
<div class="two">${blank("Name / नाम")}${blank("Work / काम")}</div><div class="two">${blank("Signature / हस्ताक्षर")}${blank("Date / तारीख़")}</div>${foot(a)}`;
}

function vendor(a) {
  return `${head(a, "Letter to a company that handles data for you", "For your software, app, billing, courier or payroll provider")}
<div class="two">${blank("To")}${blank("Date")}</div>
<p>You handle personal information of our ${a.trade.people.en} on our behalf. The Digital Personal Data Protection Act, 2023 makes us responsible for it, so we ask you to confirm these points in writing:</p>
<ol><li>You use the information only to provide the service we asked for, and not for your own marketing.</li><li>You protect it with access controls, encryption or similar measures, backups and logs, and you keep the logs for at least 1 year.</li><li>You tell us without delay, and within 24 hours of finding out, about any loss or leak, and you help us report it.</li><li>You help us when a person asks to see, correct or delete their information.</li><li>You tell us which other companies you pass it to, and they accept the same duties.</li><li>When we stop using your service, you give us a copy and then delete it, except where the law asks you to keep it.</li></ol>
<p>Please sign and return one copy. If your standard terms already cover this, send us the clause.</p>
<div class="two"><div><p><strong>For ${esc(a.name)}</strong></p>${blank("Name and signature")}</div><div><p><strong>For the provider</strong></p>${blank("Name and signature")}</div></div>
<p class="small">If you are the provider and a client asks you for this promise, sign on the right-hand side.</p>${foot(a)}`;
}

function cctv(a) {
  return `<div class="sign"><p class="biz">${esc(a.name)}</p><h1>CCTV in use</h1><p class="big">Cameras record this area for safety.</p><h1 lang="hi">यहाँ CCTV कैमरे लगे हैं</h1><p class="big" lang="hi">सुरक्षा के लिए इस जगह की रिकॉर्डिंग होती है।</p><p>Questions / संपर्क: <strong>${esc(a.person)}</strong>, ${reach(a, "en")}</p></div>${foot(a)}`;
}

function web(a) {
  return `${head(a, "Privacy page for your website", "Paste this into a page called Privacy, and link it at the bottom of every page and beside every form")}
<h2>Privacy notice of ${esc(a.name)}</h2>
<p>${esc(a.name)}, ${esc(a.address)}, decides how your personal information is used. This notice covers our ${a.trade.people.en} and visitors to our website.</p>
<h2>What we collect and why</h2><ul>${a.items.map((id) => `<li><strong>${ITEMS[id].en}.</strong> ${ITEMS[id].why.en}.</li>`).join("")}</ul>
<h2>Who receives it</h2><p>${a.shares.length ? `We share it only with ${shares(a, "en")}, as needed for the work above, and when the law requires it.` : "We don't share it outside our business unless the law requires it."} We do not sell it.</p>
<h2>Cookies and trackers</h2><p>[Write what your website uses. If it uses none, write: This website does not use tracking cookies.]</p>
<h2>How long we keep it</h2><p>For as long as we need it for the purposes above or the law asks us to keep it. Then we delete it.</p>
${a.children ? "<h2>Children</h2><p>We ask a parent or lawful guardian for permission before we use the information of anyone under 18. We do not aim advertising at children.</p>" : ""}
<h2>Your rights</h2><p>You can ask for a summary of your information and who received it, have it corrected, updated or deleted, take back your permission, and name someone to act for you if you die or cannot act for yourself. Write to or call ${esc(a.person)}: ${reach(a, "en")}. Tell us the phone number or email you used with us so we can find your record. We answer within 90 days.</p>
<h2>Complaints</h2><p>Please tell us first. If our answer does not satisfy you, you can complain to the Data Protection Board of India, ${BOARD_SITE}.</p>
<p>You can ask us for this notice in English or in any language listed in the Eighth Schedule to the Constitution of India.</p>${foot(a)}`;
}

function start(a) {
  const steps = [
    `Read the notice and check that it is true for ${esc(a.name)}. Change anything that is not.`,
    "Put the notice up where people give you their details. Use the language your customers read.",
    "Attach the permission form to your admission, registration or booking form. Keep the signed forms together.",
    a.children ? "For anyone under 18, get a parent's signature and note how you checked that the parent is an adult." : "",
    "If an adult with a disability has a lawful guardian, ask the guardian to sign, and look at the paper that appoints them.",
    "Send message 1 to the people already in your records.",
    a.offers ? "Before the next offer, send message 2. From then on, send offers only to those who said yes." : "",
    "Fill in the two empty columns of the data register: where each thing is kept and who can open it.",
    "Ask each staff member to sign the staff promise.",
    "Send the vendor letter to each company whose software or app holds your data.",
    a.cctv ? "Put up the CCTV sign at each entrance." : "",
    a.website ? "Add the privacy page to your website and link it beside every form." : "",
    "Show everyone the page on lost data. Say who to call.",
    "Set a reminder to check all of this again in 12 months."
  ].filter(Boolean);
  return `${head(a, "Start here", "What to do, in order. Most of it fits in one afternoon.")}${steps.map((s) => box(s)).join("")}
${a.trade.id === "clinic" ? "<h2>Patients under 18</h2><p>The Rules let a clinic or health professional use a child's details without a parent's consent, but only as far as needed to protect the child's health. Use the parent's part of the form for everything else, such as photos and offers.</p>" : ""}
<h2>What this pack does not do</h2><p>These papers are templates filled in with your answers. They are not legal advice, and having them does not by itself make you compliant: you have to do what they say. Large companies, hospitals and anyone with an unusual use of data should have a lawyer read them first.</p>
<p>If a customer asks for the notice in another Indian language, the law gives them that choice. This pack has English and Hindi. Have the notice translated by someone you trust.</p>
<p class="small">Based on the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025, as read on ${LAW_CHECKED}. Most duties start on ${START_DATE.en}.</p>${foot(a)}`;
}

/* ---------------------------------------------------------------- pack */

const DOCS = [
  { id: "start", title: "Start here: a one-afternoon checklist", lang: "en", make: start },
  { id: "notice-en", title: "Notice for your wall or counter, English", lang: "en", free: true, make: noticeEn },
  { id: "notice-hi", title: "Notice for your wall or counter, Hindi", lang: "hi", make: noticeHi },
  { id: "consent-en", title: "Permission form, English", lang: "en", make: consentEn },
  { id: "consent-hi", title: "Permission form, Hindi", lang: "hi", make: consentHi },
  { id: "messages", title: "WhatsApp and SMS messages, English and Hindi", lang: "en", make: messages },
  { id: "requests", title: "Request form and register", lang: "en", make: requests },
  { id: "register", title: "Data register, filled in for you", lang: "en", make: dataRegister },
  { id: "breach", title: "Lost or leaked data: the first 72 hours", lang: "en", make: breach },
  { id: "staff", title: "Staff promise, English and Hindi", lang: "en", make: staff },
  { id: "vendor", title: "Letter to your software and app companies", lang: "en", make: vendor },
  { id: "web", title: "Privacy page for your website", lang: "en", make: web },
  { id: "cctv", title: "CCTV sign, English and Hindi", lang: "en", make: cctv, when: (a) => a.cctv }
];
export const DOC_LIST = DOCS.map(({ id, title, free }) => ({ id, title, free: Boolean(free) }));

export function buildPack(raw, { paid = false } = {}) {
  const a = cleanAnswers(raw);
  return DOCS.filter((d) => (!d.when || d.when(a)) && (paid || d.free)).map((d) => ({ id: d.id, title: d.title, lang: d.lang, html: d.make(a) }));
}

/** Answers for the worked example each trade page shows. */
export const exampleAnswers = (trade) => ({
  trade: trade.id, name: `Example ${trade.en.split(/,| or /)[0]}`, address: "12 Station Road, Raipur 492001", person: "Owner's name", phone: "98765 43210",
  items: trade.items, shares: trade.shares, children: trade.children, cctv: trade.cctv, offers: true
});
export { TRADES };
