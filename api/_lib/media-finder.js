/**
 * Belvoid Media Finder — server side (`api/_lib/media-finder.js`)
 *
 * Two jobs, both reached through api/broll.js (no new Vercel function):
 *   POST /api/media-search  -> /api/broll?action=search
 *     Searches free-to-use pictures, video clips and music across several sources and returns one
 *     list with the licence, the creator and a ready-made credit line for every item.
 *       - Pexels photos + videos       (PEXELS_API_KEY, optional; free key from pexels.com/api)
 *       - Pixabay photos + videos      (PIXABAY_API_KEY, optional; free key from pixabay.com/api/docs)
 *       - Openverse images + music     (no key; only licences that allow commercial use and edits)
 *       - Wikimedia Commons pictures   (no key; NC / ND / fair-use files are dropped)
 *     API keys stay on the server. Results are cached for 30 minutes.
 *   POST /api/media-resolve -> /api/broll?action=resolve   (signed-in users only)
 *     "Paste a link": checks a link the user pasted and returns the direct picture/video address
 *     (for a web page: its og:image / og:video). It NEVER returns the file's bytes, so it can't be
 *     used as an open proxy. SSRF guard: https only, no IP literals / internal names, every DNS
 *     answer must be a public address (checked inside the socket's own lookup, so the connection
 *     uses the checked address), redirects followed by hand (max 4) and checked again.
 */
import dns from "node:dns";
import https from "node:https";
import net from "node:net";
import { isSafeFetchUrl } from "./security.js";

export const MEDIA_KINDS = ["image", "video", "audio"];
const CACHE = new Map();
const CACHE_TTL_MS = 30 * 60 * 1000;
const CACHE_MAX = 300;
const UA = "BelvoidStudio/2.7 (+https://belvoid.com; media finder)";

function cacheGet(key) {
  const e = CACHE.get(key);
  if (!e) return null;
  if (Date.now() - e.at > CACHE_TTL_MS) {
    CACHE.delete(key);
    return null;
  }
  return e.value;
}
function cacheSet(key, value) {
  if (CACHE.size >= CACHE_MAX) CACHE.delete(CACHE.keys().next().value);
  CACHE.set(key, { at: Date.now(), value });
}
export function _clearMediaCache() {
  CACHE.clear();
}

async function getJson(fetchImpl, url, init = {}, timeoutMs = 8000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const res = await fetchImpl(url, { ...init, signal: ctl.signal, headers: { "User-Agent": UA, ...(init.headers || {}) } });
    if (!res.ok) return { ok: false, status: res.status };
    return { ok: true, data: await res.json().catch(() => ({})) };
  } catch {
    return { ok: false, status: 0 };
  } finally {
    clearTimeout(t);
  }
}

