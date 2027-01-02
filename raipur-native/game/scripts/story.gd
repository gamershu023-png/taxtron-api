class_name Story extends Control
## The story, chapter by chapter: people who come back, what they say, and what has to be done between two talks. Everything that happens stands in PARTS as plain data.
## Nobody can lose: who is late or drives roughly hears other words and gets fewer stars. All persons are invented.
const CAST := {"kaka": ["kaka", "मंगलू काका", "d8c7a0", 7], "dai": ["dadi", "फूलमती दाई", "a8323c", 9], "sonu": ["chhotu", "सोनू", "d9dde2", 4], "tara": ["tara", "तारा दीदी", "7fb2d9", 5], "baba": ["dada", "बिसाहू बबा", "e9e4d8", 12]}
const CHAPTERS := [[0, "अध्याय 1: गाँव ले शहर"], [5, "अध्याय 2: रुके घड़ी"], [10, "अध्याय 3: छह गेंद"]]      # first part, name
static func starts(i: int) -> bool: return CHAPTERS.any(func(c): return c[0] == i)
## steps:  talk (by = where, lines) | ride (to, name, limit, calm) | drops (pts, heat, words) | go (to another place) | walk (to) | fly | time | clock (run: the clock of Supela stands or goes) | bat (an over in the stadium, need = runs for the better ending) | toy (a round on the toy train, with = who comes along)
## a line: [who, words]; who "me" is the player.  ask = two answers, each [words, heart, follow-up line]
const PARTS := [
	{"zone": "ddnagar", "name": "काका का ऑटो", "pay": 150, "steps": [
		{"do": "talk", "who": "kaka", "at": [-20, 27], "lines": [["kaka", "आ गेस बेटा! गाँव ले शहर, कइसे लागिस?"], ["me", "अब्बड़ भीड़ हे काका। फेर मन लागत हे।"], ["kaka", "ये मोर ऑटो अब तोर। रोजी इही ले चलही।"], ["kaka", "पहिली मोला हनुमान मंदिर तक घुमा। झन ठोकबे!"]]},
		{"do": "ride", "who": "kaka", "to": [-90, -156], "name": "श्री हनुमान मंदिर", "limit": 150, "calm": true},
		{"do": "talk", "who": "kaka", "here": true, "good": [["kaka", "वाह! एक भी झटका नइ लागिस। तोर हाथ साफ हे।"]], "bad": [["kaka", "थोरकुन धीरे बेटा! ये ऑटो हे, हवाई जहाज नोहे।"]], "lines": [["me", "हवाई जहाज घलो एक दिन उड़ाहूँ काका!"], ["kaka", "हा हा! पहिली फूलमती दाई के चीला पहुँचा। गोल चौक मा अगोरत हे।"]]}]},
	{"zone": "ddnagar", "name": "गरम चीला", "pay": 220, "steps": [
		{"do": "talk", "who": "dai", "at": [6, 41], "lines": [["dai", "आ बेटा! चाउर के चीला, तवा ले उतरत हे।"], ["dai", "तीन घर पहुँचाना हे। जुड़ाय झन, गरम-गरम मा मजा हे!"]]},
		{"do": "drops", "pts": [[30, 33, "पूजा दुकान"], [-27, 104, "कॉलेज हॉस्टल"], [-62, 6, "करमा मोहल्ला"]], "heat": 170},
		{"do": "talk", "who": "dai", "at": [6, 41], "good": [["dai", "सब्बो गरम मिलिस! लइका मन फोन करके बताइन।"]], "bad": [["dai", "थोरकुन जुड़ा गे रिहिस। चल, कोनो बात नइ।"]], "lines": [["dai", "ले बेटा, तोर मेहनत के पइसा।"]],
			"ask": [["पइसा रख ले दाई, चीला खवा दे", 1, ["dai", "अइसन लइका! बइठ, दू ठन चीला अउ चटनी खा।"]], ["धन्यवाद दाई", 0, ["dai", "खुश रह बेटा। कालि फेर आबे।"]]]}]},
	{"zone": "jaistambh", "name": "छूटती ट्रेन", "pay": 320, "steps": [
		{"do": "talk", "who": "sonu", "at": [20, 24], "lines": [["sonu", "भइया! बिलासपुर मा मोर परीक्षा हे। टेसन जल्दी!"], ["sonu", "गाड़ी छूटे मा थोरके बेरा हे।"], ["dai", "रुक बेटा! महूँ ला टेसन जाना हे, झोला भारी हे।"]],
			"ask": [["आ दाई, तहूँ बइठ", 1, ["sonu", "ठीक हे, फेर अब उड़ा के चल!"]], ["माफ कर दाई, बेरा नइ हे", 0, ["dai", "जा बेटा, मैं दूसर ऑटो देख लेथँव।"]]], "cost": 20},
		{"do": "ride", "who": "sonu", "gate": "station", "name": "रेलवे स्टेशन", "limit": 190},
		{"do": "go", "to": "station", "hi": "रायपुर जंक्शन"},
		{"do": "ride", "who": "sonu", "to": [-24, 112], "name": "रायपुर जंक्शन", "limit": 170, "keep": true},
		{"do": "talk", "who": "sonu", "here": true, "good": [["sonu", "गाड़ी ठाढ़े हे! भइया, तैं तो कमाल कर देस!"]], "bad": [["sonu", "छूट गे... फेर अवइया गाड़ी आधा घंटा मा हे। चल जाही।"]], "lines": [["me", "मन लगा के लिखबे। मिठाई खाहूँ!"], ["sonu", "पक्का! अउ सुन, मोर तारा दीदी महादेव घाट मा मिलही।"]]}]},
	{"zone": "mahadev", "name": "संझा के आरती", "pay": 320, "steps": [
		{"do": "time", "to": "evening"},
		{"do": "talk", "who": "baba", "at": [228, -292], "lines": [["baba", "राम राम बेटा! ये दीया अउ फूल घाट पहुँचाना हे।"], ["baba", "सूरज बूड़े के पहिली। माटी के दीया हे, झटका झन लागय।"]]},
		{"do": "ride", "who": "baba", "to": [26, 14], "name": "महादेव घाट", "limit": 200, "calm": true},
		{"do": "talk", "who": "tara", "at": [20, 20], "good": [["baba", "एक भी दीया नइ फूटिस। जुग जुग जी बेटा!"]], "bad": [["baba", "दू-चार दीया टूट गे। बाँचे दीया मन ला बार देबो।"]], "lines": [["tara", "तैं सोनू ला टेसन छोड़े रेहे ना? मैं ओकर दीदी, तारा।"], ["me", "जोहार दीदी! आरती देखे बर आए हस?"], ["tara", "हव। चल, घाट के सीढ़ी मा चलबो।"]]},
		{"do": "walk", "to": [57, 43], "name": "घाट की सीढ़ी"},
		{"do": "time", "to": "night"},
		{"do": "talk", "who": "tara", "here": true, "bell": true, "lines": [["tara", "देख, दीया मन खारुन मा कइसे तैरत हें।"], ["me", "गाँव मा घलो अइसने लागथे। मन शांत हो जाथे।"], ["tara", "मैं नंदिनी मा जहाज उड़ाय बर सीखत हँव। कालि मोर संग चलबे?"], ["me", "जहाज? मैं? ... हव!"]]}]},
	{"zone": "nandini", "name": "पहली उड़ान", "pay": 1000, "steps": [
		{"do": "time", "to": "day"},
		{"do": "talk", "who": "tara", "at": [79.4, 167.1], "raw": true, "lines": [["tara", "आ गेस! डर तो नइ लागत हे?"], ["me", "थोरकुन। ऑटो मा तीन चक्का रहिथे, येमा घलो तीन चक्का!"], ["tara", "हा हा! चल, हॉल के भीतर ले जाबो। जहाज पाछू खड़े हे।"]]},
		{"do": "walk", "via": [[74.3, 167.3], [69.4, 162.4], [63.7, 159.5], [55.2, 151.1], [45.5, 159.3], [39.9, 153.7]], "to": [20, 148], "name": "हॉल के अंदर से मैदान तक"},
		{"do": "plane", "name": "छोटे जहाज़ तक चलो और बैठो"},
		{"do": "fly"},
		{"do": "talk", "who": "tara", "near": true, "lines": [["tara", "सब्बो छल्ला! पहिली बार मा अइसन कोनो नइ उड़ाय।"], ["me", "ऊपर ले खेत, सड़क, गाँव... सब्बो एक संग दिखथे दीदी।"], ["tara", "अब तोर सपना घलो बड़े होना चाही।"], ["kaka", "बेटा! ऑटो ले जहाज तक! मोर छाती फूल गे।"]]}]},
	{"zone": "supela", "name": "रुके घड़ी", "pay": 450, "steps": [
		{"do": "time", "to": "day"}, {"do": "clock", "run": false},
		{"do": "talk", "who": "baba", "at": [217, -118], "lines": [["baba", "राम राम बेटा! देख, चौक के घड़ी बछर भर ले रुके हे।"], ["me", "बबा, तुमन घड़ी बनाय बर घलो जानथव?"], ["baba", "मोर ददा घड़ी साज रिहिस। महूँ थोरकुन सीखे हँव।"], ["baba", "तीन ठन पुरजा चाही। बजार ले ला दे, संझा के पहिली बना देबो।"]]},
		{"do": "drops", "pts": [[190, -300, "घड़ी साज के दुकान"], [160, -318, "सुपेला मार्केट"], [200, -205, "हार्डवेयर दुकान"]], "heat": 200, "words": ["बहुत समय है", "जल्दी करो", "दुकान बंद हो रही है"], "toast": "पुरजा मिला"},
		{"do": "talk", "who": "baba", "at": [217, -118], "good": [["baba", "वाह! सब्बो पुरजा समय मा मिल गे।"]], "bad": [["baba", "दुकान मन बंद होवत रिहिन, फेर मिल गे। चलही।"]], "lines": [["baba", "अब मोर संग घड़ी तीर चल। सीढ़ी तैं धरबे।"]]},
		{"do": "walk", "who": "baba", "to": [224.6, -89.5], "name": "घड़ी के पास"},
		{"do": "clock", "run": true},
		{"do": "talk", "who": "baba", "here": true, "bell": true, "look": [[218.5, 3.4, -82.5], [227, 6.4, -92]], "lines": [["baba", "सुनत हस? टन... टन... चल परिस!"], ["me", "अब सब्बो झन ला बेरा पता चलही बबा।"], ["baba", "बेरा काकरो बर नइ रुकय बेटा। बस चलइया चाही।"]],
			"ask": [["बबा, मैं हर महिना घड़ी देखहूँ", 1, ["baba", "जुग जुग जी! ये घड़ी अब तोर जिम्मा।"]], ["चलौ बबा, चाय पीबो", 0, ["baba", "हा हा! चल, अदरक वाले चाय।"]]]}]},
	{"zone": "powerhouse", "name": "रात पाली के डब्बा", "pay": 480, "steps": [
		{"do": "time", "to": "night"},
		{"do": "talk", "who": "dai", "at": [-88, 22], "lines": [["dai", "आ बेटा! आज चीला नइ, डब्बा भरे हँव। दार, भात, बोहार भाजी।"], ["dai", "रात पाली वाले मन भूखे काम करत हें। चार जगह पहुँचा दे।"], ["me", "दाई, तोर हाथ के भात ठंडा नइ होवन दँव!"]]},
		{"do": "drops", "pts": [[-172, 60, "टेसन के कुली"], [-311, -340, "कैंप 2 के चौकीदार"], [66, -340, "नंदिनी रोड के गैरेज"], [52, -40, "फ्लाईओवर के सिपाही"]], "heat": 290, "toast": "डब्बा पहुँचा"},
		{"do": "talk", "who": "dai", "at": [-88, 22], "good": [["dai", "सब्बो डब्बा गरम मिलिस! एक झन तो रो डारिस, घर के सुरता आ गे।"]], "bad": [["dai", "थोरकुन जुड़ा गे रिहिस, फेर खाली पेट ले बने हे।"]], "lines": [["dai", "ओमन पइसा पठोय हें। आधा तोर।"]],
			"ask": [["दाई, कालि घलो डब्बा पहुँचाहूँ, बिन पइसा", 1, ["dai", "तोर महतारी ला बता देबे, ओकर लइका हीरा हे।"]], ["ठीक हे दाई, आधा-आधा", 0, ["dai", "मेहनत के पइसा हे बेटा, रख ले।"]]]}]},
	{"zone": "civic", "name": "सोनू पास हो गे", "pay": 520, "steps": [
		{"do": "time", "to": "day"},
		{"do": "talk", "who": "sonu", "at": [-60, 60], "lines": [["sonu", "भइया! भइया! मैं पास हो गेंव!"], ["me", "अरे वाह! मिठाई कहाँ हे?"], ["sonu", "मिठाई ले बड़का बात! मैत्री बाग चलबो। टॉय ट्रेन मा मैं कभू नइ बइठे हँव।"]]},
		{"do": "ride", "who": "sonu", "gate": "maitri", "name": "मैत्री बाग की ओर", "limit": 200},
		{"do": "go", "to": "maitri", "hi": "मैत्री बाग"},
		{"do": "ride", "who": "sonu", "to": [-68, 184], "raw": true, "name": "मैत्री बाग गेट", "limit": 200, "keep": true},
		{"do": "walk", "who": "sonu", "via": [[-55.5, 178.4], [-52.9, 175.5], [-50, 172], [-45.2, 162.3]], "to": [0, 122], "name": "गेट के बगल से बाग के भीतर"},
		{"do": "toy", "with": "sonu", "name": "टॉय ट्रेन स्टेशन"},
		{"do": "talk", "who": "sonu", "here": true, "good": [["sonu", "सीटी सुनेव? कू... छुक छुक! मजा आ गे भइया!"]], "bad": [["sonu", "देर होइस ते का होइस, ट्रेन तो मिल गे! मजा आ गे!"]], "lines": [["me", "अब आगे का पढ़बे सोनू?"], ["sonu", "इंजीनियर बनहूँ। फेर असली ट्रेन चलाहूँ!"], ["sonu", "भइया... दीदी थोरकुन चिंता मा हे। संझा तेलीबांधा मा मिल लेबे।"]]}]},
	{"zone": "telibandha", "name": "दीदी के फीस", "pay": 560, "steps": [
		{"do": "time", "to": "evening"},
		{"do": "talk", "who": "tara", "at": [110, -160], "lines": [["tara", "तैं आ गेस। सोनू बतइस होही।"], ["me", "का होगे दीदी? जहाज उड़ाय बर छोड़ देबे का?"], ["tara", "आखरी परीक्षा के फीस कम परत हे। चल, थोरकुन झंडा तक घुमा दे। सोचे बर हवा चाही।"]]},
		{"do": "ride", "who": "tara", "to": [-235, 240], "name": "बड़ा तिरंगा", "limit": 260, "calm": true},
		{"do": "talk", "who": "tara", "here": true, "good": [["tara", "तोर संग बइठे ले मन शांत हो जाथे। एक भी झटका नइ।"]], "bad": [["tara", "अरे धीरे! हवा चाही कहे रेहेंव, तूफान नइ।"]], "lines": [["tara", "देख, कतका ऊँचा फहरावत हे। ऊपर हवा हमेशा तेज रहिथे।"]],
			"ask": [["दीदी, मोर गुल्लक ले ले। ₹200", 1, ["tara", "तैं... पक्का लहुटाहूँ। नइ, उड़ के लहुटाहूँ!"]], ["हिम्मत राख दीदी, रद्दा निकलही", 0, ["tara", "हव। काका घलो कुछु जोड़े हे कहत रिहिस।"]]], "give": 200}]},
	{"zone": "nandini", "name": "सब्बो झन आसमान देखत हें", "pay": 1500, "steps": [
		{"do": "time", "to": "evening"},
		{"do": "talk", "who": "kaka", "at": [79.4, 167.1], "raw": true, "lines": [["kaka", "आ गेस बेटा! पूरा मोहल्ला आय हे।"], ["tara", "मैं पास हो गेंव! अब मैं पक्का पायलट हँव।"], ["dai", "चीला धरे हँव, उतरबे त खाबे!"], ["tara", "आज फेर तैं उड़ाबे। बुड़ती सूरज के संग।"]]},
		{"do": "walk", "who": "tara", "via": [[74.3, 167.3], [69.4, 162.4], [63.7, 159.5], [55.2, 151.1], [45.5, 159.3], [39.9, 153.7]], "to": [20, 148], "name": "हॉल के अंदर से मैदान तक"},
		{"do": "plane", "name": "छोटे जहाज़ तक चलो और बैठो"},
		{"do": "fly"},
		{"do": "talk", "who": "tara", "near": true, "lines": [["tara", "आठ गाँव के मनखे हाथ हलावत रिहिन!"], ["sonu", "भइया, मैं ऊपर ले दिखेंव का?"], ["me", "सब्बो झन दिखेव। सुपेला के घड़ी घलो।"], ["baba", "बेरा अपन चाल मा चलत हे बेटा। अब तोर बेरा हे।"]]}]},
	{"zone": "budhatalab", "name": "ग्यारहवां खिलाड़ी", "pay": 600, "steps": [
		{"do": "time", "to": "day"},
		{"do": "talk", "who": "sonu", "at": [-409, -61], "lines": [["sonu", "भइया! मोर कॉलेज के टीम फाइनल मा पहुँच गे!"], ["me", "शाबाश सोनू! कहाँ होही मैच?"], ["sonu", "नवा रायपुर के बड़का स्टेडियम मा, रात के लाइट मा! फेर एक झन के पाँव मुचक गे।"], ["sonu", "ग्यारहवां खिलाड़ी तैं बनबे भइया। गाँव मा तोर छक्का सब्बो झन जानथें।"], ["me", "ऑटो के हैंडल पकड़े हाथ बल्ला पकड़ही? चल, देखथन!"], ["sonu", "पहिली सामान सकेल ले। बल्ला, गेंद अउ कुरता, तीन जगह ले।"]]},
		{"do": "drops", "pts": [[-240, -330, "बल्ला बनइया कारीगर"], [75, -330, "खेल सामान के दुकान"], [314, -425, "दर्जी के दुकान"]], "heat": 280, "words": ["बहुत समय है", "जल्दी करो", "दुकान बंद हो रही है"], "toast": "सामान मिला"},
		{"do": "talk", "who": "sonu", "near": true, "good": [["sonu", "सब्बो सामान बेरा मा! अउ कुरता मा तोर नाम घलो लिखाय हे।"]], "bad": [["sonu", "थोरकुन देर होइस, फेर सामान पूरा हे। कुरता मा तोर नाम घलो लिखाय हे।"]], "lines": [["me", "पीठ मा का लिखे हे? ... 'ऑटो वाला'!"], ["sonu", "हा हा! इही नाम ले तो सब्बो झन चिन्हथें।"]],
			"ask": [["ये कुरता मैं सम्हाल के रखहूँ", 1, ["sonu", "जीतबो त फोटो मा इही पहिरबे!"]], ["चल, अब अभ्यास करबो", 0, ["sonu", "हव! संझा तक गेंद फेंकत रहूँ।"]]]}]},
	{"zone": "mana", "name": "दाई के पहिली जहाज", "pay": 700, "steps": [
		{"do": "time", "to": "evening"},
		{"do": "talk", "who": "dai", "at": [-38.9, -335.3], "lines": [["dai", "बेटा! मैं जहाज मा बइठ के आ गेंव!"], ["me", "दाई! डर नइ लागिस?"], ["dai", "डर? बादर ला खिड़की ले देखेंव, रुई असन! तारा टिकट पठोय रिहिस।"], ["dai", "अब चल, मैच देखे बर जाना हे। झोला मा सब्बो झन बर चीला हे, दबाबे झन!"]]},
		{"do": "ride", "who": "dai", "gate": "parsada", "name": "स्टेडियम की ओर", "limit": 300, "calm": true},
		{"do": "go", "to": "parsada", "hi": "नवा रायपुर स्टेडियम"},
		{"do": "time", "to": "evening"},
		{"do": "ride", "who": "dai", "to": [10, 80], "name": "स्टेडियम का गेट", "limit": 200, "calm": true, "keep": true},
		{"do": "talk", "who": "dai", "here": true, "good": [["dai", "जहाज ले जादा आराम तोर ऑटो मा हे बेटा!"]], "bad": [["dai", "अरे! जहाज मा अतका झटका नइ लागिस!"]], "lines": [["dai", "ये तो तरिया ले घलो बड़े हे! इहाँ कतका मनखे बइठहीं?"], ["me", "पैंसठ हजार कहिथें दाई।"], ["dai", "अतका झन बर चीला तो नइ लाय हँव!"]]}]},
	{"zone": "parsada", "name": "छह गेंद", "pay": 1200, "steps": [
		{"do": "time", "to": "night"},
		{"do": "talk", "who": "sonu", "at": [10, 80], "lines": [["sonu", "भइया, आखरी ओवर बाँचे हे! बारह रन चाही।"], ["me", "छह गेंद मा बारह... अउ सब्बो झन देखत हें।"], ["sonu", "गेंद ला देख, मनखे ला झन देख। पास आवय तभे मारबे।"], ["sonu", "लीवर आगे ढकेलबे त लंबा शॉट। चल, भीतर!"]]},
		{"do": "walk", "who": "sonu", "via": [[1.6, 70], [-15.7, 60], [-34.8, 49]], "to": [-62, 33], "name": "गेट से मैदान के भीतर"},
		{"do": "bat", "need": 12, "name": "पिच पर जाओ"},
		{"do": "talk", "who": "sonu", "near": true, "bell": true, "good": [["sonu", "जीत गेन! जीत गेन! भइया, सुनत हस? पूरा स्टेडियम तोर नाम लेवत हे!"]], "bad": [["sonu", "थोरकुन रन कम परिस... फेर अइसन मैच कोनो नइ भुलाय भइया।"]], "lines": [["dai", "मोर लइका! बल्ला ला घलो चीला असन पलटत हस!"], ["tara", "ऊपर ले देखेंव, स्टेडियम दीया असन चमकत रिहिस।"], ["baba", "जीत हार दुनो के बेरा होथे बेटा। संग मा खेले के सुख रहि जाथे।"]],
			"ask": [["ये इनाम पूरा टीम के हे", 1, ["sonu", "भइया... अब ले तैं हमर कप्तान!"]], ["चलौ, सब्बो झन चीला खाबो", 0, ["dai", "आवव आवव! गरम नइ हे, फेर मया के हे।"]]]}]},
	{"zone": "ddnagar", "name": "ऑटो के नाम", "pay": 2000, "steps": [
		{"do": "time", "to": "evening"},
		{"do": "talk", "who": "kaka", "at": [-20, 27], "lines": [["kaka", "आ गेस बेटा? तोर फोटो अखबार मा छपे हे!"], ["me", "काका, तुमन मैच मा काबर नइ आएव?"], ["kaka", "तोर बर एक ठन काम करत रेहेंव। पहिली मोला मंदिर तक ले चल। ओही रद्दा, पहिली दिन असन।"]]},
		{"do": "ride", "who": "kaka", "to": [-90, -156], "name": "श्री हनुमान मंदिर", "limit": 150, "calm": true},
		{"do": "talk", "who": "kaka", "here": true, "bell": true, "good": [["kaka", "एक भी झटका नइ। पहिली दिन के सुरता आ गे।"]], "bad": [["kaka", "हा हा! अभी घलो हवाई जहाज समझथस!"]], "lines": [["kaka", "ये ले, ऑटो के कागज। अब येमा तोर नाम लिखाय हे।"], ["me", "काका... ये तो तुँहर जिनगी भर के कमई ए।"], ["kaka", "जिनगी भर के कमई तैं हस बेटा। ऑटो त बस चक्का ए।"]],
			"ask": [["काका, रोज बिहनिया पहिली सवारी तुमन", 1, ["kaka", "पक्का! अउ भाड़ा मैं नइ देवँव, हा हा!"]], ["तुँहर नाम घलो लिखाही काका", 0, ["kaka", "त लिख दे: मंगलू अउ बेटा।"]]]}]}]
