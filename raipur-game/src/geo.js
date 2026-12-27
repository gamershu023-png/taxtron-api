// Mesh builder, canvas textures and shared materials.
import * as THREE from 'three';

/** 1 on the Ultra level only: everything that asks more of a graphics card than the game did before 27 December 2026 hangs on it. */
export const FX = { v: 0 };
export const U = { time: { value: 0 }, night: { value: 0 }, wet: { value: 0 }, hor: { value: new THREE.Color() }, top: { value: new THREE.Color() }, sun: { value: new THREE.Vector3(0, 1, 0) }, sunc: { value: new THREE.Color() }, envT: { value: null }, envK: { value: 0 }, refT: { value: null }, refK: { value: 0 }, refY: { value: 0 }, refM: { value: new THREE.Matrix4() } };
const C = new THREE.Color();
/** 0 full shaders, 1 light ones for phones, 2 the plainest that still show the city. Set once, before the world is built. */
export const LITE = { v: 0 };
/** True in the Android app: no hoardings for our other products there. */
export const APP = typeof document !== 'undefined' && document.documentElement.classList.contains('app');
const cache = {};
export const rgb = (h) => cache[h] || (C.set(h), cache[h] = [C.r, C.g, C.b]);
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/** Collects triangles. `f` is the (u, v, layer) used by the array textures, `l` the walking-limb weight. */
export class MB {
  constructor(uv = false, limb = false) { this.p = []; this.n = []; this.c = []; this.f = uv ? [] : null; this.l = limb ? [] : null; this.i = []; this.lw = [0, 0]; }
  v(x, y, z, nx, ny, nz, c, u = 0, v = 0, w = 0) {
    this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(c[0], c[1], c[2]);
    if (this.f) this.f.push(u, v, w); if (this.l) this.l.push(this.lw[0], this.lw[1]);
    return this.p.length / 3 - 1;
  }
  quad(a, b, c, d, col, n) {
    if (n) this.four(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], d[0], d[1], d[2], col, n[0], n[1], n[2]); else this.flat4(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], d[0], d[1], d[2], col);
  }
  /** Four corners and their normal as plain numbers: a map has some hundred thousand of these, and small lists for each one made slow phones wait. */
  four(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, col, nx, ny, nz) {
    const k = this.p.length / 3, r = col[0], g = col[1], b = col[2]; this.p.push(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz); this.n.push(nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz); this.c.push(r, g, b, r, g, b, r, g, b, r, g, b);
    if (this.f) this.f.push(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0); if (this.l) { const [u, v] = this.lw; this.l.push(u, v, u, v, u, v, u, v); }
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  flat4(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, col) {
    let ux = bx - ax, uy = by - ay, uz = bz - az, vx = dx - ax, vy = dy - ay, vz = dz - az, nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.sqrt(nx * nx + ny * ny + nz * nz);
    if (l < 1e-9) { ux = cx - ax; uy = cy - ay; uz = cz - az; vx = dx - bx; vy = dy - by; vz = dz - bz; nx = uy * vz - uz * vy; ny = uz * vx - ux * vz; nz = ux * vy - uy * vx; l = Math.sqrt(nx * nx + ny * ny + nz * nz); } // two corners in one place: take the diagonals, a normal of length 0 shines white
    if (l < 1e-9) { nx = nz = 0; ny = l = 1; } this.four(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, col, nx / l, ny / l, nz / l);
  }
  /** Box centred on (x, z), standing on y, turned by angle a. tx/tz shrink the top. */
  box(x, y, z, w, h, d, col, a = 0, tx = 1, tz = 1, bottom = false) {
    const c = Math.cos(a), s = Math.sin(a), hw = w / 2, hd = d / 2, u = hw * tx, v = hd * tz, y1 = y + h;
    const ax = x - hw * c - hd * s, az = z + hw * s - hd * c, bx = x + hw * c - hd * s, bz = z - hw * s - hd * c, cx = x + hw * c + hd * s, cz = z - hw * s + hd * c, dx = x - hw * c + hd * s, dz = z + hw * s + hd * c;
    const ex = x - u * c - v * s, ez = z + u * s - v * c, fx = x + u * c - v * s, fz = z - u * s - v * c, gx = x + u * c + v * s, gz = z - u * s + v * c, hx = x - u * c + v * s, hz = z + u * s + v * c;
    this.flat4(bx, y, bz, ax, y, az, ex, y1, ez, fx, y1, fz, col); this.flat4(cx, y, cz, bx, y, bz, fx, y1, fz, gx, y1, gz, col); this.flat4(dx, y, dz, cx, y, cz, gx, y1, gz, hx, y1, hz, col); this.flat4(ax, y, az, dx, y, dz, hx, y1, hz, ex, y1, ez, col);
    this.flat4(hx, y1, hz, gx, y1, gz, fx, y1, fz, ex, y1, ez, col); if (bottom) this.flat4(ax, y, az, bx, y, bz, cx, y, cz, dx, y, dz, col);
  }
  /** Cylinder along y (axis 'y') or x (axis 'x'), smooth sides. */
  cyl(x, y, z, r, h, col, seg = 8, axis = 'y', r2 = r, cap = col) {
    const o = [], X = axis === 'x';
    for (let k = 0; k <= seg; k++) {
      const a = k / seg * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      if (X) o.push(this.v(x, y + ca * r, z + sa * r, 0, ca, sa, col), this.v(x + h, y + ca * r2, z + sa * r2, 0, ca, sa, col));
      else o.push(this.v(x + sa * r, y, z + ca * r, sa, 0, ca, col), this.v(x + sa * r2, y + h, z + ca * r2, sa, 0, ca, col));
    }
    for (let k = 0; k < seg; k++) { const q = k * 2; this.i.push(o[q], o[q + 2], o[q + 1], o[q + 1], o[q + 2], o[q + 3]); }
    for (const e of X ? [0, 1] : [1]) {
      const R = e ? r2 : r; if (R < .01) continue;
      const n = X ? [e ? 1 : -1, 0, 0] : [0, 1, 0], m = X ? this.v(x + e * h, y, z, ...n, cap) : this.v(x, y + h, z, ...n, cap); const ring = [];
      for (let k = 0; k <= seg; k++) { const a = k / seg * Math.PI * 2, ca = Math.cos(a) * R, sa = Math.sin(a) * R; ring.push(X ? this.v(x + e * h, y + ca, z + sa, ...n, cap) : this.v(x + sa, y + h, z + ca, ...n, cap)); }
      for (let k = 0; k < seg; k++) e ? this.i.push(m, ring[k], ring[k + 1]) : this.i.push(m, ring[k + 1], ring[k]);
    }
  }
  /** Smooth body through rings [y, rx, rz, x, z, colour]. g(angle, ring) can push a point in or out, angle 0 is the front. */
  tube(R, seg = 12, g = null) {
    const S = seg + 1, P = R.map(([y, rx, rz, x = 0, z = 0], j) => Array.from({ length: S }, (_, k) => { const a = (k % seg) / seg * 6.28319, f = g ? g(a, j) : 1; return [x + Math.sin(a) * rx * f, y, z + Math.cos(a) * rz * f]; })), o = [];
    for (let j = 0; j < R.length; j++) for (let k = 0; k < S; k++) {
      const a = P[Math.max(0, j - 1)][k], b = P[Math.min(R.length - 1, j + 1)][k], c = P[j][(k + seg - 1) % seg], d = P[j][(k + 1) % seg], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - c[0], d[1] - c[1], d[2] - c[2]]; let n = [v[1] * u[2] - v[2] * u[1], v[2] * u[0] - v[0] * u[2], v[0] * u[1] - v[1] * u[0]]; const l = Math.hypot(...n);
      n = l > 1e-7 ? n.map((q) => q / l) : [0, j ? 1 : -1, 0]; o.push(this.v(...P[j][k], ...n, R[j][5] || R[0][5]));
    }
    for (let j = 0; j < R.length - 1; j++) for (let k = 0; k < seg; k++) { const a = o[j * S + k], b = o[j * S + k + 1], c = o[j * S + S + k], d = o[j * S + S + k + 1]; this.i.push(a, b, c, b, d, c); }
  }
  /** Round rod from a to b. */
  rod(a, b, r, col, r2 = r, seg = 6) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t = d.map((q) => q / l), h = Math.abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0], x = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; let u = x(h, t); const m = Math.hypot(...u); u = u.map((q) => q / m); const v = x(t, u), o = [];
    for (let i = 0; i <= seg; i++) { const f = i / seg * 6.28319, c = Math.cos(f), s = Math.sin(f), n = [0, 1, 2].map((k) => u[k] * c + v[k] * s); o.push(this.v(a[0] + n[0] * r, a[1] + n[1] * r, a[2] + n[2] * r, ...n, col), this.v(b[0] + n[0] * r2, b[1] + n[1] * r2, b[2] + n[2] * r2, ...n, col)); }
    for (let i = 0; i < seg; i++) { const k = i * 2; this.i.push(o[k], o[k + 2], o[k + 1], o[k + 1], o[k + 2], o[k + 3]); }
  }
  /** Squashed ball. */
  ball(x, y, z, rx, ry, rz, col, col2 = col, seg = 7, rows = 5, jit = 0, R = Math.random) {
    const o = []; const J = [];
    for (let j = 0; j <= rows; j++) for (let k = 0; k <= seg; k++) J.push(k === seg ? J[J.length - seg] : 1 + (R() - .5) * jit);
    for (let j = 0; j <= rows; j++) { const f = j / rows * Math.PI, y0 = Math.cos(f), r = Math.sin(f);
      for (let k = 0; k <= seg; k++) { const a = k / seg * Math.PI * 2, q = J[j * (seg + 1) + k], t = (y0 + 1) / 2, c = [0, 1, 2].map((e) => col2[e] + (col[e] - col2[e]) * t);
        o.push(this.v(x + Math.sin(a) * r * rx * q, y + y0 * ry * q, z + Math.cos(a) * r * rz * q, Math.sin(a) * r, y0, Math.cos(a) * r, c)); } }
    for (let j = 0; j < rows; j++) for (let k = 0; k < seg; k++) { const a = j * (seg + 1) + k, b = a + seg + 1; this.i.push(o[a], o[b], o[a + 1], o[a + 1], o[b], o[b + 1]); }
  }
  /** Skin over cross sections [z, [[x, y]...]] (right half, bottom to top), mirrored, smooth shaded. */
  loft(st, col, caps = true) {
    const full = st.map(([z, h]) => [...h.map(([x, y]) => [x, y, z]), ...h.slice().reverse().map(([x, y]) => [-x, y, z])]);
    const m = full[0].length, N = full.map((r) => r.map(() => [0, 0, 0])), tri = [];
    for (let j = 0; j < full.length - 1; j++) for (let k = 0; k < m; k++) { const k2 = (k + 1) % m; tri.push([[j, k], [j, k2], [j + 1, k]], [[j + 1, k], [j, k2], [j + 1, k2]]); }
    const cen = (j) => full[j].reduce((a, p) => a + p[1], 0) / m;
    for (const t of tri) { const [a, b, c] = t.map(([j, k]) => full[j][k]); const u = [0, 1, 2].map((q) => b[q] - a[q]), v = [0, 1, 2].map((q) => c[q] - a[q]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const cy = cen(t[0][0]), s = n[0] * (a[0] + b[0] + c[0]) + n[1] * (a[1] + b[1] + c[1] - 3 * cy); if (s < 0) { n = n.map((q) => -q); t.reverse(); }
      for (const [j, k] of t) for (let q = 0; q < 3; q++) N[j][k][q] += n[q]; }
    const id = full.map((r, j) => r.map((p, k) => { const n = N[j][k], l = Math.hypot(...n) || 1; return this.v(p[0], p[1], p[2], n[0] / l, n[1] / l, n[2] / l, col); }));
    for (const t of tri) this.i.push(...t.map(([j, k]) => id[j][k]));
    if (caps) for (const j of [0, full.length - 1]) { const n = [0, 0, full[j][0][2] > full[full.length - 1 - j][0][2] ? 1 : -1], q = full[j].map((p) => this.v(p[0], p[1], p[2], ...n, col)); for (let k = 1; k < m - 1; k++) n[2] > 0 ? this.i.push(q[0], q[k], q[k + 1]) : this.i.push(q[0], q[k + 1], q[k]); }
  }
  geo() {
    const g = new THREE.BufferGeometry(), A = (n, a, s) => g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(a), s));
    A('position', this.p, 3); A('normal', this.n, 3); A('color', this.c, 3); if (this.f) A('fuv', this.f, 3); if (this.l) A('limb', this.l, 2);
    g.setIndex(this.p.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.i), 1) : new THREE.BufferAttribute(new Uint16Array(this.i), 1)); return g;
  }
}

