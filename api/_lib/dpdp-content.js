/**
 * DPDP Pack: the facts and wording that change with the kind of business.
 * Used by dpdp-pack.js (the documents) and scripts/dpdp-pages.mjs (the public pages).
 *
 * Checked on 23 December 2026 against the DPDP Act, 2023 (sections 5 to 14, Schedule) and the
 * DPDP Rules, 2025 (G.S.R. 846(E); rules 3, 6 to 10, 12, 14 and the Fourth Schedule).
 * Most duties start on 13 May 2027. If the law changes, change LAW_CHECKED only after re-reading it.
 */
export const LAW_CHECKED = "23 December 2026";
export const START_DATE = { en: "13 May 2027", hi: "13 मई 2027" };

// keep: which row of KEEP applies when the business decides how long to hold it.
export const ITEMS = {
  name: { en: "Name", hi: "नाम", why: { en: "To know who we are serving", hi: "यह जानने के लिए कि हम किसे सेवा दे रहे हैं" }, keep: "customer" },
  phone: { en: "Mobile number", hi: "मोबाइल नंबर", why: { en: "To call or message you about your service", hi: "आपकी सेवा के बारे में फ़ोन या मैसेज करने के लिए" }, keep: "customer" },
  email: { en: "Email address", hi: "ईमेल पता", why: { en: "To send bills and information about your service", hi: "बिल और सेवा से जुड़ी जानकारी भेजने के लिए" }, keep: "customer" },
  address: { en: "Address", hi: "पता", why: { en: "For our records, bills or delivery", hi: "रिकॉर्ड, बिल या डिलीवरी के लिए" }, keep: "customer" },
  dob: { en: "Date of birth or age", hi: "जन्म तिथि या उम्र", why: { en: "To give the right service for your age", hi: "उम्र के अनुसार सही सेवा देने के लिए" }, keep: "customer" },
  photo: { en: "Photograph", hi: "फ़ोटो", why: { en: "For your identity card or record", hi: "पहचान पत्र या रिकॉर्ड के लिए" }, keep: "customer" },
  id_proof: { en: "Copy of an identity document", hi: "पहचान पत्र की कॉपी", why: { en: "To confirm your identity", hi: "आपकी पहचान की पुष्टि के लिए" }, keep: "id" },
  parent: { en: "Parent or guardian's name and number", hi: "माता-पिता या अभिभावक का नाम और नंबर", why: { en: "To take permission and to reach the family", hi: "अनुमति लेने और परिवार से संपर्क के लिए" }, keep: "customer" },
  class: { en: "School, class and subjects", hi: "स्कूल, कक्षा और विषय", why: { en: "To place the student in the right batch", hi: "विद्यार्थी को सही बैच में रखने के लिए" }, keep: "customer" },
  marks: { en: "Attendance, marks and results", hi: "उपस्थिति, अंक और परिणाम", why: { en: "To teach, and to report progress to the family", hi: "पढ़ाने और परिवार को प्रगति बताने के लिए" }, keep: "customer" },
  health: { en: "Health history and symptoms", hi: "पुरानी बीमारियाँ और लक्षण", why: { en: "To examine and treat you safely", hi: "सुरक्षित जाँच और इलाज के लिए" }, keep: "health" },
  reports: { en: "Prescriptions and test reports", hi: "पर्चे और जाँच रिपोर्ट", why: { en: "To treat you and follow up", hi: "इलाज और आगे की देखभाल के लिए" }, keep: "health" },
  fitness: { en: "Weight, measurements and injuries", hi: "वज़न, नाप और पुरानी चोटें", why: { en: "To plan safe exercise for you", hi: "आपके लिए सुरक्षित व्यायाम तय करने के लिए" }, keep: "customer" },
  skin: { en: "Allergies, skin or hair details", hi: "एलर्जी, त्वचा या बालों की जानकारी", why: { en: "To choose safe products for you", hi: "आपके लिए सुरक्षित उत्पाद चुनने के लिए" }, keep: "customer" },
  biometric: { en: "Fingerprint or face for attendance or entry", hi: "हाज़िरी या प्रवेश के लिए उँगली की छाप या चेहरा", why: { en: "To record attendance or open the door", hi: "हाज़िरी दर्ज करने या प्रवेश देने के लिए" }, keep: "bio" },
  payment: { en: "Payment and bill details", hi: "भुगतान और बिल की जानकारी", why: { en: "To take payment and keep accounts", hi: "भुगतान लेने और हिसाब रखने के लिए" }, keep: "bill" },
  orders: { en: "What you bought or booked", hi: "आपने क्या ख़रीदा या बुक किया", why: { en: "To deliver, exchange, repair or refund", hi: "डिलीवरी, बदलने, मरम्मत या पैसे लौटाने के लिए" }, keep: "bill" },
  vehicle: { en: "Vehicle number", hi: "वाहन नंबर", why: { en: "For parking and security", hi: "पार्किंग और सुरक्षा के लिए" }, keep: "customer" },
  family: { en: "Names of family members or tenants", hi: "परिवार के सदस्यों या किरायेदारों के नाम", why: { en: "To know who lives here", hi: "यह जानने के लिए कि यहाँ कौन रहता है" }, keep: "customer" },
  visitors: { en: "Visitor name, number and time of visit", hi: "आगंतुक का नाम, नंबर और आने का समय", why: { en: "For the safety of residents", hi: "निवासियों की सुरक्षा के लिए" }, keep: "customer" },
  travel: { en: "Travel dates and places", hi: "यात्रा की तारीखें और स्थान", why: { en: "To make your booking", hi: "आपकी बुकिंग करने के लिए" }, keep: "bill" },
  tax: { en: "PAN and tax or financial papers", hi: "पैन और टैक्स या वित्तीय काग़ज़", why: { en: "To do the work you gave us", hi: "आपके दिए काम को पूरा करने के लिए" }, keep: "bill" },
  requirement: { en: "What you are looking for and your budget", hi: "आपकी ज़रूरत और बजट", why: { en: "To show you suitable options", hi: "आपको सही विकल्प दिखाने के लिए" }, keep: "customer" }
};

