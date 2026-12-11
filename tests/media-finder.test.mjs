// node tests/media-finder.test.mjs — Media Finder server: search across sources, licences and
// credit lines, and the "paste a link" SSRF guard (private DNS answers, redirects, bad types).
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";

const MF = await import("../api/_lib/media-finder.js");
const broll = (await import("../api/broll.js")).default;

let passed = 0;
async function test(name, fn) {
  try {
    await fn();
    passed++;
    console.log(`  ok  ${name}`);
  } catch (err) {
    console.error(`FAIL  ${name}\n${err?.stack || err}`);
    process.exitCode = 1;
  }
}

// ------------------------------------------------------------------ fixtures (real response shapes)
const PEXELS_PHOTOS = { photos: [{ id: 11, width: 3000, height: 4500, url: "https://www.pexels.com/photo/11/", photographer: "Asha Rao", photographer_url: "https://www.pexels.com/@asha", alt: "Diwali diyas on a step", src: { large2x: "https://images.pexels.com/photos/11/a.jpeg?w=1880", medium: "https://images.pexels.com/photos/11/a.jpeg?h=350" } }] };
const PEXELS_VIDEOS = { videos: [{ id: 21, width: 1080, height: 1920, duration: 12, url: "https://www.pexels.com/video/21/", image: "https://images.pexels.com/videos/21/p.jpg", user: { name: "Ravi K", url: "https://www.pexels.com/@ravi" }, video_files: [
  { file_type: "video/mp4", width: 2160, height: 3840, link: "https://videos.pexels.com/video-files/21/uhd.mp4" },
  { file_type: "video/mp4", width: 1080, height: 1920, link: "https://videos.pexels.com/video-files/21/hd.mp4" },
  { file_type: "video/mp4", width: 540, height: 960, link: "https://videos.pexels.com/video-files/21/sd.mp4" },
  { file_type: "video/webm", width: 1080, height: 1920, link: "https://videos.pexels.com/video-files/21/hd.webm" }
] }] };
const PIXABAY_PHOTOS = { hits: [{ id: 31, pageURL: "https://pixabay.com/photos/31/", tags: "lamp, festival", webformatURL: "https://cdn.pixabay.com/photo/31_640.jpg", largeImageURL: "https://pixabay.com/get/31_1280.jpg", imageWidth: 4000, imageHeight: 6000, user: "lightbox" }] };
const PIXABAY_VIDEOS = { hits: [{ id: 41, pageURL: "https://pixabay.com/videos/41/", tags: "city, night", duration: 20, user: "nightowl", videos: { large: { url: "https://cdn.pixabay.com/video/41_large.mp4", width: 1920, height: 1080, size: 9000000, thumbnail: "https://cdn.pixabay.com/video/41_large.jpg" }, medium: { url: "https://cdn.pixabay.com/video/41_medium.mp4", width: 1280, height: 720, size: 4000000 }, small: { url: "https://cdn.pixabay.com/video/41_small.mp4", width: 960, height: 540, size: 2000000, thumbnail: "https://cdn.pixabay.com/video/41_small.jpg" }, tiny: { url: "https://cdn.pixabay.com/video/41_tiny.mp4", width: 640, height: 360 } } }] };
const OPENVERSE_IMAGES = { result_count: 3, results: [
  { id: "ov-1", title: "Lamps", url: "https://live.staticflickr.com/1/lamps.jpg", thumbnail: "https://api.openverse.org/v1/images/ov-1/thumb/", creator: "Meera", creator_url: "https://www.flickr.com/people/meera", license: "by", license_version: "2.0", license_url: "https://creativecommons.org/licenses/by/2.0/", provider: "flickr", source: "flickr", foreign_landing_url: "https://www.flickr.com/photos/meera/1", width: 1024, height: 768, filetype: "jpg" },
  { id: "ov-2", title: "NC one", url: "https://live.staticflickr.com/2/nc.jpg", license: "by-nc", license_version: "2.0", source: "flickr", width: 800, height: 600 },
  { id: "ov-3", title: "Public", url: "https://upload.wikimedia.org/x/pd.png", thumbnail: "https://api.openverse.org/v1/images/ov-3/thumb/", license: "cc0", source: "wikimedia", width: 1200, height: 1600, filetype: "png" }
] };
const OPENVERSE_AUDIO = { results: [
  { id: "au-1", title: "Sunny Ukulele", url: "https://cdn.jamendo.example/au1.mp3", creator: "Kid Beats", license: "by", license_version: "3.0", license_url: "https://creativecommons.org/licenses/by/3.0/", source: "jamendo", foreign_landing_url: "https://www.jamendo.com/track/1", duration: 142000, genres: ["pop"] },
  { id: "au-2", title: "Short blip", url: "https://cdn.example/au2.mp3", license: "cc0", source: "freesound", duration: 3000 },
  { id: "au-3", title: "NC song", url: "https://cdn.example/au3.mp3", license: "by-nc-sa", source: "jamendo", duration: 120000 }
] };
const WIKI = { query: { pages: {
  1: { pageid: 1, title: "File:Gateway of India.jpg", imageinfo: [{ mime: "image/jpeg", url: "https://upload.wikimedia.org/a/Gateway.jpg", thumburl: "https://upload.wikimedia.org/thumb/a/1600px-Gateway.jpg", thumbwidth: 1600, thumbheight: 1067, descriptionurl: "https://commons.wikimedia.org/wiki/File:Gateway.jpg", extmetadata: { LicenseShortName: { value: "CC BY-SA 4.0" }, LicenseUrl: { value: "https://creativecommons.org/licenses/by-sa/4.0" }, Artist: { value: "<a href='x'>Photographer One</a>" } } }] },
  2: { pageid: 2, title: "File:Logo.png", imageinfo: [{ mime: "image/png", url: "https://upload.wikimedia.org/b/Logo.png", extmetadata: { LicenseShortName: { value: "Fair use" } } }] },
  3: { pageid: 3, title: "File:Map.svg", imageinfo: [{ mime: "image/svg+xml", url: "https://upload.wikimedia.org/c/Map.svg", extmetadata: { LicenseShortName: { value: "Public domain" } } }] }
} } };

