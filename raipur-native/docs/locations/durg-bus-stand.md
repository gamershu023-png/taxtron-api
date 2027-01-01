# Durg: bus stand, Station Road, Indira Market

Zone centre: 21.1905 N, 81.2820 E. In the game: x 0, z 0. The zone is 1,040 m square. GE Road crosses it in the south, Station Road runs from the south-west to the north, and the bus stand lies at x 57, z 374.

| Part | Value | Source |
|---|---|---|
| Roads, dividers, footprints, ponds, parks | as mapped | OpenStreetMap through Overture |
| Bus stand: outline (14,800 m2), lanes, plots of the buildings | as mapped | the same |
| Names of places and of ten shops and boards | position from the map | the same |

**Guesses.** No free photo of the bus stand was found. The three open halls stand on mapped plots, but their look, the bays, the number of buses and their colours are our own design. The buses show no operator, and the town names on them (Raipur, Bhilai, Rajnandgaon, Balod, Bemetara) are not a timetable. The steps at three ponds, house heights, colours and road widths are estimates too.

**Left out.** City Center Mall, the stadium and the district hospital stand as plain buildings on their plots. Shri Krishna Pranami Mandir is named on the map, but no footprint matches it, so it has no temple building. The map also names an artwork at Luchki Para without saying what it is.

**In the game.**
- People wait on the platforms and at the stalls, near the player only.
- Country buses drive on the main roads here and in every other place.
- A blue light on GE Road in the east leads to Globe Chowk in Bhilai.

Files: `tools/zones.json` (zone, `bus`), `tools/bake_bus.py` (yard, halls, bays), `tools/kit_bus.py` (buses), `game/scripts/crowd.gd` (people), `game/data/durg/` (result).
