# Raipuriha (रइपुरिहा)

A free 3D driving game on the real roads of Raipur, Bhilai and Durg. Runs in the browser, no server code.

- `src/` the game (Three.js). `world.js` builds the city near the player, `sim.js` drives everything, `main.js` holds jobs, screens and the loop, `places.js` the six maps (`REGIONS`) with their places, shops, bus stops and race, `sites.js` builds the malls, gates, school, statue, temple, steel plant and the gate between the maps, `people.js` riders, walkers and animals, `life.js` coins, birds and tyre marks, `extra.js` the rain, the train, the radio and the traffic lights, `post.js` the last picture step on stronger devices.
- `data/` the map of Raipur (21 x 14 km), and one folder for each other map: `bhilai/`, `naya/` (Naya Raipur), `nandgaon/` (Rajnandgaon), `rraipur/` and `rdurg/` (the rest of the two districts, about 70 x 77 km each). Each has `map.json` (names, water, parks, railway), `roads.bin` and `buildings.bin` (8 bytes a box). Only one map is loaded at a time. The files stay packed in memory: streets and buildings are unpacked in 200 m squares when the player comes near, and squares far behind are dropped.
- `areas.json` has the bounds of the maps and the outlines of the two districts. The game (`src/areas.js`) and the map builder both read it.
- `build-map.py <parquet folder> <out folder> <area id>` makes the maps from Overture Maps extracts (release 2026-12-16.0: segment, building, water, land_use, land), taken from the public `overturemaps-us-west-2` bucket for 80.9-82.2 E, 20.75-21.8 N. Needs pyarrow, shapely, numpy.
- `src/boot.js` runs first: it picks the map, downloads game and map (tries again when a download breaks or hangs, waits when there is no network), then opens `main.js`, which takes the files from `window.RAIPUR`. `src/again.js` starts `boot.js` or the stylesheet again if one of these was refused.
- `build.mjs` writes `guard/raipur/`; with a folder name it writes a stand-alone copy there.

What is real: road shapes, names and one-way directions, where buildings stand, lakes, parks, the railway, the named places, the names and areas of the 6 old shops.
What is a guess: most building heights, all colours, shops, trees, parked vehicles, cows, which lanes are concrete, where the traffic lights stand, and the exact spot and shape of the clock tower, NIT gate, station board, lake flag and statue. The fronts of the three railway stations (`rail()` in `src/sites.js`) are a usual Indian station front, not copies: the real ones look different. The same goes for the bus terminal at Bhatagaon and Durg Bus Stand (`buses()`): `plot()` puts them on the nearest open ground that faces a road. The old shops' fronts, colours and signs are made up; no logo is copied. Building outlines are simplified to rectangles and trimmed where they overlap a road.

Map data © OpenStreetMap contributors, Overture Maps Foundation, Google Open Buildings, Microsoft. The files in `data/` are a database derived from it and are available under the Open Database License (ODbL) 1.0: https://opendatacommons.org/licenses/odbl/1-0/
Font: Baloo 2, SIL Open Font License. No brand logos, no real people (the one exception is the public bust of Deendayal Upadhyaya at Gole Chowk, DD Nagar: 3 m round, 1 m high platform with grass, as described by a local), nothing taken from another game.

## Found in search

`scripts/raipur-pages.mjs` holds the title, description and structured data of the game page (`build.mjs` puts them in) and makes /raipur/about, /raipur/hindi and /raipur/places. The list of places is read from `src/places.js`, so run `node scripts/build-guard.mjs` after changing a place. A new map, job or vehicle should also be mentioned there.

## Six maps

- The menu shows two districts with three areas each (`DISTRICTS`): Raipur, Naya Raipur, rural Raipur; Bhilai-Durg, Rajnandgaon, rural Durg. Rajnandgaon is a district of its own; it is listed under Durg because the owner asked for it.
- `zone()` in `main.js` asks `areaAt()` which map a point belongs to. When that changes on the road, `travel(to, 'drive')` keeps the position in degrees, heading, speed and vehicle in `sessionStorage.go`, and the other map puts the player on the same road. The rural maps keep a 700 m rim inside each town for this. Test: `tools/xo.js`.
- In the rural maps building positions count from the corner of their 200 m square (`rel` in `map.json`), houses are low, small ones get tiled roofs, and footpaths and lamps are only built where houses stand close together (`town()`).
- Village names are only used where the name stands in the map data at that place. The gates with the towns' names, temples and hospital blocks are our own drawings.

- `areas.json` holds the borders. Greater Raipur (Kumhari, Amleshwar, Birgaon) is on the Raipur map; Bhilai 3, Charoda and Utai are on the Bhilai map; Naya Raipur has its own planning area. Checked against Wikipedia's pages on the Raipur Metropolitan Region, Bhilai, Nava Raipur and the urban local bodies of Chhattisgarh.
- Between two maps the loading screen with the logo and the moving auto is shown (`travel()` in `main.js`). A still picture of the last view was tried in PR 129 and taken out: it looked as if the game had frozen. `fetchOn()` downloads the next map's files when the player comes near its border, so the wait is short.

## More districts

`src/more.js` holds every district after Raipur and Durg: Dhamtari (Dhamtari, Kurud, Nagri), Baloda Bazar-Bhatapara (Baloda, Bhatapara, Kasdol), Bemetara (Bemetara, Saja, Nawagarh), Mungeli (Mungeli, Lormi, Pathariya) and Bilaspur (Bilaspur, Ratanpur, Masturi). places.js, sites.js, temples.js and metro.js read it. A new district needs:

1. Outlines in `areas.json` (maps meet at the lines that are already there), then `build-map.py`, `build-shops.py` and `build-rail.py`.
2. One block per map in `MORE_REGIONS`, the district in `MORE_DISTRICTS`, its temples in `MORE_SHRINES` and the map id in `build.mjs`.
3. A line per map in `MAP_NOTES` and the Hindi list in `scripts/raipur-pages.mjs`.

The menu folds by district, the current one is open. `rural: 1` marks a map with village traffic. `wood` in map.json gives the tree cover of each 200 m square (0 to 9, from ESA WorldCover); maps with it get real forest and no fields inside it. `src/dam.js` draws the dams and hills: the line of a dam is real, its gates, height and the shape of hills are a sketch. A dam's slope ends before a road that runs along its foot. A road on top of a dam is listed in `CREST` in build-map.py and built like a bridge, so vehicles can drive over it.

`src/marks.js` holds the single landmarks of these maps: Jaitkham, the Kabir ashram gate, cement works, the lookout at the bird lake, the power station at Seepat and the fort gate of Ratanpur. `src/temples.js` has shared builders for old temples: `old()` (tower of bands, Palari and Deorbija), `pillared()` (Narayanpur, Ratanpur), `ruin()` (Tala, Malhar) and `rows()` (Madku Dweep). All of them are sketches. Every main temple in `MORE_SHRINES` needs either its own builder or a line in `temples` of its map, otherwise it cannot be entered.

Guessed spots: the hospitals of Saja, Nawagarh, Pathariya and Masturi, and the High Court at Bodri. A place needs a road within 4 km, or the map does not start.

## All 33 districts

The districts after Balod are written as plain lists in `src/cg-list.js` (one line per place: kind, id, Hindi, English, position; the key stands at the top of the file). `src/cg.js` turns them into regions, temples, dams, jobs and stalls, and `more.js` adds them at the end. `src/cg-lines.js` is generated: metro lines, hills and dam lines of each map. `lanes.json` is generated too: short straight lanes to temples and falls that no road in the open data reaches; their course is a guess. A place that lay in a lake was moved to the bank.

