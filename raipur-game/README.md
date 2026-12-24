# Raipuriha (रइपुरिहा)

A free 3D driving game on the real roads of Raipur, DD Nagar to Telibandha. Runs in the browser, no server code.

- `src/` the game (Three.js). `world.js` builds the city near the player, `sim.js` drives everything, `main.js` holds jobs, screens and the loop.
- `data/` the map: `map.json` (roads, water, parks, railway) and `buildings.bin` (57,563 boxes, 8 bytes each).
- `build-map.py` makes `data/` from Overture Maps extracts (release 2026-12-16.0: segment, building, water, land_use, land), taken from the public `overturemaps-us-west-2` bucket for 81.57-81.69 E, 21.205-21.285 N. Needs pyarrow, shapely, numpy.
- `build.mjs` writes `guard/raipur/`; with a folder name it writes a stand-alone copy there.

What is real: road shapes, names and one-way directions, where buildings stand, lakes, parks, the railway, the 24 named places.
What is a guess: most building heights, all colours, shops, trees, parked vehicles, cows, which lanes are concrete, and the exact spot and shape of the clock tower, NIT gate, station board, lake flag and statue. Building outlines are simplified to rectangles and trimmed where they overlap a road.

Map data © OpenStreetMap contributors, Overture Maps Foundation, Google Open Buildings, Microsoft. The files in `data/` are a database derived from it and are available under the Open Database License (ODbL) 1.0: https://opendatacommons.org/licenses/odbl/1-0/
Font: Baloo 2, SIL Open Font License. No brand logos, no real people, nothing taken from another game.
