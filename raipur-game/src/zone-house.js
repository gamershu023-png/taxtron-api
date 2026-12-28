// Houses of the hand-finished places: real outlines, walls with openings cut into them, shops one can look into, roofs with what stands on them.
import { LITE, rgb, rng } from './geo.js';
import { L } from './zone-mat.js';
import { SIGNS } from './zone-mat.js';

export const GROUND = 3.55, STOREY = 3.1, PLINTH = .4; // ground floor, upper floors, floor of a shop above the street
const PAINT = ['#e8dcc0', '#e2cfa4', '#d9b48c', '#c9d2bd', '#d8c0b0', '#e6e2d6', '#cfc6b4', '#b9c6cc', '#d6a98c', '#e3d6b8', '#c7b299', '#dcd0c4'].map(rgb), TRIM = ['#8c4a34', '#5e6b70', '#f0ead9', '#7b5a3c', '#a8552f', '#4d6a5a'].map(rgb);
const STEEL = rgb('#6b6f72'), DARK = rgb('#2a2622'), WHITE = rgb('#e9e5da'), CEMENT = rgb('#c4beb2'), WOOD = rgb('#6d4a30'), TUBE = rgb('#fff6df');
const SHUTTER = ['#7d8a92', '#3f6a86', '#8a8f8c', '#4d7a5c', '#a35a3a', '#6e7478'].map(rgb), CLOTH = ['#2f6aa8', '#d8a024', '#2f7a4e', '#b8402c', '#d9d2c0'].map(rgb), WEAR = ['#b03a5a', '#e0b030', '#2f6fae', '#e8e2d4', '#3f8f5f', '#7a3a8a'].map(rgb);
const dim = (c, k) => [c[0] * k, c[1] * k, c[2] * k];

/** One wall of a house as its own little coordinate system: u along the wall, y up, o out of it. */
function wall(a, b) { const len = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], n = [t[1] * -1, t[0]]; return { a, b, len, t, n, at: (u, y, o = 0) => [a[0] + t[0] * u + n[0] * o, y, a[1] + t[1] * u + n[1] * o] }; }

