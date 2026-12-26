// Selling paddy: sacks from a village on a tractor's trolley to the buying centre. Sacks fall off in a crash and in fast bends.
// The centres are made up: their spots, looks and people are ours, and no price or rule of the real purchase is shown.
import * as THREE from 'three';
import { LITE, MB, rgb, rng } from './geo.js';
import { wheel } from './models.js';

export const SACKS = 40, LOAD_S = 5;
const JUTE = ['#c9a86a', '#bf9c5c', '#d2b47a', '#b8935a'].map(rgb), DARK = rgb('#8f7040'), WOOD = rgb('#7a5433'), IRON = rgb('#4a4e52'), BLUE = rgb('#2f74c0'), YARD = rgb('#b79a6c'), GRAIN = rgb('#e0b04a'), WALL = rgb('#efe3c4'), TRIM = rgb('#1f6a4a'), ROOF = rgb('#8f979c'), PALE = rgb('#f4f1ea');
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), turn = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** The yard of a buying centre: stacks of sacks, a scale, a heap of paddy, a small office and farmers who wait. */
export function kendra(S, p, sign) {
  const W0 = 34, D0 = 24, f = S.plot(p, W0, D0, 7, true), W = S.W, m = S.m, R = rng(31), at = f.at; f.box(0, 0, -D0 / 2, W0, .04, D0, YARD);
  /** Only the sacks that can be seen are made: the outer ones and the top. */
  const stack = (u, o, nu, no, h, sheet) => {
    const a = LITE.v ? 1.5 : 1, w = .95 * a, d = .62 * a, t = .3 * a; nu = Math.round(nu / a); no = Math.round(no / a); h = Math.round(h / a);
    for (let y = 0; y < h; y++) for (let i = 0; i < nu; i++) for (let j = 0; j < no; j++) if (y === h - 1 || !i || !j || i === nu - 1 || j === no - 1) f.box(u + (i - (nu - 1) / 2) * w + (y % 2 ? .08 : -.08), y * t, o + (j - (no - 1) / 2) * d, w * .96, t * .94, d * .94, JUTE[R() * 4 | 0], 0, .94, .9);
    f.box(u, 0, o, nu * w - .5, h * t - .1, no * d - .3, DARK); if (sheet) { f.box(u, h * t, o, nu * w + .3, .07, no * d + .3, BLUE); for (const s of [-1, 1]) f.box(u + s * (nu * w / 2 + .14), h * t * .45, o, .05, h * t * .57, no * d + .3, BLUE); }
    const r = Math.min(nu * w, no * d) / 2; for (let q = -nu * w / 2 + r; q <= nu * w / 2 - r + .01; q += Math.max(.8, r)) W.solid(...at(u + q, o), r);
  };
  stack(-11, -12, 7, 8, 9, 1); stack(-11, -19.4, 7, 6, 7); stack(-1.5, -19, 8, 6, 8, 1); if (!LITE.v) stack(-11.5, -5.6, 5, 4, 4);
  // office
  f.box(10.5, 0, -19.5, 9, 3.2, 6, WALL); f.box(10.5, 0, -19.5, 9.1, .6, 6.1, TRIM); f.box(10.5, 3.2, -19, 10, .18, 7.6, ROOF); f.box(8.4, .1, -16.45, 1.1, 2.1, .08, WOOD); f.box(11.8, 1, -16.45, 2.4, 1.2, .08, IRON); for (const u of [6, 15]) f.box(u, 0, -15.5, .14, 3.2, .14, IRON); for (const u of [7.6, 10.5, 13.4]) W.solid(...at(u, -19.5), 2.9);
  // the scale: a plate on the ground with sacks on it, the dial on its pole, and the clerk's table
  f.box(4, .04, -8.5, 2, .16, 1.6, IRON); f.box(4, .2, -8.5, .95, .3, .6, JUTE[0], 0, .94, .9); f.box(4, .5, -8.5, .95, .3, .6, JUTE[2], 0, .94, .9); f.box(4, .04, -9.6, .12, 1.7, .12, IRON); f.box(4, 1.5, -9.52, .62, .5, .14, TRIM); f.box(4, 1.58, -9.43, .5, .32, .03, PALE); W.solid(...at(4, -8.8), 1.1);
  f.box(7.6, .7, -9, 1.6, .07, .8, WOOD); for (const u of [-.7, .7]) f.box(7.6 + u, 0, -9, .07, .7, .7, WOOD); f.box(7.4, .77, -9, .4, .05, .3, PALE); W.solid(...at(7.6, -9), .8);
  { const [x, z] = at(11.6, -8.6); m.cyl(x, 0, z, 2, 1.15, GRAIN, LITE.v ? 9 : 14, 'y', .1); W.solid(x, z, 1.7); }
  // way in
  for (const s of [-1, 1]) { f.box(s * 4, 0, .4, .3, 4.6, .3, TRIM); W.solid(...at(s * 4, .4), .25); } f.box(0, 3.3, .4, 8, 1.2, .14, TRIM); f.pic(0, 3.52, .48, 7.6, .76, sign);
  [[4.9, -7.4, 0, '#f0ece0', 2.6], [7.6, -10, 0, '#8fb7d6', .1], [6.6, -7.6, 0, '#e8b53a', 2.9], [2.4, -9, 0, '#d9c9a0', 1.4], [-5.6, -9.4, 0, '#f0ece0', 1.2], [-4.6, -9, 1, '#3f8f5f', -1.8], [13.4, -6.4, 2, '#c04a8a', -2.4], [-6.4, -15.4, 0, '#d9482b', .8]].forEach((q) => f.man(...q)); f.car('tractor', 13.5, -2.6, .2); f.car('tractor', -14.6, -3, -.1); f.car('bike', 9, -13.4, 1.4);
  for (const u of [-10, 0, 10]) for (const o of [-3, -13]) W.open.push([...at(u, o), 10]); return f;
}

