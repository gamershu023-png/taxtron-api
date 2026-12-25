// Landmarks of the newer districts that are neither gate nor temple. Where they stand comes from map data, their shape is a sketch.
import { rgb } from './geo.js';
import { clearing } from './temples.js';

const WH = rgb('#f3f1ea'), WH2 = rgb('#d9d6cb'), GR = rgb('#b9b6ac'), DK = rgb('#3a3d40'), PAVE = rgb('#cfc4ae'), RED = rgb('#c4422e');
/** Empty ground of radius r at a place. Houses that stand there make way. */
function ground(S, p, r) {
  const W = S.W, B = W.b, [x, z, a] = clearing(S, p, r); W.open.push([x, z, r + 2]); for (let i = 0; i < B.n; i++) if (Math.hypot(B.x[i] - x, B.z[i] - z) < r + 7) B.w[i] = B.d[i] = .01; return [x, z, a];
}
/** The white Jaitkham of Giroudpuri, 77 m high: a slender tower with ramps winding round it, wide at the foot, a white flag on top. */
function jaitkham(S, p) {
  const m = S.m, [x, z, a] = ground(S, p, 25), W = S.W, N = 24, at = (y) => 9.2 - 5.6 * Math.min(1, y / 60) ** .8, P = (t, r, y) => [x + Math.sin(t) * r, y, z + Math.cos(t) * r];
  m.cyl(x, 0, z, 24, .25, PAVE, 40); m.cyl(x, .25, z, 16, .5, WH2, 40); m.cyl(x, .75, z, 13, .5, WH, 40); W.solid(x, z, 10.5);
  for (let k = 0; k < 16; k++) { const y0 = 1.2 + k * 4, y1 = y0 + 4; for (let i = 0; i < N; i++) { const t = i / N * 6.283, u = (i + 1) / N * 6.283; m.quad(P(t, at(y0), y0), P(u, at(y0), y0), P(u, at(y1), y1), P(t, at(y1), y1), i % 3 ? WH : WH2, [Math.sin((t + u) / 2), .08, Math.cos((t + u) / 2)]); } }
  for (const s of [0, Math.PI]) for (let i = 0; i < 150; i++) { const y = 1.4 + i * .42, t = s + i * .17, r = at(y) + .55; m.box(x + Math.sin(t) * r, y, z + Math.cos(t) * r, 1.9, .95, 1.1, WH, t); if (i % 2) m.box(x + Math.sin(t) * (r + .5), y + .2, z + Math.cos(t) * (r + .5), 1, .5, .14, DK, t); }
  m.cyl(x, 65, z, 5.2, .7, WH2, 28); m.cyl(x, 65.7, z, 4.8, 1.1, WH, 28); m.cyl(x, 66.8, z, 3, 2.6, WH, 24, 'y', 1.6); m.cyl(x, 69.4, z, .32, 7.6, WH, 10); const c = Math.cos(a), n = Math.sin(a); m.quad([x, 76.6, z], [x, 74.2, z], [x + c * 3.8, 74.5, z - n * 3.8], [x + c * 3.8, 76.2, z - n * 3.8], WH); m.quad([x + c * 3.8, 76.2, z - n * 3.8], [x + c * 3.8, 74.5, z - n * 3.8], [x, 74.2, z], [x, 76.6, z], WH);
  for (let i = 0; i < 8; i++) { const t = a + .39 + i * .785; m.cyl(x + Math.sin(t) * 19, .25, z + Math.cos(t) * 19, .18, 3.4, WH, 8); m.ball(x + Math.sin(t) * 19, 3.8, z + Math.cos(t) * 19, .3, .3, .3, WH, WH2, 8, 6); }
}
/** The Kabir ashram: a white hall with a dome over the resting place of a guru, an open platform beside it. No figures, as is the custom of the Kabirpanth. */
function kabir(S, p) {
  const m = S.m, [x, z, a] = ground(S, p, 15), c = Math.cos(a), s = Math.sin(a), at = (u, o) => [x + c * u + s * o, z - s * u + c * o], b = (u, y, o, w, h, d, col, tx = 1, tz = 1) => m.box(...((q) => [q[0], y, q[1]])(at(u, o)), w, h, d, col, a, tx, tz);
  b(0, 0, 0, 26, .3, 26, PAVE); b(0, .3, -3, 16, .8, 14, WH2); b(0, 1.1, -3, 13, 4.2, 11, WH); b(0, 5.3, -3, 14, .4, 12, WH2); for (const u of [-6.6, -3.3, 3.3, 6.6]) { b(u, 1.1, 3.4, .55, 4.2, .55, WH); b(u, 4.9, 3.4, .9, .4, .9, WH2); } b(0, 5.3, 3, 14, .4, 2.4, WH2); b(0, 1.1, 2.56, 2, 2.9, .12, DK); for (const u of [-3.6, 3.6]) b(u, 2.1, 2.56, 1.5, 1.6, .12, rgb('#4b6a78')); b(0, .3, 4.6, 5, .4, 1.6, WH2);
  { const [X, Z] = at(0, -3); m.cyl(X, 5.7, Z, 3.6, 1, WH, 24); m.ball(X, 6.9, Z, 3.7, 3.4, 3.7, WH, WH2, 24, 12); m.cyl(X, 10.1, Z, .12, 2.2, rgb('#d9a62e'), 8); } for (const [u, o] of [[-6, 1.8], [6, 1.8], [-6, -7.8], [6, -7.8]]) { const [X, Z] = at(u, o); m.cyl(X, 5.7, Z, .9, .8, WH, 14); m.ball(X, 6.7, Z, .95, .9, .95, WH, WH2, 14, 8); }
  { const [X, Z] = at(8.6, 8); m.cyl(X, .3, Z, 2.4, .7, WH, 20); m.cyl(X, 1, Z, .14, 6, WH, 8); m.quad([X, 7, Z], [X, 5.6, Z], [X + c * 2, 5.8, Z - s * 2], [X + c * 2, 6.8, Z - s * 2], WH); m.quad([X + c * 2, 6.8, Z - s * 2], [X + c * 2, 5.8, Z - s * 2], [X, 5.6, Z], [X, 7, Z], WH); S.W.solid(X, Z, 2.4); } for (const u of [-4, 0, 4]) for (const o of [-6, -1.5]) S.W.solid(...at(u, o), 3);
}
/** A cement works without any name: silos, a tall tower of steel and pipes, the long sloping kiln, a chimney, a covered belt and a store with a round roof. */
function works(S, [lon, lat]) {
  const W = S.W, m = S.m, q = W.at(lon, lat), [x, z, a] = ground(S, { x: q[0], z: q[1] }, 46), c = Math.cos(a), s = Math.sin(a), at = (u, o) => [x + c * u + s * o, z - s * u + c * o], b = (u, y, o, w, h, d, col, t = 1) => { const [X, Z] = at(u, o); m.box(X, y, Z, w, h, d, col, a, t, t); }, cy = (u, y, o, r, h, col, r2 = r, n = 20) => { const [X, Z] = at(u, o); m.cyl(X, y, Z, r, h, col, n, 'y', r2); }, no = (u, o, r) => W.solid(...at(u, o), r);
  b(0, 0, 0, 82, .1, 82, rgb('#b7b0a0')); for (const u of [-30, -20, -10]) for (const o of [14, 25]) { cy(u, 0, o, 4.6, 26, GR); cy(u, 26, o, 4.7, 1.2, WH2); cy(u, 27.2, o, 4.4, 1.6, GR, 1); no(u, o, 5); } b(-20, 28.4, 19.5, 26, 2.4, 3, RED);
  for (let k = 0; k < 7; k++) { const y = k * 8; for (const u of [-5, 5]) for (const o of [-5, 5]) b(12 + u, y, -14 + o, .9, 8, .9, WH2); b(12, y + 7.4, -14, 12, .5, 12, GR); if (k) { cy(9.6, y + 1, -14, 1, 3, GR, 2.5, 14); cy(9.6, y + 4, -14, 2.5, 2.6, WH2, 2.5, 14); cy(15, y + 1, -12, 1, 3, GR, 2.3, 14); cy(15, y + 4, -12, 2.3, 2.4, WH2, 2.3, 14); } } cy(12, 56, -14, 1.2, 5, RED); no(12, -14, 7.5);
  { const A = at(8, -14), B = at(-30, -14); m.rod([A[0], 9, A[1]], [B[0], 6, B[1]], 2.2, rgb('#8f8a80'), 2.2, 18); for (const u of [2, -11, -24]) { b(u, 0, -14, 3, 5.4, 5, GR); const [X, Z] = at(u, -14); m.rod([...[X + c * .7, 7 + (u + 11) * .08, Z - s * .7]], [X - c * .7, 7 + (u + 11) * .08, Z + s * .7], 2.6, DK, 2.6, 18); no(u, -14, 3); } b(-34, 0, -14, 9, 9, 10, GR); no(-34, -14, 6); }
  cy(28, 0, -26, 3, 62, WH2, 1.9, 22); for (const y of [44, 52]) cy(28, y, -26, 2.45, 3.6, RED, 2.3, 22); no(28, -26, 3.4); { const [X, Z] = at(24, 18); m.cyl(X, 0, Z, 14, 4, GR, 32); m.ball(X, 4, Z, 14, 9, 14, WH2, GR, 32, 10); W.solid(X, Z, 14.4); }
  { const A = at(18, 12), B = at(12, -8); m.rod([A[0], 12, A[1]], [B[0], 34, B[1]], 1.3, RED, 1.3, 8); }
}
/** The thermal power station of Seepat, without any name: five boiler houses, three tall chimneys, cooling towers with steam. */
function power(S, [lon, lat]) {
  const W = S.W, m = S.m, q = W.at(lon, lat), [x, z, a] = ground(S, { x: q[0], z: q[1] }, 62), c = Math.cos(a), s = Math.sin(a), at = (u, o) => [x + c * u + s * o, z - s * u + c * o], b = (u, y, o, w, h, d, col, t = 1) => { const [X, Z] = at(u, o); m.box(X, y, Z, w, h, d, col, a, t, t); }, no = (u, o, r) => W.solid(...at(u, o), r), BL = rgb('#7fa0b5');
  b(0, 0, 0, 112, .1, 104, rgb('#b7b0a0')); for (let i = 0; i < 5; i++) { const u = -42 + i * 17; b(u, 0, -8, 13, 34, 13, i % 2 ? WH2 : GR); b(u, 34, -8, 14, 1.4, 14, BL); b(u, 8, -1.4, 13.2, 5, .3, BL); b(u, 20, -1.4, 13.2, 4, .3, BL); b(u, 0, 8, 14, 15, 18, WH2); b(u, 15, 8, 14.6, .9, 18.6, BL); for (const o of [-10, -4, 4, 12]) for (const e of [-3.6, 3.6]) no(u + e, o, 4.2); }
  for (const u of [-34, -8, 18]) { const [X, Z] = at(u, -34); m.cyl(X, 0, Z, 4.4, 118, WH2, 24, 'y', 2.6); for (const y of [88, 102]) m.cyl(X, y, Z, 3.35, 5.5, RED, 24, 'y', 3.1); no(u, -34, 4.8); }
  for (const [u, o] of [[44, -30], [44, 12]]) { const [X, Z] = at(u, o), R = (h) => 11.5 + 7 * ((h - 42) / 42) ** 2, N = 28; for (let k = 0; k < 9; k++) { const y0 = k * 6, y1 = y0 + 6; for (let i = 0; i < N; i++) { const t = i / N * 6.283, v = (i + 1) / N * 6.283, P = (g, y) => [X + Math.sin(g) * R(y), y, Z + Math.cos(g) * R(y)]; m.quad(P(t, y0), P(v, y0), P(v, y1), P(t, y1), k ? WH2 : DK, [Math.sin((t + v) / 2), .1, Math.cos((t + v) / 2)]); } } m.cyl(X, 53, Z, R(53) - .6, .2, DK, 28); for (const [e, y, r] of [[0, 57, 9], [4, 64, 10], [9, 71, 11]]) m.ball(X + e, y, Z + e * .4, r, 4.6, r, WH, WH, 16, 8); W.solid(X, Z, 18.8); }
}
/** The gate of the old fort of Ratanpur: two round towers and an arch of stone, with bits of wall on both sides. */
function kila(S, p) {
  const m = S.m, [x, z, a] = ground(S, p, 17), c = Math.cos(a), s = Math.sin(a), C = rgb('#a08a70'), D = rgb('#7c6a56'), at = (u, o) => [x + c * u + s * o, z - s * u + c * o], b = (u, y, o, w, h, d, col) => { const [X, Z] = at(u, o); m.box(X, y, Z, w, h, d, col, a); };
  for (const e of [-1, 1]) { const [X, Z] = at(e * 5.4, 0); m.cyl(X, 0, Z, 3, 9, C, 20, 'y', 2.5); m.cyl(X, 9, Z, 2.9, .5, D, 20); for (let i = 0; i < 10; i++) { const t = i * .628; m.box(X + Math.sin(t) * 2.5, 9.5, Z + Math.cos(t) * 2.5, .8, 1, .6, C, t); } S.W.solid(X, Z, 3.1); for (let i = 0; i < 4; i++) { b(e * (9.4 + i * 2), 0, 0, 2.05, 5.2 - i * .9 + (i % 2) * .5, 1.5, i % 2 ? D : C); S.W.solid(...at(e * (9.4 + i * 2), 0), 1.2); } }
  b(0, 5.2, 0, 6.4, 2.6, 2.2, C); b(0, 7.8, 0, 6.8, .5, 2.6, D); for (let i = -2; i <= 2; i++) b(i * 1.35, 8.3, 0, .8, .9, .7, C); for (const e of [-1, 1]) for (let i = 0; i < 3; i++) b(e * (2.75 - i * .7), 4.4 + i * .3, 0, .8, .9 - i * .2, 2, D); S.pic(...at(0, 1.16).slice(0, 1), 5.7, at(0, 1.16)[1], 5.6, .9, a, S.sign('रतनपुर किला', 'RATANPUR FORT', '#5a3a2a', '#ffe7b0'));
}
/** The bird wetland of Gidhwa and Parsada: a wooden lookout with a board. Our own idea of the place, the ducks swim in parks.js. */
function lookout(S, p) {
  const m = S.m, [x, z, a] = ground(S, p, 9), c = Math.cos(a), s = Math.sin(a), T = rgb('#8a6238'), T2 = rgb('#6d4b2a'), TH = rgb('#c9a45a'), at = (u, o) => [x + c * u + s * o, z - s * u + c * o], b = (u, y, o, w, h, d, col, r = 0) => { const [X, Z] = at(u, o); m.box(X, y, Z, w, h, d, col, a + r); };
  for (const u of [-2, 2]) for (const o of [-2, 2]) b(u, 0, o, .26, 8.4, .26, T2); for (const y of [2.6, 5.2]) { b(0, y, 0, 4.8, .16, 4.8, T); for (const [u, o, w, d] of [[0, -2.2, 4.6, .08], [-2.2, 0, .08, 4.6], [2.2, 0, .08, 4.6]]) for (const h of [.5, 1]) b(u, y + h, o, w, .1, d, T2); }
  for (let i = 0; i < 9; i++) b(-1.4 + i * .3, .28 * i, 3.6, .3, .12, 1.1, T); for (let i = 0; i < 9; i++) b(1.4 - i * .3, 2.7 + .28 * i, 3.1, .3, .12, 1, T); for (let i = 0; i < 6; i++) b(0, 8.2 + i * .34, 0, 6 - i, .36, 6 - i, TH); S.W.solid(...at(0, 0), 2.9); S.W.solid(...at(0, 3.4), 1);
}
export function marks(S, P) { if (P.birds) lookout(S, P.birds); if (P.jait) jaitkham(S, P.jait); if (P.dama) kabir(S, P.dama); if (P.rkila) kila(S, P.rkila); if (S.W.reg.power) power(S, S.W.reg.power); if (S.W.reg.works) works(S, S.W.reg.works); }
