// Waterfalls as part of the land: a river comes over a rocky plateau, drops from a cliff into a pool and flows on. The spots are chosen on
// the real rivers next to the real falls, or where the map has no river there, on a stream of our own in the forest. Height, width and the
// shape of the rock follow what each fall is known for, but they are made for the game, not measured.
import * as THREE from 'three';
import { LITE, MB, U, rgb, rng } from './geo.js';

const smooth = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, mix = (a, b, t) => a + (b - a) * t;
const hash = (i, j) => { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const noise = (x, z) => { const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return mix(mix(hash(i, j), hash(i + 1, j), a), mix(hash(i, j + 1), hash(i + 1, j + 1), a), b); };

/** Place, x, z, way the water flows, height, width of the falling water, then: b how far the lip bends back in the middle, n steps in the rock and
 *  d how far they reach out, k share of the lip that carries water, up and dn [bend, length] of a stream of our own, rock colour, tint of the water. */
const RED = '#8a5f47', DARK = '#57504a', GREY = '#7f776b', BROWN = '#75604c', LIST = {
  ckchitra: { p: [14270, -15938, 1.1], h: 26, w: 158, b: 84, r: 70, k: .86, rock: RED, tint: '#efe6d6', bow: 1 }, cktamda: { p: [9015, -12505, 2.98], h: 30, w: 9, k: .9, up: [-5, 340], dn: [0, 380], rock: RED },
  jdtirath: { p: [-15735, 22484, 2.06], h: 30, w: 34, n: 7, d: 34, b: 10, r: 40, k: .8, rock: DARK }, jdkdhara: { p: [-9562, 26887, -2.76], h: 11, w: 20, n: 3, d: 9, k: .8, rock: DARK },
  spghosa: { p: [10126, 14323, .75], h: 19, w: 10, k: .8, rock: GREY }, grghataf: { p: [-7821, -5711, -1.78], h: 15, w: 18, n: 3, d: 9, k: .75, up: [5, 280], dn: [6, 400], rock: GREY },
  mnkari: { p: [3954, -35677, 2.19], h: 12, w: 12, n: 2, d: 5, k: .8, up: [0, 300], dn: [0, 380], rock: DARK }, mngurena: { p: [-12586, 12086, -2.99], h: 13, w: 16, k: .8, rock: BROWN },
  kwmandag: { p: [-10650, -6771, 1.23], h: 16, w: 9, k: .85, up: [0, 300], dn: [5, 380], rock: GREY }, pdrani: { p: [-19611, 14703, 1.52], h: 21, w: 12, n: 2, d: 6, k: .8, up: [0, 320], dn: [2, 380], rock: DARK },
  kkmalanj: { p: [-7512, -1414, 2.14], h: 18, w: 14, n: 3, d: 13, k: .75, rock: GREY }, bpcharre: { p: [18483, -2609, -1.2], h: 16, w: 18, n: 4, d: 14, k: .75, rock: BROWN },
  skdamau: { p: [-17379, -23472, -.84], h: 13, w: 9, k: .85, up: [0, 300], dn: [-2, 380], rock: BROWN }, sknagarda: { p: [-22210, -22044, .48], h: 14, w: 12, n: 2, d: 5, k: .8, up: [0, 280], dn: [0, 360], rock: BROWN },
  pukendai: { p: [-3570, 9045, -2.26], h: 20, w: 26, b: 12, r: 30, k: .7, rock: DARK }, prddhara: { p: [-22648, 12957, 1.39], h: 13, w: 9, k: .85, up: [0, 300], dn: [7, 380], rock: GREY },
  awneelam: { p: [-8682, -6478, .77], h: 30, w: 16, n: 5, d: 20, k: .75, up: [0, 320], dn: [1, 400], rock: RED }, awnambi: { p: [-17222, -1281, 1.22], h: 32, w: 13, k: .8, rock: RED },
  sudurma: { p: [27004, -1824, .81], h: 14, w: 24, n: 3, d: 10, k: .75, rock: BROWN }, mptiger: { p: [-15599, 13566, -.16], h: 25, w: 9, b: 14, r: 24, k: .9, up: [-2, 320], dn: [5, 400], rock: DARK },
  sjbagdher: { p: [-25609, 12598, -1.29], h: 12, w: 13, n: 2, d: 5, k: .8, up: [0, 300], dn: [-2, 380], rock: GREY }, pprakas: { p: [-19774, -23870, .53], h: 19, w: 52, b: 20, r: 44, k: .7, rock: GREY },
  ppjhar: { p: [10442, 22409, 0], h: 12, w: 26, n: 2, d: 6, k: .7, rock: BROWN }, bkgaur: { p: [1901, 1069, 2], h: 13, w: 22, n: 2, d: 5, k: .75, rock: GREY }, mgamrit: { p: [4651, -12502, 2.58], h: 21, w: 38, b: 10, r: 34, k: .8, rock: DARK, bow: 1 },
  jsrani: { p: [4671, -19498, 1.21], h: 22, w: 11, b: 10, r: 24, k: .85, up: [0, 320], dn: [-7, 380], rock: DARK }, pgrajpuri: { p: [3474, -22000, .31], h: 14, w: 30, n: 3, d: 8, b: 8, r: 34, k: .75, up: [4, 320], dn: [0, 400], rock: DARK },
  pgdangari: { p: [4852, -22527, .07], h: 18, w: 18, n: 3, d: 9, k: .8, rock: GREY }, siyaf: { p: [-4562, -1036, -.9], h: 13, w: 14, n: 2, d: 5, k: .65, rock: DARK },
};

export class Fall {
  constructor(id, o) {
    Object.assign(this, { id, b: Math.max(4, o.w * .12), r: Math.max(16, o.w * .6), n: 0, d: 0, k: .8, tint: '#f4f9fa' }, o); [this.x, this.z, this.a] = o.p; this.s = Math.sin(this.a); this.c = Math.cos(this.a);
    this.E = this.w / 2 + 16 + this.h * .55; this.sd = hash(Math.round(this.x), Math.round(this.z)) * 90; this.R = 230 + this.h * 16 + this.E; this.rp = Math.max(15, this.w * .52 + 7); this.op = -this.b * .55 + this.d + this.rp * .78;
  }
  /** Local to the map: u across, o the way the water flows, 0 at the ends of the lip. */
  at(u, o) { return [this.x + this.c * u + this.s * o, this.z - this.s * u + this.c * o]; }
  uv(x, z) { const X = x - this.x, Z = z - this.z; return [this.c * X - this.s * Z, this.s * X + this.c * Z]; }
  /** The lip, bent back like a horseshoe in the middle. */
  lip(u) { return -this.b * Math.exp(-((u / this.r) ** 4)) + (noise(u / 9 + this.sd, 3) - .5) * 2.6; }
  /** How far a point lies upstream of the lip. */
  up(u, o) { const l = this.lip(u), s = this.b * 4 * Math.abs(u) ** 3 / this.r ** 4 * Math.exp(-((u / this.r) ** 4)); return (l - o) / Math.sqrt(1 + s * s); }
  /** How much of its height the plateau has here. The step stands behind the rock face, further out it becomes a hillside. */
  rise(u, o) { const a = Math.abs(u), d = this.up(u, o), t = smooth(this.E, this.E + 90, a); return this.h * smooth(mix(21.9, -80, t), mix(22.1, 120, t), d) * (1 - smooth(200, this.R, Math.hypot(Math.max(0, d), Math.max(0, a - this.E)))); }
  /** Shapes one tile of the land. D: distance to water. */
  shape(H, A, V, K, x0, z0, C, D, G) {
    for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) {
      const x = x0 + i * C, z = z0 + j * C; if (Math.abs(x - this.x) > this.R + 40 || Math.abs(z - this.z) > this.R + 40) continue; const q = j * K + i, [u, o] = this.uv(x, z), a = Math.abs(u), n = (1 - smooth(this.E + 12, this.E + 80, a)) * (1 - smooth(this.op + this.rp + 20, this.op + this.rp + 100, o)) * (1 - smooth(70, 170, -o)) * smooth(6, 20, G[q]);
      if (n > 0) { const d = D[q], top = this.up(u, o) > 0, y = this.L + (d < 0 ? -.5 : .08 + smooth(5, top ? 34 : 46, d) * (top ? 2.6 : 3.4) * (.6 + .8 * noise(x / 31, z / 31))); H[q] = mix(H[q], y, n); A[q] = mix(A[q], this.L - y, n); V[q] *= 1 - n; }
      H[q] += this.rise(u, o);
    }
  }
  /** Pool, stream and the widened river above, as outlines. river: the map has the river itself. */
  water() {
    const o = [], P = (l) => l.flatMap(([u, v]) => this.at(u, v)), w = this.w / 2;
    { const l = []; for (let i = 0; i < 26; i++) { const t = i / 26 * 6.2832, r = this.rp * (.94 + .16 * noise(i % 26 * .7 + this.sd, 8)); l.push([Math.sin(t) * r * 1.06, this.op - Math.cos(t) * r]); } o.push(P(l)); }
    { const l = []; for (let i = 0; i <= 12; i++) { const u = -w + i * w / 6; l.push([u, this.lip(u) - 3]); } l.push([w * 1.04, -this.b - 24], [w * .7, -this.b - 60], [Math.min(w * .5, 6), -this.b - 96], [-Math.min(w * .5, 6), -this.b - 96], [-w * .7, -this.b - 60], [-w * 1.04, -this.b - 24]); o.push(P(l)); }
    for (const [q, dir] of [[this.dn, 1], [this.upS, -1]]) if (q) {
      const [k, len] = q, L = [], Q = []; let [x, z] = this.at(0, dir > 0 ? this.op + this.rp * .5 : -this.b - 40), h = this.a + (dir < 0 ? Math.PI : 0); const n = Math.ceil(len / 10); for (let i = 0; i <= n; i++) { const e = i / n, r = dir > 0 ? mix(4.6, 3.2, e) + (noise(i * .6, this.sd) - .5) * 1.8 : mix(Math.min(w * .6, 5), 1, e), s = Math.sin(h), c = Math.cos(h); L.push([x + c * r, z - s * r]); Q.push([x - c * r, z + s * r]); h += k * .016 + Math.sin(i * 10 / 38 + k) * .09; x += Math.sin(h) * 10; z += Math.cos(h) * 10; }
      o.push([...L, ...Q.reverse()].flat()); if (dir > 0) { const l = []; for (let i = 0; i < 18; i++) { const t = i / 18 * 6.2832, r = 13 * (.85 + .3 * noise(i % 18 * .8, this.sd + 5)); l.push(x + Math.sin(t) * r, z + Math.cos(t) * r); } o.push(l); }
    }
    return o;
  }
}

