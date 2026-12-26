// Evening at Mahadev Ghat: three made-up priests swing lamps towards the river, and small lamps float on the water.
// It starts when it gets dark. A sketch of an evening aarti, not a record of a real one.
import * as THREE from 'three';
import { MB, U, rgb } from './geo.js';
import { pandit } from './shrine.js';

const GOLD = rgb('#cf9a34'), COP = rgb('#b8683a'), A = rgb('#ffe27a'), B = rgb('#ff7a14');
export class Aarti {
  /** spots: [x, z, angle] on the top step, angle towards the water; water: [x, z] of the floating lamps. */
  constructor(scene, { spots, water } = { spots: [], water: [] }) {
    this.s = spots; this.t = 0; this.bell = 0; this.on = false; this.told = false; this.g = new THREE.Group(); this.g.visible = false; if (!spots.length) return; const plain = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x3a2412 }), fire = this.fire = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .95, depthWrite: false }), [body] = pandit(), arm = new MB(), fl = new MB(), P = rgb('#fbf3df'), SK = rgb('#8a5a3c');
    for (const e of [-1, 1]) { arm.rod([e * .2, 0, 0], [e * .26, -.1, .22], .056, P, .05, 8); arm.rod([e * .26, -.1, .22], [e * .04, .02, .42], .043, SK, .035, 8); } arm.rod([0, -.02, .4], [0, .1, .62], .02, GOLD); for (let k = 0; k < 4; k++) { const r = .2 - k * .045, y = .1 + k * .13; arm.cyl(0, y, .66, r, .025, GOLD, 16); for (let i = 0; i < 7 - k; i++) { const a = i / (7 - k) * 6.283; fl.ball(Math.sin(a) * r * .86, y + .075, .66 + Math.cos(a) * r * .86, .022, .06, .022, A, B, 6, 5); } } arm.cyl(0, .1, .66, .015, .42, GOLD, 6);
    const bg = body.geo(), ag = arm.geo(), fg = fl.geo(); this.arms = spots.map(([x, z, a], i) => { const o = new THREE.Group(), h = new THREE.Group(); o.position.set(x, 1.12, z); o.rotation.y = a; h.position.y = 1.31; h.add(new THREE.Mesh(ag, plain), new THREE.Mesh(fg, fire)); o.add(new THREE.Mesh(bg, plain), h); this.g.add(o); h.k = i; return h; });
    const w = new MB(), f = new MB(); for (const [x, z] of water) { w.cyl(x, .03, z, .11, .07, COP, 8, 'y', .17); f.ball(x, .19, z, .04, .1, .04, A, B, 6, 5); } this.g.add(new THREE.Mesh(w.geo(), plain), new THREE.Mesh(f.geo(), fire)); scene.add(this.g);
  }
  /** Returns true once, when the player comes close enough to see it. */
  update(dt, x, z, inside, snd) {
    if (!this.s.length) return false; const [X, Z] = this.s[1] || this.s[0], d = Math.hypot(x - X, z - Z); this.g.visible = this.on = U.night.value > .35 && d < 260 && !inside; if (!this.on || !dt) return false; const t = this.t += dt; this.fire.opacity = .85 + .1 * Math.sin(t * 11); for (const h of this.arms) { h.position.x = Math.cos(t * 1.7) * .12; h.rotation.set(-.1 - Math.sin(t * 1.7) * .32, Math.cos(t * 1.7) * .4, 0); }
    if (d < 45 && (this.bell -= dt) < 0) { this.bell = 1.85; snd.temple(.16 * (1 - d / 50)); } if (d < 32 && !this.told) return this.told = true; return false;
  }
}