- Outlines come from the district borders in Overture; large districts are cut into two or three maps. `build-map.py` reads `wc_<map>.npz` (land cover) for these maps.
- `DIVISIONS` in places.js sorts the menu by the five divisions of the state; `divOf()` says where a district belongs.
- Hills stand where the open elevation tiles show tops, their shape is a sketch.
- "(spot guessed)" in the English name of a place means that the place exists but its exact position was not found.
- No camps of the police or the army and no conflict sites, on any map.
- Coal mines of Korba use the picture of the Dalli iron mine in grey (`m` in cg-list.js, `mine()` in marks.js); `e` is a power station. Their shape is imagined.
- A third underground line, Bilaspur, Janjgir, Korba, Raigarh, was added in under.js. It is imagined like the other two.
- The Bastar side has its own shapes in marks.js: `chitrakote()` (a horseshoe of falls) and `tirath()` (falls in steps); the iron mine at Kirandul is `m` with `|iron`. Shapes are imagined. The Ganesh figure inside temples is `ganesh()` in shrine.js.
- `door()` in railway.js looks up to 9 km for a road; a station farther from every road is left out of the stops.
- Where no place lies 1 to 3 km from the hospital, the ambulance job starts at the hospital and the patient waits out of town.
- The Surguja side completes the 33 districts (71 maps). `cathedral()` in marks.js is a sketch of the church of Kunkuri. `tools/inside.py` (project files) lists places that lie outside the outline of their map.
- Ramnagar in Bhilai (asked for by players): ids `ramnagar` and `rn...` in places.js, positions from the addresses in Overture Places; the lanes there have shops too (`DENSE` in build-shops.py). `pandal()` and `azad()` in marks.js, the festival tent on Lal Maidan and the flags at Azad Chowk, are made up.
- Ploughing looks for a field near another place when the middle of a map has no road.
- The race of the day looks for places farther apart on maps where few places lie close together.
- `{{maps}}` and `{{districts}}` in index.html are filled in by build.mjs; the pages for search engines count for themselves.

## Rivers

`get-water.py` takes the real course and width of the Kharun, Shivnath, Mahanadi and the smaller rivers from ESA WorldCover 2021 (© ESA WorldCover project, CC BY 4.0, contains modified Copernicus Sentinel data); `build-map.py` turns it into water and banks and falls back to a guessed width where the picture shows no water. A road that crosses gets a bridge also where the data has none; paths end at the bank. Rivers get reeds, ponds get steps (`banks()`).

## Shops along the main roads

`build-shops.py` picks up to three shops per kilometre of main road from Overture Places (open data) and puts the names on the nearest houses as plain signs. Which house is a guess; where the data lists no shop the road stays without. The same script adds schools, hospitals, police stations and places of worship from the same data, further apart. `src/shops.js` draws the signs and the marks on the map (from a certain zoom).

`src/fronts.js` makes a shop look like what it sells: `lookOf()` reads the name first and the listing type second, `src/goods.js` holds one drawn picture per trade, `PROP` the things outside (tyres, cots, sacks, bikes). `arrange()` runs once at the start: shops keep their house; petrol pumps, temples and shops without a house get free ground beside the same road, at most 90 to 120 m from the listed spot, and a pump may take the place of up to five small houses. All looks are ours: no logos, no company colours. Schools and the like are left out where the game has its own model within 110 m.

## Temples

`src/temples.js` builds one large temple on each map, `src/shrine.js` the inside, which a player enters on foot (the bar, or "Visit a temple" in the menu, `toShrine()` in main.js). Six smaller temples (Ram Mandir, Mahamaya and Kalibadi in Raipur, Bageshwarnath in Arang, Sheetla in Rajnandgaon, Mahamaya in Patan) use the same inside with another figure.

- Hatkeshwar Mahadev, Mahadev Ghat: tall tower, painted figures on the walls, a yard wall with three round domes, steps to the Kharun. Built 1402 by Hajiraj Naik. Position from Overture; colours are a guess.
- Deobaloda: Kalachuri, 13th century, faces east, half walls with pillars, tower never finished, tank to the north.
- Bhoramdeo replica in Purkhauti Muktangan: the board, the map and the list all call it a replica.
- Mata Kaushalya, Chandkhuri: in the pond of the map data, with the bridge and Hanuman. `W.decks` are the round pieces of ground on the water, `W.ghats` the bank without reeds.
- Barfani Dham, Rajnandgaon: three levels, the large Shivling and Nandi on the roof.
- Trimurti Mahamaya, Dhamdha: only the three goddesses are known, the building is a sketch.

`jhula()` hangs Laxman Jhula, the footbridge at Mahadev Ghat, over the Kharun. A decks entry is `[x, z, radius, height]`: no water there, and the hero stands that high. Only for walking, bollards keep vehicles out.

Sources: descriptions on Wikipedia (Barfani Dham, Mata Kaushalya Temple), puratattva.in, patrika.com, inditales.com, indianetzone and pujasthan.com. No photograph was copied. Every inside is imagined and the game says so on the way in and on the board. Keep it a respectful place: no jobs, no vehicles, no jokes, no money; the radio and the horn are silent there. Pandit ji is made up and looks like nobody.

At night strings of lamps hang from the big temples. `src/aarti.js` is the evening aarti at Mahadev Ghat: three made-up priests with lamp stands, small lamps on the water, a bell while you are near. It runs only after dark and only within 260 m.

Nobody wears shoes inside: `Player.barefoot()` swaps the hero's feet at the door, the shoes stand by the entrance.

## Hills with a temple on top

`src/devi.js` builds hills people can climb: Maa Bamleshwari at Dongargarh, Bhawani Mata of Karela, Pragyagiri with the seated Buddha, Khallari Mata and Gadiya Pahad above Kanker (`hilltop()`, for any map: builder `hill` in cg-list.js).
`Hill` gives the ground (`y`), the steps and the paved top (`step`, -1 where nobody can stand). `world.js` keeps them in `W.hills`: `barred` stops
walkers beside the steps, `mound` stops vehicles, solids may have a base height (`y`), and `raise(..., { y })` puts a temple on top.
`Rope` is the ropeway: `close(P)` says at which end the player is, `start(1)` goes up, `start(-1)` down, a ride takes 30 seconds.

Real: where the hills, the temples and the lower station lie, that there are about 1,000 steps and a ropeway, and the names. Imagined: the shape
and height of the hills (a little lower than the usual figure), the course of the steps, the look and the inside of the temples and of the ropeway.
`LANE` in `build-map.py` adds two short lanes that are not in the open map data, to the foot of the steps at Dongargarh and at Karela.

## Sirwe village

`src/sirwe.js`, asked for by a player. The village near Bhakhara is real, its name is not in the open map data. Its spot (81.6342 E, 20.9402 N) was worked out from the published distances to ten villages round it, which fit one group of houses only. The metro of the Kurud map now goes by Sirwe and Bhakhara. Its made-up shops were taken out again on request. Five places were named by the player and have buildings of their own (`own()` in `src/sirwe.js`): doctor dukan, Hari Chakradhari dukan, Bhagaiya (Chainu) cycle store, Yuvraj gaming centre and Muktidham cricket stadium. Nothing about them was found on the internet, so looks, goods and exact spots are guesses. The shops can be walked into, the gaming centre plays `goal` of `src/fun.js`, and the cricket of the Kurud map is played in the stadium (`W.oval`).

