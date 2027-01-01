// The pages about the Raipur game (belvoid.com/raipur) that search engines and AI assistants can read: what it is,
// the same in Hindi, and every place in it. Built into guard/raipur/ by scripts/build-guard.mjs; the game itself is
// built by raipur-game/build.mjs, which takes GAME and GAME_LD from here. The list of places comes from the game's own
// places.js, so it is right again after every site build.
import { readFileSync } from "node:fs";
import { REGIONS, DISTRICTS } from "../raipur-game/src/places.js";
import { MORE_SHRINES } from "../raipur-game/src/more.js";
import { OPERATOR } from "./pdf-repair-pages.mjs";

const SITE = "https://belvoid.com", MAIL = "bliss@belvoid.com", UPDATED = "1 January 2027";
/** The districts in the game, by name: ["Raipur", "Durg", ...], and the same as a sentence. */
export const NAMES = DISTRICTS.map((d) => d[1].replace(" district", "")), NAMES_HI = DISTRICTS.map((d) => d[0].replace(" जिला", "").replace("रइपुर", "रायपुर")), and = (l, w) => l.slice(0, -1).join(", ") + ` ${w} ` + l[l.length - 1];
/** Temples to go into: twelve on the first six maps, the rest from more.js. Stations: counted from the map data. */
const TEMPLES = 12 + Object.keys(MORE_SHRINES).length, STATIONS = new Set(DISTRICTS.flatMap((d) => d[2]).flatMap((id) => JSON.parse(readFileSync(new URL(`../raipur-game/data/${id === "raipur" ? "" : id + "/"}map.json`, import.meta.url))).lines.flatMap((l) => l.st.map((q) => q[0])))).size;
/** Title and description of the game page. */
export const GAME = {
  title: "Raipur Game: free 3D driving on real roads | रइपुरिहा",
  description: "Raipuriha is a free 3D driving game on the real roads of Raipur, Bhilai, Bilaspur and all around. Play in the browser on a phone or PC, no download."
};
export const GAME_LD = {
  "@type": ["VideoGame", "WebApplication"], "@id": SITE + "/raipur#game", name: "Raipuriha", alternateName: ["रइपुरिहा", "Chhattisgarh Grind", "Raipuriha: Chhattisgarh Grind", "रइपुरिहा: छत्तीसगढ़िया सफर", "Raipuriha: Chhattisgarhiya Safar", "रायपुरिहा", "Raipur driving game"],
  url: SITE + "/raipur", description: GAME.description, image: SITE + "/guard/raipur/og.jpg", inLanguage: ["hne", "en"], datePublished: "2026-12-24",
  genre: ["Driving", "Open world"], playMode: "https://schema.org/SinglePlayer", gamePlatform: "Web browser", applicationCategory: "GameApplication", operatingSystem: "Any with a modern browser", browserRequirements: "Needs JavaScript and WebGL",
  isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  about: ["Raipur", "Naya Raipur", "Bhilai", ...NAMES.slice(1)].map((name) => ({ "@type": "City", name, containedInPlace: { "@type": "State", name: "Chhattisgarh, India" } })),
  subjectOf: ["about", "hindi", "places"].map((p) => ({ "@type": "WebPage", url: `${SITE}/raipur/${p}` })),
  publisher: { "@type": "Organization", "@id": SITE + "/#org", name: "Belvoid", url: SITE + "/" }
};

const page = (key, name, title, description, more) => ({ key: "game-" + key, file: `raipur/${key}.html`, path: "/raipur/" + key, name, title, description, brand: "game", updated: UPDATED, lastmod: "2027-01-01", ld: GAME_LD, ...more });
const ALT = { alt: { en: "/raipur/about", hi: "/raipur/hindi" } };
export const GAME_PAGES = [
  page("about", "About the game", "How to play Raipuriha, the free Raipur driving game", "What Raipuriha is, how to play it on a phone or computer, which cities and villages are in it, what is real and what is made up. Free, no download.", ALT),
  page("hindi", "हिन्दी", "रायपुर का गेम रइपुरिहा: फ़ोन पर मुफ़्त खेलें", "रायपुर, भिलाई, बिलासपुर, महासमुंद, कवर्धा और कांकेर समेत छत्तीसगढ़ की असली सड़कों पर मुफ़्त 3D ड्राइविंग गेम। ब्राउज़र में खुलता है, बिना डाउनलोड।", { ...ALT, lang: "hi" }),
  page("places", "Places", "Places in the Raipur game: towns and villages of Chhattisgarh", "Every chowk, lake, mall, temple and village you can drive to in Raipuriha, from Raipur, Durg and Bilaspur to Korba, Raigarh, Jagdalpur and Dantewada.")
];

