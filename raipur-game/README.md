# Raipuriha (रइपुरिहा)

A free 3D driving game on the real roads of Raipur, DD Nagar to Telibandha. Runs in the browser, no server code.

- `src/` the game (Three.js). `world.js` builds the city near the player, `sim.js` drives everything, `main.js` holds jobs, screens and the loop, `places.js` the 24 places, 6 old shops, 2 shops at Gole Chowk, 5 big shops and the gate, `sites.js` builds the malls, D Mart, Vishal Mega Mart, Jaistambh, the town clock and the locked gate to Bhilai and Durg, `people.js` riders, walkers and animals, `life.js` coins, birds and tyre marks, `extra.js` the rain, the train, the radio and the traffic lights, `post.js` the last picture step on stronger devices.
- `data/` the map: `map.json` (roads, water, parks, railway) and `buildings.bin` (57,563 boxes, 8 bytes each).
- `build-map.py` makes `data/` from Overture Maps extracts (release 2026-12-16.0: segment, building, water, land_use, land), taken from the public `overturemaps-us-west-2` bucket for 81.57-81.69 E, 21.205-21.285 N. Needs pyarrow, shapely, numpy.
- `build.mjs` writes `guard/raipur/`; with a folder name it writes a stand-alone copy there.

What is real: road shapes, names and one-way directions, where buildings stand, lakes, parks, the railway, the 24 named places, the names and areas of the 6 old shops.
What is a guess: most building heights, all colours, shops, trees, parked vehicles, cows, which lanes are concrete, where the traffic lights stand, and the exact spot and shape of the clock tower, NIT gate, station board, lake flag and statue. The old shops' fronts, colours and signs are made up; no logo is copied. Building outlines are simplified to rectangles and trimmed where they overlap a road.

Map data © OpenStreetMap contributors, Overture Maps Foundation, Google Open Buildings, Microsoft. The files in `data/` are a database derived from it and are available under the Open Database License (ODbL) 1.0: https://opendatacommons.org/licenses/odbl/1-0/
Font: Baloo 2, SIL Open Font License. No brand logos, no real people (the one exception is the public bust of Deendayal Upadhyaya at Gole Chowk, DD Nagar: 3 m round, 1 m high platform with grass, as described by a local), nothing taken from another game.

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
Phones start on low: no rain sheen, leaves, shadows, mirror picture or picture effects. Mid and high can be picked in the menu; computers start on high. Basic is the last step down (no array textures, plain sky) and is never offered, only fallen back to. The game steps down by itself when it runs under 27 frames a second.

When the graphics chip gives up, the browser shows a white page with only the buttons. `rescue()` in `main.js` catches that (and a picture of one flat colour), remembers one level lower and opens again at the same spot. `run` in the saved settings marks a visit that died before it ran well, and the next one starts a level lower. If 3D can't start at all, a button to open again is shown.

## Big shops, chowks and the gate

Positions of City Center Mall (Pandri), Lalganga Shopping Mall, D Mart and two Vishal Mega Marts come from Overture places. Their fronts are drawn from imagination with plain letters and no logos; the posters are made up. D Mart has no building in the map data, so it stands on the nearest open ground. Magneto, Ambuja City Centre, City Mall 36 and Colors Mall lie outside this map.

Jaistambh follows [Jaistambh Chowk, Raipur 2018](https://commons.wikimedia.org/wiki/File:Jaistambh_Chowk,_Raipur_2018.png) on Wikimedia Commons, used only to look at; the picture is not in the game. The town clock at Ghadi Chowk follows its description on Wikipedia (about 50 feet, a six-foot clock, a bell turret); its colours are a guess. Its hands show India time and its tune is our own.

The gate stands on the ground before the railway flyover on the road towards Bhilai and Durg. It has no opening date, in the game or anywhere else.
