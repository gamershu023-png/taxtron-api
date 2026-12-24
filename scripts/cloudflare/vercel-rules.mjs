/**
 * Applies the redirects, rewrites and headers of vercel.json, so that file stays the only list and a new product
 * works on both hosts. Supports what vercel.json uses: regular expressions, :name(...) and `has` with host or query.
 */
import config from "../../vercel.json" with { type: "json" };

function compile(source) {
  const names = [];
  const re = source.replace(/:([A-Za-z]+)(\(|\*)?/g, (_, name, next) => {
    names.push(name);
    return next === "(" ? "(" : next === "*" ? "(.*)" : "([^/]+)";
  });
  return { re: new RegExp(`^${re}$`), names };
}
const load = (rules) => (rules || []).map((r) => ({ ...r, ...compile(r.source) }));
const REDIRECTS = load(config.redirects), REWRITES = load(config.rewrites), HEADERS = load(config.headers);

function has(rule, url) {
  return (rule.has || []).every((h) => {
    if (h.type === "host") return url.hostname === h.value;
    if (h.type === "query") return url.searchParams.has(h.key) && (h.value === undefined || url.searchParams.get(h.key) === h.value);
    throw new Error(`vercel.json uses has.type "${h.type}", which vercel-rules.mjs doesn't know`);
  });
}
const find = (rules, url) => {
  for (const r of rules) {
    const m = r.re.exec(url.pathname);
    if (m && has(r, url)) return { r, m };
  }
  return null;
};

/** { location, status } or null */
export function redirectFor(url) {
  const hit = find(REDIRECTS, url);
  if (!hit) return null;
  let to = hit.r.destination;
  hit.r.names.forEach((n, i) => { to = to.replace(new RegExp(`:${n}\\*?`), () => hit.m[i + 1] || ""); });
  const target = new URL(to, url);
  for (const [k, v] of url.searchParams) if (!target.searchParams.has(k)) target.searchParams.append(k, v);
  return { location: target.href, status: hit.r.permanent ? 308 : 307 };
}

/** The address after vercel.json's rewrites, keeping the visitor's own query. */
export function rewriteFor(url) {
  const hit = find(REWRITES, url);
  if (!hit) return url;
  const target = new URL(hit.r.destination, url);
  for (const [k, v] of url.searchParams) if (!target.searchParams.has(k)) target.searchParams.append(k, v);
  return target;
}

/** Every matching rule counts, and a later one replaces an earlier one. */
export function headersFor(url) {
  const out = {};
  for (const r of HEADERS) if (r.re.test(url.pathname) && has(r, url)) for (const h of r.headers) out[h.key] = h.value;
  return out;
}
