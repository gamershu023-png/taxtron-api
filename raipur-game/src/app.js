// Only for the Android app (raipur-game/android), which opens the page with ?app=1. In a browser nothing here happens.
// It marks the page with the class "app", keeps links to Belvoid's shops out of the app, and turns on sw.js, so that
// the game also opens without internet. MAPS and DIVS are filled in by build.mjs from places.js, so a new district shows up by itself:
// the app needs no new version for it.

/** The look a phone starts with in the app, from the name of its graphics chip: strong phones get the full one. */
function chip(name, mem = 4) {
  const n = (r) => +(name.match(r)?.[1] || 0), a = n(/Adreno[^\d]*(\d{3})/i), g = n(/Mali-G(\d+)/i), top = /Immortalis|Xclipse|Adreno[^\d]*X\d/i.test(name);
  if (mem >= 8 && (top || a >= 730 || (g >= 710 && g < 1000) || g === 78)) return 'high';
  if (mem >= 4 && (top || a >= 642 || g >= 610 || [76, 77, 78].includes(g))) return 'mid';
  return 'low';
}
/** Once, and only when neither the player nor the game has picked a look. main.js goes down by itself when the phone can't keep up. */
function look0() {
  try {
    if (localStorage.raftaar_applook) return; localStorage.raftaar_applook = '1'; if (JSON.parse(localStorage.raftaar_q || 'null')) return;
    const gl = document.createElement('canvas').getContext('webgl2'), x = gl?.getExtension('WEBGL_debug_renderer_info'), name = String(gl?.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '');
    gl?.getExtension('WEBGL_lose_context')?.loseContext(); localStorage.raftaar_q = JSON.stringify(chip(name, navigator.deviceMemory));
  } catch { /* the game's own choice */ }
}
(() => {
  let app = new URLSearchParams(location.search).get('app') === '1';
  try { if (app) sessionStorage.app = '1'; else app = sessionStorage.app === '1'; } catch { /* no storage: the address alone decides */ }
  if (!app) return;
  document.documentElement.classList.add('app');
  look0();
  // Google Play wants the privacy page to be reachable from inside the app. Digital goods sold elsewhere must not be.
  for (const a of document.querySelectorAll('a.home')) { a.href = 'https://belvoid.com/privacy#raipur-game'; a.innerHTML = '<b>गोपनीयता</b><small>Privacy: what the game keeps</small>'; }
  for (const a of document.querySelectorAll('a[href="https://belvoid.com"], a[href="https://belvoid.com/"]')) a.replaceWith(...a.childNodes);
  if (!navigator.serviceWorker) return;
  // ---------- maps on this phone: download a district for playing without internet, or remove it ----------
  const el = document.documentElement, base = location.origin + (el.dataset.base || '/guard/raipur/'), ver = '?v=' + el.dataset.v, FILES = ['map.json', 'buildings.bin', 'roads.bin'], FAR = 'far.bin'; // the mountains: downloaded too, but the map also plays without them
  const dir = (id) => base + (id === 'raipur' ? '' : id + '/'), mb = (n) => (n / 1048576).toFixed(1) + ' MB', all = MAPS.flatMap((d) => d[2]), box = document.createElement('div'); let busy = '', note = '', got = {};
  /** What is on the phone, in any version: {map: true}. */
  async function look() {
    const c = await caches.open('raipur-1'), have = new Set((await c.keys()).map((r) => r.url.split('?')[0])); got = {};
    for (const [id] of all) if (FILES.every((f) => have.has(dir(id) + f))) got[id] = true;
  }
  function draw() {
    const open = new Set([...box.querySelectorAll('details[open]')].map((d) => d.dataset.k)); // stays as it was
    const row = ([hi, en, l], k) => {
      const left = l.filter(([id]) => !got[id]), size = left.reduce((n, m) => n + m[3], 0);
      return `<h4>${en.replace(' district', '')}<small>${hi}. ${l.length - left.length} of ${l.length} ${l.length > 1 ? 'maps' : 'map'} here</small></h4><div>${left.length ? `<button data-keep="${k}"${busy ? ' disabled' : ''}><b>${busy === 'k' + k ? 'Downloading…' : 'Download'}</b><small>डाउनलोड करव, ${mb(size)}</small></button>` : ''}${left.length < l.length ? `<button data-drop="${k}"${busy ? ' disabled' : ''}><b>Remove</b><small>फोन ले हटावव</small></button>` : ''}</div>`;
    };
    // By division, as the list of maps above it. k stays the district's place in MAPS.
    box.innerHTML = `<h3>Maps on this phone<small>नक्सा फोन म रखव. They open without internet</small></h3><p class="fine" lang="en">${note || 'A map you play is kept by itself. New districts appear here on their own.'}</p>` + DIVS.map(([hi, en], n) => {
      const l = MAPS.map((d, k) => [d, k]).filter(([d]) => d[3] === n), here = l.flatMap(([d]) => d[2]).filter(([id]) => got[id]).length; if (!l.length) return '';
      return `<details data-k="${n}"${open.has(String(n)) ? ' open' : ''}><summary><b>${en}</b><small>${hi}, ${here} of ${l.flatMap(([d]) => d[2]).length} maps here</small></summary>${l.map(([d, k]) => row(d, k)).join('')}</details>`;
    }).join('');
  }
  async function keep(k) {
    const l = MAPS[k][2].filter(([id]) => !got[id]); busy = 'k' + k; let n = 0; draw();
    try {
      for (const [id, , en] of l) { note = `Downloading ${en}, ${++n} of ${l.length}`; draw(); for (const f of FILES) { const r = await fetch(dir(id) + f + ver); if (!r.ok) throw new Error(r.status); await r.arrayBuffer(); } await fetch(dir(id) + FAR + ver).then((r) => r.arrayBuffer()).catch(() => {}); }
      note = `${MAPS[k][1]} is on this phone now.`; for (let i = 0; i < 20; i++) { await look(); if (l.every(([id]) => got[id])) break; await new Promise((r) => setTimeout(r, 250)); } // sw.js puts them away
      if (!l.every(([id]) => got[id])) note = 'The phone has no room for it, or the download broke off. Try again.';
    } catch { note = 'It did not work. Check the internet and try again. What already came stays.'; await look(); }
    busy = ''; draw();
  }
  async function drop(k) {
    const c = await caches.open('raipur-1'), paths = new Set(MAPS[k][2].flatMap(([id]) => [...FILES, FAR].map((f) => dir(id) + f)));
    for (const r of await c.keys()) if (paths.has(r.url.split('?')[0])) await c.delete(r); note = `${MAPS[k][1]} was removed. It downloads again when you go there.`; await look(); draw();
  }
  function shelf() {
    box.className = 'areas'; box.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || busy) return; if (b.dataset.keep) keep(+b.dataset.keep); else if (b.dataset.drop) drop(+b.dataset.drop); });
    document.querySelector('#menu .areas')?.after(box); note = navigator.serviceWorker.controller ? '' : 'Open the app once more, then maps can be downloaded here.';
    const again = () => { if (navigator.serviceWorker.controller) note = ''; look().then(draw); }; again(); navigator.serviceWorker.addEventListener('controllerchange', again);
    new MutationObserver(() => { if (!document.querySelector('#menu').hidden && !busy) look().then(draw); }).observe(document.querySelector('#menu'), { attributes: true, attributeFilter: ['hidden'] });
  }
  shelf(); addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('/guard/raipur/sw.js', { scope: '/raipur', updateViaCache: 'none' });
      const { active } = await navigator.serviceWorker.ready;
      // What this visit loaded before the worker was there. Later, so that it doesn't get in the way of the start.
      setTimeout(() => active.postMessage({ keep: [location.origin + '/raipur', ...performance.getEntriesByType('resource').map((r) => r.name)] }), 15e3);
    } catch (e) { console.warn('offline copy', e); }
  });
})();