// ---------- textures ----------
/** Photographed surfaces (Poly Haven, CC0), one picture of 4 x 2 squares made by tools/atlas.py. Without them everything is painted as before. */
export const PHOTO = { all: null, leaf: null, sky: null }; const PH = { road: 0, plaster: 1, brick: 2, shutter: 3, ground: 4, grass: 5, stones: 6, concrete: 7 };
function photo(x, k, w = 256, X = 0, Y = 0, W = 256, H = 256) { if (!PHOTO.all) return false; const s = PHOTO.all.height / 2, i = PH[k]; x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip(); for (let b = Y; b < Y + H; b += w) for (let a = X; a < X + W; a += w) x.drawImage(PHOTO.all, i % 4 * s, (i >> 2) * s, s, s, a, b, w, w); x.restore(); return true; }
/** Moves the numbers of a mesh near zero and the mesh to its place. A graphics chip counts in 24 bits: 18 km from the middle of a map
 *  that is a few millimetres, and flat things that lie just above each other would flicker. In steps of 100 m, so that patterns still fit. */
export function settle(o) { const g = o.geometry, p = g.attributes.position; g.computeBoundingSphere(); const c = g.boundingSphere.center, x = Math.round(c.x / 100) * 100, z = Math.round(c.z / 100) * 100; if (!x && !z) return o; const a = p.array; for (let i = 0; i < a.length; i += 3) { a[i] -= x; a[i + 2] -= z; } c.x -= x; c.z -= z; g.boundingBox = null; o.position.set(x, 0, z); return o; }
export const FONT = '"Baloo 2","Noto Sans Devanagari",sans-serif';
export function canvas(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d', { willReadFrequently: true }), w, h); return c; }
export function ctex(c, rep) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function arrayTex(size, painters) {
  const data = new Uint8Array(size * size * 4 * painters.length);
  painters.forEach((fn, i) => {
    // The second canvas holds what glows at night; it ends up in the alpha channel.
    const g = canvas(size, size, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, size, size); x.scale(size / 256, size / 256); });
    const c = canvas(size, size, (x) => { x.scale(size / 256, size / 256); fn(x, g.getContext('2d'), rng(i * 77 + 5)); });
    const a = c.getContext('2d').getImageData(0, 0, size, size).data, b = g.getContext('2d').getImageData(0, 0, size, size).data;
    const A = new Uint32Array(a.buffer, a.byteOffset, size * size), B = new Uint32Array(b.buffer, b.byteOffset, size * size), D = new Uint32Array(data.buffer, i * size * size * 4, size * size); for (let y = 0, d = 0; y < size; y++) for (let s = (size - 1 - y) * size, z = s + size; s < z; s++, d++) D[d] = A[s] & 0xffffff | B[s] << 24; // colour from the first picture, glow at night from the red of the second
  });
  const t = new THREE.DataArrayTexture(data, size, size, painters.length);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
