# Cricket stadium of Nava Raipur (`parsada`)

Centre 81.82506, 21.2034, the Shaheed Veer Narayan Singh International Cricket Stadium at Parsada. Joins the airport at Mana and Mahasamund.

## From the map (OpenStreetMap through Overture, release 2026-12-16)

- The round outline of the stadium, its eleven ramp towers, the field, the car parks, the roads and villages around.

## Read

- https://en.wikipedia.org/wiki/Shaheed_Veer_Narayan_Singh_International_Cricket_Stadium
- https://www.re-thinkingthefuture.com/articles/shaheed-veer-narayan-singh-international-cricket-stadium/

Used from there: about 65,000 seats, a field of about 180 x 160 yards, ramps to the upper stand. No free photo was found or used.

## Our own design

Heights, roof, floodlights, colours of the seats, the main building, score boards, advertising boards (invented names), the four ways in, the crowd. Pieces: `tools/kit_bowl.py` and `tools/ramp.py`, one bay of 6 degrees at a time; where they stand: `tools/bake_bowl.py`.

## In the game

- A scooter can ride up the ramps (two and a half turns) to the gallery at 8.05 m and along it. On foot: through a way in, over the field, up the steps between the seats.
- One over of cricket, `scripts/cricket.gd`. Walk to the crease, take the bat: six balls or two wickets. "मारो" swings, 0.2 s later the bat meets the ball, so the moment of the tap decides how clean the hit is. The stick gives the side, pushed forward it is a long shot: a six or a catch. Four kinds of balls. ₹5 a run, the best over is kept in the saved game.
- The bat follows the hands by a table that `tools/people.py` writes with the movement (`CRICKET`, `bat` in people.json). The crowd (`shaders/fans.gdshader`, one draw call) is there only while the over is on.

## Checked

Robot: a fare by auto, a scooter up the ramp, a walk from the gate over the field to the seats, by road from the airport and back. Over after over with `--drive=walk --bat=ERR` (ERR = greatest error of the tap in seconds): perfect taps give sixes and fours, 0.1 s gives singles and catches, no tap gives bowled. `check_blocks.py`: nothing on a road. Pictures by day, evening and night, also with the simple renderer. Worst of four views: low 242 draws and 0.19 M triangles, medium 345 and 0.40 M, high 455 and 0.66 M, since parked cars change to their light shape as early as parked bikes do.
