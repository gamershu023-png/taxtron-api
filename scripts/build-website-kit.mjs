// Encrypts the paid part of the Website Kit into api/_lib/webkit-content.js, because this repository is public.
//   node scripts/build-website-kit.mjs <source folder> <key file>
// The source (chapters.mjs, prompts.mjs, templates.mjs, templates/) and the key are in the project's files, website-kit/source.
// The same key has to be WEBKIT_CONTENT_KEY in Vercel. Never commit the source or the key.
import crypto from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";

const [dir, keyFile] = process.argv.slice(2);
if (!dir || !keyFile) { console.error("Usage: node scripts/build-website-kit.mjs <source folder> <key file>"); process.exit(1); }
const load = (f) => import(pathToFileURL(resolve(dir, f)).href);
const [{ CHAPTERS, CHECKED }, { PROMPTS }, { TEMPLATES }] = await Promise.all(["chapters.mjs", "prompts.mjs", "templates.mjs"].map(load));
const kit = { checked: CHECKED, chapters: CHAPTERS, prompts: PROMPTS, templates: TEMPLATES };
const key = Buffer.from(readFileSync(keyFile, "utf8").trim(), "base64");
if (key.length !== 32) throw new Error("the key must be 32 bytes in base64");
const nonce = crypto.randomBytes(12), c = crypto.createCipheriv("aes-256-gcm", key, nonce);
const data = Buffer.concat([c.update(gzipSync(JSON.stringify(kit), { level: 9 })), c.final()]);
// The sales page states these numbers, so they are written out in the open.
const facts = { chapters: CHAPTERS.length, prompts: PROMPTS.flatMap((g) => g[1]).length, templates: TEMPLATES.map((t) => [t.id, t.name, t.what]), titles: CHAPTERS.map((x) => x.title), checked: CHECKED };
writeFileSync(new URL("../api/_lib/webkit-content.js", import.meta.url), `// Written by scripts/build-website-kit.mjs. SEALED is encrypted; the source is not in this repository.
export const FACTS = ${JSON.stringify(facts)};
export const SEALED = "${Buffer.concat([nonce, c.getAuthTag(), data]).toString("base64")}";
`);
console.log(`${facts.chapters} chapters, ${facts.prompts} prompts, ${facts.templates.length} templates`);