static var carry := {}                                                             # a part that goes on in another place
var game: Node; var on := false; var part := 0; var step := 0; var open := 0; var stars: Array = []; var heart := 0
var who := {}; var place := {}; var left := 0.0; var total := 0.0; var hits := 0; var rough := 0.0; var idx := 0; var ok := true; var late := false; var flown := 0; var toured := 0; var start_heart := 0; var score := 0; var scored := 0
var talking := false; var lines: Array = []; var li := 0; var asks: Array = []; var shown := 0.0; var t := 0.0; var way: Array = []; var box := {}; var card := {}; var mark: MeshInstance3D; var f1: Font = load("res://data/font/mukta.ttf"); var f2: Font = load("res://data/font/baloo.ttf")
func _ready() -> void: set_anchors_and_offsets_preset(PRESET_FULL_RECT); mouse_filter = MOUSE_FILTER_IGNORE; visible = false
func begin(i: int) -> void:
	i = clampi(i, 0, PARTS.size() - 1); var p: Dictionary = PARTS[i]
	if World.place != p.zone: carry = {"part": i, "step": 0}; game.travel({"to": p.zone, "hi": p.name}); return
	clean(); on = true; part = i; start_heart = heart; score = 0; scored = 0; ok = true; game.extra.stop_run(); if game.job.size(): game.people.all.erase(game.job.q); if game.ride: game.ride.fare = null
	game.job = {}; for f in game.offers: game.people.all.erase(f.q)
	game.offers.clear(); game.hud.say(p.name, "भाग %d / %d" % [i + 1, PARTS.size()], 4.0); next(0)
