# Jaistambh Chowk, Raipur

Centre of the roundabout: 21.2436764 N, 81.6355925 E. In the game: x 0, z 0. The zone is 1,040 m square and also holds the K.K. Road junction (x -120, z 60) and the upper part of Malviya Road.

| Part | Value | Source |
|---|---|---|
| Roundabout | circle of 10.8 m radius through the lane (18 map points, 10.2 to 11.2 m) | OpenStreetMap through Overture |
| Island, lane | island 5.9 m, lane 9.7 m wide | island judged from a photo from above, lane fills the space between the houses |
| GE Road | two one-way carriageways | OpenStreetMap; width 9.4 m each is an estimate |
| Malviya Road | two one-way carriageways with a divider of about 4 m to the south, one road to the north | OpenStreetMap; 5.2 m each way is an estimate |
| Crosswalks, signals | 6 and 4, at the spots in the map | OpenStreetMap |
| Houses | 3,113 footprints, Ravi Bhawan among them | OpenStreetMap, Google, Microsoft |
| Pillar | white, tapering, 8.3 m with its finial, on a low round drum with a yellow and black edge, white panels and black railing | [photo by VishuN, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Jaistambh_Chowk,_Raipur_2018.png), used to look at only; sizes judged against the cars in it |
| Name frames | yellow steel posts with two green boards, on the dividers | the same photo |

**Added by us.** The map has no outline for the building on the corner between GE Road east and Malviya Road south, although several shops and a hotel are listed there. A four-storey block stands there in the game; its outline is a guess (`houses` in `tools/zones.json`).

**Guesses.** Mouldings, plaques and medallions of the pillar are our own drawing, and the writing on the plaques can't be read. Storeys (five for Ravi Bhawan), colours, shop fronts and compound walls are estimates. Shop boards use real names from the map in plain letters, without logos, and can stand some metres from the real door.

**In the game.** At night two warm lamps light the pillar. Blue lights on GE Road lead to Ghadi Chowk (east) and Gol Chowk (west).

Files: `tools/zones.json` (zone), `tools/bake_city.py` (crossings, signals, frames), `tools/kit_city.py` (`jaistambh`, `chowkframe`, `frameboard`), `game/data/jaistambh/` (result).
