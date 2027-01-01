# Chhattisgarh Grind: Raipuriha, native Android game

A from-scratch Android game in Godot 4.8 (no browser inside). All 33 districts on real OpenStreetMap roads. Eleven places are made by hand, each 1.04 x 1.04 km: DD Nagar around Gol Chowk, Jaistambh Chowk with Malviya Road, Ghadi Chowk with Shastri Chowk, Telibandha Talab with its promenade, Budha Talab with the seated Vivekananda statue on its island, Raipur railway station with moving trains, Globe Chowk in Bhilai with the steel town around it, Power House in Bhilai with two flyovers one above the other, its station and Circular Market, Durg with its bus stand, Station Road and Indira Market, the Shivnath river west of Durg with two bridges and farmland, and Bilaspur with Nehru Chowk, the Arpa river and two of its bridges. The other 30 districts have the main crossing of their town, 800 x 800 m (`docs/locations/district-towns.md`), made by `tools/district.py`. A blue light on the main road (or the pause menu) leads from one to the other. The browser game in `raipur-game/` and its Android wrapper are separate; nothing here changes them.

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

## How it stays fast

- Every repeated thing (windows, shops, trees, parked vehicles) is one instanced mesh per 80 m square with a light version for distance.
- One material draws nearly all of it: 16 surfaces in a texture array, tinted per corner.
- People are skinned in the shader from a texture of baked movement, so a crowd of one person is one draw.
- `quality.gd` holds the three levels. The first start guesses from memory and cores; the game steps down by itself when it is slow for 12 seconds, unless the player picked a level. Phones without Vulkan get the simple renderer.

## Rules

- Keep the map credit (OpenStreetMap, Overture, ODbL) on the credits page. Fronts, colours and heights of houses are approximate and the game says so.
- No private homes by name, no logos, no real people except the bust on Gol Chowk.
- Signing keys never come into this repository.