## called once after a place has been loaded
func resume() -> void:
	if carry.is_empty(): return
	var c := carry; carry = {}; if PARTS[c.part].zone == World.place and c.step == 0: begin(c.part); return
	on = true; part = c.part; start_heart = c.heart0; score = c.score; scored = c.scored; ok = true; hits = c.hits; rough = c.rough; left = c.left; game.offers.clear(); next(c.step)
func clean() -> void:
	if game.cricket: game.cricket.need = 0; if game.cricket.on: game.cricket.stop()
	for k in who: game.people.all.erase(who[k])
	who = {}; if game.ride: game.ride.fare = null
	if mark: mark.queue_free(); mark = null
	if game.world: game.world.stopped = false
	on = false; talking = false; visible = false; game.people.stage = {}; if glow: glow.visible = false
	place = {}; box = {}; card = {}; game.path = PackedVector3Array(); game.path_t = 0.0
func quit() -> void: heart = start_heart if on else heart; clean(); carry = {}
func person(k: String) -> People.Person:
	if who.has(k): return who[k]
	var c: Array = CAST[k]; var q: People.Person = game.people.add(c[0], game.rng); q.c1 = Color(c[2]); q.c2 = c[3]; q.seed = 0.1 + 0.17 * CAST.keys().find(k); q.clip = "idle"; who[k] = q; return q
