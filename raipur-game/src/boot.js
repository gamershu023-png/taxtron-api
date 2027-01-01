// The first few lines that run: they bring in everything the game needs on a weak mobile network, then start it.
// A download that breaks is tried again, one that hangs is dropped and asked for again, and without any network the
// page waits for it. SIZES is filled in by build.mjs. main.js takes the files from window.RAIPUR.
// Older Chrome, from 80 on, lacks some of these.
window.FinalizationRegistry ||= class { register() {} unregister() {} }; window.WeakRef ||= class { constructor(o) { this.o = o; } deref() { return this.o; } };
Object.hasOwn ||= (o, k) => Object.prototype.hasOwnProperty.call(o, k); for (const A of [Array, String, Object.getPrototypeOf(Int8Array)]) A.prototype.at || Object.defineProperty(A.prototype, 'at', { configurable: true, writable: true, value(n) { n = Math.trunc(n) || 0; return this[n < 0 ? n + this.length : n]; } });
const el = document.documentElement, base = el.dataset.base || './', qs = new URLSearchParams(location.search), $ = (s) => document.querySelector(s);
const kept = (k) => { try { return JSON.parse(localStorage.getItem('raftaar_' + k)); } catch { return null; } };
const city = [qs.get('city'), kept('reg')].find((c) => Object.hasOwn(SIZES, c)) || 'raipur';
const dir = city === 'raipur' ? '' : city + '/', ver = el.dataset.v ? '?v=' + el.dataset.v : '', game = base + el.dataset.game;
const NAMES = ['map.json', 'buildings.bin', 'roads.bin'], sizes = [SIZES.game, ...SIZES[city]], sum = sizes.reduce((a, b) => a + b), got = sizes.map(() => 0);
const HANG = 15e3, TRIES = 5, wait = (ms) => new Promise((r) => setTimeout(r, ms));
try { if (qs.get('app') === '1' || sessionStorage.app === '1') el.classList.add('app'); } catch { /* no storage */ } // the Android app, see app.js; the game looks at this once when it starts
el.dataset.boot = 1; // again.js and the link in index.html look at this
let heard = Date.now(); // when the last piece of any file came in

async function once(url, i) {
  const stop = new AbortController(); got[i] = 0; heard = Date.now(); const watch = setInterval(() => { if (Date.now() - heard > HANG) stop.abort(); }, 1000);
  try {
    const r = await fetch(url, { signal: stop.signal }); if (!r.ok) throw new Error(`${url} ${r.status}`); const parts = []; let n = 0;
    if (!r.body) return new Uint8Array(await r.arrayBuffer());
    for (const rd = r.body.getReader(); ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got[i] = n += value.length; heard = Date.now(); $('#bar i').style.width = 5 + 80 * Math.min(1, got.reduce((a, b) => a + b) / sum) + '%'; }
    const o = new Uint8Array(n); n = 0; for (const p of parts) { o.set(p, n); n += p.length; } return o;
  } finally { clearInterval(watch); }
}
/** Tries a job until it works: five times, not counting the time without any network. */
async function again(job) {
  for (let k = 1; ; k++) try { return await job(); } catch (e) {
    if (navigator.onLine === false) { const p = $('#load p'), t = p.textContent; p.textContent = 'इंटरनेट नइ हे… Waiting for the internet'; await Promise.race([new Promise((r) => addEventListener('online', r, { once: true })), wait(20e3)]); p.textContent = t; if (k > 1) k--; } else if (k >= TRIES) throw e;
    await wait(400 * 2 ** k);
  }
}
/** Nothing helped. The first time the page opens itself again, after that the player gets a button. */
function fail(e) {
  console.error(e); try { if (!sessionStorage.rl && navigator.onLine !== false) { sessionStorage.rl = 1; location.reload(); return; } sessionStorage.removeItem('rl'); } catch { /* no storage */ }
  let gl = null; try { gl = document.createElement('canvas').getContext('webgl2'); } catch { /* none */ }
  $('#load p').textContent = gl ? 'लोड नइ होइस। Check the internet and try again.' : 'ए फोन म 3D नइ चलत हे। This phone cannot show 3D here. Updating Chrome in the Play Store may help.'; $('#bar').hidden = true; const b = $('#retry'); b.hidden = false; b.addEventListener('click', () => location.reload());
}
const files = Promise.all(NAMES.map((f, i) => again(() => once(base + dir + f + ver, i + 1)))); files.catch(() => {}); window.RAIPUR = { city, files };
// Chrome offers the home screen once, often before the game is there: kept for the button in the menu.
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); window.RAIPUR.app = e; }); addEventListener('appinstalled', () => { window.RAIPUR.app = null; });
// The game itself is downloaded first and then opened from the browser's store, because an import that hangs can't be stopped.
Promise.all([again(() => once(game, 0)).then(() => again(() => import(game))), files]).catch(fail);
