# Belvoid Launch

Turns a short brief and a few screenshots into a finished launch video, in three shapes from one render:

- wide 1920x1080 (website, YouTube, app marketplaces)
- square 1080x1080 (LinkedIn, X)
- tall 1080x1920 (Reels, Shorts, TikTok)

The music and sounds are written by `engine/sound.js`, so there is nothing to license.

## Use it

Needs Node 22 or newer and ffmpeg. On a new computer run `npm install` and `npx playwright install chromium` once.

    node render.mjs briefs/gantt/brief.json --check      # finds mistakes and text that does not fit
    node render.mjs briefs/gantt/brief.json --stills     # also saves pictures of every scene
    node render.mjs briefs/gantt/brief.json              # makes the videos and covers in out/gantt
    npm test

One 29-second shape took about 70 seconds to make on 4 cores.

## A client job

1. Copy one of the folders in `briefs/`, then replace the logo and the screenshots. Ask for screenshots at double size, with made-up data.
2. Write the words: the problem, two or three screens, three points, the next step. Put `*stars*` around the words to colour.
3. Run with `--check` until it is clean, look at the `--stills`, then render.
4. Render with `--proof` first: it puts a small mark in the corner. Watch all three videos with sound, then send them for approval.
5. After the client has approved and paid, render again without `--proof` and send the clean files.

## The brief

Top level: `name`, `logo`, `theme` (`day`, `night`, `paper`), `music` (`bright`, `deep`, `warm`), optional `colors` (for example `{"accent": "#e4572e"}`), optional `cover` (`scene` counted from 0, `at` in seconds), and `scenes`. Scene lengths in steps of 0.5 s put every cut on the beat.

| Scene | What it shows |
| --- | --- |
| `title` | One big sentence |
| `screen` | The product in a window, with `shots`, camera `focus`, `cursor` moves and labelled `marks` |
| `typed` | Text typed into a card; `{{before\|after}}` swaps a part at `swapAt` |
| `stat` | A number counting from `from` to `to` |
| `points` | Up to three short points |
| `end` | Logo, one line, the next step. Always last |

In `screen`, `size` is the size of the page in the screenshot, and every box and cursor position uses those units. A `focus` box can differ for each shape. `{"frames": "folder"}` plays a folder of pictures, which is how the drag in the Gantt video works.

## Voice-over

Add `"say": "..."` to any scene, and `"voice"` at the top level if you want another voice than `af_heart` (`am_michael` and `bm_george` are two male ones). The music gets quieter while the voice talks, and `--check` reports a line that is too long for its scene.

The voice is Kokoro, an open model that runs on your own computer, so there is no fee per video. Set it up once:

    pip install kokoro-onnx
    # put kokoro-v1.0.onnx and voices-v1.0.bin in one folder, from
    # https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
    export KOKORO_HOME=/path/to/that/folder

A caption file (`.vtt`) with the spoken words is saved next to the videos. Tell clients that the voice is computer made.

## Limits

- The voice speaks English only here. Listen for names it says wrongly, and spell them by sound in `say`.
- Fonts are Latin only (Geist).
- The layout check catches text that is cut off or outside the picture. It can't tell whether a label covers something important, so look at the stills.