## a spot beside the road nearest to a point: where one stops, and where somebody stands
func spot(at: Array, raw := false) -> Dictionary:
	var p := Vector3(at[0], 0, at[1]); if raw: return {"p": p, "stand": p, "face": p + Vector3.BACK}
	var c: Array = game.traffic.closest(p); var e: Dictionary = game.traffic.edges[c[0]]; var s: float = clampf(c[1], minf(5.0, e.len * 0.5), maxf(e.len - 5.0, e.len * 0.5)); var d := 1
	if not e.ow and game.traffic.point(e, e.len - s, -1, e.w * 0.5).distance_to(p) < game.traffic.point(e, s, 1, e.w * 0.5).distance_to(p): d = -1; s = e.len - s
	return {"p": game.traffic.point(e, s, d, e.w * 0.5 - 1.0), "stand": game.traffic.point(e, s, d, e.w * 0.5 + 1.5), "face": game.traffic.point(e, s, d, 0.0)}
func put(k: String, sp: Dictionary) -> void: var q := person(k); q.use_basis = false; q.play("idle"); q.pos = sp.stand; q.pos.y = game.ground(sp.stand); var d: Vector3 = sp.face - sp.stand; q.yaw = atan2(d.x, d.z)
func now() -> Dictionary: return PARTS[part].steps[step]
func next(i := -1) -> void:
	step = step + 1 if i < 0 else i; if step >= PARTS[part].steps.size(): finish(); return
	var s := now(); place = {}; late = false; game.path_t = 0.0; game.note("story %d.%d %s" % [part, step, s.do])
	match s.do:
		"clock": game.world.stopped = not s.run; game.world.tick()
		"toy": toured = game.garden.rounds if game.garden else 0; place = {"p": Vector3(game.garden.zoo.stand[0], 0, game.garden.zoo.stand[1])} if game.garden else {}
		"time": if game.world.time != s.to: game.phase = maxi(0, game.order.find(s.to)); game.set_time(s.to)
		"talk":
			if s.get("near", false): var b: Vector3 = game.me() + (game.ride.global_basis.x * 3.4 + game.ride.global_basis.z * 2.0 if game.ride else Vector3(1.6, 0, 1.6)); put(s.who, {"stand": b, "face": game.me()}); say(s); return
			if s.get("here", false):
				if not who.has(s.who) or who[s.who].use_basis or not who[s.who].shown: put(s.who, spot([game.me().x, game.me().z]))
				if game.garden and s.has("good"):
					var z: Dictionary = game.garden.zoo; var b := Vector3(sin(z.yaw), 0, cos(z.yaw)); var o := Vector3(z.stand[0], 0.32, z.stand[1]); game.me_walk.global_position = o + b * 1.2 + Vector3(b.z, 0, -b.x) * 2.4 + Vector3(0, 0.1, 0); game.me_walk.reset_physics_interpolation(); game.me_walk.p.pos = game.me_walk.global_position; put(s.who, {"stand": o + b * 1.2 + Vector3(b.z, 0, -b.x) * 4.2, "face": o + b * 1.2}); who[s.who].pos.y = 0.32
				say(s); return
			place = spot(s.at, s.get("raw", false)); put(s.who, place); if s.get("raw", false): who[s.who].yaw = 0.8
		"ride":
			if s.has("gate"): for g in game.gates: if g.to == s.gate: place = {"p": g.p}
			if place.is_empty(): place = spot(s.to, s.get("raw", false))
			if not s.get("keep", false): left = s.limit + extra_time(); hits = 0; rough = 0.0
			else: left += s.limit
			total = left; sit(s.who)
		"drops": idx = 0; left = s.heat; total = left; place = spot(s.pts[0]); ok = true
		"walk":
			way = (s.get("via", []) + [s.to]).map(func(q): return Vector3(q[0], 0, q[1])); place = {"p": way[0]}
		"bat": toured = game.cricket.overs if game.cricket else 0; place = {"p": game.cricket.crease()} if game.cricket else {}; if game.cricket: game.cricket.need = s.need
		"plane": if game.field: place = {"p": game.field.stand}
		"fly": flown = game.field.done; game.field.step_ = 0
		"go": carry = {"part": part, "step": step + 1, "hits": hits, "rough": rough, "left": left, "heart0": start_heart, "score": score, "scored": scored}; game.travel({"to": s.to, "hi": s.hi}); return
	if s.do in ["time", "clock"]: next()