Four more places came later (`src/gaon.js`, the mandir is in `temples` of the Kurud region): the mandir of Sitla Mata, to go into; the Gaura-Gauri chowk, where the player can light 21 lamps; the Panna brick kiln with the game "Make bricks" (press when the mould is over the mark, 32 bricks in 40 seconds); and Kuldeep Tower with a lift to its roof. Spots and looks are guesses, and the tower is imagined altogether: it is a landmark and must not be called a home. True: Gaura rides a bull and Gauri a tortoise, both made of clay ([source](https://cgplaces.blogspot.com/2017/10/goura-gouri-worship-chhattisgarhi-festival-deepawali.html)). A board beside the road into the village says that Kuldeep Sahu lives in this village; a friend of theirs asked for it. It stands at least 25 m from every house on purpose: never move it to a house. To take it away, delete `board: [...]` from the Kurud region in `src/more.js`.

## Village traffic

`cartGeo()` and `buffaloGeo()` in `src/models.js`. Bullock carts drive only on the two rural maps, on minor roads, three at most (`Traffic.spawn`); other vehicles may use the free oncoming lane to pass one. Nobody can take a cart. Buffaloes stand in ponds on the rural maps and in Rajnandgaon. White egrets (`Egrets` in `src/life.js`) stand in the shallows on all maps and fly off when the player comes near. The e-rickshaw (`erick`) is an ordinary vehicle: a new one also goes into `VEHICLES` in `api/_lib/game-save.js`. A vehicle that has stood still for 14 s behind something other than the player creeps on.

Parked vehicles stand beside narrow roads, not on them, and the way shown to a bus or truck avoids lanes under 6 m where it can (`Traffic.route`).

## Railway

- `build-rail.py <overture folder> data` writes the lines and stations into every `map.json`; run it after `build-map.py` and `build-shops.py`. Lines are routes over the real joined tracks: Rajnandgaon to Bilaspur, Raipur to Arang Mahanadi, Mandir Hasaud to Rajim and Kurud, Durg to Risama, Durg to Marauda, Bilaspur to Belgahna, Bilaspur to Jairamnagar.
- `src/railway.js` has the class `Railway`: platforms, name boards, "next train" boards, masts, girders over rivers, level crossings (gates close about 9 s before a train) and the trains. `Line` has the same interface as the metro, so `getOn`, `entrain` and the station bar in `main.js` serve both. A trip goes on over the map border.
- Station places and names are real; how they look and when trains run is made up. A waiting passenger never waits much longer than a minute (`soon`). Tests: `tools/rl1.js` to `rl3.js`, `tools/rx.js`.

## Villages and Naya Raipur

`src/village.js`: temples, ponds, wells, squares and name boards in the villages. `src/modern.js`: Naya Raipur's wide roads, glass offices, bus lanes; its towers are imagined. `src/details.js`: small things on all six maps.

## Underground metro

`src/under.js`, an imagined line like the one above the road: `LINE` holds two lines. The first: Rajnandgaon, Durg, CSVTU, Amleshwar, Gole Chowk, Naya Raipur, Kurud, Dhamtari, Balod. The second (`l: 1`): Jaistambh Chowk, Raipur station, Tilda, Bhatapara, Bilaspur, Ratanpur, Lormi, Mungeli. `NETS` has their names. `mouth()` builds the way in; hall, tunnel and train are far below the ground and only exist while the hero is there. A leg of the line is always 840 m long in the game; half way the hall behind is taken away and the next one built, or the next map opens (`sessionStorage.under`). The wall paintings are our own. Test: `tools/ux.js` and `tools/uy.js`.

## Rajnandgaon district

Four maps: the town (`nandgaon`), `dongargarh` in the west, `rnandgaon` north and east of the town, `dongargaon` with Chhuriya in the south. It is the
district as it has been since 2022, without Khairagarh and Mohla-Manpur. The split is ours: a line at 80.977 E and one at 21.04 N.
Guesses: lanes to the hills, where the hospital at Sundra stands, the deity of Panchdham at Somni (so it is not a temple to enter), looks of everything.

## Balod district

Three maps: `balod` (with Gurur) in the south-east, `gunderdehi` (with Arjunda) in the north, `dalli` (Dalli Rajhara, Dondi, Dondi Lohara) in the west.
The outline is the real district, the split is ours: a line at 81.142 E and one at 20.846 N. Chitaud is left out: it lies in the box of the Dhamtari map.
Real: roads, houses, lakes, railway from Durg to Dalli Rajhara and on, the names and spots of places from open data, the lines of the dams (`src/dam.js`).
Read from satellite land cover or worked out: the wall of Kharkhara dam, the spot of the Kapileshwar temple, short lanes to Onakona, Chitwa Dongri and the dams of Boirdih, Gondli and Kharkhara
(`LANE` in build-map.py). Looks of everything are ours: `mine()` (pit in steps, Dalli iron ore), `falls()` (Siya Devi) and `cave()`
(Chitwa Dongri, painted figures made up) in `src/marks.js`, all temples, hospital and college blocks. `kukur` has a stone dog beside the linga (`dog()` in
`src/temples.js`), after the story told there. Left out because their spots are unknown: the Chandi temple of Gunderdehi, Karkabhat, Sorar.
Underground station `u_ba` Balod comes after Dhamtari.

## How the maps hang together

- `build-links.cjs` looks at every map in a browser and writes `src/links.json` (where main roads cross into the next map) and `data/world.json` (roads, railway, metro and bullet train of all maps in few points). Run it again after changing borders, roads, `STOPS`, railway lines or `LINE`; the test checks that all maps are joined.
- `src/links.js`: `roadSigns()` puts a gantry over main roads and a board beside smaller ones, naming the next map. `worldMap()` draws the map of all maps; it is loaded only when somebody opens it.

## Bullet train

`src/bullet.js`, a `Metro` of its own with three stations: Durg, Raipur, Bilaspur. Imagined, and the game says so: keep that. It runs about 23 m above the ground along the real main railway line, at up to about 300 km/h, and goes from the Raipur map straight to the Bilaspur map. Test: `tools/bt.js`.

## Old shops
Positions from Overture places; ages from public pages, December 2026. No shop has paid for or asked for this.

| Shop | In the game | Source |
| --- | --- | --- |
| Netaji Hotel, Katora Talab | since 1956 | threebestrated.in |
| Central Book House, Sadar Bazar | since 1965 | tradeindia.com |
| Girnar Restaurant, Jaistambh Chowk | since 1971 | wanderlog.com |
| Manju Mamta Restaurant, MG Road | since 1977 | threebestrated.in |
| Madhu Sweets, opposite Raj Talkies | about 40 years | wanderlog.com |
| Anopchand Tilokchand Jewellers, Sadar Bazar | over 60 years | retailjewellerindia.com |

Bikaner and Indian Bank at Gole Chowk were added because a resident asked for them; which side of the chowk they stand on is a guess. Their signs are plain, without logos.

## Quality levels
Phones start on low: the light of the photographed skies and the new particles, but no rain sheen, leaves, shadows, mirror picture or picture effects. Mid and high can be picked in the menu; computers start on high. Basic is the last step down (no array textures, plain sky) and is never offered, only fallen back to. The game steps down by itself when it runs under 27 frames a second.

When the graphics chip gives up, the browser shows a white page with only the buttons. `rescue()` in `main.js` catches that (and a picture of one flat colour), remembers one level lower and opens again at the same spot. `run` in the saved settings marks a visit that died before it ran well, and the next one starts a level lower. If 3D can't start at all, a button to open again is shown.

In the Android app (`<html class="app">`, `APP` in `geo.js`) mid and high look better than on the page on a phone: the picture step on mid, sharper
shadows, more pixels and more trees on high. Only drawing may differ there, because app and page players share one world.

## Film-style graphics

Asked for by Raghav on 27 December 2026. What each level draws:

| | low, basic (phones) | medium | high | ultra (computers, only when picked) |
|---|---|---|---|---|
| Light of a photographed sky (HDRI) on everything | 4 colours | 4 colours | 4 colours | 9 colours |
| Dust, smoke, grit, sparks, spray, leaves with weight, air drag and bounce | 40 to 90 pieces | 160 | 220 | 520 |
| Sky photo mirrored in paint, glass, wet road, water; rough and smooth spots on cars | no | yes | yes | yes |
| Contact shadows (AO) | no | no | yes | yes, finer |
| Soft shadows that widen, clear coat, rough and smooth roads and walls, light in the air, film camera (f/1.8, 180° shutter), flat mirror for wet roads and ponds | no | no | no | yes |

The first release (PR 174) gave high and medium nearly everything, and Raghav's PC lagged. Rule since then: low, medium and high may not cost more than they did before that release. New heavy things hang on `FX.v` (ultra). `sharp()` caps the number of points drawn (2.1 million on high), `watch()` steps down after four seconds under 45 pictures a second on a computer or 28 on a phone, and after three steps the next visit opens one level lower.

- `get-skies.py` makes `data/sky/*.bin` (512 x 128, RGBE, upper half) and `src/hdri.js` (nine colours per sky) from five Poly Haven skies (CC0): kloofendal_48d_partly_cloudy, kloppenheim_06, kloppenheim_02 (night), kloofendal_overcast, kloofendal_misty_morning. Each is turned so that its sun stands where the game's sun stands. three.js has no LightProbe any more, so `src/shade.js` adds the nine colours to every lit material. A quarter of the light still comes from the plain hemisphere light.
- `src/shade.js`: soft shadows. The edge grows with the distance to what throws the shadow. Needs `BasicShadowMap`.
- `src/post.js`: contact shadows in two sizes, light in the air, lens, shutter, glow. Blur of the background follows the lens formula for f/1.8 and is drawn 1.6 times as strong while driving, 3 times in photo mode. The shutter is open 1/48 second, whatever the frame rate. The player's own vehicle is left sharp by its box. In things that move with the camera (metro, boat, plane), nothing near is smeared.
- `src/dust.js`: all particles in one draw call. `src/mirror.js`: draws the scene a second time from below, only in rain or near water.
- "Film camera" in the menu switches lens and shutter off. With "reduce motion" set on the device there is no motion blur. `ease()` takes away the mirror first, then the film camera then the light in the air, then the contact shadows, then the whole picture step.
- Trees, lamps, poles, people, animals, traffic and sparks of light are instanced (`InstancedMesh`), as before.
- Not tested: a real phone, a real graphics card. In the software test browser low and high take about as long as before PR 174, medium a little less, ultra about 1.5 times as long as high.

## Big shops, chowks and the gate

Positions of City Center Mall (Pandri), Lalganga Shopping Mall, D Mart and two Vishal Mega Marts come from Overture places. Their fronts are drawn from imagination with plain letters and no logos; the posters are made up. D Mart has no building in the map data, so it stands on the nearest open ground. The same goes for Magneto, City Mall 36, Ambuja City Centre, Zora, Colors and Surya Treasure Island.

Jaistambh follows [Jaistambh Chowk, Raipur 2018](https://commons.wikimedia.org/wiki/File:Jaistambh_Chowk,_Raipur_2018.png) on Wikimedia Commons, used only to look at; the picture is not in the game. The town clock at Ghadi Chowk follows its description on Wikipedia (about 50 feet, a six-foot clock, a bell turret); its colours are a guess. Its hands show India time and its tune is our own.

The gate stands on Ring Road past Tatibandh. The road behind it leads to Kumhari, Charoda and Bhilai on the rural map of Durg.

## Colonies, campuses and the statue

Positions come from Overture places. The gates with names at Radiant Way School, Samta Colony, Shankar Nagar, Brahmanpara, AIIMS, IIT Bhilai, CSVTU and others are our own invention, and so are the school, hospital and campus blocks behind them. The steel plant is an outline: chimneys, two furnaces and gas holders behind the main gate. Shree Ram Mandir is a simple shape too.

Swami Vivekananda in Budha Talab is a bronze figure of 37 feet by the [state tourism page](https://www.incredibleindia.gov.in/en/chhattisgarh/raipur/swami-vivekananda-sarovar). That page calls it standing, visitors describe it as sitting; the game shows it seated. Face, folds, base and footbridge are a simple likeness.

## Hero, homes and online saving

- The player picks a male or female hero (बुधारू, सुकवारो) and can change the name. `store` key `hero` = `{ g, n, f }`.
- Each hero has a home in Raipur and a second one in Risali, on the Bhilai map (`Sites.home`). All four are made up and stand on open ground.
- The rooms inside are in `src/inside.js`. They stand under the ground below the house, are built when somebody goes in and removed on the way out. While inside, the hero walks in `room` instead of the world (`P.w`).
- Never move one onto a real house, and never mark a real private home or its address.
- Saving online is optional. `api/_lib/game-save.js` keeps the name, hero, face, coins and vehicles in Firestore (`game_saves`) under the hash of a 12-character code. Only the server reads or writes it, so no Firebase rule is needed. The privacy page says what is kept: change both together.
- Coins have no value outside the game. A player can edit their own, so do not build a ranking or a prize on them.

## Playing with friends

- Two kinds of room, up to 6 players. Online: friends anywhere, by link (`?sang=CODE`) or code. Same Wi-Fi (`&wifi=1`): only addresses inside the home network are used (`homeOnly`), and rooms behind the same internet address are listed in the menu.
- `src/room.js`: rooms, connections and messages. The phones are joined by WebRTC data channels in a star: everybody to the maker of the room, whose phone passes messages on. Everything received is checked (`state()`, `card()`), because it comes from someone else's phone. Raise `V` when the messages change.
- `src/friends.js`: how friends are drawn (a `Player` without physics), names, marks. The menu, shouts and texts are in `main.js` under "playing with friends".
- Server: `api/_lib/game-rooms.js` introduces the phones (`/api/game-room`), `api/_lib/game-relay.js` passes messages on over a WebSocket (`/api/game-relay`, region bom1) when a direct connection fails. Relay time costs about 2 US cents an hour while anybody uses it. `BELVOID_ROOMS_OFF=1` stops everything, `BELVOID_RELAY_OFF=1` only the relay. Tests: `tests/game-rooms.test.mjs`, `tests/game-relay.test.mjs`.
- The room survives a map change: it is kept in `sessionStorage.sang`, the maker opens the same code again and the others come back by themselves.
- Positions go out about fifteen times a second (ten over our server) with the sender's clock in them. `move()` in `room.js` works out how the two clocks differ and how long a message was on its way; `where()` in `friends.js` carries the last position on along its bend for that time, and a difference melts away instead of jumping. Measured with 40 to 140 ms of delay: a friend is seen 0.4 m from the true place (2.5 m before).
- Friends' vehicles push each other softly: every phone moves only its own player (`Loose.friendly`). No typed chat, no rooms with strangers, no photos: children play this. The privacy page says what is sent and kept: change both together.

## Open world and own servers

- Three ways to play together, all free: the open world (everybody, no code, up to 40), your own server (friends with the code, up to 6; three a week for each device, each open for seven days) and the same Wi-Fi (no limit).
- Open world: `src/open.js` (`Open` is a `Room` whose friends are strangers) and `api/_lib/game-open.js`, on the same address as the relay with `?open=1`. Positions are 24 bytes, five times a second to players within 150 m, less often further away. Raise `V` and `VERSION` together when the bytes, the list of maps or the vehicles change.
- Breaks: a server function ends after 800 s, and phones change networks. The browser keeps a random secret for the visit (`sang` in sessionStorage); the server remembers the player for 90 s in memory, so a new connection with the same secret is the same player with the same name. Others see no gap: `Friends` carries on for up to 2.2 s (`f.gap`), and "Connecting again" is only shown after 2.5 s. A player who changes the map says goodbye (`bye`), and leaves the others' view at once. A connection that says nothing for 25 s is ended. Own servers work the same way: guests wait up to 10 s for the maker. Test in browsers: `mp9.mjs` in the tools folder.
- Safety: no typed text gets in. The name is three numbers that pick from the lists in `open.js`; the server sends no address and no typed name. One shout in three seconds, strangers pass through each other, "Hide" removes a player for oneself, and four hides from different addresses remove them for everybody. Nobody is shown inside a house or temple.
- Rules come first: before playing with others for the first time everybody agrees to them (`ruled` in main.js, text on /raipur/about#rules). Report and Hide stand beside every player; a report goes to `/api/game-room` (`do: "report"`) and is read on /numbers for 90 days. `src/names.js` keeps rude names away. Google Play requires these, see `android/store/listing.md`.
- Old phones: the build is made for Chrome 80 and Safari 15 on. `boot.js` adds what they lack; don't use newer things without adding them there.
- Cost: the server counts memory, processor time and data in Firestore (`game_rooms/open-<day>`) and closes the open world for the rest of the day (India time) at `BELVOID_OPEN_CENTS` US cents, 20 by default, so at most about 6 dollars a month. Measured with test players: about 3 cents an hour with 10 players, up to 14 with 40. `BELVOID_OPEN_OFF=1` closes it.
- Own servers: `on` in the room's document says until when it is open, `t` until when it belongs to its maker. The codes and keys are kept in the browser (`raftaar_srv`), the random number for the weekly count in `raftaar_dev`. Clearing the browser's data gives three new ones; that is accepted. Tests: `tests/game-open.test.mjs`, `tests/game-rooms.test.mjs`.

## Things that can be knocked about

- `src/loose.js`: crates, cones, drums, boxes, pots, tyres, water cans, barriers and footballs beside the roads near the player, and the parked bikes, cars and autos. Each is a box with a weight that falls, tumbles, slides and comes to rest; resting things cost next to nothing. What stands where follows from the number of the road, so it is the same for everybody, and it is made up, not map data. Nothing is put within 38 m of a temple.
- A parked vehicle stays a wall for `W.hit` until the player is about to touch it faster than 2.4 m/s; then `ahead()` turns it into a loose thing.
- Speed breakers: every third longer street gets one (`e.hump`); traffic slows down, a fast player jumps.
- Struck traffic turns by where it was hit (`kr`, `rk` in `Traffic.bump`). Wet roads have less grip.

## Faces

- `src/face.js`: skin, hair, moustache or beard, glasses, headwear and shirt, as seven digits in `hero.f`. Only the player and friends get this head; people in the street keep the light one in `people.js`.

## People and paint

Bodies are made of rings (`MB.tube`): `trunkOn` and `headOn` in `people.js` serve walkers, riders and passengers. Skin and trouser colours differ per person in the shader (`mix` in `paintOnly`). `mirror()` in `geo.js` gives paint and glass a reflection of the sky, the sun and a row of houses, on phones too.

## Challenge links and fireworks

After cricket, gupchup, the drift job and the race the shared link carries the score, `?vs=cricket.44` (race: tenths of a second). Whoever opens it gets a button to beat that score. The number is only shown and compared; nothing is stored. At night there are fireworks over Marine Drive or Civic Centre, and everywhere from 30 December to 2 January (`Fireworks` in `extra.js`).

## Gupchup

The `gup` job in `main.js`: ten seconds at the nearest food cart, one gupchup per tap (at most 14 a second). It shares its one big button with cricket (`tapping()`, `bat()`).

## Cricket

`cricket.js` finds an open round of 17 to 23 m near the hub before any chunk is built, keeps trees off it through `W.open`, and lays a pitch with seven players there. While `cric.on` is true it moves the hero, the bat, the ball and the camera, and `step()` in `main.js` leaves the walking code out. One button: under 0.055 s from the right moment is a six, 0.11 a four, 0.19 a run or two, later than that an edge. Trees on phones use `crownMat()` in `geo.js`: painted leaves on the round crowns with a ragged edge.

## Goals, jobs and sharing

- `src/goals.js`: three goals a day, picked by the India date, the same for everybody. `did(key, n)` in `main.js` counts them. Progress and the run of days stay on the device.
- Jobs are in `JOBS` in `main.js`. `mrace` slows its train with `cap` so that a good driver can win; `capped` lifts it when the job ends.
- `daily` outside Raipur draws many sets of places and takes the first that is short enough by road (`cap`). `wedged` in `main.js` puts a vehicle that is jammed against something for five seconds back on the road, except while the police are after it. `Traffic.route` may start against a one-way road, at a price, so a missed turning does not lead kilometres round.
- `card()` makes a square picture of the result with the game's link, for sharing.
- Anand Coaching Centre (`LOCAL` in `places.js`) was asked for by a former student; its spot, beside the road the game starts on near Gole Chowk, is a guess chosen so that players see it. `coaching()` in `sites.js` builds it: three floors, boards on three sides, a porch, pupils and a board by the road. The look is ours, and no teacher is shown. The full map lists every place by name (`#mapls`, filled in `fullMap()`).

About one walker at a time is tipsy (`drunk` in `sim.js`), never within 90 m of a named place. When the hero comes near, `tipsy()` in `main.js` shows the shout and the answer; a Hindi voice on the device speaks the shout. Nobody drinks in the game.

## Photographs

- `data/photo/`: `photos.webp` (asphalt, plaster, brick, shutter, ground, grass, stones, concrete), `leaves.webp` and `clouds.webp`. Made from Poly Haven textures, a leaf atlas and a sky, all CC0 (polyhaven.com/license). Made with `tools/atlas.py` and `tools/sky.py` in the project files.
- `PHOTO` in `geo.js` holds them while the world is made; the painters draw them into the same small textures as before, so a phone's graphics chip has no more to hold. If a picture doesn't arrive in 12 seconds the old painted surface is used. Level `basic` doesn't load them.

## Metro

- `src/metro.js`. The line is imagined: no metro runs in Raipur, Bhilai or Durg (one is planned). The station bar, the menu button, the boarding message and the station signs say so. Keep that wording until a real line opens.
- Names asked for by the owner: Raipur Capital Metro on the six oldest maps (and, chosen by us, in Dhamtari and Baloda Bazar districts), Bilaspur Metro on the maps around Bilaspur (`netOf()`).
- `STOPS` lists the stations by place id. The course follows the main roads between them, moves to the middle of double roads and is smoothed when the game opens. Pillars stand off the road; where the middle is taken, two pillars carry a beam. Buildings that would touch the deck get fewer floors.
- The line runs through the maps of Raipur and Durg; Kurud, Dhamtari and Nagri have a line of their own. Saja to Masturi (through Bemetara, Nawagarh, Mungeli, Pathariya and Bilaspur) is one line, Bhatapara to Kasdol another; Lormi and Ratanpur have one each inside their map. Where it leaves a map, the track goes on about 900 m past the border, so its end is never seen. When a passenger's train passes the gate, `travel()` keeps the ride in `sessionStorage.metro`, the page opens the other map, and `Metro.arrive()` brings the train in over the gate there.
- Deck, pillars and stations are made in 120 m pieces near the player. After changing `STOPS` or the map, check that no piece of the line meets a building and that every station has a stair tower (`tools/mt4.js` in the project files).

## Gardens and lakes

`src/parks.js`. `garden(S, p)` fills the open ground behind a named gate (Anupam Garden, Gandhi Udyan, Energy Park, Maitri Bagh) with a lawn, paths, a fountain, flower beds, benches, swings and a slide, in the largest free rectangle that reaches the gate. Oxyzone has buildings right behind its gate and gets none. `Lakes` puts up to three swan boats and six ducks on every lake over about 2,500 square metres; a lake is worked out only when the player comes within 420 m, so loading stays short. The real gardens are laid out in another way, and where boats really run was not checked.

## Fields

`fields()` in `src/world.js` covers open land in map squares with fewer than 20 buildings with plots of 27 by 19 m, as they look in December: green wheat and gram, yellow mustard, straw-coloured paddy stubble with haystacks, ploughed soil, low earth banks and a few scarecrows. They are made up, not map data. Plots keep clear of roads, rails, water, buildings, parks, named places, the steel plant and the airport. All plots of a square are one mesh.

## Boat

`src/boat.js`, job `boat`: 60 seconds in a swan boat, steer over the lotus flowers, ₹15 for each. It starts on the lake next to the player (a prompt shows within 80 m of a boat) or else at Marine Drive. While `boat.on`, `boating()` moves the player instead of `P.step()`, and `ashore()` puts them back on the road in the vehicle they came with, also when they start another job or tap उतरव. The best score stays on the device; challenge links use `?vs=boat.N`.

## Tractor and ploughing

The tractor is a vehicle like the others (`SPEC.tractor`, also in `VEHICLES` of `api/_lib/game-save.js`, or an online save would drop it) and keeps its speed off the road. `src/plough.js` is the job `plough`: 75 seconds on one stubble field of 25.5 by 16.5 m. Squares of 1.5 m under the tines turn into furrows (one instanced mesh). The score is the share ploughed; a whole field scores 100 plus the seconds left, which is also the number in the challenge link. It uses the free field next to the player, or `field` of the map in `src/places.js`.

## Paddy

`src/dhan.js`: the job `dhan`. Forty sacks are loaded at a village 800 m to 3.6 km from the buying centre, then a tractor with a trolley takes them there. A crash (`ev.crash`) or a bend taken too fast (`Trolley.step`) costs sacks; ₹15 for each that arrives, ₹3 for each second left (60 at most), ₹200 more for all forty. The trolley only follows the hitch: it does not push or hit anything. `PADDY` in `src/places.js` names the village beside which each centre (`kendra`) stands: 21 maps have one, and the tile is hidden on the others (Raipur, Bhilai-Durg, Naya Raipur). The centres are made up, so no price, quota or rule of the real purchase is shown. Challenge link `?vs=dhan.N`.

## Iron ore

`src/ore.js`: the job "लोहा ढोवव" on the Dalli map only. A truck is loaded with 20 tonnes in the yard at the mines and taken to a made-up siding at Dalli Rajhara station. Fast bends, driving off the road and crashes cost ore (at most 2 tonnes for one crash). The yard, the loader and the siding are made up. The mines are real.

## Jubilee Park

`src/jubilee.js`, Bhilai map, place `jubilee`. Asked for by a player. **Real:** where the park is (Sector 6, on Central Avenue beside a stream) and its outline, from the open map data; that it has a fountain, a flower garden and shady trees (joharcg.com). **Made up:** the gate, the paths and beds, the play corner, the butterflies and the fountain show. A travel page that gives it a lake, a zoo and 225 acres describes the park of the same name in Jamshedpur, so none of that was used.

What the player can do: swing (one push each time it goes forward), push the roundabout, go down the slide, find eight butterflies on foot, start the fountain show. The buttons appear by themselves near the play corner and the fountain; "Jubilee Park" in the menu starts the butterfly hunt from anywhere on the map.

## The land
`src/land.js`. The game counts on a flat map (x, z, and y above the ground); only the picture is bent. Every material asks a height map (one point every 16 m, 2.5 km round the player, a texture) how high the land is where a corner stands. So collisions, traffic, tasks and playing together did not have to change.

- Large shape: real heights (`far.bin`), one and a half times as high, never steeper than about 11 %. Waves, hills in forests and slopes beside roads are made up. Hills keep away from roads, houses, places and railway lines.
- Rivers lie 2.6 m lower than the land, ponds about 1 m; banks run down to them over 80 to 110 m. Bridges stay straight, metro lines too (everything more than 8.5 m above the ground).
- Cars feel the slope. `rough()`: village roads have bad stretches with potholes that shake the car and slow it down.
- Ground colours: red laterite, dry grass of December, green only in patches, bare earth on slopes.
- New surface that lies on the ground: wrap its material in `lies()`, and `supple()` its triangles (none longer than 16 m). New own shader: use `LAND` and `landUp()`. Names on the screen: add `W.land.up(x, z)`.

### Mountain roads (`src/ghat.js`, `Land.road()`, `Land.wild()`)
Where the land is hilly and far from rivers, railway lines, houses and falls (`calm()`), `high()` adds real mountains and roads run through them. `wild(x, z)` says how much of a mountain road a place is, 0 to 1.
- The land comes to the road: within 14 m of a road every point of the height map asks at the road's own spot, so the road lies level from side to side, and up to 50 m away it runs out into the mountain. `road()` is the mountain evened out over some 250 m, so what is higher is cut away and what is lower is filled up. Keep the 14 m: with less, a corner of a ground triangle beside the road rises and the ground covers the road.
- `ghat()` puts white stones with a black mark where the land falls away and a rubble wall where it rises. Road strips are cut every 6 m there.
- Fields bend with the ground; where it is too steep there is none (`uneven()`).
- Slopes are mostly 4 %, one in ten more than about 12 %. Mountains, stones and walls are made for the game, not map data.
- `tools/gh.js` measures and shows them.

### Ghat run

`src/downhill.js`, job `ghat`. A timed drive down a real mountain road on 49 maps, 2 to 4 km each (`COURSES`, found by tools/gc.js: forest, bends, drop). The roads are real; the race, gates, arrow boards and courses are made up. Maps without a mountain road (large cities, the plain) send the player to `BEST`, the Chilpi valley.

- Points about every 480 m, medals by average speed (gold above 18.5 m/s, silver 15, bronze 11). No ranking.
- The ghost is the player's own best run on that map (a point every quarter second), kept on the device for the last six maps only.
- With friends on the same map the countdown runs to the next full 20 seconds of the clock, so everyone who presses start in the same 20 seconds drives together. It relies on the clocks of the devices.
- A challenge link carries the time: `?vs=ghat.<tenths of a second>`.
- Check: tools/gr.js drives a course twice with a robot.

## Boat to the falls

`src/fallboat.js`, job `fallb`, only on the map chitrakot (other maps travel there). Out from the jetty, against a stream that grows towards the falling water, ten seconds in the spray, back. Time counts, no ranking. The boat keeps 7 m away from the falling water. Boats really go out there; the jetty, the boat, its people and the stream are made up. The falls themselves (`falls.js`) are not touched. `#wet` is the water on the glass.

## Temple yards

`src/yard.js` gives every temple on the ground a yard, so that it belongs to its place: stone floor, low wall, gate with marigolds, a way to the road, a peepal with a round seat, a lamp tower, a tulsi and a flower seller where there is room. The floor takes the shape of the free ground and stops before houses, roads, rails and water. All yards are our own drawing, not the real ones. A wall that would shut a temple off is left out; `tools/yw.js` checks that every door can be reached on foot (all 71 maps).

## Nothing cuts into anything (`part-buildings.mjs`)
- Run `node part-buildings.mjs <map>` after `build-map.py`. The boxes in the map data overlapped (one house in eight by more than 30 cm); it moves walls apart by 30 cm, takes slivers away and keeps houses off the roads. Numbers of buildings stay the same, so nothing that points to a building breaks.
- In the game, `yield()` clears ordinary houses in which a gate, wall or pillar of a place stands.
- Roads on hill maps follow `road()` in land.js from start to end; a pond lifts a road only at its edge. `tools/st.js` measures how much road is steeper than 18 % (goal: under 0.1 % on average).
- `tracks()` in sites.js keeps fronts of stations and malls off the railway; `tools/fr.js` checks it on a map.
- Road layers lie .08 to .17 m high and get their order from that height (`LAND_STEP` in land.js). Anything above .2 m counts as one height there, so keep new road layers below that. The numbers in `lies()` belong together: ground and grass must stay further back than roads.
- `mouth()` ends the lines of a road where another one crosses or joins. Sand lies only on the outer edge of main roads.
- `tools/ov.js` counts what overlaps, `tools/dr.js` and `tools/jn.js` show roads and junctions.

### Straight things on uneven land (`Land.zones()`, `Land.track()`)
- The large cities (Raipur, Durg-Bhilai, Bilaspur, Nava Raipur, Rajnandgaon) are level (`land.plain`), as they really are.
- Elsewhere the land adjusts to what is built: level under metro stations, temples and other places, hills with steps or a ropeway, and runways. Metro and railway lines get a track of their own, never steeper than 3.5 %; the land beside them is cut or filled. Large lakes run out gently at the shore.
- Waterfalls and dams keep the land they were cut into (`free()`).
- Bridges run straight from bank to bank (`Edge.span()`, `Edge.bank()`): the land under them is taken off their height. On level maps their height is used as it is.
- Whoever adds something long and straight: push its middle and half length to `land.stops` or its points to `land.lines`, then `land.fresh()`.
- Roads are never drawn nearer to the eye than they are (`lies()` minus the layer step stays above 0), otherwise they cover wheels and feet.
- `tools/zz.js` measures station tilt, slopes of metro and roads; `tools/ms.js` and `tools/cw.js` show stations, hills and wheels.

### Dams (`src/valley.js`, `src/dam.js`)
`valleys()` digs the valley below each of the 17 dams, levels the crest and brings the hills around the lake up to the lake, so the lake lies high on one side and the river low on the other. The chute falls down the slope with moving water (`spill()` in falls.js) into a pool, from which the stream goes on. Houses and trees leave the chute. Shapes and heights are made for the game, not map data.

### Waterfalls (`src/falls.js`)
`LIST` holds every fall: spot, the way the water flows, height, width, how far the lip bends back (`b`, `r`), steps in the rock (`n`, `d`), how much of the lip carries water (`k`), and for spots without a river on the map a stream of our own (`up`, `dn`: bend and length). The spots were searched on the map: on a real river if one is near, no road or place in the way, a road close by to look from.
`carve(W)` runs before anything is built: it adds pool and stream to the water of the map, clears the houses there and adds a hook to `land.shape`, so that the land above the lip stands `h` metres higher and falls back to its own height over a few hundred metres. The rock, the falling water, the spray and the shrubs on top are meshes with real heights (`LAND_FIX`, `land.pins`), everything else simply lies on the land. The rock can't be entered from above or below. Heights and shapes are made for the game and are not measured.
Look at them with `tools/fl.js` (one fall, six views, `window.FI` picks it) and `tools/fa.js` (all falls of a map).

## Jungle Safari

`src/safari.js` (place, bus, boat, gates, zoo, rules) and `src/beasts.js` (18 kinds of animals and two birds) build the Nandanvan Jungle Safari on the Nava Raipur map. "Jungle Safari" on the title screen and in the menu leads there from every map.

Real, with sources: the outline and the lake (open map data); four parts for deer and antelopes, sloth bears, tigers and Asiatic lions, buses through double gates, a boat on the lake, a zoo beside it, and which animals live there (yearly reports to the Central Zoo Authority, cza.nic.in, AR_nandanvansafari_2122 and AR_nandanvan_2324; raipur.gov.in; ETV Bharat).

Made up: where the four parts, the road, the fences and the eight pens lie inside the outline, all looks, and how many animals one meets. The panel in the game says so.

The bus drives by itself along `ROAD`, waits for the gates, slows down when an animal is near, and the camera turns to it. "Next zone" skips ahead. The whole ride takes about ten minutes. Own vehicles may use the road and the gates open for them; nobody walks in the four parts, the guard brings the player back to the plaza. Animals stay inside their fence, keep off the road, and cannot be hurt.

`ZONES`, `ROAD`, `SAIL`, `WALK` are points on a plan (x right, y down, 1.483 m a step), turned into map places by `LL`. `W.bare` keeps trees off road, path, fences and pens; `W.forest` puts more trees inside the outline.

## Fair

`src/fair.js` builds one made-up winter fair on each map (`mela` in `src/places.js`): gate, stalls, strings of lights, a merry-go-round and a giant wheel. `plot(..., hollow)` picks open ground that faces a road and leaves it open to walk on. The job `wheel` is one round on the wheel (27 s, no score); the camera sits just in front of the rim, inside a rail that is only drawn during the ride. The fair is not a real event, and the prompt says so.

## Balloons

`src/balloons.js`: the board at the fair and the job `pop` (20 s). Sixteen places, balloons come up at random and go away again; gold ones are quicker and count 3. A tap is matched to the nearest balloon on the screen, with some room round it for thumbs. Challenge link `?vs=pop.N`.

The day button goes through `TIMES` in `sky.js`: morning, evening, night, rain, fog. `mist` on a time sets how far one can see.

## Logo

Our own, with the second name छत्तीसगढ़िया सफर below: the head line of रइपुरिहा is a black and yellow kerb with an auto driving on it. `art/make.py` draws it (letters from Baloo 2, open font licence) as SVG; `#logo` and `#auto` in `index.html` are the same drawing; `art/og.js` makes the icons and the link picture. `src/icons.js` has the small drawings on the menu tiles.

## Folk dance

`src/nacha.js`: a ring of dancers with two drummers at the fair, always there, and the job `nacha` (30 s): marks run along `#beat` to a ring, a tap within 0.085 s counts 2, within 0.17 s counts 1. Drums (`Sound.dhol`) and the tune are our own, made in code. Dancers are in `folk` (`dance: 1` is arm pose 4). Challenge link `?vs=nacha.N`.

## Roadside fires

`src/bhurri.js`: भुर्री, small fires with people warming their hands, after dark from 15 November to 15 February (India date), near the crossings listed in `sites.js`. The men join `folk` only at night (`warm: 1` picks arm pose 3 in `people.js`). One flame mesh is moved to the nearest fire.

## Christmas and New Year

`src/festive.js` is only built from 20 December to 5 January (India's date, `season()`): strings of lamps on the malls and big shops, a tree in front of each, lamps round Jaistambh and the clock towers, and cloth arches over some roads that wish a happy new year. Two materials take turns to twinkle.

## Weekly market

`src/haat.js`: 24 vegetable stalls under tarpaulins on open ground, one market on each map (`haat` in `src/places.js`). Made up, not a real market.

## Airports

- `src/airport.js`: Raipur, Bilaspur, Jagdalpur, Ambikapur and Bhilai (2 January 2027: the real airstrip at Nandini, place id `bhair`; its terminal, hall, tower, planes and flights are imagined, no regular passenger flights are known there, and its owner is not named. For it the map `bhilai` reaches 21.312 north instead of 21.275, and `rdurg` begins there). Runways, aprons and taxiways follow open map data (Overture); a runway may be shorter in that data than it is said to be. The plane, the tower, the halls, the parked aircraft and the flight itself are imagined, and the game says so. No airline is shown.
- "Fly from an airport" in the menu brings the player to the airport of the map, or of the nearest map that has one. Flights to the other three airports go through `travel(k, 'air')`; `sessionStorage.air` holds the vehicle, time of day and camera, and the plane lands on the next map. "Fly it myself" is free flying: gas is up, brake is down. It cannot crash, turns round before the edge of the map and lands by itself on the button.
- `airfield()` clears houses, trees and fields from the runway (`W.open`). In the air `seeFar()` lets the eye go further.

## Mountains on the horizon

`far.py` (work folder tools) reads the open elevation tiles ([Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) on AWS; in India SRTM and GMTED2010, which must be credited to the U.S. Geological Survey, see the credits in `src/index.html`) around each map and writes `data/<map>/far.bin`; `src/far.js` draws it as three bands of ridges behind the houses. The shape and direction of every ridge are real. They are drawn up to four times as high as they are, because a true 600 m hill 20 km away is only a thin line; that is made up for the game. The ridges are hidden in fog and indoors, and a map without `far.bin` works without them.

## My district

`src/zila.js` holds one short text for each of the 33 districts (what nature it is known for) and the way over the roads from any map to any other. "My district" in the title and the menu lets a player pick a district, go there at once, see its best known natural place, or drive there: a purple line leads to the road into the next map, map after map (`guide()` in `src/main.js`). "Skip ahead" opens the next map on the way. The choice stays on the device (`zila`, `tour`). `src/nature.json` (highest land, share of trees) is computed by `nature.py` from the elevation tiles and ESA WorldCover.

Natural places added with it: Damau Dhara, Kari and Dangari waterfalls, the Crocodile Park of Kotmi Sonar, Rajmergarh, the Bailadila Range, Phutka Pahar, Shishupal Pahar, Raigarh's nature park, Gaurlata and Kopra Reservoir (the first Ramsar wetland of Chhattisgarh). The spot of Gaurlata comes from the height data. The gates and the look of the falls are made up. `tour.cjs` (tools) drives a guided tour over the borders.

## Shop forecourts

`forecourt()` in `src/world.js` paves the ground from a shop front to the road (at most 15 m) and parks a few bikes there. `paved(x, z)` keeps grass, bushes and trees off it.

## On the home screen

`src/app.webmanifest` and the two icons let a phone keep the game like an app (only in the site's own copy). Chrome tells `boot.js` when that is possible; the menu then shows a button for it. On an iPhone it is Share, then Add to Home Screen; Safari has no button for this, and the game starts there with its own, empty progress.

## Prettier streets, the map under the fingers, games at places

- `src/bloom.js`: `avenue()` plants rows along roads (each street has its own pair of trees, picked from its name), bougainvillea and benches between them; `porch()` puts rangoli and pots in front of houses, `mural()` a painting of dancers on side walls, `Flutter` butterflies near shrubs. `median()` in `modern.js` now also plants towns. `earth()` in `geo.js` mixes grass into the open ground; on phones the ground picture is only tinted. All of it is placed by chance. After changes compare triangles on `q=mid`: pots and paintings are inside every house square, so a few triangles more there cost a lot.
- `src/mapview.js`: drag, pinch, wheel, double tap, keys for the big map and the map of all maps. `paintFull()` in `main.js` paints one window; `fullMap.v` is `[left, top, scale]` of the last picture. Close up it draws the houses. The chips (`lay`, kept on the device) hide kinds of places.
- `src/fun.js`: stalls and five kinds of games. `SPOTS` says which game stands at which place of a map; every map has its own list, and a map without one has no stalls. A new game is a class with `step, draw, down, key, top` and `over`, `n` when it ends; add it to `GAMES` and `make()`. The stalls are made up. Questions of the quiz: facts from school books only, the right answer first.

## Campuses

`src/campus.js`: 18 buildings of eight colleges and universities on four maps (`BUILD`). Position, outline and most names are from open map data; floors and facts from the colleges' own pages and Wikipedia. The rooms, the people, the colours of most buildings and the porches are made up, and the game says so on the way in. No logos.

- `campuses()` picks the map building nearest to the coordinates, colours it and the pieces that touch it (`W.campus`), looks for the wall with the most open ground and puts a porch, a name, a flag and students there. A last number in a `BUILD` row forces a wall when the best one lies in a closed yard. A pond before the door gets a paved way (`W.dryland`).
- `Campus` is the inside, one plan for all: reception, a corridor and five rooms. Kinds of rooms: `klass, hall, lib, pc, chem, can, office, draw, work`, written as `kind:Hindi:English` to give one its own name. A new kind needs a line in `ROOM`, its furniture in `open()` and, for a button, a line in `DO` and an answer in `study()` in `main.js`.
- The classes are the quiz of `fun.js` with the questions in `LESSON`; the right answer stands first.
- Seen campuses are kept on the device (`campus`).

## Food carts

`crush()` in `src/loose.js`: a vehicle faster than 2.4 m/s flattens a food cart (`thela`), its load, boards and wheels fly as loose things. Vehicles of friends do it too, on each player's own screen. The flat cart lies there until the player is 170 m away. Only pure white parts of a loose thing take the colour of the piece (`paintOnly`).

## Words on buttons

Buttons and menu controls are in English first, with a small Chhattisgarhi line under it where there is room (asked for on 27 December 2026). Names of places, signs, what people say, temple words and the game's name stay in Chhattisgarhi. `mBtn(do, value, chhattisgarhi, english)` in `main.js` puts the two in that order.

## Touch controls of the app

The Android app (`?app=1`; for tests also `?touch&pad`) has its own controls, `src/pad.js`. The website keeps the pad and the buttons of `index.html`.

- Driving: the left thumb may land anywhere on the left side and slides to steer. The middle follows the thumb, so turning back works at once. Or two arrow buttons (menu, Controls).
- On foot: the same place is a stick. The hero walks where it points, seen from the camera, and runs when it is pushed right out. The camera turns in slowly.
- Right thumb: large brake and gas next to each other, the thumb may roll from one to the other. "Gas stays on": one tap on gas keeps the vehicle going until the brake.
- Saved as `steer`, `sens`, `gasstay`. Keyboard and gamepad still work.
- Test with real touches: `pad.cjs` (and `padx.cjs` for boat, tractor, home) in the tools folder.
