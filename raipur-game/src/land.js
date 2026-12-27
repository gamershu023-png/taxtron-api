// The land under everything. The game itself still counts on a flat map: x and z say where something is, y how high it is above the ground.
// Only the picture is bent: every surface asks this height map how high the land is where it stands. Towns lie on gentle waves, forests get
// hills, rivers and ponds lie in hollows. The large shape is real (far.bin, open elevation tiles), the hills in between are made up.
import * as THREE from 'three';
import { LITE } from './geo.js';

const C = 16, N = 160, T = 16, M = 8, S = T + 2 * M, D = 128, smooth = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, mix = (a, b, t) => a + (b - a) * t;
const tex = new THREE.DataTexture(new Uint16Array(N * N * 4), N, N, THREE.RGBAFormat, THREE.HalfFloatType); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true; tex.clone = () => tex;
/** landT: height, how far a bank lies lower than the land round it (metro lines run on straight up there), nothing yet, how far the water lies above the ground. landO: height of the picture's own zero, 1 or 0 for on or off. */
export const LU = { landT: { value: tex }, landO: { value: Object.assign(new THREE.Vector2(0, 0), { clone() { return this; } }) } };
export const LAND = `uniform highp sampler2D landT; uniform highp vec2 landO;
vec4 landAt(vec2 p){ return textureLod(landT, (p / ${C}. + .5) / ${N}., 0.); }
#ifdef LAND_N
vec4 landEx(vec2 p){ p /= ${C}.; vec2 i = floor(p), f = p - i; ivec2 I = ivec2(i) + ${N * 1000}, a = I % ${N}, b = (I + 1) % ${N}; vec4 r = texelFetch(landT, ivec2(b.x, a.y), 0), d = texelFetch(landT, ivec2(a.x, b.y), 0); // the same two triangles as in the ground
  if (f.x + f.y < 1.) { vec4 o = texelFetch(landT, a, 0); return o + (r - o) * f.x + (d - o) * f.y; } vec4 e = texelFetch(landT, b, 0); return e + (d - e) * (1. - f.x) + (r - e) * (1. - f.y); }
#else
#define landEx landAt
#endif
float landUp(vec2 p){ return landO.y > .5 ? landAt(p).x - landO.x : 0.; }\n`;
/** Bends every material of three.js. LAND_N: a surface that lies on the ground also gets the light of its slope. LAND_BACK: metres it is moved away from the eye, only for the question what covers what, so that roads and fields never sink into the ground between two corners. LAND_W: water. LAND_SP: a long stiff thing such as the metro deck; each corner carries the point of the middle line whose height it takes (`spine`), so that left and right stay level with each other. */
(() => {
  const c = THREE.ShaderChunk, L = THREE.ShaderLib; c.common += '\n#ifdef LAND_V\n' + LAND + '\n#ifdef LAND_SP\nattribute vec2 spine;\n#endif\n#endif\n';
  c.project_vertex = c.project_vertex.replace('gl_Position = projectionMatrix * mvPosition;', `
#ifdef LAND_FIX
  float landH = 0.;
#elif defined(LAND_V)
  vec4 landP = vec4(transformed, 1.);
  #ifdef USE_INSTANCING
    landP = instanceMatrix * landP;
  #endif
  landP = modelMatrix * landP; vec2 landR = landP.xz;
  #ifdef LAND_SP
    landR = spine;
  #endif
  #if defined(LAND_PT) && defined(USE_INSTANCING)
    landR = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.)).xz;
  #endif
  vec4 landQ = landO.y > .5 ? landEx(landR) : vec4(landO.x, 0., 0., 0.); float landH = landQ.x - landO.x; vec2 landS = vec2(0.);
  if (landP.y > 8.5) landH += landQ.y * smoothstep(8.5, 11.5, landP.y);
  #ifdef LAND_W
    landH += landQ.w;
  #endif
  mvPosition.xyz += viewMatrix[1].xyz * landH;
  #if defined(LAND_N) && !defined(FLAT_SHADED) && defined(LAND_LIT)
    landS = landO.y > .5 ? vec2(landAt(landP.xz + vec2(8., 0.)).x - landQ.x, landAt(landP.xz + vec2(0., 8.)).x - landQ.x) / 8. : vec2(0.); vNormal = normalize(vNormal - viewMatrix[0].xyz * landS.x - viewMatrix[2].xyz * landS.y);
  #endif
#endif
gl_Position = projectionMatrix * mvPosition;
#ifdef LAND_BACK
  { float back = float(LAND_BACK) - clamp(landP.y - .03, 0., .17) * float(LAND_STEP); back *= clamp(.34 * length(mvPosition.xyz) / (abs(cameraPosition.y - landP.y - landH) + .4), 1., 4.); vec4 far4 = projectionMatrix * vec4(mvPosition.xyz * (1. + back / max(1., length(mvPosition.xyz))), 1.); gl_Position.z = far4.z / far4.w * gl_Position.w; }
#endif`);
  c.worldpos_vertex = c.worldpos_vertex.replace('worldPosition = modelMatrix * worldPosition;', 'worldPosition = modelMatrix * worldPosition;\n#ifdef LAND_V\n  worldPosition.y += landH;\n#endif');
  for (const k of ['basic', 'lambert', 'phong', 'toon', 'standard', 'physical', 'points', 'depth', 'distance', 'dashed', 'sprite']) { const s = L[k]; if (!s) continue; s.vertexShader = '#define LAND_V\n' + (/^(lambert|phong|toon|standard|physical)$/.test(k) ? '#define LAND_LIT\n' : '') + s.vertexShader; Object.assign(s.uniforms, LU); }
  L.sprite.vertexShader = L.sprite.vertexShader.replace('vec4 mvPosition = modelViewMatrix[ 3 ];', 'vec4 mvPosition = modelViewMatrix[ 3 ]; mvPosition.xyz += viewMatrix[1].xyz * landUp(modelMatrix[3].xz);');
})();
/** A hill lost in the haze must not cut a white hole into the mountains behind it. */
THREE.ShaderChunk.fog_fragment += '\n#if defined(USE_FOG) && (defined(LAND_N) || defined(LAND_W)) && (defined(LAMBERT) || defined(STANDARD) || defined(PHONG))\nif (vFogDepth > fogFar * .92 && dot(viewMatrix[1].xyz, -vViewPosition) > 0.) discard;\n#endif\n';
/** Marks a material as one that lies on the ground. */
export const lies = (m, back = .3, step = 0) => { m.defines = { ...m.defines, LAND_N: '', LAND_BACK: back.toFixed(2), LAND_STEP: step.toFixed(1) }; return m; };

