# Belvoid Labels for Google Sheets

`Code.gs` and `appsscript.json` are written by hand. `Maker.html` is built: run `node scripts/build-labels-addon.mjs` after changing `guard/labels/` or `scripts/labels-app.mjs`.

It asks for two permissions only: the spreadsheet that is open, and showing its own window. The list is never sent to a server. The window calls `belvoid.com/api/labels` for prices and to check a licence key.

To try it: open a Google Sheet, Extensions, Apps Script, paste the three files, save, run `onOpen`, then use the Belvoid Labels menu.