const clip = (s, n = 120) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);
const https1 = (u) => (typeof u === "string" && /^https:\/\//i.test(u) ? u : "");

// ---------------------------------------------------------------- licences

/** Openverse / Creative Commons licence codes -> what a beginner needs to know. */
export function ccLicense(code, version, url) {
  const c = String(code || "").toLowerCase();
  const v = version ? ` ${version}` : "";
  const map = {
    cc0: { name: "CC0 (public domain)", attributionRequired: false },
    pdm: { name: "Public domain", attributionRequired: false },
    by: { name: `CC BY${v}`, attributionRequired: true },
    "by-sa": { name: `CC BY-SA${v}`, attributionRequired: true, shareAlike: true },
    "by-nc": null,
    "by-nd": null,
    "by-nc-sa": null,
    "by-nc-nd": null,
    "sampling+": null,
    "nc-sampling+": null
  };
  const hit = map[c];
  if (!hit) return null; // not allowed for commercial edited videos
  return { code: c, commercial: true, editsAllowed: true, url: https1(url) || "", ...hit };
}

/** Wikimedia LicenseShortName -> licence object, or null when it isn't safe to use. */
export function wikimediaLicense(shortName, url) {
  const s = String(shortName || "").trim();
  if (!s) return null;
  if (/\bNC\b|non[- ]?commercial|\bND\b|no[- ]?deriv|fair use|copyrighted|all rights reserved/i.test(s)) return null;
  if (/^(public domain|pd|cc0)/i.test(s) || /cc0|public domain/i.test(s)) return { code: "pd", name: s, commercial: true, editsAllowed: true, attributionRequired: false, url: https1(url) };
  if (/^cc[- ]by/i.test(s)) return { code: /sa/i.test(s) ? "by-sa" : "by", name: s, commercial: true, editsAllowed: true, attributionRequired: true, shareAlike: /sa/i.test(s), url: https1(url) };
  if (/^(gfdl|fal|attribution)/i.test(s)) return { code: "other", name: s, commercial: true, editsAllowed: true, attributionRequired: true, url: https1(url) };
  return null;
}

const PEXELS_LICENSE = { code: "pexels", name: "Pexels License", commercial: true, editsAllowed: true, attributionRequired: false, url: "https://www.pexels.com/license/" };
const PIXABAY_LICENSE = { code: "pixabay", name: "Pixabay Content License", commercial: true, editsAllowed: true, attributionRequired: false, url: "https://pixabay.com/service/license-summary/" };

/** The credit line shown under the item and collected in the project's Credits. */
export function creditLine(item) {
  const what = item.kind === "video" ? "Video" : item.kind === "audio" ? "Music" : "Photo";
  const who = item.creator ? ` by ${item.creator}` : "";
  const lic = item.license?.attributionRequired ? ` (${item.license.name})` : "";
  return `${what}${who} on ${item.sourceLabel}${lic}`.replace(/\s+/g, " ").trim();
}

function finish(item) {
  const out = { ...item, title: clip(item.title || item.query || "Untitled", 90), creator: clip(item.creator, 60) };
  out.credit = creditLine(out);
  return out;
}

// ---------------------------------------------------------------- sources

const orient = {
  pexels: (o) => (o === "landscape" ? "landscape" : o === "square" ? "square" : o === "portrait" ? "portrait" : ""),
  pixabay: (o) => (o === "landscape" ? "horizontal" : o === "portrait" ? "vertical" : "all"),
  openverse: (o) => (o === "landscape" ? "wide" : o === "square" ? "square" : o === "portrait" ? "tall" : "")
};

export async function searchPexels({ q, kind, orientation, page, perPage }, { fetchImpl, env }) {
  const key = String(env.PEXELS_API_KEY || "").trim();
  if (!key) return [];
  const o = orient.pexels(orientation);
  const out = [];
  if (kind === "image" || kind === "all") {
    const r = await getJson(fetchImpl, `https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=${perPage}&page=${page}${o ? `&orientation=${o}` : ""}`, { headers: { Authorization: key } });
    for (const p of (r.ok && r.data.photos) || []) {
      const src = p.src || {};
      if (!https1(src.large2x || src.large)) continue;
      out.push(finish({ id: `pexels-photo-${p.id}`, kind: "image", title: p.alt || q, thumbUrl: https1(src.medium || src.small || src.tiny), downloadUrl: https1(src.large2x || src.large), width: Number(p.width) || 0, height: Number(p.height) || 0, source: "pexels", sourceLabel: "Pexels", sourcePageUrl: https1(p.url), creator: p.photographer, creatorUrl: https1(p.photographer_url), license: PEXELS_LICENSE }));
    }
  }
  if (kind === "video" || kind === "all") {
    const r = await getJson(fetchImpl, `https://api.pexels.com/videos/search?query=${encodeURIComponent(q)}&per_page=${perPage}&page=${page}${o ? `&orientation=${o}` : ""}`, { headers: { Authorization: key } });
    for (const v of (r.ok && r.data.videos) || []) {
      const files = (Array.isArray(v.video_files) ? v.video_files : []).filter((f) => f.file_type === "video/mp4" && https1(f.link));
      // Best file up to 1080p on its long side (small enough to download fast, sharp on a phone).
      const ranked = files.sort((a, b) => Math.max(b.width, b.height) - Math.max(a.width, a.height));
      const best = ranked.find((f) => Math.max(f.width, f.height) <= 1920) || ranked[ranked.length - 1];
      const small = [...ranked].reverse().find((f) => Math.max(f.width, f.height) >= 480) || best;
      if (!best) continue;
      out.push(finish({ id: `pexels-video-${v.id}`, kind: "video", title: q, thumbUrl: https1(v.image), previewUrl: https1(small?.link), downloadUrl: https1(best.link), width: Number(best.width) || Number(v.width) || 0, height: Number(best.height) || Number(v.height) || 0, durationSec: Number(v.duration) || 0, source: "pexels", sourceLabel: "Pexels", sourcePageUrl: https1(v.url), creator: v.user?.name, creatorUrl: https1(v.user?.url), license: PEXELS_LICENSE }));
    }
  }
  return out;
}

export async function searchPixabay({ q, kind, orientation, page, perPage }, { fetchImpl, env }) {
  const key = String(env.PIXABAY_API_KEY || "").trim();
  if (!key) return [];
  const out = [];
  const base = `key=${encodeURIComponent(key)}&q=${encodeURIComponent(q.slice(0, 100))}&safesearch=true&per_page=${Math.max(3, perPage)}&page=${page}`;
  if (kind === "image" || kind === "all") {
    const r = await getJson(fetchImpl, `https://pixabay.com/api/?${base}&image_type=photo&orientation=${orient.pixabay(orientation)}`);
    for (const h of (r.ok && r.data.hits) || []) {
      if (!https1(h.largeImageURL)) continue;
      out.push(finish({ id: `pixabay-photo-${h.id}`, kind: "image", title: h.tags || q, thumbUrl: https1(h.webformatURL || h.previewURL), downloadUrl: https1(h.largeImageURL), width: Number(h.imageWidth) || 0, height: Number(h.imageHeight) || 0, source: "pixabay", sourceLabel: "Pixabay", sourcePageUrl: https1(h.pageURL), creator: h.user, license: PIXABAY_LICENSE }));
    }
  }
  if (kind === "video" || kind === "all") {
    const r = await getJson(fetchImpl, `https://pixabay.com/api/videos/?${base}`);
    for (const h of (r.ok && r.data.hits) || []) {
      const v = h.videos || {};
      const best = [v.large, v.medium, v.small].find((f) => f && https1(f.url) && Math.max(f.width, f.height) <= 1920 && f.size !== 0);
      if (!best) continue;
      if (orientation === "portrait" && best.width > best.height) continue;
      if (orientation === "landscape" && best.height > best.width) continue;
      out.push(finish({ id: `pixabay-video-${h.id}`, kind: "video", title: h.tags || q, thumbUrl: https1(v.small?.thumbnail || v.medium?.thumbnail || ""), previewUrl: https1(v.tiny?.url || v.small?.url), downloadUrl: https1(best.url), width: Number(best.width) || 0, height: Number(best.height) || 0, durationSec: Number(h.duration) || 0, source: "pixabay", sourceLabel: "Pixabay", sourcePageUrl: https1(h.pageURL), creator: h.user, license: PIXABAY_LICENSE }));
    }
  }
  return out;
}

export async function searchOpenverse({ q, kind, orientation, page, perPage }, { fetchImpl }) {
  const out = [];
  const common = `q=${encodeURIComponent(q.slice(0, 200))}&license_type=commercial,modification&page_size=${perPage}&page=${page}&mature=false`;
  if (kind === "image" || kind === "all") {
    const ar = orient.openverse(orientation);
    const r = await getJson(fetchImpl, `https://api.openverse.org/v1/images/?${common}${ar ? `&aspect_ratio=${ar}` : ""}&size=large,medium`, {}, 9000);
    for (const it of (r.ok && r.data.results) || []) {
      const lic = ccLicense(it.license, it.license_version, it.license_url);
      if (!lic || !https1(it.url) || /^(svg|gif)$/i.test(String(it.filetype || ""))) continue;
      out.push(finish({ id: `openverse-image-${it.id}`, kind: "image", title: it.title || q, thumbUrl: https1(it.thumbnail) || https1(it.url), downloadUrl: https1(it.url), width: Number(it.width) || 0, height: Number(it.height) || 0, source: "openverse", sourceLabel: `Openverse${it.source ? ` / ${clip(it.source, 24)}` : ""}`, sourcePageUrl: https1(it.foreign_landing_url), creator: it.creator, creatorUrl: https1(it.creator_url), license: lic }));
    }
  }
  if (kind === "audio") {
    const r = await getJson(fetchImpl, `https://api.openverse.org/v1/audio/?${common}&category=music`, {}, 9000);
    for (const it of (r.ok && r.data.results) || []) {
      const lic = ccLicense(it.license, it.license_version, it.license_url);
      if (!lic || !https1(it.url)) continue;
      const durationSec = Number(it.duration) > 0 ? Number(it.duration) / 1000 : 0;
      if (durationSec && durationSec < 20) continue; // too short for a music bed
      out.push(finish({ id: `openverse-audio-${it.id}`, kind: "audio", title: it.title || q, thumbUrl: https1(it.thumbnail), previewUrl: https1(it.url), downloadUrl: https1(it.url), durationSec, genres: Array.isArray(it.genres) ? it.genres.slice(0, 4) : [], source: "openverse", sourceLabel: `Openverse${it.source ? ` / ${clip(it.source, 24)}` : ""}`, sourcePageUrl: https1(it.foreign_landing_url), creator: it.creator, creatorUrl: https1(it.creator_url), license: lic }));
    }
  }
  return out;
}

export async function searchWikimedia({ q, kind, perPage }, { fetchImpl }) {
  if (kind !== "image" && kind !== "all") return [];
  const url =
    `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6` +
    `&gsrsearch=${encodeURIComponent(`${q.slice(0, 120)} filetype:bitmap`)}&gsrlimit=${Math.min(20, perPage + 4)}&prop=imageinfo` +
    `&iiprop=url|size|mime|extmetadata&iiurlwidth=1600&iiextmetadatafilter=LicenseShortName|LicenseUrl|Artist|ImageDescription&format=json&origin=*`;
  const r = await getJson(fetchImpl, url, {}, 9000);
  const pages = r.ok && r.data?.query?.pages ? Object.values(r.data.query.pages) : [];
  const out = [];
  for (const p of pages) {
    const info = Array.isArray(p?.imageinfo) ? p.imageinfo[0] : null;
    if (!info || !/^image\/(jpeg|png|webp)$/i.test(String(info.mime || ""))) continue;
    const meta = info.extmetadata || {};
    const lic = wikimediaLicense(meta.LicenseShortName?.value, meta.LicenseUrl?.value);
    if (!lic) continue;
    const artist = String(meta.Artist?.value || "").replace(/<[^>]*>/g, "").trim();
    out.push(finish({ id: `wikimedia-${p.pageid}`, kind: "image", title: String(p.title || q).replace(/^File:/, "").replace(/\.[a-z0-9]+$/i, ""), thumbUrl: https1(info.thumburl) || https1(info.url), downloadUrl: https1(info.thumburl) || https1(info.url), width: Number(info.thumbwidth || info.width) || 0, height: Number(info.thumbheight || info.height) || 0, source: "wikimedia", sourceLabel: "Wikimedia Commons", sourcePageUrl: https1(info.descriptionurl), creator: artist, license: lic }));
  }
  return out;
}

/** Interleave lists so the first screen shows every source, best first. */
function interleave(lists, max) {
  const out = [];
  const seen = new Set();
  for (let i = 0; out.length < max; i++) {
    let any = false;
    for (const l of lists) {
      if (i < l.length) {
        any = true;
        const it = l[i];
        const key = it.downloadUrl;
        if (!seen.has(key)) {
          seen.add(key);
          out.push(it);
          if (out.length >= max) break;
        }
      }
    }
    if (!any) break;
  }
  return out;
}

export function normalizeSearchInput(body = {}) {
  const q = clip(body.q ?? body.query ?? "", 120);
  const kind = ["image", "video", "audio", "all"].includes(body.kind) ? body.kind : "all";
  const orientation = ["portrait", "landscape", "square", "any"].includes(body.orientation) ? body.orientation : "any";
  const page = Math.min(10, Math.max(1, Math.floor(Number(body.page) || 1)));
  const perPage = Math.min(24, Math.max(3, Math.floor(Number(body.perPage) || 12)));
  return { q, kind, orientation, page, perPage };
}

/**
 * Search every source that is set up. Never throws: a broken source is just left out.
 * deps: { fetchImpl, env }
 */
export async function searchMedia(input, deps = {}) {
  const fetchImpl = deps.fetchImpl || globalThis.fetch;
  const env = deps.env || process.env;
  const p = normalizeSearchInput(input);
  if (!p.q) return { ok: false, error: "Type what you are looking for, e.g. \"mumbai street night\" or \"happy diwali lights\"." };
  const sources = { pexels: Boolean(String(env.PEXELS_API_KEY || "").trim()), pixabay: Boolean(String(env.PIXABAY_API_KEY || "").trim()), openverse: true, wikimedia: true };
  const key = `s:${JSON.stringify(p)}:${sources.pexels ? 1 : 0}${sources.pixabay ? 1 : 0}`;
  const cached = cacheGet(key);
  if (cached) return { ...cached, cached: true };

  const ctx = { fetchImpl, env };
  const jobs = [searchPexels(p, ctx), searchPixabay(p, ctx), searchOpenverse(p, ctx)];
  const lists = (await Promise.all(jobs.map((j) => j.catch(() => [])))).map((l) => l || []);
  const stockCount = lists.reduce((n, l) => n + l.length, 0);
  // Wikimedia has no safe-search, so it only fills in when the curated sources found little.
  if ((p.kind === "image" || p.kind === "all") && stockCount < Math.ceil(p.perPage / 2)) {
    lists.push(await searchWikimedia(p, ctx).catch(() => []));
  }
  const max = p.kind === "all" ? p.perPage * 2 : p.perPage;
  const results = interleave(lists, max);
  const notices = [];
  if (!sources.pexels && !sources.pixabay) {
    notices.push(p.kind === "video" ? "Video clips need the free Pexels or Pixabay key on the server." : "More results (and video clips) appear when the free Pexels or Pixabay key is added.");
  }
  if (p.kind === "video" && !sources.pexels && !sources.pixabay) {
    // Wikimedia/Openverse have no clean stock video feed: say so instead of returning junk.
  }
  const out = { ok: true, q: p.q, kind: p.kind, page: p.page, results, sources, notices };
  if (results.length) cacheSet(key, out);
  return out;
}

// ---------------------------------------------------------------- paste-a-link resolve

/** True when an address is not on the public internet. */
export function isBlockedIp(ip) {
  const v = net.isIP(ip);
  if (v === 4) return blockedV4(ip);
  if (v === 6) {
    const lower = ip.toLowerCase();
    const mapped = lower.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped) return blockedV4(mapped[1]);
    if (/^::ffff:[0-9a-f]+:[0-9a-f]+$/.test(lower)) {
      const [, hi, lo] = lower.match(/^::ffff:([0-9a-f]+):([0-9a-f]+)$/);
      const n = (parseInt(hi, 16) << 16) | parseInt(lo, 16);
      return blockedV4([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join("."));
    }
    return (
      lower === "::" ||
      lower === "::1" ||
      /^f[cd]/.test(lower) ||
      /^fe[89ab]/.test(lower) ||
      /^fe[c-f]/.test(lower) ||
      /^ff/.test(lower) ||
      /^2001:0?db8:/.test(lower) ||
      /^64:ff9b:/.test(lower) ||
      /^2002:/.test(lower) ||
      /^::[0-9a-f]/.test(lower)
    );
  }
  return true;
}
function blockedV4(ip) {
  const o = ip.split(".").map(Number);
  if (o.length !== 4 || o.some((x) => !(x >= 0 && x <= 255))) return true;
  const [a, b, c] = o;
  return (
    a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 192 && b === 0 && (c === 0 || c === 2)) ||
    (a === 198 && (b === 18 || b === 19)) ||
    (a === 198 && b === 51 && c === 100) ||
    (a === 203 && b === 0 && c === 113)
  );
}

