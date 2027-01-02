# Bhilai: BIT Chowk and the main gate of the steel plant (`ispat`)

Centre 81.383003, 21.197091 (middle of the roundabout that the map calls BIT Chowk). Map square 1,160 m.

## From the map (OpenStreetMap through Overture, release 2026-12-16)

- BIT Chowk: ring of 24 m radius. Equipment Chowk: ring of 18.7 m, 738 m away along Central Avenue.
- Central Avenue and Forest Avenue as two carriageways each, the road to the main gate with its turning loop, the two parts of the Bhilai Institute of Technology with all building outlines, service roads on the town's side.
- The gate stands at the two points that the map marks "Main gate".
- The edge of the plant's land. The boundary wall follows it, 7 m or more from every road.

## Our own, on purpose

- **Everything behind the wall.** This is a working steel plant, so its real roads, rails, buildings and their places are left out. The furnaces, chimneys, cooling towers, sheds and the gas holder are a general steel works (`tools/kit_works.py`), set where they look good from the road (`steel.works` in `zones.json`; rows of sheds fill the rest).
- The form of the gate, its cabins and barriers, the cycle sheds, and the ladle on BIT Chowk. No free photo was found. The gate carries the plant's name in plain letters and no logo.
- House fronts, heights and colours.

## Made for this place

- `tools/bake_steel.py` (wall, gate, works, cycle sheds), `tools/kit_works.py` (11 new pieces, the bicycle among them).
- `shaders/smoke.gdshader`: smoke and steam from every chimney in one draw call; list `smoke` in `zone.json`.
- At night the lamps under the gate roof, the furnace openings and the red lamps of the chimneys are lit.
