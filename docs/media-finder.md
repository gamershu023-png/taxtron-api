# Web media and Autopilot (Belvoid Studio 2.7.0)

## Web media (Media Finder)

| Piece | Where |
| --- | --- |
| Search API | `POST /api/media-search` → `api/broll.js?action=search` → `api/_lib/media-finder.js` |
| Paste-a-link check (web editor, browser preview) | `POST /api/media-resolve` → `api/broll.js?action=resolve` (signed-in only) |
| Desktop download | Rust `download_web_media` (`src-tauri/src/web_media.rs`) |
| Shared client helpers | `edit/media-finder-core.js` (exact copy in `desktop/`) |
| Desktop UI | `desktop/web-media.js` (Web tab, Copilot media resolvers, Copy credits) |
| Web editor UI | `edit/media-finder.js` (Find free photos online, pictures only) |

**Search body:** `{ q, kind: "image"|"video"|"audio"|"all", orientation: "portrait"|"landscape"|"square"|"any", page, perPage<=24 }`.
`scene` (a sentence, e.g. Hindi) instead of `q` is turned into English keywords with the free Gemini Flash-Lite helper.

**Each result:** `{ id, kind, title, thumbUrl, previewUrl, downloadUrl, width, height, durationSec, source, sourceLabel, sourcePageUrl, creator, license: { code, name, url, commercial, attributionRequired }, credit }`.

**Sources:** Pexels photos + videos (`PEXELS_API_KEY`), Pixabay photos + videos (`PIXABAY_API_KEY`), Openverse images + music (no key; only licences that allow commercial use and edits: CC0, PD, BY, BY-SA), Wikimedia Commons pictures (no key; only fills in when stock is thin; NC/ND/fair use dropped). Without the two free keys there are no stock video clips. Results are cached 30 minutes. Rate limits: 40 searches / 5 min and 600 / day per IP; resolve 30 / 10 min and 200 / day per user.

**Safety:** the server never returns file bytes (no open proxy). Resolve and the desktop downloader allow https only, default port, no `user:pass@`, no IP literals or internal names; every DNS answer must be public (checked inside the socket lookup, so the connection uses the checked address); redirects are followed by hand (max 4) and re-checked; the file type is checked from its first bytes; downloads are capped (300 MB video, 120 MB other). A web page link takes the page's `og:video` / `og:image`.

**Credits:** each imported item is recorded in `edl.webCredits` (desktop) or the B-roll's `credit` field (web). Copy credits gives a description block for items still in the edit whose licence asks for a credit.

## Autopilot

`edit/autopilot-core.js` (copy in `desktop/`), UI `desktop/autopilot-panel.js` (⚡ button, Ctrl+Shift+A, palette).

Goals: `short` (9:16, ≤60 s), `reel` (9:16, ≤90 s), `youtube` (16:9, chapters), `ad` (9:16, ≤30 s, end card CTA), `festival` (template from the shared festival recipe, no clip needed).
`buildPlan(goal, {edl, words, durationSec}, opts)` returns Copilot-shape steps (Edit Ops v1). The plan opens in the Copilot panel (`host.copilot.showPlan`), media steps are filled by `host.webMedia.resolvers`, the preview starts by itself and Apply is one Undo.
Price: only a missing transcript (1 credit per minute); everything else is free.

**Hook title (2.15.0):** `hookText(words, from, topic)` looks at the sentences in the first ~25 s, skips greetings ("hey guys", "namaste", "kya haal"), drops lead-ins ("so today I will show you", "aaj main aapko bataunga ki", "main X se bol raha hoon") and scores the rest: question +3, number / price / percent +2, a strong word (how, secret, best, kaise, sabse, sirf, offer) +1, long lines and later lines lose. Over 42 characters it is cut on a word with "…". A topic the user typed always wins.

**B-roll searches (2.15.0):** `brollMoments` drops Hinglish verbs, pronouns and units (bataunga, chahiye, daalo, rupaye, minute…), turns Hinglish picture words into stock-site English (aata → flour, mithai / katli → indian sweets, dukaan → shop, tawa → cooking pan), keeps a two-word picture as the whole search, and skips a moment whose best word is weak (score under 5).

`qualityReport(edl, {goal})` checks shape, length, hook in the first 3 s, captions present / readable (chars per second, time on screen, length, size) / inside the safe zone (9:16: 15–72 % height), loudness (-16 to -11 LUFS with loudnorm), music under voice, black gaps, small web pictures and credits. Each problem can carry `fix` steps; Fix all applies them as one Undo.

## Export all

After Make Shorts (`make_variants`) the Copilot Done card has **Export all N**: pick the first file name, the rest follow (`name_1.mp4`, `name_2.mp4`, ...). Each is rendered from the edit as applied, then the timeline is put back. Desktop app only.

## Tests

`node tests/media-finder.test.mjs`, `node tests/autopilot.test.mjs`, `cargo test --lib web_media` (in `src-tauri`), robots `tests/smoke/desktop-autopilot.cjs` and `tests/smoke/web-media.cjs` (after `bash tests/smoke/make-media.sh`).