var cost := 0.0
func extra_time() -> float: var c := cost; cost = 0.0; return -c
func sit(k: String) -> void: var q := person(k); if game.ride: game.ride.fare = q; q.clip = "sit" if game.ride.kind in ["auto", "car"] else "pillion"; q.old = q.clip; q.use_basis = true
func grade(good: bool) -> void: scored += 1; score += 1 if good else 0; ok = good
func target() -> Vector3: return place.p if place.has("p") else game.me()
## every picture while one plays; called instead of fares and parcels
func run(dt: float) -> void:
	t += dt; game.clock = 0.0; game.job_time = -1.0; var s := now(); var me: Vector3 = game.me(); var v: float = absf(game.ride.speed) if game.ride else 0.0; var d := 1e9
	for i in 3: game.beams[i].visible = false
	if s.do == "fly":
		if game.ride is Flyer: game.field.fly(dt)
		else: game.hud.task = "छोटे जहाज़ में बैठो"
		if game.field.done > flown: grade(true); game.ride.brake = 1.0; next()
		return
	if s.do == "bat":
		if game.cricket == null: next(); return
		if game.cricket.on: return
		if game.cricket.overs > toured: grade(game.cricket.runs >= s.need); game.cricket.need = 0; game.hud.msg_t = 0.0; next(); return
	if place.has("p"): d = Vector2(place.p.x - me.x, place.p.z - me.z).length(); game.beams[0].visible = true; game.beams[0].position = place.p
	var near: bool = d < 5.0 and v < 1.2
	match s.do:
		"talk":
			game.hud.task = "%s से मिलो  •  %d मीटर" % [CAST[s.who][1], int(d)]; if near and (game.ride or d < 3.4) or s.get("raw", false) and game.ride and d < 14.0 and v < 1.2: say(s)
		"ride":
			if game.ride == null or game.ride is Flyer: game.hud.task = "गाड़ी में वापस बैठो"; return
			if game.ride.fare == null: sit(s.who)
			left -= dt; game.job_time = clampf(left / total, 0.0, 1.0); rough += maxf(0.0, game.ride.bump * game.ride.soft - 1.2) * dt * 2.0; game.hud.task = "%s  •  %d मीटर%s" % [s.name, int(d), "  •  आराम से" if s.get("calm", false) else ""]
			if left < 0.0 and not late: late = true; game.hud.say("देर हो रही है", "फिर भी पहुँचा दो", 3.0)
			if near:
				if not s.has("gate"): grade(left > 0.0 and (not s.get("calm", false) or hits < 2 and rough < 9.0)); game.ride.fare = null; put(s.who, place if place.has("stand") else spot([me.x, me.z])); game.sound.play("coin")
				next()
		"drops":
			left -= dt; game.job_time = clampf(left / total, 0.0, 1.0); game.hud.task = "%s  •  %d मीटर  •  %s" % [s.pts[idx][2], int(d), s.get("words", ["गरम", "गुनगुना", "ठंडा"])[0 if left > total * 0.5 else 1 if left > 0.0 else 2]]
			if near:
				game.sound.play("bell"); game.hud.add_toast("%s %d / %d" % [s.get("toast", "चीला पहुँचा"), idx + 1, s.pts.size()]); idx += 1
				if idx >= s.pts.size(): grade(left > 0.0); next()
				else: place = spot(s.pts[idx]); game.path_t = 0.0
		"walk":
			game.hud.task = ("उतरकर " if game.ride else "") + "%s  •  %d मीटर" % [s.name, int(d)]; if game.ride == null and d < (3.2 if way.size() < 2 else 2.0):
				way.pop_front(); game.path_t = 0.0
				if way.is_empty(): next()
				else: place = {"p": way[0]}
			follow(dt)
		"toy":
			if game.garden == null: next(); return
			if not game.garden.aboard: game.hud.task = ("उतरकर " if game.ride else "") + "%s  •  %d मीटर" % [s.name, int(d)] if d > 8.0 else "ट्रेन रुकते ही बैठो"
			else: game.beams[0].visible = false
			follow(dt)
			if game.garden.rounds > toured and not game.garden.aboard: next(); return
		"bat": game.hud.task = ("उतरकर " if game.ride else "") + "%s  •  %d मीटर" % [s.name, int(d)]; follow(dt); if d < 3.0 and game.ride == null: game.cricket.start()
		"plane": game.hud.task = s.name; follow(dt); if game.ride is Flyer: for k in who: who[k].shown = false
	if s.do == "plane" and game.ride is Flyer: next(); return
	game.path_t -= dt
	if game.path_t < 0.0 and on and place.has("p"): game.path_t = 1.5; game.path = game.traffic.route(me, place.p, game.ride.global_basis.z) if game.ride and d > 14.0 else PackedVector3Array([me] + (way if s.do == "walk" else [place.p]))
