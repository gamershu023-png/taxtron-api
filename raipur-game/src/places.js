import { MORE_DISTRICTS, MORE_REGIONS } from './more.js';
// Public places only. Positions come from OpenStreetMap/Overture; `r` is how close you must get.
const PLACES = [
  ['gol', 'गोल चौक, DD नगर', 'Gole Chowk, DD Nagar', 81.60116, 21.23673], ['tanki', 'पानी टंकी, सेक्टर 1', 'Water Tank, Sector 1', 81.5978, 21.2337],
  ['raipura', 'रायपुरा चौक', 'Raipura Chowk', 81.6021, 21.2317], ['nit', 'NIT रायपुर', 'NIT Main Gate', 81.60375, 21.24805],
  ['science', 'साइंस कॉलेज', 'Science College', 81.6016, 21.2469], ['nalanda', 'नालंदा परिसर', 'Nalanda Parisar', 81.6055, 21.2466],
  ['anupam', 'अनुपम गार्डन', 'Anupam Garden', 81.6092, 21.2442], ['ashram', 'आश्रम चौक', 'Ashram Chowk', 81.6215, 21.2407],
  ['tatya', 'तात्यापारा चौक', 'Tatyapara Chowk', 81.6305, 21.2407], ['sharda', 'शारदा चौक', 'Sharda Chowk', 81.63435, 21.24314],
  ['jai', 'जयस्तंभ चौक', 'Jaistambh Chowk', 81.63562, 21.24353], ['ghadi', 'घड़ी चौक', 'Ghadi Chowk', 81.6432, 21.245],
  ['gudi', 'गोल बाज़ार', 'Gol Bazar', 81.6365, 21.2400], ['budha', 'बूढ़ा तालाब', 'Budha Talab', 81.6330, 21.2351],
  ['mahamaya', 'महामाया मंदिर', 'Mahamaya Mandir', 81.6286, 21.2319], ['station', 'रायपुर जंक्शन', 'Railway Station', 81.6305, 21.2560],
  ['fafadih', 'फाफाडीह चौक', 'Fafadih Chowk', 81.6361, 21.2565], ['mekahara', 'अंबेडकर अस्पताल', 'Ambedkar Hospital', 81.6412, 21.2487],
  ['oxy', 'ऑक्सीज़ोन', 'Oxyzone Park', 81.6452, 21.2465], ['raja', 'राजा तालाब', 'Raja Talab', 81.6528, 21.2470],
  ['gandhi', 'गांधी उद्यान', 'Gandhi Udyan', 81.6530, 21.2428], ['katora', 'कटोरा तालाब', 'Katora Talab', 81.6547, 21.2368],
  ['marine', 'मरीन ड्राइव, तेलीबांधा', 'Marine Drive, Telibandha', 81.6592, 21.2412], ['kali', 'कालीबाड़ी', 'Kalibadi', 81.6385, 21.2341],
];
// Long-running shops and eateries. Ages are from public listings and articles (see README); positions from Overture. Plain signs, no logos, no sponsors.
const SHOPS = [
  ['netaji', 'नेताजी होटल', 'Netaji Hotel, Katora Talab', 81.65115, 21.23465, '1956 ले', '#b3201c', '#fff3d6', 'sweet'],
  ['central', 'सेंट्रल बुक हाउस', 'Central Book House, Sadar Bazar', 81.63268, 21.23829, '1965 ले', '#1f4f7f', '#ffffff', 'book'],
  ['girnar', 'गिरनार रेस्टोरेंट', 'Girnar Restaurant, Jaistambh Chowk', 81.63533, 21.24373, '1971 ले', '#17603a', '#ffe9a8', 'food'],
  ['mamta', 'मंजू ममता रेस्टोरेंट', 'Manju Mamta Restaurant, MG Road', 81.6338, 21.24417, '1977 ले', '#f6efe0', '#a3195b', 'food'],
  ['madhu', 'मधु स्वीट्स', 'Madhu Sweets, opposite Raj Talkies', 81.63643, 21.24419, '40 साल ले', '#e8621d', '#fff6d8', 'sweet'],
  ['atj', 'अनोपचंद तिलोकचंद ज्वेलर्स', 'Anopchand Tilokchand Jewellers, Sadar Bazar', 81.63349, 21.23818, '60 साल ले जादा', '#3a1a10', '#ffd27a', 'gold'],
];
// Shops at Gole Chowk that a resident asked for. Offsets in metres from the middle of the chowk; which side they stand on is a guess.
const LOCAL = [
  ['bikaner', 'बीकानेर', 'Bikaner, Gole Chowk', 25, 11, 'मिठाई, नमकीन', '#c22a1e', '#fff3cf', 'sweet'],
  ['ibank', 'इंडियन बैंक', 'Indian Bank, Gole Chowk', 25, -1.5, 'DD नगर शाखा', '#f4f1e6', '#1d3f7a', 'bank'],
  // Asked for by a former student. No listing says where in DD Nagar it is, so this spot, in view from where the game starts, is a guess.
  ['anand', 'आनंद कोचिंग सेंटर', 'Anand Coaching Centre, DD Nagar', -14.3, 23.3, '9th-12th, JEE', '#16386b', '#ffd84a', 'class', 'ANAND COACHING CENTRE'],
];
// Big shops. `side` and `along` pick the building when the point lies on the road.
const BIG = [
  ['citymall', 'सिटी सेंटर मॉल', 'City Center Mall, Pandri', 81.64642, 21.25488], ['lalganga', 'लालगंगा शॉपिंग मॉल', 'Lalganga Shopping Mall, GE Road', 81.63938, 21.24493],
  ['dmart', 'डी मार्ट', 'D Mart, DD Nagar side of Ring Road', 81.59231, 21.23561], ['vishal1', 'विशाल मेगा मार्ट', 'Vishal Mega Mart, Guru Ghasidas Plaza', 81.62506, 21.24038, -1, 0],
  ['vishal2', 'विशाल मेगा मार्ट, पंडरी', 'Vishal Mega Mart, Pandri', 81.65325, 21.25676, 1, 0],
  ['magneto', 'मैग्नेटो मॉल', 'Magneto The Mall', 81.68421, 21.24067], ['mall36', 'सिटी मॉल 36', 'City Mall 36', 81.68575, 21.23645], ['ambuja', 'अंबुजा सिटी सेंटर', 'Ambuja City Centre', 81.68768, 21.2753],
  ['zora', 'ज़ोरा मॉल', 'Zora The Mall', 81.71441, 21.23849], ['colors', 'कलर्स मॉल', 'Colors Mall', 81.65655, 21.21717], ['haat', 'हफ्ता बजार', 'Weekly market (made up), Bhatagaon side', 81.6207, 21.2189], ['mela', 'मेला', 'Winter fair (made up), GE Road near NIT', 81.60501, 21.2470],
  ['gate', 'भिलाई-दुर्ग रद्दा', 'GE Road, way to Bhilai and Durg', 81.4945, 21.2416],
];
// The rest of Raipur: colonies, landmarks and the edges of the city.
const MORE = [
  ['radiant', 'द रेडिएंट वे स्कूल', 'The Radiant Way School', 81.59148, 21.25177], ['statue', 'स्वामी विवेकानंद मूर्ति', 'Vivekananda statue, Budha Talab', 81.6335, 21.2327], ['samta', 'समता कॉलोनी', 'Samta Colony', 81.62453, 21.24614],
  ['shankar', 'शंकर नगर', 'Shankar Nagar', 81.6632, 21.2523], ['brahman', 'ब्राह्मणपारा', 'Brahmanpara', 81.62727, 21.23878], ['telibandha', 'तेलीबांधा चौक', 'Telibandha Chowk', 81.6721, 21.2381],
  ['ram', 'श्री राम मंदिर', 'Shree Ram Mandir', 81.67988, 21.23727], ['aiims', 'एम्स रायपुर', 'AIIMS Raipur', 81.5795, 21.2564], ['tatibandh', 'टाटीबंध चौक', 'Tatibandh Chowk', 81.5706, 21.2594],
  ['devendra', 'देवेंद्र नगर', 'Devendra Nagar', 81.64993, 21.25795], ['mowa', 'मोवा', 'Mowa', 81.6743, 21.2691], ['gudhiyari', 'भारत माता चौक, गुढ़ियारी', 'Bharat Mata Chowk, Gudhiyari', 81.62019, 21.26078],
  ['amles', 'अमलेश्वर', 'Amleshwar', 81.5790, 21.2085], ['kharun', 'खारुन नदी', 'Kharun river, Amleshwar side', 81.5878, 21.2152], ['pachpedi', 'पचपेड़ी नाका', 'Pachpedi Naka', 81.6498, 21.2212], ['bhatagaon', 'भाटागांव चौक', 'Bhatagaon', 81.6207, 21.2189], ['mahadev', 'महादेव घाट', 'Mahadev Ghat', 81.59182, 21.21915], ['hatk', 'हटकेश्वर महादेव', 'Hatkeshwar Mahadev Temple', 81.59106, 21.2159], ['jhula', 'लक्ष्मण झूला', 'Laxman Jhula, footbridge on the Kharun', 81.59022, 21.21556],
  ['energy', 'ऊर्जा पार्क', 'Energy Park', 81.69679, 21.21403], ['airport', 'विवेकानंद एयरपोर्ट', 'Swami Vivekananda Airport', 81.74026, 21.18591], ['khamtarai', 'खमतराई', 'Khamtarai', 81.6365, 21.2835],
  ['kumhari', 'कुम्हारी', 'Kumhari', 81.5199, 21.248], ['kstn', 'कुम्हारी टेसन', 'Kumhari Station', 81.5165, 21.244], ['kharunk', 'खारुन पुल, कुम्हारी', 'Kharun bridge, Kumhari', 81.5399, 21.2538], ['birgaon', 'बिरगांव', 'Birgaon', 81.6289, 21.2992], ['urla', 'उरला', 'Urla', 81.628, 21.3089], ['tekari', 'टेकारी', 'Tekari', 81.6864, 21.3181], ['guma', 'गुमा', 'Guma', 81.5635, 21.3114], ['borjhara', 'बोरझरा', 'Borjhara', 81.5949, 21.3046],
];
const BHILAI = [
  ['civic', 'सिविक सेंटर', 'Civic Centre, Bhilai', 81.34248, 21.18689], ['jubilee', 'जुबली पार्क, सेक्टर 6', 'Jubilee Park, Sector 6, Bhilai', 81.35003, 21.19142], ['globe', 'ग्लोब चौक', 'Globe Chowk', 81.33879, 21.18744], ['jayanti', 'जयंती स्टेडियम', 'Jayanti Stadium', 81.34435, 21.17925],
  ['maitri', 'मैत्री बाग', 'Maitri Bagh Zoo', 81.35313, 21.17408], ['bsp', 'भिलाई स्टील प्लांट', 'Bhilai Steel Plant, main gate', 81.38462, 21.19555], ['equip', 'इक्विपमेंट चौक', 'Equipment Chowk', 81.37796, 21.2018],
  ['power', 'पावर हाउस', 'Power House', 81.37586, 21.2082], ['khursipar', 'खुर्सीपार', 'Khursipar', 81.40097, 21.20771], ['supela', 'सुपेला घड़ी चौक', 'Supela Ghadi Chowk', 81.34962, 21.20641], ['akash', 'आकाश गंगा', 'Akash Ganga, Supela', 81.35062, 21.20536],
  ['nehru', 'नेहरू नगर', 'Nehru Nagar', 81.32673, 21.20658], ['bhstn', 'भिलाई नगर स्टेशन', 'Bhilai Nagar Station', 81.33485, 21.20107], ['sector9', 'सेक्टर 9 अस्पताल', 'Sector 9 Hospital', 81.3163, 21.18837], ['risali', 'रिसाली', 'Risali', 81.33566, 21.15858],
  ['hudco', 'हुडको, वार्ड 70', 'HUDCO, Ward 70, Bhilai', 81.30801, 21.1865], ['shriramc', 'श्रीराम चौक, हुडको', 'Shriram Chowk, HUDCO', 81.30717, 21.18605], ['amdi', 'अमदी नगर, हुडको', 'Amdi Nagar, HUDCO', 81.31245, 21.19153], ['bit', 'BIT दुर्ग', 'BIT Durg', 81.2988, 21.1924], ['durg', 'दुर्ग जंक्शन', 'Durg Junction', 81.29187, 21.19998], ['busdurg', 'दुर्ग बस स्टैंड', 'Durg Bus Stand', 81.28263, 21.18674],
  ['gandhid', 'गांधी चौक, दुर्ग', 'Gandhi Chowk, Durg', 81.27551, 21.18789], ['rungta', 'रूंगटा यूनिवर्सिटी', 'Rungta University', 81.3463, 21.23419], ['csvtu', 'CSVTU भिलाई', 'CSVTU, Newai', 81.36945, 21.1361], ['sstc', 'शंकराचार्य परिसर, जुनवानी', 'Shri Shankaracharya Campus, Junwani', 81.30775, 21.2174], ['iit', 'IIT भिलाई', 'IIT Bhilai', 81.318, 21.2446],
  ['deob', 'देवबलोदा शिव मंदिर', 'Deobaloda Shiva Temple', 81.4733, 21.2186], ['charoda', 'चरोदा', 'Charoda', 81.4462, 21.2159], ['bhilai3', 'भिलाई 3', 'Bhilai 3', 81.4312, 21.2078], ['shivnath', 'शिवनाथ नदी पुल', 'Shivnath river bridge, GE Road', 81.2418, 21.1664], ['utai', 'उतई', 'Utai', 81.3911, 21.1148], ['mahmara', 'महमरा', 'Mahmara', 81.2346, 21.1681], ['purai', 'पुरई', 'Purai', 81.345, 21.116], ['auri', 'औंरी', 'Auri', 81.4833, 21.1694], ['jevrasirsa', 'जेवरा सिरसा', 'Jevra Sirsa', 81.31, 21.2686],
  // Ramnagar, north of Supela (asked for by players): spots from the addresses in Overture Places
  ['ramnagar', 'रामनगर, आजाद चौक', 'Ramnagar, Azad Chowk, Bhilai', 81.3597, 21.2143], ['rnindira', 'इंदिरा चौक, रामनगर', 'Indira Chowk, Ramnagar', 81.354, 21.216], ['rnjaihind', 'जय हिंद चौक, रामनगर', 'Jai Hind Chowk, Ramnagar', 81.3598, 21.2206], ['rnpardesi', 'परदेशी चौक, रामनगर', 'Pardeshi Chowk, Ramnagar Road', 81.3536, 21.2133],
  ['rnram', 'राम जानकी मंदिर, रामनगर', 'Ram Janki Mandir, Ramnagar', 81.3592, 21.216], ['rnkali', 'कालीबाड़ी, रामनगर', 'Kalibari, near Ramnagar', 81.3527, 21.2199], ['rnshital', 'माँ शीतल मंदिर, रामनगर', 'Maa Shital Mandir, Ramnagar', 81.3604, 21.2173],
  ['rnlal', 'लाल मैदान', 'Lal Maidan, home of a Durga festival, Ramnagar', 81.3552, 21.2178], ['rnschool', 'शहीद वीर नारायण सिंह स्कूल', 'Shahid Veer Narayan Singh Higher Secondary School', 81.3589, 21.2164], ['rnbazar', 'श्री राम मार्केट, रामनगर', 'Shri Ram Market, Ramnagar', 81.3553, 21.2151], ['rnpark', 'सुंदर नगर पार्क', 'Sunder Nagar Park, Ramnagar', 81.356, 21.2217], ['rnmukti', 'मुक्तिधाम, रामनगर', 'Muktidham, Ramnagar', 81.3628, 21.2152],
];
const BIGB = [['surya', 'सूर्या मॉल', 'Surya Treasure Island Mall', 81.32287, 21.21864], ['haat', 'हफ्ता बजार', 'Weekly market (made up), Supela side', 81.35054, 21.20429], ['mela', 'मेला', 'Winter fair (made up), near Civic Centre', 81.3405, 21.1835], ['gate', 'रइपुर रद्दा', 'Way to Raipur', 81.4880, 21.2399]];
// Nava Raipur. Positions from Overture places and OpenStreetMap; villages keep their real names.
/** Ids of all villages: they get the things in village.js. */
export const VILL = new Set(['tekari', 'guma', 'borjhara', 'mahmara', 'purai', 'auri', 'jevrasirsa']);
const vill = (l) => l.map(([hi, en, lon, lat]) => { const id = en.toLowerCase().replace(/[^a-z]/g, ''); if (!['mandirhasaud', 'tulsipur', 'lalbagh', 'mamtanagar', 'kanchanbagh', 'chikhli', 'basantpur', 'jevrasirsa'].includes(id)) VILL.add(id); return [id, hi, en, lon, lat]; });
const NAYA = [
  ['mantra', 'मंत्रालय, महानदी भवन', 'Mahanadi Bhawan, the Secretariat', 81.79668, 21.15972], ['indra', 'इंद्रावती भवन', 'Indravati Bhawan', 81.7961, 21.1564], ['cpark', 'सेंट्रल पार्क', 'Central Park', 81.7837, 21.158],
  ['cbd', 'सीबीडी, नवा रइपुर', 'Central Business District', 81.7755, 21.1648], ['stadium', 'शहीद वीर नारायण सिंह स्टेडियम', 'Veer Narayan Singh Cricket Stadium', 81.824, 21.2034], ['sendh', 'सेंध तरिया', 'Sendh Lake', 81.8041, 21.2058], ['sathya', 'सत्य साईं संजीवनी अस्पताल', 'Sathya Sai Sanjeevani Hospital', 81.8114, 21.211],
  ['tribal', 'आदिवासी संग्रहालय', 'Tribal Museum', 81.76016, 21.1607], ['bhoram', 'भोरमदेव मंदिर (नकल)', 'Bhoramdeo Temple replica, Purkhauti', 81.76519, 21.11612], ['mukt', 'पुरखौती मुक्तांगन', 'Purkhauti Muktangan', 81.7655, 21.1165], ['safari', 'जंगल सफारी', 'Jungle Safari', 81.7732, 21.1046],
  ['iim', 'IIM रायपुर', 'IIM Raipur', 81.8199, 21.1179], ['iiit', 'IIIT नवा रायपुर', 'IIIT Naya Raipur', 81.7646, 21.1293], ['hnlu', 'HNLU', 'Hidayatullah National Law University', 81.7589, 21.1067], ['kalinga', 'कलिंगा यूनिवर्सिटी', 'Kalinga University', 81.8206, 21.167],
  ['balco', 'बालको मेडिकल सेंटर', 'BALCO Medical Centre', 81.7745, 21.1231], ['jhanjh', 'झांझ तरिया', 'Jhanjh Lake', 81.7765, 21.1475], ['nstn', 'नवा रायपुर टेसन', 'Naya Raipur Station', 81.8009, 21.2179],
  ...vill([['मंदिर हसौद', 'Mandir Hasaud', 81.7788, 21.2278], ['केंद्री', 'Kendri', 81.738, 21.1], ['माना', 'Mana', 81.732, 21.1629], ['कोटनी', 'Kotni', 81.8161, 21.1718], ['पलौद', 'Paloud', 81.821, 21.1807], ['उपरवारा', 'Uparwara', 81.7659, 21.1127], ['कुहेरा', 'Kuhera', 81.809, 21.155], ['छतौना', 'Chhatauna', 81.793, 21.224], ['नवागांव', 'Nawagaon', 81.778, 21.14], ['गनोद', 'Ganod', 81.8465, 21.147]])
];
const NBIG = [['haat', 'हफ्ता बजार', 'Weekly market (made up), Mandir Hasaud', 81.7765, 21.2245], ['mela', 'मेला', 'Winter fair (made up), near Central Park', 81.7795, 21.153]];
// Rajnandgaon, which people call Nandgaon.
const NAND = [
  ['nstn', 'राजनांदगांव टेसन', 'Rajnandgaon Station', 81.0377, 21.1008], ['newbus', 'नवा बस स्टैंड', 'New Bus Stand', 81.0282, 21.0978], ['manav', 'मानव मंदिर चौक', 'Manav Mandir Chowk', 81.0333, 21.0955], ['ganj', 'गंज चौक', 'Ganj Chowk', 81.0406, 21.091], ['imam', 'इमाम चौक', 'Imam Chowk', 81.0338, 21.0974],
  ['rani', 'रानी सागर', 'Rani Sagar', 81.0302, 21.0926], ['college', 'दिग्विजय कॉलेज', 'Digvijay College', 81.0308, 21.0914], ['budhas', 'बूढ़ा सागर', 'Budha Sagar', 81.0262, 21.0937], ['stadium', 'दिग्विजय स्टेडियम', 'Digvijay Stadium', 81.0198, 21.0944], ['hockey', 'हॉकी स्टेडियम', 'International Hockey Stadium', 81.0277, 21.0877],
  ['choupati', 'चौपाटी', 'Choupati', 81.0233, 21.0919], ['energyn', 'ऊर्जा पार्क', 'Energy Park', 81.0241, 21.0891], ['sheetla', 'शीतला मंदिर', 'Sheetla Mandir', 81.0308, 21.0931], ['barfani', 'बर्फानी धाम', 'Barfani Dham', 81.0064, 21.0929], ['medical', 'मेडिकल कॉलेज अस्पताल', 'Medical College Hospital, Pendri', 80.9983, 21.1009], ['bnc', 'BNC मिल', 'BNC Mill (closed)', 81.0257, 21.1024],
  ['mohbr', 'शिवनाथ पुल, मोहारा', 'Shivnath bridge, Mohara', 81.0430, 21.0611],
  ...vill([['पेंड्री', 'Pendri', 80.984, 21.095], ['बसंतपुर', 'Basantpur', 81.021, 21.083], ['मोहारा', 'Mohara', 81.0392, 21.0691], ['नंदई', 'Nandai', 81.0341, 21.0818], ['चिखली', 'Chikhli', 81.039, 21.107], ['तुलसीपुर', 'Tulsipur', 81.019, 21.102], ['लाल बाग', 'Lal Bagh', 81.024, 21.0952], ['ममता नगर', 'Mamta Nagar', 81.021, 21.099], ['कंचनबाग', 'Kanchanbagh', 81.053, 21.096]])
];
const NANDB = [['haat', 'हफ्ता बजार', 'Weekly market (made up), Nandai side', 81.0385, 21.0795], ['mela', 'मेला', 'Winter fair (made up), east of the town', 81.062, 21.103]];
// The rest of Raipur district. Village names and places from map data; only villages whose name stands in the data are named.
const RURR = [
  ['arang', 'आरंग', 'Arang', 81.9675, 21.1975], ['bhand', 'भांड देवल मंदिर', 'Bhand Dewal Temple, Arang', 81.9623, 21.1957], ['bagesh', 'बाबा बागेश्वरनाथ मंदिर', 'Baba Bageshwarnath Temple, Arang', 81.9708, 21.1977], ['chandk', 'माता कौशल्या मंदिर, चंदखुरी', 'Mata Kaushalya Temple, Chandkhuri', 81.812, 21.3196], ['champaran', 'चंपारण', 'Champaran', 81.9181, 21.0433],
  ['tila', 'हनुमान मूर्ति, टीला', 'Hanuman statue, Tila', 81.8561, 20.9721], ['nawapara', 'नवापारा राजिम', 'Nawapara Rajim', 81.8678, 20.9661], ['mahanadi', 'महानदी पुल', 'Mahanadi bridge, near Arang', 82.0109, 21.1650], ['abhanpur', 'अभनपुर', 'Abhanpur', 81.7474, 21.0541], ['sru', 'रावतपुरा सरकार यूनिवर्सिटी', 'Shri Rawatpura Sarkar University, Dhaneli', 81.6938, 21.1549], ['tilda', 'तिल्दा नेवरा', 'Tilda Neora', 81.7978, 21.5434],
  ['tstn', 'तिल्दा नेवरा टेसन', 'Tilda Neora Station', 81.7949, 21.5507], ['mission', 'मिशन अस्पताल, तिल्दा', 'Mission Hospital, Tilda', 81.7905, 21.554], ['kharora', 'खरोरा', 'Kharora', 81.9198, 21.3949], ['siltara', 'सिलतरा', 'Siltara industrial area', 81.6643, 21.3695], ['dharsiwa', 'धरसींवा', 'Dharsiwa', 81.6724, 21.4121], ['pendra', 'पेंड्रावन बांध', 'Pendrawan Reservoir', 81.8555, 21.4035],
  ...vill([['मांढर', 'Mandhar', 81.7047, 21.3376], ['सिलयारी', 'Silyari', 81.7468, 21.4275], ['बैकुंठ', 'Baikunth', 81.7801, 21.4978], ['तरपोंगी', 'Tarpongi', 81.6968, 21.4947], ['कुथरेल', 'Kuthrel', 81.7415, 21.4473], ['सारागांव', 'Saragaon', 81.7993, 21.3629], ['बरौंडा', 'Baraunda', 81.8242, 21.3821], ['बंगोली', 'Bangoli', 81.8541, 21.3976], ['मुरा', 'Mura', 81.8696, 21.4397], ['माठ', 'Math', 81.903, 21.3915], ['नहरडीह', 'Nahardih', 81.954, 21.43], ['सिर्री', 'Sirri', 81.9751, 21.3958], ['भैंसा', 'Bhainsa', 82.0088, 21.4051],
    ['दोंदे खुर्द', 'Donde Khurd', 81.7488, 21.3221], ['मुनगेसर', 'Mungesar', 81.8174, 21.2983], ['आमेरी', 'Ameri', 81.876, 21.325], ['अकोली', 'Akoli', 81.8661, 21.2787], ['नारा', 'Nara', 81.8984, 21.27], ['भानसोज', 'Bhansoj', 81.9161, 21.2714], ['गुल्लू', 'Gullu', 82.0151, 21.266], ['रसनी', 'Rasni', 81.9386, 21.1989], ['लखोली', 'Lakholi', 81.8886, 21.2015], ['गोंडा', 'Gonda', 81.9431, 21.1264], ['तोरला', 'Torla', 81.8905, 21.0853], ['गातापार', 'Gatapar', 81.7695, 21.0225], ['मानिकचौरी', 'Manikchauri', 81.7836, 21.005], ['कोलर', 'Kolar', 81.6608, 21.085], ['पथरीडीह', 'Patharidih', 81.5965, 21.3389]])
];
const RURRB = [['haat', 'हफ्ता बजार', 'Weekly market (made up), Arang', 81.9585, 21.1925], ['mela', 'मेला', 'Winter fair (made up), Arang side', 81.974, 21.2045]];
const RURD = [
  ['patan', 'पाटन', 'Patan', 81.5447, 21.0399], ['phosp', 'पाटन अस्पताल', 'Patan Hospital', 81.5438, 21.0402], ['mahap', 'महामाया मंदिर, पाटन', 'Mahamaya Mandir, Patan', 81.5516, 21.0355], ['ppolice', 'पाटन थाना चौक', 'Patan Police Station', 81.546, 21.0396], ['nagpura', 'नगपुरा जैन तीर्थ', 'Nagpura Parshwa Tirth', 81.2162, 21.2304],
  ['dhamdha', 'धमधा', 'Dhamdha', 81.3334, 21.4605], ['dmaha', 'त्रिमूर्ति महामाया, धमधा', 'Trimurti Mahamaya, Dhamdha', 81.3276, 21.4578], ['ahiwara', 'अहिवारा', 'Ahiwara', 81.4193, 21.3539],
  ['nandini', 'नंदिनी नगर', 'Nandini Nagar', 81.403, 21.353], ['rstn', 'रसमड़ा टेसन', 'Rasmara Station', 81.2184, 21.2048], ['sagni', 'सगनी घाट', 'Sagni Ghat', 81.3286, 21.3668], ['jheet', 'झीट', 'Jheet', 81.5643, 21.1303], ['jamgaonr', 'जामगांव', 'Jamgaon', 81.524, 21.14],
  ...vill([['तर्रा', 'Tarra', 81.5025, 21.1147], ['सेलूद', 'Selud', 81.4223, 21.084], ['फुंडा', 'Funda', 81.4878, 21.0743], ['देवादा', 'Devada', 81.498, 21.07], ['औसर', 'Ausar', 81.5159, 20.943], ['रानीतराई', 'Ranitarai', 81.5363, 20.9374], ['बेल्हारी', 'Belhari', 81.4557, 20.8856], ['अंडा', 'Anda', 81.2734, 21.0751], ['निकुम', 'Nikum', 81.2138, 21.0575], ['अंजोरा', 'Anjora', 81.2153, 21.156], ['रसमड़ा', 'Rasmada', 81.2154, 21.1967], ['रिसामा', 'Risama', 81.325, 21.059],
    ['कंडरका', 'Kandarka', 81.4777, 21.2981], ['मुरमुंदा', 'Murmunda', 81.4545, 21.3179], ['अहेरी', 'Aheri', 81.3836, 21.3123], ['मेड़ेसरा', 'Medesara', 81.3582, 21.3727], ['पथरिया', 'Pathariya', 81.36, 21.4083], ['पेंड्रीतराई', 'Pendritarai', 81.4398, 21.4208], ['हसदा', 'Hasda', 81.201, 21.3042], ['खपरी', 'Khapri', 81.2536, 21.3366], ['घोठा', 'Ghotha', 81.2231, 21.4133], ['रौंदा', 'Raunda', 81.1908, 21.4787], ['अकोली', 'Akoli', 81.2459, 21.455], ['करंजा भिलाई', 'Karanja Bhilai', 81.3182, 21.2845]])
];
const RURDB = [['haat', 'हफ्ता बजार', 'Weekly market (made up), Patan', 81.5405, 21.0365], ['mela', 'मेला', 'Winter fair (made up), Patan side', 81.551, 21.0445]];
for (const r of Object.values(MORE_REGIONS)) Object.assign(r, { places: r.places.flatMap((p) => (p.v ? vill([p.a]) : [p])), more: [], shops: [], local: [] });
/** The maps, three to a district. In raipur and bhilai a gate on the main road marks the way out. */
export const REGIONS = Object.assign({
  raipur: { id: 'raipur', dir: '', hi: 'रइपुर', en: 'Raipur', taxiHi: 'टेसन ले सुरू', view: 'marine', hub: 'gol', field: [-1680, 354], stn: 'station', rail: 'रायपुर जंक्शन  RAIPUR JN', hosp: 'mekahara', hospHi: 'अंबेडकर अस्पताल', hospEn: 'Ambedkar Hospital', taxi: 'station', race: ['jai', 'ghadi', 'gandhi', 'marine'], raceHi: 'जयस्तंभ ले मरीन ड्राइव', bus: ['station', 'fafadih', 'sharda', 'jai', 'ghadi', 'oxy', 'gandhi', 'marine'], busHi: 'टेसन ले मरीन ड्राइव', busEn: 'station to Marine Drive', gate: ['भिलाई - दुर्ग', 'BHILAI - DURG'], places: PLACES, more: MORE, shops: SHOPS, local: LOCAL, big: BIG },
  bhilai: { id: 'bhilai', dir: 'bhilai/', hi: 'भिलाई-दुर्ग', en: 'Bhilai-Durg', taxiHi: 'सिविक सेंटर ले सुरू', view: 'civic', hub: 'civic', field: [-2377, 1094], stn: 'durg', rail: 'दुर्ग जंक्शन  DURG JN', hosp: 'sector9', hospHi: 'सेक्टर 9 अस्पताल', hospEn: 'Sector 9 Hospital', taxi: 'civic', race: ['jayanti', 'civic', 'globe', 'bhstn'], raceHi: 'जयंती स्टेडियम ले भिलाई नगर टेसन', bus: ['durg', 'bit', 'hudco', 'sector9', 'globe', 'civic', 'supela', 'power'], busHi: 'दुर्ग टेसन ले पावर हाउस', busEn: 'Durg station to Power House', gate: ['रइपुर', 'RAIPUR'], places: BHILAI, more: [], shops: [], local: [], big: BIGB },
  naya: { id: 'naya', dir: 'naya/', hi: 'नवा रइपुर', en: 'Naya Raipur', hub: 'mantra', field: [-3459, -2557], stn: 'nstn', rail: 'नवा रायपुर  NAYA RAIPUR', hosp: 'balco', hospHi: 'बालको अस्पताल', hospEn: 'BALCO Medical Centre', taxi: 'cpark', race: ['mantra', 'cpark', 'jhanjh', 'tribal'], raceHi: 'मंत्रालय ले संग्रहालय', bus: ['kalinga', 'kotni', 'paloud', 'stadium', 'sathya'], busHi: 'कलिंगा ले सत्य साईं अस्पताल', busEn: 'Kalinga University to Sathya Sai Hospital', taxiHi: 'सेंट्रल पार्क ले सुरू', view: 'sendh', places: NAYA, more: [], shops: [], local: [], big: NBIG },
  rraipur: { id: 'rraipur', rural: 1, dir: 'rraipur/', hi: 'रइपुर गंवई', en: 'Rural Raipur', hub: 'arang', field: [9200, 9500], stn: 'tstn', rail: 'तिल्दा नेवरा  TILDA NEORA', hosp: 'mission', hospHi: 'मिशन अस्पताल', hospEn: 'the Mission Hospital, Tilda', taxi: 'arang', race: ['arang', 'bhand', 'rasni'], raceHi: 'आरंग ले रसनी', bus: ['bagesh', 'arang', 'bhand', 'rasni'], busHi: 'आरंग ले रसनी', busEn: 'Arang to Rasni', taxiHi: 'आरंग ले सुरू', view: 'arang', places: RURR, more: [], shops: [], local: [], big: RURRB },
  nandgaon: { id: 'nandgaon', dir: 'nandgaon/', hi: 'नांदगांव', en: 'Rajnandgaon', hub: 'manav', field: [3500, 2500], stn: 'nstn', rail: 'राजनांदगांव  RAJNANDGAON', hosp: 'medical', hospHi: 'मेडिकल कॉलेज अस्पताल', hospEn: 'the Medical College Hospital', taxi: 'nstn', race: ['nstn', 'manav', 'rani', 'stadium'], raceHi: 'टेसन ले स्टेडियम', bus: ['nstn', 'imam', 'manav', 'college', 'budhas', 'stadium', 'medical'], busHi: 'टेसन ले मेडिकल कॉलेज', busEn: 'station to the Medical College', taxiHi: 'टेसन ले सुरू', view: 'rani', places: NAND, more: [], shops: [], local: [], big: NANDB },
  rdurg: { id: 'rdurg', rural: 1, dir: 'rdurg/', hi: 'दुर्ग गंवई', en: 'Rural Durg', hub: 'patan', field: [18000, 17000], stn: 'rstn', rail: 'रसमड़ा  RASMARA', hosp: 'phosp', hospHi: 'पाटन अस्पताल', hospEn: 'Patan Hospital', taxi: 'patan', race: ['patan', 'devada', 'funda'], raceHi: 'पाटन ले फुंडा', bus: ['mahap', 'patan', 'devada', 'funda'], busHi: 'पाटन ले फुंडा', busEn: 'Patan to Funda', taxiHi: 'पाटन ले सुरू', view: 'patan', places: RURD, more: [], shops: [], local: [], big: RURDB }
}, MORE_REGIONS);
/** Paddy buying centres: the village next to which each one stands. Made up, not the real centres. */
const PADDY = { rraipur: 'bhansoj', rdurg: 'jamgaonr', nandgaon: 'mohara', dhamtari: 'loharsi', kurud: 'sirwe', nagri: 'borai', bhatapara: 'dhekuna', baloda: 'arjuni', kasdol: 'sel', bemetara: 'basni', saja: 'kodwa', nawagarh: 'bhopsara', mungeli: 'rehuta', lormi: 'naurangpur', pathariya: 'junwanipathariya', bilaspur: 'lokhandi', ratanpur: 'belpan', masturi: 'mudpar', dongargarh: 'lalbahadurnagar', rnandgaon: 'bharregaon', dongargaon: 'khujji', balod: 'jagannathpur', gunderdehi: 'suregaon', dalli: 'gudum' };
for (const [k, id] of Object.entries(PADDY)) { const R = REGIONS[k], p = [...R.places, ...R.more || []].find((q) => q[0] === id); R.big = [...R.big, ['kendra', 'धान खरीदी केंद्र', `Paddy buying centre (made up), ${p[2]}`, p[3] + .0012, p[4] + .0012]]; }
/** The loading siding for the ore job. Made up, beside the real sidings south of Dalli Rajhara. */
REGIONS.dalli.big = [...REGIONS.dalli.big, ['oreyard', 'लोहा लदाई साइडिंग', 'Ore loading siding (made up), Dalli Rajhara', 81.0782, 20.5755]];
/** What the menu shows: the districts, three areas each. */
export const DISTRICTS = [['रइपुर जिला', 'Raipur district', ['raipur', 'naya', 'rraipur']], ['दुर्ग जिला', 'Durg district', ['bhilai', 'rdurg']], ...MORE_DISTRICTS];
/** The five revenue divisions of the state, in the order of the menu. A district's own number is the fourth entry of its line above; the older ones are listed here. */
export const DIVISIONS = [['रइपुर संभाग', 'Raipur division'], ['दुर्ग संभाग', 'Durg division'], ['बिलासपुर संभाग', 'Bilaspur division'], ['बस्तर संभाग', 'Bastar division'], ['सरगुजा संभाग', 'Surguja division']];
const DIV = { 'Durg district': 1, 'Rajnandgaon district': 1, 'Balod district': 1, 'Bemetara district': 1, 'Mungeli district': 2, 'Bilaspur district': 2 };
export const divOf = (d) => d[3] ?? DIV[d[1]] ?? 0;
// In the Android app the two big shop chains carry a plain name: Google Play is strict about brand names and looks.
if (typeof document !== 'undefined' && document.documentElement.classList.contains('app')) for (const [id, hi, en] of [['dmart', 'सुपर बजार', 'Super bazaar, DD Nagar side of Ring Road'], ['vishal1', 'कपड़ा बजार', 'Kapda bazaar, GE Road'], ['vishal2', 'कपड़ा बजार, पंडरी', 'Kapda bazaar, Pandri']]) for (const l of Object.values(REGIONS).map((r) => r.big)) for (const p of l || []) if (p[0] === id) { p[1] = hi; p[2] = en; }
