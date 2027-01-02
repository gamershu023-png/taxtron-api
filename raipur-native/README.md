# Chhattisgarh Grind: Raipuriha, native Android game

A from-scratch Android game in Godot 4.8 (no browser inside). All 33 districts on real OpenStreetMap roads. Twenty-one places are made by hand, most of them 1.04 x 1.04 km: DD Nagar around Gol Chowk, Jaistambh Chowk with Malviya Road, Ghadi Chowk with Shastri Chowk, the Ram Mandir on VIP Road, Raipur airport at Mana with its winged terminal, the cricket stadium of Nava Raipur with ramps to ride up and an over to bat, Telibandha Talab with its promenade, Budha Talab with the seated Vivekananda statue on its island, Raipur railway station with moving trains, Mahadev Ghat on the Kharun with its steps, boats and the Laxman Jhula footbridge, Supela in Bhilai with its long flyover, clock and railway underbridge, Maitri Bagh in Bhilai with its animals and toy train, Globe Chowk in Bhilai with the steel town around it, Jayanti Stadium and Civic Centre in Bhilai with stands that can be climbed, Power House in Bhilai with two flyovers one above the other, its station and Circular Market, the main gate of the steel plant in Bhilai with BIT Chowk and smoking chimneys, Durg with its bus stand, Station Road and Indira Market, Durg Junction with its trains and a flyover that curves over the tracks, the Shivnath river west of Durg with two bridges and farmland, and Bilaspur with Nehru Chowk, the Arpa river and two of its bridges. The other 30 districts have the main crossing of their town, 800 x 800 m (`docs/locations/district-towns.md`), made by `tools/district.py`. A blue light on the main road (or the pause menu) leads from one to the other. The browser game in `raipur-game/` and its Android wrapper are separate; nothing here changes them.

| Folder | What |
|---|---|
| `tools/` | Python tools that make all data: map, building parts, people, textures, skies, sounds |
| `game/` | the Godot project; `game/data/` is made by the tools |
| `android/` | emulator try-out used by `.github/workflows/build-raipur-native.yml` |
| `docs/` | how a place is made, and notes per place |

## Run and test

- Play: open `game/` in Godot 4.8, press F5. Arrow keys walk and drive.
- Pictures from fixed places: `godot --path game -- --test --q=high --time=day --shots=chowk,bust`
- Robot driver: `godot --headless --path game --fixed-fps 60 -- --test --drive=auto --secs=120` (auto, scooter, bike, car or walk). It looks for a fare, follows the route and prints distance, money and the height range of the vehicle. Use `--every=6 --out=folder` on a screen for pictures.
- Android: the workflow makes a test app (`com.belvoid.raipuriha.test`, installs next to the other app) and an unsigned Play file, tries the test app on an emulator, and puts all files in the draft release "Native Raipur game, test build". Keep it a draft.

- Broken data: `godot --headless --path game -- --test --keep --fuzz --zone=ddnagar` feeds nonsense to everything that reads a saved game, the online copy or other players' messages. Every `SCRIPT ERROR` is a bug. It overwrites the saved game of the computer it runs on.
- Controls: `godot --headless --path game -- --test --thumbs=1 --zone=ddnagar` plays with made-up fingers and ends with "bad: 0". `--thumbs=look --out=<folder>` (with a screen) takes pictures of the controls and menus; run it with `--resolution 800x480`, `1024x768` and `1600x720` after changing a menu.
- `android/try.sh` runs twice in the workflow: Android 16 with a long screen and Vulkan, and Android 9 with a 16:9 screen, 3 GB of memory and no Vulkan. The old OpenGL translator of the emulator draws compressed pictures black; `-gpu swangle_indirect` is used for that run. The same OpenGL ES path with the phone's ETC2 pictures looks right here with Mesa (`--rendering-method gl_compatibility --rendering-driver opengl3_es`). `android/check.py` stops the build when the Play file gets a new permission, misses a processor or does not fit 16 KB memory pages.

## Controls

Asked for by the owner on 1 January 2027, because the browser game's stick was uncomfortable. All of it is in `hud.gd`; the settings are in the menu under "गाड़ी कैसे चलाओ".

- Three ways to steer: two buttons (the start setting), a wheel that begins where the thumb lands, or tilting the phone.
- The thumb need not hit a button exactly: the nearest pedal counts, and a thumb may slide from gas to brake or from left to right without lifting.
- Automatic gas keeps about 36 km/h after one tap, until the vehicle is braked to a stop. "सड़क की मदद" straightens the vehicle along the road while nobody steers; it never turns a corner.
- On foot the stick follows the thumb, and pushing it to the edge runs.
- Every button can be moved, made larger or smaller, or changed to the other hand. Their size is measured in millimetres, so that they are not huge on a tablet.
- Keyboards and game pads work too.

