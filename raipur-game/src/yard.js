// The yard round a temple: paved court, low wall, gate with marigolds, the way to the road, a peepal with a round seat, a lamp tower and a tulsi.
// So a temple belongs to its place instead of standing in the grass like a model. Drawn by us, the same idea for all of them; real yards look different.
// The court takes the shape of the free ground: it stops before houses, roads, rails and water, and only what hangs together with the temple is paved.
import { LITE, MB, rgb } from './geo.js';
import { stall } from './temples.js';
import { peepal } from './village.js';

const T = 3, GOLD = rgb('#d9a62e'), WH = rgb('#f6f0e2'), GERU = rgb('#a8452c'), LIT = rgb('#fff0c4'), DK = rgb('#4a3a2e'), GREEN = rgb('#2f6b34'), G2 = rgb('#4f8a3c'), SAF = rgb('#e8751a'), YEL = rgb('#f0c02e'), PAVE = [['#c9b797', '#c4b18f', '#cebd9f', '#bfac89'], ['#a59883', '#9f917c', '#ab9e8a', '#9a8c77']].map((l) => l.map(rgb));
const mul = (c, k) => c.map((v) => Math.min(1, v * k));

/** Can somebody walk from here to a road? */
function reach(W, x, z) {
  const q = [], seen = new Set(), add = (i, j) => { const k = i * 1000 + j; if (!seen.has(k) && !W.hit(x + i, z + j, .45)) { seen.add(k); q.push([i, j]); } }; for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) add(i, j);
  for (let n = 0; n < q.length; n++) { const [i, j] = q[n], m = W.nearest(x + i, z + j, 6); if (m && m.d < m.e.w / 2 || Math.hypot(i, j) > 45) return true; add(i + 1, j); add(i - 1, j); add(i, j + 1); add(i, j - 1); } return false;
}
function yard(S, { x, z, a, w, d, C, D, old, door }) {
  const W = S.W, m = S.m, c = Math.cos(a), s = Math.sin(a), at = (u, o) => [x + c * u + s * o, z - s * u + c * o], B = W.b, U = w / 2 + 6.5, F = d / 2 + 10.5, H = d / 2 + 5, R = Math.hypot(U, F) + 4;
  const hs = []; for (let i = Math.floor((x - R) / 25); i <= Math.floor((x + R) / 25); i++) for (let j = Math.floor((z - R) / 25); j <= Math.floor((z + R) / 25); j++) for (const h of W.cell(i, j) || []) if (B.w[h] > .1) hs.push(h);
  const house = (X, Z, r) => hs.some((h) => { const p = X - B.x[h], q = Z - B.z[h]; return Math.abs(p * B.c[h] - q * B.s[h]) < B.w[h] + r && Math.abs(p * B.s[h] + q * B.c[h]) < B.d[h] + r; });
  const own = (u, o) => Math.abs(u) < w / 2 + 2.4 && o > -d / 2 - 2.4 && o < d / 2 + 4, nu = Math.ceil(U / T), n0 = -Math.ceil(H / T), n1 = Math.ceil(F / T), key = (i, j) => i * 100 + j, ok = new Map();
  for (let i = -nu; i <= nu; i++) for (let j = n0; j <= n1; j++) { const u = i * T, o = j * T, [X, Z] = at(u, o), n = W.nearest(X, Z, 16); ok.set(key(i, j), !(n && n.d < n.e.w / 2 + 2.4) && !W.inWater(X, Z) && !house(X, Z, 1.9) && !S.byRail(X, Z, 5) && (own(u, o) || !W.hit(X, Z, 1.7))); }
  // the way in stays open: from the door straight to the nearest road
  const dp = [0, door], dn = W.nearest(...at(...dp), 90), rx = dn ? dn.x - x : 0, rz = dn ? dn.z - z : 0, ru = dn ? c * rx - s * rz : 0, ro = dn ? s * rx + c * rz : d / 2 + 20, way = (u, o, r) => { const e = ru - dp[0], f = ro - dp[1], t = Math.max(0, Math.min(1, ((u - dp[0]) * e + (o - dp[1]) * f) / (e * e + f * f || 1))); return Math.hypot(dp[0] + e * t - u, dp[1] + f * t - o) < r || Math.abs(u) < r && o > dp[1] - 1 && o < dp[1] + 4; };
  // shut in between houses since ever: the houses on the straight way to the road make room
  if (dn && !reach(W, ...at(...dp))) { const [X0, Z0] = at(...dp); for (let k = 0; k <= 60; k++) { const X = X0 + (dn.x - X0) * k / 60, Z = Z0 + (dn.z - Z0) * k / 60; for (const l of [-1, 0, 1]) for (const q of [-1, 0, 1]) for (const h of W.cell(Math.floor(X / 25) + l, Math.floor(Z / 25) + q) || []) { const p = X - B.x[h], r = Z - B.z[h]; if (Math.abs(p * B.c[h] - r * B.s[h]) < B.w[h] + 1.6 && Math.abs(p * B.s[h] + r * B.c[h]) < B.d[h] + 1.6) B.w[h] = B.d[h] = .01; } } }
  const full = (i, j) => ok.get(key(i, j)) && ok.get(key(i + 1, j)) && ok.get(key(i, j + 1)) && ok.get(key(i + 1, j + 1)); for (const [k] of [...ok].filter(([k, v]) => { const j = ((k % 100) + 150) % 100 - 50, i = (k - j) / 100; return v && !full(i, j) && !full(i - 1, j) && !full(i, j - 1) && !full(i - 1, j - 1); })) ok.set(k, false); // no strips of a single slab
  const on = new Set(), go = [[0, 0]]; while (go.length) { const [i, j] = go.pop(), k = key(i, j); if (on.has(k) || !ok.get(k)) continue; on.add(k); go.push([i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]); } if (on.size < 24) return false;
  const has = (i, j) => on.has(key(i, j)), P = PAVE[old ? 1 : 0], cap = old ? P[3] : GERU, wall = old ? P[1] : WH;
  let g = Math.floor(d / 2 / T); while (has(0, g + 1) && has(1, g + 1) && has(-1, g + 1)) g++; const og = (g + .5) * T, open = g * T > d / 2 + 3;
  const edge = new Map(); for (let i = -nu; i <= nu; i++) for (let j = n0; j <= n1; j++) {
    if (!has(i, j)) continue; const u = i * T, o = j * T; if (Math.abs(u) + T / 2 > w / 2 || o - T / 2 < -d / 2 || o + T / 2 > d / 2) { const [X, Z] = at(u, o); m.box(X, 0, Z, T - .04, .13, T - .04, P[(i * 7 + j * 13 + 700) % 4], a); }
    // edge pieces, the court on their left, by the corner they start from
    for (const [e, f, p, q, P1, Q1] of [[1, 0, 1, 0, 1, 1], [-1, 0, 0, 1, 0, 0], [0, 1, 1, 1, 0, 1], [0, -1, 0, 0, 1, 0]]) if (!has(i + e, j + f)) { const [X, Z] = at(u + e * T / 2, o + f * T / 2), k = key(i + p, j + q); if (!edge.has(k)) edge.set(k, []); edge.get(k).push({ u: u + e * T / 2, o: o + f * T / 2, to: key(i + P1, j + Q1), skip: f === 1 && Math.abs(i) < 2 || !!e && j === 1 || house(X, Z, 1.2) || way(u + e * T / 2, o + f * T / 2, 3) }); }
  }
  // the wall joins the middles of the edge pieces, so that steps along a slanting road become a straight line
  const draw = [], hard = []; while (edge.size) { const [k0] = edge.keys(), loop = []; let k = k0; for (;;) { const l = edge.get(k); if (!l) break; const e = l.pop(); if (!l.length) edge.delete(k); loop.push(e); k = e.to; }
    let run = []; const post = (p) => { const [X, Z] = at(p.u, p.o); hard.push(W.solid(X, Z, .5)); draw.push(() => { m.box(X, 0, Z, .46, 1.1, .46, wall, a); m.ball(X, 1.2, Z, .2, .2, .2, cap, cap, 6, 4); }); }, done = () => { for (let i = 0; i < run.length; i++) { if (i === 0 || i === run.length - 1 || i % 2 === 0) post(run[i]); if (!i) continue; const p = run[i - 1], q = run[i], [X, Z] = at((p.u + q.u) / 2, (p.o + q.o) / 2), l = Math.hypot(q.u - p.u, q.o - p.o), b = a + Math.atan2(q.u - p.u, q.o - p.o); draw.push(() => { m.box(X, 0, Z, .3, .8, l + .2, wall, b); m.box(X, .8, Z, .42, .1, l + .2, cap, b); }); for (const t of [.25, .5, .75]) hard.push(W.solid(...at(p.u + (q.u - p.u) * t, p.o + (q.o - p.o) * t), .5)); } run = []; };
    for (const e of [...loop, loop[0]]) e.skip ? done() : run.push(e); done(); }
  const drop = () => { for (const q of hard.splice(0)) for (const l of q.in) l.splice(l.indexOf(q), 1); draw.length = 0; };
  // gate and the way to the road
  if (open) {
    for (const e of [-1, 1]) { const [X, Z] = at(e * 2.9, og); m.box(X, 0, Z, .95, .7, .95, cap, a); m.box(X, .7, Z, .7, 3.3, .7, old ? P[0] : C, a); m.box(X, 4, Z, .95, .25, .95, cap, a); W.solid(X, Z, .55); const [hx, hz] = at(e * 3.5, og); m.ball(hx, 4.85, hz, .28, .3, .28, GOLD, GOLD, 8, 6); }
    { const [X, Z] = at(0, og); m.box(X, 4.25, Z, 7.6, .42, .6, old ? P[2] : D, a); m.box(X, 4.67, Z, 5.4, .3, .5, cap, a); m.box(X, 4.97, Z, 2.6, .5, .4, old ? P[0] : C, a, .4); m.cyl(X, 5.47, Z, .05, 1.5, GOLD, 5); const [fx, fz] = at(.45, og); m.box(fx, 6.45, fz, .85, .5, .04, SAF, a); }
    const n = LITE.v ? 12 : 26; for (let i = 0; i <= n; i++) { const t = i / n * 2 - 1, [X, Z] = at(t * 2.5, og + .34); m.ball(X, 4.12 - Math.abs(Math.sin(t * 6.283)) * .42, Z, .1, .1, .1, i % 2 ? SAF : YEL, SAF, 5, 3); }
    const nr = W.nearest(...at(0, og), 45); if (nr) { const [gx, gz] = at(0, og + .4), l = Math.hypot(nr.x - gx, nr.z - gz) - nr.e.w / 2 - .4, dx = (nr.x - gx) / (l + nr.e.w / 2 + .4), dz = (nr.z - gz) / (l + nr.e.w / 2 + .4), b = Math.atan2(dx, dz); for (let k = .8; k < l; k += 1.6) { const X = gx + dx * k, Z = gz + dz * k; if (house(X, Z, 1.6) || W.inWater(X, Z) || W.hit(X, Z, .9) || S.byRail(X, Z, 3)) break; m.box(X, 0, Z, 2.8, .1, 1.52, P[Math.floor(k / 1.6) % 4], b); } }
  }
  // corners: a peepal to sit under, a tower of lamps; tulsi and flower seller beside the way in
  const fits = (u, o, r) => { for (const [e, f] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) { const i = Math.round((u + e) / T), j = Math.round((o + f) / T); if (!has(i, j) || own(u + e, o + f)) return false; } if (way(u, o, r + 1.6)) return false; return !W.hit(...at(u, o), r * .8); }, spots = []; for (let i = -nu; i <= nu; i++) for (let j = n0; j <= g; j++) if (Math.abs(i * T) > 4.4) spots.push([i * T, j * T]);
  spots.sort((p, q) => q[1] - p[1] || Math.abs(q[0]) - Math.abs(p[0])); const take = (r, side = 0) => { const p = spots.find(([u, o]) => (!side || u * side > 0) && fits(u, o, r)); return p; };
  const tree = take(3.1); if (tree) { const [X, Z] = at(...tree); peepal(m, W, X, Z); }
  const lamp = take(1.4, tree ? -Math.sign(tree[0]) : 0); if (lamp) { const [X, Z] = at(...lamp), L = old ? P[0] : WH; m.cyl(X, 0, Z, 1.1, .5, cap, 8); m.cyl(X, .5, Z, .5, 4.6, L, 8, 'y', .26); for (let k = 0; k < 5; k++) { const y = 1.1 + k * .85, r = .82 - k * .1; m.cyl(X, y, Z, r, .1, mul(L, .86), 8); if (LITE.v < 2) for (let q = 0; q < 6; q++) S.g.ball(X + Math.sin(q * 1.047) * r * .86, y + .17, Z + Math.cos(q * 1.047) * r * .86, .06, .1, .06, LIT, LIT, 5, 3); } m.ball(X, 5.25, Z, .24, .28, .24, GOLD, GOLD, 8, 6); W.solid(X, Z, 1.1); }
  const side = lamp ? Math.sign(lamp[0]) : 1, tul = [side * 3.9, d / 2 + 5.2]; if (fits(...tul, .8)) { const [X, Z] = at(...tul); m.box(X, 0, Z, 1.2, .3, 1.2, cap, a); m.box(X, .3, Z, .85, .8, .85, old ? P[2] : C, a); m.box(X, 1.1, Z, 1.05, .12, 1.05, cap, a); m.ball(X, 1.6, Z, .42, .46, .42, GREEN, G2, 7, 5, .3); W.solid(X, Z, .7); }
  if (open && fits(-side * 4.4, og - 2.6, 1.2)) { const q = new MB(); const [X, Z] = at(0, 0), C0 = Math.cos(a), S0 = Math.sin(a); stall({ q, at, W }, -side * 4.4, og - 2.6, old ? rgb('#c9581c') : rgb('#b3201c')); const st = m.p.length / 3; for (let i = 0; i < q.p.length; i += 3) { const u = q.p[i], o = q.p[i + 2], e = q.n[i], f = q.n[i + 2]; m.p.push(X + u * C0 + o * S0, q.p[i + 1], Z - u * S0 + o * C0); m.n.push(e * C0 + f * S0, q.n[i + 1], -e * S0 + f * C0); m.c.push(q.c[i], q.c[i + 1], q.c[i + 2]); } for (const t of q.i) m.i.push(t + st); }
  // ashoka trees along the sides
  for (const e of [-1, 1]) for (let o = -d / 2; o < d / 2 + 1; o += T * 2) { const u = e * (nu * T - .2); if (!fits(u, Math.round(o / T) * T, .7)) continue; const [X, Z] = at(u, Math.round(o / T) * T), h = 5.2 + (Math.abs(o * 7) % 1.4); m.cyl(X, .1, Z, .13, 1.3, DK, 5); m.cyl(X, 1.1, Z, .95, h * .45, GREEN, LITE.v ? 6 : 8, 'y', .72); m.cyl(X, 1.1 + h * .45, Z, .74, h * .55, G2, LITE.v ? 6 : 8, 'y', .05); W.solid(X, Z, .5); }
  W.open.push([x, z, Math.max(U, F) + 3]); return { x, z, door: at(...dp), draw, drop };
}
/** Every temple on the ground of the open map gets one. Those on hills have their own terrace. */
export function yards(S) {
  const L = S.courts.map((q) => yard(S, q)).filter(Boolean); S.yards = L.length;
  // no wall where it would shut a temple off: first its own goes, then those of its neighbours
  for (const y of L) if (!reach(S.W, ...y.door)) { y.drop(); if (!reach(S.W, ...y.door)) for (const o of L) if (Math.hypot(o.x - y.x, o.z - y.z) < 90) o.drop(); }
  for (const y of L) for (const f of y.draw) f();
}
