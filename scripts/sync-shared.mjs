// Run: node scripts/sync-shared.mjs
// The template library and Belvoid Edit Ops are shared by the web editor (edit/) and the desktop app (desktop/).
// Tauri only bundles files inside desktop/, so the shared files are kept as exact copies.
// Edit the edit/ versions, then run this script. tests/desktop-templates.test.mjs fails
// if the copies ever drift apart.
import fs from "node:fs";

export const SHARED_FILES = ["template-library-data.js", "template-core.js", "edit-ops.js", "belvoid-recipes.js", "media-finder-core.js", "autopilot-core.js", "plan-shape.js", "content-core.js", "ai-prices.js", "ai-task-specs.js"];

const root = new URL("../", import.meta.url);
let changed = 0;
for (const f of SHARED_FILES) {
  const src = fs.readFileSync(new URL(`edit/${f}`, root), "utf8");
  const dest = new URL(`desktop/${f}`, root);
  const cur = fs.existsSync(dest) ? fs.readFileSync(dest, "utf8") : null;
  if (cur !== src) {
    fs.writeFileSync(dest, src);
    changed += 1;
    console.log(`copied edit/${f} -> desktop/${f}`);
  }
}
console.log(changed ? `${changed} file(s) updated.` : "Shared template files already in sync.");