/** Before anything is built: adds pools and streams to the water of the map, clears the ground and tells the land where to rise. */
export function carve(W) {
  W.falls = []; const ids = W.reg.falls || []; for (const id of W.reg.id === 'balod' ? ['siyaf', ...ids] : ids) { const o = LIST[id]; if (!o) continue; const { up, ...r } = o, F = new Fall(id, r); F.upS = up; W.falls.push(F); }
  if (!W.falls.length) return; const B = W.b;
  for (const F of W.falls) {
    F.L = W.land.raw(F.x, F.z)[2] - 2.6; for (const r of F.water()) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); z0 = Math.min(z0, r[i + 1]); z1 = Math.max(z1, r[i + 1]); } W.water.push({ n: '', r: [r], x0, x1, z0, z1, river: 1 }); }
    for (let i = 0; i < B.n; i++) { if (Math.abs(B.x[i] - F.x) > 190 || Math.abs(B.z[i] - F.z) > 190) continue; const [u, o] = F.uv(B.x[i], B.z[i]); if (Math.abs(u) < F.E + 32 && o > -F.b - 66 && o < F.op + F.rp + 26) B.w[i] = B.d[i] = .01; }
    W.land.shape.push((a, b, H, A, V, K, x0, z0, C, D, G) => { if (x0 < F.x + F.R + 40 && x0 + K * C > F.x - F.R - 40 && z0 < F.z + F.R + 40 && z0 + K * C > F.z - F.R - 40) F.shape(H, A, V, K, x0, z0, C, D, G); });
  }
  const was = W.bare; W.bare = (x, z, r) => was?.(x, z, r) || W.falls.some((F) => { const [u, o] = F.uv(x, z); if (Math.abs(u) > F.E + 34 || o > F.op + F.rp + 12) return false; const d = F.up(u, o); return d > -F.d - 5 && d < 48; });
}

