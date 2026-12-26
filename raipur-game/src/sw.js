// Lets the Android app open without internet: it keeps the game and every map that was played once. Turned on by app.js.
// The page itself always comes from the network when there is one, so an update of the site is never held back.
// Files carry their version in the address (?v=), so a kept file is never out of date; an older version is thrown away.
const NAME = 'raipur-1', FILES = '/guard/raipur/', PAGE = '/raipur';
const SORRY = `<!DOCTYPE html><html lang="hne"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>रइपुरिहा</title><style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:12px;padding:24px;box-sizing:border-box;text-align:center;background:#ffc21a;color:#1c1410;font:18px/1.5 system-ui,sans-serif}h1{margin:0;font-size:26px}p{margin:0}a{margin-top:8px;padding:12px 24px;border-radius:999px;background:#1c1410;color:#fff6e3;text-decoration:none;font-weight:700}</style><h1>इंटरनेट नइ हे</h1><p>पहिली बार खेले बर इंटरनेट चाही।<br><span lang="en">The first start needs the internet. After that the game also opens without it.</span></p><a href="/raipur?app=1">फेर खोलव · Try again</a></html>`;

/** The address a file is kept under, or null when it is not one of the game's own files with a version. */
function keyOf(url) {
  const u = new URL(url); if (u.origin !== location.origin || !u.pathname.startsWith(FILES)) return null;
  const v = u.searchParams.get('v'); return v && !u.searchParams.has('again') ? u.origin + u.pathname + '?v=' + v : null;
}
async function put(key, res) {
  const c = await caches.open(NAME), path = new URL(key).pathname; await c.put(key, res);
  for (const old of await c.keys()) if (new URL(old.url).pathname === path && old.url !== key) await c.delete(old);
}
async function page(req) {
  const c = await caches.open(NAME);
  try {
    const r = await fetch(req); if (r.ok) { await c.put(PAGE, r.clone()); return r; }
    return (await c.match(PAGE)) || r; // the site has trouble or the bot check said no: the kept page still plays
  } catch { return (await c.match(PAGE)) || new Response(SORRY, { headers: { 'content-type': 'text/html; charset=utf-8' } }); }
}
/** The kept file with the same path but an older version. */
async function older(c, key) { const path = new URL(key).pathname; for (const q of await c.keys()) if (new URL(q.url).pathname === path) return c.match(q); }
/**
 * From the phone, or else from the network. All maps share one version number, so a release that changes one of them gives
 * every map a new address: the site is asked whether the file really changed, and if not nothing is downloaded again.
 * Without internet the older version is used, so a kept map stays playable after a release.
 */
async function file(req, key, later = (p) => p) {
  const c = await caches.open(NAME), had = await c.match(key); if (had) return had;
  const old = await older(c, key), tag = old?.headers.get('etag'); let r = null;
  if (tag) {
    try { r = await fetch(key, { cache: 'no-store', headers: { 'If-None-Match': tag } }); } catch { return old; }
    if (r.status === 304) { later(put(key, old.clone()).catch(() => {})); return old; }
  }
  if (!r?.ok) try { r = await fetch(req); } catch (e) { if (old) return old; throw e; }
  if (r.status === 200) later(put(key, r.clone()).catch(() => {})); // a broken download or a full phone: nothing is kept
  return r;
}
addEventListener('install', () => skipWaiting());
addEventListener('activate', (e) => e.waitUntil((async () => { for (const n of await caches.keys()) if (n.startsWith('raipur-') && n !== NAME) await caches.delete(n); await clients.claim(); })()));
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') { if (new URL(e.request.url).pathname === PAGE) e.respondWith(page(e.request)); return; }
  const key = keyOf(e.request.url); if (key) e.respondWith(file(e.request, key, (p) => e.waitUntil(p)));
});
addEventListener('message', (e) => e.waitUntil((async () => {
  const c = await caches.open(NAME);
  for (const url of e.data?.keep || []) try {
    if (url === location.origin + PAGE) { if (!await c.match(PAGE)) { const r = await fetch(url); if (r.ok) await c.put(PAGE, r); } continue; }
    const key = keyOf(url); if (key && !await c.match(key)) { const r = await fetch(url, { cache: 'force-cache' }); if (r.status === 200) await put(key, r); }
  } catch { /* the next visit tries again */ }
})()));