/** dns.lookup replacement that refuses private answers (used as the socket's own lookup). */
export function makeSafeLookup(baseLookup = dns.lookup) {
  return function safeLookup(hostname, options, cb) {
    const opts = typeof options === "function" ? {} : options || {};
    const done = typeof options === "function" ? options : cb;
    baseLookup(hostname, { ...opts, all: true }, (err, addrs) => {
      if (err) return done(err);
      const list = Array.isArray(addrs) ? addrs : [{ address: addrs, family: net.isIP(addrs) }];
      if (!list.length) return done(Object.assign(new Error("No address"), { code: "ENOTFOUND" }));
      if (list.some((a) => isBlockedIp(a.address))) return done(Object.assign(new Error("Blocked private address"), { code: "EBLOCKED" }));
      if (opts.all) return done(null, list);
      return done(null, list[0].address, list[0].family);
    });
  };
}

const MEDIA_TYPE = /^(image\/(jpeg|png|webp|gif)|video\/(mp4|webm|quicktime)|audio\/(mpeg|mp3|wav|x-wav|wave|ogg|mp4|aac|x-m4a|flac))\b/i;

export function sniffKind(buf) {
  const b = buf || Buffer.alloc(0);
  const s = (i, str) => b.length >= i + str.length && b.toString("latin1", i, i + str.length) === str;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image";
  if (s(1, "PNG") || s(0, "GIF8") || (s(0, "RIFF") && s(8, "WEBP"))) return "image";
  if (s(0, "RIFF") && s(8, "WAVE")) return "audio";
  if (s(4, "ftyp")) return s(8, "M4A ") ? "audio" : s(8, "avif") || s(8, "heic") ? "" : "video";
  if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return "video";
  if (s(0, "OggS") || s(0, "fLaC") || s(0, "ID3") || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0)) return "audio";
  return "";
}

