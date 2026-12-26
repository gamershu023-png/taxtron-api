// The rest of Chhattisgarh. The older districts are written out in more.js; here every map is a short list (cg-list.js) and this file
// makes the same kind of region out of it: places, boards, temples, station, bus, race, games. Course of the metro, hills and dams come from
// cg-lines.js, which tools/lines.py works out from open map data and open heights. README, "All 33 districts", says how to write a list.
import { LIST } from './cg-list.js';
import { LINES } from './cg-lines.js';

const JAI = { devi: ['जय माता दी', 'Jai Mata Di'], linga: ['हर हर महादेव', 'Har Har Mahadev'], ram: ['सियावर रामचंद्र की जय', 'Jai Shri Ram'], vishnu: ['जय श्री हरि', 'Jai Shri Hari'], kali: ['जय माँ काली', 'Jai Maa Kali'], jag: ['जय जगन्नाथ', 'Jai Jagannath'], krishna: ['राधे राधे', 'Radhe Radhe'], tri: ['जय महामाया', 'Jai Mahamaya'], ganesh: ['जय श्री गणेश', 'Jai Shri Ganesh'] };
/** Colours of a temple outside: board, wall, tower. */
const COL = { red: [['#8a1420', '#fbf0dc', '#d2562f'], ['#8a1420', '#f6ead6', '#c4342a'], ['#7a1450', '#f3d9c4', '#b8405e']], white: [['#8a4a12', '#fbf6ea', '#d9822e'], ['#14407a', '#fbf6ea', '#d9a62e']], paint: [['#8a4a12', '#f6efe2', '#d9a62e'], ['#1f5a7a', '#eef2f0', '#4f9ab0']], stone: [['#5a3a2a', '#b8a48a', '#8a7560']] };
/** Boards by kind: colour, wall, size of the building behind, size of the board. */
const GATE = { h: ['#b3201c', '#f4f1ea', { w: 42, floors: 2 }], c: ['#14407a', '#efe6d2', { w: 44, floors: 2 }], s: ['#1f5a7a', '#efe6d2', { w: 38, floors: 2 }], o: ['#7a2a18', '#e9d4b0', { w: 34, floors: 2 }], g: ['#2f7a2f', '#efe6d2'], w: ['#2f5a2a', '#b98d63'], l: ['#1f4f7f', '#e3ddcf'], f: ['#2f5a2a', '#b98d63'], k: ['#8a3a12', '#c98a5a'], T: ['#1f6a4a', '#efe6d2', null, 1.2], m: ['#8a3a1a', '#c98a5a', null, 1.3], p: ['#7a2a18', '#e9d4b0', { w: 46, floors: 2 }] };
const WALL = [['#efe0c4', '#8a3a2a'], ['#e9dcc0', '#2f6a7a'], ['#e9d4b0', '#8a3a1a'], ['#e6e0d0', '#5a2f8a']], cut = (s) => s.split(/[,(]/)[0].trim(), f2 = (s) => s.split(',').map(Number);

export const CG_REGIONS = {}, CG_DISTRICTS = [], CG_SHRINES = {}, CG_DAMS = {};
for (const d of LIST) {
  const D = [d.hi, d.en, [], d.div | 0]; CG_DISTRICTS.push(D);
  d.maps.forEach((text) => {
    const rows = text.trim().split('\n').map((r) => r.trim()), [id, code, hi, en] = rows.shift().slice(1).split('|'), L = LINES[id] || {}, R = { id, dir: id + '/', hi, en, rural: 1, field: [0, 0], stn: 'none', rail: '', places: [], big: [], gates: [], temples: [], fun: [], cg: 1, net: d.net || 0, stns: {}, falls: [], caves: [], mines: [] }, by = {}, on = (k) => k.split(' ').filter(Boolean).map((v) => (by[v] ? code + v : v)); let main = null, n = id.length;
    D[2].push(id); CG_REGIONS[id] = R;
    for (const r of rows) {
      const k = r[0], a = r.slice(2).split('|');
      if (k === 'V') { R.places.push(...r.slice(2).split(';').map((v) => { const [h, e, lon, lat] = v.split(','); return { v: 1, a: [h, e, +lon, +lat] }; })); continue; }
      if (k === '~') { const l = on(r.slice(2)), nm = (i) => R.places.find((p) => p[0] === i); R.race = l.slice(0, 4); R.raceHi = `${cut(nm(l[0])[1])} ले ${cut(nm(l[Math.min(3, l.length - 1)])[1])}`; R.bus = l; R.busHi = `${cut(nm(l[0])[1])} ले ${cut(nm(l.at(-1))[1])}`; R.busEn = `${cut(nm(l[0])[2])} to ${cut(nm(l.at(-1))[2])}`; continue; }
      const [q, h, e, at, x, facts] = a, [lon, lat] = f2(at), I = code + q; by[q] = k; R.places.push([I, h, e, lon, lat]); R.hub ??= I; const H = cut(h), E = cut(e).toUpperCase();
      if (GATE[k]) R.gates.push([I, H, E, ...GATE[k]]);
      if (k === 'h' && !R.hosp) Object.assign(R, { hosp: I, hospHi: H, hospEn: 'the ' + e });
      if (k === 'b' && !R.taxi) Object.assign(R, { taxi: I, taxiHi: 'बस स्टैंड ले सुरू', buses: [I, H, E, (x || 'रइपुर,गांव;टेसन,बजार').split(';').map((v) => v.split(',')), WALL[n % 4][1]] });
      if (k === 'r' && !R.front) { const [w, t] = WALL[n % 4]; Object.assign(R, { stn: I, rail: `${H.replace(/ टेसन$/, '')}  ${E.replace(/ STATION$/, '')}`, front: [I, H.replace(/ टेसन$/, ''), E.replace(/ STATION$/, ''), { w: 42, h: 9.2, wall: w, trim: t }] }); } if (k === 'r' && x) R.stns[x] = I;
      if ('lfwg'.includes(k)) R.view ??= I; if (k === 'f') R.falls.push(I); if (k === 'k') R.caves.push(I); if (k === 'm') R.mines.push([lon, lat, x === 'iron' ? 0 : 1]); if (k === 'e') R.power = [lon, lat];
      if (k === 't') {
        const [god, look, size, style] = (x || 'devi,red,.6').split(','), s = +size || .6, S = CG_SHRINES[I] = { hi: H, en: e, god, look, jai: JAI[god] }; if (!main) { main = I; S.main = 1; S.reg = id; } if (facts) S.facts = facts.split(';;').map((v) => v.split('~')); if (style) S.st = style; else { const c = COL[look][(R.temples.length + n) % COL[look].length]; R.temples.push([I, H, E, c[0], s, c[1], c[2]]); }
      }
      const g = { c: 'quiz', s: 'quiz', l: 'fish', f: 'fish', b: 'chai', r: 'chai' }[k]; if (g) R.fun.push([I, g]);
    }
    R.view ??= R.hub; R.taxi ??= R.hub; R.taxiHi ??= 'चौक ले सुरू'; const A = R.places[0], V = R.places.filter((p) => p.v).map((p) => p.a), vid = (v) => v[1].toLowerCase().replace(/[^a-z]/g, ''), P = R.places.find((p) => p[0] === main) || A;
    V.forEach((v, i) => R.fun.push([vid(v), ['gedi', 'gedi', 'goal', 'gedi', 'hockey', 'chai'][i % 6]])); R.fun.splice(14);
    R.big.push(['haat', 'हफ्ता बजार', `Weekly market (made up), ${cut(en)}`, A[3] + .0045, A[4] - .0035], ['mela', 'मेला', `Fair (made up), ${cut(P[2])}`, P[3] + .0022, P[4] - .0018]); if (V[0]) R.big.push(['kendra', 'धान खरीदी केंद्र', `Paddy buying centre (made up), ${V[0][1]}`, V[0][2] + .0012, V[0][3] + .0012]);
    if (L.metro) { const [e, from, to, stops] = L.metro; R.metro = { ends: e.map((v) => v || null), from, ...(to ? { to } : {}), stops: on(stops), v: 72, k: 3 }; }
    R.hills = (L.hills || '').split(';').filter(Boolean).map(f2); if (L.dams) CG_DAMS[id] = L.dams.map(([q, line, h2, e2]) => ({ id: code + q, line, h: 5.6, gates: [.42, .5, 6], hi: h2, en: e2 }));
  });
}
