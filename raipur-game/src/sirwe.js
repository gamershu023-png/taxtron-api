// Sirwe near Bhakhara (Kurud map), asked for by a player. The village is real: 722 people in 157 houses (census 2011), pin
// 493770, its own panchayat. Open map data has its houses but not its name. The spot was worked out from the distances to the
// villages round it (Kumhari, Purena, Singdehi, Khapri, Semra, Anwari), which fit one group of houses only. The shops stand for what
// a village like this has; their names say what they sell and belong to nobody. Looks of panchayat, school and statue are made up.
import { LITE, MB, rgb } from './geo.js';

const BZ = rgb('#b98a45'), B2 = rgb('#cfa05a'), BD = rgb('#84602c'), ST = rgb('#d9d0bd'), ST2 = rgb('#a99f8b'), MAROON = rgb('#7a2a1c'), PAVE = rgb('#c9b795');

/**
 * A bronze figure of a man in kurta, dhoti and shoulder cloth who greets with folded hands, on a stone with a name. It is
 * nobody's likeness. `statue` in more.js holds the name: without that line there is no statue.
 */
export function statue(S, p, sign) {
  const f = S.plot(p, 8, 8, 3.5, true); if (!f) return; const W = S.W, m = S.m, [x, z] = f.at(0, -4), a = f.a, n = LITE.v ? 12 : 22, q = new MB();
  m.cyl(x, 0, z, 4, .22, PAVE, n); m.cyl(x, .22, z, 3, .22, ST2, n); m.box(x, .44, z, 2.7, .25, 2.1, MAROON, a); m.box(x, .69, z, 2.4, 1.75, 1.8, ST, a, .95, .95); m.box(x, 2.44, z, 2.55, .16, 1.95, MAROON, a); W.solid(x, z, 2.2); S.stone = [x, z, a]; { const s = Math.sin(a), c = Math.cos(a); for (const d of [7, 15]) W.open.push([x + s * d, z + c * d, 5.5]); } // no shop or pole in front
  { const o = 1.045, s = Math.sin(a), c = Math.cos(a); m.box(x + s * .98, 1.02, z + c * .98, 2.36, .96, .1, MAROON, a); for (const [y, u] of [[1.5, 14], [1.06, 526]]) S.pic(x + s * o, y, z + c * o, 2.26, .42, a, [u, sign[1] + 3, 484, sign[3] - 6]); }
  const y = 2.6, g = (t, j) => (j < 5 ? 1 + .05 * Math.cos(t * 9) : 1), ball = (X, Y, Z, rx, ry, rz, c = BZ, d = BD, s = 12, r = 9) => q.ball(X, Y, Z, rx, ry, rz, c, d, s, r);
  for (const s of [-1, 1]) { ball(s * .2, y + .08, .1, .15, .1, .3, BD); q.tube([[y + .05, .17, .18, s * .2, 0, B2], [y + .5, .2, .22, s * .2, 0, B2], [y + 1, .25, .28, s * .17, 0, B2]], n, g); }
  q.tube([[y + .82, .5, .36, 0, 0, BZ], [y + 1.1, .47, .34, 0, 0, BZ], [y + 1.5, .42, .31, 0, .01, BZ], [y + 1.95, .5, .33, 0, .02, BZ], [y + 2.25, .5, .3, 0, 0, BZ], [y + 2.42, .3, .22, 0, 0, BZ], [y + 2.5, .15, .15, 0, 0, B2]], n, g);
  for (const s of [-1, 1]) { ball(s * .5, y + 2.2, 0, .18, .2, .19); q.rod([s * .54, y + 2.2, 0], [s * .6, y + 1.62, .16], .15, BZ, .13, 9); ball(s * .6, y + 1.62, .16, .135, .135, .135); q.rod([s * .6, y + 1.62, .16], [s * .1, y + 1.86, .52], .13, BZ, .085, 9); q.box(s * .045, y + 1.78, .56, .075, .42, .17, B2, 0, 1, .6); }
  q.cyl(0, y + 2.42, 0, .13, .24, B2, 12); ball(0, y + 2.86, .02, .235, .3, .255, B2, BZ, 16, 12); ball(0, y + 2.82, .27, .04, .075, .05, B2, BZ, 8, 6); for (const [u, v] of [[-.07, .012], [-.035, .003], [0, 0], [.035, .003], [.07, .012]]) ball(u, y + 2.73 + v, .238 - Math.abs(u) * .25, .024, .013, .02, BD, BD, 6, 4); for (const s of [-1, 1]) { ball(s * .235, y + 2.86, 0, .035, .075, .05, B2, BZ, 8, 6); ball(s * .085, y + 2.91, .225, .035, .02, .025, BD, BD, 7, 5); q.box(s * .085, y + 2.955, .225, .09, .018, .03, BD); }
  ball(0, y + 3.01, -.03, .25, .2, .265, BD, BD, 16, 9);
  for (const s of [-1, 1]) { q.rod([s * .25, y + 2.44, .12], [s * .25, y + 1.95, .33], .07, BD, .07, 8); q.box(s * .25, y + 1.42, .335, .17, .56, .06, BD, 0, .9, 1); } q.rod([-.27, y + 2.42, .08], [.27, y + 2.42, -.14], .075, B2, .075, 8);
  const st = m.p.length / 3, A = Math.cos(a), B = Math.sin(a); for (let i = 0; i < q.p.length; i += 3) { const X = q.p[i], Z = q.p[i + 2]; m.p.push(x + X * A + Z * B, q.p[i + 1], z - X * B + Z * A); m.n.push(q.n[i] * A + q.n[i + 2] * B, q.n[i + 1], -q.n[i] * B + q.n[i + 2] * A); m.c.push(q.c[i], q.c[i + 1], q.c[i + 2]); } for (const t of q.i) m.i.push(t + st);
}
