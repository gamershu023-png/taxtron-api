// The cookie choice and Google Tag Manager (guard/consent.js): nothing from Google before a yes, never on private pages,
// one container start per page, and page rules that let it run. Run: node tests/consent.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { VENDOR } from "../middleware.js";
import { OUTPUTS } from "../scripts/build-guard.mjs";
const read = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const code = read("guard/consent.js");

function open(path, { saved = "", nav = {}, lang = "en" } = {}) {
  const store = new Map(saved ? [["belvoid_consent_v1", saved]] : []), cookies = [], page = { requests: [], asked: null, reloads: 0, store, cookies };
  const el = (tag) => ({ tag, style: {}, kids: [], on: {}, append(...x) { this.kids.push(...x); }, setAttribute() {}, contains: () => false, addEventListener(e, f) { this.on[e] = f; }, remove() { page.asked = null; } });
  const window = {};
  const document = {
    documentElement: { lang }, createElement: el, querySelector: () => null, querySelectorAll: () => [],
    addEventListener: (e, f) => { page.click = f; },
    head: { append: (x) => page.requests.push(x.src) }, body: { append: (x) => { page.asked = x; } },
    get cookie() { return "_ga=1; _ga_ABC=2; other=3"; }, set cookie(v) { cookies.push(v); }
  };
  runInNewContext(code, { window, document, navigator: nav, location: { pathname: path, hostname: "belvoid.com", reload: () => page.reloads++ }, localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) } });
  page.layer = () => (window.dataLayer || []).map((x) => (x.event ? "event:" + x.event : [...x].slice(0, 2).map(String).join(" ")));
  page.press = (i) => page.asked.kids[1].kids[i].on.click();
  return page;
}
const TAG = ["https://www.googletagmanager.com/gtm.js?id=GTM-WS9N5LGR"];

let p = open("/");
assert.deepEqual(p.requests, []); assert.ok(p.asked, "a first visit is asked");
p.press(1);
assert.deepEqual(p.requests, TAG); assert.equal(p.asked, null); assert.equal(p.store.get("belvoid_consent_v1"), "analytics");
assert.equal(p.layer().length, 2); assert.equal(p.layer()[0], "consent default"); assert.match(p.layer()[1], /^js /);
p = open("/raipur", { lang: "hne" }); p.click({}); assert.equal(p.asked, null, "playing closes the question"); assert.equal(p.store.size, 0);
p = open("/raipur", { lang: "hne" }); p.press(0);
assert.deepEqual(p.requests, []); assert.equal(p.store.get("belvoid_consent_v1"), "essential");
assert.ok(p.cookies.some((c) => c.startsWith("_ga=;"))); assert.ok(!p.cookies.some((c) => c.startsWith("other")));
p = open("/gantt/", { saved: "analytics" }); assert.deepEqual(p.requests, TAG); assert.equal(p.asked, null);
p = open("/gantt", { saved: "essential" }); assert.deepEqual(p.requests, []); assert.equal(p.asked, null);
for (const nav of [{ globalPrivacyControl: true }, { doNotTrack: "1" }]) for (const saved of ["", "analytics"]) { p = open("/", { nav, saved }); assert.deepEqual(p.requests, []); assert.equal(p.asked, null); }
for (const path of ["/numbers", "/labels/make", "/labels/make/", "/website-kit/read"]) for (const saved of ["", "analytics"]) { p = open(path, { saved }); assert.deepEqual(p.requests, [], path); assert.equal(p.asked, null, path); }

// Every page's rule lets the tag run; the private pages with their own rule still block it.
const RULES = JSON.parse(read("vercel.json")).headers.filter((h) => !h.has);
for (const path of Object.keys(VENDOR).filter((x) => !/\.(txt|xml|html)$/.test(x))) {
  let csp = "";
  for (const h of RULES) if (new RegExp(`^${h.source}$`).test(path)) csp = h.headers.find((x) => x.key === "Content-Security-Policy")?.value || csp;
  const allowed = !csp.includes("script-src") || (/script-src [^;]*googletagmanager/.test(csp) && /connect-src [^;]*google-analytics/.test(csp));
  assert.equal(allowed, !["/numbers", "/website-kit/read"].includes(path), "page rule on " + path);
}

// Only consent.js talks to Google, every page can reach the choice, and no page still says it has no cookies.
assert.ok(read("guard/site.js").includes('src: "/guard/consent.js"'));
for (const [f, x] of Object.entries(OUTPUTS)) {
  if (/engine\//.test(f)) continue;
  assert.doesNotMatch(x, /sets? no cookies|no cookies here/i, f);
  if (f.endsWith(".html")) assert.ok(x.includes('href="/privacy#cookies"') && !x.includes("googletagmanager.com"), f);
}
for (const v of ["analytics", "essential"]) assert.ok(OUTPUTS["privacy.html"].includes(`data-cookies="${v}"`));
console.log("consent: all passed");
