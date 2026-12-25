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
  ['gate', 'भिलाई-दुर्ग रद्दा', 'Ring Road, way to Bhilai and Durg', 81.5505, 21.2542],
];
// The rest of Raipur: colonies, landmarks and the edges of the city.
const MORE = [
  ['radiant', 'द रेडिएंट वे स्कूल', 'The Radiant Way School', 81.59148, 21.25177], ['statue', 'स्वामी विवेकानंद मूर्ति', 'Vivekananda statue, Budha Talab', 81.6335, 21.2327], ['samta', 'समता कॉलोनी', 'Samta Colony', 81.62453, 21.24614],
  ['shankar', 'शंकर नगर', 'Shankar Nagar', 81.6632, 21.2523], ['brahman', 'ब्राह्मणपारा', 'Brahmanpara', 81.62727, 21.23878], ['telibandha', 'तेलीबांधा चौक', 'Telibandha Chowk', 81.6721, 21.2381],
  ['ram', 'श्री राम मंदिर', 'Shree Ram Mandir', 81.67988, 21.23727], ['aiims', 'एम्स रायपुर', 'AIIMS Raipur', 81.5795, 21.2564], ['tatibandh', 'टाटीबंध चौक', 'Tatibandh Chowk', 81.5706, 21.2594],
  ['devendra', 'देवेंद्र नगर', 'Devendra Nagar', 81.64993, 21.25795], ['mowa', 'मोवा', 'Mowa', 81.6743, 21.2691], ['gudhiyari', 'भारत माता चौक, गुढ़ियारी', 'Bharat Mata Chowk, Gudhiyari', 81.62019, 21.26078],
  ['pachpedi', 'पचपेड़ी नाका', 'Pachpedi Naka', 81.6498, 21.2212], ['bhatagaon', 'भाटागांव चौक', 'Bhatagaon', 81.6207, 21.2189], ['mahadev', 'महादेव घाट', 'Mahadev Ghat', 81.59182, 21.21915],
  ['energy', 'ऊर्जा पार्क', 'Energy Park', 81.69679, 21.21403], ['airport', 'विवेकानंद एयरपोर्ट', 'Swami Vivekananda Airport', 81.74026, 21.18591], ['khamtarai', 'खमतराई', 'Khamtarai', 81.6365, 21.2835],
];
const BHILAI = [
  ['civic', 'सिविक सेंटर', 'Civic Centre, Bhilai', 81.34248, 21.18689], ['globe', 'ग्लोब चौक', 'Globe Chowk', 81.33879, 21.18744], ['jayanti', 'जयंती स्टेडियम', 'Jayanti Stadium', 81.34435, 21.17925],
  ['maitri', 'मैत्री बाग', 'Maitri Bagh Zoo', 81.35313, 21.17408], ['bsp', 'भिलाई स्टील प्लांट', 'Bhilai Steel Plant, main gate', 81.38462, 21.19555], ['equip', 'इक्विपमेंट चौक', 'Equipment Chowk', 81.37796, 21.2018],
  ['power', 'पावर हाउस', 'Power House', 81.37586, 21.2082], ['khursipar', 'खुर्सीपार', 'Khursipar', 81.40097, 21.20771], ['supela', 'सुपेला घड़ी चौक', 'Supela Ghadi Chowk', 81.34962, 21.20641], ['akash', 'आकाश गंगा', 'Akash Ganga, Supela', 81.35062, 21.20536],
  ['nehru', 'नेहरू नगर', 'Nehru Nagar', 81.32673, 21.20658], ['bhstn', 'भिलाई नगर स्टेशन', 'Bhilai Nagar Station', 81.33485, 21.20107], ['sector9', 'सेक्टर 9 अस्पताल', 'Sector 9 Hospital', 81.3163, 21.18837], ['risali', 'रिसाली', 'Risali', 81.33566, 21.15858],
  ['hudco', 'हुडको', 'Hudco', 81.30801, 21.1865], ['bit', 'BIT दुर्ग', 'BIT Durg', 81.2988, 21.1924], ['durg', 'दुर्ग जंक्शन', 'Durg Junction', 81.29187, 21.19998], ['busdurg', 'दुर्ग बस स्टैंड', 'Durg Bus Stand', 81.28263, 21.18674],
  ['gandhid', 'गांधी चौक, दुर्ग', 'Gandhi Chowk, Durg', 81.27551, 21.18789], ['rungta', 'रूंगटा यूनिवर्सिटी', 'Rungta University', 81.3463, 21.23419], ['csvtu', 'CSVTU भिलाई', 'CSVTU, Newai', 81.36945, 21.1361], ['iit', 'IIT भिलाई', 'IIT Bhilai', 81.318, 21.2446],
];
const BIGB = [['surya', 'सूर्या मॉल', 'Surya Treasure Island Mall', 81.32287, 21.21864], ['haat', 'हफ्ता बजार', 'Weekly market (made up), Supela side', 81.35054, 21.20429], ['mela', 'मेला', 'Winter fair (made up), near Civic Centre', 81.3405, 21.1835], ['gate', 'रइपुर रद्दा', 'Way to Raipur', 81.4175, 21.2061]];
/** The two maps. A gate on the main road leads from one to the other. */
export const REGIONS = {
  raipur: { id: 'raipur', dir: '', hi: 'रइपुर', en: 'Raipur', to: 'bhilai', hub: 'gol', field: [-4845, -255], stn: 'station', rail: 'रायपुर जंक्शन  RAIPUR JN', hosp: 'mekahara', hospHi: 'अंबेडकर अस्पताल', hospEn: 'Ambedkar Hospital', taxi: 'station', race: ['jai', 'ghadi', 'gandhi', 'marine'], raceHi: 'जयस्तंभ ले मरीन ड्राइव', bus: ['station', 'fafadih', 'sharda', 'jai', 'ghadi', 'oxy', 'gandhi', 'marine'], busHi: 'टेसन ले मरीन ड्राइव', busEn: 'station to Marine Drive', gate: ['भिलाई - दुर्ग', 'BHILAI - DURG'], places: PLACES, more: MORE, shops: SHOPS, local: LOCAL, big: BIG },
  bhilai: { id: 'bhilai', dir: 'bhilai/', hi: 'भिलाई-दुर्ग', en: 'Bhilai-Durg', to: 'raipur', hub: 'civic', field: [-353, 1537], stn: 'durg', rail: 'दुर्ग जंक्शन  DURG JN', hosp: 'sector9', hospHi: 'सेक्टर 9 अस्पताल', hospEn: 'Sector 9 Hospital', taxi: 'civic', race: ['jayanti', 'civic', 'globe', 'bhstn'], raceHi: 'जयंती स्टेडियम ले भिलाई नगर टेसन', bus: ['durg', 'bit', 'hudco', 'sector9', 'globe', 'civic', 'supela', 'power'], busHi: 'दुर्ग टेसन ले पावर हाउस', busEn: 'Durg station to Power House', gate: ['रइपुर', 'RAIPUR'], places: BHILAI, more: [], shops: [], local: [], big: BIGB },
};
