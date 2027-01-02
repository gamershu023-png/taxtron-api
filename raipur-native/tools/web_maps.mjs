// What the Android game must know to meet players of the browser game in the open world: the browser game's maps (order and projection),
// its vehicles, names and shouts. Run after a map was added there:  node tools/web_maps.mjs   -> game/data/web.json
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), web = path.join(here, '../../raipur-game'), src = (f) => fs.readFileSync(path.join(web, 'src', f), 'utf8');
const { REGIONS } = await import(path.join(web, 'src/places.js')); const list = (name, text) => new Function(`return ${text.match(new RegExp(`\\b${name} = (\\[.*?\\])(?:, [A-Z]+ = |;)`, 's'))[1]}`)();
const maps = Object.keys(REGIONS).sort().map((id) => { const m = JSON.parse(fs.readFileSync(path.join(web, 'data', REGIONS[id].dir || '', 'map.json'))); return { id, lon: m.lon0, lat: m.lat0, kx: m.kx, kz: m.kz, hx: m.hx, hz: m.hz }; });
const spec = src('models.js').match(/export const SPEC = \{\n([\s\S]*?)\n\};/)[1]; const types = [...spec.matchAll(/^ {2}(\w+): \{/gm)].map((m) => m[1]); const open = src('open.js');
const out = { v: +open.match(/V = (\d+)/)[1], types, maps, a: list('A', open), b: list('B', open), shouts: list('SHOUTS', src('room.js')).map((s) => s[0]) };
// which of these maps a place of this game lies on: the one whose middle is nearest
const zones = JSON.parse(fs.readFileSync(path.join(here, 'zones.json'))); out.zones = {};
for (const [z, { center: [lon, lat] }] of Object.entries(zones)) {
  const on = maps.map((m, i) => [Math.abs((lon - m.lon) * m.kx) / m.hx, Math.abs((lat - m.lat) * m.kz) / m.hz, i]).filter(([a, b]) => a < 1 && b < 1).sort((p, q) => Math.max(p[0], p[1]) - Math.max(q[0], q[1])); const own = on.find(([, , i]) => maps[i].id === ({ mana: 'raipur', parsada: 'raipur', powerhouse: 'bhilai', durg: 'bhilai', dstation: 'bhilai', shivnath: 'bhilai', ispat: 'bhilai', civic: 'bhilai', nandini: 'bhilai', maitri: 'bhilai', supela: 'bhilai' }[z] || z)); if (on.length) out.zones[z] = [(own || on[0])[2], lon, lat, 111320 * Math.cos(lat * Math.PI / 180), 110700];   // and the middle and scale of this game's place   // the town before the country round it
}
fs.writeFileSync(path.join(here, '../game/data/web.json'), JSON.stringify(out)); console.log(out.v, types.length, 'vehicles', maps.length, 'maps', Object.entries(out.zones).map(([z, i]) => `${z}:${maps[i[0]].id}`).join(' '), out.a.length, out.b.length, out.shouts.length, 'missing', Object.keys(zones).filter((z) => !(z in out.zones)).join());