const PLAY = "/raipur", FAQ = [
  ["Is Chhattisgarh Grind the same game as Raipuriha?", "Yes. Raipuriha and Chhattisgarh Grind are two names for the same free game by Belvoid, at belvoid.com/raipur."],
  ["Is there a game set in Raipur?", "Yes. Raipuriha is a free 3D driving game set in Raipur, Chhattisgarh, on the city's real road map. It also covers Naya Raipur, Bhilai and " + DISTRICTS.length + " districts of Chhattisgarh with their villages: " + and(NAMES, "and") + ". It opens in a web browser at belvoid.com/raipur."],
  ["Is it free?", "Yes. There is nothing to buy with real money and no sign-up. The coins in the game only buy vehicles and paint inside the game."],
  ["Is there an APK or an app to download?", "No. The game runs at belvoid.com/raipur, and we have not published an APK or a store app. If someone offers you one, it isn't from us. On a phone you can put the game on your home screen from the browser's menu."],
  ["Does it work on a cheap phone?", "It is built for phones. They start with simple graphics, and the game lowers them further by itself when it runs slowly. You can also choose the level in the menu. The first visit loads a few MB for the map you open, so Wi-Fi or a good signal helps."],
  ["Is this GTA Raipur?", "No. People call it that because you drive freely around a city, but Raipuriha is our own game. It uses nothing from Grand Theft Auto and has no connection with its makers."],
  ["Is my colony or village in it?", `The roads and buildings come from open map data, so most colonies are there even when they have no name board. The <a href="/raipur/places">list of places</a> shows every place with a name, and the map inside the game lets you search them.`],
  ["Which colleges and universities can I go into?", "Eight: NIT Raipur, IIT Bhilai, IIM Raipur, CSVTU, BIT Durg, Rungta University, Shri Shankaracharya Technical Campus in Junwani and Shri Rawatpura Sarkar University. Where their buildings stand comes from open map data. The rooms inside and most of the looks are imagined. The game is not made by these colleges and has no connection with them."],
  ["Does Raipur really have a metro?", "No metro was running in any of these cities when we made the game in December 2026. Every metro line in it, above the road and underground, is imagined, and the game says so."],
  ["How are the maps joined?", "Real roads run from every map into its neighbours, with a sign shortly before the border. Raipur Capital Metro runs above the road in the middle and the south of the state, Bilaspur Metro in the north and the east. Three underground lines join towns further apart, among them Raipur, Bilaspur, Kawardha, Jagdalpur, Korba and Raigarh, and a bullet train goes from Durg through Raipur to Bilaspur. The metro lines and the bullet train are imagined. The game has one map that shows them all."],
  ["Can I play with friends?", "Yes, tap Play together. Open world: everybody meets there without a code, up to 40 players at a time. Your own server: only friends with your code, up to 6 players. You can make 3 a week, and each is yours for 7 days to play as long as you like. Same Wi-Fi: phone to phone, without a limit. All of it is free, and everyone can be on a different map."],
  ["Is the open world safe for children?", "Nobody can write, talk or send pictures there, only tap ready-made shouts such as Hello. The game gives every player a made-up name, so nobody sees the name you typed, and other players can't see your internet address or real place. Any player can be hidden with one tap."],
  ["Which language is it in?", "Chhattisgarhi first, with short English lines under it."],
  ["Does it keep my personal details?", `Your progress stays on your own device. Saving online is optional and needs no email or phone number. The <a href="/privacy#raipur-game">privacy page</a> lists what is kept.`]
];
const FAQ_HI = [
  ["क्या रायपुर पर कोई गेम है?", "हाँ। रइपुरिहा रायपुर की असली सड़कों पर बना मुफ़्त 3D ड्राइविंग गेम है। इसमें नवा रायपुर, भिलाई और छत्तीसगढ़ के " + DISTRICTS.length + " ज़िले उनके गाँवों के साथ हैं। यह belvoid.com/raipur पर ब्राउज़र में खुलता है।"],
  ["क्या इसके पैसे लगते हैं?", "नहीं। असली पैसे से ख़रीदने को कुछ नहीं है और खाता भी नहीं बनाना पड़ता। गेम के सिक्कों से सिर्फ़ गेम के अंदर गाड़ी और रंग मिलते हैं।"],
  ["इसका APK या ऐप कहाँ मिलेगा?", "APK या ऐप नहीं है। गेम सीधे belvoid.com/raipur पर चलता है। कोई इसका APK दे तो वह हमारा नहीं है। चाहें तो ब्राउज़र के मेनू से गेम को फ़ोन की होम स्क्रीन पर रख लें।"],
  ["क्या सस्ते फ़ोन पर चलेगा?", "गेम फ़ोन के लिए ही बनाया गया है। फ़ोन पर यह हल्के ग्राफ़िक्स से शुरू होता है और धीमा चले तो ख़ुद और हल्का हो जाता है। पहली बार नक्शा लोड होने में कुछ MB डेटा लगता है।"],
  ["क्या यह GTA रायपुर है?", "नहीं। शहर में खुलकर गाड़ी चला सकते हैं, इसलिए लोग ऐसा कहते हैं। रइपुरिहा हमारा अपना गेम है। इसमें Grand Theft Auto का कुछ नहीं है और उसे बनाने वालों से कोई संबंध नहीं है।"],
  ["क्या मेरा मोहल्ला या गाँव इसमें है?", `सड़कें और मकानों की जगह खुले नक्शे से ली गई हैं, इसलिए ज़्यादातर मोहल्ले हैं, भले ही उनके नाम का बोर्ड न हो। नाम वाली सारी जगहें <a href="/raipur/places">इस सूची</a> में हैं।`],
  ["क्या दोस्तों के साथ खेल सकते हैं?", "हाँ, 6 खिलाड़ी तक। गेम में “संगवारी संग खेलव” दबाएँ, कमरा बनाएँ और लिंक WhatsApp पर भेजें, या एक ही वाई-फाई पर कमरा बनाएँ। सब अलग-अलग नक्शे पर भी रह सकते हैं। टाइप करने वाली चैट नहीं है, सिर्फ़ बने-बनाए बोल हैं।"],
  ["क्या रायपुर में सच में मेट्रो है?", "दिसंबर 2026 में, जब यह गेम बना, इन शहरों में कोई मेट्रो नहीं चलती थी। गेम की सारी मेट्रो कल्पना हैं, और गेम में यह लिखा भी है।"]
];

const PICS = {
  jaistambh: ["A yellow and black auto driving under the imagined metro line towards Jaistambh Chowk in the game", "जयस्तंभ चौक की ओर जाता ऑटो, ऊपर मेट्रो का पुल", "Jaistambh Chowk, Raipur", "जयस्तंभ चौक, रायपुर"],
  marine: ["A rider in a helmet on a motorbike on the road beside Marine Drive, Telibandha, in the evening", "शाम को मरीन ड्राइव, तेलीबांधा की सड़क पर बाइक", "Marine Drive, Telibandha", "मरीन ड्राइव, तेलीबांधा"],
  night: ["A white car at night near Ghadi Chowk, with street lights and lit office windows", "रात में घड़ी चौक के पास सफ़ेद कार", "Ghadi Chowk at night", "रात में घड़ी चौक"],
  steel: ["A red jeep driving through the main gate of the Bhilai Steel Plant in the game", "भिलाई स्टील प्लांट के मेन गेट पर लाल जीप", "Bhilai Steel Plant, main gate", "भिलाई स्टील प्लांट"],
  nand: ["A red car on a lane beside Rani Sagar in Rajnandgaon", "राजनांदगांव में रानी सागर के पास लाल कार", "Rani Sagar, Rajnandgaon", "रानी सागर, राजनांदगांव"],
  arang: ["A red tractor passing the name gate of Arang", "आरंग के गेट के पास लाल ट्रैक्टर", "Arang, Raipur district", "आरंग, रायपुर ज़िला"]
};
const img = (f, hi, lazy = true) => `<img src="/guard/raipur/pics/${f}.webp" width="1280" height="720" alt="${PICS[f][hi ? 1 : 0]}"${lazy ? ' loading="lazy"' : ""}>`;
const shots = (hi) => `<div class="g-shots">${["marine", "night", "steel", "nand", "arang"].map((f) => `<figure>${img(f, hi)}<figcaption>${PICS[f][hi ? 3 : 2]}</figcaption></figure>`).join("")}</div>`;
const faq = (l) => l.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ");
const head = ({ h1, lead, play, more, hi }) => `
<div class="doc-head"><div class="wrap g-head">
  <div><h1>${h1}</h1>
  <p class="lead">${lead}</p>
  <div class="cta"><a class="btn btn-solid" href="${PLAY}">${play}</a>${more}</div></div>
  <figure>${img("jaistambh", hi, false)}</figure>
</div></div>`;
const table = (rows, first, second) => `<div class="table-wrap"><table><thead><tr><th scope="col">${first}</th><th scope="col">${second}</th></tr></thead><tbody>${rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</tbody></table></div>`;