const SKY = `varying vec3 vW, vNw; uniform vec3 hor, top, sunD, sunc; uniform float night, wet, envK; uniform sampler2D envT, refT; uniform float refK, refY; uniform mat4 refM;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
vec3 skyR(vec3 r, float ro){ vec3 c = mix(hor, top, pow(clamp(r.y * 1.5, 0., 1.), .6)); if (envK > .5) c = textureLod(envT, vec2(atan(r.z, r.x) / 6.28318 + .5, clamp(asin(clamp(r.y, 0., 1.)) / 1.5708, .006, .99)), ro * 6.).rgb; return c; }
/** What a flat wet surface mirrors: the scene itself where it was drawn from below, otherwise c. The rougher, the more blurred. */
vec3 flatMirror(vec3 c, vec3 n, float ro){ if (refK < .5 || abs(vW.y - refY) > .7) return c; vec4 q = refM * vec4(vW.x, refY, vW.z, 1.); vec2 u = q.xy / q.w + n.xz * .12; if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) return c; return textureLod(refT, u, ro * 6.).rgb; }
vec3 skyAt(vec3 r){ vec3 c = skyR(r, .08); float s = max(dot(r, sunD), 0.); return c + sunc * (pow(s, 40.) * .35 + pow(s, 500.) * 4.) * (1. - night) * step(0., sunD.y); }
`;
const VSW = (s) => { Object.assign(s.uniforms, { hor: U.hor, top: U.top, sunD: U.sun, sunc: U.sunc, night: U.night, wet: U.wet, envT: U.envT, envK: U.envK, refT: U.refT, refK: U.refK, refY: U.refY, refM: U.refM }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW, vNw;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.)).xyz; vNw = normal;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + SKY); };
// Rain: roads darken, puddles form in the low spots and mirror the sky.
const WET = `if (wet > .01) { vec3 V = normalize(cameraPosition - vW); float pd = smoothstep(.5, .66, n2(vW.xz * .28) * .65 + n2(vW.xz * 1.1) * .35) * wet; float t = time * 1.4; vec2 q = fract(vW.xz * .9) - .5; float id = h2(floor(vW.xz * .9)), rg = fract(t + id); float rr = sin((length(q) - rg * .5) * 40.) * exp(-14. * abs(length(q) - rg * .5)) * (1. - rg); vec3 N = normalize(vec3(rr * q.x * 1.2, 1., rr * q.y * 1.2)); float f = pow(1. - max(dot(N, V), 0.), 4.); totalEmissiveRadiance += flatMirror(skyAt(reflect(-V, N)), N, .1 + .45 * (1. - pd)) * (.03 + .8 * f) * mix(.28, 1., pd) * wet * (1. - night * .3); }`;
/** Asphalt is not equally rough everywhere: worn tracks shine, dust does not. `ro` is that roughness, from the picture of the road and slow noise.
 * Sky at a flat angle by Fresnel's rule (Schlick), and the sun as a highlight whose size follows the roughness (GGX), only where the sun reaches. */
const GLOSS = `#include <lights_fragment_end>
{ vec3 V = normalize(cameraPosition - vW), N = normalize(vNw); if (N.y > .6) { float far = length(cameraPosition - vW), l = dot(tx.rgb, vec3(.33)), pd = smoothstep(.5, .66, n2(vW.xz * .28) * .65 + n2(vW.xz * 1.1) * .35) * wet; float ro = clamp(.5 + .34 * n2(vW.xz * .21 + 3.) + .1 * n2(vW.xz * 2.3) + (l - .3) * .35, .38, .95); ro = mix(ro, .2, wet * .45 + pd * .45);
  float g = (fract(sin(dot(floor(vW.xz * 40.), vec2(12.98, 78.2))) * 43758.5) - .5) * .04 * (1. - smoothstep(4., 14., far)); N = normalize(N + vec3(g, 0., -g)); float nv = max(dot(N, V), .001), F = .04 + .96 * pow(1. - nv, 5.), k = 1. - ro; vec3 R = reflect(-V, N); R.y = abs(R.y);
  totalEmissiveRadiance += skyR(R, ro) * F * k * k * 1.1 * (1. - wet * .7);
  #if NUM_DIR_LIGHTS > 0
  float nl = max(dot(N, sunD), 0.), lit = clamp(dot(reflectedLight.directDiffuse, vec3(1.)) / max(1e-4, dot(diffuseColor.rgb * directionalLights[0].color, vec3(1.)) * .3183 * nl), 0., 1.); vec3 H = normalize(V + sunD); float a = ro * ro, a2 = a * a, nh = max(dot(N, H), 0.), q = nh * nh * (a2 - 1.) + 1., D = a2 / (3.1416 * q * q), vh = max(dot(V, H), 0.);
  totalEmissiveRadiance += directionalLights[0].color * min(2.2, D * .25 / max(.3, nv)) * (.04 + .96 * pow(1. - vh, 5.)) * lit * smoothstep(0., .1, nl) * .55;
  #endif
} }`;
/** Plaster, brick, shutters and paint: each spot of the wall has its own roughness, taken from its picture. A soft highlight of the sun and a little sky at flat angles. */
const WALL = `#include <lights_fragment_end>
if (tx.a < .8) { vec3 V = normalize(cameraPosition - vW), N = normalize(vNw); float l = dot(tx.rgb, vec3(.33)), ro = clamp(.92 - .4 * l * n2(vec2(vW.x + vW.z, vW.y) * .5) - wet * .3, .35, .95), nv = max(dot(N, V), .001), k = 1. - ro; vec3 R = reflect(-V, N); R.y = abs(R.y); totalEmissiveRadiance += skyR(R, ro) * (.04 + .96 * pow(1. - nv, 5.)) * k * k * .7;
  #if NUM_DIR_LIGHTS > 0
  float nl = max(dot(N, sunD), 0.), lit = clamp(dot(reflectedLight.directDiffuse, vec3(1.)) / max(1e-4, dot(diffuseColor.rgb * directionalLights[0].color, vec3(1.)) * .3183 * nl), 0., 1.); vec3 H = normalize(V + sunD); float a = ro * ro, a2 = a * a, nh = max(dot(N, H), 0.), q = nh * nh * (a2 - 1.) + 1.;
  totalEmissiveRadiance += directionalLights[0].color * min(1.5, a2 / (3.1416 * q * q) * .25 / max(.3, nv)) * .05 * lit * smoothstep(0., .1, nl);
  #endif
}`;
/** Breaks up the repeating picture and adds rain to a plain ground material. */
/** Open ground: patches of grass between the bare earth. */
/** The soil of Chhattisgarh: red laterite, dry grass of December, green only in patches, bare rock and earth on slopes. */
const SOIL = `{ vec3 g = texture2D(gT, vL.xy / 9.).rgb, e = diffuseColor.rgb; float a = vS.x, b = vS.y, c = CC, st = vS.z, l = dot(e, vec3(.33)) * 2.1;
  vec3 red = mix(vec3(.50, .27, .15), vec3(.60, .42, .25), c) * l, dry = mix(vec3(.62, .52, .27), vec3(.44, .42, .19), b) * (.45 + dot(g, vec3(.9))); float k = smoothstep(.50, .74, b * .5 + a * .42 + c * .16);
  vec3 o = mix(red, dry, smoothstep(.30, .52, a * .4 + b * .35 + c * .25)); o = mix(o, g * vec3(1.02, .98, .82), k * (.78 - st * .5)); o = mix(o, red * vec3(1.02, .94, .88), st * smoothstep(.25, .6, c * .6 + b * .4)); diffuseColor.rgb = o; }`;
