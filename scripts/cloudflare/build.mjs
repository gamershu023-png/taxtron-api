/**
 * Collects the files the Cloudflare Worker may serve into scripts/cloudflare/dist (not in Git).
 * Only what middleware.js lets through is copied, so nothing else in this repository can be served by accident.
 */
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { VENDOR } from "../../middleware.js";
import { headersFor } from "./vercel-rules.mjs";

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, "../.."), OUT = join(HERE, "dist");
export const FILES = ["guard", "assets/site", "assets/fonts", "favicon.ico", "legal.css", "maintenance-notice.js",
  "terms/index.html", "privacy/index.html", "refund/index.html"];

rmSync(OUT, { recursive: true, force: true });
for (const f of FILES) {
  mkdirSync(dirname(join(OUT, f)), { recursive: true });
  cpSync(join(ROOT, f), join(OUT, f), { recursive: true });
}
const missing = Object.values(VENDOR).filter((f) => !existsSync(join(OUT, f)));
if (missing.length) throw new Error("Pages in middleware.js without a file: " + missing.join(", "));

// Headers for the files Cloudflare serves without running the Worker. They can't depend on ?v=, so everything
// that isn't a font is kept for an hour only. The Worker sets the headers of pages itself.
const block = (path, headers) => `${path}\n${Object.entries(headers).map(([k, v]) => `  ${k}: ${v}`).join("\n")}\n`;
const common = headersFor(new URL("https://belvoid.com/assets/site/x"));
writeFileSync(join(OUT, "_headers"), [
  block("/*", common),
  block("/guard/fonts/*", { "Cache-Control": "public, max-age=31536000, immutable" }),
  block("/assets/fonts/*", { "Cache-Control": "public, max-age=31536000, immutable" }),
  ...["css", "js", "png", "jpg", "webp", "svg", "mp4", "wasm", "json"].map((e) => block(`/guard/*.${e}`, { "Cache-Control": "public, max-age=3600" }))
].join("\n"));
console.log("Built", OUT);
