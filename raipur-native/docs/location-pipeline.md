# How a place is made

1. **Real map.** `bake_map.py` reads roads, footprints, land use, water and places from Overture Maps (OpenStreetMap, Google and Microsoft footprints). Nothing is loaded from the network in the game.
2. **Zone entry** in `tools/zones.json`: centre, size, the main roads (so that they get width, footpath and shops) and named places. Coordinates in the game are metres from the centre: x east, z south, y up.
3. **Roads.** Centre lines get a width by class; main roads are two carriageways with a raised divider where the map has two lines. Roundabouts come from the ring in the map: island radius, lane width, kerb. A signed-distance picture (25 cm) gives the ground shader soft, worn edges.
4. **Houses.** Every footprint is kept. Storeys come from the data where given, otherwise from size and distance to a main road. A front grammar places windows, doors, chhajjas, balconies, shutters, signs, AC units, pipes, water tanks and bare rods on the edges that face a road.
5. **Street.** Poles and sagging wires along the road, lamps, trees (neem, peepal, ashoka, gulmohar, palm), parked vehicles, thelas, cows, dogs, chairs, sacks.
6. **Shade.** Contact shade, lamp light and dirt are baked into small pictures, so that they cost nothing on a phone.
7. **Notes** in `docs/locations/<place>.md` with sources, measured numbers, and what is a guess.

## Checks before a place counts as done

- Ring radius, road widths and the angle of every arm against the map (`bake_map.py ... --draw`).
- Pictures at eye height for day, evening, night and rain: nothing floating, no flicker between surfaces, no stretched textures.
- Robot drives with auto, scooter, bike and car finish a fare, no tipping over.
- Draws and triangles per level: low under 450 and 0.7 M, medium under 800 and 1.3 M, high under 1,100 and 2.6 M.

## Places without a roundabout

Leave out `ring` in `zones.json` and give `widths` per road class. `bake_city.py` then sets crossings and signals where the map has them, compound walls (`walls`), name boards (`board` in `signs.json`), and a `clock` or `skywalk` if the zone has one. Each zone has its own sign sheet (`signs_<zone>.webp`) and a `game` entry with start, parked vehicles, the turn of the menu camera and the way to the next place.

## Places on a lake

Give the zone a `lake` entry (path width, fountain, flagpole, letters, jetties, number of boats, market stretch, gurudwara). `bake_lake.py` follows the mapped shore: paving, railing, lamps, trees, stalls and boats. Footpaths of the map are then not drawn as roads, and no grass grows on paving or water.

A zone with a `statue` entry also runs `bake_statue.py`: the land at the end of the causeway becomes a garden with the statue (`at`, `yaw`) and `gates` (`[x, z, yaw]`). `stadium` is a point on a mapped playing field that gets stands, `arena` a point in a mapped sports hall. `python kit_statue.py <poly haven folder> <picture>` draws the statue alone.

## Places with a railway

A zone with a `rail` block in `zones.json` also runs `bake_rail.py`. It needs the Overture tables `segment` (rail), `infrastructure` (platform, parking, stairs, bridges) and `building` (train_station).

- `axis`: direction of the platforms. `dip`: centre, inner and outer radius and depth of a road under the tracks. `shed`: from where to where roofs stand. `boards`: where name boards stand. `court`: the paved yard in front (from, to along the building; from, to away from it).
- `zone.json` then holds `rail.ways` (a line for each track that trains use), `rail.crowd` and `rail.clock`.
- Test a walk or a drive along given points: `-- --test --zone=station --drive=walk --from=x_y_z_yaw --way=x_z,x_z`.

A halt without a station building in the map gives `stn` (`[x, z, length, depth]`): a low building of its own is set there (`HALT`), and every mapped track is a way for trains. `steps` adds stairs of the footbridge that the map keeps in another table.

`style: "dj"` takes the second station building (`kit_djn.py`: flat roofs, fins, a glass hall) instead of the one with arches; both stand on the same plan. Walk up one staircase and onto the bridge in every new place: the deck has to end where the steps begin, or its edge stops people.

## Flyovers to drive on

A zone with a `fly` list runs `bake_fly.py`. Course, ends and which bridge lies on top come from the map (`is_bridge`, level).

- Each entry: road class `cls`, the axis it follows (`x`, `z`, or `s` for one that bends: metres from its start), width `w`, and `prof`, `[[x, z or metres, height]...]`. `all` (`[from, to]` as shares of the line) makes a longer part of the line the flyover than the map marks as a bridge. Keep slopes under 5 %, and 4.5 m free above every road and 5.9 m above rails.
- The bake makes the deck, walls, lines, lamps, piers that keep off roads and tracks, solid ramps below 5 m, a paved space under the deck with parked vehicles and carts, and edges with a height `h` per point, so that traffic and the guide line use the flyover. People walk below.
- Drive over each one in both directions: `--from=x_y_z_yaw --way=x_z,x_z,...`.

## Old markets

`bazaar`: `[[x, z, radius]...]`. `bake_bazaar.py` sets rows of small shops along the mapped lanes where the map has no outlines, with carts, stalls, people and paper flags.

`fields`: `{turn, size, keep}`. `bake_fields.py` divides open land at the edge of a town into plots with low earth banks, crops, straw stacks, tube wells and trees. The map has no plots, so these are our own. Crops are drawn only near by (class `f` in `world.gd`); far fields keep their colour.

Small options for odd roads: `shift` leads a road a little aside where two lines run closer than their widths, `join` ties a loose end to another road, `close` (default 5 m) sets how wide a gap between main roads is paved over, `corners` keeps things off the corners of narrow lanes.

