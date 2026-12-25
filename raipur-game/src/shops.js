// Real shops along the main roads. Names and spots come from open business listings (build-shops.py); the house a shop
// gets, its colours and the look of its board are guesses. Plain letters, no logos, no sponsors.
import * as THREE from 'three';
import { FONT, LITE, canvas, ctex, rgb } from './geo.js';

const KIND = { food: ['खाना', 'Food', '#a3271c', '#fff1cf'], sweet: ['मिठाई, किराना', 'Sweets, groceries', '#c2571a', '#fff6dc'], cloth: ['कपड़ा, जेवर', 'Clothes, jewellery', '#7a1f52', '#ffe9f2'], tech: ['मोबाइल, बिजली', 'Mobiles, electronics', '#17457f', '#e9f3ff'], med: ['दवाई', 'Medicines', '#1b6f4a', '#f0fff4'], home: ['घर के समान', 'Hardware, home', '#5a4420', '#fff0c9'], fuel: ['पेट्रोल', 'Petrol', '#1d2f52', '#ffd34d'], bank: ['बैंक', 'Bank', '#f1ecdd', '#20386b'], book: ['किताब, छपाई', 'Books, printing', '#30506b', '#fdf3d0'], auto: ['गाड़ी', 'Cars and bikes', '#23262b', '#ffcf3f'], shop: ['दुकान', 'Shop', '#f3c62c', '#4a1410'], stay: ['होटल', 'Hotel', '#3b2a5e', '#ffe6a6'], show: ['मॉल, सिनेमा', 'Mall, cinema', '#0f5a63', '#eafcff'], farm: ['खेती, पसु', 'Farm and pets', '#3e6b22', '#f7ffe0'] };
const CW = 512, RH = 96, BLUE = ['#1c4f8c', '#ffffff'], POST = rgb('#7d858a'), BACK = rgb('#4a4f55'), PUMP = rgb('#e9e6dc'), ROOF = rgb('#e8e4d8');

/** The shops of a map, sorted by the 200 m square they stand in. */
export function readShops(W) {
  const m = W.map, by = new Map(), all = (m.shops || []).map(([n, x, z, a, w, t]) => ({ hi: n, en: `${KIND[t][0]} · ${KIND[t][1]}`, x, z, a, w, t, shop: 1 }));
  for (const s of all) { const k = Math.floor((s.z + m.hz) / m.ch) * m.nx + Math.floor((s.x + m.hx) / m.ch); by.get(k)?.push(s) || by.set(k, [s]); }
  return { all, by };
}
/** The house behind a board gets a shop's ground floor. Runs before the houses of the square are built. */
export function openShops(W, id) {
  for (const s of W.shops.by.get(id) || []) { s.on = false; if (!s.w) continue; const x = s.x - Math.sin(s.a) * .7, z = s.z - Math.cos(s.a) * .7, B = W.b; for (const i of W.cell(Math.floor(x / 25), Math.floor(z / 25)) || []) { const dx = x - B.x[i], dz = z - B.z[i]; if (B.w[i] < .1 || Math.abs(dx * B.c[i] + dz * B.s[i]) > B.w[i] + .3 || Math.abs(-dx * B.s[i] + dz * B.c[i]) > B.d[i] + .3) continue; if (B.k[i] !== 2) B.k[i] = 1; s.on = true; break; } }
}
/** Boards of one square: all its names stand in one small picture. `P` takes posts and frames. */
export function boards(W, id, c, P) {
  const rows = [], q = { p: [], uv: [], ix: [] };
  const put = (row, x, y, z, w, h, a, both) => { const S = Math.sin(a), C = Math.cos(a); for (const f of both ? [1, -1] : [1]) { const b = q.p.length / 3; for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { q.p.push(x + C * u * w / 2 * f + S * .06 * f, y + v * h, z - S * u * w / 2 * f + C * .06 * f); q.uv.push((u + 1) / 2, row + 1 - v); } q.ix.push(b, b + 1, b + 2, b, b + 2, b + 3); } };
  for (const s of W.shops.by.get(id) || []) {
    const S = Math.sin(s.a), C = Math.cos(s.a), K = KIND[s.t], r = rows.length; if (W.sites?.near?.(s.x, s.z)) continue; rows.push([s.hi, K[0], K[2], K[3]]);
    if (s.on) { const w = Math.min(s.w - .3, 7.2), h = Math.max(.72, Math.min(1.15, w * .17)), y = 2.72, x = s.x + S * .55, z = s.z + C * .55; P.box(x - S * .2, y - .06, z - C * .2, w + .16, h + .12, .42, BACK, s.a); put(r, x, y, z, w, h, s.a); continue; }
    if (s.w || W.onRoad(null, s.x, s.z) || W.hit(s.x, s.z, .5)) { rows.pop(); continue; }
    for (const u of [-1.5, 1.5]) P.box(s.x + C * u, 0, s.z - S * u, .1, 3.5, .1, POST, s.a); P.box(s.x, 2.44, s.z, 3.7, .84, .08, BACK, s.a); put(r, s.x, 2.5, s.z, 3.56, .7, s.a, true); c.solids.push(W.solid(s.x, s.z, .5));
    if (s.t === 'fuel' && !LITE.v) { const x = s.x - S * 11, z = s.z - C * 11; if (W.free(x, z, 5.5, 2)) { for (const u of [-3.4, 3.4]) { const X = x + C * u, Z = z - S * u; P.box(X, 0, Z, .4, 4.6, .4, POST, s.a); P.box(X, 0, Z + .001, 1.5, .22, 2.6, ROOF, s.a); P.box(X + S * .8, .22, Z + C * .8, .8, 1.6, .5, PUMP, s.a); c.solids.push(W.solid(X, Z, 1.1)); } P.box(x, 4.6, z, 10.5, .8, 7, ROOF, s.a); P.box(x, 4.8, z, 10.6, .34, 7.1, rgb('#c4342b'), s.a); } }
  }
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