## Maitri Bagh

The garden and zoo of Bhilai, one of the twenty-one places made by hand (`maitri`): lake, avenue and borders are real, the pens, the railway and the gate are our own (docs/locations/maitri-bagh.md). Eleven animals come from `tools/beasts.py` (`cd tools; PYTHONPATH=<scikit-image> python beasts.py`), `game/scripts/garden.gd` moves them, the toy train, the fountains and the visitors. Test: `-- --test --zone=maitri --drive=walk --toy=1 --secs=225` rides one round (`--toy=2`: gets out half way); no animal may leave its pen.

## Story

`game/scripts/story.gd`. Chapter 1, five parts: the uncle's auto and hot chila in DD Nagar, a train to catch from Jaistambh Chowk to the station, diyas for the evening aarti at Mahadev Ghat, the first flight at Nandini. Chapter 2, five more: the stopped clock of Supela (it really stands still until the three parts are found), tiffins for the night shift at Power House, Sonu's round on the toy train of Maitri Bagh, Tara's exam fee at Telibandha, an evening flight that everybody watches. Chapter 3, four more: bat, ball and shirt for the eleventh player, grandmother's first flight lands at Mana, the last over in the stadium (twelve runs to win; step `bat`), and whose name stands in the auto's papers. `CHAPTERS` names the first part of each chapter. All persons are invented. Everything that happens stands in `PARTS` as plain data: who talks where, where to ride, how long it may take. Nobody can lose: late or rough means other words and fewer stars. A new part needs a new entry only.

- `--story=N --drive=auto` (the flight: `--drive=walk`) with the part's zone plays it by robot and prints every step. With `--snap=1 --out=<folder>` and a screen it also takes a picture of every line.
- `--plan=x_z,x_z` prints where one would stop near these places and how far it is by road.
- People stay out of the picture while two talk (`People.stage`), and the camera looks for the most frontal free view (`free_view`).

While two people talk, they are drawn from a close-up version of their figure (`game/data/people/<name>.close`, loaded on first use; material `person.gdshader` with `CLOSE`): thousands of locks of hair, brows and lashes as real strands, a finer skin (`face.png`), lids that blink and lips that move. `tools/hero.py` makes the hair, `tools/people.py` everything else. Portraits: `-- --test --shots=x --zone=mahadev --close=26_14 --only=tara --look=1.4_12 --out=/tmp`.

## First ride, ranks, photos

- `guide.gd` shows a new player the first ride: a ring round the button that is meant and one sentence, until the first fare is done. `--guide=1 --thumbs=guide --out=<folder>` takes its pictures.
- Every fare and every finished parcel round counts towards a rank (`RANKS` in `extra.gd`), each with a reward.
- `photo.gd` is the photo mode of the pause menu. Pictures go to Pictures/Chhattisgarh Grind, which needs no permission from Android 11 on. On older phones, where that fails, it hides its buttons for the phone's own screenshot.
- A menu holds the vehicle where it is and gives it its speed back afterwards (`hold()` in `main.gd`).

## Safety

- The app asks for the internet and nothing else. It uses it only for the open world and the online copy, both off until the player turns them on, only to belvoid.com over TLS, and follows no redirects when saving.
- The switches after `--` (test, server, money ...) work only in the test app. In the store version `Q.args()` is empty, because on Android another app can start this one with words of its own. `robot.gd`, `test.gd`, `thumbs.gd` and `fuzz.gd` are left out of it.
- Nothing another player sends is shown as text: names and shouts are numbers that point into lists, positions are checked for range, and every field has its kind checked (`Net.whole`, `Extra.num`, `Cloud.neat`).
- The saved game is written to a new file first and the last one is kept (`save.json.old`), so a phone that dies while saving loses at most one step.
- The 12-character code is the only key to an online copy. It is in the phone's private folder and on the screen, never in a log. Coins can be changed by a player; they must never be worth anything outside the game.
- The build stops when a downloaded tool is not the one whose checksum is in the workflow. Signing keys never go to GitHub.

## Work and money

`game/scripts/main.gd` holds the fares, `extra.gd` everything else. All of it is offline and kept in `user://save.json`.

