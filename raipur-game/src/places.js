// Public places only. Positions come from OpenStreetMap/Overture; `r` is how close you must get.
export const PLACES = [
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
export const SHOPS = [
  ['netaji', 'नेताजी होटल', 'Netaji Hotel, Katora Talab', 81.65115, 21.23465, '1956 ले', '#b3201c', '#fff3d6', 'sweet'],
  ['central', 'सेंट्रल बुक हाउस', 'Central Book House, Sadar Bazar', 81.63268, 21.23829, '1965 ले', '#1f4f7f', '#ffffff', 'book'],
  ['girnar', 'गिरनार रेस्टोरेंट', 'Girnar Restaurant, Jaistambh Chowk', 81.63533, 21.24373, '1971 ले', '#17603a', '#ffe9a8', 'food'],
  ['mamta', 'मंजू ममता रेस्टोरेंट', 'Manju Mamta Restaurant, MG Road', 81.6338, 21.24417, '1977 ले', '#f6efe0', '#a3195b', 'food'],
  ['madhu', 'मधु स्वीट्स', 'Madhu Sweets, opposite Raj Talkies', 81.63643, 21.24419, '40 साल ले', '#e8621d', '#fff6d8', 'sweet'],
  ['atj', 'अनोपचंद तिलोकचंद ज्वेलर्स', 'Anopchand Tilokchand Jewellers, Sadar Bazar', 81.63349, 21.23818, '60 साल ले जादा', '#3a1a10', '#ffd27a', 'gold'],
];
// Shops at Gole Chowk that a resident asked for. Offsets in metres from the middle of the chowk; which side they stand on is a guess.
export const LOCAL = [
  ['bikaner', 'बीकानेर', 'Bikaner, Gole Chowk', 25, 11, 'मिठाई, नमकीन', '#c22a1e', '#fff3cf', 'sweet'],
  ['ibank', 'इंडियन बैंक', 'Indian Bank, Gole Chowk', 25, -1.5, 'DD नगर शाखा', '#f4f1e6', '#1d3f7a', 'bank'],
];
// Big shops and the locked gate. Positions from Overture Maps; `side` and `along` pick the building when the point lies on the road.
export const BIG = [
  ['citymall', 'सिटी सेंटर मॉल', 'City Center Mall, Pandri', 81.64642, 21.25488],
  ['lalganga', 'लालगंगा शॉपिंग मॉल', 'Lalganga Shopping Mall, GE Road', 81.63938, 21.24493],
  ['dmart', 'डी मार्ट', 'D Mart, DD Nagar side of Ring Road', 81.59231, 21.23561],
  ['vishal1', 'विशाल मेगा मार्ट', 'Vishal Mega Mart, Guru Ghasidas Plaza', 81.62506, 21.24038, -1, 0],
  ['vishal2', 'विशाल मेगा मार्ट, पंडरी', 'Vishal Mega Mart, Pandri', 81.65325, 21.25676, 1, 0],
  ['gate', 'भिलाई-दुर्ग गेट', 'Gate to Bhilai and Durg', 81.58991, 21.25638],
];
