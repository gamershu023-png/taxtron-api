# Power House, Bhilai

Zone centre: 21.2090 N, 81.3775 E. In the game: x 0, z 0. The zone is 1,040 m square: GE Road with its flyover, the Power House flyover (Nandini Road) under it, Bhilai Power House station, Circular Market and a part of Camp 2.

| Part | Value | Source |
|---|---|---|
| GE Road flyover: two one-way carriageways, 673 m, level 2 at the crossing | as mapped | OpenStreetMap through Overture |
| Power House flyover: two-way, 751 m, level 1, over GE Road's service roads and the railway | as mapped | the same |
| Service roads, lanes of Circular Market, houses | as mapped | OpenStreetMap, Google and Microsoft footprints |
| Three tracks, two roofed platforms, covered footbridge with stairs | as mapped | OpenStreetMap |
| Names of shops, hotels and markets | points | Overture places |

**Guesses.** No free photo was used. Our own: heights of the flyovers (13.8 m and 8.6 m, from the clear height a road and a railway with overhead line need), piers, walls, the orange band and the lamps; the look and exact spot of the station building (the map has the station as a point only); the rows of shops, carts and flags in Circular Market (the map has the lanes and a few large outlines); road widths, storeys, colours and fronts. The tracks lie in a shallow bed, as at Raipur station.

**In the game.** Both flyovers can be driven, by the player and by other traffic. Trains pass on three tracks. Ways out lead to Globe Chowk and to Raipur (Gol Chowk).

**Checks (1 January 2027).** Auto and car over the GE Road flyover, bike and scooter over the Power House flyover, end to end, highest points 13.8 m and 8.65 m. In 260 s of robot driving three vehicles finished one or two fares; the fourth drove 1.9 km without an end. Nothing tipped over. Pictures at day, evening, night, rain and with the simple renderer. Heaviest view (market): low 430 draws and 0.62 M triangles, medium 794 and 1.43 M, high 1,412 and 2.74 M, so medium and high are a little over the aim. No real phone yet.

Files: `tools/zones.json` (`powerhouse`), `tools/bake_fly.py`, `tools/bake_rail.py` (`HALT`), `tools/bake_bazaar.py`, `game/data/powerhouse/` (result).
