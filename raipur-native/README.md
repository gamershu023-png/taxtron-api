# Chhattisgarh Grind: Raipuriha, native Android game

A from-scratch Android game in Godot 4.8 (no browser inside). All 33 districts on real OpenStreetMap roads. Thirteen places are made by hand, each 1.04 x 1.04 km: DD Nagar around Gol Chowk, Jaistambh Chowk with Malviya Road, Ghadi Chowk with Shastri Chowk, Telibandha Talab with its promenade, Budha Talab with the seated Vivekananda statue on its island, Raipur railway station with moving trains, Mahadev Ghat on the Kharun with its steps, boats and the Laxman Jhula footbridge, Globe Chowk in Bhilai with the steel town around it, Power House in Bhilai with two flyovers one above the other, its station and Circular Market, the main gate of the steel plant in Bhilai with BIT Chowk and smoking chimneys, Durg with its bus stand, Station Road and Indira Market, the Shivnath river west of Durg with two bridges and farmland, and Bilaspur with Nehru Chowk, the Arpa river and two of its bridges. The other 30 districts have the main crossing of their town, 800 x 800 m (`docs/locations/district-towns.md`), made by `tools/district.py`. A blue light on the main road (or the pause menu) leads from one to the other. The browser game in `raipur-game/` and its Android wrapper are separate; nothing here changes them.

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

- Keep the map credit (OpenStreetMap, Overture, ODbL) on the credits page. Fronts, colours and heights of houses are approximate and the game says so.
- No private homes by name, no logos, no real people except the bust on Gol Chowk.
- Signing keys never come into this repository.