export const SHARES = {
  software: { en: "the company whose billing or management software we use", hi: "वह कंपनी जिसका बिलिंग या प्रबंधन सॉफ़्टवेयर हम इस्तेमाल करते हैं" },
  accountant: { en: "our accountant", hi: "हमारे अकाउंटेंट" },
  payments: { en: "banks and payment companies", hi: "बैंक व भुगतान कंपनियाँ" },
  courier: { en: "delivery partners", hi: "डिलीवरी करने वाले" },
  lab: { en: "laboratories and doctors involved in your care", hi: "आपके इलाज से जुड़ी लैब और डॉक्टर" },
  board: { en: "examination boards and education authorities", hi: "परीक्षा बोर्ड व शिक्षा विभाग" },
  suppliers: { en: "hotels, airlines or other suppliers needed for your booking", hi: "आपकी बुकिंग के लिए ज़रूरी होटल, एयरलाइन या अन्य सेवा प्रदाता" },
  owners: { en: "property owners or buyers, when you ask us to connect you", hi: "मकान मालिक या ख़रीदार, जब आप हमसे मिलवाने को कहें" }
};

// How long to keep each kind of record. These are starting points for the owner to confirm, and the pack says so.
export const KEEP = {
  customer: "1 year after the last visit or service",
  bill: "As long as tax law asks. Many keep bills for 8 years. Ask your accountant",
  health: "At least 3 years from the last treatment. Your state or council may ask for longer",
  id: "Look at the document and note that you did. If you must keep a copy, 1 year after the service ends, unless another law asks for longer",
  bio: "Stop using it the day the person leaves or says no. Then delete it when the 1-year rule below allows"
};