**After every bake run `godot --headless --path game --import`**, or the old light and road pictures are drawn.

## Temples, water tanks, ghats

`zones.json` can name buildings that must not look like houses. `bake_temple.py` takes them out of the row of houses and builds them on the same plot, with the front towards the nearest road.

- `temples`: `[x, z]` or `[x, z, "mandir_b"]` (white). A plot too small for a porch gets a wayside shrine.
- `tanks`: overhead water tanks. `ghats`: `[x, z, length]`, stone steps at the nearest bank of a pond.

Place and plot are map data (names from OpenStreetMap and Overture places; where the name's point lies beside a house, the nearest house is used). The form of every temple is a general one of the region and not a copy, and no deity is shown.

## Planned towns (Bhilai)

- `township`: low quarters in a few pale washes (`paint`), shops only inside `markets` (`[x, z, radius]`), more trees (`trees`) and plain open ground between the houses (`open`).
- `plazas`: polygons that are paved for walking, such as a market centre.
- `memorial: "globe"`: the globe from `kit_steel.py` with a garden on the island. `tools/globe.txt` is its land mask, drawn from Natural Earth (public domain).
- `game.flood`: lights at a monument at night, `[x, y, z, range, strength]`.

## Beside a factory

`steel`: `gate` (`[x, z, yaw]`), `loop` (id of the road through the gate), `works` (`[piece, x, z, yaw, scale]`), `cycles`, `people`. `bake_steel.py` leaves out roads, rails and houses on the mapped industrial land, draws a wall along its edge and fills it with pieces of our own. Never copy the inside of a real plant.

## Places with a bus stand

A zone with a `bus` block runs `bake_bus.py`. The outline (`bus_station`), its lanes and the plots come from the map.

- `halls`: middle points of the mapped buildings that become open halls. `front`: numbers of the halls that look at the main road on one side; no buses stand there.
- Buses fill the bays beside the halls and keep the mapped lanes free. Signs with `town` in `signs.json` are the names on the buses.
- `zone.json` then holds `crowd`, the spots where people wait (`crowd.gd`; the railway station uses the same).
- `--buses=1` in a test drive turns most of the traffic on main roads into buses.

## Places on a river with bridges

A zone with a `river` block runs `bake_river.py`. The outline of the river and the bridges come from the map.

- `deep` and `bank`: how far the sand lies below the street, and how wide the slope is. The bed is a mesh of 5 m squares with sand banks and two shallow streams; the bridges stay at street level on beams and piers.
- `walk`: stretches of the bank `[[x, z], [x, z]]` with railing, lamps, benches and paving. `gaps`: openings in it, wide enough to drive down. `steps`: `[x, z, width]`, stone steps to the sand. `cricket`: wickets on the sand.
- `rounds`: `[x, z, piece]`, small roundabouts of the map, with kerb, garden and a lamp or flag mast in the middle.

## A ghat with a hanging footbridge

`ghat` (needs `river`): `bank`, `garden`: two points on the river's edge; the bake follows the mapped edge between them. `jhula`: both ends of the footbridge. `bake_ghat.py` sets flights of steps side by side with low walls between, pavilions, umbrellas, sellers, boats where the water is deep enough, floating lamps, people on the steps (with their height) and a garden. `river.span` is the smallest outline of a road bridge that counts (default 300 m, lower it for a narrow river). Test the footbridge with `--drive=walk --way=...`.

`jayanti`: an open stadium: `at`, `half` (half width), `end` (length of the round ends), `straight` (half of the straight part), `roof` (how far the roof reaches along the west side), `pavilion` (metres south of the middle), `way` (paved approach). `cricket`: a point near the mapped ground. `courts`: how many tennis courts to place on the mapped tennis ground. `woods`: one tree on so many square metres of mapped forest. All in `bake_stadium.py`, `kit_stadium.py`.

After a bake run `check_blocks.py <zone>`: it lists solid blocks that stand in a lane. Piers under flyovers and bridges show up there too and are right.

## District towns (all 33 districts)

`district.py` writes the entry of the main crossing of each district town by itself. Raipur, Bhilai and Durg are made by hand and only get their ways out. Towns in `BYHAND` (Bilaspur) began here and are now made by hand, so their entry is not written again.

1. Get the Overture tables for about 700 m round each chowk (one folder per town) and the list of chowks of the web game (`raipur-game/src/places.js`).
2. `python3 district.py <folder> <places.json>`: takes the strongest crossing near the chowk, widths by road class, temples that the map names, steps at ponds where the bank is free, room for the vehicles, a free view for the menu, and one way out per neighbour in about its real direction (`LINKS`). It also writes `game/data/places.json`, the list behind "जगह बदलो".
3. `python3 signs.py <fonts> div0 ... div4`: one sign sheet per division with the chowk boards and town names.
4. `python3 bake_map.py <folder>/<town> <town>`. Half size is 400 m.

Zones are packed (`pack.py`): numbers are rounded to 4 mm and packed with zstd, about a tenth of the plain size. `world.gd` unpacks them (`Pack`).

## In front of the doors

`tools/kit_yard.py` models what stands there (tulsi planter, water pots, washing stone, clay stove, chillies and papad that dry, clothes line, slippers, rangoli, bench) and writes `game/data/kit/yard.bin`, apart from the big kit file. `tools/yards.py [zone ...]` reads a finished zone and writes its `yard.bin`: run it after every bake. It keeps clear of roads, footpaths, houses, water and everything that the bake has placed. What stands where is our own choice, not map data. `home()` in `world.gd` says who may sit on the bench, stand at the plant or talk at the door; `crowd.gd` shows them near the player, not in the rain.