/** The trolley behind the tractor. It hangs on the hitch and follows round every bend. */
export class Trolley {
  constructor(W, scene) { this.W = W; this.scene = scene; this.on = false; this.n = 0; }
  build() {
    const m = new MB(), C = rgb('#c8321f'), Y = rgb('#e8b53a'); m.box(0, .82, -2.75, 1.9, .12, 3.5, IRON); for (const s of [-1, 1]) { m.box(s * .95, .94, -2.75, .07, .5, 3.5, C); m.box(s * .96, 1.12, -2.75, .08, .1, 3.5, Y); m.rod([0, .62, -.1], [s * .7, .8, -1.1], .05, IRON); } m.box(0, .94, -1.02, 1.9, .5, .07, C); m.box(0, .94, -4.48, 1.9, .5, .07, C); m.box(0, .5, -3.1, 1.7, .12, .14, IRON); m.box(0, .62, -3.1, .3, .22, 1, IRON); for (const s of [-1, 1]) m.box(s * .75, .98, -4.53, .16, .14, .03, rgb('#ff5a3c'));
    this.g = new THREE.Group(); const b = new THREE.Mesh(m.geo(), this.W.plain); b.castShadow = true; this.g.add(b); this.wh = [-1, 1].map((s) => { const o = new THREE.Mesh(wheel(.46, .22), this.W.plain); o.position.set(s * .98, .46, -3.1); o.castShadow = true; this.g.add(o); return o; });
    const k = new MB(); k.ball(0, .15, 0, .5, .19, .37, JUTE[2], JUTE[3], LITE.v ? 6 : 9, LITE.v ? 4 : 6); this.s = new THREE.InstancedMesh(k.geo(), this.W.plain, SACKS); this.s.castShadow = true; this.s.frustumCulled = false; const o = new THREE.Object3D();
    for (let i = 0; i < SACKS; i++) { const y = i / 10 | 0, q = i % 10; o.position.set((q % 2 ? .46 : -.46) + (y % 2 ? .02 : -.02), .95 + y * .27, -1.42 - (q >> 1) * .66); o.rotation.y = (i * 7 % 5 - 2) * .03; o.updateMatrix(); this.s.setMatrixAt(i, o.matrix); } this.g.add(this.s); this.scene.add(this.g);
  }
  start(P) { if (!this.g) this.build(); this.on = this.g.visible = true; this.h = P.h; this.spin = this.lean = 0; this.sway = 0; this.set(0); this.step(.001, P); }
  stop() { if (this.on) this.on = this.g.visible = false; }
  set(n) { this.n = cl(n, 0, SACKS); this.s.count = this.n; }
  /** Moves the trolley; returns true when a bend was so fast that a sack slides off. */
  step(dt, P) {
    const nx = Math.sin(P.h), nz = Math.cos(P.h), v = P.vx * nx + P.vz * nz; this.h = turn(this.h + v * Math.sin(turn(P.h - this.h)) / 3.1 * dt); const d = cl(turn(P.h - this.h), -1, 1); this.h = turn(P.h - d);
    this.spin += v * dt / .46; const pull = v * (P.yr || 0); this.lean += (cl(pull * .012, -.09, .09) - this.lean) * Math.min(1, dt * 6); this.g.position.set(P.x - nx * 1.75, P.y, P.z - nz * 1.75); this.g.rotation.set(0, this.h, this.lean); for (const w of this.wh) w.rotation.x = this.spin;
    this.sway = Math.max(0, this.sway + (Math.abs(pull) > 8.5 ? dt : -dt * 1.5)); if (this.sway > .4 && this.n) { this.sway = 0; return true; } return false;
  }
}
