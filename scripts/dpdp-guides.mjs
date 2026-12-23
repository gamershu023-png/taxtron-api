// Search guides under belvoid.com/dpdp: each gives away text that is useful by itself. Used by dpdp-pages.mjs.
import { START_DATE, LAW_CHECKED, BOARD_SITE } from "../api/_lib/dpdp-content.js";
import { PLANS } from "../api/_lib/dpdp-plans.js";

const ONE = PLANS.single.price;
const copy = (text, lang = "en") => `<blockquote class="copy" lang="${lang}">${text.trim().split("\n\n").map((p) => `<p>${p.trim().replace(/\n/g, "<br>")}</p>`).join("")}</blockquote>`;
const legal = `<p class="note">This page explains the law in general and isn't legal advice. Checked against the DPDP Act, 2023 and the DPDP Rules, 2025 on ${LAW_CHECKED}.</p>`;

export const GUIDES = [
  {
    key: "consent-form-format", name: "Consent form format", title: "DPDP consent form format, English and Hindi",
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
    key: "whatsapp-messages", name: "WhatsApp and the DPDP Act", title: "WhatsApp messages to customers under the DPDP Act",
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
नाम: यह जानने के लिए कि हम किसे सेवा दे रहे हैं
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
  },
  {
    key: "parent-consent-form", name: "Parent consent form", title: "Parent consent form for coaching and schools (DPDP)",
    description: "A parent consent form for students under 18, in English and Hindi, with how to check the parent and separate permission for topper photos.",
    heading: "Parent consent form for coaching classes and schools", intro: "The DPDP Act treats everyone under 18 as a child. Copy this form and add it to your admission form.",
    toc: [["english", "English"], ["hindi", "हिन्दी"], ["check", "Check the parent"], ["photos", "Topper photos"], ["exempt", "What schools may do without it"]],
    content: `
<h2 id="english">English</h2>
${copy(`I am the parent or lawful guardian of [student's name] and I am over 18. I have read the notice of [centre's name] about personal information, or it was read to me.

☐ I agree that [centre's name] may use my child's [name, date of birth, class, attendance, marks] and my [name, mobile number] for [admission, teaching, tests and progress reports].

☐ Optional: you may publish my child's name, photo and result on your banners, website and social media.

☐ Optional: send me news of new courses on WhatsApp or by phone.

I can take back any of these permissions by calling or messaging [phone number].

Parent's name, relationship, signature, date`)}
<h2 id="hindi">हिन्दी</h2>
${copy(`मैं [विद्यार्थी का नाम] का पिता/की माता या क़ानूनी अभिभावक हूँ और मेरी उम्र 18 साल से अधिक है। मैंने निजी जानकारी के बारे में [सेंटर का नाम] की सूचना पढ़ ली है, या मुझे पढ़कर सुनाई गई है।

☐ मैं अनुमति देता/देती हूँ कि [सेंटर का नाम] मेरे बच्चे की यह जानकारी: [नाम, जन्म तिथि, कक्षा, उपस्थिति, अंक], और मेरा [नाम, मोबाइल नंबर], इस काम के लिए उपयोग करे: [प्रवेश, पढ़ाई, टेस्ट और प्रगति की जानकारी]।

☐ इच्छा हो तो: मेरे बच्चे का नाम, फ़ोटो और परिणाम अपने बैनर, वेबसाइट और सोशल मीडिया पर लगाएँ।

☐ इच्छा हो तो: मुझे नए कोर्स की जानकारी WhatsApp या फ़ोन पर दें।

मैं इनमें से कोई भी अनुमति [फ़ोन नंबर] पर फ़ोन या मैसेज करके वापस ले सकता/सकती हूँ।

अभिभावक का नाम, रिश्ता, हस्ताक्षर, तारीख़`, "hi")}
<h2 id="check">Check that the parent is an adult</h2>
<p>Rule 10 asks you to check that the person who says yes is an identifiable adult. You can rely on identity and age details you already hold and trust, or on details the parent chooses to give you, such as an ID or DigiLocker.</p>
<p>At an admission desk, look at the ID, write down what kind it was, the date and who checked it. You don't need to keep a copy for this.</p>
<h2 id="photos">Topper photos and results</h2>
<p>A student can be taught without appearing on a banner, so ask for that permission separately and accept a no. If the family changes its mind, take the photo down from your pages. The Act also bars advertising targeted at children, so aim course offers at parents.</p>
<h2 id="exempt">What the Rules allow without consent</h2>
<p>The Fourth Schedule lets an educational institution track attendance and behaviour for its educational activities, or for the safety of enrolled children, without the parent's consent. The Rules describe such an institution as a place of learning that imparts education, including vocational education. The exception doesn't cover photos, marketing or a general app that collects more than this. If you run a coaching centre, take the consent anyway: it is simple, and it settles the question.</p>
<p><a class="btn btn-solid" href="/dpdp?trade=coaching#make">Make the notice for your centre free</a></p>
<p>The <a href="/dpdp#papers">DPDP Pack</a> fills in this form in both languages, with the notice, messages and staff promise, for ${ONE}. Read more for <a href="/dpdp/coaching-classes">coaching classes</a> and <a href="/dpdp/schools">schools</a>.</p>
${legal}`
  },
  {
    key: "patient-consent-form", name: "Patient consent form for clinics", title: "Patient data consent form for clinics (DPDP Act)",
    description: "A short data consent form for clinics, dentists and labs in English and Hindi, plus what to do with reports on WhatsApp and old records.",
    heading: "Patient data consent form for clinics", intro: "This form covers patient information. It does not replace the consent you take before a procedure or treatment.",
    toc: [["english", "English"], ["hindi", "हिन्दी"], ["children", "Patients under 18"], ["reports", "Reports on WhatsApp"], ["delete", "When a patient says delete"]],
    content: `
<h2 id="english">English</h2>
${copy(`I have read the notice of [clinic's name] about my personal information, or it was read to me.

☐ I agree that [clinic's name] may use my [name, age, mobile number, health history, prescriptions, test reports] to [examine and treat me, follow up and prepare bills].

☐ Optional: send my reports on WhatsApp to this number: ____________

☐ Optional: send me health camp news and offers.

I can take back any of these permissions by calling or messaging [phone number].

Name, signature, date`)}
<h2 id="hindi">हिन्दी</h2>
${copy(`मैंने अपनी निजी जानकारी के बारे में [क्लिनिक का नाम] की सूचना पढ़ ली है, या मुझे पढ़कर सुनाई गई है।

☐ मैं अनुमति देता/देती हूँ कि [क्लिनिक का नाम] मेरी यह जानकारी: [नाम, उम्र, मोबाइल नंबर, पुरानी बीमारियाँ, पर्चे, जाँच रिपोर्ट], इस काम के लिए उपयोग करे: [जाँच, इलाज, आगे की देखभाल और बिल]।

☐ इच्छा हो तो: मेरी रिपोर्ट WhatsApp पर इस नंबर पर भेजें: ____________

☐ इच्छा हो तो: मुझे स्वास्थ्य शिविर की जानकारी और ऑफ़र भेजें।

मैं इनमें से कोई भी अनुमति [फ़ोन नंबर] पर फ़ोन या मैसेज करके वापस ले सकता/सकती हूँ।

नाम, हस्ताक्षर, तारीख़`, "hi")}
<h2 id="children">Patients under 18</h2>
<p>The Fourth Schedule lets a clinic or health professional use a child's information without a parent's verifiable consent, as far as that is needed to protect the child's health. For anything else, such as photos or offers, a parent has to agree first.</p>
<p>In a medical emergency, the Act lets you use a patient's information without consent.</p>
<h2 id="reports">Reports on WhatsApp</h2>
<ul>
<li>Read the number back to the patient before you send the first report.</li>
<li>Send it to the patient or the person they named, never to a group.</li>
<li>Send from the clinic's phone, not from a staff member's own phone.</li>
<li>If a report goes to the wrong number, treat it as a data breach. <a href="/dpdp/data-breach-notice-format">See what to send</a>.</li>
</ul>
<h2 id="delete">When a patient says delete</h2>
<p>Stop using the details for offers the same day. You may have to keep the treatment record for a set time under medical rules, so tell the patient what you are keeping and why. Ask your medical council or association which period applies to you.</p>
<p><a class="btn btn-solid" href="/dpdp?trade=clinic#make">Make your clinic's notice free</a></p>
<p>The <a href="/dpdp#papers">DPDP Pack</a> has the notice, this form, a reply for delete requests and ten more papers with your clinic's name, for ${ONE}. Read more for <a href="/dpdp/clinics">clinics</a>.</p>
${legal}`
  },
  {
    key: "data-breach-notice-format", name: "Data breach notice format", title: "Data breach notice format under the DPDP Act",
    description: "What to tell customers and the Data Protection Board when data is lost or leaked, with a message to copy in English and Hindi and the 72-hour list.",
    heading: "Data breach notice format", intro: `From ${START_DATE.en}, a lost phone or a report sent to the wrong person can mean two notices: one to the people affected and one to the Data Protection Board.`,
    toc: [["people", "Message to people"], ["board", "Report to the Board"], ["counts", "What counts"], ["first", "The first hour"]],
    content: `
<h2 id="people">Message to each affected person</h2>
<p>Send it without delay, by the phone number or email they gave you.</p>
${copy(`Important message from [business name]. On [date and time], [what happened, for example: a phone with our customer list was stolen]. The information involved is [list]. This may lead to [for example: unwanted calls or fraud messages]. We have [what you did]. Please [what they should do, for example: do not share any OTP and ignore calls that claim to be from us]. Questions: [name], [phone number].`)}
${copy(`[व्यवसाय का नाम] की ओर से ज़रूरी सूचना। [तारीख़ और समय] को [क्या हुआ, जैसे: हमारे ग्राहकों की सूची वाला फ़ोन चोरी हो गया]। इसमें आपकी यह जानकारी थी: [सूची]। इससे [जैसे: अनचाहे कॉल या धोखाधड़ी के मैसेज] का ख़तरा हो सकता है। हमने [आपने क्या किया]। कृपया [उन्हें क्या करना चाहिए, जैसे: कोई OTP न बताएँ और हमारे नाम से आने वाले कॉल पर भरोसा न करें]। संपर्क: [नाम], [फ़ोन नंबर]।`, "hi")}
<h2 id="board">Report to the Data Protection Board</h2>
<div class="table-wrap fit"><table><thead><tr><th scope="col">When</th><th scope="col">What to send</th></tr></thead><tbody>
<tr><td>Without delay</td><td>What happened, how large it is, when, where and the likely effect.</td></tr>
<tr><td>Within 72 hours of knowing</td><td>Updated details, the events and reasons that led to it, what you did or plan to do to limit harm, what you found about who caused it, how you will stop it happening again, and a report on the messages you sent to people.</td></tr>
</tbody></table></div>
<p>The Board can allow more time if you ask in writing. Its website is ${BOARD_SITE}. Some incidents must also be reported to CERT-In, which has a shorter limit of 6 hours, so ask your adviser about that.</p>
<h2 id="counts">What counts as a breach</h2>
<p>The law sets no minimum size. These can all count:</p>
<ul>
<li>A phone or laptop with customer details is lost or stolen.</li>
<li>A bill, mark sheet or medical report goes to the wrong number.</li>
<li>Someone gets into your email, billing software or WhatsApp.</li>
<li>A former employee takes the customer list.</li>
<li>Ransomware locks your files and you can't open them.</li>
</ul>
<h2 id="first">The first hour</h2>
<ol>
<li>Tell the person in charge.</li>
<li>Change the passwords and sign out other devices. Lock or erase a lost phone from another device.</li>
<li>Write down what happened, when, whose information it was and who found out. Don't delete anything that shows what happened.</li>
<li>If money or accounts are at risk, tell the bank and call the cyber crime helpline, 1930.</li>
</ol>
<p>The <a href="/dpdp#papers">DPDP Pack</a> has this as a one-page plan for your staff, with your names and numbers filled in, along with the notice, forms and messages, for ${ONE}.</p>
${legal}`
  },
  {
    key: "cctv-notice-format", name: "CCTV notice board format", title: "CCTV notice board format, English and Hindi",
    description: "Text for a CCTV sign in English and Hindi for shops, societies, hotels and clinics, where to put it, and who may watch or share the footage.",
    heading: "CCTV notice board format", intro: "Copy this text for your sign. Put it where people see it before they walk into the camera's view.",
    toc: [["text", "Text for the sign"], ["where", "Where to put it"], ["footage", "Who may see footage"], ["keep", "How long to keep it"]],
    content: `
<h2 id="text">Text for the sign</h2>
${copy(`<strong>CCTV in use</strong>
Cameras record this area for safety.
Questions: [name], [phone number]
[Name of the shop, society or hotel]`)}
${copy(`<strong>यहाँ CCTV कैमरे लगे हैं</strong>
सुरक्षा के लिए इस जगह की रिकॉर्डिंग होती है।
संपर्क: [नाम], [फ़ोन नंबर]
[दुकान, सोसाइटी या होटल का नाम]`, "hi")}
<h2 id="where">Where to put it</h2>
<ul>
<li>At every entrance, at eye level, and at the lift or parking gate if cameras cover those.</li>
<li>Never place a camera in a toilet, changing room, trial room or bedroom.</li>
<li>In a housing society, point cameras at common areas and not into a flat's door or window.</li>
<li>Say it in your privacy notice too, because a sign has room for only a few words.</li>
</ul>
<h2 id="footage">Who may see the footage</h2>
<p>Name one or two people. Each time footage is shared, write down the date, who asked, why and what was given. If the police ask, note the officer's name and the request. Don't post clips in a residents' or staff group.</p>
<h2 id="keep">How long to keep it</h2>
<p>Many recorders overwrite after 15 to 30 days. From ${START_DATE.en}, Rule 8(3) of the DPDP Rules asks businesses to keep personal data and its logs for at least one year for certain government purposes. How this applies to CCTV in a small shop or society is not settled, so ask a lawyer before you change the recorder's setting.</p>
<p>The <a href="/dpdp#papers">DPDP Pack</a> prints this sign as a full page with your name and number, along with 12 other papers, for ${ONE}. Read more for <a href="/dpdp/housing-societies">housing societies</a>, <a href="/dpdp/hotels">hotels</a> and <a href="/dpdp/shops">shops</a>.</p>
${legal}`
  },
  {
    key: "checklist", name: "DPDP checklist for CAs and small firms", title: "DPDP Act checklist for small businesses and CAs",
    description: "A ten-point DPDP checklist a CA or adviser can go through with a small business client before 13 May 2027, with the section or rule for each.",
    heading: "DPDP checklist for small businesses", intro: `Ten questions to go through with a client before ${START_DATE.en}. Most name the section or rule they come from.`,
    toc: [["list", "The ten questions"], ["first", "Who should start first"], ["dates", "Dates"], ["papers", "Papers for your clients"]],
    content: `
<h2 id="list">The ten questions</h2>
<ol>
<li><strong>Do you know what details you hold and where?</strong><br>One page that lists each item, why it is kept, where, and who can open it.</li>
<li><strong>Do people get a notice before you ask for consent?</strong><br>A separate notice in plain words that lists each item and its purpose. (Section 5, Rule 3)</li>
<li><strong>Is each consent a clear yes?</strong><br>No boxes ticked in advance. Offers and photos asked separately. Signed forms kept as proof. (Section 6)</li>
<li><strong>Can people take it back easily?</strong><br>One message or call is enough. (Section 6(4))</li>
<li><strong>Do you deal with anyone under 18?</strong><br>A parent agrees, and you note how you checked that the parent is an adult. (Section 9, Rule 10)</li>
<li><strong>Is the data protected?</strong><br>Own logins, screen locks, backups, and access removed when staff leave. Logs kept for a year. (Section 8(5), Rule 6)</li>
<li><strong>Do your software and app companies promise to protect it?</strong><br>A written contract with each one. (Section 8(2), Rule 6)</li>
<li><strong>Would staff know what to do if a phone is lost?</strong><br>A one-page plan. People and the Board told without delay, full report in 72 hours. (Section 8(6), Rule 7)</li>
<li><strong>Who answers requests and complaints?</strong><br>One named person, shown in the notice and in every reply. Complaints answered within 90 days. (Sections 11 to 14, Rules 9 and 14)</li>
<li><strong>What about people already in your records?</strong><br>They get the notice as soon as reasonably possible. You can go on using their details until they say stop. (Section 5(2))</li>
</ol>
<h2 id="first">Who should start first</h2>
<p>Clients who hold children's details, health records or copies of ID have the most to lose: schools, coaching centres, clinics, hotels and housing societies. A shop that only prints bills has much less to do.</p>
<p>Your own office counts too. You hold PAN, bank and payroll details of your clients, their staff and their families.</p>
<h2 id="dates">Dates</h2>
<ul>
<li>13 November 2025: the Rules were published and the Board's provisions started.</li>
<li>13 November 2026: registration of consent managers started.</li>
<li>${START_DATE.en}: notice, consent, security, breach and rights duties start. This date is 18 months after publication.</li>
</ul>
<p>We found no notification that exempts small businesses as of ${LAW_CHECKED}. Section 17(3) lets the government exempt some of them from some duties, so check again before May.</p>
<h2 id="papers">Papers for your clients</h2>
<p>You can make each client's English notice free on the <a href="/dpdp#make">DPDP Pack page</a>. The <a href="/dpdp#price">adviser pack</a> makes all the papers for up to ${PLANS.adviser.businesses} clients for ${PLANS.adviser.price}, once, in English and Hindi, without our name on them.</p>
${legal}`
  }
];