export class Houses {
  constructor(zone) { this.z = zone; this.rich = !!zone.W.q.detail; }
  /** Rectangle on a wall, seen from outside. */
  face(m, w, u0, u1, y0, y1, o, s, col, glow = 0, uv) { if (u1 - u0 > .005 && y1 - y0 > .005) m.quad(w.at(u0, y0, o), w.at(u1, y0, o), w.at(u1, y1, o), w.at(u0, y1, o), s, col, glow, uv || [u0, y0, u1, y1]); }
  /** Bar or slab that stands out from o0 to o1. */
  bar(m, w, u0, u1, y0, y1, o0, o1, s, col, glow = 0, under = true) {
    const A = (u, y, o) => w.at(u, y, o); this.face(m, w, u0, u1, y0, y1, o1, s, col, glow); m.quad(A(u0, y1, o1), A(u1, y1, o1), A(u1, y1, o0), A(u0, y1, o0), s, col, glow); if (under) m.quad(A(u0, y0, o0), A(u1, y0, o0), A(u1, y0, o1), A(u0, y0, o1), s, dim(col, .8), glow);
    m.quad(A(u0, y0, o0), A(u0, y0, o1), A(u0, y1, o1), A(u0, y1, o0), s, col, glow); m.quad(A(u1, y0, o1), A(u1, y0, o0), A(u1, y1, o0), A(u1, y1, o1), s, col, glow);
  }
  /** A strip of wall between y0 and y1 with real holes. ops: { u0, u1, y0, y1, deep }, from left to right. */
  cut(m, w, u0, u1, y0, y1, ops, s, col, inner = col) {
    let u = u0; for (const q of ops) { this.face(m, w, u, q.u0, y0, y1, 0, s, col); this.face(m, w, q.u0, q.u1, y0, q.y0, 0, s, col); this.face(m, w, q.u0, q.u1, q.y1, y1, 0, s, col); u = q.u1;
      const d = -q.deep, A = (a, y, o) => w.at(a, y, o), c = dim(inner, .82); m.quad(A(q.u0, q.y0, 0), A(q.u0, q.y0, d), A(q.u0, q.y1, d), A(q.u0, q.y1, 0), s, c); m.quad(A(q.u1, q.y0, d), A(q.u1, q.y0, 0), A(q.u1, q.y1, 0), A(q.u1, q.y1, d), s, c); m.quad(A(q.u0, q.y0, 0), A(q.u1, q.y0, 0), A(q.u1, q.y0, d), A(q.u0, q.y0, d), L.concrete, dim(CEMENT, .9)); m.quad(A(q.u0, q.y1, d), A(q.u1, q.y1, d), A(q.u1, q.y1, 0), A(q.u0, q.y1, 0), s, dim(c, .6)); }
    this.face(m, w, u, u1, y0, y1, 0, s, col);
  }
  pane(m, w, u0, u1, y0, y1, o, R) { const a = w.at(u0, y0, o), b = w.at(u1, y0, o), c = w.at(u1, y1, o), d = w.at(u0, y1, o); m.quad(a, b, c, d, L.glass, [R(), R(), R()], 0, [0, 0, u1 - u0, y1 - y0]); }
  window(m, w, q, st, R) {
    const { u0, u1, y0, y1 } = q, o = -q.deep, f = st.frame, W = u1 - u0; this.pane(m, w, u0, u1, y0, y1, o, R); if (LITE.v) return;
    const n = W > 1.3 ? 3 : 2; for (let i = 0; i <= n; i++) { const u = u0 + W * i / n; this.face(m, w, Math.max(u0, u - .035), Math.min(u1, u + .035), y0, y1, o + .035, L.paint, f); } for (const y of [y0, y1 - .07, y0 + (y1 - y0) * .72]) this.face(m, w, u0, u1, y, y + .06, o + .036, L.paint, f);
    if (this.rich && st.grill) for (let k = 1; k < 7; k++) { const y = y0 + (y1 - y0) * k / 7; this.face(m, w, u0, u1, y - .009, y + .009, o + .1, L.paint, STEEL); }
    if (this.rich && st.grill) for (const k of [.25, .5, .75]) this.face(m, w, u0 + W * k - .009, u0 + W * k + .009, y0, y1, o + .102, L.paint, STEEL);
  }
  /** Concrete sun shade (chhajja) over an opening, with a drip edge. */
  shade(m, w, u0, u1, y, out, col) { this.bar(m, w, u0 - .16, u1 + .16, y, y + .075, 0, out, L.concrete, col); this.bar(m, w, u0 - .16, u1 + .16, y - .06, y, out - .05, out, L.concrete, dim(col, .92)); }
  cooler(m, w, u, y, R) { if (R() < .5) { this.bar(m, w, u - .42, u + .42, y, y + .58, .1, .42, L.paint, WHITE); const c = w.at(u - .1, y + .29, .425); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283, b = (k + 1) / 7 * 6.283, p = (t, r) => { const v = w.at(u - .1 + Math.cos(t) * r, y + .29 + Math.sin(t) * r, .425); return v; }; m.quad(c, p(a, .23), p(b, .23), c, L.paint, DARK); } for (const s of [-.3, .3]) this.bar(m, w, u + s - .02, u + s + .02, y - .05, y, 0, .45, L.paint, STEEL); }
    else { this.bar(m, w, u - .36, u + .36, y, y + .72, .04, .62, L.paint, rgb('#c9ccc4')); for (let k = 0; k < 6; k++) this.face(m, w, u - .3, u + .3, y + .1 + k * .09, y + .14 + k * .09, .625, L.paint, rgb('#8b7a55')); } }
  railing(m, w, u0, u1, y, o0, o1, col, kind) {
    const run = (a, b) => { const d = Math.hypot(b[0] - a[0], b[2] - a[2]); if (kind) { m.sheet([a[0], y, a[2]], [b[0], y, b[2]], [b[0], y + .85, b[2]], [a[0], y + .85, a[2]], L.plaster, kind); m.sheet([a[0], y + .85, a[2]], [b[0], y + .85, b[2]], [b[0], y + .93, b[2]], [a[0], y + .93, a[2]], L.concrete, CEMENT); return; } for (const h of [.12, .5, .92]) m.pipe([a[0], y + h, a[2]], [b[0], y + h, b[2]], h > .9 ? .028 : .014, L.paint, col, LITE.v ? 3 : 5); const n = Math.round(d / (this.rich ? .14 : .7)); for (let i = 0; i <= n; i++) { const t = i / n, x = a[0] + (b[0] - a[0]) * t, z = a[2] + (b[2] - a[2]) * t, k = this.rich && i % 7 ? .008 : .02; m.sheet([x - (b[0] - a[0]) / d * k, y, z - (b[2] - a[2]) / d * k], [x + (b[0] - a[0]) / d * k, y, z + (b[2] - a[2]) / d * k], [x + (b[0] - a[0]) / d * k, y + .92, z + (b[2] - a[2]) / d * k], [x - (b[0] - a[0]) / d * k, y + .92, z - (b[2] - a[2]) / d * k], L.paint, col); } };
    run(w.at(u0, 0, o1), w.at(u1, 0, o1)); run(w.at(u0, 0, o0), w.at(u0, 0, o1)); run(w.at(u1, 0, o1), w.at(u1, 0, o0));
  }
  /** Clothes drying on a line. */
  wash(m, a, b, R) { m.pipe(a, b, .006, L.paint, WHITE, 3); const n = Math.floor(Math.hypot(b[0] - a[0], b[2] - a[2]) / .62); for (let i = 0; i < n; i++) { if (R() < .25) continue; const t = (i + .15) / n, s = (i + .8) / n, h = .45 + R() * .5, p = (k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k], q = p(t), r = p(s), o = (R() - .5) * .12; m.sheet([q[0] + o, q[1] - h, q[2] + o], [r[0] + o, r[1] - h * .96, r[2] + o], r, q, L.paint, WEAR[R() * 6 | 0]); } }

  /** Open shop: a real room with shelves, a counter and a tube light. */
  room(m, w, q, sign, R) {
    const { u0, u1, y0, y1 } = q, D = this.rich ? 3 : 1.6, A = (u, y, o) => w.at(u, y, o), pc = rgb(['#c9d6d0', '#e3d9b8', '#d8c3c0', '#cfd8de'][R() * 4 | 0]), Z = this.z;
    m.quad(A(u0, y0, -.1), A(u1, y0, -.1), A(u1, y0, -D), A(u0, y0, -D), L.concrete, dim(CEMENT, .8)); m.quad(A(u0, y1, -D), A(u1, y1, -D), A(u1, y1, -.1), A(u0, y1, -.1), L.plaster, dim(pc, .5), .1); m.quad(A(u0, y0, -.1), A(u0, y0, -D), A(u0, y1, -D), A(u0, y1, -.1), L.plaster, dim(pc, .55), .16); m.quad(A(u1, y0, -D), A(u1, y0, -.1), A(u1, y1, -.1), A(u1, y1, -D), L.plaster, dim(pc, .55), .16);
    Z.sign(A(u0, y0, -D), A(u1, y0, -D), A(u1, y1, -D), A(u0, y1, -D), Z.signs.shelf(sign[4]), .5); if (LITE.v < 2) { Z.sign(A(u0 + .02, y0 + .1, -.5), A(u0 + .02, y0 + .1, -D), A(u0 + .02, y1 - .3, -D), A(u0 + .02, y1 - .3, -.5), Z.signs.shelf(sign[4]), .5); }
    const W = u1 - u0; this.bar(m, w, u0 + .15, u0 + W * .66, y0, y0 + .92, -1.15, -.62, L.paint, rgb(['#8a5a34', '#7a8a90', '#b8a27a'][R() * 3 | 0])); this.bar(m, w, u0 + .1, u0 + W * .68, y0 + .92, y0 + .97, -1.2, -.56, L.paint, WHITE); this.bar(m, w, u0 + W * .3, u0 + W * .3 + 1.1, y1 - .24, y1 - .18, -1.5, -1.44, L.paint, TUBE, 1);
    if (this.rich) { for (let k = 0; k < 6; k++) { const u = u0 + .3 + k * W * .1; if (u > u0 + W * .6) break; const h = .12 + R() * .2; this.bar(m, w, u, u + .2, y0 + .97, y0 + .97 + h, -1, -.75, L.paint, CLOTH[R() * 5 | 0], .06); } for (let k = 0, n = 2 + R() * 3; k < n; k++) { const u = u0 + .3 + R() * (W - .7), h = .25 + R() * .3; this.bar(m, w, u, u + .42, y0, y0 + h, -.5, -.12, L.paint, dim(rgb(['#b98a4e', '#d8c49a', '#3f6fae', '#c0392b'][R() * 4 | 0]), .9)); } if (sign[4] === 0) for (let k = 0; k < 9; k++) { const u = u0 + .25 + k * W / 9.5, h = .5 + R() * .35; this.face(m, w, u, u + .09, y1 - h, y1 - .06, -.16, L.paint, WEAR[(k * 5) % 6], .05); } }
  }
  shutter(m, w, u0, u1, y0, y1, o, R) { const c = SHUTTER[R() * 6 | 0]; this.face(m, w, u0, u1, y0, y1, o, L.shutter, c); if (!LITE.v) { this.bar(m, w, u0, u1, y0, y0 + .09, o, o + .03, L.paint, dim(c, .7)); this.bar(m, w, (u0 + u1) / 2 - .07, (u0 + u1) / 2 + .07, y0 + .1, y0 + .16, o, o + .05, L.paint, STEEL); } }
  /** Sloping cloth or tin roof over the pavement, on two poles. */
  awning(m, w, u0, u1, y, R, tin) {
    const D = 1.5 + R() * .7, c = tin ? rgb('#b9bcb8') : CLOTH[R() * 5 | 0], n = LITE.v ? 2 : 6, g = LITE.v ? 1 : 3, P = (i, j) => { const u = i / n, o = j / g; return w.at(u0 + (u1 - u0) * u, y - o * (.42 + (tin ? 0 : .08 * Math.sin(u * 9 + 2))) - (tin ? 0 : Math.sin(o * 3.14) * (.1 + .07 * Math.abs(Math.sin(u * 3.14 * 3)))), D * o); };
    for (let i = 0; i < n; i++) for (let j = 0; j < g; j++) m.sheet(P(i, j + 1), P(i + 1, j + 1), P(i + 1, j), P(i, j), tin ? L.tin : L.paint, !tin && c === CLOTH[4] ? (i % 2 ? c : rgb('#b8402c')) : c);
    if (!tin && !LITE.v) for (let i = 0; i < n; i++) { const a = P(i, g), b = P(i + 1, g); m.sheet([a[0], a[1] - .17, a[2]], [b[0], b[1] - .17, b[2]], b, a, L.paint, dim(c, .85)); }
    for (const i of [0, n]) { const p = P(i, g); m.pipe([p[0], this.z.level(p[0], p[2]), p[2]], p, .025, L.paint, STEEL, 5); }
  }
  /** A signboard that leans out a little: steel box, printed front, a lamp over it. */
  board(m, w, u0, u1, y, h, i, out = .2) { this.bar(m, w, u0, u1, y, y + h, 0, out, L.paint, rgb('#5b5f62')); const A = (u, v) => w.at(u, v, out + .012); this.z.sign(A(u0 + .03, y + .03), A(u1 - .03, y + .03), A(u1 - .03, y + h - .03), A(u0 + .03, y + h - .03), this.z.signs.at(i), 1); if (this.rich && u1 - u0 > 2.4) for (const k of [.25, .75]) { const u = u0 + (u1 - u0) * k; m.pipe(w.at(u, y + h, out * .5), w.at(u, y + h + .22, out + .4), .015, L.paint, STEEL, 4); this.bar(m, w, u - .11, u + .11, y + h + .17, y + h + .24, out + .34, out + .5, L.paint, TUBE, .8); } }

  /** A row of shops along one wall. `own`: signs that belong to asked-for shops on this wall, { u, i, kind }. */
  shops(m, w, st, R, own) {
    const n = Math.max(1, Math.round(w.len / 3.7)), W = w.len / n, y0 = PLINTH, y1 = 2.75, ops = []; let stairs = n > 2 ? 1 + (R() * (n - 1) | 0) : -1; const mine = own.map((o) => ({ ...o, k: Math.max(0, Math.min(n - 1, Math.floor(o.u / W))) })); if (mine.some((o) => Math.abs(o.k - stairs) < 1)) stairs = -1;
    for (let i = 0; i < n; i++) { const door = i === stairs, mid = (i + .5) * W, hw = door ? .62 : W / 2 - .2; ops.push({ i, door, u0: mid - hw, u1: mid + hw, y0, y1: door ? 2.55 : y1, deep: door ? .5 : .28 }); }
    this.cut(m, w, 0, w.len, .05, GROUND, ops, st.s, st.low);
    for (const q of ops) { const me = mine.find((o) => o.k === q.i), idx = me ? me.i : st.first + q.i * 3 >= 0 ? (st.first + q.i * 3) % SIGNS.length : 0, s = SIGNS[idx] || ['', '', '', '', me?.shelf ?? 3];
      if (q.door) { this.face(m, w, q.u0, q.u1, q.y0, q.y1, -q.deep, L.paint, DARK); this.face(m, w, q.u0 + .05, q.u1 - .05, q.y0, q.y1 - .05, -q.deep + .03, L.paint, WOOD); if (this.rich) for (const [a, b] of [[.12, .95], [1.05, 1.95]]) this.bar(m, w, q.u0 + .2, q.u1 - .2, q.y0 + a, q.y0 + b, -q.deep + .03, -q.deep + .055, L.paint, dim(WOOD, 1.25)); }
      else { const r = R(), bank = me?.kind === 'bank';
        if (bank) { this.pane(m, w, q.u0, q.u1, y0, y1, -.28, R); for (const k of [0, .33, .66, 1]) this.bar(m, w, q.u0 + (q.u1 - q.u0 - .06) * k, q.u0 + (q.u1 - q.u0 - .06) * k + .06, y0, y1, -.28, -.2, L.paint, rgb('#c9cdd0')); this.bar(m, w, q.u0, q.u1, y0 + 1, y0 + 1.09, -.28, -.18, L.paint, rgb('#c9cdd0')); }
        else if (!me && r < .24) this.shutter(m, w, q.u0, q.u1, y0, y1, -.16, R);
        else { this.room(m, w, q, s, R); this.bar(m, w, q.u0, q.u1, y1 - .34, y1, -.3, -.06, L.shutter, SHUTTER[R() * 6 | 0]); if (r < .42 && !me) this.shutter(m, w, q.u0, q.u1, y1 - .9, y1 - .3, -.14, R); }
        const bh = me ? .86 : .62 + R() * .22, first = !me || mine.find((o) => o.i === me.i) === me; this.board(m, w, q.i * W + .1, (q.i + 1) * W - .1, y1 + .06, bh, idx, .14 + R() * .16);
        if (me?.kind === 'sweet') { this.bar(m, w, q.u0 + .1, q.u1 - 1.1, y0 - .2, y0 + .85, .1, .75, L.paint, rgb('#8a2f24')); this.bar(m, w, q.u0 + .06, q.u1 - 1.06, y0 + .85, y0 + .9, .05, .8, L.paint, WHITE); for (let k = 0; k < 8; k++) { const u = q.u0 + .3 + k * (q.u1 - q.u0 - 1.6) / 7; const p = w.at(u, y0 + .9, .42); m.lathe(...p, [[.17, 0], [.19, .03], [.13, .13], [0, .22]], 8, L.paint, rgb(['#f0a52a', '#e9e2d0', '#d9742a', '#c9b04a'][k % 4])); } }
        if (first && !bank && R() < (me ? 1 : .55)) this.awning(m, w, q.i * W + .12, (q.i + 1) * W - .12, y1 + .02, R, R() < .3); }
      this.bar(m, w, q.u0 - .1, q.u1 + .1, .1, .27, 0, .62, L.concrete, CEMENT, 0, false); this.bar(m, w, q.u0, q.u1, .1, PLINTH, 0, .31, L.concrete, CEMENT, 0, false);
    }
    this.bar(m, w, 0, w.len, GROUND - .16, GROUND - .02, 0, .1, L.concrete, st.band);
  }
  /** Ground floor of a house: door, barred windows. */
  home(m, w, st, R, front) {
    const n = Math.max(1, Math.floor(w.len / 3.1)), W = w.len / n, d = front ? n >> 1 : -1, ops = []; for (let i = 0; i < n; i++) { const mid = (i + .5) * W; if (i === d) ops.push({ door: 1, u0: mid - .55, u1: mid + .55, y0: PLINTH, y1: 2.55, deep: .22 }); else if (w.len > 2.4 && (front || R() < .5)) ops.push({ u0: mid - .6, u1: mid + .6, y0: 1.25, y1: 2.5, deep: .2 }); }
    this.cut(m, w, 0, w.len, .05, GROUND, ops, st.s, st.low); for (const q of ops) { if (q.door) { this.face(m, w, q.u0, q.u1, q.y0, q.y1, -q.deep, L.paint, WOOD); if (!LITE.v) for (const [a, b] of [[.12, .95], [1.05, 1.95]]) for (const s of [0, 1]) this.bar(m, w, q.u0 + .1 + s * .5, q.u0 + .5 + s * .5, q.y0 + a, q.y0 + b, -q.deep, -q.deep + .03, L.paint, dim(WOOD, 1.3)); this.bar(m, w, q.u0 - .25, q.u1 + .25, .06, .24, 0, .7, L.concrete, CEMENT, 0, false); this.bar(m, w, q.u0 - .15, q.u1 + .15, .06, PLINTH, 0, .36, L.concrete, CEMENT, 0, false); } else this.window(m, w, q, st, R); this.shade(m, w, q.u0, q.u1, q.y1 + .06, .5, st.band); }
  }
  upper(m, w, st, R, front, f, floors) {
    const y = GROUND + (f - 1) * STOREY, n = Math.max(1, Math.floor(w.len / (front ? 2.9 : 3.4))), W = w.len / n, bal = front && st.balcony && w.len > 4, ops = [];
    for (let i = 0; i < n; i++) { if (w.len < 2.2 || !front && (i * 7 + f * 3 + st.id) % 10 < 3) continue; const mid = (i + .5) * W, door = bal && i % 2 === (st.id & 1), hw = door ? .48 : front ? st.wide : .55; ops.push({ door, u0: mid - hw, u1: mid + hw, y0: y + (door ? .05 : .95), y1: y + 2.35, deep: st.deep }); }
    this.cut(m, w, 0, w.len, y, y + STOREY, ops, st.s, st.col); this.bar(m, w, 0, w.len, y - .02, y + .13, 0, .07, L.concrete, st.band);
    for (const q of ops) { if (q.door) { this.face(m, w, q.u0, q.u1, q.y0, q.y1, -q.deep, L.paint, dim(WOOD, .8 + R() * .7)); this.pane(m, w, q.u0 + .1, q.u1 - .1, q.y1 - .55, q.y1 - .1, -q.deep + .02, R); } else this.window(m, w, q, st, R); if (!bal || f + 1 >= floors) this.shade(m, w, q.u0, q.u1, q.y1 + .05, front ? .52 : .4, st.band); if (this.rich && !q.door && !bal && R() < .24) this.cooler(m, w, q.u0 - .55 > .5 ? q.u0 - .55 : q.u1 + .5, y + .6, R); }
    if (bal) { const D = 1.05; this.bar(m, w, .1, w.len - .1, y - .1, y + .05, 0, D, L.concrete, st.band); this.railing(m, w, .14, w.len - .14, y + .05, 0, D - .05, st.rail, st.solid ? st.col2 : null); if (this.rich && R() < .6) { const u = 1 + R() * Math.max(.1, w.len - 4.4); this.wash(m, w.at(u, y + 1.9, D - .15), w.at(u + 2.6, y + 1.86, D - .15), R); } if (this.rich) for (let k = 0, c = 1 + R() * 3 | 0; k < c; k++) { const p = w.at(.5 + R() * (w.len - 1), y + .05, D - .28); m.lathe(...p, [[.1, 0], [.15, .24], [.12, .25]], 7, L.paint, rgb('#9a4f32')); m.lathe(p[0], p[1] + .22, p[2], [[.05, 0], [.24, .2], [.17, .44], [0, .55]], 6, L.grass, [1.2, 1.6, .7]); } }
    else if (front && st.flex && f === 1 && w.len > 6) { const u = w.len * .5 - 2; this.board(m, w, u, u + 4, y + 2.45, .52, (st.first + 7) % SIGNS.length, .1); }
  }
  /** Water tank with its ribs, on a small slab. */
  tank(m, x, y, z, R) { const c = rgb(['#17181a', '#17181a', '#d9dad4', '#2d5f93'][R() * 4 | 0]), r = .55, P = [[r * .98, 0]]; m.box(x, y, z, 1.35, .32, 1.35, L.brick, [1.2, 1.1, 1.05], R()); m.box(x, y + .32, z, 1.45, .09, 1.45, L.concrete, CEMENT, 0); for (let k = 0; k < (LITE.v ? 0 : 5); k++) P.push([r, .1 + k * .2], [r * .955, .14 + k * .2], [r * .955, .2 + k * .2], [r, .24 + k * .2]); P.push([r, 1.12], [r * .72, 1.3], [r * .36, 1.38], [r * .34, 1.46], [0, 1.47]); m.lathe(x, y + .41, z, P, LITE.v ? 8 : 16, L.paint, c); if (!LITE.v) m.pipe([x + .4, y + .5, z + .4], [x + .7, y - .1, z + .9], .025, L.paint, WHITE, 4); }
  roof(m, ring, y, st, R, id, area) {
    const Z = this.z, cap = (h, s, c) => Z.flat(m, [ring], h, s, c); cap(y, L.concrete, dim(CEMENT, .86)); const n = ring.length, inside = (x, z, r) => Z.constructor.inRing(ring, x, z) && ring.every((a, i) => { const b = ring[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(a[0] + dx * t - x, a[1] + dz * t - z) > r; });
    for (let i = 0; i < n; i++) { const w = wall(ring[i], ring[(i + 1) % n]), h = st.parapet; this.face(m, w, 0, w.len, y - .02, y + h, 0, st.s, st.col); m.quad(w.at(w.len, y, -.13), w.at(0, y, -.13), w.at(0, y + h, -.13), w.at(w.len, y + h, -.13), L.concrete, dim(CEMENT, .8)); this.bar(m, w, -.02, w.len + .02, y + h, y + h + .08, -.17, .05, L.concrete, st.band); this.bar(m, w, 0, w.len, y - .14, y, 0, .09, L.concrete, st.band); }
    const xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]), spot = (r) => { for (let k = 0; k < 40; k++) { const x = Math.min(...xs) + R() * (Math.max(...xs) - Math.min(...xs)), z = Math.min(...zs) + R() * (Math.max(...zs) - Math.min(...zs)); if (inside(x, z, r) && !used.some((q) => Math.hypot(q[0] - x, q[1] - z) < q[2] + r)) { used.push([x, z, r]); return [x, z]; } } return null; }, used = [], a = Math.atan2(ring[1][0] - ring[0][0], ring[1][1] - ring[0][1]); let p;
    if (area > 70 && (p = spot(1.9))) { m.box(p[0], y, p[1], 2.5, 2.35, 3, st.s, st.col, a); m.box(p[0], y + 2.35, p[1], 2.9, .12, 3.4, L.concrete, CEMENT, a); const S = Math.sin(a), C = Math.cos(a); m.box(p[0] + S * 1.52, y + .05, p[1] + C * 1.52, .85, 1.95, .05, L.paint, WOOD, a); if (R() < .7) { this.tank(m, p[0], y + 2.47, p[1], R); } }
    for (let k = 0, t = area > 260 ? 4 : area > 90 ? 2 : 1; k < t; k++) if ((p = spot(.95))) this.tank(m, p[0], y, p[1], R);
    if (this.rich) { if (area > 60 && (p = spot(1.6))) { const q = [p[0] + Math.sin(a) * 1.5, p[1] + Math.cos(a) * 1.5], r = [p[0] - Math.sin(a) * 1.5, p[1] - Math.cos(a) * 1.5]; for (const o of [q, r]) m.pipe([o[0], y, o[1]], [o[0], y + 1.75, o[1]], .025, L.paint, STEEL, 4); this.wash(m, [q[0], y + 1.7, q[1]], [r[0], y + 1.7, r[1]], R); } if ((p = spot(.6))) { m.pipe([p[0], y, p[1]], [p[0], y + .9, p[1]], .03, L.paint, STEEL, 4); m.lathe(p[0], y + .8, p[1], [[.05, 0], [.24, .05], [.36, .16]], 9, L.paint, WHITE); }
      if (st.rods) for (const q of ring) for (const [u, v] of [[-.06, 0], [.06, 0], [0, .07]]) m.pipe([q[0] + u, y + st.parapet, q[1] + v], [q[0] + u * 1.6, y + st.parapet + .7 + R() * .5, q[1] + v * 1.4], .012, L.paint, rgb('#6a3a22'), 3); }
  }
  build(h, m) {
    const Z = this.z, R = rng(parseInt(h.id.slice(0, 6), 16)), ring = h.ring, n = ring.length, area = h.area, pick = (l) => l[R() * l.length | 0], col = pick(PAINT), two = R() < .5, band = R() < .4 ? pick(TRIM) : dim(CEMENT, 1.05);
    const st = { id: parseInt(h.id.slice(-2), 16), s: L.plaster, col, col2: pick(TRIM), low: two ? dim(col, .8) : col, band, frame: pick([WHITE, WOOD, STEEL, dim(WOOD, .7)]), grill: R() < .75, wide: .55 + R() * .35, deep: .16 + R() * .1, balcony: R() < .55, solid: R() < .4, rail: pick([STEEL, DARK, rgb('#8a3a2a'), WHITE]), flex: R() < .6, parapet: .75 + R() * .3, first: R() * 20 | 0, rods: R() < .3 && h.floors < 4 };
    const top = GROUND + (h.floors - 1) * STOREY; h.top = top;
    for (let i = 0; i < n; i++) {
      const w = wall(ring[i], ring[(i + 1) % n]); if (w.len < .05) continue; const mid = w.at(w.len / 2, 0, 1), far = w.at(w.len / 2, 0, 0), near = Z.toRoad(far[0], far[2], w.n), front = near < 17 && w.len > 2.6, party = Z.inHouse(mid[0], mid[2], h);
      if (party) { this.face(m, w, 0, w.len, .05, top, 0, st.s, dim(st.col, .9)); continue; }
      const own = Z.named.map((q) => { const u = (q.x - ring[i][0]) * w.t[0] + (q.z - ring[i][1]) * w.t[1], o = (q.x - ring[i][0]) * w.n[0] + (q.z - ring[i][1]) * w.n[1]; return Math.abs(o) < 2.5 && u > 0 && u < w.len ? { ...q, u } : null; }).filter(Boolean);
      if (own.length || h.use === 'shop' && front && near < 9.5) this.shops(m, w, st, R, own.flatMap((o) => o.kind === 'bank' && w.len > 9 ? [{ ...o, u: Math.max(.1, o.u - 2) }, { ...o, u: Math.min(w.len - .1, o.u + 2) }] : [o])); else this.home(m, w, st, R, front && h.use !== 'shop');
      for (let f = 1; f < h.floors; f++) this.upper(m, w, st, R, front, f, h.floors);
      if (!LITE.v && w.len > 3 && R() < .6) { const u = R() < .5 ? .25 : w.len - .25; m.pipe(w.at(u, .3, .07), w.at(u, top + .2, .07), .055, L.paint, R() < .5 ? WHITE : rgb('#7a7f80'), 6); if (this.rich) for (let y = 1.5; y < top; y += 2.2) this.bar(m, w, u - .08, u + .08, y, y + .04, 0, .13, L.paint, STEEL); }
      if (this.rich && front && w.len > 5) { const y = GROUND + .3, k = 7; for (let j = 0; j < k; j++) m.pipe(w.at(w.len * j / k, y - .1 * Math.sin(j / k * 3.14 * 2) ** 2, .11), w.at(w.len * (j + 1) / k, y - .1 * Math.sin((j + 1) / k * 3.14 * 2) ** 2, .11), .014, L.paint, DARK, 3); this.bar(m, w, .5, .85, 1.5, 2, 0, .16, L.paint, rgb('#9aa0a0')); }
    }
    this.roof(m, ring, top, st, R, h.id, area);
  }
}