## the one who was talked to last walks along
func follow(dt: float) -> void:
	for k in who:
		if k != now().get("who", now().get("with", "tara")): continue
		var q: People.Person = who[k]
		if game.garden and game.garden.aboard: game.garden.guest(q); continue
		q.use_basis = false; var b: Vector3 = game.me() - Vector3(sin(game.heading()), 0, cos(game.heading())) * 1.3 + Vector3(cos(game.heading()), 0, -sin(game.heading())) * 0.9; var d := b - q.pos; d.y = 0.0; var l := d.length()
		if l > 0.5 and game.ride == null: q.pos += d / l * minf(l, dt * (1.5 if l < 2.5 else 4.6)); q.pos.y = lerpf(q.pos.y, game.me_walk.global_position.y, minf(1.0, dt * 9.0)); q.yaw = lerp_angle(q.yaw, atan2(d.x, d.z), minf(1.0, dt * 9.0)); q.play("walk" if l < 2.5 else "run")
		else: q.play("idle")
func bumped(n: int) -> void: hits += n
# ------------------------------------------------------------------ talking
func say(s: Dictionary) -> void:
	lines = (s.get("good" if ok else "bad", []) as Array) + s.lines; asks = s.get("ask", []); li = 0; shown = 0.0; talking = true; visible = true; if s.get("bell", false): game.sound.play("bell", -4.0)
	game.hold(true); game.me_walk.move = Vector2.ZERO; game.me_walk.velocity = Vector3.ZERO
	if game.ride: game.ride.linear_velocity = Vector3.ZERO; game.ride.throttle = 0.0; game.ride.steer = 0.0
	if game.ride and s.get("who", "") in who and not who[s.who].use_basis: # somebody stands aside when the ride has stopped on the very spot
		var q: People.Person = who[s.who]; var l: Vector3 = game.ride.to_local(q.pos); if absf(l.x) < 1.5 and absf(l.z) < 3.0: q.pos = game.ride.to_global(Vector3(2.3 if l.x >= 0.0 else -2.3, 0.0, l.z * 0.5)); q.pos.y = game.ground(q.pos)
	game.playing = false; game.hud.clear(); face()