/** Rock that stands by itself: its corners carry their real height, so the land does not bend it. */
const fixed = (m, key, f) => { m.defines = { ...m.defines, LAND_FIX: '' }; m.customProgramCacheKey = () => key + LITE.v; m.onBeforeCompile = (s) => { s.uniforms.time = U.time; s.uniforms.wetE = U.wet; f(s); }; return m; };
const NOISE = 'float fh(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.); } float fn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(fh(i), fh(i+vec2(1,0)), f.x), mix(fh(i+vec2(0,1)), fh(i+vec2(1,1)), f.x), f.y); }\n';
const rockMat = () => fixed(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: !LITE.v }), 'rock', (s) => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 loc; varying vec3 vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = loc;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float wetE; varying vec3 vK;\n' + NOISE).replace('#include <color_fragment>', `#include <color_fragment>
    { float y = vK.y + (fn(vK.xy * vec2(.13, .3)) - .5) * 1.6, a = fn(vec2(vK.x * .11 + 9., y * 1.9)), b = fn(vec2(vK.x * .9, vK.y * .8) + vK.z * .7), crack = smoothstep(.0, .09, abs(fract(y * .42 + a * .3) - .5)); diffuseColor.rgb *= (.62 + .55 * a) * (.8 + .4 * b) * mix(.55, 1., crack) * mix(1., .7, wetE); }`);
});
/** Water that falls: white strands that tear and run together, clear between them. kind in the fourth number: 0 river on the rock, 1 falling, 2 foam on the pool. */
const veil = () => fixed(new THREE.MeshLambertMaterial({ color: '#ffffff', transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexColors: true }), 'veil', (s) => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 flow; varying vec4 vW4;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW4 = flow;').replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normal;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float time; varying vec4 vW4;\n' + NOISE).replace('#include <color_fragment>', `#include <color_fragment>
    { float u = vW4.x, y = vW4.y, k = vW4.z, a; vec3 c = diffuseColor.rgb;
      if (vW4.w < .5) { float n = fn(vec2(u * .5, y * .16 - time * 1.1)), f = fn(vec2(u * 1.7 + 4., y * .5 - time * 2.2)); float w = smoothstep(.55, .9, n * .6 + f * .5 + k * .35); c = mix(vec3(.17, .29, .29), c, w); a = mix(.82, .96, w) * smoothstep(0., .12, k); }
      else if (vW4.w < 1.5) { float t = sqrt(max(mod(y, 100.), 0.) + .4) * 5.2 - time * 3.1 + floor(y / 100.) * 31., q = u + floor(y / 100.) * 17., A = fn(vec2(q * .34 + fn(vec2(q * .13, t * .2)) * 1.3, t * .24)), B = fn(vec2(q * 1.5, t * .62)), D = fn(vec2(q * 5.2, t * 1.25)), body = A * .48 + B * .36 + D * .16, T = mix(.74, .25, k); a = smoothstep(T - .1, T + .17, body) * smoothstep(0., .1, k); c *= mix(vec3(.40, .47, .48), vec3(.84), smoothstep(.32, .62, body)); a = min(.96, a * 1.1); }
      else { float n = fn(vec2(u * .8, y * .55 - time * .9)), f = fn(vec2(u * 2.6, y * 1.7 - time * 1.6)); a = smoothstep(.3, .75, n * .55 + f * .45 + k * .55 - .35) * k; }
      diffuseColor = vec4(c, a); if (a < .01) discard; }`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * .1;');
});
/** Spray over the pool, and where the sun stands behind you a rainbow in it. */
const mist = (tint) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { time: U.time, hor: U.hor, night: U.night, sunc: U.sunc, tint: { value: new THREE.Color(tint) } },
  vertexShader: 'attribute vec4 pf; uniform float time; varying vec3 q; varying vec2 v; void main(){ v = uv; float t = pf.w > 1.5 ? 0. : fract(time * .07 * (.7 + pf.y) + pf.x), r = pf.w > 1.5 ? pf.z : pf.z * (.45 + t); q = vec3(sin(t * 3.1416), pf.w, pf.w > 1.5 ? smoothstep(.2, .8, dot(normalize((modelMatrix * vec4(position, 1.)).xz - cameraPosition.xz), -normalize(pf.xy))) : pf.x); vec4 p = viewMatrix * modelMatrix * vec4(position + vec3(sin(pf.x * 40. + time * .15) * pf.z * .2, t * pf.z * 1.1, 0.) * step(pf.w, 1.5), 1.); p.xy += (uv - .5) * 2. * r; gl_Position = projectionMatrix * p; }',
  fragmentShader: `uniform float time, night; uniform vec3 hor, tint, sunc; varying vec3 q; varying vec2 v; ${NOISE} void main(){ vec2 p = (v - .5) * 2.; float r = length(p); if (q.y > 1.5) { float b = (r - .84) / .11; if (b < 0. || b > 1. || p.y < .02) discard; vec3 c = clamp(abs(mod(b * -4.6 + vec3(4.8, 8.8, 6.8) + .4, 6.) - 3.) - 1., 0., 1.); gl_FragColor = vec4(c, sin(b * 3.1416) * .15 * q.z * (1. - night) * smoothstep(.02, .4, p.y) * min(1., dot(sunc, vec3(.4)))); return; }
    float n = fn(p * 1.7 + q.z * 30. + vec2(0., -time * .12)); float a = smoothstep(1., .1, r) * (.35 + .9 * n) * q.x * .4; if (a < .004) discard; gl_FragColor = vec4(tint * mix(hor * .95 + .12, vec3(.1, .12, .16), night), a);
    #include <tonemapping_fragment>\n#include <colorspace_fragment>\n }` });

export class Falls {
  constructor(S, P) {
    this.S = S; this.a = []; this.near = 0; const W = S.W; if (!W.falls?.length && !W.dams?.length) return; this.rock = rockMat(); this.veil = veil(); for (const D of W.dams) this.spill(W, D);
    for (const F of W.falls) { const g = new THREE.Group(); g.add(this.stone(W, F), this.green(W, F), this.sheet(W, F), this.spray(F)); g.visible = false; W.scene.add(g); this.a.push({ F, g }); W.land.pins.push({ o: g, y: F.L }); this.about(S, F, P[F.id]); }
  }
  /** Height of the rock above the water of the pool: s along the lip, d upstream of it. */
  crown(W, F, u, d, x, z) {
    const a = Math.abs(u), w = F.w / 2, bank = smooth(w * .96, w + 5, a) * (1.1 + 1.6 * noise(u / 7 + F.sd, d / 9)) + smooth(w + 4, w + 24, a) * 1.8, q = d > 14 && a < w + 6 ? smooth(14, 44, d) * (1 - smooth(w, w + 6, a)) : 0, e = (q ? mix(F.h, W.land.h(x, z) + W.land.get('A', x, z) - F.L, q) : F.h) - .35 + bank + (a > w ? (noise(u / 3, d / 3 + 9) - .5) * .9 - smooth(w, w + 20, a) * smooth(9, 0, d) * 3.4 * noise(u / 6 + 5, F.sd) : (noise(u / 2.4, d / 3) - .6) * .45 + (1 - this.full(F, u)) * smooth(14, 1, d) * 1.3), t = Math.max(smooth(F.E - 6, F.E + 26, a), smooth(34, 47, d) * smooth(w - 1, w + 5, a)); return t > 0 ? mix(e, W.land.h(x, z) - F.L - .35, t) : e;
  }
  /** Reach of the rock face at the share v of its way down: smooth cliff with bands, or steps. */
  reach(F, u, v) { const l = noise(u / 5 + F.sd, v * F.h / 2.1), band = (l - .5) * 1.7 * Math.sin(Math.min(1, v * 6) * 1.57); const o = Math.abs(u) - F.w / 2, rib = o > 0 ? Math.min(1, o / 5) * ((noise(u / 7.5, F.sd + 2) - .35) * 7 * v ** .7 + (noise(u / 2.6, F.sd + 7) - .5) * 1.8) : 0; if (!F.n) return v * v * 2.2 + band + rib; const q = v * F.n, i = Math.floor(q), f = q - i; return (i + smooth(.55, 1, f)) / F.n * F.d + band * .6 + rib * .5; }
  frame(F) { const st = LITE.v ? 4 : 2, L = F.E + 28, o = []; for (let u = -L; u <= L + .01; u += st) { const y = F.lip(u), k = 1.2, s = (F.lip(u + k) - F.lip(u - k)) / (2 * k), n = Math.hypot(1, s) || 1; o.push({ u, o: y, nu: s / n, no: -1 / n }); } return o; }
  stone(W, F) {
    const col = this.frame(F), back = [47, 36, 25, 15, 8, 3.5, .9], rows = F.n ? F.n * (LITE.v ? 4 : 6) : Math.round(F.h / (LITE.v ? 2.6 : 1.5)), N = back.length + rows + 2, p = [], c = [], q = [], ix = [], R = new THREE.Color(F.rock), MO = new THREE.Color('#5d6a35'), TO = new THREE.Color('#8b8a4c'), SO = new THREE.Color('#a8875c'), t = new THREE.Color();
    for (const e of col) {
      const a = Math.abs(e.u), side = smooth(F.E - 4, F.E + 28, a), put = (d, y, m) => { const u = e.u + e.nu * d, o = e.o + e.no * d, [x, z] = F.at(u, o); p.push(x - F.x, y ?? this.crown(W, F, u, d, x, z), z - F.z); q.push(e.u + 200, d > .5 ? d * .3 : p.at(-2), d); const g = noise(e.u / 6, (d > .5 ? d : p.at(-2)) / 4 + 40), wet = a < F.w / 2 + 3; t.copy(R).multiplyScalar(wet ? .74 : 1); if (d > .5) t.lerp(g > .6 ? TO : SO, a < F.w / 2 ? .12 : Math.min(1, smooth(.5, 9, d) + side) * .85); else if (g > .6) t.lerp(MO, Math.min(.6, (g - .6) * 3)); if (m) t.multiplyScalar(m); c.push(t.r, t.g, t.b); };
      for (const d of back) put(d); const u0 = e.u, top = p.at(-2), foot = F.at(u0 + e.nu * -(F.d + 3), e.o + e.no * -(F.d + 3)), lo = Math.min(top - .2, Math.max(-2.4, W.land.h(...foot) - F.L - 2.2)); for (let r = 1; r <= rows; r++) { const v = r / rows, out = this.reach(F, u0, v) * (1 - side); put(-out - .2, mix(top, lo, v), .86 + .14 * noise(u0 / 2, r * .8)); } put(-(this.reach(F, u0, 1) + 3.4) * (1 - side) - .4, lo - 1.4, .7); put(-(this.reach(F, u0, 1) + 3.4) * (1 - side) - 1, lo - 4, .6);
    }
    for (let i = 0; i + 1 < col.length; i++) for (let k = 0; k + 1 < N; k++) { const a = i * N + k, b = a + N; ix.push(a, a + 1, b, b, a + 1, b + 1); } return this.mesh(F, p, { color: [c, 3], loc: [q, 3] }, ix, this.rock);
  }
  /** Shrubs and small trees on the rock. */
  green(W, F) {
    const m = new MB(), R = rng(Math.round(F.x + 7)), G1 = rgb('#4f6a2e'), G2 = rgb('#6f8a3a'), WD = rgb('#7a5632'); for (let i = 0, n = LITE.v ? 18 : 48; i < n; i++) { const e = (i % 2 ? 1 : -1) * (F.w / 2 + 4 + R() * (F.E - F.w / 2 + 12)), d = 2.5 + R() * 38, [X, Z] = F.at(e, F.lip(e) - d), x = X - F.x, z = Z - F.z, y = this.crown(W, F, e, d, X, Z), k = .7 + R() * .9; if (i % 3) m.ball(x, y + .5 * k, z, 1.2 * k, .9 * k, 1.1 * k, G2, G1, 7, 5, .4); else { m.cyl(x, y - .5, z, .15 * k, 3.4 * k, WD, 5); m.ball(x, y + 3.6 * k, z, 1.9 * k, 1.4 * k, 1.8 * k, G2, G1, 8, 6, .35); m.ball(x + 1.1 * k, y + 2.9 * k, z + .5, 1.2 * k, 1 * k, 1.2 * k, G1, G2, 7, 5, .35); m.ball(x - .9 * k, y + 3 * k, z - .7 * k, 1.1 * k, .9 * k, 1.1 * k, G2, G1, 7, 5, .35); } }
    const o = new THREE.Mesh(m.geo(), this.leaf ||= fixed(new THREE.MeshLambertMaterial({ vertexColors: true }), 'bush', () => {})); o.position.set(F.x, 0, F.z); o.frustumCulled = false; return o;
  }
  mesh(F, p, at, ix, mat) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); for (const [k, [v, n]] of Object.entries(at)) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n)); g.setIndex(ix); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.position.set(F.x, 0, F.z); m.frustumCulled = false; m.receiveShadow = true; return m; }
  /** Where the water runs over the lip, 0 to 1: a wide fall is parted by dry rock. */
  full(F, u) { const w = F.w / 2, a = Math.abs(u); if (a > w) return 0; const n = noise(u / Math.max(3, F.w * .09) + F.sd * 3, 1), g = smooth(1 - F.k - .16, 1 - F.k + .22, n); return Math.min(1, (w - a) / 1.6) * (F.w < 13 ? Math.max(.75, g) : g) * (.72 + .28 * noise(u / 2, 5)); }
  sheet(W, F) {
    const col = this.frame(F).filter((e) => Math.abs(e.u) <= F.w / 2 + 2.5), p = [], c = [], fl = [], ix = [], T = new THREE.Color(F.tint), rows = Math.max(10, F.n * 6), strip = (N, f) => { const st = p.length / 3; col.forEach((e) => { for (let k = 0; k < N; k++) { const [d, y, s, kk, kind] = f(e, k), [x, z] = F.at(e.u + e.nu * d, e.o + e.no * d); p.push(x - F.x, y, z - F.z); c.push(T.r, T.g, T.b); fl.push(e.u + 100, s, kk, kind); } }); for (let i = 0; i + 1 < col.length; i++) for (let k = 0; k + 1 < N; k++) { const a = st + i * N + k, b = a + N; ix.push(a, a + 1, b, b, a + 1, b + 1); } };
    const RV = [46, 30, 18, 9, 4, 1, -.5]; strip(RV.length, (e, k) => { const d = RV[k], w = F.w / 2 - Math.abs(e.u); const [X, Z] = F.at(e.u + e.nu * d, e.o + e.no * d), y = F.h + (k > 4 ? -.02 - (k - 4) * .06 : .12); return [d, d > 12 ? mix(y, W.land.h(X, Z) + W.land.get('A', X, Z) - F.L + .1, smooth(14, 44, d)) : y, 46 - d, Math.max(0, Math.min(1, w / 3)) * (.25 + .75 * smooth(30, 0, d)), 0]; });
    for (const layer of LITE.v ? [0] : [0, 1]) strip(rows + 1, (e, k) => { const v = k / rows, y = F.h - .12 - v * (F.h - .02), leap = (F.n ? .55 : .5 + 1.5 * Math.sqrt(v)) + layer * .55; let r = this.reach(F, e.u, Math.min(1, v)); if (F.n) r = Math.max(r, this.reach(F, e.u, Math.max(0, v - .03))); return [-(k ? r + leap : .5), y, v * F.h + layer * 100, this.full(F, e.u + layer * 1.3) * (layer ? .6 : 1), 1]; });
    strip(5, (e, k) => [-(this.reach(F, e.u, 1) + 1 + k * Math.min(4.2, 1.4 + F.h * .13)), .16 + (k < 2 ? .25 - k * .15 : 0), k * 2.4, Math.min(1, this.full(F, e.u) + .15) * [1, 1, .72, .4, 0][k], 2]);
    const m = this.mesh(F, p, { color: [c, 3], flow: [fl, 4] }, ix, this.veil); const n = m.geometry.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, F.s * .55, .8, F.c * .55); m.renderOrder = 2; return m;
  }
  spray(F) {
    const R = rng(Math.round(F.x)), p = [], uv = [], f = [], ix = [], one = (u, o, y, a, b, r, k) => { const [x, z] = F.at(u, o), s = p.length / 3; for (const [i, j] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { p.push(x - F.x, y, z - F.z); uv.push(i, j); f.push(a, b, r, k); } ix.push(s, s + 1, s + 2, s, s + 2, s + 3); }, n = Math.min(LITE.v ? 7 : 22, 5 + Math.round(F.w / 6));
    for (let i = 0; i < n; i++) { const u = ((i + .5) / n - .5) * F.w * .86; one(u, F.lip(u) + F.d + 3 + R() * 4, 1.2, R(), R(), Math.min(F.w * .3 + 2, F.h * (.2 + R() * .14) + 1.4), 1); } if (F.bow && !LITE.v) one(-F.w * .12, F.op + F.rp * .1, -F.h * .12, F.s, F.c, F.h * 1.15, 2);
    const m = this.mesh(F, p, { uv: [uv, 2], pf: [f, 4] }, ix, mist(F.tint)); m.renderOrder = 3; return m;
  }
  /** Nobody walks or drives through rock. Boulders at the pool, a railed place to look from, stepping stones to the road. */
  about(S, F, p) {
    const W = S.W, m = S.m, RK = new THREE.Color(F.rock), C = [RK.clone().multiplyScalar(.9), RK.clone().multiplyScalar(.7), RK.clone().lerp(new THREE.Color('#5d6a35'), .4)].map((c) => [c.r, c.g, c.b]), WD = rgb('#7a5632'), WD2 = rgb('#8f6a40'), R = rng(Math.round(F.z));
    for (const e of this.frame(F)) if (Math.round(e.u) % 8 < (LITE.v ? 4 : 2) && Math.abs(e.u) < F.E + 14) for (let d = -F.d + 2; d < 46; d += 8.5) W.solid(...F.at(e.u + e.nu * d, e.o + e.no * d), 5);
    const rock = (u, o, r) => { const [x, z] = F.at(u, o), h = r * (.55 + R() * .4); m.ball(x, h * .25, z, r, h, r * (.75 + R() * .4), C[R() * 3 | 0], C[1], 7, 5, .4); if (r > .8) W.solid(x, z, r * .8); };
    for (let i = 0; i < 46; i++) { const t = (R() * 1.5 - .75) * Math.PI, r = F.rp * (.96 + R() * .24); if (Math.abs(t) < .42 && F.dn !== undefined || Math.abs(t) < .3) continue; rock(Math.sin(t) * r * 1.06, F.op + Math.cos(t) * r, .5 + R() * R() * 2.4); } for (let i = 0; i < 16; i++) rock((i % 2 ? 1 : -1) * (F.w / 2 + 2 + R() * 13), F.lip(F.w / 2) + F.d + 4 + R() * 7, 1.2 + R() * 2.2);
    for (let i = 0; i < 26; i++) { const e = (i % 2 ? 1 : -1) * (F.w / 2 + 3 + R() * (F.E - F.w / 2)); rock(e, F.lip(e) + F.d + 5 + R() * 6, .8 + R() * R() * 2.6); }
    if (!p) return; let best = null; for (let i = -6; i <= 6; i++) for (const e of [6, 11, 17]) { const t = i * .2, u = Math.sin(t) * (F.rp + e) * 1.06, o = F.op + Math.cos(t) * (F.rp + e), [x, z] = F.at(u, o); let dry = true; for (let k = 0; k < 8; k++) if (W.inWater(x + Math.sin(k * .785) * 4.4, z + Math.cos(k * .785) * 4.4)) dry = false; const n = W.nearest(x, z, 300); if (!dry || !n || n.d < n.e.w / 2 + 6) continue; let cross = 0; for (let k = 1; k < 12; k++) if (W.inWater(mix(x, n.x, k / 12), mix(z, n.z, k / 12))) cross++; const s = n.d + cross * 60 + e * .5 + Math.abs(i) * 1.5; if (!best || s < best.s) best = { s, x, z, n }; } if (!best) { S.W.open.push([p.x, p.z, 4]); return; }
    const { x, z, n } = best, a = Math.atan2(F.x - F.s * F.b * .5 - x, F.z - F.c * F.b * .5 - z), c = Math.cos(a), s = Math.sin(a), at = (u, o) => [x + c * u + s * o, z - s * u + c * o]; Object.assign(p, { x, z, rx: n.x, rz: n.z, dx: n.dx, dz: n.dz, e: n.e, w: n.e.w }); F.view = [x, z, a]; W.open.push([x, z, 6]); m.cyl(x, 0, z, 3.7, .1, rgb('#a98f6e'), 20); for (let i = 0; i < 14; i++) { const t = i / 14 * 6.283, q = [x + Math.sin(t) * 3.7, z + Math.cos(t) * 3.7]; m.ball(q[0], .06, q[1], .42, .2, .36, C[i % 3], C[1], 6, 4, .3); }
    for (let i = -3; i <= 3; i++) { const [X, Z] = at(i * .95, 3.3 - Math.abs(i) * .22); m.cyl(X, 0, Z, .07, 1.1, WD, 6); if (i < 3) { const [X2, Z2] = at((i + 1) * .95, 3.3 - Math.abs(i + 1) * .22); for (const y of [.55, 1.02]) m.rod([X, y, Z], [X2, y, Z2], .05, WD2, .05, 5); } } for (const u of [-2.4, 0, 2.4]) W.solid(...at(u, 3.1), .7);
    const l = Math.hypot(n.x - x, n.z - z), k = Math.floor((l - n.e.w / 2 - 4) / 1.5); for (let i = 1; i < k; i++) { const e = (4 + i * 1.5) / l, w = Math.sin(i * .35) * 1.2, X = mix(x, n.x, e) + (n.z - z) / l * w, Z = mix(z, n.z, e) - (n.x - x) / l * w; if (W.inWater(X, Z)) continue; m.cyl(X, 0, Z, .55 + (i % 3) * .08, .07, C[i % 3], 8); W.open.push([X, Z, 2.2]); }
  }
  /** Water that shoots down the spillway of a dam into its pool, and the spray over it. */
  spill(W, D) {
    const [g0, g1] = D.G, w = g1 - g0, mid = D.below((g0 + g1) / 2, 0), gate = w / D.d.gates[2], F = { id: D.id, x: mid[0], z: mid[1], rp: 60, h: D.E, w, tint: '#f1f7f8' }, L = W.land.h(mid[0], mid[1]), st = LITE.v ? 3.5 : 1.8, rows = [D.wall - .7, D.wall + .6, D.wall + 2.4, D.wall + 5]; for (let u = D.wall + 9; u < D.foot; u += 4.5) rows.push(u); rows.push(D.foot, D.foot + 4, D.foot + 11);
    const p = [], c = [], fl = [], ix = [], N = rows.length, n = Math.ceil(w / st), T = new THREE.Color(F.tint); for (let i = 0; i <= n; i++) { const v = i / n * w, m = Math.min(v % gate, gate - v % gate), e = smooth(.7, 1.8, m); rows.forEach((u, k) => { const [x, z] = D.below(g0 + v, u), y = W.land.h(x, z) - L, q = k < 4 ? [2.3, 2.15, 1.7, 1][k] : k > N - 3 ? .25 : .95, foam = k > N - 3, f = k < 5 ? e : Math.min(1, e + .55 * smooth(3, 9, k)); p.push(x - F.x, y + q, z - F.z); c.push(T.r, T.g, T.b); fl.push(v * 1.1, foam ? (k - N + 3) * 5 : u * .42, foam ? (D.pool && k < N - 1 ? .8 : 0) : f * (.8 + .2 * noise(v / 5, 3)), 1); }); }
    for (let i = 0; i < n; i++) for (let k = 0; k + 1 < N; k++) { const a = i * N + k, b = a + N; if (D.up > 0) ix.push(a, a + 1, b, b, a + 1, b + 1); else ix.push(a, b, a + 1, b, b + 1, a + 1); } const g = new THREE.Group(), o = this.mesh(F, p, { color: [c, 3], flow: [fl, 4] }, ix, this.veil), s = o.geometry.attributes.normal; for (let i = 0; i < s.count; i++) s.setXYZ(i, 0, 1, 0); o.renderOrder = 2; o.receiveShadow = false; g.add(o);
    if (D.pool) { const R = rng(Math.round(F.x)), q = [], uv = [], f = [], iy = [], k = Math.min(LITE.v ? 5 : 14, 3 + Math.round(w / 14)); for (let i = 0; i < k; i++) { const [x, z] = D.below(g0 + (i + .5) / k * w, D.foot + 5), h = W.land.h(x, z) - L + 1, b = q.length / 3; for (const [X, Y] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { q.push(x - F.x, h, z - F.z); uv.push(X, Y); f.push(R(), R(), 4 + R() * 4, 1); } iy.push(b, b + 1, b + 2, b, b + 2, b + 3); } const m = this.mesh(F, q, { uv: [uv, 2], pf: [f, 4] }, iy, mist(F.tint)); m.renderOrder = 3; g.add(m); }
    g.visible = false; W.scene.add(g); this.a.push({ F, g }); W.land.pins.push({ o: g, y: L });
  }
  /** Nearness of the closest fall, 0 to 1, for the sound of it. */
  update(P) { let v = 0; for (const { F, g } of this.a) { const d = Math.hypot(P.x - F.x, P.z - F.z); g.visible = d < 1100; v = Math.max(v, (1 - smooth(F.rp + 6, 170 + F.h * 4, d)) * Math.min(1, .45 + F.h * F.w / 900)); } this.near = v; }
}