export function earth(m) {
  const g = grassTex(); m.customProgramCacheKey = () => 'earth' + LITE.v;
  m.onBeforeCompile = (s) => {
    if (!LITE.v) VSW(s); s.uniforms.gT = { value: g }; s.uniforms.wetE = U.wet; s.uniforms.time = U.time;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec2 vL; varying vec3 vS; float he(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.); } float ne(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(he(i), he(i+vec2(1,0)), f.x), mix(he(i+vec2(0,1)), he(i+vec2(1,1)), f.x), f.y); }`).replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvL = landP.xz; vS = vec3(ne(vL * .009 + 300.), ne(vL * .027 + 500.), smoothstep(.12, .42, length(landS)));');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D gT; uniform float wetE, time; varying highp vec2 vL; varying vec3 vS;').replace('#include <map_fragment>', '#include <map_fragment>\n' + SOIL.replace('CC', LITE.v ? 'clamp(diffuseColor.g * 1.6 + .1, 0., 1.)' : 'n2(vL * .23 + 7.)') + '\ndiffuseColor.rgb *= mix(1., .62, wetE);'); if (!LITE.v) s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', WET);
  }; return m;
}
export function rich(m) { if (LITE.v) return m; m.onBeforeCompile = (s) => { VSW(s); s.uniforms.time = U.time; s.fragmentShader = s.fragmentShader.replace('#include <common>', 'uniform float time;\n#include <common>').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb *= (.8 + .4 * n2(vW.xz * .045)) * (.9 + .2 * n2(vW.xz * .31)) * mix(1., .62, wet);').replace('#include <emissivemap_fragment>', WET); }; return m; }
/** Safari's engine can lose the plain textures (black ground, number plates and clouds) when one texture unit serves an array texture in one
 * shader and a plain texture in another. This white dot is asked for first, so it takes unit 0 and the array texture never does. */
let dot0; const dot = () => dot0 ||= Object.assign(new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1), { needsUpdate: true });
/** Lambert material that reads its picture from an array texture through the `fuv` attribute. `wall` adds glass that mirrors the sky and relief. */
export function arrayMat(tex, wall = false, relief = false) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true }); m.customProgramCacheKey = () => `city${LITE.v}${wall ? 'w' : 'r'}${relief ? 1 : 0}`; // walls and roads share this code, so they need their own names or they share one shader
  if (LITE.v) {
    // Phones: no noise, no mirrored sky. Level 2 also draws windows and road colours without the array texture.
    m.onBeforeCompile = (s) => {
      s.uniforms.night = U.night; s.uniforms.wet = U.wet; if (tex) { s.uniforms.t0 = { value: dot() }; s.uniforms.tA = { value: tex }; }
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 fuv; varying vec3 vF;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvF = fuv;');
      const pick = tex ? 'tx = texture(t0, vec2(.5)).r * texture(tA, vec3(vF.xy, floor(vF.z + .5)));' : wall ? 'vec2 c = fract(vF.xy * 2.); float shop = step(9.5, vF.z), w = shop > .5 ? step(.08, c.x) * step(c.x, .92) * step(.05, vF.y) * step(vF.y, .68) : step(.25, c.x) * step(c.x, .72) * step(.32, c.y) * step(c.y, .74); tx = vec4(mix(vec3(.9), shop > .5 ? vec3(.14, .09, .06) : vec3(.1, .15, .19), w), w);'
        : 'float l = floor(vF.z + .5); tx = vec4(l < 3.5 ? vec3(.14) : l < 4.5 ? vec3(.42, .26, .19) : l < 5.5 ? vec3(.2, .17, .14) : l < 6.5 ? vec3(.32, .26, .08) : l < 7.5 ? vec3(.46, .44, .39) : l < 8.5 ? vec3(.5) : vec3(.1), 0.);';
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${tex ? 'uniform sampler2D t0; uniform highp sampler2DArray tA; ' : ''}uniform float night, wet; varying vec3 vF; vec4 tx;`).replace('#include <map_fragment>', `{ ${pick} } diffuseColor.rgb *= tx.rgb * mix(1., ${wall ? '.85' : '.7'}, wet);`);
      if (wall) s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'if (night > .01) { vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; totalEmissiveRadiance += mix(vec3(1., .8, .5) * .5, tx.rgb, .5) * tx.a * night * (.2 + 1.2 * step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5))); }');
    };
    return m;
  }
  m.onBeforeCompile = (s) => {
    VSW(s); s.uniforms.t0 = { value: dot() }; s.uniforms.tA = { value: tex }; s.uniforms.time = U.time;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 fuv; varying vec3 vF;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvF = fuv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D t0; uniform highp sampler2DArray tA; uniform float time; varying vec3 vF; vec4 tx;')
      .replace('#include <map_fragment>', 'tx = texture(t0, vec2(.5)).r * texture(tA, vec3(vF.xy, floor(vF.z + .5))); diffuseColor.rgb *= tx.rgb; ' + (wall ? `{ float g = n2(vec2(vW.x + vW.z, vW.y) * vec2(.55, .16)), g2 = n2(vec2(vW.x - vW.z, vW.y * .5) * 1.7); diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .75, .67), smoothstep(.5, .95, g) * .55) * (.92 + .16 * g2) * mix(1., .8, wet); }` : 'float r1 = n2(vW.xz * .1), r2 = n2(vW.xz * .8); diffuseColor.rgb *= (.84 + .32 * r1) * (.93 + .14 * r2); if (vF.z < 2.5) { float e = abs(vF.x - .5) * 2., n = r1 * .6 + r2 * .4, v = step(1.5, vF.z), d = max(smoothstep(.90 - v * .16, 1.06, e + (n - .5) * (.14 + v * .4)) * (.5 + v * .35), v * smoothstep(.66, .88, n) * .4); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .27, .165) * (.6 + .6 * r2), d); } diffuseColor.rgb *= mix(1., .5, wet);'))
      .replace('#include <normal_fragment_maps>', relief && (wall || FX.v) ? `{ vec3 dp1 = dFdx(-vViewPosition), dp2 = dFdy(-vViewPosition); float l = dot(tx.rgb, vec3(.33)); vec2 dl = vec2(dFdx(l), dFdy(l)) * ${wall ? '1.' : '(1. - smoothstep(.02, .08, fwidth(l)))'} * ${wall ? '.1' : '.05'} * (1. - smoothstep(25., 60., length(vViewPosition))); vec3 r1 = cross(dp2, normal), r2 = cross(normal, dp1); float dt = dot(dp1, r1); normal = normalize(abs(dt) * normal - sign(dt) * (dl.x * r1 + dl.y * r2)); }` : '')
      .replace('#include <emissivemap_fragment>', wall ? `vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; float on = step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5));
        totalEmissiveRadiance += tx.rgb * tx.a * night * (.25 + 2.7 * on);
        if (vF.z < 7.5) { float gl = smoothstep(.8, .95, tx.a); if (gl > 0.) { vec3 V = normalize(cameraPosition - vW), R = reflect(-V, normalize(vNw)); R = normalize(R + (vec3(h2(cell), h2(cell + 3.), h2(cell + 5.)) - .5) * .07); vec3 c = R.y > 0. ? skyAt(R) : hor * vec3(.42, .36, .28); float f = .07 + .93 * pow(1. - max(dot(normalize(vNw), V), 0.), 5.) + .06; totalEmissiveRadiance += c * f * gl * (1. - night * .75); diffuseColor.rgb *= 1. - gl * f * .6; } }` : WET); if (FX.v) s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', wall ? WALL : GLOSS);
  };
  return m;
}
const speck = (x, R, n, cols, a = .12, s = 3) => { x.globalAlpha = a; for (let i = 0; i < n; i++) { x.fillStyle = cols[i % cols.length]; x.fillRect(R() * 256, R() * 256, 1 + R() * s, 1 + R() * s); } x.globalAlpha = 1; };
function plaster(x, R, base = '#f2ede2') {
  x.fillStyle = base; x.fillRect(0, 0, 256, 256); if (PHOTO.all) { x.globalCompositeOperation = 'multiply'; photo(x, 'plaster'); x.globalCompositeOperation = 'source-over'; } else speck(x, R, 500, ['#fff', '#b5a88f', '#8d8371'], .1, 5);
  for (let i = 0; i < 7; i++) { const u = R() * 256, g = x.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, 'rgba(70,58,42,.13)'); g.addColorStop(1, 'rgba(70,58,42,0)'); x.fillStyle = g; x.fillRect(u, 0, 4 + R() * 12, 90 + R() * 110); }
}
function win(x, g, a, b, w, h, o = {}) {
  x.fillStyle = 'rgba(40,30,20,.35)'; x.fillRect(a - 3, b + h, w + 10, 7);
  x.fillStyle = o.frame || '#6b4a30'; x.fillRect(a - 4, b - 4, w + 8, h + 8);
  const gr = x.createLinearGradient(a, b, a + w, b + h); gr.addColorStop(0, '#2c3a44'); gr.addColorStop(.5, '#5c7482'); gr.addColorStop(1, '#22303a'); x.fillStyle = gr; x.fillRect(a, b, w, h);
  if (o.curtain) { x.fillStyle = o.curtain; x.globalAlpha = .65; x.fillRect(a, b, w * .33, h); x.globalAlpha = 1; }
  x.fillStyle = o.frame || '#6b4a30'; x.fillRect(a + w / 2 - 1.5, b, 3, h);
  if (o.grill !== false) { x.strokeStyle = '#d9d3c6'; x.lineWidth = 1.2; x.beginPath(); for (let i = 1; i < 6; i++) { x.moveTo(a, b + h * i / 6); x.lineTo(a + w, b + h * i / 6); } x.stroke(); }
  if (o.chajja !== false) { x.fillStyle = '#cfc6b4'; x.fillRect(a - 12, b - 16, w + 24, 8); x.fillStyle = 'rgba(40,30,20,.4)'; x.fillRect(a - 12, b - 8, w + 24, 7); }
  g.fillStyle = '#fff'; g.fillRect(a, b, w, h);
}
function slab(x) { x.fillStyle = '#d6cdbb'; x.fillRect(0, 0, 256, 6); x.fillRect(0, 128, 256, 6); x.fillStyle = 'rgba(40,30,20,.3)'; x.fillRect(0, 6, 256, 4); x.fillRect(0, 134, 256, 4); }
function ac(x, a, b) { x.fillStyle = '#e8e8e4'; x.fillRect(a, b, 26, 17); x.fillStyle = '#7d8080'; x.beginPath(); x.arc(a + 10, b + 8.5, 6.5, 0, 7); x.fill(); x.fillStyle = 'rgba(40,30,20,.35)'; x.fillRect(a, b + 17, 26, 4); }
const upper = [
  (x, g, R) => { plaster(x, R); slab(x); for (const b of [40, 168]) { win(x, g, 32, b, 56, 56, { curtain: '#c9784a' }); win(x, g, 164, b, 56, 56, { curtain: '#7a9a6a' }); } },
  (x, g, R) => { plaster(x, R); for (const b of [0, 128]) { x.fillStyle = 'rgba(30,24,18,.35)'; x.fillRect(8, b + 14, 240, 78); x.fillStyle = '#5a3c26'; x.fillRect(38, b + 26, 40, 68); win(x, g, 120, b + 30, 90, 44, { chajja: false, grill: false }); x.fillStyle = '#e6dfd0'; x.fillRect(0, b + 92, 256, 10); x.fillStyle = 'rgba(40,30,20,.35)'; x.fillRect(0, b + 102, 256, 6); x.strokeStyle = '#4a4e52'; x.lineWidth = 2; x.beginPath(); for (let i = 4; i < 256; i += 9) { x.moveTo(i, b + 62); x.lineTo(i, b + 92); } x.moveTo(0, b + 62); x.lineTo(256, b + 62); x.stroke(); } x.fillStyle = '#c4524a'; x.fillRect(150, 66, 16, 24); x.fillStyle = '#3f7fae'; x.fillRect(172, 66, 20, 18); x.fillStyle = '#e8b93c'; x.fillRect(60, 194, 18, 22); },
  (x, g, R) => { plaster(x, R); x.fillStyle = 'rgba(150,72,40,.55)'; x.fillRect(0, 0, 36, 256); x.fillRect(120, 0, 16, 256); slab(x); for (const b of [40, 168]) { win(x, g, 48, b, 60, 50, { frame: '#f4f4f0' }); win(x, g, 156, b, 60, 50, { frame: '#f4f4f0' }); } ac(x, 60, 104); ac(x, 178, 232); },
  (x, g, R) => { plaster(x, R); slab(x); for (const b of [36, 164]) for (const a of [18, 104, 190]) win(x, g, a, b, 44, 62, { frame: '#3d5c78', chajja: false }); },
  (x, g, R) => { x.fillStyle = '#b9c2c6'; x.fillRect(0, 0, 256, 256); for (const b of [16, 144]) { for (let a = 0; a < 256; a += 32) { const q = x.createLinearGradient(a, b, a + 32, b + 86); q.addColorStop(0, '#6f97ab'); q.addColorStop(.5, '#36566a'); q.addColorStop(1, '#4d7487'); x.fillStyle = q; x.fillRect(a + 1, b, 30, 86); g.fillStyle = '#ddd'; g.fillRect(a + 1, b, 30, 86); } x.fillStyle = '#dfe3e4'; x.fillRect(0, b + 90, 256, 12); } },
  (x, g, R) => { plaster(x, R, '#efe3cc'); x.fillStyle = '#a4502f'; x.fillRect(0, 0, 256, 18); x.fillRect(0, 128, 256, 18); x.fillRect(120, 0, 14, 256); for (const b of [40, 168]) { win(x, g, 16, b, 88, 58, { frame: '#f4f4f0', grill: false }); win(x, g, 150, b, 88, 58, { frame: '#f4f4f0', grill: false }); } },
  (x, g, R) => { plaster(x, R, '#e6dfd0'); speck(x, R, 60, ['#8b8171', '#6f685a'], .05, 40); x.fillStyle = '#8b8f8e'; x.fillRect(200, 0, 5, 256); x.fillRect(196, 80, 13, 4); x.fillRect(196, 210, 13, 4); win(x, g, 70, 44, 34, 34, { chajja: false }); },
  (x, g, R) => { if (!photo(x, 'brick', 128)) { x.fillStyle = '#a65a3a'; x.fillRect(0, 0, 256, 256); } for (let j = 0; j < 32 && !PHOTO.all; j++) for (let i = -1; i < 16; i++) { x.fillStyle = ['#b4653f', '#9c4f31', '#a85c3b', '#bb7048'][R() * 4 | 0]; x.fillRect(i * 17 + (j % 2) * 8, j * 8, 15.5, 6.6); } x.fillStyle = '#a59c8d'; x.fillRect(0, 0, 256, 9); x.fillRect(0, 128, 256, 9); x.fillRect(0, 0, 10, 256); win(x, g, 90, 44, 60, 52, { chajja: false }); win(x, g, 90, 172, 60, 52, { chajja: false }); },
];
function shop(x, g, a, name, bg, fg, R, shut) {
  x.fillStyle = '#cfc7b6'; x.fillRect(a, 0, 128, 256);
  x.fillStyle = bg; x.fillRect(a + 3, 14, 122, 58); x.strokeStyle = fg; x.lineWidth = 2.5; x.strokeRect(a + 7, 18, 114, 50); g.fillStyle = '#999'; g.fillRect(a + 3, 14, 122, 58);
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; let s = 34; do { x.font = `700 ${s}px ${FONT}`; s -= 2; } while (x.measureText(name).width > 104 && s > 10); x.fillText(name, a + 64, 46);
  if (shut) { if (!photo(x, 'shutter', 112, a + 8, 80, 112, 164)) { x.fillStyle = '#8f9aa0'; x.fillRect(a + 8, 80, 112, 164); } x.fillStyle = 'rgba(30,40,46,.4)'; for (let i = 80; i < 244 && !PHOTO.all; i += 8) x.fillRect(a + 8, i, 112, 3); }
  else {
    const q = x.createLinearGradient(0, 80, 0, 244); q.addColorStop(0, '#5b4630'); q.addColorStop(1, '#2a2019'); x.fillStyle = q; x.fillRect(a + 8, 80, 112, 164); g.fillStyle = '#e8e8e8'; g.fillRect(a + 8, 80, 112, 130);
    const cl = ['#d6453d', '#f0b429', '#3f8f5f', '#3b78b5', '#eee', '#c96fa0', '#e67e35'], K = R() * 3 | 0, X = a + 8;
    if (K === 0) { for (let j = 0; j < 4; j++) { const y = 112 + j * 26; x.fillStyle = '#7a5a3a'; x.fillRect(X, y, 112, 3); for (let i = 0; i < 9; i++) { const h = 11 + R() * 9, c = cl[R() * 7 | 0], w = 7 + R() * 4; if (R() < .12) continue; x.fillStyle = c; x.globalAlpha = .8; x.fillRect(X + 3 + i * 12.2, y - h, w, h); x.fillStyle = '#fff'; x.globalAlpha = .35; x.fillRect(X + 4 + i * 12.2, y - h * .7, w - 2, h * .3); x.globalAlpha = 1; } } }
    else if (K === 1) { for (let i = 0; i < 8; i++) { const c = cl[R() * 7 | 0], h = 48 + R() * 48; x.fillStyle = c; x.globalAlpha = .82; x.fillRect(X + 3 + i * 13.6, 86, 11.5, h); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(X + 10 + i * 13.6, 86, 4, h); x.fillStyle = '#ffe9a8'; x.fillRect(X + 3 + i * 13.6, 82 + h, 11.5, 3); x.globalAlpha = 1; } x.fillStyle = 'rgba(20,14,10,.45)'; x.fillRect(X, 182, 112, 22); }
    else { for (let i = 0; i < 14; i++) { x.fillStyle = cl[(i * 3) % 7]; for (let j = 0; j < 5; j++) x.fillRect(X + 2 + i * 8, 84 + j * 7, 6, 5.5); } x.fillStyle = '#e8d9b8'; x.beginPath(); x.arc(X + 78, 148, 8, 0, 7); x.fill(); x.fillStyle = '#8a5a3c'; x.beginPath(); x.arc(X + 78, 147, 7, 0, 7); x.fill(); x.fillStyle = cl[R() * 4 | 0]; x.fillRect(X + 64, 156, 28, 48); for (let i = 0; i < 4; i++) { x.fillStyle = ['#d9b36a', '#c98a4a', '#e9dcc0', '#b9803f'][i]; x.beginPath(); x.ellipse(X + 10 + i * 13, 194, 7, 10, 0, 0, 7); x.fill(); } }
    x.fillStyle = '#8a6a48'; x.fillRect(a + 8, 204, 112, 40); x.fillStyle = '#b08a5e'; x.fillRect(a + 8, 200, 112, 7);
  }
  x.fillStyle = '#9a9284'; x.fillRect(a, 244, 128, 12);
}
const SH = [['संगवारी किराना', '#c62f2b', '#fff7dd'], ['दवई दुकान', '#fff', '#138a4b'], ['बुधारू चाहा', '#f3b21b', '#7c1f14'], ['मोबाइल सुधार', '#1f3f8f', '#ffe14d'], ['फरा चीला', '#e8621d', '#fff6d8'], ['पान ठेला', '#17603a', '#ffe14d'], ['लुगरा दुकान', '#a3195b', '#fff'], ['ठेठरी खुरमी', '#ffd23d', '#b3201c'], ['पनही दुकान', '#28577a', '#fff'], ['गुपचुप', '#23232b', '#7fe0ff'], ['महतारी भोजनालय', '#f0f0ea', '#c0261f'], ['साग भाजी', '#e9f5ff', '#1f7a3d']];
const ground = [
  (x, g, R) => { plaster(x, R); x.fillStyle = '#b8a98d'; x.fillRect(0, 150, 256, 106); win(x, g, 26, 70, 62, 74, { curtain: '#c9a24a' }); x.fillStyle = '#5a3a22'; x.fillRect(150, 62, 62, 194); x.fillStyle = '#7a5233'; x.fillRect(156, 70, 23, 180); x.fillRect(183, 70, 23, 180); x.fillStyle = '#cfc6b4'; x.fillRect(136, 44, 90, 9); },
  (x, g, R) => { plaster(x, R, '#e9e0cf'); x.fillStyle = '#2f4a62'; x.fillRect(40, 96, 130, 160); x.strokeStyle = '#8fa9bd'; x.lineWidth = 3; x.beginPath(); for (let i = 48; i < 170; i += 13) { x.moveTo(i, 100); x.lineTo(i, 250); } x.stroke(); x.fillStyle = '#b05c3a'; x.fillRect(24, 76, 16, 180); x.fillRect(170, 76, 16, 180); win(x, g, 200, 96, 40, 60); x.fillStyle = 'rgba(40,30,20,.3)'; x.fillRect(0, 0, 256, 20); },
  ...[0, 2, 4, 6, 8, 10].map((k) => (x, g, R) => { shop(x, g, 0, ...SH[k], R); shop(x, g, 128, ...SH[k + 1], R, k % 4 === 2); }),
  (x, g, R) => { plaster(x, R, '#efe3cc'); x.fillStyle = 'rgba(50,40,34,.8)'; for (const a of [20, 148]) { x.fillRect(a, 90, 88, 166); x.beginPath(); x.arc(a + 44, 90, 44, Math.PI, 0); x.fill(); g.fillStyle = '#888'; g.fillRect(a, 90, 88, 130); } x.fillStyle = '#a4502f'; x.fillRect(0, 0, 256, 22); x.fillRect(118, 22, 20, 234); },
];
/** Facade layers: 0-7 upper floors, 8-9 house ground floors, 10-15 shops, 16 arches. */
export const facadeTex = (s) => arrayTex(s, [...upper, ...ground]);

