// Search and AI-answer optimisation: every public page has its own title, description, canonical,
// social tags and valid structured data; sitemap, robots.txt and llms.txt agree with the page list;
// plan prices in the structured data match the price table checkout uses; taxtron.in pages redirect
// to belvoid.com while the desktop app's API, update and sign-in paths stay on taxtron.in.
//   node tests/seo.test.mjs
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { PAGES, SITE } from "../scripts/seo-pages.mjs";
import { PLAN_PRICES } from "../edit/ai-prices.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
let passed = 0;
const test = (name, fn) => {
  try {
    fn();
    passed++;
    console.log(`ok  ${name}`);
  } catch (err) {
    console.error(`FAIL ${name}\n${err.stack || err}`);
    process.exitCode = 1;
  }
};

const headOf = (html) => html.slice(0, html.search(/<\/head>/i));
const metaOf = (head, key) => {
  const re = new RegExp(`<meta\\s+(?:name|property)="${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"\\s+content="([^"]*)"`, "gi");
  return [...head.matchAll(re)].map((m) => m[1]);
};
const urlOf = (p) => (p === "/" ? `${SITE}/` : `${SITE}${p}`);
const indexable = PAGES.filter((p) => p.index !== false);

test("generated head blocks, sitemap.xml and llms.txt are up to date", () => {
  execFileSync(process.execPath, [path.join(ROOT, "scripts/build-seo.mjs"), "--check"], { stdio: "pipe" });
});

test("every page in the list exists", () => {
  for (const p of PAGES) assert.ok(fs.existsSync(path.join(ROOT, p.file)), `${p.file} is missing`);
});

const seen = { title: new Map(), description: new Map() };
for (const p of indexable) {
  test(`${p.path}: one title, description, canonical, social tags and valid JSON-LD`, () => {
    const head = headOf(read(p.file));
    const titles = [...head.matchAll(/<title>([\s\S]*?)<\/title>/gi)].map((m) => m[1].trim());
    assert.equal(titles.length, 1, "exactly one <title>");
    const desc = metaOf(head, "description");
    assert.equal(desc.length, 1, "exactly one meta description");
    assert.ok(desc[0].length >= 70, `description too short (${desc[0].length})`);
    const canon = [...head.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)"/gi)].map((m) => m[1]);
    assert.deepEqual(canon, [urlOf(p.path)], "one canonical on belvoid.com");
    for (const k of ["og:title", "og:description", "og:url", "og:image", "twitter:card"]) assert.equal(metaOf(head, k).length, 1, `one ${k}`);
    for (const img of [...metaOf(head, "og:image"), ...metaOf(head, "twitter:image")]) assert.match(img, /^https:\/\/belvoid\.com\/[\x21-\x7e]+$/, "social image URL is absolute ASCII");
    const robots = metaOf(head, "robots");
    assert.ok(robots.length === 1 && !/noindex/.test(robots[0]), "indexable robots meta");
    for (const m of head.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) JSON.parse(m[1]);
    for (const [k, v] of [["title", titles[0]], ["description", desc[0]]]) {
      if (p.legal) continue; // legal titles are unique by construction (build-legal)
      assert.ok(!seen[k].has(v), `${k} also used by ${seen[k].get(v)}`);
      seen[k].set(v, p.path);
    }
    if (!p.legal) assert.ok(titles[0].replace(/&amp;/g, "&").length <= 70, `title is ${titles[0].length} characters`);
  });
}

test("noindex pages say so and are not in the sitemap", () => {
  const sitemap = read("sitemap.xml");
  for (const p of PAGES.filter((x) => x.index === false)) {
    const head = headOf(read(p.file));
    assert.deepEqual(metaOf(head, "robots"), ["noindex, follow"], `${p.file} robots`);
    if (p.path) assert.ok(!sitemap.includes(`<loc>${urlOf(p.path)}</loc>`));
  }
});

test("sitemap lists exactly the indexable pages, all on belvoid.com", () => {
  const locs = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs.sort(), indexable.map((p) => urlOf(p.path)).sort());
  assert.equal(new Set(locs).size, locs.length, "no duplicates");
});

