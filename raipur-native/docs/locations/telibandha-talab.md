# Telibandha Talab (Vivekananda Sarovar), Raipur

Zone centre: 21.2395063 N, 81.6590362 E. In the game: x 0, z 0. The zone is 1,040 m square and holds the whole lake, its promenade (locally "Marine Drive") and GE Road on the north side.

| Part | Value | Source |
|---|---|---|
| Lake outline, paths, roads, houses | shore line, footpaths, one-way carriageways and footprints as mapped | OpenStreetMap, Google and Microsoft footprints through Overture |
| Flagpole | 82 m, national flag, since April 2016 | travel report on [Ghumakkar](https://www.ghumakkar.com/?p=104630); spot (south-west corner, about 21.2373 N, 81.6567 E) from the plus code 6MP4+WMH |
| Flag | 32 x 21.3 m | ratio 3:2 is the rule for the flag; the length is an estimate |
| "Mor Raipur" letters, food stalls, gurudwara opposite the lake | placed on the promenade and across the road | the same report |
| Lake built in 1835, musical fountain | | [Wikipedia](https://en.wikipedia.org/wiki/Telibandha_Lake) |
| Egg-shaped lamps | along the promenade | asked for by the project owner |

**Guesses.** No free photo could be opened from the build machine. So the exact form of the lamps, the railing, paving, stalls, boats, jetties, the letters' size and colour, the spot of the fountain and the form of the gurudwara's domes are our own design. Road widths (8.8 m and 12.6 m), storeys, colours and shop fronts are estimates. Shop boards use names from the map in plain letters, without logos.

**In the game.** Three kinds of boats lie on the water, stalls and tables stand along the market stretch, the fountain plays all day, and the lamps light paving, grass and leaves at night. A blue light on GE Road in the north-west leads to Ghadi Chowk.

Files: `tools/zones.json` (zone, `lake`), `tools/bake_lake.py` (promenade, railing, lamps, stalls, boats), `tools/kit_lake.py` (parts), `game/shaders/flag.gdshader`, `game/shaders/jet.gdshader`, `World.lake()` in `world.gd`, `game/data/telibandha/` (result).