function fakeFetch(log = []) {
  return async (url, init = {}) => {
    log.push({ url, init });
    const json = (body, status = 200) => ({ ok: status < 400, status, json: async () => body });
    if (url.startsWith("https://api.pexels.com/v1/search")) return init.headers?.Authorization === "px-key" ? json(PEXELS_PHOTOS) : json({}, 401);
    if (url.startsWith("https://api.pexels.com/videos/search")) return json(PEXELS_VIDEOS);
    if (url.startsWith("https://pixabay.com/api/videos/")) return json(PIXABAY_VIDEOS);
    if (url.startsWith("https://pixabay.com/api/")) return json(PIXABAY_PHOTOS);
    if (url.startsWith("https://api.openverse.org/v1/images/")) return json(OPENVERSE_IMAGES);
    if (url.startsWith("https://api.openverse.org/v1/audio/")) return json(OPENVERSE_AUDIO);
    if (url.startsWith("https://commons.wikimedia.org/")) return json(WIKI);
    return json({}, 404);
  };
}

console.log("media finder: search");

await test("keyless search uses Openverse + Wikimedia only, drops NC/ND/fair-use/svg", async () => {
  MF._clearMediaCache();
  const log = [];
  const out = await MF.searchMedia({ q: "diwali lamps", kind: "image", orientation: "portrait" }, { fetchImpl: fakeFetch(log), env: {} });
  assert.equal(out.ok, true);
  assert.deepEqual(out.sources, { pexels: false, pixabay: false, openverse: true, wikimedia: true });
  assert.ok(!log.some((l) => /pexels|pixabay/.test(l.url)), "no keyed sources without keys");
  const ov = log.find((l) => l.url.includes("openverse"));
  assert.match(ov.url, /license_type=commercial,modification/);
  assert.match(ov.url, /mature=false/);
  assert.match(ov.url, /aspect_ratio=tall/);
  const ids = out.results.map((r) => r.id);
  assert.ok(ids.includes("openverse-image-ov-1") && ids.includes("openverse-image-ov-3") && ids.includes("wikimedia-1"));
  assert.ok(!ids.includes("openverse-image-ov-2"), "NC licence dropped");
  assert.ok(!ids.includes("wikimedia-2") && !ids.includes("wikimedia-3"), "fair use + svg dropped");
  const by = out.results.find((r) => r.id === "openverse-image-ov-1");
  assert.equal(by.license.attributionRequired, true);
  assert.equal(by.credit, "Photo by Meera on Openverse / flickr (CC BY 2.0)");
  const wm = out.results.find((r) => r.id === "wikimedia-1");
  assert.equal(wm.creator, "Photographer One", "HTML stripped from artist");
  assert.equal(wm.license.shareAlike, true);
  assert.ok(out.notices.length >= 1, "tells the user keys add more");
});

