# Raipur Airport, Mana (`mana`)

Centre 81.7406, 21.1834, about 13 km south-east of Raipur. Map square 1,920 m, the largest of the places made by hand. Joins the Ram Mandir on VIP Road, Gariaband and the cricket stadium of Nava Raipur.

## From the map (OpenStreetMap through Overture, release 2026-12-16)

- Runway 06/24 with its place and direction, the taxiways, all aprons, the line of the fence, VIP Road with the loop in front of the terminal, the car parks, Mana Camp and the villages around.
- The outline of the new terminal (204 x 104 m), its three jet bridges with their bends, and the older terminal beside it.

## The terminal

The form follows the architects' published words about "The Avian": a sliced dome in the middle, wings that lift the roof upward on both sides, glass fronts, a garden under the dome with the art of Bastar.

- https://aceupdate.com/?p=3281
- https://unparalleledindia.blogspot.com/2014/05/swami-vivekananda-airport-raipur.html

No free photo was found or used. Heights, colours, columns, counters, wall art, the iron figures, the garden in front and the inside plan are our own. Pieces: `tools/kit_mana.py`; where they stand: `tools/bake_mana.py`, called by `tools/bake_air.py`.

## Imagined

- Every flight and aircraft, the cars, the staff. No airline names or colours. The place's text says that the runway and the map are real and the building is imagined.

## In the game

- `scripts/airfield.gd`, as in Nandini: a practice round through eight rings that starts from taxiway 1, and a passenger aircraft that lands from the north-east, rolls to its stand, lets people out and leaves. `game.air.via` keeps the guide line on the middle of the taxiway.
- One walks from the road through the entrance, past the counters and the security gates, out at the back door and over the apron to the small aeroplane.

## Checked

Robot: a fare by auto, the whole flight with landing and pay (194 s), the walk from the road through the hall to the apron, by road from the Ram Mandir and from Gariaband. `check_blocks.py`: nothing on a road. Pictures by day and night. Worst of five views: low 250 draws and 0.45 M triangles, medium 319 and 0.81 M, high 557 and 1.81 M.

Not checked: speed on a real phone, how the building compares with photos.
