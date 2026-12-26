// The inside of a hero's house. It is made up. The rooms stand far under the ground, right below the house, so the
// town above is hidden and nothing has to be loaded. Outer walls only face inwards: from outside they are see-through,
// which lets the camera stand back as far as it likes.
import * as THREE from 'three';
import { MB, rgb } from './geo.js';

export const FLOOR = -40;
const W2 = 6.2, D2 = 5, H = 3.1, CUT = -.5, T = .14, FONT = '"Baloo 2", "Noto Sans Devanagari", system-ui, sans-serif';
const LOOK = { // wall, lower wall, floor, floor lines, trim, cloth, cloth 2, wood
  m1: ['#a9d0e6', '#4f86b0', '#b98d63', '#a57a52', '#e9e2d0', '#d9482b', '#e8b53a', '#7a5232'], f1: ['#f6d3da', '#c96a88', '#d9cdbb', '#c4b5a0', '#fff6ec', '#b3307a', '#2f9e8a', '#8a5a34'],
  m2: ['#f1e6c8', '#6f9a7a', '#c9c2b4', '#b3ab9b', '#ffffff', '#2f6fae', '#e8812b', '#6b4a30'], f2: ['#e4def2', '#8a78b8', '#dcc9ae', '#c7b293', '#ffffff', '#c04a8a', '#f0b51f', '#7a5238']
};
const DAY = '#cfe8f5', NIGHT = '#24345e';

