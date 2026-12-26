// Places of the districts read by cg.js. One line each, first a letter for the kind:
//   @map|code|Hindi|English    then: x crossing or area, h hospital, c college, s school, o office, b bus stand, r station, p palace,
//   t temple, l lake or dam, f waterfall, w forest, k rocks, g garden, m mine, T town with a gate, V villages, ~ the way of the race and the bus.
//   temple: |god,look,size,builder|fact in Hindi~fact in English;;...
// Spots are from open map data unless the English name says "(spot guessed)". Every map needs one h and at least one t.
export const LIST = [
{ hi: 'महासमुंद जिला', en: 'Mahasamund district', div: 0, maps: [`
@mahasamund|mm|महासमुंद-बागबाहरा|Mahasamund and Bagbahra
b bus|महासमुंद बस स्टैंड|Mahasamund Bus Stand|82.0950,21.1131|रइपुर,बागबाहरा;पिथौरा,सरायपाली
x shastri|शास्त्री चौक|Shastri Chowk, Mahasamund|82.0935,21.1035
r stn|महासमुंद टेसन|Mahasamund Station|82.1044,21.1133|msmd
h hosp|जिला अस्पताल|District Hospital, Mahasamund|82.0737,21.1195
c kv|केंद्रीय विद्यालय|Kendriya Vidyalaya, Mahasamund|82.0804,21.0991
t laxman|लक्ष्मण मंदिर, सिरपुर|Laxman Temple, Sirpur|82.1879,21.3524|vishnu,stone,1,brick|ईंटा के मंदिर, 7वीं सदी के~A brick temple of the 7th century;;रानी वासटा ह अपन पति के सुरता म बनवाय रिहिस~Queen Vasata had it built in memory of her husband;;सिरपुर दक्षिण कोसल के राजधानी रिहिस, नांव श्रीपुर~Sirpur, then Shripura, was the capital of South Kosala
t gandh|गंधेश्वर महादेव, सिरपुर|Gandheshwar Mahadev, Sirpur|82.1797,21.3490|linga,paint,.8|महानदी के तीर म हे~It stands on the bank of the Mahanadi
t khall|खल्लारी माता|Khallari Mata, Bhimkhoj|82.2813,21.0924|devi,red,1,hill|डोंगरी के टीप म माता के मंदिर~The temple stands on top of a hill;;चैत पुन्नी म बड़े मेला भरथे~A large fair is held at Chaitra Purnima
t chandi|चंडी माता, बागबाहरा|Chandi Mata, Bagbahra|82.3743,21.0248|devi,red,1|जंगल के भालू मन इहां आथें, अइसन बताथें~Bears from the forest are known to come to this temple
t birk|चंडी माता, बिरकोनी|Chandi Mata, Birkoni|82.0507,21.1680|devi,red,.7
t mahama|महामाया मंदिर|Mahamaya Mandir, Mahasamund|82.0934,21.1120|devi,red,.6
t ramj|राम जानकी मंदिर|Ram Janaki Mandir, Mahasamund|82.0930,21.1095|ram,white,.5
t mungai|मुंगई माता|Mungai Mata, near Patewa|82.3531,21.2181|devi,red,.6
l kodar|कोडार बांध|Kodar Dam|82.18038,21.19463
r bbst|बागबाहरा टेसन|Bagbahra Station|82.3838,21.0465|bgbr
g sirpur|सिरपुर पर्यटक आवास|Tourist rest house, Sirpur|82.1917,21.3400
T bagb|बागबाहरा|Bagbahra|82.3864,21.0474
T koma|कोमाखान|Komakhan|82.4433,20.9460
V तुमगांव,Tumgaon,82.1234,21.1926;पटेवा,Patewa,82.2692,21.2217;झलप,Jhalap,82.3761,21.2038;घोड़ारी,Ghodari,82.0248,21.1667;खरोरा,Kharora,82.0758,21.1148;छिंदौली,Chhindoali,82.3340,21.2195;कसेकेरा,Kasekera,82.4166,20.9701;नर्रा,Narra,82.4812,20.9095;बोईरगांव,Boirgaon,82.3000,21.0799;खुसरूपाली,Khusrupali,82.3652,21.1357;रूमेकेल,Rumekel,82.3136,21.2674
~ stn bus mahama ramj shastri`, `
@pithora|pt|पिथौरा-सांकरा|Pithora and Sankra
x chowk|पिथौरा चौक|Pithora Chowk|82.5157,21.2531
b bus|पिथौरा बस स्टैंड|Pithora Bus Stand (spot guessed)|82.5185,21.2518|महासमुंद,रइपुर;बसना,सरायपाली
h hosp|सरकारी अस्पताल|Government Hospital, Pithora (spot guessed)|82.5206,21.2540
c coll|चंद्रपाल डड़सेना कॉलेज|Chandrapal Dadsena College, Pithora|82.5100,21.2558
t gayat|गायत्री मंदिर|Gayatri Mandir, Pithora|82.5117,21.2515|devi,red,.9,bilai|पिथौरा सहर म हे~It stands in the town of Pithora
s gyan|सरस्वती ज्ञान मंदिर|Saraswati Gyan Mandir School|82.5165,21.2513
l lake|बुंदेली तरिया|Lake near Bundeli|82.5435,21.14257
T sankra|सांकरा|Sankra|82.6649,21.2832
T jagd|जगदीशपुर|Jagdishpur|82.7650,21.3412
V पिरदा,Pirda,82.7729,21.3668;गोपालपुर,Gopalpur,82.5590,21.2884;बुंदेली,Bundeli,82.5828,21.1300;भुरकोनी,Bhurkoni,82.5478,21.1198;अमोदीडीह,Amodidih,82.6131,21.1947;पथरला,Patharla,82.7557,21.3916;बरनाईदादर,Barnaidadar,82.7025,21.3497;नांदेली,Nandeli,82.5297,21.2544;छनाट,Chhanat,82.7575,21.3878;कुम्हारीमुड़ा,Kumharimuda,82.4889,21.1282;बनस्कटा,Banskata,82.5368,20.9885
~ coll gayat gyan chowk bus`, `
@saraipali|sp|सरायपाली-बसना|Saraipali and Basna
x chowk|सरायपाली चौक|Saraipali Chowk|83.0048,21.3152
b bus|सरायपाली बस स्टैंड|Saraipali Bus Stand|82.9999,21.3143|बसना,रइपुर;सारंगढ़,बरगढ़
h hosp|भारती अस्पताल|New Bharati Hospital, Saraipali|83.0024,21.3133
c coll|राजा वीरेंद्र बहादुर सिंह कॉलेज|Raja Virendra Bahadur Singh College, Saraipali|83.0220,21.3177
c phul|फुलझर कॉलेज|Government Phuljhar College|82.9814,21.3107
s adarsh|आदर्श स्कूल|Government Adarsh School, Saraipali|83.0026,21.3170
t rudr|माँ रुद्रेश्वरी, सिंघोड़ा|Maa Rudreshwari Temple, Singhoda|83.1893,21.2995|devi,red,1.2,bilai|राष्ट्रीय राजमार्ग 53 के तीर, ओडिसा सीमा तीर~It stands beside National Highway 53, near the border with Odisha
t ram|राम मंदिर|Ram Mandir, Saraipali|83.0055,21.3158|ram,white,.6
t radha|राधा कृष्ण मंदिर|Radha Krishna Mandir, Dumarpali, Basna|82.8261,21.2784|krishna,white,.6
b bbus|बसना बस स्टैंड|Basna Bus Stand|82.8245,21.2784
c bcoll|बसना कॉलेज|Government College, Basna|82.8200,21.2800
f ghosa|घोसाधार झरना|Ghosadhar Waterfall, Shishupal hills|83.13752,21.20148
T basna|बसना|Basna|82.8277,21.2777
T garh|गढ़फुलझर|Garhphuljhar|82.8588,21.2120
V भंवरपुर,Bhanwarpur,82.8992,21.3675;पाटसेंद्री,Patsendri,83.0747,21.3750;भोथलडीह,Bhothaldih,83.0782,21.2946;बोंडा,Bonda,83.0222,21.3177;कलकसा,Kalkasa,82.8701,21.2085;केहरपुर,Keharpur,82.8057,21.1994;बड़े साजापाली,Badesajapali,82.8756,21.5217
~ phul bus adarsh chowk ram coll`] },
{ hi: 'गरियाबंद जिला', en: 'Gariaband district', div: 0, maps: [`
@gariaband|gr|गरियाबंद-राजिम|Gariaband and Rajim
x bajrang|बजरंग चौक, गरियाबंद|Bajrang Chowk, Gariaband|82.0637,20.6361
b bus|गरियाबंद बस स्टैंड|Gariaband Bus Stand (spot guessed)|82.0652,20.6318|राजिम,रइपुर;मैनपुर,देवभोग
h hosp|जिला अस्पताल|District Hospital, Gariaband|82.0578,20.6364
c poly|पॉलीटेक्निक|Government Polytechnic, Gariaband|82.1023,20.6377
c rlc|राजीव लोचन कॉलेज|Rajiv Lochan College, Rajim|81.8930,20.9588
t rajiv|राजीव लोचन मंदिर|Rajiv Lochan Temple, Rajim|81.8776,20.9640|vishnu,stone,1,pil|विष्णु भगवान के बहुत जुन्ना मंदिर, करीब 8वीं सदी के~A very old temple of Vishnu, from about the 8th century;;महानदी, पैरी अउ सोंढूर के संगम~Rajim lies where the Mahanadi, the Pairi and the Sondur meet;;माघ पुन्नी म राजिम मेला~The great fair of Rajim is held from Magh Purnima
t jatmai|जतमई माता|Jatmai Mata Temple|82.0641,20.7909|devi,white,1|झरना के पानी मंदिर तीर ले बोहाथे~In the rains a waterfall runs down beside the temple
t ghata|घटारानी माता|Ghatarani Mata Temple|82.0604,20.8276|devi,red,.8|जंगल म झरना के तीर~In the forest beside a waterfall
t rammg|राम मंदिर, गरियाबंद|Ram Mandir, Gariaband|82.0626,20.6298|ram,white,.5
t shivg|शिव मंदिर, गरियाबंद|Shiv Mandir, Gariaband|82.0606,20.6322|linga,paint,.5
f ghataf|घटारानी झरना|Ghatarani Waterfall|82.0590,20.8290
x sundar|सुंदरलाल शर्मा चौक|Pandit Sundarlal Sharma Chowk, Rajim|81.8812,20.9673
T rajim|राजिम|Rajim|81.8797,20.9685
T chhura|छुरा|Chhura|82.2074,20.8072
V कोचबाय,Kochbay,82.1097,20.6390;बेलटुकरी,Beltukri,81.9332,20.9345;भैंसातरा,Bhaisatara,81.9527,20.9218;बेलर,Belar,82.0352,20.9166;पांडुका,Panduka,81.9374,20.7912;तर्रीघाट,Tarrighat,81.9873,20.8640;रसेला,Rasela,82.3033,20.6750;मड़ेली,Madeli,82.1459,20.8154;लोहरसी,Loharsi,81.9800,20.8497;साजापाली,Sajapali,82.1514,20.9180;कौंदकेरा,Kaundkera,81.9780,20.9165;बोरसी,Borsi,81.9818,20.9655
~ hosp bajrang bus shivg rammg`, `
@mainpur|mn|मैनपुर-देवभोग|Mainpur and Deobhog
x chowk|मैनपुर चौक|Mainpur Chowk|82.2349,20.2916
h hosp|सरकारी अस्पताल|Government Hospital, Mainpur (spot guessed)|82.2362,20.2895
b bus|देवभोग बस स्टैंड|Deobhog Bus Stand (spot guessed)|82.6560,19.8985|गरियाबंद,मैनपुर;रइपुर,ओडिसा
t jagan|जगन्नाथ मंदिर, देवभोग|Jagannath Mandir, Deobhog (spot guessed)|82.6573,19.8969|jag,white,1,bilai|इहां ले पुरी के जगन्नाथ बर भोग जावत रिहिस, ओकरे ले नांव देवभोग~People say that rice for the offering at Puri went from here. Deobhog means food of the god
t sheet|शीतला मंदिर|Sheetla Mandir, Mainpur (spot guessed)|82.2330,20.2935|devi,red,.6
w udanti|उदंती जंगल|Udanti forest, home of the wild buffalo|82.2913,20.1481
l sika|सिकासार बांध|Sikasar Dam|82.29856,20.47873
f gurena|गुरेनाघाट झरना|Gurenaghat Waterfall|82.2502,20.0137
T deobhog|देवभोग|Deobhog|82.6573,19.8990
V बरदुला,Bardula,82.2091,20.2441;दोहेल,Dohel,82.6410,19.9142;चिचिया,Chichiya,82.5974,19.9416;धवलपुर डीह,Dhawalpurdih,82.2496,20.3873;बिंद्रानवागढ़,Bindranawagarh,82.2141,20.4684;कुसमी,Kusmi,82.1269,20.4569
~ hosp chowk sheet`] },
{ hi: 'कबीरधाम जिला', en: 'Kabirdham district', div: 1, maps: [`
@kawardha|kw|कवर्धा-भोरमदेव|Kawardha and Bhoramdeo
x raj|राजमहल चौक|Raj Mahal Chowk, Kawardha|81.2285,22.0101
b bus|कवर्धा बस स्टैंड|Kawardha Bus Stand|81.2321,22.0050|रइपुर,बेमेतरा;पंडरिया,राजनांदगांव
h hosp|जिला अस्पताल|District Hospital, Kawardha|81.2179,22.0085
c pg|पीजी कॉलेज|Government PG College, Kawardha|81.2246,22.0050
c fish|मछरी पालन कॉलेज|College of Fisheries, Kawardha|81.2342,22.0064
c agri|कृषि कॉलेज|Indira Gandhi Agriculture College, Kawardha|81.2339,22.0129
p mahal|कवर्धा महल|Kawardha Palace|81.2233,22.0107
t bhoram|भोरमदेव मंदिर|Bhoramdeo Temple|81.14784,22.11563|linga,stone,1,bhor|11वीं सदी के, फणी नागवंशी राजा मन के बेरा के~From about the 11th century, the time of the Fani Nagvanshi kings;;लोगन एला छत्तीसगढ़ के खजुराहो कहिथें~People call it the Khajuraho of Chhattisgarh;;मैकल डोंगरी के खाल्हे, तरिया के तीर~It stands beside a lake below the Maikal hills
t khed|पंचमुखी बूढ़ा महादेव|Panchmukhi Budha Mahadev, Kawardha|81.2332,22.0130|linga,paint,.7
t mahama|महामाया मंदिर|Mahamaya Mandir, Kawardha|81.2287,22.0089|devi,red,.6
t vindh|विंध्यवासिनी मंदिर|Vindhyavasini Mandir, Kawardha|81.2248,21.9986|devi,red,.6
t radha|राधा कृष्ण मंदिर|Radha Krishna Mandir, Kawardha|81.2309,22.0099|krishna,white,.6
t ram|राम मंदिर|Ram Mandir, Kawardha|81.2358,22.0046|ram,white,.5
g stad|कवर्धा स्टेडियम|Kawardha Stadium|81.2222,22.0072
g bgard|भोरमदेव बगीचा|Bhoramdeo Garden|81.1494,22.1146
l saroda|सरोदा बांध|Saroda Dam|81.1415,21.9777
f mandag|मंदाघाट झरना|Mandaghat Waterfall|81.0702,21.9803
T lohara|सहसपुर लोहारा|Sahaspur Lohara|81.1252,21.8342
T pipar|पिपरिया|Pipariya|81.3248,22.0034
V पोंड़ी,Pondi,81.2615,22.1186;दशरंगपुर,Dashrangpur,81.3665,21.8929;सिल्हाटी,Silhati,81.1252,21.7842;मोहगांव,Mohgaon,81.3476,22.1350;झलमला,Jhalmala,80.9988,22.0434;रेंगाखार,Rengakhar,80.8839,21.9554;कुंडा,Kunda,81.4626,22.1160;कोलेगांव,Kolegaon,81.4206,22.0840;दौजरी,Daujri,81.2558,22.0841;खैरझिटी,Khairjhiti,81.2816,21.9138;बगदई,Bagdai,81.3160,21.8845;दामापुर,Damapur,81.4662,22.0547
~ pg stad raj radha bus ram`, `
@pandariya|pd|पंडरिया-बोड़ला|Pandariya and Bodla
x chowk|पंडरिया चौक|Pandariya Chowk|81.4106,22.2200
b bus|पंडरिया बस स्टैंड|Pandariya Bus Stand (spot guessed)|81.4125,22.2215|कवर्धा,मुंगेली;बिलासपुर,रइपुर
h hosp|सरकारी अस्पताल|Government Hospital, Pandariya (spot guessed)|81.4094,22.2198
s dav|मुख्यमंत्री डीएवी स्कूल|Mukhyamantri DAV School, Laduwa|81.3658,22.2252
o rest|पीडब्ल्यूडी रेस्ट हाउस|PWD Rest House, Pandariya|81.4160,22.2194
t banj|बंजारी माता, चिल्फी घाटी|Banjari Mata Mandir, Chilfi valley|81.1121,22.1517|devi,red,1,bilai|चिल्फी घाटी के रद्दा म हे~It stands on the road up the Chilfi valley;;गाड़ी वाले मन इहां रुक के माथा टेकथें~Drivers stop here for a blessing
t dongar|महादेव घाट, डोंगरिया|Mahadev Ghat, Dongariya|81.3281,22.1894|linga,paint,.9
f rani|रानी दहरा झरना|Rani Dahara Waterfall|81.0945,22.1980
g johar|जनजातीय पर्यटक आवास|Tribal style tourist resort, Chilfi valley|81.0770,22.1756
T bodla|बोड़ला|Bodla|81.2181,22.1636
T pand|पंडरिया|Pandariya|81.4167,22.2250
T pandat|पांडातराई|Pandatarai|81.3276,22.1886
V कोदवागोडान,Kodawagodan,81.4968,22.3644;दुल्लापुर,Dullapur,81.4964,22.2544;कापादाह,Kapadah,81.5412,22.2356;पोलमी,Polmi,81.3702,22.4033;खैरडोंगरी,Khairdongri,81.5145,22.3167;रमहेपुर,Ramhepur,81.3012,22.1757;रामतला,Ramtala,81.4680,22.2323;किसुनगढ़,Kisungarh,81.5055,22.2187;महली,Mahli,81.4711,22.1887;भेड़ागढ़,Bhedagarh,81.3798,22.4106;चिल्फी,Chilfi,81.0530,22.1722
~ dav hosp chowk bus rest`] },
{ hi: 'खैरागढ़-छुईखदान-गंडई', en: 'Khairagarh-Chhuikhadan-Gandai', div: 1, maps: [`
@khairagarh|kh|खैरागढ़-गंडई|Khairagarh, Chhuikhadan and Gandai
x gol|गोल बजार, खैरागढ़|Gol Bazar, Khairagarh|80.9810,21.4177
c iksv|इंदिरा कला संगीत विश्वविद्यालय|Indira Kala Sangeet University|80.9779,21.4205
b bus|खैरागढ़ बस स्टैंड|Khairagarh Bus Stand (spot guessed)|80.9835,21.4160|राजनांदगांव,दुर्ग;गंडई,कवर्धा
h hosp|सिविल अस्पताल|Civil Hospital, Khairagarh (spot guessed)|80.9806,21.4184
c poly|पॉलीटेक्निक|Government Polytechnic, Khairagarh|80.9770,21.4250
t dante|दंतेश्वरी मंदिर|Danteshwari Mandir, Khairagarh|80.9789,21.4202|devi,red,1,bilai|खैरागढ़ राज के बेरा ले मानता~The goddess of the old princely state of Khairagarh
t viresh|वीरेश्वर महादेव|Vireshwar Mahadev, Khairagarh|80.9729,21.4178|linga,paint,.7
t gangai|गंगई माता, गंडई|Gangai Mandir, Gandai|81.0984,21.6651|devi,red,.9|गंडई के नांव इही माता ले जुड़े हे, अइसन मानथें~The town of Gandai is said to have its name from this goddess
t dong|डोंगेश्वर महादेव|Dongeshwar Mahadev|81.0110,21.6415|linga,stone,.7
t vaish|वैष्णो देवी मंदिर|Vaishno Devi Mandir, Chhuikhadan|80.9940,21.5190|devi,red,.7
t rammk|राम मंदिर, खैरागढ़|Ram Mandir, Khairagarh|80.9728,21.4212|ram,white,.5
g nat|नेचर पार्क|Nature Park, Khairagarh|80.9722,21.4514
l pradhan|बड़का बांध|Large reservoir west of Chhuikhadan|80.9330,21.5240
T chhui|छुईखदान|Chhuikhadan|80.9986,21.5238
T gandai|गंडई|Gandai|81.1006,21.6688
V अतरिया,Ataria,81.1070,21.4649;पैलीमेटा,Pailimeta,80.9812,21.6783;साल्हेवारा,Salhewara,80.8402,21.7668;भंडारपुर,Bhandarpur,80.8707,21.2919;जालबांधा,Jalbandha,81.1572,21.3692;सिंगारघाट,Singarghat,80.9017,21.4337;ठेलकाडीह,Thelkadih,81.0625,21.2588;कुम्ही,Kumhi,80.9581,21.3881;गातापार,Gatapar,80.7785,21.3905;सीताडबरी,Sitadabri,81.1006,21.5661;कुम्हरवाड़ा,Kumharwada,80.8364,21.6221;महरूमकला,Mahrumkalan,81.0375,21.2405
~ iksv gol hosp bus`] },
{ hi: 'मोहला-मानपुर-अंबागढ़ चौकी', en: 'Mohla-Manpur-Ambagarh Chowki', div: 1, maps: [`
@mohla|mo|मोहला-मानपुर-चौकी|Mohla, Manpur and Ambagarh Chowki
x chowki|अंबागढ़ चौकी|Ambagarh Chowki|80.7464,20.7754
b bus|चौकी बस स्टैंड|Ambagarh Chowki Bus Stand (spot guessed)|80.7479,20.7790|राजनांदगांव,डोंगरगांव;मोहला,मानपुर
h hosp|सरकारी अस्पताल|Government Hospital, Ambagarh Chowki (spot guessed)|80.7488,20.7830
s boys|सरकारी स्कूल|Government Boys School, Ambagarh Chowki|80.7490,20.7948
t sheet|शीतला मंदिर|Sheetla Mandir, Ambagarh Chowki (spot guessed)|80.7440,20.7760|devi,red,1,bilai|गांव गांव म शीतला दाई के मंदिर होथे~Nearly every village here has a place for Sheetla Mata
x surya|सूर्य मंदिर, पोखरा|Surya Mandir, Pokhra, Manpur|80.7254,20.3745
c iti|आईटीआई मोहला|ITI Mohla|80.7492,20.5837
l mongra|मोंगरा बैराज|Mongra barrage on the Shivnath|80.7180,20.7990
T mohla|मोहला|Mohla|80.7438,20.5820
T manpur|मानपुर|Manpur|80.7252,20.3730
V कौड़ीकसा,Kaudikasa,80.7397,20.7097;गोर्राटोला,Gorratola,80.8168,20.7835;चिल्हाटी,Chilhati,80.6115,20.7797;खड़गांव,Khadgaon,80.8821,20.4744;भाटगांव,Bhatgaon,80.8969,20.4818;रेंगाकठेरा,Rengakathera,80.8129,20.5879;कहगांव,Kahgaon,80.8062,20.4014;हिनोटी,Hinoti,80.8594,20.6328
~ boys hosp bus chowki`] },
{ hi: 'कांकेर जिला', en: 'Kanker district', div: 3, maps: [`
@kanker|kk|कांकेर-चारामा|Kanker and Charama
b bus|कांकेर जुन्ना बस स्टैंड|Old Bus Stand, Kanker|81.4931,20.2668|रइपुर,धमतरी;जगदलपुर,केशकाल
h hosp|कोमलदेव जिला अस्पताल|Komaldev District Hospital, Kanker|81.4952,20.2647
c med|मेडिकल कॉलेज|Government Medical College, Kanker|81.4972,20.2642
c pg|भानुप्रतापदेव पीजी कॉलेज|Bhanupratapdev PG College, Kanker|81.4876,20.2833
o coll|कलेक्टोरेट|Collectorate, Kanker|81.4988,20.2667
p palace|कांकेर महल|Kanker Palace|81.4938,20.2731
t gadiya|गढ़िया पहाड़ महादेव|Shiv Mandir, Gadiya Pahad|81.4924,20.2596|linga,white,1,hill|कंडरा राजा मन के किला के जगा~The hill was the fort of the Kandra kings;;टीप म तरिया कभू नइ सुखाय, अइसन कहिथें~The pond on top, Sonai Rupai, is said never to dry up;;महाशिवरात्रि म मेला~A fair is held at Mahashivratri
t singh|सिंहवाहिनी मंदिर|Sinhvahini Mandir, Kanker|81.4912,20.2655|devi,red,.8|दुर्गा अउ काली एके मूर्ति म, अइसन बताथें~Durga and Kali are said to be joined in one figure here
t kanka|कंकालीन मंदिर|Kankalin Mandir, Kanker|81.5014,20.2673|devi,red,.7
t balaji|बालाजी मंदिर|Balaji Mandir, Kanker|81.4908,20.2645|vishnu,white,.6
t kark|कंक रिषी आश्रम|Kank Rishi Ashram|81.7852,20.3225|linga,stone,.7|कांकेर के नांव इही रिषी ले जुड़े हे, अइसन मानथें~Kanker is said to have its name from this sage
g vish|ठाकुर विश्राम सिंह बगीचा|Thakur Vishram Singh Garden|81.4911,20.2741
f malanj|मलांजकुड़ुम झरना|Malanjhkudum Waterfall (spot guessed)|81.4400,20.1700
b cbus|चारामा बस स्टैंड|Charama Bus Stand|81.3688,20.4936
c ccoll|गेंदसिंह कॉलेज|Shaheed Gendsingh College, Charama|81.3785,20.4712
c ncoll|नरहरपुर कॉलेज|Government College, Narharpur|81.6228,20.4497
T charama|चारामा|Charama|81.3689,20.4909
T lakhan|लखनपुरी|Lakhanpuri|81.4280,20.3953
V कोरर,Korar,81.2685,20.3179;दुधावा,Dudhawa,81.7536,20.2851;मरकाटोला,Markatola,81.3100,20.4360;मायना,Mayana,81.2884,20.4232;सेलेगांव,Selegaon,81.2686,20.3602;सिंगारवाही,Singarwahi,81.6847,20.3477;पटौद,Patoud,81.6142,20.2861;सारंगपाल,Sarangpal,81.5222,20.2920;कान्हापुरी,Kanhanpuri,81.5831,20.3088;कहाड़गोंदी,Kahadgondi,81.2786,20.4520
~ bus hosp med coll`, `
@bhanupratappur|bp|भानुप्रतापपुर-अंतागढ़|Bhanupratappur and Antagarh
b bus|भानुप्रतापपुर बस स्टैंड|Bhanupratappur Bus Stand|81.0686,20.3100|कांकेर,बालोद;अंतागढ़,पखांजूर
x chowk|भानुप्रतापपुर|Bhanupratappur Chowk|81.0717,20.3101
r stn|भानुप्रतापपुर टेसन|Bhanupratappur Station|81.0647,20.2975|bpp
h hosp|सरकारी अस्पताल|Government Hospital, Bhanupratappur (spot guessed)|81.0749,20.2986
c coll|भानुप्रतापपुर कॉलेज|Government College, Bhanupratappur|81.0729,20.3034
t sheet|शीतला मंदिर|Sheetla Mandir, Bhanupratappur (spot guessed)|81.0705,20.3120|devi,red,1,bilai|गांव गांव म शीतला दाई के मंदिर होथे~Nearly every village here has a place for Sheetla Mata
t shiva|शिव मंदिर, अंतागढ़|Shiv Mandir, Antagarh (spot guessed)|81.1600,20.0980|linga,paint,.7
r ant|अंतागढ़ टेसन|Antagarh Station|81.1392,20.0934|antg
f charre|चर्रे मर्रे झरना|Charre Marre Waterfall, near Antagarh|81.1985,20.1060
T antag|अंतागढ़|Antagarh|81.1581,20.0990
T durg|दुर्गूकोंदल|Durgukondal|80.9468,20.2188
T koil|कोयलीबेड़ा|Koyalibeda|80.9918,19.9618
V केवटी,Keoti,81.0809,20.2273;हाटकोंदल,Hatkondal,81.0177,20.3858;संबलपुर,Sambalpur,81.0369,20.3044;भैंसमुंडी,Bhaismundi,81.0516,20.3580;दमकसा,Damkasa,80.9398,20.3441;भीरागांव,Bhiragaon,81.0628,20.2345;बोंदानार,Bondanar,81.1498,20.0103;नारायणपुर,Narayanpur,81.0824,20.2949;रानवाही,Raanwahi,81.0983,20.3084;जोडेकुर्से,Jodekhurse,80.8531,20.2859
~ stn hosp coll chowk bus`, `
@pakhanjur|pk|पखांजूर-कापसी|Pakhanjur and Kapsi
x chowk|पखांजूर चौक|Pakhanjur Chowk|80.6244,20.0387
b bus|पखांजूर बस स्टैंड|Pakhanjur Bus Stand (spot guessed)|80.6265,20.0398|भानुप्रतापपुर,कांकेर;कापसी,बांदे
h hosp|सरकारी अस्पताल|Government Hospital, Pakhanjur (spot guessed)|80.6225,20.0405
t kali|काली मंदिर|Kali Mandir, Pakhanjur|80.6335,20.0370|kali,red,1,bilai|इहां बंगाली परिवार मन काली पूजा धूमधाम ले मनाथें~The Bengali families who settled here keep Kali Puja with great joy
t durga|दुर्गा मंदिर, कापसी|Durga Mandir, Kapsi|80.6747,20.0901|devi,red,.8
g stad|मिनी स्टेडियम|Mini Stadium, Pakhanjur|80.6256,20.0383
g herb|जड़ी-बूटी बगीचा|Herbal Garden, Kapsi|80.6845,20.0896
l kher|खेरकट्टा बांध|Kherkatta Dam|80.6427,20.1552
x market|जुन्ना बजार|Old Market Ground, Pakhanjur|80.6285,20.0395
T kapsi|कापसी|Kapsi|80.6770,20.0908
T bande|बांदे|Bande|80.6015,19.8432
V संगम,Sangam,80.7063,19.9632;चोमू,Chomu,80.5471,19.9733
~ hosp chowk bus market kali`] },
];