await test("with keys: Pexels + Pixabay photos/videos, best mp4 <= 1080p, keys only in headers/server", async () => {
  MF._clearMediaCache();
  const log = [];
  const out = await MF.searchMedia({ q: "city night", kind: "all", perPage: 6 }, { fetchImpl: fakeFetch(log), env: { PEXELS_API_KEY: "px-key", PIXABAY_API_KEY: "pb-key" } });
  const v = out.results.find((r) => r.id === "pexels-video-21");
  assert.equal(v.downloadUrl, "https://videos.pexels.com/video-files/21/hd.mp4", "UHD skipped, mp4 only");
  assert.equal(v.previewUrl, "https://videos.pexels.com/video-files/21/sd.mp4");
  assert.equal(v.durationSec, 12);
  assert.equal(v.license.attributionRequired, false);
  assert.equal(v.credit, "Video by Ravi K on Pexels");
  const pv = out.results.find((r) => r.id === "pixabay-video-41");
  assert.equal(pv.downloadUrl, "https://cdn.pixabay.com/video/41_large.mp4");
  assert.ok(out.results.find((r) => r.id === "pexels-photo-11"));
  assert.ok(out.results.find((r) => r.id === "pixabay-photo-31"));
  // The first few results mix sources (interleaved), not one source first.
  assert.notEqual(out.results[0].source, out.results[1].source);
  assert.ok(!log.some((l) => /commons\.wikimedia/.test(l.url)), "Wikimedia only fills in when stock is thin");
  assert.ok(!JSON.stringify(out).includes("px-key") && !JSON.stringify(out).includes("pb-key"), "keys never reach the app");
});

await test("music search: Openverse music only, long enough, commercial licences", async () => {
  MF._clearMediaCache();
  const out = await MF.searchMedia({ q: "happy upbeat", kind: "audio" }, { fetchImpl: fakeFetch(), env: {} });
  assert.deepEqual(out.results.map((r) => r.id), ["openverse-audio-au-1"]);
  assert.equal(out.results[0].durationSec, 142);
  assert.equal(out.results[0].credit, "Music by Kid Beats on Openverse / jamendo (CC BY 3.0)");
});

await test("cache: same search twice hits the network once", async () => {
  MF._clearMediaCache();
  const log = [];
  await MF.searchMedia({ q: "chai", kind: "image" }, { fetchImpl: fakeFetch(log), env: {} });
  const n = log.length;
  const again = await MF.searchMedia({ q: "chai", kind: "image" }, { fetchImpl: fakeFetch(log), env: {} });
  assert.equal(log.length, n);
  assert.equal(again.cached, true);
});

await test("a source that times out or errors is just left out", async () => {
  MF._clearMediaCache();
  const broken = async (url) => {
    if (url.includes("openverse")) throw new Error("network down");
    return fakeFetch()(url);
  };
  const out = await MF.searchMedia({ q: "gateway", kind: "image" }, { fetchImpl: broken, env: {} });
  assert.equal(out.ok, true);
  assert.deepEqual(out.results.map((r) => r.source), ["wikimedia"]);
});

await test("input is clamped: empty query refused, perPage/page bounded, odd kinds -> all", async () => {
  assert.equal((await MF.searchMedia({ q: "   " }, { fetchImpl: fakeFetch(), env: {} })).ok, false);
  assert.deepEqual(MF.normalizeSearchInput({ q: "x".repeat(500), kind: "exe", perPage: 999, page: -4 }), { q: "x".repeat(120), kind: "all", orientation: "any", page: 1, perPage: 24 });
});

await test("non-https URLs from a source are never passed on", async () => {
  MF._clearMediaCache();
  const evil = async (url) => ({ ok: true, status: 200, json: async () => (url.includes("images/") ? { results: [{ id: "x", url: "http://insecure/x.jpg", license: "cc0" }, { id: "y", url: "javascript:alert(1)", license: "cc0" }] } : {}) });
  const out = await MF.searchMedia({ q: "x", kind: "image" }, { fetchImpl: evil, env: {} });
  assert.equal(out.results.length, 0);
});

console.log("media finder: paste a link (SSRF guard)");