const asphalt = (x, R, base) => { x.fillStyle = base; x.fillRect(0, 0, 256, 256); if (!photo(x, 'road')) speck(x, R, 2600, ['#2b2b2d', '#8d8a84', '#55534f', '#a8a29a'], .16, 2.4); x.strokeStyle = 'rgba(25,25,26,.28)'; x.lineWidth = 1.2; for (let i = 0; i < 4; i++) { x.beginPath(); let a = 40 + R() * 176, b = R() * 256; x.moveTo(a, b); for (let k = 0; k < 7; k++) x.lineTo(a += (R() - .5) * 34, b += R() * 22); x.stroke(); } x.fillStyle = 'rgba(35,35,37,.22)'; for (let i = 0; i < 3; i++) x.fillRect(30 + R() * 150, R() * 200, 26 + R() * 34, 20 + R() * 34); };
const dusty = (x, w, a = .9) => { for (const s of [0, 1]) { const q = x.createLinearGradient(s ? 256 : 0, 0, s ? 256 - w : w, 0); q.addColorStop(0, `rgba(186,160,120,${a})`); q.addColorStop(1, 'rgba(186,160,120,0)'); x.fillStyle = q; x.fillRect(s ? 256 - w : 0, 0, w, 256); } };
const wear = (x) => { for (const a of [70, 186]) { const q = x.createLinearGradient(a - 26, 0, a + 26, 0); q.addColorStop(0, 'rgba(30,30,32,0)'); q.addColorStop(.5, 'rgba(30,30,32,.2)'); q.addColorStop(1, 'rgba(30,30,32,0)'); x.fillStyle = q; x.fillRect(a - 26, 0, 52, 256); } };
/** Road layers: 0 two-way main, 1 one-way main, 2 street, 3 plain asphalt, 4 paving, 5 railway, 6 kerb, 7 concrete, 8 zebra, 9 new one-way main, 10 new street. */
export const roadTex = (s) => arrayTex(s, [
  (x, g, R) => { asphalt(x, R, '#6a6967'); wear(x); dusty(x, 16); x.fillStyle = '#e9dfb8'; x.globalAlpha = .85; x.fillRect(124, 0, 7, 128); x.fillStyle = '#efece2'; x.fillRect(12, 0, 4, 256); x.fillRect(240, 0, 4, 256); x.globalAlpha = 1; },
  (x, g, R) => { asphalt(x, R, '#646362'); wear(x); dusty(x, 12); x.fillStyle = '#efece2'; x.globalAlpha = .85; x.fillRect(125, 0, 6, 100); x.fillRect(10, 0, 5, 256); x.fillStyle = '#e8c34a'; x.fillRect(241, 0, 5, 256); x.globalAlpha = 1; },
  (x, g, R) => { asphalt(x, R, '#6f6d69'); dusty(x, 26, .8); },
  (x, g, R) => asphalt(x, R, '#646362'),
  (x, g, R) => { x.fillStyle = '#b9a893'; x.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) for (let i = 0; i < 8; i++) { x.fillStyle = (i + j) % 2 ? ['#b8674a', '#ad5e43', '#c07152'][R() * 3 | 0] : ['#c3b7a2', '#b5a993'][R() * 2 | 0]; x.fillRect(i * 32 + 1, j * 16 + 1, 30, 14); } },
  (x, g, R) => { x.fillStyle = '#8b8074'; x.fillRect(0, 0, 256, 256); if (!photo(x, 'stones', 128)) speck(x, R, 4200, ['#5d554c', '#b5aa9b', '#75695c'], .5, 5); for (let j = 0; j < 10; j++) { x.fillStyle = '#b3aea4'; x.fillRect(48, j * 25.6 + 6, 160, 9); } for (const a of [76, 172]) { x.fillStyle = '#5b3a28'; x.fillRect(a, 0, 8, 256); x.fillStyle = '#d5d2cc'; x.fillRect(a + 2, 0, 3.4, 256); } },
  (x) => { for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#e8b81f' : '#26262a'; x.fillRect(0, i * 64, 256, 64); } },
  (x, g, R) => { x.fillStyle = '#b9b4a9'; x.fillRect(0, 0, 256, 256); if (!photo(x, 'concrete')) speck(x, R, 900, ['#8f8a80', '#d8d4ca', '#6d695f'], .16, 7); x.fillStyle = 'rgba(60,56,50,.4)'; x.fillRect(0, 0, 256, 2); },
  (x, g, R) => { asphalt(x, R, '#646362'); x.fillStyle = '#efece2'; x.globalAlpha = .82; for (let i = 0; i < 8; i++) x.fillRect(i * 32 + 6, 0, 18, 256); x.globalAlpha = 1; },
  (x, g, R) => { x.fillStyle = '#4b4d51'; x.fillRect(0, 0, 256, 256); speck(x, R, 1500, ['#3a3c40', '#6a6c70'], .14, 1.6); x.fillStyle = '#f6f7f5'; x.fillRect(123, 0, 9, 128); x.fillRect(9, 0, 7, 256); x.fillStyle = '#f2c437'; x.fillRect(240, 0, 7, 256); },
  (x, g, R) => { x.fillStyle = '#55575b'; x.fillRect(0, 0, 256, 256); speck(x, R, 1500, ['#44464a', '#74767a'], .14, 1.6); x.fillStyle = '#e9ebe9'; x.fillRect(8, 0, 6, 256); x.fillRect(242, 0, 6, 256); },
]);
export const groundTex = (green) => ctex(canvas(512, 512, (x) => { x.scale(2, 2); if (photo(x, 'ground')) { if (green && LITE.v) { x.fillStyle = 'rgba(104,138,52,.3)'; x.fillRect(0, 0, 256, 256); } return; } const R = rng(9); x.fillStyle = '#b8a283'; x.fillRect(0, 0, 256, 256); speck(x, R, 5200, ['#9b8566', '#cdb999', '#ab9474', '#857457'], .2, 1.8); for (let i = 0; i < 900; i++) { x.fillStyle = ['#8d9656', '#7d8748', '#a3a066'][R() * 3 | 0]; x.globalAlpha = .13; const a = R() * 256, b = R() * 256, s = 1 + R() * 13; x.beginPath(); x.arc(a, b, s, 0, 7); x.fill(); } x.globalAlpha = 1; if (green && LITE.v) { x.fillStyle = 'rgba(104,138,52,.3)'; x.fillRect(0, 0, 256, 256); } }), true);
export const grassTex = () => ctex(canvas(PHOTO.all ? 512 : 256, PHOTO.all ? 512 : 256, (x, w) => { x.scale(w / 256, w / 256); if (photo(x, 'grass')) return; const R = rng(4); x.fillStyle = '#728a43'; x.fillRect(0, 0, 256, 256); speck(x, R, 5000, ['#4f6b2c', '#8fa556', '#a3a864', '#5f7a36'], .35, 4); }), true);