export class Inside {
  constructor(scene) { this.scene = scene; this.box = []; this.g = null; this.mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }); this.pane = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }); }
  light(night) { this.pane.color.set(night ? NIGHT : DAY); }
  /** Colour with a fixed light from above and one side, the same at any time of day. */
  shade(m) { const g = m.geo(), n = g.attributes.normal, c = g.attributes.color; for (let i = 0; i < c.count; i++) { const k = .74 + .24 * Math.max(0, n.getY(i)) + .07 * n.getX(i) + .1 * n.getZ(i); c.setXYZ(i, c.getX(i) * k, c.getY(i) * k, c.getZ(i) * k); } return g; }
  /** Builds the rooms of house h. Returns where the hero stands after coming in. */
  open(h, name, night) {
    this.close(); const key = h.k + (h.two ? 2 : 1), [WL, LOW, FL, LN, TR, C1, C2, WD] = LOOK[key].map((c) => rgb(c)), m = new MB(), w = new MB(), O = this.o = { x: h.x, z: h.z }, X = (u) => O.x + u, Z = (v) => O.z + v, Y = FLOOR; this.box = []; this.spots = [];
    const WH = rgb('#f6f2ea'), DK = rgb('#26221f'), ST = rgb('#b9c0c4'), GN = rgb('#4f8a3a'), POT = rgb('#b5654a');
    const B = (u, y, v, a, b, d, c, tx = 1, tz = 1) => m.box(X(u), Y + y, Z(v), a, b, d, c, 0, tx, tz, true), S = (u, v, a, d, tag = 'low') => this.box.push([u - a / 2, u + a / 2, v - d / 2, v + d / 2, tag]), F = (u, y, v, a, b, d, c) => { B(u, y, v, a, b, d, c); S(u, v, a, d); }, C = (u, y, v, r, b, c, n = 10, r2 = r) => m.cyl(X(u), Y + y, Z(v), r, b, c, n, 'y', r2), G = (u, y, v, a, b, d) => w.box(X(u), Y + y, Z(v), a, b, d, [1, 1, 1]), Q = (p, c) => m.quad(...p.map(([u, y, v]) => [X(u), Y + y, Z(v)]), c);
    // floor, ceiling and the four outer walls, all facing in
    Q([[-W2, 0, D2], [W2, 0, D2], [W2, 0, -D2], [-W2, 0, -D2]], FL); Q([[-W2, H, -D2], [W2, H, -D2], [W2, H, D2], [-W2, H, D2]], WH);
    for (let u = -5; u < W2; u++) B(u, .002, 0, .03, .004, D2 * 2, LN); for (let v = -4; v < D2; v++) B(0, .002, v, W2 * 2, .004, .03, LN);
    const wall = (a, b) => { const p = (y0, y1) => [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]]; Q(p(0, 1), LOW); Q(p(1, 1.07), TR); Q(p(1.07, H), WL); };
    wall([-W2, -D2], [W2, -D2]); wall([W2, -D2], [W2, D2]); wall([W2, D2], [-W2, D2]); wall([-W2, D2], [-W2, -D2]); this.box.push([-W2 - 9, -W2, -20, 20, 'out'], [W2, W2 + 9, -20, 20, 'out'], [-20, 20, -D2 - 9, -D2, 'out'], [-20, 20, D2, D2 + 9, 'out']);
    // inner walls: a hall in front, a bedroom and a kitchen behind it
    const inner = (u, v, a, d) => { B(u, 0, v, a, 1, d, LOW); B(u, 1, v, a, .07, d + .01, TR); B(u, 1.07, v, a, H - 1.07, d, WL); S(u, v, a, d, null); };
    for (const s of [-1, 1]) { inner(s * 5.2, CUT, 2, T); inner(s * 1.2, CUT, 2.4, T); B(s * 3.3, 2.25, CUT, 1.8, H - 2.25, T, WL); for (const e of [-.92, .92]) B(s * 3.3 + e, 0, CUT, .08, 2.3, T + .08, WD); B(s * 3.3, 2.22, CUT, 1.92, .09, T + .08, WD); } inner(0, (CUT - D2) / 2, T, D2 + CUT);
    // front door and windows: flat pieces that only show from the inside. d is how far one stands off the wall, a runs along it.
    const flat = (M, side, a, y, w1, h1, d, c) => { const A = a - w1 / 2, E = a + w1 / 2, p = side === 'f' ? [[E, D2 - d], [A, D2 - d]] : side > 0 ? [[W2 - d, A], [W2 - d, E]] : [[d - W2, E], [d - W2, A]]; const [[u0, v0], [u1, v1]] = p; M.quad([X(u0), Y + y, Z(v0)], [X(u1), Y + y, Z(v1)], [X(u1), Y + y + h1, Z(v1)], [X(u0), Y + y + h1, Z(v0)], c); };
    const win = (side, a) => { flat(m, side, a, 1.15, 1.6, 1.3, .02, TR); for (const e of [-.38, .38]) flat(w, side, a + e, 1.23, .66, 1.14, .035, [1, 1, 1]); for (const e of [-.95, .95]) for (const k of [-1, 0, 1]) flat(m, side, a + e + k * .11, 1, .1, 1.65, .06, k ? C1 : C1.map((v) => v * .8)); flat(m, side, a, 2.66, 2.4, .06, .08, WD); };
    flat(m, 'f', 0, 0, 1.75, 2.42, .02, TR); flat(m, 'f', 0, 0, 1.5, 2.3, .035, WD); for (const e of [-.35, .35]) for (const y of [.25, 1.3]) flat(m, 'f', e, y, .52, .8, .045, WD.map((v) => v * .75)); flat(m, 'f', -.62, 1.08, .06, .16, .06, C2); B(0, .01, D2 - .75, 1.4, .02, .8, C1); win('f', -4); win('f', 4); win(1, -2.9); win(-1, -2.9);
    for (const [u, c] of [[-4.9, C2], [4.9, C1]]) { B(u, 1.5, CUT + .09, .9, .7, .05, WD); B(u, 1.55, CUT + .11, .8, .6, .05, c); }
    // hall: seat, low table, television, puja shelf, plant, fans
    if (key === 'm1') { for (const b of [.6, 2.6]) for (const e of [-.4, .4]) B(-5.45 + e, 0, b, .08, .62, .08, WD); F(-5.45, .42, 1.6, .95, .1, 2.2, rgb('#d9c9a0')); B(-5.45, .52, .75, .7, .14, .4, C1); B(-3.1, .02, 1.6, 1.5, .03, 2.1, C2); B(-3.1, .03, 1.6, 1.1, .03, 1.7, C1); F(-3.1, .05, 1.6, .7, .32, .7, WD); C(-3.1, .37, 1.6, .06, .12, ST, 8); }
    else { F(-5.6, 0, 1.6, .95, .42, 2.5, C1); B(-6, .42, 1.6, .22, .5, 2.5, C1); for (const e of [-1.2, 1.2]) B(-5.6, .42, 1.6 + e, .95, .22, .16, C1); for (const e of [-.6, .6]) B(-5.8, .46, 1.6 + e, .16, .4, .5, C2, 1, .9); B(-3.4, .01, 1.6, 2.2, .02, 2.8, C2); B(-3.4, .025, 1.6, 1.8, .01, 2.4, TR); F(-3.5, .34, 1.6, .75, .06, 1.3, WD); for (const a of [-.3, .3]) for (const b of [-.55, .55]) B(-3.5 + a, 0, 1.6 + b, .06, .35, .06, WD); C(-3.5, .4, 1.6, .1, .16, C1, 8, .06); }
    F(5.85, 0, 1.7, .55, .55, 2, WD); B(5.9, .6, 1.7, .08, .8, 1.35, DK); w.box(X(5.85), Y + .66, Z(1.7), .03, .68, 1.22, [.35, .6, .8]); this.spots.push({ id: 'tv', u: 5, v: 1.7, r: 1.5 });
    B(0, 1.55, CUT + .2, 1.9, .06, .3, WD); B(0, 1.61, CUT + .2, .5, .5, .1, C2); B(0, 1.66, CUT + .26, .36, .36, .03, WH); C(-.55, 1.61, CUT + .22, .06, .07, C2, 8, .1); m.ball(X(-.55), Y + 1.74, Z(CUT + .22), .03, .07, .03, rgb('#ffd34d'), rgb('#ff8a1f'), 6, 5); for (const e of [.45, .55, .65]) m.ball(X(e), Y + 1.67, Z(CUT + .22), .06, .06, .06, C1, C1, 6, 4);
    C(5.6, 0, 4.3, .22, .4, POT, 10, .3); m.ball(X(5.6), Y + .95, Z(4.3), .42, .6, .42, rgb('#6fae3f'), GN, 8, 6); S(5.6, 4.3, .6, .6);
    for (const [u, v] of [[0, 2.2], [-3.1, -2.7], [3.1, -2.7]]) { C(u, 2.72, v, .03, .38, DK, 6); C(u, 2.66, v, .13, .12, WH); for (let i = 0; i < 3; i++) { const a = i * 2.094 + u; m.box(X(u + Math.sin(a) * .42), Y + 2.69, Z(v + Math.cos(a) * .42), .16, .02, .7, WH, a, 1, 1, true); } }
    // bedroom, behind on the left
    F(-4.9, 0, -3.6, 2.1, .4, 2.4, WD); B(-4.9, .4, -3.6, 2, .18, 2.3, WH); B(-4.9, .56, -3.2, 2.04, .06, 1.55, C1); B(-4.9, .61, -2.65, 2.05, .03, .18, C2); for (const e of [-.5, .5]) B(-4.9 + e, .57, -4.45, .75, .14, .42, C2); B(-4.9, 0, -4.9, 2.2, 1.15, .1, WD); this.spots.push({ id: 'bed', u: -3.4, v: -3.3, r: 1.35 });
    F(-.75, 0, -4.1, 1.1, 2.1, 1.4, WD); B(-1.32, .1, -4.1, .03, 1.85, .03, DK); for (const e of [-.12, .12]) B(-1.33, 1, -4.1 + e, .04, .2, .04, ST); this.spots.push({ id: 'wear', u: -1.9, v: -4, r: 1.1 });
    if (h.k === 'f') { F(-.45, 0, -2, .5, .75, 1, WD); B(-.18, .8, -2, .06, 1.1, .8, TR); w.box(X(-.22), Y + .88, Z(-2), .02, .94, .66, [.8, .95, 1]); } else { F(-.5, 0, -2.1, .65, .5, 1, C2); B(-.5, .5, -2.1, .67, .05, 1.02, ST); }
    // kitchen, behind on the right
    F(3.6, 0, -4.7, 4.4, .82, .6, LOW); B(3.6, .82, -4.7, 4.5, .06, .66, rgb('#3a3d40')); B(2.6, .88, -4.68, .85, .1, .42, ST); for (const e of [-.2, .2]) C(2.6 + e, .98, -4.68, .1, .03, DK, 8); C(2.4, 1.01, -4.68, .16, .2, ST, 10, .18); C(2.8, 1.01, -4.68, .19, .05, DK, 10, .21); C(4.9, .88, -4.7, .16, .34, POT, 10, .1); B(3.6, 1.75, -4.85, 3.4, .05, .3, WD); for (let i = 0; i < 7; i++) C(2.2 + i * .46, 1.8, -4.85, .11, .16 + (i % 3) * .05, [ST, C1, C2][i % 3], 8); this.spots.push({ id: 'eat', u: 3.1, v: -3.7, r: 1.5 });
    F(.55, 0, -4.4, .75, 1.7, .75, rgb(h.two ? '#dfe4e6' : '#c9302c')); B(.95, .7, -4.15, .03, .5, .05, ST);
    if (key === 'm1') { B(4.2, .02, -2.2, 1.6, .03, 1.1, C1); for (const u of [4, 4.5]) C(u, .05, -2.2, .2, .03, ST, 12); } else { F(4.4, .68, -2, 1.3, .06, .9, WD); for (const a of [-.55, .55]) for (const b of [-.35, .35]) B(4.4 + a, 0, -2 + b, .07, .7, .07, WD); for (const a of [-1, 1]) F(4.4 + a, 0, -2, .4, .45, .4, C2); C(4.4, .74, -2, .16, .05, WH, 10, .2); }
    // a greeting with the hero's name over the inner wall, and a dark box round it all
    const c = document.createElement('canvas'), x = c.getContext('2d'), hi = 'जय जोहार, ' + name; c.width = 512; c.height = 128; x.fillStyle = LOOK[key][5]; x.fillRect(0, 0, 512, 128); x.strokeStyle = '#ffe7b0'; x.lineWidth = 6; x.strokeRect(8, 8, 496, 112); x.fillStyle = '#fff6dc'; x.textAlign = 'center'; x.textBaseline = 'middle'; let f = 60; do x.font = `700 ${f--}px ${FONT}`; while (f > 16 && x.measureText(hi).width > 460); x.fillText(hi, 256, 70);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const sign = new THREE.Mesh(new THREE.PlaneGeometry(2, .5), new THREE.MeshBasicMaterial({ map: t, fog: false })); sign.position.set(X(0), Y + 2.6, Z(CUT + T / 2 + .02));
    const dark = new THREE.Mesh(new THREE.BoxGeometry(90, 34, 90), new THREE.MeshBasicMaterial({ color: '#2a201a', side: THREE.BackSide, fog: false })); dark.position.set(O.x, Y + 4, O.z); this.light(night); this.g = new THREE.Group(); this.g.add(new THREE.Mesh(this.shade(m), this.mat), new THREE.Mesh(w.geo(), this.pane), sign, dark); this.scene.add(this.g); return [O.x, O.z + D2 - 1.1];
  }
  close() { if (!this.g) return; this.scene.remove(this.g); for (const o of this.g.children) { o.geometry.dispose(); if (o.material !== this.mat && o.material !== this.pane) { o.material.map?.dispose(); o.material.dispose(); } } this.g = null; }
  /** What stands within reach: 'door', 'bed', 'eat', 'tv', 'wear' or null. */
  near(P) { const u = P.x - this.o.x, v = P.z - this.o.z; if (Math.abs(u) < 1.5 && v > D2 - 1.9) return 'door'; for (const s of this.spots) if (Math.hypot(u - s.u, v - s.v) < s.r) return s.id; return null; }
  // What a walking hero and the camera ask of the world. Outer walls and furniture carry a tag, which the camera ignores.
  hit(x, z, r) { const u = x - this.o.x, v = z - this.o.z; let b = null; for (const [a0, a1, b0, b1, tag] of this.box) { const cu = Math.max(a0, Math.min(a1, u)), cv = Math.max(b0, Math.min(b1, v)); let nu = u - cu, nv = v - cv, l = Math.hypot(nu, nv), d; if (l >= r) continue; if (l > 1e-4) { d = r - l; nu /= l; nv /= l; } else { const e = [[u - a0, -1, 0], [a1 - u, 1, 0], [v - b0, 0, -1], [b1 - v, 0, 1]].sort((p, q) => p[0] - q[0])[0]; d = e[0] + r; nu = e[1]; nv = e[2]; } if (!b || d > b[2]) b = [nu, nv, d, tag]; } return b; }
  height() { return FLOOR; }
  nearest() { return null; }
  inWater() { return false; }
}
