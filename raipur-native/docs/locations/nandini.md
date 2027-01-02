# Bhilai Airport, Nandini (`nandini`)

Centre 81.3808, 21.2942, about 12 km north of Bhilai. Map square 1,280 m. Joins Power House, Bhilai.

## From the map (OpenStreetMap through Overture, release 2026-12-16)

- The runway 05/23 with its true place, direction, length (1,336 m) and a width of 29 m, the taxiway, the apron's corner, Nandini Road and the lanes around it, the outlines of the buildings nearby.

## Our own

- **The terminal, tower, hangar, car park, gate and every flight.** In real life this is an air strip without passenger flights. The place picker and the credits say that only the runway is real. The browser game says the same, and both use the name "Bhilai Airport, Nandini" and the same place.
- Look of the aircraft (`tools/kit_air.py`), runway paint, lights, ground vehicles. No airline names.

## In the game

- `scripts/airfield.gd`: a practice round with the small aeroplane (taxi, take off at 95 km/h, six rings, landing, pay) and a passenger aircraft that lands, lets people out, takes others in and leaves.
- `scripts/flyer.gd`: gas climbs, brake sinks, steering turns. The aeroplane keeps a safe height over houses, turns back before the map ends and flares by itself.
- All numbers of the flight stand under `game.air` in `zone.json`.

## Checked

Robot: fares with auto and car, the whole flight with landing and pay, the walk from the road through the hall to the aeroplane. Pictures of the passenger aircraft on the ground, pushed back and rolling, and of the hall by day and night. Low 188 draws and 0.17 M triangles, medium 303 and 0.72 M, high 581 and 1.59 M.

Not checked: how the flight feels under real thumbs, and speed on a real phone.