/** Plain painted things that stand still get the grain of photographed plaster, laid on from the side they face. */
export function grain(m) {
  if (!PHOTO.all) return m; const t = ctex(canvas(256, 256, (x) => photo(x, 'plaster')), true), old = m.onBeforeCompile; m.customProgramCacheKey = () => 'grain';
  m.onBeforeCompile = (s, r) => { old?.call(m, s, r); s.uniforms.gT = { value: t }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 gV;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ vec3 a = abs(normal); gV = vec3((a.y > .6 ? position.xz : a.x > a.z ? position.zy : position.xy) * .27, step(normal.y, -.6)); }'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D gT; varying vec3 gV;').replace('#include <color_fragment>', '#include <color_fragment>\n{ vec3 g = texture2D(gT, gV.xy).rgb / vec3(.84, .8, .72); diffuseColor.rgb *= clamp(mix(g, g * g, .5), .6, 1.2); if (gV.z > .5) diffuseColor.rgb *= vec3(.82, 1.02, 1.35); }'); }; return m;
}

/** Roughness of a car as a picture: red are smears and dust, green fine scratches. Laid over the car from three sides. */
let rough0; const roughTex = () => rough0 ||= Object.assign(ctex(canvas(256, 256, (x) => { const R = rng(8); x.fillStyle = '#404000'; x.fillRect(0, 0, 256, 256); x.globalCompositeOperation = 'lighter'; for (const [n, a, b, c] of [[60, 18, 60, 'rgba(70,0,0,.16)'], [380, 2, 9, 'rgba(120,0,0,.12)']]) for (let i = 0; i < n; i++) { const X = R() * 256, Y = R() * 256, r = a + R() * (b - a); for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const g = x.createRadialGradient(X + ox, Y + oy, 0, X + ox, Y + oy, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(X + ox - r, Y + oy - r, r * 2, r * 2); } } x.lineWidth = .7; for (let i = 0; i < 320; i++) { x.strokeStyle = `rgba(0,${120 + R() * 130 | 0},0,.22)`; const X = R() * 256, Y = R() * 256, a = R() * 6.28, l = 6 + R() * 30; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + Math.cos(a) * l, Y + Math.sin(a) * l); x.stroke(); } }), true), { colorSpace: THREE.NoColorSpace });
/** Real car paint for stronger devices: a rough colour coat under a smooth clear coat, glass, rubber and chrome each with their own roughness, dust low on the body. */
function coat(s) {
  s.uniforms.roT = { value: roughTex() }; s.uniforms.wet = U.wet; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 oP, oN;').replace('#include <begin_vertex>', '#include <begin_vertex>\noP = position; oN = normal;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D roT; uniform float wet; varying vec3 oP, oN; float cPt, cGl, cSm;').replace('#include <roughnessmap_fragment>', `float roughnessFactor = roughness; { vec3 a = abs(oN); vec2 m = texture2D(roT, (a.y > .6 ? oP.xz : a.x > a.z ? oP.zy : oP.xy) * .55).rg; float lum = max(vColor.r, max(vColor.g, vColor.b)); cGl = step(vColor.r * 1.3, vColor.b) * step(vColor.b, .05); cPt = max(cGl, smoothstep(.03, .12, lum)); float dust = smoothstep(.75, .15, oP.y) * (.35 + m.r) * (1. - wet * .8); cSm = clamp((m.r - .2) * .55 + m.g * .18 + dust * .5, 0., 1.);
    roughnessFactor = mix(mix(.86, .36 + cSm * .4, cPt), .04 + cSm * .1, cGl); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .27, .18), dust * (.08 + .2 * cPt) * (1. - cGl)); }`).replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metalness * cPt * (1. - cGl);')
    .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat *= cPt * (1. - cGl * .5) * (1. - cSm * .5); material.clearcoatRoughness = clamp(.03 + cSm * .3, .03, 1.);
#endif
if (cGl > .5) { material.specularColor = vec3(.08); material.specularColorBlended = vec3(.08); }`);
}
/** Paint and glass mirror the sky, the sun and a row of houses, worked out in the shader so that phones get it too. */
function mirror(s) {
  for (const k of ['top', 'hor', 'sun', 'sunc']) s.uniforms['m' + k] = U[k]; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 mtop, mhor, msun, msunc;').replace('#include <opaque_fragment>', `{
  vec3 V = normalize(vViewPosition), R = (vec4(reflect(-V, normal), 0.) * viewMatrix).xyz; float gl = step(vColor.r * 1.3, vColor.b) * step(vColor.b, .05), lum = max(vColor.r, max(vColor.g, vColor.b)), pt = max(gl, smoothstep(.03, .12, lum));
  float F = mix(.04, 1., pow(1. - clamp(dot(normal, V), 0., 1.), 5.)), a = atan(R.x, R.z) * 5., sky = .1 + .07 * sin(floor(a) * 12.9) + .05 * sin(floor(a * 2.3) * 7.1);
  vec3 up = mix(mhor, mtop, sqrt(clamp(R.y, 0., 1.))) * 1.1, low = mix(mhor * .3, mhor * .16, smoothstep(0., -.5, R.y)), e = mix(low, up, smoothstep(sky - .03, sky + .03, R.y));
  outgoingLight = mix(outgoingLight, e, pt * clamp(F * (.5 + gl * .3) + gl * .26 + .02, 0., .85)) + msunc * pow(max(dot(R, msun), 0.), 240.) * pt * 1.6; }