// What makes each map worth opening. A map without a line here still gets its list.
const MAP_NOTES = {
  raipur: "The city from Kumhari and Amleshwar on the Kharun to the airport, with Birgaon and Urla. You start at Gole Chowk in DD Nagar. GE Road, Jaistambh Chowk, Budha Talab, Marine Drive, the railway station and the malls are all on this map.",
  naya: "The planned capital: wide roads, the Secretariat, the cricket stadium, the villages between the sectors, and a Jungle Safari with a bus ride past deer, bears, tigers and lions.",
  rraipur: "The rest of Raipur district: Arang, Abhanpur, Tilda Neora, Kharora, Champaran and the industrial belt at Siltara, with fields in between.",
  bhilai: "The twin cities: Civic Centre, Jubilee Park, the steel plant gate, Supela, Nehru Nagar, HUDCO (ward 70), Ramnagar with its chowks and temples, IIT Bhilai, CSVTU, Bhilai 3, Charoda, Utai and Durg Junction, up to the Shivnath bridge. North of the city lies the real airstrip at Nandini; its terminal, tower and the free flights to Raipur, Bilaspur, Jagdalpur and Ambikapur are imagined.",
  nandgaon: "Rajnandgaon, which people here call Nandgaon, with Rani Sagar, Budha Sagar and the hockey stadium.",
  dongargarh: "Dongargarh and the hill of Maa Bamleshwari: climb the steps or take the ropeway, and walk into the temple at the top. Also Pragyagiri with its seated Buddha, Bhawani Mata of Karela, and the railway through the hills to Bortalao. How the hills and temples look is imagined.",
  rnandgaon: "The villages around Rajnandgaon: Somni, Tedesara, Ghumka, Parmalkasa and Mangata forest park, up to the Shivnath and the border with Durg.",
  dongargaon: "Dongargaon and Chhuriya in the south of the district, Gaindatola, Khujji and Surgi, and the Shivnath in between.",
  balod: "Balod and Gurur: Tandula dam, finished in 1921, the old stone temple of Kapileshwar, Ganga Maiya of Jhalmala, the temple of the faithful dog at Malighori, the waterfall of Siya Devi and Onakona on the Gangrel lake.",
  gunderdehi: "The north of Balod district: Gunderdehi, Arjunda, Sikosa and Mari Bangla Deori, Gouraiya Dham at Chaurel with its old stone figures, and the Vishnu temple of Oteband.",
  dalli: "Dalli Rajhara, whose iron ore feeds the steel plant at Bhilai, with the mines cut in steps, Dondi and Dondi Lohara in the forest, the dams of Gondli, Kharkhara and Boirdih, the painted rocks of Chitwa Dongri and Pateshwar Dham.",
  dhamtari: "Dhamtari town with the Bilai Mata temple, and the road to Gangrel dam on the Mahanadi. You can drive over the dam.",
  kurud: "The north of Dhamtari district: Kurud, where trains from Raipur have come since October 2026, Magarlod, Bhakhara, Sirwe with its temple, brick kiln and an imagined tower, and the villages on the Mahanadi.",
  nagri: "Nagri and the Sihawa hills, where the Mahanadi begins: forest roads, the Karneshwar temple, Sondur and Dudhawa dams.",
  baloda: "Baloda Bazar town, Palari with the brick temple of Siddheshwar beside Balsamund lake, and the cement country around them.",
  bhatapara: "The rice mill town of Bhatapara on the Raipur to Bilaspur railway, Simga, Damakheda and the villages along the Shivnath.",
  kasdol: "Kasdol and the Mahanadi: Giroudpuri with its tall Jaitkham, the old temples of Narayanpur and the road into Barnawapara forest.",
  bemetara: "Bemetara town with the Bhadrakali temple, Berla and the wide farmland along the Shivnath.",
  saja: "Saja, Than Khamharia, Parpodi and Deorbija, where a stone temple of the 12th or 13th century stands.",
  nawagarh: "Nawagarh, Maro and the wetland of Gidhwa and Parsada, known for its birds in winter.",
  mungeli: "Mungeli town with Padav Chowk, and Setganga with its Ram Janaki temple.",
  lormi: "Lormi, Khudiya dam and the road towards Achanakmar tiger reserve.",
  pathariya: "Pathariya, Sargaon and Madku Dweep, the island in the Shivnath with its rows of small old temples.",
  bilaspur: "The city of Bilaspur: the junction, Nehru Chowk, Gole Bazar, Company Garden, the High Court at Bodri, Kanan Pendari, and Tala with its two old temples.",
  ratanpur: "The old capital Ratanpur with the Mahamaya temple and the fort, Khutaghat dam, Kota and Belgahna.",
  masturi: "Masturi, Malhar with the Pataleshwar temple, Jairamnagar station and the power station at Seepat.",
  mahasamund: "Sirpur on the Mahanadi with its old brick Laxman Temple and Gandheshwar Mahadev, Khallari Mata on her hill above Bhimkhoj, Chandi Mata of Bagbahra, Kodar dam, and the railway from Raipur past Mahasamund to Komakhan.",
  pithora: "Pithora, Sankra and Jagdishpur along the highway to Odisha, with the lake near Bundeli and the villages in between.",
  saraipali: "Saraipali, Basna and Garhphuljhar in the far east of the state, Maa Rudreshwari at Singhoda and the Ghosadhar waterfall in the Shishupal hills.",
  gariaband: "Rajim, where the Mahanadi, Pairi and Sondur meet, with the Rajiv Lochan Temple, Jatmai and Ghatarani with their waterfall in the forest, Chhura and Gariaband.",
  mainpur: "Mainpur and Deobhog between long forest roads: Udanti, home of the wild buffalo, Sikasar dam and the Gurenaghat waterfall.",
  kawardha: "Bhoramdeo Temple, built of stone in the 11th century, below the Maikal hills, Kawardha with its palace, Saroda dam and the Mandaghat waterfall.",
  pandariya: "Pandariya, Bodla and Pandatarai, the climb to Chilfi valley with Banjari Mata, and the Rani Dahara waterfall.",
  khairagarh: "Khairagarh with Indira Kala Sangeet University, the university of music and arts, Chhuikhadan, and Gandai with its old temple.",
  mohla: "Ambagarh Chowki, Mohla and Manpur in the south-west, the Mongra barrage on the Shivnath and the forest around them.",
  kanker: "Kanker on the Dudh river with its palace, Gadiya Pahad with steps up to the Shiv temple, the Kankalin and Sinhvahini temples, Charama and Narharpur.",
  bhanupratappur: "Bhanupratappur and Antagarh, the end of the railway from Dalli Rajhara, Durgukondal, Koyalibeda and the Charre Marre waterfall.",
  pakhanjur: "Pakhanjur, Kapsi and Bande in the far west of Kanker district, with the Kali temple, the herbal garden and Kherkatta dam.",
  janjgir: "Janjgir with its unfinished 12th century Vishnu temple, Champa and Akaltara, the Kaleshwarnath temple at Pithampur and the lone hill Dalha Pahad.",
  shivrinarayan: "Shivrinarayan on the Mahanadi with the Nar Narayan temple, the Lakshmaneshwar and Shabari temples of Kharod, Pamgarh and Nawagarh.",
  sakti: "Sakti, the Chandrahasini temple at Chandrapur on the Mahanadi, the eight-armed goddess of Adbhar, Turri Dham and the Nagarda waterfall.",
  korba: "The power city on the Hasdeo: Transport Nagar Chowk, Darri barrage, the Sarvamangla, Madwarani and Kosgai temples and the open coal mine of Kusmunda.",
  katghora: "The old carved Shiv temple of Pali, the hill fort of Chaiturgarh with its Mahishasur Mardini temple, Katghora and the coal mine at Dipka and Gevra.",
  pondi: "The forests of the Hasdeo: Pasan, the Kendai waterfall and the wide Bango reservoir.",
  sarangarh: "Sarangarh with the Girivilas Palace and the Kali temple, Bilaigarh with Samlai Dai, Baramkela, Sariya and the edge of the Gomarda forest.",
  raigarh: "Raigarh with the Gauri Shankar temple, Kelo Dam, the Singhanpur caves with old rock paintings, Kharsia and Tamnar.",
  dharamjaigarh: "Dharamjaigarh with the Ambika temple, Kilkila Dham on the Mand river, Lailunga, Kapu and Gharghoda.",
  pendra: "Pendra Road station and Gaurela, Pendra, Marwahi, Jaleshwar Dham in the Maikal hills near Amarkantak and the Durga Dhara waterfall.",
  kondagaon: "The town of bell metal, iron and clay craft, the Shiv temple of Kopabeda among old sal trees by the Narangi river, Dhankul and Shampur.",
  keshkal: "The bends of Keshkal ghat with Telin Sati Mata, the Tatamari viewpoint, Farasgaon and the hill temple of Bade Dongar.",
  narayanpur: "Narayanpur with its Mavli temple and fair, the Ramakrishna Ashram, the craft centre, Garh Bengal and the forests of Abujhmad.",
  jagdalpur: "Jagdalpur with the Danteshwari temple, the Bastar Palace and Dalpat Sagar, Tirathgarh Falls, Kutumsar Cave and Kanger Valley National Park.",
  chitrakot: "Chitrakote Falls on the Indravati, the Vishnu temple of Narayanpal from 1111, Lohandiguda and the railway through Dilmili and Kaklur.",
  dantewada: "The Danteshwari temple where two rivers meet, the old temples and twin Ganesh of Barsur, Dholkal Ganesh, Bacheli, Kirandul and the iron hills of Bailadila.",
  bijapur: "Bijapur with Mahadev Talab, Bhairamgarh with its old rock figure of Bhairav, and the edge of the wildlife sanctuary.",
  awapalli: "Awapalli and the forests south of Bijapur with the Neelam Sarai and Nambi waterfalls.",
  bhopalpatnam: "Bhopalpatnam, the Bhadrakali temple near the meeting of the Indravati and the Godavari, Sakal Narayan and the edge of the Indravati Tiger Reserve.",
  sukma: "Sukma with the Chitmitin Mata temple of Ramaram, Tungal Dam, Durma Falls, Chhindgarh and Tongpal.",
  konta: "The southern tip of the state: Dornapal, Injaram with its Ram temple and Konta on the Sabari river.",
  ambikapur: "Ambikapur with Ghadi Chowk and the Mahamaya temple, Ghunghutta Dam, Lakhanpur, Udaipur and Ramgarh hill with the Sitabengra cave, an old rock theatre.",
  mainpat: "The Mainpat plateau with its Buddhist monastery, Tiger Point waterfall and Ulta Pani, then Sitapur, Batauli and Lundra.",
  surajpur: "Surajpur and the coal town of Bishrampur, on the railway line to Ambikapur.",
  pratappur: "Pratappur with the Shivpur Shiv temple, Odgi, Rakasganda waterfall on the Rihand and the edge of the Tamor Pingla forest.",
  baikunthpur: "Baikunthpur with the Korea Palace and Jhumka Dam, Churcha, Patna, Sonhat with Gaurghat waterfall and the gate of Guru Ghasidas National Park.",
  manendragarh: "Manendragarh with its marine fossils and Siddh Baba hill, Amritdhara waterfall on the Hasdeo and the coal hills of Chirmiri.",
  janakpur: "Janakpur, Bharatpur and the rock temple of Sitamarhi Harchauka in the far north-west of the state.",
  balrampur: "The hot springs of Tatapani, the old temples of Dipadih, Ramanujganj on the Kanhar river, Balrampur, Shankargarh and Kusmi.",
  wadrafnagar: "Wadrafnagar, Rajpur with its Mahamaya temple, Basantpur, Raghunathnagar and Balangi in the north of the state.",
  jashpur: "Jashpur with the Balaji temple, Madheshwar hill, the great cathedral of Kunkuri, Ranidah waterfall and Kotebira Dham on the Ib river.",
  pathalgaon: "Pathalgaon, Kansabel, Bagicha with Rajpuri waterfall, and the cave temple of Kailash Gufa.",
  rdurg: "The countryside of Durg district: Patan, Dhamdha, Anjora, Ahiwara, and the bridges over the Shivnath and the Kharun."
};
const listOf = (r) => {
  const seen = new Set();
  return [...r.places, ...r.more, ...r.big, ...r.shops, ...r.local].filter(([id, , en]) => !["gate", "haat", "mela"].includes(id) && !seen.has(en) && seen.add(en));
};
export const MAPS = DISTRICTS.flatMap(([, , ids]) => ids).map((id) => ({ ...REGIONS[id], list: listOf(REGIONS[id]) }));

