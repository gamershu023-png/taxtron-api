# Maitri Bagh, Bhilai (`maitri`)

The zoo and garden in Maroda, at the south end of the Bhilai township. Opened in 1972 as a sign of the friendship between India and the Soviet Union; kept by the steel plant of the town. Known for its white tigers, the lake with a musical fountain on an islet, and the toy train.

## What is real (OpenStreetMap through Overture Maps, release 2026-12-16)
- centre 81.3531 E, 21.1705 N; half side 520 m
- the border of the garden, the lake (16,185 m²) and its islet
- the service roads and the entry path from the north-west, which crosses the border where our gate stands
- the straight avenue and the round place at its south-east end
- the outlines of about forty sheds and houses inside, and all streets and houses around it

## What is our own design
- which animal lives where, the shape of the enclosures, moats, rocks, dens and the bird house
- the route of the railway (1,006 m), its station, the engine and the coaches
- the gate, the wheel of the law on the round place, the basins on the avenue, the pavilion, playground, stalls, trees and lamps
- heights and colours of all buildings

Names that are written in the garden are plain words (White Tiger, Lion, Toy Train). The signs do not copy the real ones and no mark of the steel company is shown.

## Sources
- OpenStreetMap contributors, ODbL
- https://en.wikipedia.org/wiki/Maitri_Bagh (year, purpose, toy train, white tigers, the wheel monument)
- Central Zoo Authority, zoo information on Maitri Bagh (species kept)
No free photo of the gate or the enclosures was found, so nobody should take them for a likeness.

## How it is made
- `tools/zones.json` `maitri.zoo`: avenue, paths, railway, pens with their herds; `tools/bake_zoo.py` lays all of it out and writes `game.zoo` in `zone.json`
- `tools/kit_zoo.py`: gate, station, train, rocks, rails, playground
- `tools/beasts.py`: the animals, as one skin from distance fields (marching cubes, two levels of detail), `data/beasts.bin`; `shaders/beast.gdshader` moves legs, neck and tail and paints stripes, spots, scales and feathers
- `game/scripts/garden.gd`: herds walk, graze, lie down; the train goes round and waits 24 s at the station; visitors stroll; fountains

Check after a change: `-- --test --zone=maitri --drive=walk --toy=1 --secs=260` rides the whole round and counts animals that left their pen (must be 0).

The garden's wall is left open where the path from the gate comes in, one step leads up to the platform, and the train also stops when somebody waits on the platform. `--story=7 --zone=civic --drive=auto --secs=620` walks that way from the gate to the train.