test("home and pricing structured data carry every plan at the real price, in INR and USD", () => {
  for (const f of ["index.html", "pricing/index.html", "studio/index.html"]) {
    const ld = [...headOf(read(f)).matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => JSON.parse(m[1]));
    const nodes = ld.flatMap((x) => x["@graph"] || [x]);
    const app = nodes.find((n) => n["@type"] === "SoftwareApplication");
    assert.ok(app, `${f}: SoftwareApplication`);
    for (const p of Object.values(PLAN_PRICES)) {
      if (p.upgrade) continue;
      const inr = app.offers.find((o) => o.name === p.name && o.priceCurrency === "INR");
      const usd = app.offers.find((o) => o.name === p.name && o.priceCurrency === "USD");
      assert.equal(Number(inr?.price), p.inr, `${f}: ${p.id} INR`);
      assert.equal(Number(usd?.price), p.usd, `${f}: ${p.id} USD`);
    }
    assert.ok(app.offers.some((o) => o.price === "0"), "free tier offer");
  }
});

test("FAQ structured data matches the questions people can see", () => {
  for (const p of PAGES.filter((x) => x.faq)) {
    const html = read(p.file);
    const ld = [...headOf(html).matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => JSON.parse(m[1]));
    const faq = ld.flatMap((x) => x["@graph"] || [x]).find((n) => n["@type"] === "FAQPage");
    assert.ok(faq && faq.mainEntity.length >= 3, `${p.file}: FAQPage with questions`);
    const visible = (html.match(/<summary\b/gi) || []).length;
    assert.equal(faq.mainEntity.length, visible, `${p.file}: one Question per visible <summary>`);
  }
});

test("robots.txt: AI crawlers allowed, private paths blocked, sitemap linked", () => {
  const r = read("robots.txt");
  for (const bot of ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"]) {
    assert.match(r, new RegExp(`^User-agent: ${bot}$`, "m"), bot);
  }
  const groups = r.split(/\n[ \t]*\n/).filter((g) => /^User-agent:/m.test(g));
  assert.ok(groups.length >= 2);
  for (const g of groups) {
    for (const p of ["/api/", "/admin.html", "/profile.html", "/studio/auth"]) assert.ok(g.includes(`Disallow: ${p}`), `a group misses Disallow: ${p}`);
    assert.ok(!/^Disallow: \/$/m.test(g), "nothing blocks the whole site");
  }
  assert.match(r, /^Sitemap: https:\/\/belvoid\.com\/sitemap\.xml$/m);
});

test("llms.txt: summary, prices from the price table, links only to listed pages", () => {
  const l = read("llms.txt");
  assert.ok(l.startsWith("# Belvoid\n\n> "), "title and summary first");
  assert.ok(l.includes(`₹${PLAN_PRICES.lifetime_1500.inr.toLocaleString("en-IN")}`) && l.includes(`US$${PLAN_PRICES.lifetime_1500.usd.toFixed(2)}`));
  const known = new Set(indexable.map((p) => urlOf(p.path)));
  for (const [, url] of l.matchAll(/\]\((https:\/\/belvoid\.com[^)]*)\)/g)) {
    if (url.endsWith(".md") || url.endsWith(".xml")) assert.ok(fs.existsSync(path.join(ROOT, url.slice(SITE.length + 1))), `${url} exists`);
    else assert.ok(known.has(url), `${url} is a listed page`);
  }
});

test("taxtron.in pages redirect to belvoid.com; API, update manifest and desktop sign-in stay", () => {
  const v = JSON.parse(read("vercel.json"));
  const rule = (v.redirects || []).find((r) => (r.has || []).some((h) => h.type === "host" && h.value === "taxtron.in"));
  assert.ok(rule && rule.permanent === true && rule.destination === "https://belvoid.com/:path*");
  const m = rule.source.match(/^\/:path\((.*)\)$/);
  assert.ok(m, "source is /:path(<regex>)");
  const re = new RegExp(`^/${m[1]}$`);
  for (const p of ["/", "/pricing", "/tools/silence-trimmer.html", "/studio", "/edit", "/books"]) assert.ok(re.test(p), `${p} redirects`);
  for (const p of ["/api/auto-edit", "/api/desktop-version", "/desktop/version.json", "/studio/auth/", "/studio/auth"]) assert.ok(!re.test(p), `${p} must not redirect`);
});

test("the desktop app still calls taxtron.in only on paths that are not redirected", () => {
  const src = ["desktop/firebase-wallet.js", "desktop/update-checker.js"].map(read).join("\n");
  for (const [, p] of src.matchAll(/https:\/\/taxtron\.in(\/[^"'`\s]*)/g)) assert.match(p, /^\/(api|desktop\/|studio\/auth)/, `desktop uses taxtron.in${p}`);
});

console.log(`\n${passed} SEO checks passed${process.exitCode ? ", some FAILED" : ""}.`);
