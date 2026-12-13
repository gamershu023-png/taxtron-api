# Belvoid Library (2.10.0, updated 2.15.0)

A shared cloud library of designs made from **Belvoid Asset Spec v1** (declarative JSON, never code):
stickers, lower thirds, titles, callouts, backgrounds, transitions and 3D objects.

| Piece | Where |
| --- | --- |
| Spec, drawing, quality check, search, starter catalog | `edit/content-core.js` (exact copy in `desktop/`, synced by `node scripts/sync-shared.mjs`) |
| Server | `api/_lib/content-library.js`, served at `/api/library` (rewrite to `api/generate-template.js?mode=library`) |
| Storage | Firestore `content_library` (server-only; client rules deny) |
| Desktop UI | `desktop/content-library.js` (Library dock tab, Ctrl+Shift+L) |
| Web editor UI | `edit/content-library.js` (Overlays → ✨ Library) |
| Admin | `/library-admin/` (approve, hide, delete; `LIBRARY_ADMIN_UIDS`) |

## Actions

`search`, `categories`, `generate` (sign-in; Make with AI, 2 credits, refunded on failure), `publish`, `use` (Pro item: 1 credit once per user), `report`, `admin`, `seed` (nightly cron 21:30 UTC, needs `CRON_SECRET`).

## Starter catalog

`starterCatalog()` is built on the device and never empty, so the Library works offline: every family in a few palettes plus the **India pack** (2.15.0, 48 designs, ids `starter_in_01`…): festivals (Diwali, Dhanteras, Holi, Eid, Navratri, Garba, Ganpati, Rakhi, Independence Day, Republic Day, Pongal, Onam, Lohri, Christmas, New Year, shaadi season), shop offers (50% off, Buy 1 Get 1, free delivery, COD, limited stock, new arrival, Order on WhatsApp, price ₹499, price drop, 3D sale and ₹99 text), Reels calls to action (subscribe, like & share, follow for part 2, link in bio, save this) and Hinglish lines (RUKO ZARA!, Kya baat hai!, Bilkul sahi!, Dekho kya hua, Paisa kaise bachaye?). All are tagged `india` and searchable by their words. To add one, append a row `[kind, family, palette, text, tags]` to `INDIA_PACK`; a stacked title takes `"small line|BIG LINE"`.

## Duplicates

`specHash(spec)` covers kind, size, duration, layers **and field defaults** (2.15.0). Before, two designs with the same layout but different words ("SALE" and "HAPPY HOLI" pills) counted as one, so a publish returned the other design.

## Safety and abuse limits

- The AI only writes the JSON spec; `validateSpec` clamps every number, `qualityCheck` repairs and scores it, `moderateText` checks words and prompts.
- Reports: anyone can report, but only **3 different signed-in reporters** hide an item (a user's repeat report counts once; stored as hashed ids, max 50).
- Make with AI is refunded on failure, never on a design that was made.

## Tests

`node tests/content-library.test.mjs`, `node tests/content-apng.test.mjs`, robots `tests/smoke/desktop-library.cjs`, `tests/smoke/web-library.cjs`, `tests/smoke/web-library-admin.cjs`.