#include <opaque_fragment>`);
}
/** Instance colours only change the parts that are painted pure white, so tyres, glass and lights stay as they are. */
export function paintOnly(m, o = {}) {
  // The text of this function is the same for every material, so without a key of its own a car could get the plain shader.
  const key = `${m.customProgramCacheKey()}|${o.glow ? 'glow' : ''}${o.mix ? 'mix' : ''}`; m.customProgramCacheKey = () => key;
  const old = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { old?.call(m, s, r); if (o.glow) m.isMeshStandardMaterial ? coat(s) : mirror(s); s.vertexShader = s.vertexShader.replace('#include <color_vertex>', `vColor = vec4(1.); vColor.rgb = color;
#ifdef USE_INSTANCING_COLOR
if (min(color.r, min(color.g, color.b)) > .98) vColor.rgb *= instanceColor.rgb;
${o.mix ? `{ float h = fract(dot(instanceColor.rgb, vec3(37.1, 91.7, 53.3))); if (distance(color.rgb, vec3(${rgb('#8a5a3c').map((q) => q.toFixed(4))})) < .004) vColor.rgb *= mix(.62, 1.55, h); else if (distance(color.rgb, vec3(${rgb('#2b3345').map((q) => q.toFixed(4))})) < .004) vColor.rgb = h < .3 ? vec3(.012, .012, .014) : h < .55 ? vec3(.2, .15, .09) : h < .75 ? vec3(.03, .06, .13) : vec3(.07, .07, .075); }` : ''}
#endif`); if (o.glow) { s.uniforms.night = U.night; s.uniforms.brake = o.brake || { value: 0 }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float night, brake;').replace('#include <emissivemap_fragment>', 'if (vColor.r > .97 && vColor.b > .6 && vColor.b < .75) totalEmissiveRadiance += vec3(1., .84, .5) * night * 5.; else if (vColor.r > .6 && vColor.r < .66 && vColor.g < .012 && vColor.b < .012) totalEmissiveRadiance += vec3(1., .03, .02) * (.1 + night * 1.6 + brake * 3.);'); } }; return m;
}

/** Two bunches of leaves side by side on a clear background: feathery (neem, gulmohar) and broad. The bottom left corner of each is solid white, for trunks. */
export function leafTex() {
  if (PHOTO.leaf) { const t = new THREE.Texture(PHOTO.leaf); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t; }
  const one = canvas(256, 256, (x) => { const R = rng(21); for (let i = 0; i < 230; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * 104, v = 120 + R() * 135 | 0; x.save(); x.translate(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); x.rotate(R() * 6.283); x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.ellipse(0, 0, 15 + R() * 8, 6 + R() * 3, 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(40,40,40,.35)'; x.lineWidth = 1; x.beginPath(); x.moveTo(-14, 0); x.lineTo(14, 0); x.stroke(); x.restore(); } x.fillStyle = '#fff'; x.fillRect(0, 226, 30, 30); }); return ctex(canvas(512, 256, (x) => { x.drawImage(one, 0, 0); x.drawImage(one, 256, 0); }));
}
/** Round tree crowns for phones: a tile of painted leaves laid over the balls, with a ragged edge. No see-through layers, so it stays quick. */
/** A tree goes away while the camera is inside its crown, or the leaves would fill the picture. */
const HOLE = `#include <project_vertex>
#ifdef USE_INSTANCING
{ vec4 q = modelViewMatrix * (instanceMatrix * vec4(0., 4., 0., 1.)); if (length(q.xyz) < 3.5 * length(instanceMatrix[1].xyz)) gl_Position = vec4(2., 2., 2., 1.); }
#endif`;
export function crownMat() {
  const t = ctex(canvas(256, 256, (x) => { const R = rng(5); x.fillStyle = '#4a4a4a'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 900; i++) { const v = 70 + i / 900 * 130 + R() * 55 | 0, a = R() * 6.283, px = R() * 256, py = R() * 256, l = 9 + R() * 7; x.fillStyle = `rgb(${v},${v},${v})`; for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { if (Math.abs(px + ox - 128) > 150 || Math.abs(py + oy - 128) > 150) continue; x.beginPath(); x.ellipse(px + ox, py + oy, l, l * .42, a, 0, 7); x.fill(); } } }), true), T = rgb('#5d4632').map((q) => q.toFixed(4));
  const m = paintOnly(new THREE.MeshLambertMaterial({ vertexColors: true })), old = m.onBeforeCompile; m.customProgramCacheKey = () => 'crown';
  m.onBeforeCompile = (s, r) => { old.call(m, s, r); s.uniforms.lT = { value: t }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 lV;').replace('#include <begin_vertex>', `#include <begin_vertex>\n{ vec3 a = abs(normal); lV = vec3((a.y > .6 ? position.xz : a.x > a.z ? position.zy : position.xy) * .62, step(.004, distance(color.rgb, vec3(${T})))); }`).replace('#include <project_vertex>', HOLE);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D lT; varying vec3 lV;').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif (lV.z > .5) { float g = texture2D(lT, lV.xy).r; if (g < .62 - dot(normal, normalize(vViewPosition)) * 1.7) discard; diffuseColor.rgb *= .35 + g * 1.5; }'); }; return m;
}
export function leafMat() {
  const m = new THREE.MeshLambertMaterial({ map: leafTex(), alphaTest: .38, vertexColors: true });
  m.onBeforeCompile = (s) => { s.uniforms.time = U.time; s.uniforms.wet = U.wet; s.vertexShader = 'uniform float time, wet;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position; { float k = max(0., position.y - 1.6) * (.012 + wet * .02), p = time * 1.7 + instanceMatrix[3].x + position.y * .8; transformed.x += sin(p) * k; transformed.z += cos(p * .83) * k; }').replace('#include <project_vertex>', HOLE); }; return m;
}