export function raipurPages({ layout }) {
  const P = Object.fromEntries(GAME_PAGES.map((p) => [p.key.slice(5), p])), out = {};
  const total = Math.floor(MAPS.reduce((n, m) => n + m.list.length, 0) / 50) * 50;

  out["raipur/about.html"] = layout(P.about, `${head({
    h1: "Drive around Raipur, on its real roads",
    lead: `Raipuriha (रइपुरिहा, छत्तीसगढ़िया सफर), also called Chhattisgarh Grind, is a free 3D driving game set in Raipur and ${DISTRICTS.length - 1} more districts of Chhattisgarh, India, from Bhilai and Bilaspur to Korba, Raigarh, Bastar and Surguja. It opens in your browser. There is nothing to install and no account to make.`,
    play: "Play the game", more: `<a class="btn btn-line" href="/raipur/hindi" lang="hi">हिन्दी में पढ़ें</a>`
  })}
<section><div class="wrap prose g-prose">
  <h2 id="what">What you do in it</h2>
  <p>You pick a hero, Budharu or Sukwaro, and go where you like by car, bike, cycle, auto, jeep, bus, truck or tractor. The name is the Chhattisgarhi word for someone from Raipur. In English the game is also called Chhattisgarh Grind. The second name, Chhattisgarhiya Safar, means a Chhattisgarhi journey, because the game now covers ${DISTRICTS.length} of the 33 districts: ${and(NAMES, "and")}.</p>
  ${table([
    ["Drive jobs", "Deliver farra and chila, carry auto passengers, run a city bus, take a patient to hospital in an ambulance, throw newspapers"],
    ["Play together", "An open world for everybody without a code, your own server for up to 6 friends, or the same Wi-Fi, each on any map, with a face of your own"],
    ["Race", "Chowk to chowk, against the metro, away from the police, or the daily race that is the same for everyone"],
    ["Play", "Lane cricket, a gupchup eating contest, popping balloons, a karma folk dance, ploughing a field, bringing 40 sacks of paddy to the buying centre by tractor, 20 tonnes of iron ore from the Dalli mines, the swing and the butterflies of Jubilee Park in Bhilai, pressing bricks at a kiln in Sirwe, a swan boat on the lake"],
    ["Walk into a campus", "NIT Raipur, IIT Bhilai, IIM Raipur, CSVTU, BIT Durg, Rungta, Shri Shankaracharya and Shri Rawatpura Sarkar University stand where they really are. Go in: reception, classrooms, library, labs, canteen. Take a class or eat a samosa. The rooms are imagined"],
    ["Visit a temple", `Go into ${TEMPLES} temples, one large one on each map, among them Maa Bamleshwari on her hill at Dongargarh, with steps and a ropeway, Bhoramdeo near Kawardha, the Laxman Temple of Sirpur, Rajiv Lochan at Rajim, and from Hatkeshwar Mahadev at Mahadev Ghat to Bilai Mata in Dhamtari and Mahamaya in Ratanpur, and take prasad`],
    ["Look around", "Day, evening, night, rain or fog, a photo mode, a made-up winter fair and weekly markets, imagined metro lines and an imagined bullet train"],
    ["Take the train", `${STATIONS} real railway stations from Dongargarh to Raipur, Bhatapara and Bilaspur, with branches to Balod, Dalli Rajhara and Antagarh, Mahasamund and Komakhan, Rajim, Kurud and Belgahna, on the real tracks, with level crossings and boards for the next train. The times are made up`]
  ], "You can", "For example")}
  <h2 id="start">How to start</h2>
  <ol><li>Open <a href="${PLAY}">belvoid.com/raipur</a> in Chrome, Safari or another current browser.</li><li>Wait for the map to load, then tap Free drive or choose a job.</li><li>To visit another city, choose it in the menu or drive over the edge of the map.</li></ol>
  <p>On a phone, use the steering pad on the left and the pedals on the right. If the link opened inside Instagram, open it in your browser to get the full screen.</p>
  ${table([["W A S D or arrow keys", "Drive"], ["Space", "Drift"], ["F", "Change vehicle"], ["C", "Camera"], ["T", "Time of day and weather"], ["M", "Map"], ["G", "Photo"], ["H", "Horn"], ["N", "Radio"]], "Key on a computer", "What it does")}
</div></section>
<section class="tint"><div class="wrap"><div class="sec-head"><h2 id="where">Where you can go</h2><p class="lead">${MAPS.length} maps, joined by road. Most have a railway station, and all have a metro. Each link opens the game there.</p></div>
  <ul class="g-maps">${MAPS.map((m) => `<li><a href="${PLAY}?city=${m.id}">${m.en}</a><p>${MAP_NOTES[m.id] || ""}</p></li>`).join("")}</ul>
  <p><a href="/raipur/places">See every named place</a></p>
  ${shots(false)}
</div></section>
<section><div class="wrap prose g-prose">
  <h2 id="real">What is real and what is made up</h2>
  <p><strong>Real:</strong> the shape, names and one-way directions of the roads, where buildings stand, the lakes, the courses of the rivers, the railway lines and stations, the named places and the names of about 1,500 shops, petrol pumps, banks, schools, hospitals and places of worship along the main roads. They come from OpenStreetMap, Overture Maps, Google Open Buildings, Microsoft and ESA WorldCover.</p>
  <p><strong>Approximate or made up:</strong> building heights and colours, most shop fronts, how the landmarks and stations look, train times, which house a shop is in, what stands in front of it, trees, fields, traffic, the hills and how the dams look, all metro lines, the bullet train, the fair, the markets, the paddy buying centres, the ore yard at Dalli and what stands inside Jubilee Park. The look of all buildings in Sirwe village is invented too, and its pink skyscraper, Kuldeep Tower, does not exist. The heroes, their homes and the inside of every temple are invented.</p>
  <h2 id="rules">Rules for playing with others</h2>
  <p>These rules hold on the website and in the Android app. You agree to them before you play with others for the first time. Playing alone needs no agreement.</p>
  <ul>
    <li>You are 13 or older. If you are under 18, a parent knows that you play with others.</li>
    <li>The name that friends see must not be rude, sexual, hateful or threatening, must not insult a religion, caste, community or person, and must not pretend to be somebody else. Use a nickname, not a full name, phone number or address.</li>
    <li>Don't bother, follow or threaten other players, and don't ask anybody for private details or money.</li>
    <li>Don't cheat other players with changed versions of the game, and don't disturb the servers.</li>
  </ul>
  <p><strong>If somebody breaks them:</strong> open “Play together” in the menu. “Hide” makes a player disappear for you, and “Report” tells us what happened and hides the player too. In the open world, somebody hidden by four players has to leave at once. On a private server the maker can remove anybody. We look at the reports, and we can close a server or keep somebody out. For anything urgent, write to <a href="mailto:${MAIL}?subject=Raipuriha%3A%20report">${MAIL}</a>.</p>
  <p>There is no typed chat, no voice and no pictures, only nine ready-made shouts. Coins have no value outside the game and can't be bought, sold or won as money.</p>
  <h2 id="questions">Questions</h2>
  <div>${faq(FAQ)}</div>
  <h2 id="press">For newspapers, pages and creators</h2>
  ${table([["Name", "Raipuriha, रइपुरिहा"], ["Second name", "Chhattisgarhiya Safar, छत्तीसगढ़िया सफर"], ["Also called", "Chhattisgarh Grind"], ["Kind", "Open-world 3D driving game in the browser, one player"], ["Released", "24 December 2026"], ["Price", "Free"], ["Languages", "Chhattisgarhi and English"], ["Made by", `Belvoid, a small business in Raipur run by ${OPERATOR.name}`], ["Address", `<a href="${PLAY}">belvoid.com/raipur</a>`], ["Contact", `<a href="mailto:${MAIL}?subject=Raipuriha">${MAIL}</a>`]], "Fact", "Detail")}
  <p>You may use the pictures on this page, and film your own play, when you write or post about the game. Please credit “Raipuriha by Belvoid, map © OpenStreetMap contributors”.</p>
  <p class="meta">Last updated ${UPDATED}. Map © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, <a href="https://docs.overturemaps.org/attribution/">Overture Maps</a>, <a href="https://esa-worldcover.org/">ESA WorldCover 2021</a> (CC BY 4.0), <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen Terrain Tiles</a> (SRTM and GMTED2010 heights courtesy of the U.S. Geological Survey).</p>
</div></section>`, { faq: FAQ });

  out["raipur/hindi.html"] = layout(P.hindi, `${head({
    hi: true, h1: "रायपुर की असली सड़कों पर गाड़ी चलाएँ",
    lead: `रइपुरिहा (छत्तीसगढ़िया सफर), अंग्रेज़ी में Chhattisgarh Grind, एक मुफ़्त 3D ड्राइविंग गेम है, जो छत्तीसगढ़ के ${DISTRICTS.length} ज़िलों में बना है: ${and(NAMES_HI, "और")}। यह ब्राउज़र में खुलता है। न डाउनलोड करना है, न खाता बनाना है।`,
    play: "गेम खेलें", more: `<a class="btn btn-line" href="/raipur/about" lang="en">Read in English</a>`
  })}
<section><div class="wrap prose g-prose">
  <h2 id="kya">गेम में क्या-क्या है</h2>
  <p>बुधारू या सुकवारो को चुनें और कार, बाइक, साइकिल, ऑटो, जीप, बस, ट्रक या ट्रैक्टर से जहाँ मन करे जाएँ। छत्तीसगढ़ी में रइपुरिहा का मतलब है रायपुर का रहने वाला।</p>
  <ul><li><strong>काम:</strong> फरा-चीला पहुँचाना, ऑटो की सवारी, सिटी बस, एम्बुलेंस और अख़बार फेंकना</li><li><strong>दौड़:</strong> एक चौक से दूसरे चौक तक, मेट्रो से, पुलिस से बचकर, और रोज़ की एक दौड़ जो सबके लिए एक जैसी होती है</li><li><strong>खेल:</strong> गली क्रिकेट, गुपचुप, फुग्गा, करमा नाच, खेत की जुताई और तालाब में नाव</li><li><strong>घूमना:</strong> दिन, शाम, रात, बारिश या कोहरा, फ़ोटो, मेला, हफ़्ता बाज़ार, काल्पनिक मेट्रो और बुलेट ट्रेन</li><li><strong>रेलगाड़ी:</strong> राजनांदगांव से रायपुर, भाटापारा और बिलासपुर तक, और राजिम, कुरूद व बेलगहना की ओर, असली पटरियों पर ${STATIONS} असली स्टेशन। गाड़ियों का समय काल्पनिक है</li></ul>
  <h2 id="kaise">कैसे खेलें</h2>
  <ol><li>Chrome, Safari या किसी नए ब्राउज़र में <a href="${PLAY}">belvoid.com/raipur</a> खोलें।</li><li>नक्शा लोड होने दें, फिर “Free drive” दबाएँ या कोई काम चुनें।</li><li>दूसरे शहर जाने के लिए मेनू से शहर चुनें, या सड़क से नक्शे के किनारे के पार निकल जाएँ।</li></ol>
  <p>फ़ोन पर बाईं ओर मोड़ने का पैड है और दाईं ओर ब्रेक और रेस। लिंक Instagram के अंदर खुला हो तो पूरी स्क्रीन के लिए उसे अपने ब्राउज़र में खोलें।</p>
</div></section>
<section class="tint"><div class="wrap"><div class="sec-head"><h2 id="kahan">कहाँ-कहाँ जा सकते हैं</h2><p class="lead">${MAPS.length} नक्शे हैं, सब सड़क से जुड़े हुए। मेट्रो सब में है, रेल ज़्यादातर में। नाम दबाएँ, गेम वहीं खुलेगा।</p></div>
  <ul class="g-maps">${[["raipur", "रायपुर शहर", "DD नगर का गोल चौक, जयस्तंभ चौक, बूढ़ा तालाब, मरीन ड्राइव, स्टेशन, मॉल और एयरपोर्ट"], ["naya", "नवा रायपुर", "मंत्रालय, क्रिकेट स्टेडियम, जंगल सफारी और आसपास के गाँव"], ["rraipur", "रायपुर ज़िले के गाँव-कस्बे", "आरंग, अभनपुर, तिल्दा नेवरा, खरोरा, चंपारण, सिलतरा"], ["bhilai", "भिलाई और दुर्ग", "सिविक सेंटर, जुबली पार्क, स्टील प्लांट, सुपेला, नेहरू नगर, IIT भिलाई, दुर्ग जंक्शन"], ["nandgaon", "राजनांदगांव", "रानी सागर, बूढ़ा सागर, हॉकी स्टेडियम, मोहारा"], ["dongargarh", "डोंगरगढ़", "पहाड़ी पर माँ बम्लेश्वरी का मंदिर, सीढ़ियाँ और रोपवे, प्रज्ञागिरि, करेला की भवानी माता"], ["rnandgaon", "राजनांदगांव के गाँव-कस्बे", "सोमनी, टेड़ेसरा, घुमका, परमालकसा, मनगटा का जंगल"], ["dongargaon", "डोंगरगांव और छुरिया", "डोंगरगांव, छुरिया, गैंदाटोला, सुरगी और शिवनाथ के किनारे"], ["rdurg", "दुर्ग ज़िले के गाँव-कस्बे", "पाटन, धमधा, अंजोरा, अहिवारा, शिवनाथ और खारुन के पुल"], ["balod", "बालोद और गुरूर", "तांदुला बाँध, कपिलेश्वर मंदिर, झलमला की गंगा मैया, कुकुरदेव मंदिर और सिया देवी झरना"], ["gunderdehi", "गुंडरदेही और अर्जुंदा", "गुंडरदेही, अर्जुंदा, सिकोसा, चौरेल का गौरैया धाम और ओटेबंद का विष्णु मंदिर"], ["dalli", "दल्ली राजहरा और डौंडी", "लोहे की खदानें, गोंदली और खरखरा बाँध, चितवा डोंगरी, पाटेश्वर धाम, डौंडी लोहारा"], ["dhamtari", "धमतरी", "बिलाई माता मंदिर, महानदी पर गंगरेल बाँध और बाँध के ऊपर की सड़क"], ["kurud", "कुरूद और मगरलोड", "कुरूद स्टेशन, मगरलोड, भखारा और महानदी किनारे के गाँव"], ["nagri", "नगरी-सिहावा", "महानदी का उद्गम, जंगल के रास्ते, कर्णेश्वर मंदिर, सोंढुर और दुधावा बाँध"], ["baloda", "बलौदाबाज़ार", "बलौदाबाज़ार शहर, पलारी का ईंटों का सिद्धेश्वर मंदिर और बालसमुंद तालाब"], ["bhatapara", "भाटापारा", "भाटापारा शहर और स्टेशन, सिमगा, दामाखेड़ा और शिवनाथ किनारे के गाँव"], ["kasdol", "कसडोल", "गिरौदपुरी का जैतखाम, नारायणपुर के पुराने मंदिर और बारनवापारा का जंगल"], ["bemetara", "बेमेतरा", "बेमेतरा शहर, भद्रकाली मंदिर, बेरला और शिवनाथ किनारे के खेत"], ["saja", "साजा", "साजा, थान खम्हरिया, परपोड़ी और देवरबीजा का पुराना पत्थर का मंदिर"], ["nawagarh", "नवागढ़", "नवागढ़, मारो और गिधवा-परसदा की चिड़ियों वाली झील"], ["mungeli", "मुंगेली", "मुंगेली शहर, पड़ाव चौक और सेतगंगा का श्री राम जानकी मंदिर"], ["lormi", "लोरमी", "लोरमी, खुड़िया बाँध और अचानकमार की ओर की सड़क"], ["pathariya", "पथरिया", "पथरिया, सरगांव और शिवनाथ के बीच मदकू द्वीप के पुराने मंदिर"], ["bilaspur", "बिलासपुर", "बिलासपुर जंक्शन, नेहरू चौक, गोल बाज़ार, हाई कोर्ट, कानन पेंडारी और ताला गाँव के मंदिर"], ["ratanpur", "रतनपुर", "महामाया मंदिर, रतनपुर का किला, खूंटाघाट बाँध, कोटा और बेलगहना"], ["masturi", "मस्तूरी", "मल्हार का पातालेश्वर मंदिर, जयरामनगर स्टेशन और सीपत का बिजली घर"], ["mahasamund", "महासमुंद और बागबाहरा", "सिरपुर का लक्ष्मण मंदिर और गंधेश्वर महादेव, पहाड़ी पर खल्लारी माता, चंडी माता, कोडार बाँध"], ["pithora", "पिथौरा और सांकरा", "पिथौरा, सांकरा, जगदीशपुर और बुंदेली का तालाब"], ["saraipali", "सरायपाली और बसना", "सिंघोड़ा की माँ रुद्रेश्वरी, बसना, गढ़फुलझर और घोसाधार झरना"], ["gariaband", "गरियाबंद और राजिम", "राजिम का राजीव लोचन मंदिर, जतमई, घटारानी और उसका झरना, छुरा"], ["mainpur", "मैनपुर और देवभोग", "उदंती का जंगल, सिकासार बाँध, गुरेनाघाट झरना और देवभोग"], ["kawardha", "कवर्धा और भोरमदेव", "भोरमदेव मंदिर, कवर्धा महल, सरोदा बाँध और मंदाघाट झरना"], ["pandariya", "पंडरिया और बोड़ला", "चिल्फी घाटी की बंजारी माता, रानी दहरा झरना, पांडातराई"], ["khairagarh", "खैरागढ़, छुईखदान और गंडई", "इंदिरा कला संगीत विश्वविद्यालय, दंतेश्वरी मंदिर, गंडई का पुराना मंदिर"], ["mohla", "मोहला, मानपुर और अंबागढ़ चौकी", "शिवनाथ पर मोंगरा बैराज और चारों ओर जंगल"], ["kanker", "कांकेर और चारामा", "कांकेर महल, गढ़िया पहाड़ का शिव मंदिर, कंकालीन और सिंहवाहिनी मंदिर"], ["bhanupratappur", "भानुप्रतापपुर और अंतागढ़", "दल्ली राजहरा से आती रेल का आख़िरी स्टेशन, चर्रे मर्रे झरना, कोयलीबेड़ा"], ["pakhanjur", "पखांजूर और कापसी", "काली मंदिर, जड़ी-बूटी बग़ीचा और खेरकट्टा बाँध"], ["janjgir", "जांजगीर, चांपा और अकलतरा", "जांजगीर का विष्णु मंदिर, पीथमपुर का कलेश्वरनाथ, चांपा और दलहा पहाड़"], ["shivrinarayan", "शिवरीनारायण और पामगढ़", "महानदी तट का नर नारायण मंदिर, खरौद का लक्ष्मणेश्वर महादेव और शबरी मंदिर"], ["sakti", "सक्ती और चंद्रपुर", "चंद्रपुर की चंद्रहासिनी माता, अड़भार की अष्टभुजी माता, नगरदा झरना"], ["korba", "कोरबा", "टीपी नगर चौक, दर्री बाँध, सर्वमंगला मंदिर, मड़वारानी और कुसमुंडा की कोयला खदान"], ["katghora", "कटघोरा, पाली और दीपका", "पाली का प्राचीन शिव मंदिर, चैतुरगढ़ का किला, दीपका-गेवरा की कोयला खदान"], ["pondi", "पसान और हसदेव का जंगल", "केंदई झरना और बांगो बाँध का जलाशय"], ["sarangarh", "सारंगढ़ और बिलाईगढ़", "गिरिविलास महल, काली मंदिर, समलाई दाई, बरमकेला और सरिया"], ["raigarh", "रायगढ़ और खरसिया", "गौरी शंकर मंदिर, केलो बाँध, सिंघनपुर की गुफाएँ, तमनार"], ["dharamjaigarh", "धरमजयगढ़, लैलूंगा और घरघोड़ा", "अंबिका मंदिर, मांड नदी का किलकिला धाम, कापू"], ["pendra", "गौरेला, पेंड्रा और मरवाही", "पेंड्रा रोड स्टेशन, जलेश्वर धाम, दुर्गा धारा झरना"], ["kondagaon", "कोंडागांव", "बेलमेटल, लोहा और मिट्टी का शिल्प, कोपाबेड़ा का शिव मंदिर"], ["keshkal", "केशकाल और फरसगांव", "केशकाल घाटी, तेलिन सती माता, बड़े डोंगर का दंतेश्वरी मंदिर"], ["narayanpur", "नारायणपुर और अबूझमाड़", "माता मावली मंदिर, रामकृष्ण आश्रम, गढ़बेंगाल"], ["jagdalpur", "जगदलपुर और कांगेर घाटी", "दंतेश्वरी मंदिर, बस्तर महल, दलपत सागर, तीरथगढ़ झरना, कुटुमसर गुफा"], ["chitrakot", "चित्रकोट और लोहंडीगुड़ा", "इंद्रावती का चित्रकोट झरना, नारायणपाल का विष्णु मंदिर"], ["dantewada", "दंतेवाड़ा और बारसूर", "दंतेश्वरी मंदिर, बारसूर के प्राचीन मंदिर, ढोलकल गणेश, बैलाडीला"], ["bijapur", "बीजापुर और भैरमगढ़", "भैरमबाबा मंदिर, महादेव तालाब"], ["awapalli", "आवापल्ली", "नीलम सरई और नंबी झरना"], ["bhopalpatnam", "भोपालपट्टनम और मद्देड़", "भद्रकाली मंदिर, सकल नारायण, इंद्रावती टाइगर रिज़र्व"], ["sukma", "सुकमा और छिंदगढ़", "रामाराम की चिटमिटिन माता, दुरमा झरना, तुंगल बाँध"], ["konta", "कोंटा और दोरनापाल", "सबरी नदी, इंजरम का राम मंदिर"], ["ambikapur", "अंबिकापुर और उदयपुर", "महामाया मंदिर, घड़ी चौक, घुनघुट्टा बाँध, रामगढ़ और सीताबेंगरा गुफा"], ["mainpat", "मैनपाट और सीतापुर", "टाइगर पॉइंट झरना, उल्टा पानी, बौद्ध मठ"], ["surajpur", "सूरजपुर और बिश्रामपुर", "कुदरगढ़ी माता, केनापारा, बिश्रामपुर स्टेशन"], ["pratappur", "प्रतापपुर और ओड़गी", "शिवपुर का शिव मंदिर, रकसगंडा झरना"], ["baikunthpur", "बैकुंठपुर और सोनहत", "कोरिया महल, झुमका बाँध, गौरघाट झरना"], ["manendragarh", "मनेंद्रगढ़ और चिरमिरी", "अमृतधारा झरना, सिद्ध बाबा धाम, फॉसिल पार्क"], ["janakpur", "जनकपुर और भरतपुर", "सीतामढ़ी हरचौका"], ["balrampur", "बलरामपुर और रामानुजगंज", "तातापानी के गर्म कुंड, डीपाडीह के प्राचीन मंदिर"], ["wadrafnagar", "वाड्रफनगर और राजपुर", "राजपुर का महामाया मंदिर, बसंतपुर का सोमनाथ धाम"], ["jashpur", "जशपुर और कुनकुरी", "कुनकुरी का महागिरजाघर, मधेश्वर महादेव, रानी दाह झरना"], ["pathalgaon", "पत्थलगाँव और बगीचा", "कैलाश गुफा, राजपुरी झरना"]].map(([id, a, b]) => `<li><a href="${PLAY}?city=${id}">${a}</a><p>${b}</p></li>`).join("")}</ul>
  <p><a href="/raipur/places">नाम वाली सारी जगहों की सूची</a></p>
  ${shots(true)}
</div></section>
<section><div class="wrap prose g-prose">
  <h2 id="asli">क्या असली है, क्या नहीं</h2>
  <p><strong>असली:</strong> सड़कें और उनके नाम, मकानों की जगह, तालाब, नदियों का रास्ता, रेल लाइन, स्टेशन, नाम वाली जगहें और क़रीब 1,500 दुकानों के नाम। ये खुले नक्शों से ली गई हैं।</p>
  <p><strong>अंदाज़ा या कल्पना:</strong> मकानों की ऊँचाई और रंग, ज़्यादातर दुकानें, मशहूर जगहों का रूप, पेड़, खेत, पहाड़ियाँ, बाँधों का रूप, सारी मेट्रो, बुलेट ट्रेन, मेला और बाज़ार।</p>
  <h2 id="sawal">सवाल</h2>
  <div>${faq(FAQ_HI)}</div>
  <h2 id="kisne">किसने बनाया</h2>
  <p>रायपुर के Belvoid ने। गेम 24 दिसंबर 2026 को आया। कोई जगह ग़लत दिखे या कुछ जुड़वाना हो तो <a href="mailto:${MAIL}?subject=Raipuriha">${MAIL}</a> पर लिखें।</p>
  <p class="meta">नक्शा © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, <a href="https://docs.overturemaps.org/attribution/">Overture Maps</a>, <a href="https://esa-worldcover.org/">ESA WorldCover 2021</a> (CC BY 4.0), <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen Terrain Tiles</a> (SRTM and GMTED2010 heights courtesy of the U.S. Geological Survey)</p>
</div></section>`, { faq: FAQ_HI });

  out["raipur/places.html"] = layout(P.places, `
<div class="doc-head"><div class="wrap">
  <h1>Places in the Raipur game</h1>
  <p class="lead">Raipuriha has more than ${total} named places on ${MAPS.length} maps. Drive to them, or search for one on the map inside the game. Colonies without a name board are there too.</p>
  <div class="cta"><a class="btn btn-solid" href="${PLAY}">Play the game</a><a class="btn btn-line" href="/raipur/about">About the game</a></div>
</div></div>
<div class="wrap doc">
  <nav class="toc" aria-label="On this page"><p>On this page</p>${MAPS.map((m) => `<a href="#${m.id}">${m.en}</a>`).join("")}</nav>
  <article class="prose g-places">
${MAPS.map((m) => `<h2 id="${m.id}">${m.en} <span lang="hne">${m.hi}</span></h2>
<p>${MAP_NOTES[m.id] || ""} <a href="${PLAY}?city=${m.id}">Open this map</a></p>
<ul>${m.list.map(([, hi, en]) => `<li>${en} <span lang="hi">${hi}</span></li>`).join("")}</ul>`).join("\n")}
<p>Positions come from open map data; a few shops stand where we think they are. How the buildings look is approximate. No shop paid to be here. Something in the wrong spot? Write to <a href="mailto:${MAIL}?subject=Raipuriha%20place">${MAIL}</a>.</p>
<p class="meta">Map © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, <a href="https://docs.overturemaps.org/attribution/">Overture Maps</a>, <a href="https://esa-worldcover.org/">ESA WorldCover 2021</a> (CC BY 4.0), <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen Terrain Tiles</a> (SRTM and GMTED2010 heights courtesy of the U.S. Geological Survey)</p>
  </article>
</div>`);
  return out;
}
