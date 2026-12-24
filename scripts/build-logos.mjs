// Writes the product logo files into guard/logos/ from scripts/logo-marks.mjs.
//   node scripts/build-logos.mjs           SVG and PNG (PNG needs Playwright with Chromium)
//   node scripts/build-logos.mjs --check   only checks that the SVG files are up to date
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { PRODUCT_KEYS, markSvg, tileSvg, lockupSvg } from "./logo-marks.mjs";

const OUT = path.join(import.meta.dirname, "..", "guard", "logos");
const FILES = {};
for (const key of PRODUCT_KEYS) {
  FILES[`${key}/mark.svg`] = markSvg(key);
  FILES[`${key}/mark-small.svg`] = markSvg(key, { small: true });
  FILES[`${key}/mark-black.svg`] = markSvg(key, { color: "#000" });
  FILES[`${key}/mark-white.svg`] = markSvg(key, { color: "#fff" });
  FILES[`${key}/icon.svg`] = tileSvg(key);
  FILES[`${key}/icon-square.svg`] = tileSvg(key, { square: true });
  FILES[`${key}/icon-small.svg`] = tileSvg(key, { small: true });
  FILES[`${key}/name.svg`] = lockupSvg(key);
  FILES[`${key}/name-on-dark.svg`] = lockupSvg(key, { color: "#fff", ink: "#fff" });
}

if (process.argv.includes("--check")) {
  const old = Object.keys(FILES).filter((f) => !fs.existsSync(path.join(OUT, f)) || fs.readFileSync(path.join(OUT, f), "utf8") !== FILES[f]);
  if (old.length) { console.error("Out of date, run node scripts/build-logos.mjs:\n" + old.join("\n")); process.exit(1); }
  console.log(`${Object.keys(FILES).length} logo files are up to date`);
} else {
  for (const [f, text] of Object.entries(FILES)) {
    fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true });
    fs.writeFileSync(path.join(OUT, f), text);
  }
  const { chromium } = createRequire(import.meta.url)("playwright");
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const png = async (key, from, to, width) => {
    const text = FILES[`${key}/${from}.svg`], [, w, h] = text.match(/viewBox="0 0 (\d+) (\d+)"/);
    const height = Math.round(width * h / w);
    await page.setViewportSize({ width, height });
    await page.setContent(`<style>body{margin:0}svg{display:block;width:${width}px;height:${height}px}</style>${text}`);
    await page.screenshot({ path: path.join(OUT, key, `${to}.png`), omitBackground: true });
  };
  for (const key of PRODUCT_KEYS) {
    await png(key, "mark", "mark-1024", 1024);
    await png(key, "icon-square", "icon-square-1024", 1024);
    for (const size of [512, 192, 144]) await png(key, "icon", `icon-${size}`, size);
    for (const size of [48, 32, 16]) await png(key, "icon-small", `icon-${size}`, size);
    await png(key, "name", "name-1600", 1600);
    await png(key, "name-on-dark", "name-on-dark-1600", 1600);
  }
  await browser.close();
  console.log(`Wrote ${PRODUCT_KEYS.length} logos to guard/logos/`);
}
