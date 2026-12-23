// Search guides under belvoid.com/dpdp: each gives away text that is useful by itself. Used by dpdp-pages.mjs.
import { START_DATE, LAW_CHECKED } from "../api/_lib/dpdp-content.js";
import { PLANS } from "../api/_lib/dpdp-plans.js";

const ONE = PLANS.single.price;
const copy = (text, lang = "en") => `<blockquote class="copy" lang="${lang}">${text.trim().split("\n\n").map((p) => `<p>${p.trim().replace(/\n/g, "<br>")}</p>`).join("")}</blockquote>`;
const legal = `<p class="note">This page explains the law in general and isn't legal advice. Checked against the DPDP Act, 2023 and the DPDP Rules, 2025 on ${LAW_CHECKED}.</p>`;

export const GUIDES = [
  {
    key: "consent-form-format", name: "Consent form format", title: "DPDP consent form format in English and Hindi, free to copy",
    description: "A short DPDP consent form you can copy, in English and Hindi, with the parent's part for under 18s and the mistakes that make consent weak.",
    heading: "DPDP consent form format", intro: "Copy this text, fill in the brackets and add it to your admission, registration or booking form.",
    toc: [["english", "English"], ["hindi", "हिन्दी"], ["child", "Under 18"], ["mistakes", "Common mistakes"], ["notice", "The notice comes first"]],
    content: `
<h2 id="english">English</h2>
${copy(`I have read the notice of [business name] about my personal information, or it was read to me.

☐ I agree that [business name] may use my [name, mobile number, address] to [give me the service I asked for and send me bills].

☐ Optional: send me offers on WhatsApp or by phone.

☐ Optional: you may use my photo on your social media.

I can take back any of these permissions by calling or messaging [phone number].

Name, signature, date`)}
<h2 id="hindi">हिन्दी</h2>
${copy(`मैंने अपनी निजी जानकारी के बारे में [व्यवसाय का नाम] की सूचना पढ़ ली है, या मुझे पढ़कर सुनाई गई है।

☐ मैं अनुमति देता/देती हूँ कि [व्यवसाय का नाम] मेरी यह जानकारी: [नाम, मोबाइल नंबर, पता], इस काम के लिए उपयोग करे: [माँगी गई सेवा देना और बिल भेजना]।

☐ इच्छा हो तो: मुझे WhatsApp या फ़ोन पर ऑफ़र भेजें।

☐ इच्छा हो तो: मेरी फ़ोटो अपने सोशल मीडिया पर लगाएँ।

मैं इनमें से कोई भी अनुमति [फ़ोन नंबर] पर फ़ोन या मैसेज करके वापस ले सकता/सकती हूँ।

नाम, हस्ताक्षर, तारीख़`, "hi")}
<h2 id="child">If the person is under 18</h2>
<p>A parent or lawful guardian has to agree, and you have to check that this person is an adult. Add this:</p>
${copy(`I am the parent or lawful guardian of [child's name] and I am over 18. I agree to the use of my child's information as described above.

Parent's name, relationship, signature, date

Office use: how we checked that the parent is an adult: ______`)}
<h2 id="mistakes">Mistakes that make consent weak</h2>
<ul>
<li><strong>Boxes ticked in advance.</strong> The person has to act to say yes.</li>
<li><strong>One signature for everything.</strong> Keep offers and photos apart from the service.</li>
<li><strong>"No consent, no service" for things you don't need.</strong> Consent covers only what the purpose needs.</li>
<li><strong>No way back.</strong> Taking permission back must be about as easy as giving it.</li>
<li><strong>No record.</strong> If there is a dispute, you have to show that you gave the notice and got the consent. Keep the signed form.</li>
</ul>
<h2 id="notice">The notice comes first</h2>
<p>A consent form alone is not enough. Before or with it, give a separate notice that lists what you collect, why, how to use the rights and how to complain to the Data Protection Board.</p>
<p><a class="btn btn-solid" href="/dpdp#make">Make the notice free</a></p>
<p>The <a href="/dpdp#papers">DPDP Pack</a> fills in the notice, both consent forms and ten more papers with your details for ${ONE}.</p>
${legal}`
  },
  {
    key: "whatsapp-messages", name: "WhatsApp and the DPDP Act", title: "Can a business message customers on WhatsApp under the DPDP Act?",
    description: "When you can message customers on WhatsApp under the DPDP Act, when you need a yes first, and messages to copy in English and Hindi.",
    heading: "WhatsApp messages and the DPDP Act", intro: "You can keep using WhatsApp. What changes is which messages need a yes, and how easily people can say stop.",
    toc: [["when", "When you need a yes"], ["ask", "Ask before offers"], ["old", "Your old list"], ["groups", "Groups and bought lists"]],
    content: `
<h2 id="when">When you need a yes</h2>
<div class="table-wrap fit"><table><thead><tr><th scope="col">Message</th><th scope="col">What to do</th></tr></thead><tbody>
<tr><td>Order ready, appointment, class timing, bill</td><td>Fine when the person gave you the number for that service. Say so in your notice.</td></tr>
<tr><td>Festival offers, new courses, discounts</td><td>Ask first and note the answer. A number given for a bill is not a yes to offers.</td></tr>
<tr><td>A student's marks or a patient's report</td><td>Send it only to the right person. Check the number first.</td></tr>
<tr><td>Offers aimed at children</td><td>Don't. The Act bars advertising targeted at children.</td></tr>
<tr><td>A list you bought</td><td>Don't. You can't show that those people agreed.</td></tr>
</tbody></table></div>
<p>Bulk SMS and sales calls also have their own TRAI registration rules, which the DPDP Act does not replace.</p>
<h2 id="ask">Ask before you send offers</h2>
${copy(`Hello from [business name]. May we send you offers on this number, about twice a month? Reply YES to agree. If you don't reply, we won't send them. You can reply STOP at any time.`)}
${copy(`नमस्ते, [व्यवसाय का नाम] की ओर से। क्या हम आपको इस नंबर पर महीने में लगभग दो बार ऑफ़र भेज सकते हैं? सहमत हों तो YES लिखें। जवाब न मिलने पर हम नहीं भेजेंगे। आप कभी भी STOP लिखकर बंद करा सकते हैं।`, "hi")}
<p>Keep a list of who said yes and when. When someone says stop, take them off the same day.</p>
<h2 id="old">Your old customer list</h2>
<p>If people agreed before the law starts on ${START_DATE.en}, you can go on using their details for that purpose until they take the permission back. You do have to send them a notice as soon as you reasonably can. It says what you hold, why, how to use their rights and how to complain to the Data Protection Board.</p>
<h2 id="groups">Groups and broadcast lists</h2>
<p>A WhatsApp group shows each member's number to all the others. For customers, parents or patients, use a broadcast list so that numbers stay private.</p>
<p><a class="btn btn-solid" href="/dpdp#make">Make your notice free</a></p>
<p>The <a href="/dpdp#papers">DPDP Pack</a> has the notice message for old customers, the replies for requests to delete and 12 other papers, for ${ONE}.</p>
${legal}`
  },
  {
    key: "hindi-notice-format", name: "सूचना का नमूना", title: "DPDP सूचना का नमूना हिन्दी में, मुफ़्त कॉपी करें", lang: "hi",
    description: "दुकान, कोचिंग, क्लिनिक या जिम के लिए DPDP प्राइवेसी नोटिस का हिन्दी नमूना। कॉपी करें, अपनी जानकारी भरें और काउंटर पर लगाएँ।",
    heading: "DPDP सूचना का नमूना हिन्दी में", intro: `इसे कॉपी करें, कोष्ठक में अपनी जानकारी भरें और वहाँ लगाएँ जहाँ ग्राहक अपनी जानकारी देते हैं। मुख्य नियम ${START_DATE.hi} से लागू होंगे।`,
    toc: [["sample", "नमूना"], ["must", "क्या लिखना ज़रूरी है"], ["where", "कहाँ लगाएँ"]],
    content: `
<h2 id="sample">नमूना</h2>
${copy(`<strong>[व्यवसाय का नाम]: हम आपकी निजी जानकारी का उपयोग कैसे करते हैं</strong>

हम क्या लेते हैं और क्यों:
नाम: यह जानने के लिए कि हम किसकी सेवा कर रहे हैं
मोबाइल नंबर: आपकी सेवा के बारे में फ़ोन या मैसेज करने के लिए
[और जो भी लेते हैं]: [उसका कारण]

हम आपकी जानकारी बेचते नहीं हैं। काम पूरा होने और क़ानूनी समय बीतने के बाद हम इसे मिटा देते हैं।

आप अपनी जानकारी देखने, ठीक कराने या मिटाने को कह सकते हैं और अपनी अनुमति कभी भी वापस ले सकते हैं।

संपर्क: [नाम], [फ़ोन नंबर]

हम 90 दिन के भीतर जवाब देते हैं। संतुष्ट न होने पर आप भारतीय डेटा संरक्षण बोर्ड (Data Protection Board of India) से शिकायत कर सकते हैं।`, "hi")}
<h2 id="must">सूचना में क्या लिखना ज़रूरी है</h2>
<ul>
<li>आप जो जानकारी लेते हैं, उसकी पूरी सूची, और हर चीज़ का कारण।</li>
<li>अनुमति वापस लेने का तरीक़ा। यह अनुमति देने जितना ही आसान हो।</li>
<li>अपने अधिकारों का उपयोग करने का तरीक़ा और संपर्क।</li>
<li>डेटा संरक्षण बोर्ड से शिकायत करने का तरीक़ा।</li>
</ul>
<p>भाषा सरल रखें। सूचना अलग से दें, उसे नियम और शर्तों के बीच न छिपाएँ। वही लिखें जो सच में करते हैं।</p>
<h2 id="where">कहाँ लगाएँ</h2>
<p>काउंटर, रिसेप्शन या दाख़िले की मेज़ पर, और वेबसाइट के हर फ़ॉर्म के पास। केवल दीवार पर लगाना काफ़ी नहीं है: जिससे अनुमति ले रहे हों, उसे सूचना दिखाएँ या दें।</p>
<p><a class="btn btn-solid" href="/dpdp#make">अपने नाम से सूचना बनाएँ</a></p>
<p>अंग्रेज़ी सूचना मुफ़्त बनती है। हिन्दी सूचना, अनुमति पत्र, WhatsApp मैसेज और बाक़ी काग़ज़ <a href="/dpdp/hindi">DPDP Pack</a> में ${ONE} में मिलते हैं।</p>
<p class="note">यह सामान्य जानकारी है, क़ानूनी सलाह नहीं।</p>`
  }
];