function fakeLookup(table) {
  return (host, opts, cb) => {
    const a = table[host];
    if (!a) return cb(Object.assign(new Error("nf"), { code: "ENOTFOUND" }));
    return cb(null, a.map((address) => ({ address, family: address.includes(":") ? 6 : 4 })));
  };
}
/** Fake https.request: answers from `routes[url]` after running the (safe) lookup like a socket would. */
function fakeRequest(routes, hits = []) {
  return (url, opts, onRes) => {
    const req = new EventEmitter();
    req.end = () => {
      const host = new URL(url).hostname;
      opts.lookup(host, {}, (err) => {
        if (err) return req.emit("error", err);
        hits.push(url);
        const r = routes[url];
        if (!r) return req.emit("error", Object.assign(new Error("nf"), { code: "ENOTFOUND" }));
        const res = new EventEmitter();
        res.statusCode = r.status || 200;
        res.headers = r.headers || {};
        res.destroy = () => {};
        onRes(res);
        if (r.body) res.emit("data", Buffer.from(r.body));
        res.emit("end");
      });
    };
    req.destroy = (e) => req.emit("error", e);
    return req;
  };
}
const JPG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 16, 74, 70, 73, 70]);
const MP4 = Buffer.concat([Buffer.from([0, 0, 0, 0x20]), Buffer.from("ftypisom"), Buffer.alloc(20)]);
const DNS = { "cdn.example.com": ["93.184.216.34"], "news.example.com": ["93.184.216.35"], "evil.example.com": ["127.0.0.1"], "rebind.example.com": ["93.184.216.36", "10.0.0.5"], "meta.example.com": ["169.254.169.254"], "v6.example.com": ["::ffff:192.168.1.10"] };

await test("direct picture link resolves (no bytes returned)", async () => {
  const out = await MF.resolveMediaLink("https://cdn.example.com/pic.jpg", { lookup: fakeLookup(DNS), requestImpl: fakeRequest({ "https://cdn.example.com/pic.jpg": { headers: { "content-type": "image/jpeg", "content-length": "12345" }, body: JPG } }) });
  assert.deepEqual({ ok: out.ok, kind: out.kind, url: out.url, size: out.sizeBytes }, { ok: true, kind: "image", url: "https://cdn.example.com/pic.jpg", size: 12345 });
  assert.equal(out.body, undefined);
});

await test("web page link -> its og:video / og:image", async () => {
  const html = `<html><head><title>Story</title><meta property="og:image" content="/img/hero.jpg?w=1200&amp;h=630"></head></html>`;
  const out = await MF.resolveMediaLink("https://news.example.com/story", { lookup: fakeLookup(DNS), requestImpl: fakeRequest({ "https://news.example.com/story": { headers: { "content-type": "text/html; charset=utf-8" }, body: html }, "https://news.example.com/img/hero.jpg?w=1200&h=630": { headers: { "content-type": "image/jpeg" }, body: JPG } }) });
  assert.equal(out.ok, true);
  assert.equal(out.url, "https://news.example.com/img/hero.jpg?w=1200&h=630");
  assert.equal(out.pageUrl, "https://news.example.com/story");
  assert.equal(out.pageTitle, "Story");
});

await test("blocks private DNS answers, rebinding mixes, metadata IP and mapped v6", async () => {
  for (const host of ["evil.example.com", "rebind.example.com", "meta.example.com", "v6.example.com"]) {
    const hits = [];
    const out = await MF.resolveMediaLink(`https://${host}/x.jpg`, { lookup: fakeLookup(DNS), requestImpl: fakeRequest({ [`https://${host}/x.jpg`]: { headers: { "content-type": "image/jpeg" }, body: JPG } }, hits) });
    assert.equal(out.ok, false, host);
    assert.match(out.error, /private network/);
    assert.equal(hits.length, 0, `no request sent to ${host}`);
  }
});