// What the business does with the details, for rule 3(b)(ii): the goods, services or uses they make possible.
export const SERVICES = {
  coaching: { en: "admission, teaching, tests and progress reports", hi: "प्रवेश, पढ़ाई, टेस्ट और प्रगति की जानकारी" },
  school: { en: "admission, teaching, exams, safety and school records", hi: "प्रवेश, पढ़ाई, परीक्षा, सुरक्षा और स्कूल के रिकॉर्ड" },
  clinic: { en: "appointments, examination, tests, treatment and follow-up", hi: "अपॉइंटमेंट, जाँच, टेस्ट, इलाज और आगे की देखभाल" },
  gym: { en: "membership, training and entry to the centre", hi: "सदस्यता, ट्रेनिंग और सेंटर में प्रवेश" },
  salon: { en: "appointments and hair, skin and beauty services", hi: "अपॉइंटमेंट और बाल, त्वचा व सौंदर्य सेवाएँ" },
  shop: { en: "sales, bills, home delivery, exchange and repairs", hi: "बिक्री, बिल, होम डिलीवरी, सामान बदलना और मरम्मत" },
  online: { en: "orders, payment, delivery, returns and customer support", hi: "ऑर्डर, भुगतान, डिलीवरी, वापसी और ग्राहक सहायता" },
  society: { en: "maintenance bills, security, parking and society records", hi: "मेंटेनेंस बिल, सुरक्षा, पार्किंग और सोसाइटी के रिकॉर्ड" },
  hotel: { en: "booking, check-in, stay and bills", hi: "बुकिंग, चेक-इन, ठहरना और बिल" },
  agent: { en: "property search, bookings and the papers they need", hi: "प्रॉपर्टी की तलाश, बुकिंग और उनके लिए ज़रूरी काग़ज़" },
  office: { en: "the professional work you give us, filings and bills", hi: "आपका सौंपा हुआ काम, फ़ाइलिंग और बिल" }
};
export const BOARD_SITE = "dpbi.gov.in";

