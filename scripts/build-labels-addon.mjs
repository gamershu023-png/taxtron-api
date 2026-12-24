// Packs the label maker into one file for Google Sheets: labels-addon/Maker.html.
// Run after changing anything in guard/labels/ or scripts/labels-app.mjs:  node scripts/build-labels-addon.mjs
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { appBody } from "./labels-app.mjs";
const root = fileURLToPath(new URL("..", import.meta.url)), read = (f) => readFileSync(root + f, "utf8");
const app = execFileSync("npx", ["--yes", "esbuild@0.28.2", root + "guard/labels/make.js", "--bundle", "--minify", "--format=esm", "--charset=ascii", "--target=es2022"], { encoding: "utf8", maxBuffer: 1e8 });
const lib = read("guard/pdf-repair/vendor/pdf-lib-1.17.1.min.js").replace(/<\/script/gi, "<\\/script").replace(/\/\/# sourceMappingURL.*$/m, "");
writeFileSync(root + "labels-addon/Maker.html", `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><base target="_blank">
<style>body { margin: 0; padding: 4px 6px 16px; font-family: "Google Sans", Roboto, Arial, sans-serif; background: #fff; } details > summary { padding: 4px 0; } .maker { margin-top: 0; } .out { top: 0; }
${read("guard/labels/labels.css")}</style></head>
<body>
${appBody({ addon: true })}
<script>${lib}</script>
<script type="module">${app}</script>
</body></html>
`);
console.log("wrote labels-addon/Maker.html");