const hash = (i, j) => { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const noise = (x, z) => { const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, a = u * u * u * (u * (u * 6 - 15) + 10), b = v * v * v * (v * (v * 6 - 15) + 10); return mix(mix(hash(i, j), hash(i + 1, j), a), mix(hash(i, j + 1), hash(i + 1, j + 1), a), b); };

export class Land {
  /** W: the world. far.bin comes with its own header, see tools/far.py. */
  constructor(W, buf) {
    this.W = W; this.t = new Map(); this.ring = new Array(100).fill(null); this.ref = 0; this.k = 1; this.y0 = 0; this.shape = []; this.pins = []; this.stops = []; this.lines = [];
    if (buf) { const d = new DataView(buf); this.fw = d.getUint16(0, true); this.fn = d.getUint16(2, true); this.fx = d.getFloat32(4, true); this.fz = d.getFloat32(8, true); this.fc = d.getFloat32(12, true); this.f = new Uint8Array(buf, 16); if (this.f.length < this.fw * this.fn) this.f = null; else this.f = this.ease(this.f); }
    Land.now = this;
  }
  /** No car climbs a cliff: the land rises by 30 m on 400 m at most, half taken from the top and half filled in below. */
  ease(f) {
    const w = this.fw, n = this.fn, env = (g) => { const o = Float32Array.from(f, (v) => v * 5 * g), S = 30, t = (q, p, c) => { if (o[p] + c < o[q]) o[q] = o[p] + c; }; for (let j = 0; j < n; j++) for (let i = 0; i < w; i++) { const q = j * w + i; if (i) t(q, q - 1, S); if (j) { t(q, q - w, S); if (i) t(q, q - w - 1, S * 1.4); if (i < w - 1) t(q, q - w + 1, S * 1.4); } } for (let j = n - 1; j >= 0; j--) for (let i = w - 1; i >= 0; i--) { const q = j * w + i; if (i < w - 1) t(q, q + 1, S); if (j < n - 1) { t(q, q + w, S); if (i < w - 1) t(q, q + w + 1, S * 1.4); if (i) t(q, q + w - 1, S * 1.4); } } return o; }, a = env(1), b = env(-1); for (let i = 0; i < a.length; i++) a[i] = (a[i] - b[i]) / 2; return a;
  }
  /** Real height of the land, very smooth: [height, how much it changes within a kilometre]. */
  base(x, z) {
    if (!this.f) return [0, 0]; const u = (x - this.fx) / this.fc - .5, v = (z - this.fz) / this.fc - .5, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, w = (t) => [(1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, t ** 3 / 6], p = w(a), q = w(b); let h = 0, lo = 1e9, hi = -1e9;
    for (let n = 0; n < 4; n++) for (let m = 0; m < 4; m++) { const I = Math.max(0, Math.min(this.fw - 1, i + m - 1)), J = Math.max(0, Math.min(this.fn - 1, j + n - 1)), e = this.f[J * this.fw + I]; h += e * p[m] * q[n]; }
    for (let n = 0; n < 2; n++) for (let m = 0; m < 2; m++) { const e = this.f[Math.max(0, Math.min(this.fn - 1, j + n * 2)) * this.fw + Math.max(0, Math.min(this.fw - 1, i + m * 2))]; lo = Math.min(lo, e); hi = Math.max(hi, e); } return [h, hi - lo];
  }
  /** 0 on open land, 1 in deep forest. */
  wood(x, z) { const m = this.W.map; if (!m.wood) return 0; const u = (x + m.hx) / m.ch - .5, v = (z + m.hz) / m.ch - .5, i = Math.floor(u), j = Math.floor(v), g = (a, b) => (a < 0 || b < 0 || a >= m.nx || b >= m.nz ? 0 : +m.wood[b * m.nx + a] || 0); return mix(mix(g(i, j), g(i + 1, j), u - i), mix(g(i, j + 1), g(i + 1, j + 1), u - i), v - j) / 9; }
  /** The land before roads, houses and water have a say: [what roads follow, hills on top of it, height of the smooth base]. */
  raw(x, z) {
    const [b0, r] = this.base(x, z), b = b0 * 1.05, k = Math.min(1, r / 70), w = this.wood(x, z), g = this.W.map.rel ? Math.max(k, w * .8) : k * .5, c = this.calm(x, z), f = .3 + .7 * c, roll = noise(x / 500 + 7, z / 500) * (4 + 28 * g) * f + noise(x / 190, z / 190 + 31) * (.4 + 5 * g * f) * f, m = c > 0 ? this.high(w, k) * c : 0, up = m > .5 ? m * this.ridge(x, z) : 0, A = 78 * w * (.35 + .65 * k) + 34 * k;
    const n = A > .5 ? Math.max(0, noise(x / 340 + 90, z / 340) * 1.4 - .25) * .72 + Math.abs(noise(x / 150, z / 150 + 50) * 2 - 1) * .24 + noise(x / 52, z / 52) * .07 : 0; return [b + roll + up, A * n * (1 - .45 * Math.min(1, m / 60)), b, m];
  }
  /** Height of the mountains, where nobody lives and no river runs. */
  high(w, k) { return this.W.map.rel ? 78 * Math.max(w * (.5 + .5 * k), Math.min(1, k * 1.15) * .9) : 0; }
  /** Long ridges with valleys between them, 0 to 1. */
  ridge(x, z) { const u = x + 160 * noise(x / 420 + 3, z / 420), v = z + 160 * noise(x / 420, z / 420 + 9), r = 1 - Math.abs(noise(u / 620 + 40, v / 620 + 11) * 2 - 1); return r * r * .8 + noise(x / 270 + 5, z / 270 + 77) * .2; }
  /** 0 near rivers, houses, railways and places, 1 far from all of them. Worked out once for the whole map in squares of 128 m. */
  calm(x, z) {
    const W = this.W, Q = 128; if (!W.map.rel || this.off) return 0; if (!this.cm) {
      const nx = this.cx = Math.ceil(W.hx * 2 / Q) + 3, nz = this.cz = Math.ceil(W.hz * 2 / Q) + 3, d = new Float32Array(nx * nz).fill(1e4), put = (X, Z, b) => { const i = Math.round((X + W.hx) / Q) + 1, j = Math.round((Z + W.hz) / Q) + 1; if (i >= 0 && j >= 0 && i < nx && j < nz) d[j * nx + i] = Math.min(d[j * nx + i], b); }, way = (l, b) => { for (let i = 0; i + 3 < l.length; i += 2) { const L = Math.hypot(l[i + 2] - l[i], l[i + 3] - l[i + 1]), n = Math.ceil(L / 90) || 1; for (let k = 0; k <= n; k++) put(mix(l[i], l[i + 2], k / n), mix(l[i + 1], l[i + 3], k / n), b); } };
      for (const w of W.water || []) for (const r of w.r) way(r, w.river ? 0 : 60); for (const l of W.rails || []) way(l, 0); const B = W.b, near = new Uint16Array(nx * nz); for (let i = 0; i < B.n; i++) { const a = Math.round((B.x[i] + W.hx) / Q) + 1, b = Math.round((B.z[i] + W.hz) / Q) + 1; if (a >= 0 && b >= 0 && a < nx && b < nz && ++near[b * nx + a] === 3) d[b * nx + a] = Math.min(d[b * nx + a], 40); } for (const p of W.falls || []) put(p.x, p.z, -150); for (const [X, Z] of this.quiet || []) put(X, Z, 0);
      const t = (q, p, c) => { if (d[p] + c < d[q]) d[q] = d[p] + c; }, g = Q * 1.414; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const q = j * nx + i; if (i) t(q, q - 1, Q); if (j) { t(q, q - nx, Q); if (i) t(q, q - nx - 1, g); if (i < nx - 1) t(q, q - nx + 1, g); } } for (let j = nz - 1; j >= 0; j--) for (let i = nx - 1; i >= 0; i--) { const q = j * nx + i; if (i < nx - 1) t(q, q + 1, Q); if (j < nz - 1) { t(q, q + nx, Q); if (i < nx - 1) t(q, q + nx + 1, g); if (i) t(q, q + nx - 1, g); } }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const e = Math.min(i, j, nx - 1 - i, nz - 1 - j) * Q; d[j * nx + i] = smooth(130, 560, d[j * nx + i]) * smooth(200, 700, e); } this.cm = d;
    }
    const u = (x + W.hx) / Q + 1, v = (z + W.hz) / Q + 1, i = Math.floor(u), j = Math.floor(v), n = this.cx, m = this.cm, at = (a, b) => (a < 0 || b < 0 || a >= n || b >= this.cz ? 0 : m[b * n + a]), c = mix(mix(at(i, j), at(i + 1, j), u - i), mix(at(i, j + 1), at(i + 1, j + 1), u - i), v - j); return c * c * (3 - 2 * c);
  }
  /** Height for roads in the mountains: the land evened out over some 200 m. What the mountain is higher there is cut away, what it is lower is filled up. Roads side by side and crossings fit together of themselves. */
  road(x, z) {
    const Q = 64, u = x / Q, v = z / Q, i = Math.floor(u), j = Math.floor(v), w = (t) => [(1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, t ** 3 / 6], p = w(u - i), q = w(v - j), G = this.even ||= new Map(); let h = 0;
    for (let n = 0; n < 4; n++) for (let m = 0; m < 4; m++) { const a = i + m - 1, b = j + n - 1, k = a * 65536 + b; let g = G.get(k); if (g === undefined) { if (G.size > 60000) G.clear(); g = this.raw(a * Q, b * Q)[0] * 1.4; let W = 1.4; for (const [c, r, f] of [[6, 120, 1], [10, 240, .6]]) for (let e = 0; e < c; e++) { g += this.raw(a * Q + Math.sin(e / c * 6.2832) * r, b * Q + Math.cos(e / c * 6.2832) * r)[0] * f; W += f; } G.set(k, g /= W); } h += g * p[m] * q[n]; } return h;
  }
  /** Is this a mountain road? 0 to 1. */
  wild(x, z) { const w = this.wood(x, z), k = Math.min(1, this.base(x, z)[1] / 70), c = this.calm(x, z); return c > 0 ? smooth(4, 22, this.high(w, k) * c) : 0; }
  /** How high the water of a pond stands; a river follows the land. */
  level(w) { if (w.lv !== undefined) return w.lv; const r = w.r[0], s = Math.max(2, Math.ceil(r.length / 48) * 2); let t = 0, n = 0, lo = 1e9; for (let i = 0; i < r.length; i += s) { const h = this.raw(r[i], r[i + 1])[0]; t += h; n++; lo = Math.min(lo, h); } return w.lv = (t / n - lo > 8 ? t / n - 4 : (t / n + lo) / 2) - 1.1; }
  tile(a, b) {
    const k = a * 65536 + b; let t = this.t.get(k); if (t) return t; if (this.t.size > 420) { const near = new Set(this.ring); for (const [q, o] of this.t) { if (!near.has(o)) this.t.delete(q); if (this.t.size < 300) break; } }
    const W = this.W, x0 = (a * T - M) * C, z0 = (b * T - M) * C, n = S * S, dr = new Float32Array(n).fill(D), dw = new Float32Array(n).fill(D), wa = new Array(n).fill(null), cause = new Uint8Array(n), x1 = x0 + (S - 1) * C, z1 = z0 + (S - 1) * C;
    const line = (ax, az, bx, bz, r, f) => { const i0 = Math.max(0, Math.ceil((Math.min(ax, bx) - r - x0) / C)), i1 = Math.min(S - 1, Math.floor((Math.max(ax, bx) + r - x0) / C)), j0 = Math.max(0, Math.ceil((Math.min(az, bz) - r - z0) / C)), j1 = Math.min(S - 1, Math.floor((Math.max(az, bz) + r - z0) / C)); if (i1 < i0 || j1 < j0) return; const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz || 1e-6; for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = x0 + i * C, z = z0 + j * C, q = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l)), d = Math.hypot(x - ax - dx * q, z - az - dz * q); if (d < r) f(j * S + i, d, q); } };
    // water
    const near = new Set(); for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) for (const w of W.waterAt(x0 + i * (x1 - x0) / 4, z0 + j * (z1 - z0) / 4)) if (w.x1 > x0 - 12 && w.x0 < x1 + 12 && w.z1 > z0 - 12 && w.z0 < z1 + 12) near.add(w); let wet = false;
    for (const w of near) { for (let j = 0; j < S; j++) { const z = z0 + j * C; if (z < w.z0 || z > w.z1) continue; for (let i = 0; i < S; i++) { const x = x0 + i * C; if (x > w.x0 && x < w.x1 && W.constructor.wet(w, x, z)) { dw[j * S + i] = -1; wa[j * S + i] = w; wet = true; } } } for (const r of w.r) for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) line(r[j], r[j + 1], r[i], r[i + 1], 12, (q, d) => { if (d < dw[q]) { dw[q] = d; wa[q] = w; wet = true; } }); }
    // in the mountains the land comes to the road: every point near a road asks at the road's own place, so that the road lies level from side to side
    let px = null, pz, pw; if (W.map.rel) { px = new Float32Array(n); pz = new Float32Array(n); pw = new Float32Array(n); }
    // what keeps the hills away: roads, houses, places
    const m = W.map; for (const e of W.within(x0 - 50, z0 - 50, x1 + 50, z1 + 50)) { if (px && !e.over) { const { x, z } = e; for (let i = 0; i + 1 < e.N; i++) line(x[i], z[i], x[i + 1], z[i + 1], e.w / 2 + 50, (q, d, t) => { const g = 1 / (6 + d) ** 4; px[q] += mix(x[i], x[i + 1], t) * g; pz[q] += mix(z[i], z[i + 1], t) * g; pw[q] += g; }); } if (e.br) { if (!e.over) { const { x, z } = e; for (let i = 0; i + 1 < e.N; i++) line(x[i], z[i], x[i + 1], z[i + 1], 12, (q, d) => { dr[q] = Math.min(dr[q], d); }); } continue; } const { x, z } = e, w = e.w / 2; for (let i = 0; i + 1 < e.N; i++) line(x[i], z[i], x[i + 1], z[i + 1], w + 12, (q, d) => { dr[q] = Math.min(dr[q], Math.max(0, d - w)); if (d < w + 9) cause[q] = 1; }); }
    for (const l of W.rails || []) for (let i = 0; i + 3 < l.length; i += 2) if (Math.max(l[i], l[i + 2]) > x0 && Math.min(l[i], l[i + 2]) < x1 && Math.max(l[i + 1], l[i + 3]) > z0 && Math.min(l[i + 1], l[i + 3]) < z1) line(l[i], l[i + 1], l[i + 2], l[i + 3], 13, (q, d) => { dr[q] = Math.min(dr[q], d); if (d < 11) cause[q] = 1; });
    if (W.start) for (let j = Math.max(0, Math.floor((z0 + m.hz) / m.ch)); j <= Math.min(m.nz - 1, Math.floor((z1 + m.hz) / m.ch)); j++) for (let i = Math.max(0, Math.floor((x0 + m.hx) / m.ch)); i <= Math.min(m.nx - 1, Math.floor((x1 + m.hx) / m.ch)); i++) for (let h = W.start[j * m.nx + i]; h < W.start[j * m.nx + i + 1]; h++) line(W.b.x[h], W.b.z[h], W.b.x[h], W.b.z[h], 20, (q) => { dr[q] = 0; });
    for (const p of this.keep()) if (p[0] + p[2] > x0 && p[0] - p[2] < x1 && p[1] + p[2] > z0 && p[1] - p[2] < z1) line(p[0], p[1], p[0], p[1], p[2], (q) => { dr[q] = 0; });
    const spread = (d, o) => { const s = C, g = C * 1.4142, f = (q, p, c) => { const v = Math.max(0, d[p]) + c; if (v < d[q]) { d[q] = v; if (o) o[q] = o[p]; } }; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const q = j * S + i; if (i) f(q, q - 1, s); if (j) { f(q, q - S, s); if (i) f(q, q - S - 1, g); if (i < S - 1) f(q, q - S + 1, g); } } for (let j = S - 1; j >= 0; j--) for (let i = S - 1; i >= 0; i--) { const q = j * S + i; if (i < S - 1) f(q, q + 1, s); if (j < S - 1) { f(q, q + S, s); if (i < S - 1) f(q, q + S + 1, g); if (i) f(q, q + S - 1, g); } } };
    spread(dr); if (wet) spread(dw, wa);
    const zone = this.zones().filter((q) => Math.max(q[0], q[5]) + q[3] > x0 && Math.min(q[0], q[5]) - q[3] < x1 && Math.max(q[1], q[6]) + q[3] > z0 && Math.min(q[1], q[6]) - q[3] < z1), lakes = zone.filter((q) => q.lake), K = T + 2, H = new Float32Array(K * K), A = new Float32Array(K * K), U = new Float32Array(K * K); // one row more on every side, for the slopes
    for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) {
      const q = (j + M - 1) * S + i + M - 1, x = x0 + (i + M - 1) * C, z = z0 + (j + M - 1) * C, [l0, d, lo, big] = this.raw(x, z); let l = l0; if (px && dr[q] < 50) { const g = px && pw[q] ? .85 / pw[q] : 0, f = g ? .15 : 1; l = mix(l0, this.road(x * f + (g ? px[q] * g : 0), z * f + (g ? pz[q] * g : 0)), 1 - smooth(14, 50, dr[q])); } let h = l + d * smooth(big > 20 ? 14 : 4, 124, dr[q]), w = wa[q], o = j * K + i; const e = zone.length ? this.even0(x, z, zone) : null; if (e) h = mix(h, e[1], e[0]);
      if (w) { let v = w.river ? lo - 2.6 : this.level(w); const land = h; if (w.river && lakes.length) { const g = this.even0(x, z, lakes); if (g) v = mix(v, Math.min(v, g[1] - .8), g[0]); } h = dw[q] < 0 ? v - .08 : mix(v + .08, h, smooth(6, w.river ? 112 : 84, dw[q])); if (cause[q]) h = Math.max(h, v + .7 - Math.max(0, dw[q] - 12) * .12); A[o] = v - h; U[o] = land - h; }
      H[o] = h;
    }
    if (this.shape.length) { const D = new Float32Array(K * K), G = new Float32Array(K * K); for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const q = (j + M - 1) * S + i + M - 1; D[j * K + i] = dw[q]; G[j * K + i] = dr[q]; } for (const f of this.shape) f(a, b, H, A, U, K, (a * T - 1) * C, (b * T - 1) * C, C, D, G); }
    for (const [X, Z, v, cx, cz] of this.holds || []) if (X + 130 > x0 && X - 130 < x1 && Z + 130 > z0 && Z - 130 < z1) for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const p = x0 + (i + M - 1) * C - X, r = z0 + (j + M - 1) * C - Z, g = (1 - smooth(50, 100, Math.abs(p * cx + r * cz))) * (1 - smooth(12, 34, Math.abs(p * cz - r * cx))); if (g > 0 && dw[(j + M - 1) * S + i + M - 1] > 12) H[j * K + i] = mix(H[j * K + i], v, g); }
    t = { a, b, H, A, U }; this.t.set(k, t); return t;
  }
  /** Places and other things that need level ground: [x, z, radius]. */
  keep() { return this.kp || !this.W.places ? this.kp || [] : this.kp = [...this.W.places.filter((p) => !this.W.falls?.some((f) => f.id === p.id)).map((p) => [p.x, p.z, 64]), ...this.W.hills.map((q) => [q.x, q.z, q.r + 30])]; }
  /** Level ground: [x, z, level up to, natural again from, height]. Stations, ropeways, runways and temples are straight things and would bend with the land; railway and metro lines get gentle slopes. */
  zones() {
    if (this.zn || !this.W.places) return this.zn || []; const W = this.W, Z = this.zn = [], put = (x, z, r, R) => { if (this.free(x, z) > 0) Z.push([x, z, r, R, this.road(x, z), x, z, 0]); };
    for (const q of W.hills) { put(q.x, q.z, q.r + 90, q.r + 460); if (Z.length) Z[Z.length - 1].hill = true; } for (const [x, z, r] of this.stops) put(x, z, r, r + 300); for (const p of W.places) put(p.x, p.z, 70, 300);
    for (const l of [...this.lines, ...(W.rails || []).map((r) => Array.from({ length: r.length / 2 }, (_, i) => [r[i * 2], r[i * 2 + 1]]))]) this.track(l, Z);
    // a large lake reaches into higher and lower land: its shore runs out gently instead of dropping like a pit
    // largest lake first: a small pond beside a large lake or a railway takes over the height of the land there, or its water would stand like a wall
    const size = (w) => (w.x1 - w.x0) * (w.z1 - w.z0), gap = (q, X, Y) => Math.abs(q[0] - X) < q[3] + 200 && Math.abs(q[1] - Y) < q[3] + 200; for (const w of (W.water || []).filter((w) => !w.river).sort((a, b) => size(b) - size(a))) { this.level(w); const X = (w.x0 + w.x1) / 2, Y = (w.z0 + w.z1) / 2, near = size(w) < 1e6 ? Z.filter((q) => gap(q, X, Y)) : []; w.by = near.length > 0; if (w.by) { const e = this.even0(X, Y, near); if (e) w.lv = mix(w.lv, Math.min(e[1] - .8, w.lv + 4), e[0]); } if (w.r[0].length <= 8) continue;
      const v = this.level(w) + .8, l = [...w.r[0], w.r[0][0], w.r[0][1]]; let px = l[0], pz = l[1]; for (let i = 2; i < l.length; i += 2) { const L = Math.hypot(l[i] - px, l[i + 1] - pz); if (L < 90 && i + 2 < l.length) continue; const d = Math.abs(this.raw((px + l[i]) / 2, (pz + l[i + 1]) / 2)[0] - v); if ((d > 5 || w.by) && this.free(px, pz) > 0) Z.push([px, pz, 25, Math.min(1500, Math.max(200, 25 + d * 12)), v, l[i], l[i + 1], 0]), Z[Z.length - 1].lake = true; px = l[i]; pz = l[i + 1]; } }
    // a station beside a waterfall, where the land keeps its own shape: a level yard just under it
    const S0 = this.stops.filter(([x, z]) => this.free(x, z) < 1); if (S0.length) { this.holds = []; const H = S0.map(([x, z, , cx, cz]) => [x, z, this.h(x, z), cx, cz]); this.t.clear(); this.last = null; this.holds = H; }
    return Z;
  }
  /** Waterfalls and dams keep the land they were cut into: 0 beside them, 1 far from them. */
  free(x, z) { let v = 1; for (const f of this.W.falls || []) v = Math.min(v, smooth(420, 800, Math.hypot(f.x - x, f.z - z))); for (const d of this.W.dams || []) v = Math.min(v, smooth(d.L / 2 + 420, d.L / 2 + 800, Math.hypot(d.x - x, d.z - z))); return v; }
  /** A track of its own for a metro or railway line: height every 100 m, never steeper than 3.5 %, level at stations. Half of a hill is cut away, half of a valley filled in. */
  track(l, Z) {
    const P = [], Q = 100, S = 3.5; let s = 0, n = 0; for (let i = 0; i + 1 < l.length; i++) { const [x, z] = l[i], dx = l[i + 1][0] - x, dz = l[i + 1][1] - z, L = Math.hypot(dx, dz) || 1e-3; for (; n <= s + L; n += Q) P.push([x + dx * (n - s) / L, z + dz * (n - s) / L]); s += L; } P.push(l[l.length - 1].slice(0, 2)); const N = P.length; if (N < 2) return;
    let h = P.map((p) => this.road(p[0], p[1])); const env = (g) => { const o = h.map((v) => v * g); for (let i = 1; i < N; i++) o[i] = Math.min(o[i], o[i - 1] + S); for (let i = N - 2; i >= 0; i--) o[i] = Math.min(o[i], o[i + 1] + S); return o; }, lo = env(1), hi = env(-1); h = lo.map((v, i) => (v - hi[i]) / 2);
    for (let k = 0; k < 3; k++) h = h.map((v, i) => (h[Math.max(0, i - 1)] + 2 * v + h[Math.min(N - 1, i + 1)]) / 4);
    for (const q of Z) if (q.hill || q[3] - q[2] === 300 && q[7] === 0) { let b = -1, d = q.hill ? q[3] : 60; P.forEach((p, i) => { const e = Math.hypot(p[0] - q[0], p[1] - q[1]); if (e < d) { d = e; b = i; } }); if (b >= 0) { q[4] = h[b]; if (!q.hill) for (const i of [b - 1, b + 1]) if (h[i] !== undefined) h[i] = h[b]; } }
    for (let i = 0; i + 1 < N; i++) if (this.free(P[i][0], P[i][1]) > 0) Z.push([P[i][0], P[i][1], 25, 330, h[i], P[i + 1][0], P[i + 1][1], h[i + 1] - h[i]]);
  }
  /** How far a point belongs to level ground, and its height there. */
  even0(x, z, l) {
    let w = 0, m = 0, h = 0; for (const q of l) { const dx = q[5] - q[0], dz = q[6] - q[1], L = dx * dx + dz * dz, t = L ? Math.max(0, Math.min(1, ((x - q[0]) * dx + (z - q[1]) * dz) / L)) : 0, d = Math.hypot(q[0] + dx * t - x, q[1] + dz * t - z); if (d >= q[3]) continue; const v = 1 - smooth(q[2], q[3], d), g = v * v / ((q.hill ? 1.2 : L ? 1.02 : 1.001) - v); w += g; h += g * (q[4] + q[7] * t); m = Math.max(m, v); }
    return w ? [m * this.free(x, z), h / w] : null;
  }
  /** Forgets what was worked out before all places were known. */
  fresh() { this.kp = this.zn = null; this.t.clear(); this.ring.fill(null); }
  get(k, x, z) { const u = x / C, v = z / C, i = Math.floor(u), j = Math.floor(v), a = Math.floor(i / T), b = Math.floor(j / T), t = this.last?.a === a && this.last.b === b ? this.last : this.last = this.tile(a, b), K = T + 2, o = (j - b * T + 1) * K + i - a * T + 1, h = t[k], f = u - i, g = v - j; return mix(mix(h[o], h[o + 1], f), mix(h[o + K], h[o + K + 1], f), g); }
  /** Height of the land. */
  h(x, z) { return this.get('H', x, z); }
  /** How far something at (x, z) stands above the picture's own zero: for names on the screen and for what is left out because it is out of sight. */
  up(x, z) { return this.k ? this.h(x, z) - this.y0 : 0; }
  /** How much the bank of a river or pond lies lower than the land would without it. Bridges are lifted by this. */
  dip(x, z) { return this.get('U', x, z); }
  /** Slope at a point: metres up for one metre to the east, and to the south. */
  slope(x, z) { return this.k ? [(this.h(x + 3, z) - this.h(x - 3, z)) / 6, (this.h(x, z + 3) - this.h(x, z - 3)) / 6] : [0, 0]; }
  /** Every picture: (x, z) is the player, (cx, cz) the eye. flat: inside a house or under the ground. */
  step(x, z, cx, cz, flat, all) {
    this.k = flat || this.plain ? 0 : 1; const a0 = Math.floor(x / (C * T) + .5) - 5, b0 = Math.floor(z / (C * T) + .5) - 5, h = this.h(x, z), y0 = Math.max(h, this.h(cx, cz)), P = tex.image.data; let todo = [];
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { const a = a0 + i, b = b0 + j, s = (((b % 10) + 10) % 10) * 10 + ((a % 10) + 10) % 10, o = this.ring[s]; if (!o || o.a !== a || o.b !== b) todo.push([Math.hypot(i - 4.5, j - 4.5), a, b, s]); }
    const far = Math.abs(h - this.ref) > 9; if (far) { this.ref = h; for (const t of this.ring) if (t) this.put(t, P); }
    if (todo.length) { todo.sort((p, q) => p[0] - q[0]); all ||= todo.length > 24; let n = 0; for (const [d, a, b, s] of todo) { if (!all && d > 3 && ++n > 2) break; this.put(this.ring[s] = this.tile(a, b), P); } }
    if (far || todo.length) tex.needsUpdate = true; this.y0 = this.k ? y0 : 0; LU.landO.value.set(y0 - this.ref, this.k); for (const p of this.pins) { p.o.position.y = p.y - y0; p.o.scale.setScalar(this.k || 1e-6); } return todo.length;
  }
  put(t, P) {
    const f = THREE.DataUtils.toHalfFloat, K = T + 2, lim = (v) => Math.max(-6e4, Math.min(6e4, v)); for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) { const o = (j + 1) * K + i + 1, u = (((t.a * T + i) % N) + N) % N, v = (((t.b * T + j) % N) + N) % N, p = (v * N + u) * 4, H = t.H; P[p] = f(lim(H[o] - this.ref)); P[p + 1] = f(lim(t.U[o])); P[p + 2] = 0; P[p + 3] = f(lim(t.A[o])); }
  }
}
/** How bad a road is at s metres from its start, 0 or 1: village roads have rough stretches, main roads in the districts now and then. */
export const rough = (W, e, s) => (W.map.rel && !e.br && e.k >= 2 && hash(e.id, Math.floor(s / 130)) > (e.k > 3 ? .45 : .86) ? 1 : 0);
Land.now = null;
/** What is out of sight is found with round balls on the flat map: these are lifted too. */
{ const F = THREE.Frustum.prototype, was = F.intersectsSphere, b = new THREE.Sphere(); F.intersectsSphere = function (s) { const L = Land.now; if (!L?.k || !(s.radius > 0) || s.radius > 3000) return was.call(this, s); const d = L.lift?.(s); b.center.copy(s.center); b.center.y += d ?? 0; b.radius = s.radius * 1.1 + 3; return was.call(this, b); }; }
Land.prototype.lift = function (s) { const x = s.center.x, z = s.center.z, t = this.ring[(((Math.floor(z / 256) % 10) + 10) % 10) * 10 + ((Math.floor(x / 256) % 10) + 10) % 10]; return t && t.a === Math.floor(x / 256) && t.b === Math.floor(z / 256) ? this.h(x, z) - this.y0 : 0; };

