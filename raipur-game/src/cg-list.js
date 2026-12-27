// Places of the districts read by cg.js. One line each, first a letter for the kind:
//   @map|code|Hindi|English    then: x crossing or area, h hospital, c college, s school, o office, b bus stand, r station, p palace,
//   t temple, l lake or dam, f waterfall, w forest, k rocks, g garden, m mine (coal, or iron with |iron), e power station, T town with a gate, V villages, ~ the way of the race and the bus.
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
V तुमगांव,Tumgaon,82.1234,21.1926;पटेवा,Patewa,82.2692,21.2217;झलप,Jhalap,82.3761,21.2038;घोड़ारी,Ghodari,82.0248,21.1667;खरोरा,Kharora,82.0758,21.1148;छिंदौली,Chhindoali,82.3340,21.2195;कसेकेरा,Kasekera,82.4166,20.9701;बोईरगांव,Boirgaon,82.3000,21.0799;खुसरूपाली,Khusrupali,82.3652,21.1357;रूमेकेल,Rumekel,82.3136,21.2674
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
w shishu|शिशुपाल पहाड़|Shishupal Pahar|83.1256,21.2095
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
f kari|कारी झरना|Kari Waterfall, Udanti hills|82.4093,20.4446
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
{ hi: 'जांजगीर-चांपा जिला', en: 'Janjgir-Champa district', div: 2, net: 1, maps: [`
@janjgir|jj|जांजगीर-चांपा|Janjgir, Champa and Akaltara
x chowk|कचहरी चौक|Kachahari Chowk, Janjgir|82.5781,22.0074
r stn|जांजगीर नैला टेसन|Janjgir Naila Station|82.5653,22.0229|njn
b bus|जांजगीर बस स्टैंड|Janjgir Bus Stand (spot guessed)|82.5762,22.0118|बिलासपुर,अकलतरा;चांपा,कोरबा
h hosp|जिला अस्पताल|District Hospital, Janjgir|82.5966,22.0087
w croc|मगरमच्छ पार्क, कोटमी सोनार|Crocodile Park, Kotmi Sonar|82.3568,22.0295
c tcl|टीसीएल पीजी कॉलेज|Government PG College, Janjgir|82.5800,22.0055
c poly|पॉलीटेक्निक|Government Polytechnic, Janjgir|82.5788,22.0111
o coll|कलेक्टोरेट|Collectorate, Janjgir|82.6010,22.0104
t vishnu|विष्णु मंदिर, जांजगीर|Vishnu Temple, Janjgir|82.5722,22.0060|vishnu,stone,1,stone|12वीं सदी के, कलचुरी राजा मन के बनवाय~Built by the Kalachuri kings in the 12th century;;कभू पूरा नइ होइस, तेकर सेती लोगन नकटा मंदिर घलो कहिथें~It was never finished, so people also call it Nakta Mandir
t kalesh|कलेश्वरनाथ, पीथमपुर|Kaleshwarnath Mahadev, Pithampur|82.6655,21.9877|linga,white,.8|हसदेव नदी के तीर म~On the bank of the Hasdeo river
t samle|समलेश्वरी मंदिर, चांपा|Samleshwari Mandir, Champa|82.6428,22.0351|devi,red,.7
t jagan|जगन्नाथ मंदिर, चांपा|Jagannath Math, Champa|82.6432,22.0372|jag,paint,.6
t manka|मनका दाई, खोखरा|Mankadai Mandir, Khokhra|82.5599,21.9750|devi,red,.6
t nahar|नहरिया बाबा|Nahariya Baba Mandir, Naila|82.5734,22.0223|ram,red,.6
t mahama|महामाया मंदिर, बलौदा|Mahamaya Mandir, near Baloda|82.5137,22.0891|devi,red,.5
w dalha|दलहा पहाड़|Dalha Pahad, the lone hill near Akaltara|82.3948,22.0806
g mahant|महंत बगीचा|Mahant Garden, Janjgir|82.5866,22.0112
g stad|भालेराव स्टेडियम|Bhalerao Stadium, Champa|82.6494,22.0351
g park|चांपा पार्क|Champa Park|82.6541,22.0444
r cstn|चांपा जंक्शन|Champa Junction|82.6652,22.0348|cpa
r astn|अकलतरा टेसन|Akaltara Station|82.4225,22.0291|akt
T champa|चांपा|Champa|82.6460,22.0308
T akal|अकलतरा|Akaltara|82.4260,22.0237
T baloda|बलौदा|Baloda|82.4777,22.1359
V सरखों,Sarkhon,82.5733,22.0561;पहरिया,Pahariya,82.6109,22.1172;गतवा,Gatwa,82.6333,22.1787;पंतोरा,Pantora,82.6291,22.2314;बुड़गहन,Budgahan,82.5144,22.2227;खिसोरा,Khisora,82.5657,22.1788;बुचीहरदी,Buchihardi,82.4747,22.1235;जावलपुर,Jawalpur,82.5076,22.1163;बिरकोनी,Birkoni,82.5106,22.0561;तागा,Taga,82.5028,21.9574;किरारी,Kirari,82.4544,21.9750;नरियरा,Nariyara,82.3917,21.9433;कुमहारीकला,Kumharikala,82.7668,22.0393;चोरिया,Choriya,82.7770,21.9625;परसदा,Parsada,82.5976,22.1038
~ chowk hosp coll champa samle cstn`, `
@shivrinarayan|sv|शिवरीनारायण-पामगढ़|Shivrinarayan and Pamgarh
x chowk|शिवरीनारायण चौक|Shivrinarayan Chowk|82.5947,21.7212
b bus|शिवरीनारायण बस स्टैंड|Shivrinarayan Bus Stand (spot guessed)|82.5975,21.7240|जांजगीर,पामगढ़;बिलाईगढ़,कसडोल
h hosp|शिवरीनारायण अस्पताल|Hospital, Shivrinarayan|82.5991,21.7247
c indira|इंदिरा गांधी कॉलेज|Indira Gandhi Arts and Science College, Rahod|82.5004,21.8262
c pam|पामगढ़ कॉलेज|College, Pamgarh|82.4524,21.8719
t narna|नर नारायण मंदिर|Nar Narayan Temple, Shivrinarayan|82.5900,21.7196|vishnu,stone,1,stone|महानदी, शिवनाथ अउ जोंक नदी के संगम तीर~Near the place where the Mahanadi, Shivnath and Jonk rivers meet;;लोगन एला माता शबरी के ठउर मानथें~People see it as the place of Mata Shabari
t laksh|लक्ष्मणेश्वर महादेव, खरौद|Lakshmaneshwar Mahadev, Kharod|82.5753,21.7462|linga,stone,.9,pil|शिवलिंग म नान्हे-नान्हे लाख छेदा हे, अइसे मानथें~People say the Shivling has a lakh tiny holes
t shabri|शबरी मंदिर, खरौद|Shabari Mandir, Kharod|82.5781,21.7407|ram,red,.8,brick
t annap|अन्नपूर्णा मंदिर|Annapurna Mandir, Shivrinarayan|82.5881,21.7208|devi,white,.6
t gayat|गायत्री मंदिर|Gayatri Mandir, Shivrinarayan|82.5802,21.7247|devi,white,.5
t shitla|शीतला मंदिर|Sheetla Mandir, Rahod|82.5094,21.8129|devi,red,.5
t chandi|चंडी मंदिर, चंडीपारा|Chandi Mandir, Chandipara|82.4442,21.8786|devi,red,.6
t lingesh|लिंगेश्वर मंदिर, नवागढ़|Lingeshwar Mandir, Nawagarh|82.6615,21.8509|linga,white,.7
l sangam|महानदी घाट|Mahanadi ghat, Shivrinarayan|82.58982,21.71817
T kharod|खरौद|Kharod|82.5790,21.7445
T pamgarh|पामगढ़|Pamgarh|82.4540,21.8702
T rahod|राहौद|Rahod|82.5054,21.8160
T nawag|नवागढ़|Nawagarh|82.6610,21.8480
V मिसदा,Misda,82.6838,21.7826;तालदेवरी,Taldeori,82.7508,21.7887;पोंडीशंकर,Pondishankar,82.7533,21.8795;बिर्रा,Birra,82.7757,21.7559;कनसदा,Kanasda,82.6749,21.7390;भैंसो,Bhainso,82.3989,21.8988;करनौद,Karnoud,82.7429,21.8139;केरा,Kera,82.6394,21.7836;कुकदा,Kukda,82.5907,21.7948;लोहर्सी,Loharsi,82.5420,21.7757;भिलौनी,Bhilauni,82.4186,21.8326;कोसला,Kosala,82.5169,21.8750;बम्हनीडीह,Bamhnidih,82.7213,21.9032;सेमरा,Semra,82.6172,21.8660;दहिदा,Dahida,82.6733,21.9039
~ chowk shabri rahod pamgarh pam`] },
{ hi: 'सक्ती जिला', en: 'Sakti district', div: 2, net: 1, maps: [`
@sakti|sk|सक्ती-चंद्रपुर|Sakti and Chandrapur
x chowk|सक्ती चौक|Sakti Chowk|82.9598,22.0263
r stn|सक्ती टेसन|Sakti Station|82.9556,22.0119|skt
b bus|सक्ती बस स्टैंड|Sakti Bus Stand (spot guessed)|82.9620,22.0224|चांपा,बिलासपुर;खरसिया,रायगढ़
h hosp|सक्ती अस्पताल|Sakti Hospital|82.9527,22.0224
f damau|दमाउधारा झरना|Damau Dhara Waterfall, near Gunji|82.8619,22.1360
c kranti|क्रांति कुमार भारतीय कॉलेज|Government Kranti Kumar Bhartiya College, Sakti|82.9602,22.0238
t chandra|चंद्रहासिनी माता, चंद्रपुर|Chandrahasini Mata, Chandrapur|83.2326,21.7060|devi,red,1,bilai|महानदी के तीर म~On the bank of the Mahanadi
t nathal|नाथल दाई|Nathal Dai Mandir, Chandrapur|83.2295,21.7020|devi,red,.6|महानदी के मंझ म, टापू म~On an island in the Mahanadi
t ashta|अष्टभुजी माता, अड़भार|Ashtabhuji Mata, Adbhar|83.0248,21.9530|devi,stone,.8,ruin|आठ हाथ वाली माता~The goddess with eight arms
t turri|तुर्री धाम|Turri Dham, Shiv temple|82.8647,22.0668|linga,white,.8|इहां पहाड़ी ले पानी बारो महीना झरथे~Water trickles from the rock here all year
t mahama|महामाया मंदिर, सक्ती|Mahamaya Mandir, Sakti|82.9606,22.0253|devi,red,.6
t radha|राधा कृष्ण मंदिर, सक्ती|Radha Krishna Mandir, Sakti|82.9525,22.0319|krishna,white,.6
t ram|राम मंदिर, सक्ती|Ram Mandir, Sakti|82.9602,22.0278|ram,white,.5
t sdai|सारंगढ़िन दाई|Sarangarhin Dai Mandir|82.8991,22.0312|devi,red,.5
t jagan|जगन्नाथ मंदिर|Jagannath Mandir, near Dabhra|83.1517,21.8009|jag,paint,.7
t panch|पंचमुखी मंदिर, बाराद्वार|Panchmukhi Mandir, Baradwar|82.81295,22.00643|linga,paint,.5
f nagarda|नगरदा झरना|Nagarda Waterfall|82.8155,22.1231
g nehru|नेहरू पार्क|Nehru Park, Sakti|82.9666,22.0294
r bstn|बाराद्वार टेसन|Baradwar Station|82.8127,22.0118|bua
T dabhra|डभरा|Dabhra|83.0816,21.7813
T malkha|मालखरौदा|Malkharoda|82.9878,21.8695
T jaij|जैजैपुर|Jaijaipur|82.8166,21.8347
T chand|चंद्रपुर|Chandrapur|83.2354,21.7090
V पिहरीद,Pihrid,82.9550,21.8612;सकर्रा,Sakarra,82.9613,21.9838;सोनादुला,Sonadula,82.9632,21.9405;रनपोटा,Ranpota,83.0232,21.8215;पिरदा,Pirda,82.9506,21.8109;फगुरम,Faguram,83.0948,21.9414;सेंदरी,Sendri,82.8635,22.0919;मोहगांव,Mohgaon,82.8771,22.1035;कंचनपुर,Kanchanpur,82.9831,22.0484;नंदेली,Nandeli,82.9962,22.0286;ठठारी,Thathari,82.8235,21.9305;हसौद,Hasoud,82.9188,21.7515;बंदोरा,Bandora,83.0114,21.9396;कोटेतरा,Kotetara,82.8301,21.9076;कैथा,Kaitha,82.8817,21.7514
~ chowk stn hosp radha bstn`] },
{ hi: 'कोरबा जिला', en: 'Korba district', div: 2, net: 1, maps: [`
@korba|kb|कोरबा|Korba city and Kartala
x tpnagar|टीपी नगर चौक|Transport Nagar Chowk, Korba|82.7076,22.3566
r stn|कोरबा टेसन|Korba Station|82.7131,22.3376|krba
b bus|कोरबा बस स्टैंड|Old Bus Stand, Korba|82.6977,22.3447|कटघोरा,पाली;चांपा,बिलासपुर
h hosp|जिला अस्पताल|District Hospital, Korba|82.7436,22.3647
w phutka|फुटका पहाड़|Phutka Pahar hills|82.7650,22.5556
c kn|कमला नेहरू कॉलेज|Kamla Nehru College, Korba|82.6951,22.3409
c evpg|पीजी कॉलेज|Government EVPG College, Korba|82.7393,22.3577
c it|इंजीनियरिंग कॉलेज|Institute of Technology, Korba (spot guessed)|82.7466,22.3920
o coll|कलेक्टोरेट|Collectorate, Korba|82.7342,22.3676
t sarva|सर्वमंगला मंदिर|Sarvamangla Mandir|82.6870,22.3411|devi,red,1|हसदेव नदी के तीर म, कोरबा के बड़का मंदिर~On the bank of the Hasdeo, the great temple of Korba
t kosgai|कोसगाई माता|Kosgai Mata Mandir|82.6712,22.5239|devi,white,.8|डोंगरी म, जुन्ना किला के ठउर~In the hills, at the place of an old fort
t kapil|कपिलेश्वर नाथ|Kapileshwar Nath Mahadev, Korba|82.7256,22.3508|linga,white,.6
t ramj|राम जानकी मंदिर|Ram Janki Mandir, Korba|82.6977,22.3458|ram,white,.5
t shyam|खाटू श्याम धाम|Khatu Shyam Dham, Korba|82.7014,22.3417|krishna,paint,.6
t bhavani|भवानी मंदिर, दर्री|Bhavani Mandir, Darri|82.7050,22.4029|devi,red,.6
t madwa|मड़वारानी|Madwarani Mandir|82.6854,22.1951|devi,red,.8|कोरबा-चांपा सड़क तीर, पहाड़ी के खाल्हे~Beside the road from Korba to Champa, below the hill
t kabir|राधा कृष्ण मंदिर, कोरबा|Radha Krishna Mandir, Korba|82.7052,22.3625|krishna,white,.5
l darri|दर्री बांध|Darri barrage on the Hasdeo|82.6924,22.4055
e bijli|बिजली कारखाना|Thermal power station, Korba|82.7000,22.3830
m kusm|कोइला खदान, कुसमुंडा|Coal mine, Kusmunda|82.6676,22.3311
g ashok|अशोक वाटिका|Ashok Vatika, Korba|82.7072,22.3655
g stad|इंदिरा स्टेडियम|Indira Stadium, Korba|82.6323,22.3458
r ustn|उरगा टेसन|Urga Station|82.7364,22.2689|urga
T balco|बालको नगर|Balco Nagar|82.7520,22.4005
T jamni|जमनीपाली|Jamnipali|82.6653,22.4181
T kusmunda|कुसमुंडा|Kusmunda|82.6505,22.3522
T kartala|करतला|Kartala|82.9580,22.2994
V रजगामार,Rajgamar,82.8249,22.3863;कोरकोमा,Korkoma,82.8711,22.3436;कुदुरमाल,Kudurmal,82.7123,22.2789;कुकरीचोली,Kukricholi,82.7489,22.2784;सलिहाभाठा,Salihabhatha,82.8267,22.2614;पहंदा,Pahanda,82.7367,22.2341;पुरैना,Puraina,82.7194,22.1845;रामपुर,Rampur,82.9868,22.1939;बेहरचुवां,Beharchuwa,82.9306,22.1594;बांकी मोंगरा,Banki Mongra,82.6120,22.4085;गोपालपुर,Gopalpur,82.6588,22.4359;रुमगरा,Rumgara,82.7342,22.4006
~ tpnagar bus stn coll balco`, `
@katghora|kt|कटघोरा-पाली|Katghora, Pali and Dipka
x chowk|कटघोरा चौक|Katghora Chowk|82.5506,22.5055
b bus|पाली बस स्टैंड|Pali Bus Stand|82.3248,22.3754|बिलासपुर,रतनपुर;कटघोरा,कोरबा
h hosp|कटघोरा अस्पताल|Government Hospital, Katghora (spot guessed)|82.5499,22.5075
c mdp|कटघोरा कॉलेज|Government College, Katghora|82.5609,22.4974
c iti|आईटीआई पाली|ITI, Pali|82.3289,22.3713
t shiv|शिव मंदिर, पाली|Old Shiv Temple, Pali|82.3236,22.3734|linga,stone,1,stone|पथरा म सुग्घर कारीगरी, एक हजार साल ले जुन्ना~Fine stone carving, more than a thousand years old;;तरिया के तीर म~It stands beside a pond
t chait|चैतुरगढ़ महिषासुर मर्दिनी|Mahishasur Mardini, Chaiturgarh fort|82.2714,22.5103|devi,stone,1,hill|ऊंच पहाड़ी के किला म~In the fort on a high hill;;लोगन एला छत्तीसगढ़ के कश्मीर कहिथें~People call it the Kashmir of Chhattisgarh
t mahama|महामाया मंदिर, पाली|Mahamaya Mandir, Pali|82.3258,22.3787|devi,red,.6
t kaal|कालरात्रि मंदिर, पाली|Kaalratri Mandir, Pali|82.3260,22.3819|kali,red,.6
t dipesh|दीपेश्वरी मंदिर, दीपका|Dipeshwari Mandir, Dipka|82.5472,22.3514|devi,white,.6
t durga|दुर्गा मंदिर, कटघोरा|Durga Mandir, Katghora|82.5441,22.5025|devi,red,.6
t radha|राधा कृष्ण मंदिर, गेवरा|Radha Krishna Mandir, Gevra|82.5514,22.3509|krishna,white,.7
m gevra|कोइला खदान, दीपका-गेवरा|Coal mine, Dipka and Gevra|82.5314,22.3274
g pgard|पाली बगीचा|Government Garden, Pali|82.3198,22.3779
g stad|गेवरा स्टेडियम|Gevra Stadium|82.5523,22.3496
T pali|पाली|Pali|82.3254,22.3800
T dipka|दीपका|Dipka|82.5389,22.3495
T hardi|हरदीबाजार|Hardibazar|82.5486,22.3103
V तिवरता,Tiwarta,82.4899,22.3595;झाबर,Jhabar,82.5258,22.3552;लाफा,Lafa,82.2841,22.4524;चैतमा,Chaitma,82.4369,22.4420;ढेलवाडीह,Dhelwadih,82.5616,22.4574;जेंजरा,Jenjra,82.5820,22.4839;भिलाई बजार,Bhilai Bazar,82.5358,22.3466
~ chowk mdp dipka hardi`, `
@pondi|pu|पोंड़ी-उपरोड़ा-पसान|Pondi-Uproda and Pasan
b bus|पसान बस स्टैंड|Pasan Bus Stand|82.1988,22.8438|पेंड्रा,कटघोरा;कोरबा,अंबिकापुर
x morga|मोरगा चौक|Morga Chowk (spot guessed)|82.6857,22.7823
h hosp|पसान अस्पताल|Government Hospital, Pasan (spot guessed)|82.1974,22.8321
s school|सरकारी स्कूल|Government School, Pasan (spot guessed)|82.1983,22.8441
t mata|शीतला मंदिर, पसान|Sheetla Mandir, Pasan (spot guessed)|82.2010,22.8460|devi,red,.8
t shiv|शिव मंदिर, केंदई|Shiv Mandir near Kendai falls (spot guessed)|82.5945,22.7270|linga,white,.6
f kendai|केंदई झरना|Kendai Waterfall|82.59253,22.73066
l bango|हसदेव बांगो बांध|Hasdeo Bango reservoir|82.65235,22.66138
w hasdeo|हसदेव के जंगल|Hasdeo forest|82.7300,22.7800
V जटगा,Jatga,82.3736,22.6926;गुरसिया,Gursiya,82.5093,22.6653;लमना,Lamna,82.4824,22.7597;पिपरिया,Pipariya,82.3007,22.8674;गौरेला,Gaurela,82.3663,22.8923
~ bus hosp school mata`] },
{ hi: 'सारंगढ़-बिलाईगढ़ जिला', en: 'Sarangarh-Bilaigarh district', div: 2, net: 1, maps: [`
@sarangarh|sg|सारंगढ़-बिलाईगढ़|Sarangarh and Bilaigarh
x chowk|सारंगढ़ चौक|Sarangarh Chowk|83.07877,21.58778
b bus|सारंगढ़ बस स्टैंड|Sarangarh Bus Stand (spot guessed)|83.0797,21.5910|रायगढ़,सरिया;बिलाईगढ़,रइपुर
h hosp|सारंगढ़ अस्पताल|Hospital, Sarangarh|83.0797,21.5936
c cpm|आर्ट्स एंड साइंस कॉलेज|Arts and Science College, Sarangarh|83.0804,21.5988
c bcoll|बिलाईगढ़ कॉलेज|Government College, Bilaigarh|82.7214,21.6408
p giri|गिरिविलास महल|Girivilas Palace, Sarangarh|83.0771,21.5835
t samle|समलाई दाई, बिलाईगढ़|Samlai Dai Mandir, Bilaigarh|82.7232,21.6411|devi,red,.9
t kali|काली मंदिर, सारंगढ़|Kali Mandir, Sarangarh|83.0779,21.5832|kali,red,.7
t shiv|शिव मंदिर|Shiv Mandir, east of Sarangarh|83.1171,21.5939|linga,white,.7
t jagan|जगन्नाथ मंदिर, सरिया|Jagannath Mandir, Saria|83.3623,21.6419|jag,paint,.8
t ram|राम मंदिर, लेंध्रा|Ram Mandir, Lendhra|83.2944,21.4984|ram,white,.7
t gayat|गायत्री मंदिर|Gayatri Mandir, south of Bilaigarh|82.6939,21.5297|devi,white,.5
w gomar|गोमर्डा अभयारण्य|Edge of the Gomarda wildlife sanctuary|83.1199,21.4602
l kedar|केडार बांध|Kedar reservoir|82.97418,21.56467
l kinka|दक्खिन के तरिया|Reservoir near Gomarda|83.2953,21.45449
T bilai|बिलाईगढ़|Bilaigarh|82.7206,21.6377
T baram|बरमकेला|Baramkela|83.2817,21.5847
T sariya|सरिया|Sariya|83.3628,21.6399
T sarsiwa|सरसींवा|Sarsiwa|82.9312,21.6303
T bhat|भटगांव|Bhatgaon|82.8047,21.6539
V गुड़ेली,Gudeli,83.1997,21.5667;टुंड्री,Tundri,82.6641,21.6822;कोतरा,Kotra,83.2620,21.5663;रेड़ा,Reda,83.0890,21.6139;डोंगरीपाली,Dongripali,83.3150,21.4082;धनसीर,Dhansir,82.7258,21.5731;पुरगांव,Purgaon,82.6415,21.6498;पेंड्रावन,Pendrawan,82.9414,21.6517;उलखर,Ulkhar,83.0734,21.6612;कोसीर,Kosir,82.9732,21.7038;गाताडीह,Gatadih,82.9120,21.5650;गोड़ा,Goda,83.1587,21.5466;हिर्री,Hirri,83.1622,21.6621;बोंदा,Bonda,83.2925,21.6458
~ chowk giri kali hosp cpm bus`] },
{ hi: 'रायगढ़ जिला', en: 'Raigarh district', div: 2, net: 1, maps: [`
@raigarh|rg|रायगढ़-खरसिया|Raigarh and Kharsia
x satti|सत्ती गुड़ी चौक|Satti Gudi Chowk, Raigarh|83.3887,21.8974
r stn|रायगढ़ टेसन|Raigarh Station|83.3894,21.8923|rig
b bus|रायगढ़ बस स्टैंड|Raigarh Bus Stand (spot guessed)|83.3930,21.8880|खरसिया,बिलासपुर;सारंगढ़,घरघोड़ा
h hosp|किरोड़ीमल अस्पताल|Kirodimal Government Hospital, Raigarh|83.3962,21.8915
g npark|नेचर पार्क|Nature Park, Raigarh|83.3525,21.9300
c med|मेडिकल कॉलेज|Government Medical College, Raigarh|83.4269,21.8739
c kmt|कन्या कॉलेज|Government KMT Girls College, Raigarh|83.3914,21.8950
o coll|कलेक्टोरेट|Collectorate, Raigarh|83.4064,21.8928
x ghadi|घड़ी चौक|Ghadi Chowk, Raigarh|83.3897,21.8974
t gauri|गौरी शंकर मंदिर|Gauri Shankar Mandir, Raigarh|83.3964,21.8943|linga,white,1|जन्माष्टमी म इहां बड़ झांकी अउ मेला होथे~At Janmashtami there are large displays and a fair here
t budhi|बूढ़ी माई मंदिर|Budhi Mai Mandir, Raigarh|83.3866,21.8948|devi,red,.7
t ram|राम मंदिर, रायगढ़|Ram Mandir, Raigarh|83.3863,21.9001|ram,white,.6
t bagla|बगलामुखी मंदिर|Baglamukhi Mandir, Raigarh|83.3886,21.9022|devi,paint,.6
t durga|दुर्गा मंदिर|Durga Mandir, Raigarh|83.4112,21.8845|devi,red,.6
t chandra|चंद्रासिनी मंदिर|Chandrasini Mandir, near Tamnar|83.5505,22.0132|devi,red,.7
t laxmi|लक्ष्मीनारायण मंदिर, खरसिया|Laxminarayan Mandir, near Kharsia|83.0500,21.9731|vishnu,white,.7
t ghant|घंटेश्वरी मंदिर|Ghanteshwari Mandir|83.3816,21.7717|devi,red,.6
l kelo|केलो बांध|Kelo Dam|83.3942,21.9640
k singh|सिंघनपुर गुफा|Singhanpur caves with old rock paintings|83.2401,21.9879
g green|ग्रीन पार्क|Green Park, Raigarh|83.4266,21.8710
r kstn|खरसिया टेसन|Kharsia Station|83.1041,21.9920|khs
T kharsia|खरसिया|Kharsia|83.1042,21.9890
T tamnar|तमनार|Tamnar|83.4363,22.0962
T puss|पुसौर|Pussore|83.3828,21.7581
V कोंडातराई,Kondatarai,83.3829,21.8294;नौरंगपुर,Naurangpur,83.2362,21.8528;भैनापारा,Bhainapara,83.1162,21.9489;चपले,Chaple,83.1874,21.9843;लोइंग,Loing,83.4856,21.8584;गेरवानी,Gerwani,83.3599,21.9150;कुनकुनी,Kunkuni,83.1065,22.0100;बरभौना,Barbhauna,83.1451,22.0710;रेंगालपाली,Rengalpali,83.4719,21.7720;भालुमार,Bhalumar,83.3467,22.1189;तुमीडीह,Tumidih,83.3154,22.0713;समकेरा,Samkera,83.5044,22.0710;धौराभाठा,Dhaurabhatha,83.5382,22.0963;जोबी,Jobi,83.0509,22.1700;गोरपार,Gorpar,82.9904,22.1154
~ satti gauri hosp stn bus med`, `
@dharamjaigarh|dj|धरमजयगढ़-लैलूंगा|Dharamjaigarh, Lailunga and Gharghoda
x chowk|धरमजयगढ़ चौक|Dharamjaigarh Chowk|83.2089,22.4596
b bus|धरमजयगढ़ बस स्टैंड|Dharamjaigarh Bus Stand (spot guessed)|83.2095,22.4638|रायगढ़,घरघोड़ा;पत्थलगांव,लैलूंगा
h hosp|धरमजयगढ़ अस्पताल|Government Hospital, Dharamjaigarh (spot guessed)|83.2056,22.4560
c gahira|संत गहिरा गुरु कॉलेज|Government Sant Gahira Guru College, Lailunga|83.5770,22.3753
c dav|डीएवी स्कूल|DAV Public School, Dharamjaigarh|83.1886,22.4569
t ambika|अंबिका मंदिर|Ambika Mandir, Dharamjaigarh|83.1875,22.4897|devi,red,.9
t kilki|किलकिला धाम|Kilkila Dham, Shiv temple|83.4048,22.6234|linga,white,.9|मांड नदी के तीर म~On the bank of the Mand river
t banjari|बंजारी मंदिर|Banjari Mandir, near Dharamjaigarh|83.2748,22.4528|devi,red,.6
T gharg|घरघोड़ा|Gharghoda|83.3486,22.1720
T lailu|लैलूंगा|Lailunga|83.5750,22.3836
T kapu|कापू|Kapu|83.3361,22.6695
V छाल,Chhal,83.1199,22.3960;गनपतपुर,Ganpatpur,83.2840,22.4968;बैरागी,Bairagi,83.2952,22.6895;चाल्हा,Chalha,83.1785,22.6444;महराजगंज,Maharajganj,83.0460,22.2383;बंगरसुता,Bangarsuta,83.0781,22.1848;कोटरीमाल,Kotarimal,83.3851,22.2279;टटकेला,Tatkela,83.5733,22.3060;कुडेकेला,Kudekela,83.1016,22.2039;ढोलनारा,Dholnara,83.4656,22.1765;फगुरम,Faguram,83.3294,22.2533
~ chowk bus hosp dav`] },
{ hi: 'गौरेला-पेंड्रा-मरवाही जिला', en: 'Gaurela-Pendra-Marwahi', div: 2, net: 1, maps: [`
@pendra|pr|गौरेला-पेंड्रा-मरवाही|Gaurela, Pendra and Marwahi
x chowk|गौरेला चौक|Gaurela Chowk|81.9022,22.7553
r stn|पेंड्रा रोड टेसन|Pendra Road Station|81.8990,22.7558|pnd
b bus|पेंड्रा बस स्टैंड|Pendra Bus Stand (spot guessed)|81.9614,22.7729|बिलासपुर,केंदा;मरवाही,अमरकंटक
h hosp|जिला अस्पताल|District Hospital, Gaurela (spot guessed)|81.9083,22.7540
w rajmer|राजमेरगढ़|Rajmergarh hill, seen from below|81.7825,22.7094
c poly|मेढुका पॉलीटेक्निक|College, Meduka|81.9141,22.7476
c agri|कृषि संस्थान|Institute of Agriculture Science, Pendra|81.9612,22.7759
t marahi|मरही माता|Marahi Mata Mandir, Gaurela|81.9002,22.7592|devi,red,.8
t jalesh|जलेश्वर धाम|Jaleshwar Dham, near Amarkantak|81.7623,22.7351|linga,white,1|मैकल पहाड़ म, अमरकंटक तीर~In the Maikal hills near Amarkantak;;सावन म लोगन दूरिहा-दूरिहा ले आथें~In the month of Sawan people come from far away
t durga|दुर्गा मंदिर, पेंड्रा|Durga Mandir, Pendra|81.9718,22.7826|devi,red,.6
f ddhara|दुर्गा धारा झरना|Durga Dhara Waterfall|81.7620,22.7145
l malan|मलनिया बांध|Malaniya Dam|81.84694,22.71712
w keon|केंवची के जंगल|Keonchi forest|81.7834,22.6212
T pendra|पेंड्रा|Pendra|81.9602,22.7743
T marwahi|मरवाही|Marwahi|82.0572,23.0044
T kotmi|कोटमी|Kotmi|82.0693,22.8165
V खोडरी,Khodri,81.9348,22.6690;मदना,Madana,81.8993,22.7249;हर्री,Harri,81.8800,22.8300;मटियाडांड,Matiyadand,82.1027,22.8823;सेमरदर्री,Semardarri,82.1686,22.9277;बिजुरी,Bijuri,81.8049,22.6353;जोगीसार,Jogisar,82.0439,22.7347;कोमो घाट,Komo Ghat,82.0567,22.5912
~ chowk hosp stn poly pendra`] },
{ hi: 'कोंडागांव जिला', en: 'Kondagaon district', div: 3, net: 0, maps: [`
@kondagaon|kn|कोंडागांव|Kondagaon and Mardapal
x chowk|कोंडागांव चौक|Kondagaon Chowk|81.6640,19.5925
b bus|कोंडागांव बस स्टैंड|Kondagaon Bus Stand|81.6629,19.5904|जगदलपुर,नारायणपुर;केशकाल,रइपुर
h hosp|कोंडागांव अस्पताल|Hospital, Kondagaon|81.6616,19.5892
c gund|गुंडाधुर कॉलेज|Government Gundadhur PG College, Kondagaon|81.6683,19.5762
s kv|केंद्रीय विद्यालय|Kendriya Vidyalaya, Kondagaon|81.6613,19.5866
s navod|नवोदय विद्यालय|Navodaya Vidyalaya, Kondagaon|81.6676,19.5893
t shiv|शिव मंदिर, कोपाबेड़ा|Shiv Mandir, Kopabeda (spot guessed)|81.6790,19.5990|linga,white,.9|नारंगी नदी के तीर, सरगी के रूख मन के मंझ म~Among old sal trees near the Narangi river
t ram|राम मंदिर|Ram Mandir, Kondagaon|81.6639,19.5949|ram,white,.7
t shiv2|शिव मंदिर|Shiv Mandir, Kondagaon|81.6707,19.5893|linga,paint,.6
x shilp|शिल्प ग्राम|Craft village: bell metal, iron and clay (spot guessed)|81.6680,19.5830
k dhankul|धनकुल बाग|Dhankul, south of Kondagaon|81.6413,19.4684
l narangi|नारंगी नदी घाट|Narangi river bank (spot guessed)|81.6800,19.6030
V मसोरा,Masora,81.6616,19.6444;चिखलपुटी,Chikhalputi,81.6773,19.5603;चिपावंड,Chipawand,81.7831,19.6099;शामपुर,Shampur,81.7653,19.7114;बड़गई,Badgai,81.7558,19.4030;हीरापुर,Hirapur,82.0313,19.7335
~ chowk bus shiv2 gund`, `
@keshkal|ke|केशकाल-फरसगांव|Keshkal ghat and Farasgaon
x chowk|केशकाल चौक|Keshkal Chowk|81.5882,20.0844
b bus|केशकाल बस स्टैंड|Keshkal Bus Stand|81.5886,20.0841|कांकेर,रइपुर;कोंडागांव,जगदलपुर
h hosp|विश्रामपुरी अस्पताल|Community Health Centre, Vishrampuri|81.7696,20.0768
c gund|फरसगांव कॉलेज|Government College, Farasgaon|81.6391,19.8671
s sur|सुरडोंगर स्कूल|Higher Secondary School, Surdongar|81.6463,20.0740
t telin|तेलिन सती माता, केशकाल घाटी|Telin Sati Mata, Keshkal ghat|81.5862,20.1040|devi,red,.8|केशकाल घाटी के बीचोबीच, ट्रक वाला मन इहां माथा नवाथें~In the middle of the ghat road; drivers stop here to bow
t bade|दंतेश्वरी मंदिर, बड़े डोंगर|Danteshwari Mandir, Bade Dongar|81.5349,19.8072|devi,white,.9,hill|डोंगरी ऊपर, बस्तर के जुन्ना राजधानी म~On the hill, in an old capital of Bastar
t ram|राम मंदिर, बहीगांव|Ram Mandir, Bahigaon|81.4711,19.9800|ram,white,.6
w ghat|केशकाल घाटी|Keshkal ghat, the bends down to Kanker|81.5880,20.1090
w tata|टाटामारी|Tatamari viewpoint (spot guessed)|81.5745,20.0960
g stad|मिनी स्टेडियम|Mini Stadium, Farasgaon|81.6340,19.8659
T faras|फरसगांव|Farasgaon|81.6363,19.8587
T makdi|माकड़ी|Makdi|81.9053,19.7745
V सिंगनपुर,Singanpur,81.5867,20.0223;हिर्री,Hirri,81.5848,19.8298;बड़ेराजपुर,Baderajpur,81.7235,19.9622;विश्रामपुरी,Vishrampuri,81.7707,20.0780;डाभरा,Dabhara,81.4746,19.9424;बांसकोट,Banskot,81.8465,19.9979
~ chowk telin singanpur sur faras`] },
{ hi: 'नारायणपुर जिला', en: 'Narayanpur district', div: 3, net: 0, maps: [`
@narayanpur|np|नारायणपुर-अबूझमाड़|Narayanpur and Abujhmad
x chowk|नारायणपुर चौक|Narayanpur Chowk|81.2467,19.7201
b bus|नारायणपुर बस स्टैंड|Narayanpur Bus Stand (spot guessed)|81.2485,19.7222|कोंडागांव,जगदलपुर;अंतागढ़,रइपुर
h hosp|विवेकानंद आरोग्य धाम|Vivekananda Arogya Dham, Narayanpur|81.2311,19.7180
c coll|नारायणपुर कॉलेज|College of Education, Narayanpur|81.2470,19.7192
t mavli|माता मावली मंदिर|Mata Mavli Mandir, Narayanpur (spot guessed)|81.2440,19.7165|devi,red,.9|मावली मेला इहां के बड़का मेला आय, दूरिहा-दूरिहा के देव आथें~The Mavli fair is held here, and village gods are carried to it from far away
t ashram|रामकृष्ण आश्रम मंदिर|Ramakrishna Ashram temple, Narayanpur|81.2293,19.7166|vishnu,white,.6
t shiv|शिव मंदिर|Shiv Mandir, Narayanpur (spot guessed)|81.2520,19.7260|linga,white,.6
x shilp|शिल्प केंद्र|Bamboo and wood craft centre (spot guessed)|81.2380,19.7210
w abujh|अबूझमाड़ के जंगल|Forest of Abujhmad|81.0704,19.6519
T orchha|ओरछा|Orchha|81.1809,19.3641
V गढ़बेंगाल,Garh Bengal,81.2758,19.7073;कोहकामेटा,Kohkameta,81.0704,19.6519;बेनूर,Benoor,81.4290,19.6619
~ chowk bus hosp ashram`] },
{ hi: 'बस्तर जिला', en: 'Bastar district', div: 3, net: 0, maps: [`
@jagdalpur|jd|जगदलपुर|Jagdalpur and Kanger Valley
x sirha|सिरहासार चौक|Sirhasar Chowk, Jagdalpur|82.0225,19.0905
r stn|जगदलपुर टेसन|Jagdalpur Station|82.0139,19.0666|jdb
b bus|जगदलपुर बस स्टैंड|Jagdalpur Bus Stand|82.0173,19.0757|रइपुर,कोंडागांव;दंतेवाड़ा,बीजापुर
h hosp|महारानी अस्पताल|Maharani Hospital, Jagdalpur|82.0237,19.0852
o air|हवाई अड्डा, जगदलपुर|Jagdalpur Airport|82.0373,19.0768
c univ|बस्तर विश्वविद्यालय|Bastar University, Jagdalpur|81.9820,19.0988
c gec|इंजीनियरिंग कॉलेज|Government Engineering College, Jagdalpur|81.9818,19.1008
c med|मेडिकल कॉलेज, डिमरापाल|Medical College, Dimrapal|81.9482,19.0507
c poly|पॉलीटेक्निक|Government Polytechnic, Jagdalpur|82.0706,19.0655
p mahal|बस्तर महल|Bastar Palace, Jagdalpur|82.0223,19.0922
t dant|दंतेश्वरी मंदिर, जगदलपुर|Maa Danteshwari Mandir, Jagdalpur|82.0222,19.0915|devi,white,1|बस्तर दसहरा 75 दिन चलथे, अउ इहां के देवी के मान म होथे~Bastar Dussehra lasts 75 days and honours this goddess;;दसहरा के लकड़ी के रथ ला लोगन हाथ ले खींचथें~People pull the great wooden chariot by hand
t jagan|जगन्नाथ मंदिर|Jagannath Mandir, Jagdalpur|82.0233,19.0906|jag,paint,.8|इहां गोंचा तिहार म बांस के तुपकी चलाथें~At the Goncha festival people play with bamboo tubes called tupki
t balaji|बालाजी मंदिर|Balaji Mandir, Jagdalpur|82.0102,19.0908|vishnu,paint,.8
t laxmi|लक्ष्मीनारायण मंदिर|Laxminarayan Mandir, Jagdalpur|82.0239,19.0993|vishnu,white,.6
t hing|हिंगलाजिन मंदिर|Hinglajin Mandir, Jagdalpur|82.0247,19.0805|devi,red,.6
t bhang|भंगाराम शिव मंदिर|Bhangaram Shiv Mandir, Jagdalpur|82.0310,19.0884|linga,white,.6
t hanu|राम हनुमान मंदिर|Ram and Hanuman Mandir, Jagdalpur|82.0170,19.0705|ram,red,.5
t krish|कृष्ण मंदिर, आसना|Krishna Mandir, Asna|82.0241,19.1179|krishna,white,.7
l dalpat|दलपत सागर|Dalpat Sagar, the great lake of Jagdalpur|82.01191,19.09894
l ganga|गंगामुंडा तरिया|Gangamunda Talab, Jagdalpur|82.01267,19.07536
f tirath|तीरथगढ़ झरना|Tirathgarh Falls|81.86497,18.91482
f kdhara|कांगेर धारा|Kanger Dhara|81.92298,18.87542
k kutum|कुटुमसर गुफा|Kutumsar Cave|81.9341,18.8715
w kanger|कांगेर घाटी|Kanger Valley National Park|81.8895,18.9187
l kosar|कोसारटेडा बांध|Kosarteda reservoir|81.85784,19.48487
g stad|इंदिरा स्टेडियम|Indira Stadium, Jagdalpur|82.0177,19.0797
x sanjay|संजय बजार|Sanjay Market, Jagdalpur|82.0198,19.0878
T bastar|बस्तर|Bastar|81.9340,19.2050
T bhanp|भानपुरी|Bhanpuri|81.8352,19.3289
T bakaw|बकावंड|Bakawand|82.0971,19.2771
T darbha|दरभा|Darbha|81.8720,18.9139
V उपनपाल,Upanpal,81.8880,19.2268;बालेंगा,Balenga,81.8971,19.2541;आड़ावाल,Adawal,82.0647,19.0680;तारापुर,Tarapur,82.1581,19.1677;नेगानार,Neganar,81.9071,18.9429;तेलीमारेंगा,Telimarenga,81.9266,19.0299;कुम्हरावंड,Kumhrawand,81.9772,19.0859;बेलर,Belar,81.8152,19.1335;नगरनार,Nagarnar,82.1600,19.0850;तोकापाल,Tokapal,81.8784,19.0071
~ sirha sanjay bus gec univ`, `
@chitrakot|ck|चित्रकोट-लोहंडीगुड़ा|Chitrakote Falls and Lohandiguda
f chitra|चित्रकोट झरना|Chitrakote Falls on the Indravati|81.69927,19.20539
b bus|लोहंडीगुड़ा बस स्टैंड|Lohandiguda Bus Stand (spot guessed)|81.7570,19.1710|जगदलपुर,बस्तर;बारसूर,दंतेवाड़ा
r stn|दिलमिली टेसन|Dilmili Station|81.7375,18.9881|dlml
h hosp|लोहंडीगुड़ा अस्पताल|Hospital, Lohandiguda (spot guessed)|81.7600,19.1735
s school|लोहंडीगुड़ा स्कूल|School, Lohandiguda (spot guessed)|81.7615,19.1700
t naray|विष्णु मंदिर, नारायणपाल|Vishnu Temple, Narayanpal|81.7403,19.1997|vishnu,stone,1,stone|1111 ईस्वी म रानी मुमुंडा देवी बनवाय रिहिस~Queen Mumunda Devi had it built in the year 1111;;छिंदक नाग राजा मन के जमाना के~From the time of the Chhindak Nag kings
t shiv|शिव मंदिर, चित्रकोट|Shiv Mandir beside the Chitrakote Falls (spot guessed)|81.6965,19.2045|linga,white,.7|झरना के तीर म~Beside the falls
f tamda|तामड़ा घूमर|Tamda Ghumar Waterfall (spot guessed)|81.6480,19.1760
T lohan|लोहंडीगुड़ा|Lohandiguda|81.7589,19.1723
r kkl|काकलूर टेसन|Kaklur Station|81.6202,18.8831|kklr
V मारडूम,Mardum,81.6184,19.1449;इरिकपाल,Irikpal,81.7331,19.2076;कुम्हार साड़रा,Kumhar Sadra,81.6862,18.9210;सिलकझोड़ी,Silakjhori,81.6720,18.9790
~ chitra naray lohan bus`] },
{ hi: 'दंतेवाड़ा जिला', en: 'Dantewada district', div: 3, net: 0, maps: [`
@dantewada|dw|दंतेवाड़ा-बारसूर|Dantewada, Barsur and Bailadila
x chowk|दंतेवाड़ा चौक|Dantewada Chowk|81.3478,18.8990
r stn|दंतेवाड़ा टेसन|Dantewara Station|81.3558,18.9081|dntw
b bus|दंतेवाड़ा बस स्टैंड|New Bus Stand, Dantewada|81.3477,18.8898|जगदलपुर,गीदम;किरंदुल,बचेली
h hosp|जिला अस्पताल|District Hospital, Dantewada|81.3506,18.8932
w baila|बैलाडीला पहाड़|Bailadila Range, over 1,200 m high|81.2310,18.6150
c karma|कन्या कॉलेज|Government Girls College, Dantewada|81.3482,18.9020
c poly|पॉलीटेक्निक|Polytechnic, near Gidam|81.4267,18.9729
s kv|केंद्रीय विद्यालय|Kendriya Vidyalaya, Dantewada|81.3433,18.9299
o coll|कलेक्टोरेट|Collectorate, Dantewada|81.3435,18.9096
t dant|दंतेश्वरी मंदिर, दंतेवाड़ा|Danteshwari Mandir, Dantewada|81.3451,18.8966|devi,stone,1,stone|शंखिनी अउ डंकिनी नदी के संगम म~Where the Shankhini and Dankini rivers meet;;लोगन एला शक्तिपीठ मानथें, माता सती के दांत इहां गिरे रिहिस~People hold it to be a Shakti Peeth, where a tooth of Mata Sati fell;;लकड़ी के खंभा वाला मंडप~A hall with carved wooden pillars
t ganesh|गणेश मंदिर, बारसूर|Twin Ganesh, Barsur|81.3738,19.1340|ganesh,stone,.7,ruin|एके पथरा ले बने दू बड़का गणेश~Two large Ganesh figures, each carved from one stone
t mama|मामा भांजा मंदिर, बारसूर|Mama Bhanja Temple, Barsur|81.3730,19.1382|linga,stone,.9,pil|कहिथें के मामा अउ भांजा एक दिन म बनाइन~People say an uncle and his nephew built it in one day
t battis|बत्तीसा मंदिर, बारसूर|Battisa Temple, Barsur|81.3822,19.1349|linga,stone,.8,stone|बत्तीस पथरा खंभा, दू गर्भगृह~Thirty-two stone pillars and two shrines
t dhol|ढोलकल गणेश|Dholkal Ganesh, on the hill (foot of the climb guessed)|81.2560,18.9230|ganesh,stone,.6,hill|असल म गणेश खुला अगास तरी पथरा ऊपर बइठे हे, मंदिर इहां कल्पना हे~In reality Ganesh sits on a bare rock under the open sky; the temple here is imagined;;ढोलक जइसन पहाड़ी, तेकर सेती ढोलकल~The peak is shaped like a drum, a dholak
t bhair|भैरव बाबा मंदिर|Bhairav Baba Mandir, Dantewada|81.3412,18.9005|linga,red,.5
t gayat|गायत्री मंदिर|Gayatri Mandir, Dantewada|81.3490,18.8950|devi,white,.5
t narma|नर्मदेश्वर महादेव|Narmadeshwar Mahadev, near Faraspal|81.2758,18.9304|linga,white,.6
t pirta|पिरता माता, कुम्हाररास|Pirta Mata Mandir, Kumharras|81.3470,18.8523|devi,red,.6
t sona|सोनादाई मंदिर, बारसूर|Sonadai Mandir, Barsur|81.3821,19.1300|devi,red,.5
t ragh|राघव मंदिर, किरंदुल|Raghav Mandir, Kirandul|81.2516,18.6336|ram,white,.7
l budha|बूढ़ा तरिया, बारसूर|Budha Talab, Barsur|81.38386,19.13856
m loha|लोहा खदान, बैलाडीला|Iron ore mine, Bailadila|81.2280,18.6900|iron
g park|अंबेडकर पार्क|Park, Bacheli|81.2514,18.7067
g mill|मिलेनियम पार्क|Millennium Park, Kirandul|81.2603,18.6303
r gstn|गीदम टेसन|Gidam Station|81.4119,18.9367|gdam
r bstn|बचेली टेसन|Bacheli Station|81.2387,18.7039|bchl
r kstn|किरंदुल टेसन|Kirandul Station|81.2599,18.6389|krdl
T gidam|गीदम|Gidam|81.3995,18.9745
T barsur|बारसूर|Barsur|81.3865,19.1355
T bach|बचेली|Bacheli|81.2492,18.7028
T kiran|किरंदुल|Kirandul|81.2535,18.6350
T naku|नकुलनार|Nakulnar|81.4095,18.7292
V फरसपाल,Faraspal,81.2820,18.9322;तुमनार,Tumnar,81.2624,19.0302;भांसी,Bhansi,81.2746,18.7843;धुरली,Dhurli,81.3007,18.7662;गमावाड़ा,Gamawada,81.3316,18.8196;चितालंका,Chitalanka,81.3443,18.9108;पोंदुम,Pondum,81.4133,18.8850;कटेकल्याण,Katekalyan,81.6229,18.7982;मैलावाड़ा,Mailawada,81.4483,18.6949;पालनार,Palnar,81.3488,18.6849
~ chowk bus stn karma gidam`] },
{ hi: 'बीजापुर जिला', en: 'Bijapur district', div: 3, net: 0, maps: [`
@bijapur|bj|बीजापुर-भैरमगढ़|Bijapur and Bhairamgarh
x chowk|बीजापुर चौक|Bijapur Chowk|80.8149,18.7976
b bus|बीजापुर बस स्टैंड|Bijapur Bus Stand (spot guessed)|80.8172,18.7939|दंतेवाड़ा,जगदलपुर;भोपालपट्टनम,आवापल्ली
h hosp|जिला अस्पताल|District Hospital, Bijapur|80.8125,18.7954
s kv|केंद्रीय विद्यालय|Kendriya Vidyalaya, Bijapur|80.7941,18.8216
t bhair|भैरमबाबा मंदिर, भैरमगढ़|Bhairambaba Mandir, Bhairamgarh|81.0577,18.9953|linga,stone,.9,stone|पथरा म खुदे जुन्ना भैरव बाबा~Old Bhairav Baba carved in the rock
t durga|दुर्गा मंदिर, भैरमगढ़|Durga Mandir, Bhairamgarh|81.0580,19.0059|devi,red,.7
t shiv|शिव मंदिर, बीजापुर|Shiv Mandir, Bijapur (spot guessed)|80.82023,18.79143|linga,white,.6
l mahad|महादेव तरिया|Mahadev Talab, Bijapur|80.81967,18.79155
w bws|भैरमगढ़ अभयारण्य|Edge of the Bhairamgarh wildlife sanctuary|80.9276,19.0426
T bhairam|भैरमगढ़|Bhairamgarh|81.0584,19.0062
V नैमेड़,Naimed,80.8391,18.9038;कुटरू,Kutru,80.7904,19.0932;चेरपाल,Cherpal,80.9503,18.7687;तोयनार,Toynar,80.7342,18.9181;दरभा,Darbha Bijapur,80.8602,19.0669
~ chowk hosp kv bus`, `
@awapalli|aw|आवापल्ली|Awapalli and its waterfalls
x chowk|आवापल्ली चौक|Awapalli Chowk|80.7659,18.5846
b bus|आवापल्ली बस स्टैंड|Awapalli Bus Stand (spot guessed)|80.7676,18.5820|बीजापुर,भोपालपट्टनम;उसूर,चेरामंगी
h hosp|आवापल्ली अस्पताल|Hospital, Awapalli (spot guessed)|80.7690,18.5865
s school|आवापल्ली स्कूल|School, Awapalli (spot guessed)|80.7640,18.5870
t mata|शीतला मंदिर, आवापल्ली|Sheetla Mandir, Awapalli (spot guessed)|80.7720,18.5800|devi,red,.8
f neelam|नीलम सरई झरना|Neelam Sarai Waterfall|80.8600,18.4556
f nambi|नंबी झरना|Nambi Waterfall (spot guessed)|80.7700,18.4000
V पुसबाका,Pusbaka,80.9029,18.4865
~ chowk bus hosp school`, `
@bhopalpatnam|bo|भोपालपट्टनम-मद्देड़|Bhopalpatnam and the Indravati reserve
x chowk|भोपालपट्टनम चौक|Bhopalpatnam Chowk|80.3836,18.8632
b bus|भोपालपट्टनम बस स्टैंड|Bhopalpatnam Bus Stand|80.3833,18.8608|बीजापुर,जगदलपुर;तिमेड़,मद्देड़
h hosp|भोपालपट्टनम अस्पताल|Hospital, Bhopalpatnam (spot guessed)|80.3872,18.8613
s school|भोपालपट्टनम स्कूल|School, Bhopalpatnam (spot guessed)|80.3805,18.8640
t bhadra|भद्रकाली मंदिर|Bhadrakali Mandir (spot guessed)|80.3157,18.7112|kali,red,.9|इंद्रावती अउ गोदावरी के संगम तीर, बसंत पंचमी म मेला~Near the meeting of the Indravati and the Godavari, with a fair at Basant Panchami
t sakal|सकल नारायण मंदिर|Sakal Narayan cave temple (spot guessed)|80.4350,18.8480|krishna,stone,.8,hill|असल म पहाड़ी के गुफा म श्री कृष्ण~In reality Shri Krishna stands in a cave of the hill
l indra|इंद्रावती घाट, तिमेड़|Indravati river bank, Timed|80.3511,18.8513
w itr|इंद्रावती बाघ अभयारण्य|Edge of the Indravati Tiger Reserve|80.4716,19.1128
T madded|मद्देड़|Madded|80.5346,18.7763
V संगमपल्ली,Sangampalli,80.5587,18.7697;फरसेगढ़,Farsegarh,80.6644,19.0430;कोत्तूरु,Kotturu,80.3667,18.6167;अदपल्ली,Adapalli,80.4481,19.1550
~ chowk bus hosp madded`] },
{ hi: 'सुकमा जिला', en: 'Sukma district', div: 3, net: 0, maps: [`
@sukma|su|सुकमा-छिंदगढ़|Sukma and Chhindgarh
x chowk|सुकमा चौक|Sukma Chowk|81.6590,18.3950
b bus|सुकमा बस स्टैंड|Sukma Bus Stand|81.6593,18.3926|जगदलपुर,दंतेवाड़ा;दोरनापाल,कोंटा
h hosp|जिला अस्पताल|District Hospital, Sukma|81.6813,18.3886
c nurs|नर्सिंग कॉलेज|Government Nursing College, Sukma|81.6571,18.3935
c iti|आईटीआई सुकमा|ITI, Sukma|81.6819,18.3856
o coll|कलेक्टोरेट|Collectorate, Sukma|81.6835,18.3890
t chit|चिटमिटिन माता, रामाराम|Chitmitin Mata Mandir, Ramaram (spot guessed)|81.6350,18.3300|devi,red,.9|कहिथें के श्री राम इहां भुइयां के पूजा करिन~People say Shri Ram worshipped the earth here;;हर बछर बड़का मेला~A large fair every year
t durga|दुर्गा मंदिर|Durga Mandir, north of Sukma|81.6827,18.4516|devi,white,.7
t ashram|शिव मंदिर, सुकमा|Shiv Mandir, Sukma (spot guessed)|81.6530,18.3870|linga,white,.6
f durma|दुरमा झरना|Durma Falls|81.69751,18.54308
l tungal|तुंगल बांध|Tungal Dam (spot guessed)|81.6480,18.4080
g stad|मिनी स्टेडियम|Mini Stadium, Sukma|81.6572,18.3905
x bazar|हफ्ता बजार ठउर|Market ground, Sukma|81.6604,18.3867
T chhind|छिंदगढ़|Chhindgarh|81.7538,18.5232
T tong|तोंगपाल|Tongpal|81.8101,18.7335
V गादीरास,Gadiras,81.5432,18.4899;केरलापाल,Kerlapal,81.5537,18.2885;पटनमपारा,Patnampara,81.6553,18.3995
~ chowk bus bazar hosp`, `
@konta|ko|कोंटा-दोरनापाल|Konta and Dornapal on the Sabari
x chowk|कोंटा चौक|Konta Chowk|81.3830,17.8110
b bus|कोंटा बस स्टैंड|Konta Bus Stand|81.3815,17.8096|सुकमा,जगदलपुर;दोरनापाल,सबरी घाट
h hosp|दोरनापाल अस्पताल|Hospital, Dornapal|81.5021,18.1569
s navod|नवोदय विद्यालय|Navodaya Vidyalaya, near Dornapal|81.4965,18.1191
t ram|राम मंदिर, इंजरम|Ram Mandir, Injaram (spot guessed)|81.4150,17.8750|ram,stone,.9,ruin|कहिथें के श्री राम वनवास म इहां ले निकलिन~People say Shri Ram passed here during his exile
t mata|शीतला मंदिर, दोरनापाल|Sheetla Mandir, Dornapal (spot guessed)|81.5070,18.1590|devi,red,.6
l sabari|सबरी नदी घाट, कोंटा|Sabari river bank, Konta (spot guessed)|81.3860,17.8050
T dorna|दोरनापाल|Dornapal|81.5085,18.1542
V दुब्बाटोटा,Dubbatota,81.4988,18.2048;पोलमपल्ली,Polampalli,81.3916,18.1908
~ dorna hosp mata navod`] },
{ hi: 'सरगुजा जिला', en: 'Surguja district', div: 4, net: 1, maps: [`
@ambikapur|am|अंबिकापुर-उदयपुर|Ambikapur, Lakhanpur and Udaipur
x ghadi|घड़ी चौक|Ghadi Chowk, Ambikapur (spot guessed)|83.19329,23.12271
b bus|अंबिकापुर बस स्टैंड|Ambikapur Bus Stand (spot guessed)|83.1845,23.1245|रइपुर,बिलासपुर;मैनपाट,जशपुर
h hosp|जिला अस्पताल|District Hospital, Ambikapur|83.1932,23.1100
o air|हवाई अड्डा, अंबिकापुर|Ambikapur Airport|83.1989,22.9876
c med|मेडिकल कॉलेज|Government Medical College, Ambikapur|83.1898,23.1042
c univ|संत गहिरा गुरु विश्वविद्यालय|Sant Gahira Guru University, Ambikapur|83.1928,23.1123
c pg|पीजी कॉलेज|Government PG College, Ambikapur (spot guessed)|83.1788,23.1332
s multi|मल्टीपरपज स्कूल|Multipurpose Higher Secondary School, Ambikapur|83.1996,23.1271
t mahama|महामाया मंदिर, अंबिकापुर|Mahamaya Mandir, Ambikapur (spot guessed)|83.2085,23.1310|devi,red,1,bilai|सरगुजा राजघराना के कुलदेवी~The goddess of the old rulers of Surguja;;अंबिकापुर के नांव माता अंबिका ले परिस~Ambikapur is named after the goddess Ambika
t samla|समलाया मंदिर|Maa Samlaya Mandir, Ambikapur|83.2025,23.1210|devi,paint,.7
t shiv|शिव मंदिर, देवगढ़|Shiv temple, Devgarh (spot guessed)|83.0480,22.8990|linga,stone,.9,ruin|रेण नदी के तीर म जुन्ना मंदिर मन के खंडहर~Ruins of old temples on the bank of the Rihand
t ram|राम मंदिर, रामगढ़|Ram Mandir, Ramgarh hill (spot guessed)|82.9150,22.8930|ram,stone,.7,hill|कहिथें के श्री राम वनवास म इहां रुकिन~People say Shri Ram stayed here during his exile
k sita|सीताबेंगरा गुफा|Sitabengra cave, an old rock theatre, Ramgarh (spot guessed)|82.9230,22.8990
l ghung|घुनघुट्टा बांध|Ghunghutta Dam|83.22096,23.0277
g gandhi|गांधी स्टेडियम|Gandhi Stadium, Ambikapur|83.1882,23.1296
g kala|कला केंद्र|Kala Kendra park, Ambikapur|83.1879,23.1269
T lakhan|लखनपुर|Lakhanpur|83.0445,22.9805
T udai|उदयपुर|Udaipur|82.9440,22.9095
V साकालो,Sakalo,83.2380,23.1755;सरगवां,Sargawan,83.1911,23.1484;बिशुनपुर,Bishunpur,83.1659,23.1206;पर्सापाली,Parsapali,83.2138,23.1009;कांठी,Kanthi,83.2100,23.0723;सिंगीटाना,Singitana,83.0995,23.0542;जमडीह,Jamdih,82.9377,23.0351;गुमगा,Gumga,82.8372,22.8828;रुखपुर,Rukhpur,83.2316,23.2067
~ ghadi bus multi gandhi pg`, `
@mainpat|mp|मैनपाट-सीतापुर|Mainpat and Sitapur
x kamlesh|कमलेश्वरपुर|Kamleshwarpur, Mainpat|83.2902,22.8289
b bus|सीतापुर बस स्टैंड|Sitapur Bus Stand (spot guessed)|83.4950,22.7800|अंबिकापुर,मैनपाट;पत्थलगांव,रायगढ़
h hosp|सीतापुर अस्पताल|Hospital, Sitapur (spot guessed)|83.4935,22.7815
s indira|इंदिरा स्कूल, सीतापुर|Indira Gandhi Memorial Higher Secondary School, Sitapur|83.4946,22.7836
t mangrel|मंगरैलगढ़ देवी|Mangrelgarh Devi Mandir, near Sitapur|83.5241,22.8017|devi,red,.9
t shiv|शिव मंदिर, सीतापुर|Shiv Mandir, Sitapur (spot guessed)|83.4975,22.7780|linga,white,.6
x math|बौद्ध मठ, मैनपाट|Buddhist monastery of the Tibetan settlers, Mainpat (spot guessed)|83.2960,22.8230
f tiger|टाइगर प्वाइंट झरना|Tiger Point Waterfall, Mainpat|83.3135,22.8234
l ulta|उल्टा पानी|Ulta Pani, water that seems to flow uphill (spot guessed)|83.3450,22.7900
w mehta|मेहता प्वाइंट|Mehta Point, Mainpat (spot guessed)|83.2750,22.8400
T sitapur|सीतापुर|Sitapur|83.4951,22.7785
T batauli|बतौली|Batauli|83.4204,22.9694
T lundra|लुंड्रा|Lundra|83.4074,23.1239
V धौरपुर,Dhaurpur,83.4371,23.1982;मंगारी,Mangari,83.4582,22.9064;गुतुरमा,Guturma,83.4700,22.6798;राधापुर,Radhapur,83.4776,22.7406;उदुमकेला,Udumkela,83.4122,22.8524;कुंजारा,Kunjara,83.4700,23.0207;पंडरिया,Pandaria,83.3623,23.0327;डुमरडीह,Dumardih,83.5070,23.1666
~ sitapur bus indira shiv`] },
{ hi: 'सूरजपुर जिला', en: 'Surajpur district', div: 4, net: 1, maps: [`
@surajpur|sj|सूरजपुर-बिश्रामपुर|Surajpur and Bishrampur
x chowk|सूरजपुर चौक|Surajpur Chowk|82.8682,23.2139
b bus|बिश्रामपुर बस स्टैंड|Bishrampur Bus Stand|82.9674,23.1853|अंबिकापुर,बैकुंठपुर;सूरजपुर,प्रतापपुर
r stn|सूरजपुर रोड टेसन|Surajpur Road Station|82.8805,23.2895|srjr
h hosp|जिला अस्पताल|District Hospital, Surajpur|82.8804,23.2098
s gov|गोविंद स्कूल|Saraswati Shishu Mandir school, Surajpur|82.8342,23.2161
s gurukul|गुरुकुल स्कूल|Gurukul Higher Secondary School, Bishrampur|82.9692,23.1790
t kudar|कुदरगढ़ी माता|Kudargarhi Mata, Kudargarh|82.8447,23.3831|devi,red,1,hill|पहाड़ी के चोटी म, चइत नवरात म बड़का मेला~On top of the hill, with a great fair in the Navratri of Chait
t mahama|महामाया मंदिर, सूरजपुर|Mahamaya Mandir, Surajpur|82.8586,23.1845|devi,white,.8
t shyam|श्याम मंदिर|Shree Shyam Mandir, Surajpur|82.8684,23.2096|krishna,paint,.6
t panch|पंचमुखी हनुमान मंदिर|Panchmukhi Hanuman Mandir, Bishrampur|82.9663,23.1830|ram,red,.6
t gayat|गायत्री मंदिर, सलका|Gayatri Mandir, Salka|82.9346,23.3715|devi,white,.6
t mahak|महाकाल भैरव मंदिर|Mahakal Bhairav Mandir, Bhaiyathan|82.8519,23.3962|linga,red,.7
t jamdi|जुन्ना शिव मंदिर, जमड़ी|Old Shiv temple, Jamdi|82.8333,23.3935|linga,stone,.7,ruin
t saras|सारासोर|Sarasor temple on the Mahan river (spot guessed)|83.0200,23.3700|ram,stone,.7|महान नदी के मंझ म~On a rock in the Mahan river
l kena|केनापारा|Kenapara, a lake with boats in an old coal mine|83.0142,23.1614
f bagdher|बघधेर झरना|Bagdher Falls, near Premnagar|82.6963,22.9935
g ekta|एकता स्टेडियम|Ekta Stadium, Bishrampur|82.9629,23.1899
r bstn|बिश्रामपुर टेसन|Bishrampur Station|82.9825,23.1792|bspr
r astn|अंबिकापुर टेसन|Ambikapur Station|83.1440,23.1368|abkp
T bish|बिश्रामपुर|Bishrampur|82.9688,23.1870
T prem|प्रेमनगर|Premnagar|82.7000,22.9625
T raman|रामानुजनगर|Ramanujnagar|82.7193,23.1482
T bhaiya|भैयाथान|Bhaiyathan|82.8500,23.3925
V पचिरा,Pachira,82.9165,23.1987;जयनगर,Jainagar,82.9928,23.1708;लटोरी,Latori,83.1026,23.2214;कर्रवां,Karwan,83.0642,23.2375;पत्रापारा,Patrapara,82.8409,23.2389;देवनगर,Deonagar,82.7806,23.2254;तेजपुर,Tejpur,82.7053,23.2353;सोनपुर,Sonpur,82.7832,23.3082;बंजा,Banja,82.8072,23.3272;बड़सरा,Badsara,82.7667,23.3513;भटगांव,Bhatgaon,82.9997,23.3567;उमेश्वरपुर,Umeshwarpur,82.7962,23.0243;श्रीनगर,Shrinagar,82.7300,23.1589;जरही,Jarhi,83.0360,23.3656
~ chowk shyam hosp gov mahama`, `
@pratappur|pp|प्रतापपुर-ओड़गी|Pratappur and Odgi
x chowk|प्रतापपुर चौक|Pratappur Chowk|83.2097,23.4851
b bus|प्रतापपुर बस स्टैंड|Pratappur Bus Stand (spot guessed)|83.2110,23.4827|अंबिकापुर,सूरजपुर;वाड्रफनगर,बनारस
h hosp|प्रतापपुर अस्पताल|Hospital, Pratappur (spot guessed)|83.2080,23.4815
c kalidas|कालिदास कॉलेज|Kalidas College, Pratappur|83.2156,23.4861
c odgi|ओड़गी कॉलेज|Government College, Odgi|82.8047,23.4781
t shivpur|शिव मंदिर, शिवपुर|Shivpur Shiv temple|83.2569,23.4759|linga,white,1|पहाड़ी ले आवत पानी बारो महीना शिवलिंग ऊपर गिरथे~Water from the hill falls on the Shivling all year
t mahama|महामाया मंदिर, प्रतापपुर|Mahamaya Mandir, Pratappur|83.2075,23.4875|devi,red,.8
t krish|कृष्ण मंदिर|Krishna Mandir, Pratappur|83.2088,23.4895|krishna,white,.6
t shakti|शिव शक्ति मंदिर|Shiv Shakti Mandir, north of Pratappur|83.1445,23.6647|linga,paint,.6
f rakas|रकसगंडा झरना|Rakasganda Waterfall on the Rihand|82.7391,23.8850
f jhar|झरना|Waterfall west of Pratappur|83.0361,23.4675
w tamor|तमोर पिंगला अभयारण्य|Tamor Pingla wildlife sanctuary|83.0406,23.7079
T odgi|ओड़गी|Odgi|82.8055,23.4795
V मायापुर,Mayapur,83.1885,23.5258;पोंडी,Pondi,83.1198,23.4694;गोवर्धनपुर,Govardhanpur,83.1906,23.6560;रमकोला,Ramkola,82.9844,23.6614;खैराडीह,Khairadih,83.3093,23.5053;नवाडीह,Nawadih,83.1439,23.5757;मोहरसोप,Moharsop,82.6941,23.7083;बिहारपुर,Biharpur,82.6912,23.8608
~ chowk bus krish kalidas`] },
{ hi: 'कोरिया जिला', en: 'Koriya district', div: 4, net: 1, maps: [`
@baikunthpur|bk|बैकुंठपुर-सोनहत|Baikunthpur and Sonhat
x chowk|बैकुंठपुर चौक|Baikunthpur Chowk|82.5600,23.2649
r stn|बैकुंठपुर रोड टेसन|Baikunthpur Road Station|82.5293,23.3168|bkpr
b bus|बैकुंठपुर बस स्टैंड|Baikunthpur Bus Stand (spot guessed)|82.5590,23.2675|मनेंद्रगढ़,चिरमिरी;सूरजपुर,अंबिकापुर
h hosp|जिला अस्पताल|District Hospital, Baikunthpur|82.5647,23.2600
c girls|कन्या पीजी कॉलेज|Girls PG College, Baikunthpur|82.5539,23.2758
c sonc|नवीन कॉलेज, सोनहत|Government Naveen College, Sonhat|82.5265,23.4837
p mahal|कोरिया महल|Korea Palace, Baikunthpur|82.55974,23.25948
t jagan|जगन्नाथ मंदिर, चिरमिरी|Jagannath Mandir, Podi, Chirmiri|82.3432,23.2331|jag,stone,.9,pil|पुरी के मंदिर जइसन बनाय हे~Built after the temple of Puri
t prem|प्रेमाबाग शिव मंदिर|Premabag Shiv Mandir, Baikunthpur|82.5689,23.2627|linga,white,1
t hanu|हनुमान मंदिर|Hanuman Mandir, Baikunthpur|82.5605,23.2622|ram,red,.5
t hanu2|हनुमान मंदिर, चरचा|Hanuman Mandir, Churcha|82.5293,23.3311|ram,red,.6
f gaur|गौरघाट झरना|Gaurghat Waterfall, near Sonhat|82.5272,23.4696
l jhumka|झुमका बांध|Jhumka Dam, Baikunthpur (spot guessed)|82.5420,23.2560
w guru|गुरु घासीदास राष्ट्रीय उद्यान|Guru Ghasidas National Park, Ramgarh gate|82.4232,23.6661
r kstn|कटोरा टेसन|Katora Station|82.6806,23.3078|ktra
T sonhat|सोनहत|Sonhat|82.5180,23.4790
T patna|पटना|Patna, Koriya|82.6680,23.3035
V नगर,Nagar,82.4539,23.3133;कुड़ेली,Kudeli,82.6747,23.2392;तेजपुर,Tejpur,82.6582,23.2193;रनई,Ranai,82.7014,23.2804;कटगोड़ी,Katgodi,82.5296,23.3757;सारा,Sara,82.4427,23.2607;मोदीपारा,Modipara,82.5622,23.2138;रजौली,Rajauli,82.4543,23.4646;अकलासरई,Aklasarai,82.3915,23.4363;भैंसवार,Bhaiswar,82.4751,23.4661
~ chowk mahal hosp prem`] },
{ hi: 'मनेंद्रगढ़-चिरमिरी-भरतपुर जिला', en: 'Manendragarh-Chirmiri-Bharatpur', div: 4, net: 1, maps: [`
@manendragarh|mg|मनेंद्रगढ़-चिरमिरी|Manendragarh and Chirmiri
x chowk|मनेंद्रगढ़ चौक|Manendragarh Chowk|82.2036,23.2167
r stn|मनेंद्रगढ़ टेसन|Manendragarh Station|82.1978,23.2195|mdgr
b bus|मनेंद्रगढ़ बस स्टैंड|Manendragarh Bus Stand (spot guessed)|82.2075,23.2170|चिरमिरी,बैकुंठपुर;जनकपुर,अनूपपुर
h hosp|मनेंद्रगढ़ अस्पताल|Hospital, Manendragarh (spot guessed)|82.2020,23.2130
c vive|विवेकानंद पीजी कॉलेज|Government Vivekanand PG College, Manendragarh|82.1993,23.2056
c lahiri|लाहिड़ी पीजी कॉलेज|Government Lahiri PG College, Chirmiri|82.3523,23.1785
t siddh|सिद्ध बाबा धाम|Siddh Baba Dham, on the hill (spot guessed)|82.2230,23.2350|linga,white,.9,hill|मनेंद्रगढ़ तीर पहाड़ी म, चारों मुड़ा जंगल~On a hill beside Manendragarh, with forest all round
t kali|काली मंदिर, चिरमिरी|Kali Mata Mandir, Chirmiri|82.3530,23.1881|kali,red,.7
t kali2|काली मंदिर, मनेंद्रगढ़|Kali Mandir, Manendragarh|82.1991,23.2155|kali,red,.6
t ram|राम मंदिर|Ram Mandir, Manendragarh|82.2022,23.2185|ram,white,.6
t gorakh|गोरखनाथ मंदिर|Gorakhnath Mandir, Chirmiri|82.3626,23.1654|linga,paint,.6
t shiv|शिव मंदिर|Shiv Mandir, east of Manendragarh|82.2461,23.2697|linga,white,.6
f amrit|अमृतधारा झरना|Amritdhara Waterfall on the Hasdeo|82.3219,23.3328
k fossil|फॉसिल पार्क|Marine fossil park, Manendragarh (spot guessed)|82.2170,23.2080
m khadan|कोइला खदान, चिरमिरी|Coal mine, Chirmiri|82.3392,23.1737
g stad|गांधी स्टेडियम|Gandhi Stadium, Chirmiri|82.3458,23.1858
r cstn|चिरमिरी टेसन|Chirmiri Station|82.3498,23.1898|chrm
r bstn|बोरीडांड़ जंक्शन|Boridand Junction|82.1779,23.2673|brnd
T chir|चिरमिरी|Chirmiri|82.3532,23.1935
T khadg|खड़गवां|Khadgawan|82.3843,23.1016
T kelhari|केल्हारी|Kelhari|82.0475,23.4122
V नागपुर,Nagpur,82.3520,23.2905;नई लेदरी,Nai Ledri,82.1945,23.1768;खोंगापानी,Khongapani,82.1594,23.1976;चैनपुर,Chainpur,82.2155,23.2264;कुरासिया,Kurasia,82.3654,23.1702;बरतुंगा,Bartunga,82.3327,23.1649;बंजारीडांड़,Banjaridand,82.4486,23.1833;चिरमी,Chirmi,82.5478,23.1083;दुगला,Dugla,82.0758,23.4186;बिहारपुर,Biharpur,82.2944,23.3940
~ chowk ram hosp vive kali2`, `
@janakpur|jk|जनकपुर-भरतपुर|Janakpur and Bharatpur
x chowk|जनकपुर चौक|Janakpur Chowk|81.7916,23.7156
b bus|जनकपुर बस स्टैंड|Janakpur Bus Stand (spot guessed)|81.7907,23.7185|मनेंद्रगढ़,बैकुंठपुर;शहडोल,सीधी
h hosp|जनकपुर अस्पताल|Hospital, Janakpur (spot guessed)|81.7935,23.7135
s saras|सरस्वती स्कूल|Saraswati Shishu Mandir school, Janakpur|81.7894,23.7158
s madi|माड़ीसरई स्कूल|Higher Secondary School, Madisarai|81.6836,23.8419
t shiv|शिव मंदिर, जनकपुर|Shiv Mandir, Janakpur|81.7906,23.7139|linga,white,.8
t sita|सीतामढ़ी हरचौका|Sitamarhi Harchauka rock temple (spot guessed)|81.6950,23.8500|ram,stone,.9,ruin|कहिथें के वनवास म श्री राम छत्तीसगढ़ म सबले पहिली इहां आइन~People say this was the first place in Chhattisgarh that Shri Ram reached in his exile;;पथरा काट के बनाय कोठरी~Rooms cut into the rock
w sanjay|संजय राष्ट्रीय उद्यान|Guru Ghasidas forest, west side|82.0191,23.7781
T bharat|भरतपुर|Bharatpur|81.7773,23.7339
V बहरासी,Bahrasi,81.8492,23.6206;कंजिया,Kanjia,81.6642,23.6469;जरडोल,Jardol,81.7644,23.7003;अकतवार,Aktwar,81.8956,23.7345;डोमहरा,Domhara,81.7440,23.7937;तिलौली,Tilauli,82.0108,23.7490
~ chowk bus saras shiv`] },
{ hi: 'बलरामपुर-रामानुजगंज जिला', en: 'Balrampur-Ramanujganj', div: 4, net: 1, maps: [`
@balrampur|bl|बलरामपुर-रामानुजगंज|Balrampur, Ramanujganj and Kusmi
x chowk|बलरामपुर चौक|Balrampur Chowk|83.6191,23.6090
b bus|बलरामपुर बस स्टैंड|Balrampur Bus Stand (spot guessed)|83.6170,23.6115|अंबिकापुर,राजपुर;रामानुजगंज,कुसमी
h hosp|जिला अस्पताल|District Hospital, Balrampur (spot guessed)|83.6225,23.6125
w gaur|गौरलाटा|Gaurlata, 1,225 m high (spot from height data)|83.6110,23.4910
c larang|लरंगसाय पीजी कॉलेज|Government Larangsai PG College, Ramanujganj|83.6932,23.8147
s saras|सरस्वती स्कूल|Saraswati Shishu Mandir school, Ramanujganj|83.7011,23.8009
t tata|तातापानी शिव मंदिर|Tatapani Shiv Mandir, by the hot springs|83.6499,23.6870|linga,white,1|इहां भुइयां ले तात पानी निकलथे~Hot water rises from the ground here;;मकर संक्रांति म बड़का मेला~A great fair at Makar Sankranti
t dipa|डीपाडीह के जुन्ना मंदिर|Old temples of Dipadih|83.7242,23.2883|linga,stone,.9,ruin|सैकड़ों साल जुन्ना पथरा के मूर्ति मन~Stone figures many centuries old
t shivg|शिवगढ़ी मंदिर|Shivgarhi Mandir, Ramanujganj|83.6974,23.8080|linga,paint,.7
l tat|तातापानी के तात कुंड|Hot springs of Tatapani|83.6500,23.6833
l paltan|पलटन घाट|Paltan Ghat on the Kanhar river|83.6723,23.8263
T ramanuj|रामानुजगंज|Ramanujganj|83.6990,23.8035
T shankar|शंकरगढ़|Shankargarh|83.6027,23.3018
T kusmi|कुसमी|Kusmi|83.9051,23.2868
V भनोरा,Bhanora,83.6231,23.6170;चंदनपुर,Chandanpur,83.6760,23.7350;विजयनगर,Vijaynagar,83.5566,23.7590;रामचंद्रपुर,Ramchandrapur,83.4981,23.9351;पस्ता,Pasta,83.5266,23.4470;चांदो,Chando,83.8452,23.5340;जसवंतपुर,Jaswantpur,83.6552,23.2955;गजाधरपुर,Gajadharpur,83.9135,23.3271;नीलकंठपुर,Nilkanthpur,83.8872,23.2271;सामरी,Samri,83.9360,23.4099
~ chowk bus hosp tata`, `
@wadrafnagar|wd|वाड्रफनगर-राजपुर|Wadrafnagar and Rajpur
x chowk|वाड्रफनगर चौक|Wadrafnagar Chowk|83.2004,23.7613
b bus|वाड्रफनगर बस स्टैंड|Wadrafnagar Bus Stand (spot guessed)|83.1983,23.7630|अंबिकापुर,प्रतापपुर;बनारस,रेणुकूट
h hosp|वाड्रफनगर अस्पताल|Hospital, Wadrafnagar (spot guessed)|83.2030,23.7580
c rani|रानी दुर्गावती कॉलेज|Rani Durgawati College, Wadrafnagar|83.2127,23.7633
x gandhi|गांधी चौक, राजपुर|Gandhi Chowk, Rajpur|83.4130,23.3347
t mahama|महामाया मंदिर, राजपुर|Maa Mahamaya Devi Mandir, Rajpur|83.4068,23.3352|devi,red,.9
t shiv|शिव मंदिर|Shiv Mandir, south of Wadrafnagar|83.2116,23.6692|linga,white,.7
t som|सोमनाथ धाम, बसंतपुर|Somnath Dham, Basantpur|83.1941,23.8491|linga,paint,.8
t bansi|बंशीधर मंदिर, बलंगी|Bansidhar Mandir, Balangi|82.7864,23.8834|krishna,white,.8
T rajpur|राजपुर|Rajpur|83.4146,23.3349
T raghu|रघुनाथनगर|Raghunathnagar|82.9220,23.8400
V मुरकौल,Murkaul,83.2677,23.8491;बसंतपुर,Basantpur,83.1954,23.8395;पेंडारी,Pendari,83.1657,23.7587;रजखेता,Rajkheta,83.2122,23.7444;त्रिकुंडा,Trikunda,83.3958,23.8235;चलगली,Chalgali,83.3694,23.6206;परसागुड़ी,Parsagudi,83.3673,23.3351;झींगो,Jhingo,83.4330,23.3611;बघिमा,Baghima,83.3229,23.2654;गिरवानी,Girwani,83.0381,23.7869;सनावल,Sanawal,83.3716,24.0382
~ chowk bus hosp rani`] },
{ hi: 'जशपुर जिला', en: 'Jashpur district', div: 4, net: 1, maps: [`
@jashpur|js|जशपुर-कुनकुरी|Jashpur and Kunkuri
x chowk|जशपुर चौक|Jashpur Chowk|84.1385,22.8824
b bus|जशपुर बस स्टैंड|Jashpur Bus Stand (spot guessed)|84.1395,22.8800|कुनकुरी,पत्थलगांव;रांची,गुमला
h hosp|जिला अस्पताल|District Hospital, Jashpur|84.1360,22.8831
c girls|कन्या कॉलेज|Girls College, Jashpur|84.1379,22.8773
c poly|पॉलीटेक्निक|Government Polytechnic, Jashpur|84.1396,22.8780
c loyola|लोयोला कॉलेज|Loyola College, Kunkuri|83.9524,22.7422
t balaji|बालाजी मंदिर|Shri Balaji Mandir, Jashpur|84.1369,22.8849|vishnu,white,1|जशपुर के बड़का जुन्ना मंदिर~The great old temple of Jashpur
t kali|काली मंदिर|Kali Mandir, Jashpur|84.1352,22.8862|kali,red,.6
t gayat|गायत्री मंदिर|Gayatri Mandir, Jashpur|84.13945,22.88552|devi,white,.6
t madhe|मधेश्वर महादेव|Madheshwar Mahadev, at the hill|84.0498,22.8023|linga,white,.9|पहाड़ी खुदे शिवलिंग जइसन दिखथे~The mountain itself looks like a Shivling
t kote|कोतेबीरा धाम|Kotebira Dham on the Ib river|83.9510,22.4306|linga,paint,.8
x church|कुनकुरी के महागिरजाघर|Rosary Cathedral, Kunkuri, among the largest churches of Asia|83.9604,22.7434
f rani|रानी दाह झरना|Ranidah Waterfall (spot guessed)|84.1500,22.9400
w desh|देशदेखा|Deshdekha viewpoint, Jashpur|84.1422,22.8721
g stad|रणजीता स्टेडियम|Ranjita Stadium, Jashpur|84.1382,22.8752
T kunkuri|कुनकुरी|Kunkuri|83.9500,22.7405
T duldula|दुलदुला|Duldula|84.1025,22.7190
T manora|मनोरा|Manora|83.9715,23.1200
T farsa|फरसाबहार|Farsabahar|83.8503,22.5164
V चराईडांड़,Charaidand,84.0751,22.7782;बड़गांव,Bargaon,84.2410,22.8566;आरा,Aara,84.2730,22.7921;लोदाम,Lodam,84.3460,22.9557;रायकेरा,Raikera,84.0194,22.7673;केरसई,Kersai,83.9532,22.5902;सिंगीबहार,Singibahar,83.9591,22.5639;तपकरा,Tapkara,83.9497,22.5098;लवाकेरा,Lawakera,83.9741,22.3944;भेलवां,Bhelwan,83.8490,22.3693
~ chowk hosp gayat girls`, `
@pathalgaon|pg|पत्थलगांव-बगीचा|Pathalgaon, Kansabel and Bagicha
x chowk|पत्थलगांव चौक|Pathalgaon Chowk|83.4613,22.5575
b bus|पत्थलगांव बस स्टैंड|Pathalgaon Bus Stand|83.4602,22.5562|अंबिकापुर,सीतापुर;जशपुर,रायगढ़
h hosp|पत्थलगांव अस्पताल|Civil Hospital, Pathalgaon|83.4641,22.5568
c shobha|ठाकुर शोभा सिंह कॉलेज|Thakur Shobha Singh College, Pathalgaon|83.5368,22.5619
s girls|कन्या स्कूल|Girls Higher Secondary School, Pathalgaon|83.4624,22.5540
t durga|दुर्गा मंदिर, पत्थलगांव|Durga Mandir, Pathalgaon|83.4643,22.5590|devi,red,.8
t kailash|कैलाश गुफा|Kailash Gufa, Shiv in a cave|83.5606,23.0700|linga,stone,.9,ruin|असल म शिव पहाड़ के गुफा म बिराजे हे~In reality Shiv is in a cave of the hill;;संत गहिरा गुरु के आश्रम~The ashram of Sant Gahira Guru
t shyam|श्याम मंदिर|Shyam Mandir, Pathalgaon|83.4590,22.5555|krishna,white,.6
f rajpuri|राजपुरी झरना|Rajpuri Waterfall, near Bagicha|83.6333,22.9667
f dangari|दनगरी झरना|Dangari Waterfall|83.6419,22.9668
T kansa|कांसाबेल|Kansabel|83.7416,22.6441
T bagicha|बगीचा|Bagicha|83.6532,22.9773
T kotba|कोतबा|Kotba|83.7525,22.4436
V लुड़ेग,Ludeg,83.6122,22.5555;पाकरगांव,Pakargaon,83.5240,22.5782;तमता,Tamta,83.5770,22.6492;शेखरपुर,Sekharpur,83.6374,22.6132;चिकनीपानी,Chiknipani,83.6811,22.5418;बागबहार,Bagbahar,83.7552,22.5385;सुरंगपानी,Surangpani,83.6660,22.4039;बटईकेला,Bataikela,83.7409,22.7286;महादेवडांड़,Mahadeodand,83.6581,22.8517;बिल्डेगी,Bildegi,83.6319,22.5928;सारईटोला,Saraitola,83.6712,22.5791;सन्ना,Sanna,83.8033,23.0845;रौनी,Rauni,83.6407,23.0495
~ chowk bus shyam girls`] },
];