await test("redirect to a private place or http is refused; too many redirects refused", async () => {
  const l = fakeLookup(DNS);
  let out = await MF.resolveMediaLink("https://cdn.example.com/r", { lookup: l, requestImpl: fakeRequest({ "https://cdn.example.com/r": { status: 302, headers: { location: "https://evil.example.com/x.jpg" } }, "https://evil.example.com/x.jpg": { body: JPG } }) });
  assert.equal(out.ok, false);
  out = await MF.resolveMediaLink("https://cdn.example.com/r", { lookup: l, requestImpl: fakeRequest({ "https://cdn.example.com/r": { status: 301, headers: { location: "http://cdn.example.com/x.jpg" } } }) });
  assert.match(out.error, /isn't allowed/);
  out = await MF.resolveMediaLink("https://cdn.example.com/loop", { lookup: l, requestImpl: fakeRequest({ "https://cdn.example.com/loop": { status: 302, headers: { location: "/loop" } } }) });
  assert.match(out.error, /too many/);
});

await test("bad link shapes refused before any network", async () => {
  for (const u of ["http://cdn.example.com/a.jpg", "https://127.0.0.1/a.jpg", "https://localhost/a.jpg", "file:///etc/passwd", "https://user:pw@cdn.example.com/a.jpg", "https://cdn.example.com:8443/a.jpg", "javascript:alert(1)", ""]) {
    const hits = [];
    const out = await MF.resolveMediaLink(u, { lookup: fakeLookup(DNS), requestImpl: fakeRequest({}, hits) });
    assert.equal(out.ok, false, u);
    assert.equal(hits.length, 0, u);
  }
});

await test("files that only claim to be pictures (real type checked) are refused", async () => {
  const out = await MF.resolveMediaLink("https://cdn.example.com/fake.jpg", { lookup: fakeLookup(DNS), requestImpl: fakeRequest({ "https://cdn.example.com/fake.jpg": { headers: { "content-type": "image/jpeg" }, body: "MZ\u0090\u0000 this is a program" } }) });
  assert.equal(out.ok, false);
  const ok = await MF.resolveMediaLink("https://cdn.example.com/clip", { lookup: fakeLookup(DNS), requestImpl: fakeRequest({ "https://cdn.example.com/clip": { headers: { "content-type": "application/octet-stream" }, body: MP4 } }) });
  assert.equal(ok.kind, "video");
});

console.log("media finder: API routes");

async function call(body, { query = {}, headers = {}, extra = {} } = {}) {
  const req = { method: "POST", url: "/api/media-search", query, body, headers: { "x-real-ip": "1.2.3.4", ...headers }, _skipRateLimit: true, _adminAuth: { verifyIdToken: async (t) => (t === "tok_u1" ? { uid: "u1" } : Promise.reject(new Error("bad"))) }, ...extra };
  const out = { status: 0, body: undefined, headers: {} };
  const res = {
    setHeader: (k, v) => (out.headers[k.toLowerCase()] = v),
    getHeader: (k) => out.headers[k.toLowerCase()],
    status(code) { out.status = code; return this; },
    json(b) { out.body = b; return this; },
    end() { return this; }
  };
  await broll(req, res);
  return out;
}

await test("POST /api/media-search works without sign-in and never needs a client key", async () => {
  MF._clearMediaCache();
  const r = await call({ q: "lamps", kind: "image" }, { query: { action: "search" }, extra: { _fetch: fakeFetch(), _env: {} } });
  assert.equal(r.status, 200);
  assert.ok(r.body.results.length >= 2);
});

await test("POST /api/media-resolve needs sign-in", async () => {
  const r = await call({ url: "https://cdn.example.com/pic.jpg" }, { query: { action: "resolve" } });
  assert.equal(r.status, 401);
  const ok = await call({ url: "https://cdn.example.com/pic.jpg" }, { query: { action: "resolve" }, headers: { authorization: "Bearer tok_u1" }, extra: { _lookup: fakeLookup(DNS), _request: fakeRequest({ "https://cdn.example.com/pic.jpg": { headers: { "content-type": "image/jpeg" }, body: JPG } }) } });
  assert.equal(ok.status, 200, JSON.stringify(ok.body));
  assert.equal(ok.body.kind, "image");
  const bad = await call({ url: "https://evil.example.com/x.jpg" }, { query: { action: "resolve" }, headers: { authorization: "Bearer tok_u1" }, extra: { _lookup: fakeLookup(DNS), _request: fakeRequest({}) } });
  assert.equal(bad.status, 422);
});

await test("vercel.json routes both endpoints to the existing broll function", async () => {
  const fs = await import("node:fs");
  const v = JSON.parse(fs.readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
  const map = Object.fromEntries(v.rewrites.map((r) => [r.source, r.destination]));
  assert.equal(map["/api/media-search"], "/api/broll?action=search");
  assert.equal(map["/api/media-resolve"], "/api/broll?action=resolve");
  const fns = fs.readdirSync(new URL("../api/", import.meta.url)).filter((f) => f.endsWith(".js"));
  assert.ok(fns.length <= 12, `Vercel Hobby allows 12 functions, found ${fns.length}`);
});

console.log(`\n${passed} media finder checks passed`);