/** og:video / og:image / twitter:image of a page (first match wins, in that order). */
export function extractPageMedia(html, baseUrl) {
  const metas = [];
  const re = /<meta\b[^>]*>/gi;
  let m;
  while ((m = re.exec(String(html || "")))) {
    const tag = m[0];
    const key = (tag.match(/\b(?:property|name)\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
    const content = (tag.match(/\bcontent\s*=\s*"([^"]*)"/i) || tag.match(/\bcontent\s*=\s*'([^']*)'/i) || tag.match(/\bcontent\s*=\s*([^\s>]+)/i) || [])[1];
    if (key && content) metas.push([key.toLowerCase(), content.replace(/&amp;/g, "&").replace(/&quot;/g, '"').trim()]);
  }
  const title = ((String(html || "").match(/<title[^>]*>([^<]{1,200})<\/title>/i) || [])[1] || "").trim();
  for (const want of ["og:video:secure_url", "og:video:url", "og:video", "og:image:secure_url", "og:image:url", "og:image", "twitter:image", "twitter:image:src"]) {
    const hit = metas.find(([k, c]) => k === want && c);
    if (hit) {
      try {
        return { url: new URL(hit[1], baseUrl).toString(), kind: want.includes("video") ? "video" : "image", title };
      } catch {
        // bad URL in the page: try the next one
      }
    }
  }
  return title ? { url: "", title } : null;
}

/** One GET that reads at most `maxBytes` of the body, then closes. */
function peek(url, { maxBytes = 512 * 1024, timeoutMs = 9000, lookup, requestImpl = https.request } = {}) {
  return new Promise((resolve, reject) => {
    const req = requestImpl(url, { method: "GET", lookup, headers: { "User-Agent": UA, Accept: "image/*,video/*,audio/*,text/html;q=0.5" }, timeout: timeoutMs }, (res) => {
      const chunks = [];
      let n = 0;
      const finish = () => resolve({ status: res.statusCode || 0, headers: res.headers || {}, body: Buffer.concat(chunks) });
      res.on("data", (c) => {
        chunks.push(c);
        n += c.length;
        if (n >= maxBytes) {
          res.destroy();
          finish();
        }
      });
      res.on("end", finish);
      res.on("error", (e) => (n ? finish() : reject(e)));
    });
    req.on("timeout", () => req.destroy(Object.assign(new Error("timeout"), { code: "ETIMEDOUT" })));
    req.on("error", reject);
    req.end();
  });
}

function plainResolveError(err) {
  const code = err?.code || "";
  if (code === "EBLOCKED") return "That link points to a private network address, so it was blocked for safety.";
  if (code === "ENOTFOUND" || code === "EAI_AGAIN") return "Couldn't find that website. Check the link.";
  if (code === "ETIMEDOUT") return "That website took too long to answer.";
  return "Couldn't reach that link.";
}

/**
 * Check a pasted link and find the direct media address. Returns
 * { ok, url, kind: image|video|audio, contentType, sizeBytes, pageUrl, pageTitle } or { ok:false, error }.
 * deps: { lookup, requestImpl } for tests.
 */
export async function resolveMediaLink(raw, deps = {}) {
  let current = String(raw || "").trim();
  if (!isSafeFetchUrl(current)) return { ok: false, error: "Paste a full https:// link to a picture, video, music file or web page." };
  const lookup = makeSafeLookup(deps.lookup);
  let pageUrl = "";
  let pageTitle = "";
  for (let hop = 0; hop < 6; hop++) {
    if (!isSafeFetchUrl(current)) return { ok: false, error: "That link redirects somewhere that isn't allowed." };
    const u = new URL(current);
    if (u.port && u.port !== "443") return { ok: false, error: "Links to unusual ports are not allowed." };
    let r;
    try {
      r = await peek(current, { lookup, requestImpl: deps.requestImpl, maxBytes: 512 * 1024 });
    } catch (err) {
      return { ok: false, error: plainResolveError(err) };
    }
    if (r.status >= 300 && r.status < 400 && r.headers.location) {
      try {
        current = new URL(String(r.headers.location), current).toString();
      } catch {
        return { ok: false, error: "That link redirects to a broken address." };
      }
      continue;
    }
    if (r.status === 401 || r.status === 403) return { ok: false, error: "That website doesn't allow apps to download this file." };
    if (r.status === 404) return { ok: false, error: "That file is not there any more (404)." };
    if (r.status < 200 || r.status >= 300) return { ok: false, error: `The website answered with an error (${r.status}).` };
    const ctype = String(r.headers["content-type"] || "").toLowerCase();
    if (/^(text\/html|application\/xhtml)/.test(ctype)) {
      if (pageUrl) return { ok: false, error: "That page's preview points to another page, not a picture or video." };
      const found = extractPageMedia(r.body.toString("utf8"), current);
      pageUrl = current;
      pageTitle = found?.title || "";
      if (!found?.url) return { ok: false, error: "That page has no main picture or video. Right-click the picture and choose \"Copy image address\", then paste that.", pageUrl };
      current = found.url;
      continue;
    }
    const kind = sniffKind(r.body.subarray(0, 64));
    if (!kind || (ctype && !MEDIA_TYPE.test(ctype) && !/octet-stream|application\/ogg/.test(ctype))) {
      return { ok: false, error: "That link is not a picture, video or music file Studio can use (JPG, PNG, WebP, GIF, MP4, MOV, WebM, MP3, WAV, M4A, OGG)." };
    }
    const len = Number(r.headers["content-length"]) || 0;
    return { ok: true, url: current, kind, contentType: ctype.split(";")[0] || "", sizeBytes: len, pageUrl, pageTitle: clip(pageTitle, 120), host: new URL(current).hostname };
  }
  return { ok: false, error: "That link redirects too many times." };
}