const T = (id, slug, en, hi, people, items, shares, extra = {}) => ({ id, slug, en, hi, people, items, shares, ...extra });
export const TRADES = [
  T("coaching", "coaching-classes", "Coaching or tuition centre", "कोचिंग या ट्यूशन सेंटर", { en: "students and parents", hi: "विद्यार्थियों और अभिभावकों" },
    ["name", "phone", "address", "dob", "photo", "parent", "class", "marks", "payment"], ["software", "accountant", "payments"], { children: true, watch: [
      ["Most students are under 18.", "The law treats everyone under 18 as a child. A parent has to say yes, and you have to check that the person saying yes is an adult."],
      ["Topper photos and results need their own permission.", "Putting a student's photo, name or rank on a banner or Instagram is not part of teaching. Ask for it separately, and let the family say no."],
      ["Old enquiry lists count too.", "Numbers collected at school gates or seminars are personal data. Tell people where you got the number and stop messaging when they ask."]] }),
  T("school", "schools", "School or play school", "स्कूल या प्ले स्कूल", { en: "students and parents", hi: "विद्यार्थियों और अभिभावकों" },
    ["name", "phone", "address", "dob", "photo", "id_proof", "parent", "marks", "health", "payment"], ["software", "accountant", "board"], { children: true, watch: [
      ["Schools get a narrow exception.", "The Rules allow schools to track attendance and behaviour for education and for the safety of enrolled children. Advertising and publishing photos are outside it."],
      ["Class WhatsApp groups show every parent's number.", "Use a broadcast list or an announcement group where you can, and remove families who have left."],
      ["School apps and bus trackers hold your data for you.", "You stay responsible for what the app company does. Get their promise in writing. The vendor letter in the pack does this."]] }),
  T("clinic", "clinics", "Clinic, dentist or lab", "क्लिनिक, डेंटिस्ट या लैब", { en: "patients", hi: "मरीज़ों" },
    ["name", "phone", "address", "dob", "health", "reports", "payment"], ["software", "lab", "accountant"], { children: true, watch: [
      ["Reports on WhatsApp go wrong easily.", "Confirm the number before you send a report, and send it only to the patient or the person they named."],
      ["Reception is where most leaks happen.", "An open register shows each patient who came before. Turn it away from the counter or use one slip per patient."],
      ["Medical records have their own rules.", "A patient can ask you to delete data, but you may have to keep treatment records for a set time. The pack has a reply for this."]] }),
  T("gym", "gyms", "Gym, yoga or sports centre", "जिम, योग या स्पोर्ट्स सेंटर", { en: "members", hi: "सदस्यों" },
    ["name", "phone", "dob", "photo", "fitness", "payment"], ["software", "payments"], { watch: [
      ["Fingerprint entry needs a second option.", "If a member doesn't want to give a fingerprint, offer a card or a PIN. A yes that has no other choice is weak consent."],
      ["Transformation photos are advertising.", "Before and after pictures need separate written permission that the member can take back."],
      ["Lapsed members can say stop.", "Renewal offers to old members should carry an easy way out, such as replying STOP."]] }),
  T("salon", "salons", "Salon, spa or beauty parlour", "सैलून, स्पा या ब्यूटी पार्लर", { en: "clients", hi: "ग्राहकों" },
    ["name", "phone", "skin", "orders", "payment"], ["software", "payments"], { watch: [
      ["Birthday and festival offers are marketing.", "Keep that permission separate from the booking. A client can say no to offers and still get a haircut."],
      ["Client photos belong to the client.", "Ask before you post bridal or hair photos, and take them down when asked."],
      ["Staff who leave may take the client list.", "Keep numbers in the salon's phone or software. The staff promise in the pack covers this."]] }),
  T("shop", "shops", "Shop or showroom", "दुकान या शोरूम", { en: "customers", hi: "ग्राहकों" },
    ["name", "phone", "address", "orders", "payment"], ["software", "accountant", "courier", "payments"], { watch: [
      ["You may not need the number.", "Ask for a mobile number only when you use it, for example for a warranty or home delivery. Let a cash customer say no."],
      ["Broadcast lists need a yes.", "Customers who gave a number for a bill did not ask for daily offers. Ask once, and note the answer."],
      ["Credit books are personal data once they are on a phone or computer.", "Don't show one customer's dues to another."]] }),
  T("online", "online-stores", "Online store or website", "ऑनलाइन स्टोर या वेबसाइट", { en: "customers", hi: "ग्राहकों" },
    ["name", "phone", "email", "address", "orders", "payment"], ["software", "courier", "payments"], { watch: [
      ["The notice goes before the button.", "People should see what you collect and why before they press Submit or Pay. Boxes for offers must start empty."],
      ["Ad and analytics tags share data.", "List them, and load them only after the visitor agrees if they follow people around."],
      ["Leaving must be as easy as joining.", "If joining your list takes one tap, stopping should too."]] }),
  T("society", "housing-societies", "Housing society or RWA", "हाउसिंग सोसाइटी या RWA", { en: "residents and visitors", hi: "निवासियों और आगंतुकों" },
    ["name", "phone", "email", "family", "vehicle", "visitors", "payment"], ["software", "accountant"], { cctv: true, watch: [
      ["The gate register is open to everyone.", "Each visitor can read the names and numbers above. Use slips or a covered page."],
      ["Don't name people who owe money in a big group.", "Send dues to the flat concerned. Use a notice only where your bye-laws ask for it."],
      ["Decide who may watch CCTV.", "Name two people, write down each time footage is shared, and don't post clips in the residents' group."]] }),
  T("hotel", "hotels", "Hotel, guest house or PG", "होटल, गेस्ट हाउस या पीजी", { en: "guests", hi: "अतिथियों" },
    ["name", "phone", "address", "id_proof", "travel", "payment"], ["software", "payments", "accountant"], { cctv: true, watch: [
      ["Guest records are asked for by law.", "You can keep what the police or local rules ask for. Tell the guest that this is the reason."],
      ["ID photos on a personal phone are a risk.", "Take copies on the hotel's device only and delete them from chats."],
      ["Aadhaar is not the only ID.", "Accept another valid ID, or a masked Aadhaar copy that hides the first eight digits."]] }),
  T("agent", "property-and-travel-agents", "Property or travel agent", "प्रॉपर्टी या ट्रैवल एजेंट", { en: "clients", hi: "ग्राहकों" },
    ["name", "phone", "email", "requirement", "id_proof", "travel", "payment"], ["suppliers", "owners", "accountant"], { watch: [
      ["Bought lead lists are the biggest risk.", "You can't show that those people agreed to hear from you. Build your own list, with a yes from each person."],
      ["Passport and ID scans pile up in WhatsApp.", "Move them to one folder and clear the chats after the booking."],
      ["Ask before you pass a number on.", "Tell the client which owner, builder or hotel will get their details."]] }),
  T("office", "accountants-and-offices", "CA, lawyer, consultant or office", "सीए, वकील, सलाहकार या ऑफ़िस", { en: "clients", hi: "ग्राहकों" },
    ["name", "phone", "email", "address", "tax", "id_proof", "payment"], ["software", "accountant"], { watch: [
      ["You hold data about your clients' staff and families too.", "Payroll sheets and returns contain other people's details. Give access only to those doing the work."],
      ["Shared passwords are a leak waiting to happen.", "Don't keep client logins in a common Excel file. Use a password manager and remove people who leave."],
      ["Your clients will ask you for papers.", "From May 2027 many clients will want your written promise about their data. The vendor letter works in both directions."]] })
];
export const tradeById = (id) => TRADES.find((t) => t.id === id);
