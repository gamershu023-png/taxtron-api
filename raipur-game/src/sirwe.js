// Sirwe near Bhakhara (Kurud map), asked for by a player. The village is real: 722 people in 157 houses (census 2011), pin
// 493770, its own panchayat. Open map data has its houses but not its name. The spot was worked out from the distances to the
// villages round it (Kumhari, Purena, Singdehi, Khapri, Semra, Anwari), which fit one group of houses only. The shops stand for what
// a village like this has; their names say what they sell and belong to nobody. Looks of panchayat and school are made up.
import { rgb } from './geo.js';

const BLUE = rgb('#14407a'), POST = rgb('#8e9296'), EDGE = rgb('#f4f1ea');

const ALONE = 25; // metres to the nearest house, at least
/**
 * A board where the road comes into the village that says who lives in this village. It belongs to the village, not to a house:
 * it stands on open ground, far from every building, and must stay so. `board` in more.js holds the words: without that line
 * there is none.
 */
export function board(S, p, top, sign) {
  const W = S.W, m = S.m, B = W.b, L = []; for (let i = 0; i < B.w.length; i++) if (B.w[i] >= .1 && Math.hypot(B.x[i] - p.x, B.z[i] - p.z) < 420) L.push(i);
  const far = (x, z) => L.reduce((d, i) => Math.min(d, Math.hypot(B.x[i] - x, B.z[i] - z) - Math.hypot(B.w[i], B.d[i])), 99); let b = null;
  for (let i = 0; i < 9000 && !b; i++) { const r = Math.sqrt(i) * 4, t = i * 2.4, n = W.nearest(p.x + Math.sin(t) * r, p.z + Math.cos(t) * r, 30, 5); if (!n || n.e.br || n.e.w < 4.5) continue; for (const g of [1, -1]) { const o = (n.e.w / 2 + 3.6) * g, x = n.x + n.dz * o, z = n.z - n.dx * o; if (far(x, z) < ALONE || !W.free(x, z, 3, 1) || W.hit(x, z, 14)) continue; b = [x, z, Math.atan2(n.dx, n.dz)]; break; } }
  if (!b) return; const [x, z, a] = b, c = Math.cos(a), s = Math.sin(a); for (const u of [-2.4, 2.4]) { const X = x + c * u, Z = z - s * u; m.box(X, 0, Z, .16, 3.75, .16, POST, a); W.solid(X, Z, .2); } m.box(x, 1.45, z, 4.65, 2.25, .1, EDGE, a); m.box(x, 1.52, z, 4.5, 2.11, .12, BLUE, a); for (const q of [-9, 0, 9]) W.open.push([x + s * q, z + c * q, 8]); S.board = [x, z, a, far(x, z), p.x, p.z];
  for (const [y, h, w, t, l] of [[2.94, .56, 3.2, top, 14], [2.22, .66, 4.1, sign, 14], [1.6, .54, 4.1, sign, 526]]) for (const f of [1, -1]) S.pic(x + s * .07 * f, y, z + c * .07 * f, w, h, f > 0 ? a : a + Math.PI, [l, t[1] + 3, 484, t[3] - 6]);
}
