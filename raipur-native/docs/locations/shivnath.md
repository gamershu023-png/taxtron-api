# Shivnath river, Durg

Zone centre: 21.1655 N, 81.2459 E. In the game: x 0, z 0. The zone is 1,040 m square, west of Durg on the road to Rajnandgaon: the river with two bridges, a village on the west bank, a gurudwara on the east bank, farmland all round.

| Part | Value | Source |
|---|---|---|
| River, about 180 to 200 m wide | as mapped | OpenStreetMap through Overture |
| Newer road with its bridge (secondary, two-way) | line as mapped, led up to 7 m aside in the middle | the same |
| Older road with its bridge (unclassified, two-way) | as mapped; its loose east end (30 m) joined to the newer road | the same |
| Village lanes, houses | as mapped | OpenStreetMap, Google and Microsoft footprints |
| Shaheed Baba Deep Singh Ji Gurudwara, Solanki Krishi Farm, Arun Agriculture, Marry Gold Marriage Resort | points | Overture places |

**Changed on purpose.** On the map the two roads run about 11 m apart, which is too close for two bridges with footpaths, so the newer one is led aside (`shift` in `zones.json`).

**Guesses.** No free photo was used. Our own: the form of both bridges (piers, railing, lamps), depth and sand banks, the steps at the water, the domes, colour and flag of the gurudwara. The map has no fields, so plots, earth banks and crops are ours, chosen for January in this region: wheat, gram, vegetables, rice stubble, straw stacks, tube wells. Road widths, storeys, colours and fronts are estimates.

**Checks (1 January 2027).** In 250 s of robot driving auto, scooter, bike and car finished two or three fares each; the auto drove the older road over its bridge to the joint, the car crossed on the newer bridge. Nothing tipped over. Pictures at day, evening, night, rain and with the simple renderer. Heaviest view looked at (gurudwara from the road): low 266 draws and 1.05 M triangles, which is over the aim of 0.7 M; high 604 and 2.13 M. Fields: low about 200 and 0.2 M. No real phone yet.

Files: `tools/zones.json` (`shivnath`), `tools/bake_fields.py`, `tools/kit_farm.py`, `tools/bake_river.py`, `game/data/shivnath/` (result).