func face() -> void:
	for k in who: if who[k].clip == "talk": who[k].play("idle")
	var w: String = lines[li][0]; if w == "me": return
	if not who.has(w): var b: Vector3 = who[now().who].pos; var side: float = [1.0, 1.0, -1.0, 2.0, -2.0][mini(who.size(), 4)]; put(w, {"stand": b + Vector3(cos(who[now().who].yaw), 0, -sin(who[now().who].yaw)) * side, "face": b + Vector3(sin(who[now().who].yaw), 0, cos(who[now().who].yaw)) * 3.0})
	var q: People.Person = who[w]; q.shown = true; q.play("talk"); var d: Vector3 = game.me() - q.pos; d.y = 0.0
	if not q.use_basis and not game.ride and d.length() < 1.2: # room between two who talk
		var b := d.normalized() if d.length() > 0.1 else Vector3(sin(game.me_walk.yaw + PI), 0, cos(game.me_walk.yaw + PI)); q.pos -= b * (1.2 - d.length()); d = b * 1.2
	if not q.use_basis and Vector2(d.x, d.z).length() > 0.4:
		q.yaw = atan2(d.x, d.z)
		if not game.ride: game.me_walk.yaw = q.yaw + PI
func tap(at: Vector2) -> void:
	if card.size():
		for i in card.b.size(): if card.r[i].has_point(at): game.sound.play("tap"); var f: Callable = card.b[i][1]; f.call(); return
		return
	var last := li >= lines.size() - 1; var full: int = lines[li][1].length()
	if shown < full: shown = full; return
	if last and asks.size():
		for i in asks.size(): if box.get("r", []).size() > i and box.r[i].has_point(at): choose(i)
		return
	game.sound.play("tap"); if last: done() 
	else: li += 1; shown = 0.0; face()
func choose(i: int) -> void:
	var a: Array = asks[i]; game.sound.play("coin" if a[1] > 0 else "tap"); heart += a[1]; game.money = maxf(0.0, game.money - (float(now().get("give", 0)) if a[1] > 0 else 0.0)); cost = float(now().get("cost", 0)) if a[1] > 0 else 0.0; asks = []; lines = [["me", a[0]], a[2]]; li = 0; shown = 0.0; box = {}; face()
func done() -> void:
	talking = false; visible = false; game.people.stage = {}; if glow: glow.visible = false
	for k in who: if who[k].clip == "talk": who[k].play("idle")
	game.hold(false); game.playing = true; game.cam_dist = 2.0; game.last_v = game.ride.linear_velocity if game.ride else Vector3.ZERO; next()
func finish() -> void:
	var p: Dictionary = PARTS[part]; var n := 3 if scored == 0 or score == scored else 2 if score > 0 else 1; while stars.size() <= part: stars.append(0)
	var first: bool = stars[part] == 0; stars[part] = maxi(stars[part], n); open = maxi(open, mini(part + 1, PARTS.size())); var pay := int(p.pay * (0.5 + 0.25 * (n - 1))) if first else int(p.pay * 0.2); game.money += pay
	var last := part + 1 >= PARTS.size(); var all := last or starts(part + 1); var ch := CHAPTERS.filter(func(c): return c[0] <= part).size(); var i := part; game.sound.play("chime" if all else "bell", -6.0); game.hold(true); game.playing = false; talking = true; visible = true; game.save_game()
	card = {"t": "%s पूरा" % ("अध्याय %d" % ch if all else p.name), "s": "★".repeat(n) + "☆".repeat(3 - n), "p": "₹%d मिले" % pay + ("   •   दिल जीते: %d" % heart if heart > 0 else ""), "x": ["गाँव ले आय लइका अब शहर के अपन हो गे।", "रुके घड़ी चल परिस, अउ सब्बो झन के बेरा घलो।", "ऑटो अब तोर नाम के हे, अउ ये शहर घलो। कहानी आगे बढ़ही..."][ch - 1] if all else "आगे: " + PARTS[mini(i + 1, PARTS.size() - 1)].name, "r": [],
		"b": [["शहर में घूमो", end]] if last else [["अध्याय %d" % (ch + 1) if all else "अगला भाग", func(): end(); begin(i + 1)], ["शहर में घूमो", end]]}
func end() -> void: clean(); game.hold(false); game.playing = true
var shot_key := ""; var angle := 0.4; var glow: OmniLight3D
## how far the camera can go back from a head before something stands in between
func reach(head: Vector3, dir: Vector3, far: float, mine: bool) -> float:
	var ex: Array[RID] = [game.me_walk.get_rid()]; if mine and game.ride: ex.append(game.ride.get_rid())
	var h: Dictionary = game.get_world_3d().direct_space_state.intersect_ray(PhysicsRayQueryParameters3D.create(head, head + dir * (far + 0.3), 1 | 2 | 4, ex)); return maxf(0.7, head.distance_to(h.position) - 0.25) if h.size() else far
## the most frontal view with nothing in the way
func free_view(head: Vector3, f: Vector3, far: float, mine: bool) -> float:
	var best := 0.4; var bs := -9.0
	for a in [0.42, -0.42, 0.15, 0.8, -0.8, 1.15, -1.15, 1.5, -1.5]:
		var r := minf(minf(reach(head, f.rotated(Vector3.UP, a), far, mine), reach(head, f.rotated(Vector3.UP, a - 0.16), far, mine)), reach(head, f.rotated(Vector3.UP, a + 0.16), far, mine)); var s := r / far - absf(a) * 0.12; var d := f.rotated(Vector3.UP, a)
		for k in who: var q: Vector3 = who[k].pos + Vector3(0, head.y - who[k].pos.y, 0); var v := q - head - d * minf(r, far); var dp := -v.dot(d); if q.distance_to(head) > 0.3 and dp > -0.3 and dp < far - 0.2 and (v + d * dp).length() < maxf(dp, 0.0) * 0.55 + 0.45: s -= 0.8
		if s > bs: bs = s; best = a
	return best