/** Cuts long triangles that lie on the ground, so that they follow it: no side longer than 16 m. */
export function supple(g, max = 16) {
  const at = Object.entries(g.attributes), A = at.map(([, a]) => ({ n: a.itemSize, v: Array.from(a.array), T: a.array.constructor, norm: a.normalized })), P = A[at.findIndex(([k]) => k === 'position')].v; let I = Array.from(g.index ? g.index.array : P.length ? Array.from({ length: P.length / 3 }, (_, i) => i) : []), any = false; const mid = new Map(), m2 = max * max;
  const long = (a, b) => { const x = P[a * 3] - P[b * 3], z = P[a * 3 + 2] - P[b * 3 + 2]; return x * x + z * z > m2; }, half = (a, b) => { const k = a < b ? a * 4194304 + b : b * 4194304 + a; let q = mid.get(k); if (q === undefined) { q = P.length / 3; for (const c of A) for (let j = 0; j < c.n; j++) c.v.push((c.v[a * c.n + j] + c.v[b * c.n + j]) / 2); mid.set(k, q); } return q; };
  for (let r = 0; r < 9; r++) { const O = []; let cut = false; for (let i = 0; i < I.length; i += 3) { const a = I[i], b = I[i + 1], c = I[i + 2], x = long(a, b), y = long(b, c), z = long(c, a), n = x + y + z; if (!n) { O.push(a, b, c); continue; } cut = any = true;
    if (n === 3) { const p = half(a, b), q = half(b, c), s = half(c, a); O.push(a, p, s, p, b, q, s, q, c, p, q, s); } else { const [u, v, w, two] = x && y ? [a, b, c, 1] : y && z ? [b, c, a, 1] : z && x ? [c, a, b, 1] : x ? [a, b, c, 0] : y ? [b, c, a, 0] : [c, a, b, 0], p = half(u, v); if (two) { const q = half(v, w); O.push(p, v, q, u, p, q, u, q, w); } else O.push(u, p, w, p, v, w); } } I = O; if (!cut) break; }
  if (!any) return g; at.forEach(([k], i) => g.setAttribute(k, new THREE.BufferAttribute(new A[i].T(A[i].v), A[i].n, A[i].norm))); g.setIndex(I); return g;
}
