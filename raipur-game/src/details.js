// Small things that make a street or a village look lived in. All of them are placed by chance, none is map data.
import { LITE, rgb } from './geo.js';

const W1 = rgb('#f4efe2'), RED = rgb('#c4342b'), YE = rgb('#f2c22e'), DK = rgb('#26292c'), GY = rgb('#8d9499'), WOOD = rgb('#7a5433'), ROPE = rgb('#d9c79a'), MUD = rgb('#a8794f'), TERRA = rgb('#b5563a'), LEAF = rgb('#5d8f3c'), LEAF2 = rgb('#3c6428'), BIN = [rgb('#2f7a3f'), rgb('#2a5f9e')], HAY = rgb('#d9b45a'), HAY2 = rgb('#b08a3a'), PEBBLE = rgb('#8b8378'), BLUE = rgb('#2f6fae');

/** What stands in front of a village house: a tulsi altar, a string cot, a hand pump, pots, hay, cow dung cakes on the wall, a cart. */
export function yard(W, P, c, x, z, a, i, L) {
  const s = Math.sin(a), k = Math.cos(a), at = (u, o) => [x + k * u + s * o, z - s * u + k * o], bx = (u, y, o, w, h, d, col, ...r) => { const [X, Z] = at(u, o); P.box(X, y, Z, w, h, d, col, a, ...r); }, cy = (u, y, o, r, h, col, n = 8, r2 = r) => { const [X, Z] = at(u, o); P.cyl(X, y, Z, r, h, col, n, 'y', r2); }, ok = (u, o, r) => { const [X, Z] = at(u, o); return W.free(X, Z, r, .6); }, solid = (u, o, r) => { const [X, Z] = at(u, o); c.solids.push(W.solid(X, Z, r)); }, kind = i % 9, u = ((i * 7) % 5 - 2) * Math.max(0, L / 2 - 1.6) / 2;
  if (kind === 0) { if (!ok(u, 2.4, .7)) return; bx(u, 0, 2.4, 1, .3, 1, W1); bx(u, .3, 2.4, .7, .8, .7, i % 2 ? TERRA : BLUE, .86, .86); bx(u, 1.1, 2.4, .8, .12, .8, W1); const [X, Z] = at(u, 2.4); P.ball(X, 1.5, Z, .34, .38, .34, LEAF, LEAF2, 6, 4); solid(u, 2.4, .6); }
  else if (kind === 1 || kind === 5) { if (!ok(u, 2.3, 1)) return; for (const q of [-.9, .9]) for (const e of [-.42, .42]) cy(u + q, 0, 2.3 + e, .05, .5, WOOD, 5); for (const e of [-.42, .42]) bx(u, .42, 2.3 + e, 1.9, .07, .07, WOOD); for (const q of [-.92, .92]) bx(u + q, .42, 2.3, .07, .07, .9, WOOD); bx(u, .43, 2.3, 1.75, .04, .78, ROPE); if (kind === 5) bx(u - .6, .47, 2.3, .5, .12, .6, i % 2 ? RED : BLUE); solid(u, 2.3, .8); }
  else if (kind === 2) { if (!ok(u, 3.6, 1)) return; cy(u, 0, 3.6, 1.1, .12, GY, 14); cy(u, .12, 3.6, .11, .95, rgb('#3f7a4a'), 8); cy(u, 1.05, 3.6, .15, .35, rgb('#3f7a4a'), 8); bx(u, 1.3, 3.25, .06, .07, 1.1, DK); bx(u + .22, .86, 3.6, .4, .08, .08, rgb('#3f7a4a')); cy(u + .5, .12, 3.6, .17, .3, rgb('#cfd6d9'), 8, .2); solid(u, 3.6, .5); }
  else if (kind === 3) { for (let q = 0; q < 3; q++) { const [X, Z] = at(u + q * .5 - .5, 1.1); if (W.nearest(X, Z, 6)?.d < 3) return; P.ball(X, .24, Z, .22, .24, .22, TERRA, MUD, 7, 5); P.cyl(X, .42, Z, .1, .1, TERRA, 7, 'y', .13); } }
  else if (kind === 4) { if (!ok(u, 3.4, 1.8)) return; cy(u, 0, 3.4, 1.35, 1.3, HAY, 10, 1.6); cy(u, 1.3, 3.4, 1.65, 1.3, HAY2, 10, .12); solid(u, 3.4, 1.5); }
  else if (kind === 6) { for (let q = 0; q < 12; q++) { const [X, Z] = at(u + (q % 4) * .42 - .6, .06); P.ball(X, .7 + Math.floor(q / 4) * .42, Z, k * k > .5 ? .16 : .05, .16, k * k > .5 ? .05 : .16, rgb('#6b5236'), rgb('#54402a'), 6, 4); } }
  else if (kind === 7 && ok(u, 3.4, 1.7)) { for (const q of [-.72, .72]) { const [X, Z] = at(u + q, 3.4), p = (t, r) => { const y = .62 + Math.cos(t) * r, o = Math.sin(t) * r; return [X + s * o, y, Z + k * o]; }; for (let j = 0; j < 10; j++) P.rod(p(j * .628, .58), p((j + 1) * .628, .58), .05, WOOD, .05, 4); for (let j = 0; j < 3; j++) P.rod(p(j * 1.047, .55), p(j * 1.047 + 3.1416, .55), .03, WOOD, .03, 4); } bx(u, .74, 3.4, 1.2, .1, 2.2, rgb('#96693f')); for (const q of [-.5, .5]) bx(u + q, .84, 3.3, .06, .3, 2, WOOD); { const [X, Z] = at(u, 4.5), [X2, Z2] = at(u, 6.4); P.rod([X, .78, Z], [X2, .35, Z2], .06, WOOD, .05, 5); } solid(u, 3.4, 1.1); solid(u, 5.6, .5); }
}