## the camera stands in front of whoever speaks
func now_look() -> Array: return now().get("look", []) if card.is_empty() and li == 0 and step < PARTS[part].steps.size() else []
func shot(dt: float, cam: Camera3D) -> void:
	shown += dt * 34.0; t += dt; queue_redraw(); var head := Vector3.ZERO; var f := Vector3.ZERO; var w: String = lines[li][0] if card.is_empty() and li < lines.size() else "me"; var far := 1.45; var tall := func(p: People.Person) -> float: return game.people.info.people[p.who].height * 0.865
	if w != "me" and who.has(w):
		var q: People.Person = who[w]; head = q.pos + Vector3(0, tall.call(q), 0); f = Vector3(sin(q.yaw), 0, cos(q.yaw))
		if q.use_basis: head = q.pos + Vector3(0, 1.1, 0); f = q.basis.z
	elif game.ride: head = game.ride.global_position + Vector3(0, 1.25, 0); f = game.ride.global_basis.z; far = 3.6 if not game.ride is Flyer else 8.0
	else: head = game.me_walk.p.pos + Vector3(0, tall.call(game.me_walk.p), 0); f = Vector3(sin(game.me_walk.yaw), 0, cos(game.me_walk.yaw))
	if card.size(): far += 2.2
	if now_look().size(): # the first line goes with a view of a thing
		var l: Array = now_look(); var a := Vector3(l[0][0], l[0][1], l[0][2]); var b := Vector3(l[1][0], l[1][1], l[1][2]); cam.position = a.lerp(b, minf(0.18, shown * 0.0016)); cam.look_at(b); cam.fov = 44.0; if glow: glow.visible = false
		game.people.stage = {}; return
	var key := "%s%d%s%d" % [w, li, card.size() > 0, step]; f.y = 0.0; f = f.normalized() if f.length() > 0.01 else Vector3.BACK
	if key != shot_key: shot_key = key; angle = free_view(head, f, far, w == "me")
	var dir := (f.rotated(Vector3.UP, angle + 0.04 * sin(t * 0.4)) + Vector3(0, 0.06, 0)).normalized(); far = reach(head, dir, far, w == "me")
	cam.position = head + dir * far; cam.look_at(head + Vector3(0, -0.14 * minf(far, 3.0) / 1.45, 0)); cam.fov = 44.0
	if glow == null: glow = OmniLight3D.new(); glow.omni_range = 7.0; glow.light_color = Color(1.0, 0.86, 0.68); glow.shadow_enabled = false; glow.light_specular = 0.1; game.add_child(glow)
	glow.light_energy = 1.1 if game.world.time == "night" else 0.45; glow.visible = true; glow.position = head + dir.rotated(Vector3.UP, 0.7) * 1.8 + Vector3(0, 0.7, 0)
	game.people.stage = {"a": cam.position, "b": head - dir * 2.5, "who": who.values() + [game.me_walk.p], "say": who[w].seed if w != "me" and who.has(w) else game.me_walk.p.seed}
func _input(e: InputEvent) -> void:
	if not talking or not visible or game.menu.visible: return
	if e is InputEventScreenTouch and e.pressed or e is InputEventMouseButton and e.pressed and not DisplayServer.is_touchscreen_available(): get_viewport().set_input_as_handled(); tap(e.position)
	elif e.is_action_pressed("ui_accept"): get_viewport().set_input_as_handled(); tap(card.r[0].get_center() if card.size() and card.r.size() else box.r[0].get_center() if box.get("r", []).size() else size * 0.5)
func pill(r: Rect2, s: String, hot := false) -> void: draw_rect(r, Color(0.85, 0.55, 0.10, 0.95) if hot else Color(0.10, 0.07, 0.06, 0.9)); draw_rect(r, Hud.GOLD, false, 2.5); var l := f1.get_string_size(s, HORIZONTAL_ALIGNMENT_LEFT, -1, 26).x; draw_string(f1, r.get_center() + Vector2(-l * 0.5, 9), s, HORIZONTAL_ALIGNMENT_LEFT, -1, 26, Hud.CREAM)
func words(f: Font, y: float, s: String, sz: int, c: Color) -> void: var l := f.get_string_size(s, HORIZONTAL_ALIGNMENT_LEFT, -1, sz).x; draw_string_outline(f, Vector2(size.x * 0.5 - l * 0.5, y), s, HORIZONTAL_ALIGNMENT_LEFT, -1, sz, 8, Color(0, 0, 0, 0.6)); draw_string(f, Vector2(size.x * 0.5 - l * 0.5, y), s, HORIZONTAL_ALIGNMENT_LEFT, -1, sz, c)
func _draw() -> void:
	if not talking: return
	draw_rect(Rect2(0, 0, size.x, size.y * 0.07), Color.BLACK); var sf: Vector4 = game.hud.safe
	if card.size():
		draw_rect(Rect2(Vector2.ZERO, size), Color(0.03, 0.02, 0.02, 0.45)); words(f2, size.y * 0.30, card.t, 58, Hud.GOLD); words(f2, size.y * 0.42, card.s, 56, Hud.GOLD); words(f1, size.y * 0.52, card.p, 28, Hud.CREAM); words(f1, size.y * 0.60, card.x, 26, Hud.CREAM); var n: int = card.b.size(); card.r = []
		for i in n: var r := Rect2(size.x * 0.5 + (i - n * 0.5) * 300 + 10, size.y * 0.70, 280, 64); card.r.append(r); pill(r, card.b[i][0], i == 0)
		return
	var h := 176.0; var y := size.y - h - sf.w; draw_rect(Rect2(0, y, size.x, h + sf.w), Color(0.05, 0.035, 0.03, 0.86)); draw_rect(Rect2(0, y, size.x, 3), Hud.GOLD); var x := maxf(size.x * 0.10, sf.x + 24.0); var l: Array = lines[li]; var nm: String = {"budhru": "बुधारू", "sukwaro": "सुकवारो"}[game.hero] if l[0] == "me" else CAST[l[0]][1]
	draw_string(f2, Vector2(x, y + 44), nm, HORIZONTAL_ALIGNMENT_LEFT, -1, 31, Hud.GOLD); draw_multiline_string(f1, Vector2(x, y + 88), l[1].substr(0, int(shown)), HORIZONTAL_ALIGNMENT_LEFT, size.x * 0.8, 31, 2, Hud.CREAM); box = {"r": []}
	if shown < l[1].length(): return
	if li >= lines.size() - 1 and asks.size(): for i in asks.size(): var r := Rect2(size.x * 0.5 - 360, y - 158 + i * 74, 720, 62); box.r.append(r); pill(r, asks[i][0], false)
	elif fmod(t, 1.0) < 0.65: draw_colored_polygon(PackedVector2Array([Vector2(size.x * 0.92, y + 128), Vector2(size.x * 0.92 + 26, y + 128), Vector2(size.x * 0.92 + 13, y + 146)]), Hud.GOLD)
# ------------------------------------------------------------------ saving
func pack() -> Dictionary: return {"open": open, "stars": stars, "heart": heart if not on else start_heart}
func unpack(d: Dictionary) -> void:
	open = clampi(int(Extra.num(d.get("open"))), 0, PARTS.size()); heart = clampi(int(Extra.num(d.get("heart"))), 0, 99); stars = []; var s: Variant = d.get("stars")
	if s is Array: for v in s.slice(0, PARTS.size()): stars.append(clampi(int(Extra.num(v)), 0, 3))