- Passengers: about a fifth is in a hurry (26 % less time, double tip when in time), a fifth carries eggs or has a bad back (double tip without jolts). Some want to go to another town.
- Parcels: pick up at a shop, three houses, one clock for all.
- Lap: a fixed course for every place, made from the roads and the name of the place, so it is the same on every phone. Gold, silver and bronze come from the length and the vehicle. The best run is kept as a ghost (`user://ghost_<place>_<vehicle>.json`).
- Three goals a day, the same for everybody on one day (India time), and a reward for days in a row.
- Workshop: engine, brakes and springs in three steps, ten colours.
- Ways out (blue lights): `snap()` takes a road near the edge that can be reached from the stand; one only leaves after driving up to it.

Robot: `--work=parcel` or `--work=lap` with `--drive=...`.

## Traffic lights

`scripts/signals.gd`. Lights stand only where the map has them (Ghadi Chowk, Jaistambh Chowk, Bilaspur). Each finds the lane under its arm; lights within 68 m of each other are one junction and take turns (15 s green, 3 s amber, 2 s all red). Traffic waits behind the line, the seconds count down over the lamp, and a player who drives over on red pays ₹20. Check with `--lights=1`: it counts who crossed on which colour. `--shots=... --traffic=20` takes pictures with traffic in them.

## Together with the browser game

Both need the internet and both are off until the player turns them on. Nothing else in the game uses the network.

- **Open world** (`scripts/net.gd`, menu "सब संग खेलो"). The app joins the same open world as belvoid.com/raipur, over the same server (`api/_lib/game-open.js`) and with the same 24 bytes a position. It sends the map, the place in the game, the vehicle, its colour and speed, never the real place of the phone. The server gives a made-up name; shouts are picked from a list, nothing can be typed; a player can be hidden or reported (a ready mail, sent only by the player). The privacy page is linked from the same page and from the credits. `data/web.json` holds the browser game's maps, vehicles, names and shouts. **Run `node tools/web_maps.mjs` after changing any of those in raipur-game**, or the numbers no longer match.
- **Online copy** (`scripts/cloud.gd`, settings, "ऑनलाइन बचाओ"). The same 12-character code as in the browser game (`api/_lib/game-save.js`). Coins, hero, auto, bike, car, engine and paint go both ways. Scooter, brakes and suspension are kept but the browser game doesn't show them. The browser game gives everyone a car, here it costs money, so it counts as bought only when it has a paint of its own.
- The server accepts the app (it sends no Origin) only once the change in `api/_lib/` is live. Until then the app says that it is not open yet.
- Test without the live server, where real people play: `--net=1 --server=ws://127.0.0.1:PORT` with `relay()` from `game-relay.js` on a local port, `--api=http://127.0.0.1:PORT/` with `handleGameSave()`.

## How it stays fast

- Every repeated thing (windows, shops, trees, parked vehicles) is one instanced mesh per 80 m square with a light version for distance.
- One material draws nearly all of it: 16 surfaces in a texture array, tinted per corner.
- People are skinned in the shader from a texture of baked movement, so a crowd of one person is one draw.
- `quality.gd` holds the three levels. The first start guesses from memory and cores; the game steps down by itself when it is slow for 12 seconds, unless the player picked a level. Phones without Vulkan get the simple renderer.

## Rules

- Google Play: shops, hotels, banks, hospitals and companies on signs get invented names, never a real brand. Chowks, roads, temples, stations and government buildings keep theirs. No logos. The credits say that the game belongs to no government office, railway or company.
- Keep the map credit (OpenStreetMap, Overture, ODbL) on the credits page. Fronts, colours and heights of houses are approximate and the game says so.
- No private homes by name, no logos, no real people except the bust on Gol Chowk.
- Signing keys never come into this repository.

Squares of 80 m that are out of reach are switched off as a whole (`World.block`, `World._process`), so the engine does not go through ten thousand groups for every picture. Measured at Jaistambh Chowk on low in the cloud: 1.5 ms to 1.0 ms of preparing per picture, same picture. The round map is drawn once and then only moved (`radar.gd`).

## Sky and water

`tools/skies.py` stores the upper half of four open skies without loss (a lossy picture shows square blocks in the blue); stars come from `shaders/sky.gdshader`. `shaders/water.gdshader` mirrors that same picture in small waves (`tools/ripples.py`), a soft dark band for the houses on the shore, and at night the street lamps within 45 m of the water: 6, 10 or 16 of them by quality (`mirror` in `scripts/world.gd`). Panes and windscreens (`mirrored` in `shaders/kit.gdshader`) show the same sky above made-up roofs of the other side. In rain `shaders/ground.gdshader` lays a thin film of water on the roads and puddles with rings of falling drops in the low spots; both mirror the clouds.