/** Along the roads: pairs of bins, letter boxes, boxes of the power company, planters; on country roads kilometre stones and pairs of reflectors. */
export function roadside(W, e, c, P, dx, dz, every, town) {
  const w = e.w / 2, a = Math.atan2(dx, dz), Lx = dz, Lz = -dx, put = (x, z, o, r) => { const X = x + Lx * o, Z = z + Lz * o; return W.hit(X, Z, r) || W.byGate(X, Z) || W.inWater(X, Z) || W.onRoad(e, X, Z) || W.paved(X, Z, c) ? null : [X, Z]; };
  if (town) { every(118, (x, z, s) => { if (s < 14 || s > e.len - 14) return; const o = w + 2.7, t = put(x, z, o, .6); if (!t) return; const [X, Z] = t, k = (s / 118 | 0) + e.id, b = (u, y, q, bw, h, bd, col, ...r) => P.box(X + dx * u + Lx * q, y, Z + dz * u + Lz * q, bd, h, bw, col, a, ...r);
      if (k % 4 < 2) { for (const q of [0, 1]) { const u = q * .95 - .47; b(u, .3, 0, .62, .75, .55, BIN[q]); b(u, 1.05, 0, .68, .08, .6, DK); for (const g of [-.36, .36]) b(u + g, 0, 0, .05, 1.15, .06, GY); } }
      else if (k % 4 === 2) { P.cyl(X, 0, Z, .27, 1.25, RED, LITE.v ? 8 : 12); P.cyl(X, 1.25, Z, .33, .1, RED, LITE.v ? 8 : 12); P.ball(X, 1.34, Z, .29, .14, .29, RED, RED, 8, 4); P.cyl(X, 0, Z, .29, .16, DK, 10); b(0, .98, -.27, .3, .05, .04, DK); }
      else { b(0, 0, 0, 1.3, .25, .7, PEBBLE); b(0, .25, 0, 1.15, 1.35, .55, rgb('#a9b3b0')); b(0, 1.6, 0, 1.25, .07, .65, rgb('#8d9896')); b(0, .5, -.29, .04, .95, .02, DK); b(-.3, 1.1, -.29, .26, .24, .02, YE); }
      c.solids.push(W.solid(X, Z, .6)); }, 50); return; }
  if (e.k > 2) return; every(500, (x, z, s) => { const t = put(x, z, w + 1.6, .4); if (!t) return; const [X, Z] = t; P.box(X, 0, Z, .55, .72, .28, W1, a); P.cyl(X, .72, Z, .275, .06, YE, 10); P.box(X, .72, Z, .55, .3, .28, YE, a, .55, 1); P.box(X, .2, Z, .4, .1, .3, DK, a); c.solids.push(W.solid(X, Z, .35)); }, 200);
  if (!LITE.v) every(48, (x, z) => { for (const o of [w + .9, -w - .9]) { const t = put(x, z, o, .2); if (t) { P.box(t[0], 0, t[1], .14, .8, .14, W1, a); P.box(t[0], .52, t[1], .15, .16, .15, RED, a); } } }, 9);
}

/** People who wait on a platform, plain and still. */
export function waiting(m, A, list, y, a) {
  const skin = [rgb('#8a5a3a'), rgb('#9a6a48'), rgb('#6f4630')], shirt = ['#e8751a', '#2f6fae', '#f4f1ea', '#c04a8a', '#3f8f5f', '#e8b53a', '#7a3fa0'].map(rgb), low = ['#2b3345', '#5a4636', '#3a3f45', '#8a1c3c'].map(rgb);
  for (const [u, o, k] of list) { const [x, z] = A(u, o), c = shirt[k % 7], d = low[k % 4], c1 = Math.cos(a), s1 = Math.sin(a), sari = k % 3 === 0; if (sari) m.cyl(x, y, z, .26, .95, c, 8, 'y', .17); else for (const q of [-.09, .09]) m.cyl(x + s1 * q, y, z + c1 * q, .085, .86, d, 6); m.ball(x, y + 1.14, z, .2, .33, .17, c, c, 7, 5); for (const q of [-1, 1]) m.rod([x + s1 * q * .22, y + 1.36, z + c1 * q * .22], [x + s1 * q * .27, y + .82, z + c1 * q * .27], .05, sari ? skin[k % 3] : c, .04, 5); m.cyl(x, y + 1.42, z, .05, .1, skin[k % 3], 6); m.ball(x, y + 1.62, z, .115, .145, .125, skin[k % 3], skin[k % 3], 8, 6); m.ball(x, y + 1.68, z, .125, .11, .135, DK, DK, 7, 4); if (k % 4 === 1) m.box(x + c1 * .3, y, z - s1 * .3, .34, .5, .2, shirt[(k + 3) % 7], a); }
}
