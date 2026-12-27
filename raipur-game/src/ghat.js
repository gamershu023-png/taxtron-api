// What stands beside a mountain road: white stones on the side where the land falls away, a rubble wall where the road is cut into the slope.
// Where these stand is worked out from the made-up mountains, it is not map data.
import { LITE, rgb } from './geo.js';

const WHITE = rgb('#e9e4d6'), BLACK = rgb('#2a2826'), STONE = ['#7d7468', '#8d8272', '#6e665b', '#857257'].map((c) => rgb(c));
/** One straight piece of road. every(step, f(x, z, metres from the start)) walks along it. */
export function ghat(W, e, c, P, dx, dz, every) {
  const L = W.land, w = e.w / 2, Lx = dz, Lz = -dx, a = Math.atan2(dx, dz), side = new Map(), look = (x, z, s) => { const k = Math.floor(s / 14); let v = side.get(k); if (!v) { const h = L.h(x, z); side.set(k, v = L.wild(x, z) < .35 ? [0, 0] : [1, -1].map((q) => L.h(x + Lx * q * (w + 34), z + Lz * q * (w + 34)) - h)); } return v; };
  every(2.5, (x, z, s, y) => {
    if (y > .3 || s < 7 || s > e.len - 7) return; const v = look(x, z, s), n = Math.round(s / 2.5); [1, -1].forEach((q, i) => {
      if (v[i] < -4.5) { const o = q * (w + 1), X = x + Lx * o, Z = z + Lz * o; if (W.onRoad(e, X, Z, .8) || W.byGate(X, Z) || W.hit(X, Z, .4) || W.inWater(X, Z)) return; P.box(X, 0, Z, .42, .62, 1.55, WHITE, a); if (!LITE.v) { P.box(X, .2, Z, .44, .2, .5, BLACK, a); } c.solids.push(W.solid(X, Z, .55)); }
      else if (v[i] > 7) { const o = q * (w + 2.1), X = x + Lx * o, Z = z + Lz * o; if (W.onRoad(e, X, Z, 1) || W.byGate(X, Z) || W.hit(X, Z, .5)) return; const h = 1.5 + (n * 7 % 5) * .1; P.box(X, 0, Z, .7, h, 2.55, STONE[n % 4], a); if (!LITE.v) { P.box(X - Lx * q * .3, .3 + (n % 3) * .3, Z - Lz * q * .3, .2, .4, .9, STONE[(n + 1) % 4], a); P.box(X, h, Z, .8, .14, 2.55, STONE[1], a); } c.solids.push(W.solid(X, Z, .8)); }
    });
  }, 1.25);
}
