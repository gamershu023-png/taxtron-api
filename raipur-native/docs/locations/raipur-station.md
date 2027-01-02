# Raipur Junction railway station

Zone centre: 21.2565 N, 81.6300 E. In the game: x 0, z 0. The zone is 1,040 m square: the station with both sides of the yard, Station Road, the underpass at Gudhiyari and the start of the Fafadih flyover.

| Part | Value | Source |
|---|---|---|
| Tracks, platform outlines, footbridges, stairs, escalators | as mapped | OpenStreetMap through Overture |
| Station building | 100 m long footprint, main front towards the city | the same |
| Number of platforms | 7 | [Wikipedia](https://en.wikipedia.org/wiki/Raipur_Junction_railway_station) and the map |
| Road under the tracks, flyover | line and position as mapped | OpenStreetMap through Overture |
| Hotels, shops, temple, gurudwara | names and positions from the map | the same |

**Guesses.** No free photo of the station could be opened from the build machine. So the look of the building (arches, two domes, clock, colours), the platform roofs, the masts of the overhead line, name boards, stalls, lifts and the parking yard are our own design. Platforms are 0.7 m above the rails, a little lower than real ones. The underpass is 5.3 m deep and the flyover 6.4 m high; both are estimates, like storeys, road widths and house colours.

**In the game.**
- Trains come in, stand 35 to 60 seconds and leave; goods trains pass through. They follow the mapped tracks. Only one train moves at a time, because the tracks join at both ends. Train names, numbers and times are not shown, because they would be invented.
- The clock on the front shows Indian time.
- People wait on the platforms and in the hall, near the player only.
- Stairs, footbridges, the underpass and the flyover can all be used. Fares and traffic use the underpass, not the flyover.
- A blue light on the road in the south leads to Jaistambh Chowk.

Files: `tools/zones.json` (zone, `rail`), `tools/bake_rail.py` (yard, platforms, bridges, building), `tools/kit_rail.py` (parts), `game/scripts/trains.gd` (trains, crowd, clock), `game/data/station/` (result).
