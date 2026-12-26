// Real shops along the main roads. Names and spots come from open business listings (build-shops.py); the house a shop
// gets, its colours and the look of its board are guesses. Plain letters, no logos, no sponsors. What the building looks
// like (a pump, a sweet shop, a bank) is in fronts.js.
import * as THREE from 'three';
import { FONT, canvas, ctex, rgb } from './geo.js';
import { LOOK, arrange, dress, lookOf } from './fronts.js';
import { cellOf, goodsTex, markOf } from './goods.js';

const OWN = ['school', 'hosp', 'police', 'temple', 'gurud', 'church', 'masjid'], up = ([x, z], y) => [x, y, z], CW = 512, RH = 96, BLUE = ['#1c4f8c', '#ffffff'], POST = rgb('#7d858a'), BACK = rgb('#4a4f55');

/** The shops of a map. `look` is what the name says it sells. */
export function readShops(W) {
  const all = (W.map.shops || []).map(([n, x, z, a, w, t]) => { const look = lookOf(n, t), K = LOOK[look]; return { hi: n, en: `${K[1]} · ${K[2]}`, x, z, a, w, t, look, shop: 1 }; }); if (W.reg.bazar) { const [lon, lat, l] = W.reg.bazar, [X, Z] = W.at(lon, lat); for (const [n, u, v, look] of l) all.push({ hi: n, en: `${LOOK[look][1]} · ${LOOK[look][2]}`, x: X + u, z: Z + v, a: 0, w: 0, t: look, look, shop: 1, lane: 1 }); } /* a village whose shops are made up */ return { all, by: new Map(), lots: [] };
}
/** Once, when roads, places, metro and railway stand: gives every shop its house or its own ground, then sorts them by the 200 m square they stand in. */
export function settle(W) {
  const m = W.map, S = W.shops; S.all = S.all.filter((s) => !OWN.includes(s.t) || !W.places.some((p) => Math.hypot(p.x - s.x, p.z - s.z) < 110)); /* the game has its own model there */ arrange(W); S.all = S.all.filter((s) => s.lot || s.house !== undefined || !(W.onRoad(null, s.x, s.z) || W.hit(s.x, s.z, .5)));
  for (const s of S.all) { const k = Math.floor((s.z + m.hz) / m.ch) * m.nx + Math.floor((s.x + m.hx) / m.ch); S.by.get(k)?.push(s) || S.by.set(k, [s]); }
}
/** The house behind a board gets a shop's ground floor. Runs before the houses of the square are built. */
export function openShops(W, id) { for (const s of W.shops.by.get(id) || []) if (s.house !== undefined && W.b.k[s.house] !== 2) W.b.k[s.house] = 1; }
/** Boards of one square: all its names stand in one small picture. `P` takes posts and frames. */
export function boards(W, id, c, P, D) {
  const rows = [], q = { p: [], uv: [], ix: [] };
  const put = (row, x, y, z, w, h, a, both) => { const S = Math.sin(a), C = Math.cos(a); for (const f of both ? [1, -1] : [1]) { const b = q.p.length / 3; for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { q.p.push(x + C * u * w / 2 * f + S * .06 * f, y + v * h, z - S * u * w / 2 * f + C * .06 * f); q.uv.push((u + 1) / 2, row + 1 - v); } q.ix.push(b, b + 1, b + 2, b, b + 2, b + 3); } };
  const pics = { p: [], uv: [], ix: [] };
  for (const s of W.shops.by.get(id) || []) {
    const S = Math.sin(s.a), C = Math.cos(s.a), K = LOOK[s.look], r = rows.length, at = (u, o) => [s.x + C * u + S * o, s.z - S * u + C * o]; rows.push([s.hi, K[1], K[3], K[4]]);
    const face = (e, U, y, w, h) => { const b = pics.p.length / 3; for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const [X, Z] = U(u - .5); pics.p.push(X, y + v * h, Z); pics.uv.push(e[0] + (.004 + u * .992) * e[2], e[1] + (.01 + v * .98) * e[3]); } pics.ix.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    if (s.lot || s.house !== undefined) dress(W, s, c, P, (k, u, y, o, w, h) => face(cellOf(k), (t) => at(u + t * w, o), y, w, h), (k, u, y, o, w, h, flat) => { const e = markOf(k); if (flat) return face(e, (t) => at(u + t * w, o), y, w, h); for (const q of [1, -1]) face(e, (t) => at(u + q * .06, o - t * w * q), y, w, h); }, D);
    if (s.sign) { const [u, y, o] = s.sign, [x, z] = at(u, o), w = s.lot === 'fuel' ? 3.7 : 2.8, h = w * .25; if (s.lot === 'fuel') { put(r, ...up(at(0, -3.36), 4.88), 6.4, .72, s.a); P.box(x, y - .06, z, w + .14, h + .12, .08, BACK, s.a); } else { P.box(x, 0, z, .1, y, .1, POST, s.a); P.box(x, y - .05, z, w + .12, h + .1, .08, BACK, s.a); } put(r, x, y, z, w, h, s.a, true); continue; }
    if (s.lot || s.house !== undefined) { const w = Math.min(s.w - .3, 7.2), h = Math.max(.72, Math.min(1.15, w * .17)), y = 2.72; P.box(...up(at(0, .35), y - .06), w + .16, h + .12, .42, BACK, s.a); put(r, ...up(at(0, .55), y), w, h, s.a); continue; }
    for (const u of [-1.5, 1.5]) P.box(s.x + C * u, 0, s.z - S * u, .1, 3.5, .1, POST, s.a); P.box(s.x, 2.44, s.z, 3.7, .84, .08, BACK, s.a); put(r, s.x, 2.5, s.z, 3.56, .7, s.a, true); c.solids.push(W.solid(s.x, s.z, .5));
  }
  if (pics.p.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pics.p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(pics.uv, 2)); g.setIndex(pics.ix); g.computeVertexNormals(); g.computeBoundingSphere(); const t = goodsTex(), o = new THREE.Mesh(g, W.goods ||= new THREE.MeshLambertMaterial({ map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .32 })); W.group.add(o); c.meshes.push(o); }
  for (const [n, x, z, a] of rivers(W, c)) { const [hi, en] = n.split('|'), r = rows.length; rows.push([hi, en, ...BLUE]); for (const u of [-1.3, 1.3]) P.box(x + Math.cos(a) * u, 0, z - Math.sin(a) * u, .1, 3.1, .1, POST, a); P.box(x, 2.24, z, 3.3, .74, .06, BACK, a); put(r, x, 2.3, z, 3.16, .6, a, true); }
  if (!rows.length) return;
  const tex = ctex(canvas(CW, RH * rows.length, (g) => rows.forEach(([t, sub, bg, fg], i) => {
    const y = i * RH; g.fillStyle = bg; g.fillRect(0, y, CW, RH); g.strokeStyle = fg; g.lineWidth = 3; g.strokeRect(6, y + 6, CW - 12, RH - 12); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    let k = 54; do g.font = `700 ${k -= 2}px ${FONT}`; while (k > 22 && g.measureText(t).width > CW - 40); g.fillText(t, CW / 2, y + 41); g.font = `700 21px ${FONT}`; g.globalAlpha = .82; g.fillText(sub, CW / 2, y + 76); g.globalAlpha = 1;
  })));
  const g = new THREE.BufferGeometry(), n = rows.length; g.setAttribute('position', new THREE.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(q.uv.map((v, i) => (i % 2 ? 1 - v / n : v)), 2)); g.setIndex(q.ix); g.computeVertexNormals(); g.computeBoundingSphere();
  const o = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: .28 })); o.own = true; W.group.add(o); c.meshes.push(o);
}
/** Blue name boards where a bridge crosses a river that has a name on our map. */
function* rivers(W, c) {
  const F = W.map.flow || [], H = W.map.ch / 2; if (!F.length) return; let near = null;
  for (const e of W.within(c.cx - H, c.cz - H, c.cx + H, c.cz + H)) {
    if (!e.br || e.k > 3 || e.len < 14) continue; const x = e.x[0], z = e.z[0]; if (Math.abs(x - c.cx) > H || Math.abs(z - c.cz) > H) continue; const i = e.N >> 1; if (!W.inWater((e.x[i] + e.x[i - 1]) / 2, (e.z[i] + e.z[i - 1]) / 2)?.river) continue;
    near = null; let b = 1100; for (const f of F) { const d = Math.hypot(f[1] - x, f[2] - z); if (d < b) { b = d; near = f; } } if (!near) continue;
    const dx = e.x[1] - x, dz = e.z[1] - z, l = Math.hypot(dx, dz) || 1, X = x - dx / l * 9 + dz / l * (e.w / 2 + 2.4) * -1, Z = z - dz / l * 9 - dx / l * (e.w / 2 + 2.4) * -1; if (W.onRoad(null, X, Z) || W.hit(X, Z, .4) || W.inWater(X, Z)) continue; yield [near[0], X, Z, Math.atan2(-dx, -dz)];
  }
}
