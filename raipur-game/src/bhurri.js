// भुर्री: small fires by the road on winter evenings, with people warming their hands. 15 November to 15 February by India's date.
import * as THREE from 'three';
import { MB, U, rgb, rng } from './geo.js';
import { LAND, LU } from './land.js';

const ST = rgb('#7d766c'), ASH = rgb('#4a4540'), WOOD = rgb('#5e4128'), COL = ['#7a4a8a', '#a8763e', '#3f6f5a', '#b0503a', '#5a6a7a', '#c8a050'];
/** Cold months only. */
export function cold(t = Date.now()) { const d = new Date(t + 198e5), m = d.getUTCMonth(), k = d.getUTCDate(); return m === 11 || m === 0 || m === 10 && k >= 15 || m === 1 && k <= 15; }

export class Bhurri {
  /** ids: public crossings and stands to put a fire near. */
  constructor(S, P, ids) {
    this.S = S; this.on = false; this.at = []; this.men = []; const R = rng(41);
    for (const id of ids) { const p = P[id], s = p && this.spot(p); if (s) this.lay(...s, R); }
    const g = new THREE.BufferGeometry(), v = [], u = [], ix = []; for (let k = 0; k < 5; k++) { const a = k * 1.257, c = Math.cos(a) * .42, s = Math.sin(a) * .42, b = v.length / 3; for (const [x, y] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { v.push(x * c, .1 + y * 1.15, x * s); u.push((x + 1) / 2, y); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); }
    { const b = v.length / 3; for (const [x, z] of [[-1, -1], [-1, 1], [1, 1], [1, -1]]) { v.push(x * 4.4, .07, z * 4.4); u.push((x + 1) / 2, 2 + (z + 1) / 2); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix);
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { time: U.time, ...LU }, vertexShader: LAND + 'varying vec2 q; varying float k; void main(){ q = uv; k = position.x * 3. + position.z * 5.; vec4 p = modelMatrix * vec4(position, 1.); p.y += landUp(p.xz); gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: `varying vec2 q; varying float k; uniform float time; float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
        void main(){ if (q.y > 1.5) { float d = length(q - vec2(.5, 2.5)) * 2.; gl_FragColor = vec4(vec3(1., .42, .12) * pow(max(0., 1. - d), 1.7) * (.42 + .1 * n(vec2(time * 6., 0.))), 1.); return; }
        float w = n(vec2(q.x * 4. + floor(k), q.y * 3. - time * 3.2)), x = abs(q.x - .5 + (w - .5) * .5 * q.y) * 2., f = smoothstep(1., .15, x + q.y * .95 + (w - .5) * .7); gl_FragColor = vec4(mix(vec3(1., .22, .03), vec3(1., .82, .38), smoothstep(.35, 1., f)) * f * .75, 1.); }` })); this.m.visible = false; this.m.frustumCulled = false; S.W.scene.add(this.m);
  }
  /** Open ground beside a street, clear of buildings, water and other streets. */
  spot(p) { const W = this.S.W; for (const d of [26, -26, 38, -38, 52, -52, 68, -68, 90, -90]) { const n = W.nearest(p.rx + p.dx * d, p.rz + p.dz * d, 14, 5); if (!n || n.e.br) continue; for (const s of [1, -1]) { const o = n.e.w / 2 + 3.6, x = n.x + n.dz * o * s, z = n.z - n.dx * o * s; if (W.free(x, z, 2.2, 1.6)) return [x, z]; } } }
  lay(x, z, R) {
    const m = this.S.m; m.cyl(x, 0, z, .62, .05, ASH, 12); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; m.ball(x + Math.sin(a) * .62, .06, z + Math.cos(a) * .62, .13, .1, .13, ST, ASH, 6, 4); } for (let i = 0; i < 5; i++) { const a = i * 1.257 + .3; m.rod([x + Math.sin(a) * .5, .07, z + Math.cos(a) * .5], [x - Math.sin(a) * .08, .42, z - Math.cos(a) * .08], .045, WOOD, .035, 5); } for (let i = 0; i < 4; i++) m.rod([x + 1.7, .07 + (i >> 1) * .11, z - .5 + (i % 2) * .13], [x + 1.75, .07 + (i >> 1) * .11, z + .5 + (i % 2) * .13], .05, WOOD, .05, 5);
    this.S.W.solid(x, z, .6); const n = 4 + (R() * 2 | 0), men = []; for (let i = 0; i < n; i++) { const a = i / (n + 1) * 6.283 + 2.2 + R() * .3, r = 1.15 + R() * .2; men.push({ x: x + Math.sin(a) * r, z: z + Math.cos(a) * r, k: i % 3, c: COL[(i + this.at.length) % 6], h: a + Math.PI, ph: i * 1.9, sv: 0, talk: 1, warm: 1, jump: 0 }); } this.men.push(men); this.at.push([x, z]);
  }
  /** Burns after dark. Only the nearest fire is drawn; they are far apart. */
  update(P) {
    const on = U.night.value > .5; if (on !== this.on) { this.on = on; const F = this.S.folk, M = this.men.flat(); if (on) F.unshift(...M); else this.S.folk = F.filter((f) => !f.warm); } let b, d = 160; if (on) for (const q of this.at) { const e = Math.hypot(q[0] - P.x, q[1] - P.z); if (e < d) { d = e; b = q; } } this.m.visible = !!b; if (b) this.m.position.set(b[0], 0, b[1]); this.near = d < 6.5 ? b : null;
  }
}
