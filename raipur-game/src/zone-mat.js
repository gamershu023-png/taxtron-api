// The one material of the hand-finished places: photographed surfaces, a baked shade mask, real roughness and relief.
import * as THREE from 'three';
import { FX, LITE, U, ctex, canvas, FONT } from './geo.js';

/** Index of each surface in the stacked pictures (get-zone-textures.py) and how many metres one tile covers. */
export const L = { road: 0, crack: 1, paver: 2, plaster: 3, worn: 4, concrete: 5, shutter: 6, dirt: 7, grass: 8, tin: 9, brick: 10, paint: 11, glass: 12 };
export const SIZE = [4, 3.6, 1.5, 2.6, 3.4, 2.5, 1.9, 3, 2.2, 1.1, 1.7, 1, 1];

/** Vertices of one mesh. A corner has a place, a normal, a tint with "glow" as fourth number, and u, v, surface. */
export class Mesher {
  constructor() { this.p = []; this.n = []; this.c = []; this.f = []; this.i = []; }
  v(x, y, z, nx, ny, nz, c, u, v, s, g = 0) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(c[0], c[1], c[2], g); this.f.push(u, v, s); return this.p.length / 3 - 1; }
  /** Four corners, counter-clockwise seen from outside. uv: [u0, v0, u1, v1] in metres, or null to measure them. */
  quad(a, b, c, d, s, col, glow = 0, uv = null) {
    let ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz); if (l < 1e-7) return; nx /= l; ny /= l; nz /= l;
    const k = SIZE[s], [u0, v0, u1, v1] = uv || [0, 0, Math.hypot(ux, uy, uz), Math.hypot(vx, vy, vz)], A = this.v(...a, nx, ny, nz, col, u0 / k, v0 / k, s, glow); this.v(...b, nx, ny, nz, col, u1 / k, v0 / k, s, glow); this.v(...c, nx, ny, nz, col, u1 / k, v1 / k, s, glow); this.v(...d, nx, ny, nz, col, u0 / k, v1 / k, s, glow);
    this.i.push(A, A + 1, A + 2, A, A + 2, A + 3);
  }
  /** Seen from both sides. */
  sheet(a, b, c, d, s, col, glow = 0) { this.quad(a, b, c, d, s, col, glow); this.quad(b, a, d, c, s, col, glow); }
  /** Box standing on y, turned by a. */
  box(x, y, z, w, h, d, s, col, a = 0, glow = 0, under = false) {
    const C = Math.cos(a), S = Math.sin(a), q = (u, v, e) => [x + u * C + v * S, y + e, z - u * S + v * C], X = w / 2, Z = d / 2, y1 = h;
    this.quad(q(-X, Z, 0), q(X, Z, 0), q(X, Z, y1), q(-X, Z, y1), s, col, glow); this.quad(q(X, -Z, 0), q(-X, -Z, 0), q(-X, -Z, y1), q(X, -Z, y1), s, col, glow);
    this.quad(q(X, Z, 0), q(X, -Z, 0), q(X, -Z, y1), q(X, Z, y1), s, col, glow); this.quad(q(-X, -Z, 0), q(-X, Z, 0), q(-X, Z, y1), q(-X, -Z, y1), s, col, glow);
    this.quad(q(-X, Z, y1), q(X, Z, y1), q(X, -Z, y1), q(-X, -Z, y1), s, col, glow); if (under) this.quad(q(-X, -Z, 0), q(X, -Z, 0), q(X, Z, 0), q(-X, Z, 0), s, col, glow);
  }
  /** A round body from rings [radius, height], smooth. */
  lathe(x, y, z, prof, seg, s, col, glow = 0) {
    const k = SIZE[s]; for (let j = 0; j + 1 < prof.length; j++) { const [r0, h0] = prof[j], [r1, h1] = prof[j + 1], dy = h1 - h0, dr = r0 - r1, l = Math.hypot(dy, dr) || 1, b = this.p.length / 3; for (let i = 0; i <= seg; i++) { const a = i / seg * 6.28319, sa = Math.sin(a), ca = Math.cos(a), u = i / seg * Math.max(1, Math.round(6.28 * Math.max(r0, r1) / k)); this.v(x + sa * r0, y + h0, z + ca * r0, sa * dy / l, dr / l, ca * dy / l, col, u, h0 / k, s, glow); this.v(x + sa * r1, y + h1, z + ca * r1, sa * dy / l, dr / l, ca * dy / l, col, u, (h0 + l) / k, s, glow); } for (let i = 0; i < seg; i++) { const q = b + i * 2; this.i.push(q, q + 2, q + 3, q, q + 3, q + 1); } }
  }
  /** A pipe from a to b. */
  pipe(a, b, r, s, col, seg = 5, r2 = r) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d); if (l < .01) return; const t = d.map((v) => v / l), up = Math.abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0]; let e = [up[1] * t[2] - up[2] * t[1], up[2] * t[0] - up[0] * t[2], up[0] * t[1] - up[1] * t[0]]; const el = Math.hypot(...e); e = e.map((v) => v / el); const f = [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]], o = this.p.length / 3;
    for (let i = 0; i <= seg; i++) { const w = i / seg * 6.28319, c = Math.cos(w), q = Math.sin(w), n = [0, 1, 2].map((k) => e[k] * c + f[k] * q); this.v(a[0] + n[0] * r, a[1] + n[1] * r, a[2] + n[2] * r, ...n, col, i / seg, 0, s); this.v(b[0] + n[0] * r2, b[1] + n[1] * r2, b[2] + n[2] * r2, ...n, col, i / seg, l / SIZE[s], s); }
    for (let i = 0; i < seg; i++) { const q = o + i * 2; this.i.push(q, q + 2, q + 3, q, q + 3, q + 1); }
  }
  geo() {
    const g = new THREE.BufferGeometry(), n = this.p.length / 3, N = new Int8Array(n * 4), C = new Uint8Array(n * 4); for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { if (k < 3) N[i * 4 + k] = Math.round(this.n[i * 3 + k] * 127); const c = this.c[i * 4 + k]; C[i * 4 + k] = Math.min(255, Math.round((k < 3 ? Math.sqrt(Math.max(0, c)) : c) * 255)); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('tint', new THREE.BufferAttribute(C, 4, true)); g.setAttribute('fuv', new THREE.Float32BufferAttribute(this.f, 3)); g.setIndex(this.i); g.computeBoundingSphere(); return g;
  }
}

const load = (url) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
/** A picture of squares, one under the other, as an array texture. */
function stack(img, srgb) {
  const s = img.width, n = img.height / s, x = canvas(s, img.height, (c) => c.drawImage(img, 0, 0)).getContext('2d'), t = new THREE.DataArrayTexture(new Uint8Array(x.getImageData(0, 0, s, img.height).data.buffer), s, s, n);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = LITE.v ? 2 : 8; t.needsUpdate = true; return t;
}
export async function surfaces(base, v) {
  const [a, r] = await Promise.all([load(`${base}zone/${LITE.v ? 'albedo-s' : 'albedo'}.webp${v}`), LITE.v ? null : load(`${base}zone/relief.webp${v}`)]); return { albedo: stack(a, true), relief: r && stack(r, false) };
}

const NOISE = `float zh(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.); }
float zn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(zh(i), zh(i+vec2(1,0)), f.x), mix(zh(i+vec2(0,1)), zh(i+vec2(1,1)), f.x), f.y); }`;

/** Colour of a spot. Leaves: al colour, ro roughness, bump strength of the relief, ao shade where things meet, gl glow. */
const SURFACE = `
float la = floor(vF.z + .5); vec2 rel = vW.xz - zC.xy; float rimD = zC.z - length(rel);
if (rimD < 3. && la < 8.5 && vW.y < .5 && zn(vW.xz * 3.1) * 2.6 + zh(floor(vW.xz * 60.)) * .4 > rimD) discard;
float flatUp = step(.7, vNw.y), low = step(vW.y, .6), ao = 1., ro = .85, bump = 1., gl = vT.a, puddle = 0.; vec3 al, rl = vec3(.5, .5, .8);
vec3 tint = vT.rgb * vT.rgb, mk = flatUp * low > .5 ? texture2D(zM, rel / zC.w * .5 + .5).rgb : vec3(0.); float big = zn(vW.xz * .13), mid = zn(vW.xz * .9);
if (la > 11.5) { al = vec3(.012, .016, .02); ro = .07; bump = 0.; }
else { al = texture(zA, vec3(vF.xy, la)).rgb;
#ifdef FINE
  rl = texture(zR, vec3(vF.xy, la)).rgb; ro = rl.b;
#endif
}
if (la < 1.5) { // asphalt: two sizes of the picture so that it never repeats, cracked stretches, repaired squares, polished wheel tracks, dust at the edges
#ifdef FINE
  vec2 r2 = mat2(.8, .6, -.6, .8) * vF.xy * .61; float sw = smoothstep(.38, .62, big); al = mix(al, texture(zA, vec3(r2, 0.)).rgb, sw); float ck = smoothstep(.5, .62, zn(vW.xz * .085 + 31.)); al = mix(al, texture(zA, vec3(vW.xz / 3.6, 1.)).rgb * 1.05, ck); rl = mix(rl, texture(zR, vec3(vW.xz / 3.6, 1.)).rgb, ck);
  float gr = zh(floor(vW.xz * 150.)); al *= mix(1., .8 + .4 * gr, 1. - smoothstep(3., 13., length(vViewPosition)));
#endif
  vec2 pc = floor(vW.xz / 6.3), pf = fract(vW.xz / 6.3); float ph = zh(pc + 5.), pw = .16 + .2 * zh(pc + 9.); float pt = step(.8, ph) * step(abs(pf.x - .5), pw) * step(abs(pf.y - .5), pw * .8); al *= mix(1., .66, pt); 
  al *= 1.3 + .4 * big; al = mix(al, al * 1.22 + .012, mk.b * .6); al *= 1. - .3 * smoothstep(.62, .85, zn(vW.xz * .55 + 7.)) * (1. - mk.g);
  float du = clamp(mk.g * 1.05 + smoothstep(.66, .9, mid * .5 + big * .5) * .35, 0., 1.); al = mix(al, vec3(.30, .225, .15) * (.8 + .4 * mid), du * .8); ro = mix(clamp(ro + .12 - .2 * mk.b, .35, 1.), 1., du * .7); bump = .9 - pt * .5;
  puddle = smoothstep(.55, .7, zn(vW.xz * .31) * .6 + zn(vW.xz * 1.1) * .25 + mk.g * .2);
} else if (la > 6.5 && la < 8.5) { // open ground: soil with dry grass; green squares carry their own tint
  float g = smoothstep(.45, .7, big * .5 + mid * .35 + zn(vW.xz * 3.7) * .2); if (la < 7.5) al = mix(al * (.75 + .5 * mid), texture(zA, vec3(vW.xz / 2.2, 8.)).rgb * vec3(1.15, 1.05, .8), g * .62); else al = mix(al, texture(zA, vec3(vW.xz / 3., 7.)).rgb, (1. - g) * .3); ro = 1.;
}
al *= tint;
if (flatUp > .5) { if (la > 1.5) { al *= .8 + .38 * zn(vW.xz * .62 + 3.); if (low > .5) { al = mix(al, vec3(.33, .25, .17), clamp(mk.g * .5 + smoothstep(.6, .85, mid) * .3, 0., .6) * step(1.5, la) * step(la, 6.5)); } else if (la > 4.5 && la < 5.5) al *= mix(1., .72, smoothstep(.35, .85, zn(vW.xz * .8) * .6 + mid * .4)); } ao = 1. - .62 * mk.r; }
else if (abs(vNw.y) < .4 && la > 2.5 && la < 11.5) { // walls: rain streaks from the top, damp and splashed dust at the foot
  float h = vW.x + vW.z; if (la < 3.5) { float pe = zn(vec2(h * .42, vW.y * .5) + 11.) * .55 + zn(vec2(h * 1.7, vW.y * 1.4)) * .3 + .22 * exp(-max(0., vW.y - .3) * .8); pe = smoothstep(.62, .68, pe); al = mix(al, texture(zA, vec3(vF.xy * .76, 4.)).rgb * mix(vec3(1.), tint, .5), pe); }
  float st = zn(vec2(h * 2.1, vW.y * .16)) * .6 + zn(vec2(h * 6.3, vW.y * .3)) * .4; al *= mix(vec3(1.), vec3(.58, .55, .5), smoothstep(.52, .86, st) * .62); al *= .9 + .2 * zn(vec2(h * .35, vW.y * .5));
  float fo = 1. - smoothstep(.1, .5 + .9 * zn(vec2(h * .9, 2.)), vW.y - .1); al = mix(al, vec3(.27, .2, .14), fo * .5); ao = 1. - .4 * exp(-max(0., vW.y - .15) * 2.6);
}
al *= mix(1., .55, zW * step(la, 11.5) * flatUp) * mix(1., .8, zW); ro = mix(ro, .3, zW * flatUp * .75); ro = mix(ro, .05, puddle * zW); bump *= 1. - puddle * zW;
diffuseColor.rgb = al * ao; diffuseColor.a = 1.;`;
const RELIEF = `
#ifdef FINE
if (bump > 0. && la < 10.5) { vec3 e1 = dFdx(-vViewPosition), e2 = dFdy(-vViewPosition); vec2 t1 = dFdx(vF.xy), t2 = dFdy(vF.xy); vec3 pB = cross(e2, normal), pC = cross(normal, e1), T = pB * t1.x + pC * t2.x, B = pB * t1.y + pC * t2.y; float dt = max(dot(T, T), dot(B, B)); if (dt > 0.) { vec2 m = (rl.rg * 2. - 1.) * bump * (1. - smoothstep(30., 80., length(vViewPosition))); normal = normalize(T * m.x * inversesqrt(dt) + B * m.y * inversesqrt(dt) + normal * sqrt(max(.1, 1. - dot(m, m)))); } }
#endif`;
/** Behind a pane: a dark room whose far wall and curtain shift with the view, lit in the evening. In front: the sky. */
const PANE = `
if (la > 11.5) { vec3 V = normalize(cameraPosition - vW), N = normalize(vNw), T = normalize(vec3(N.z, 0., -N.x)); float id = zh(floor(vT.rg * 255.) + 3.), nv = max(dot(N, V), .08); vec2 pr = vec2(dot(V, T), V.y) / nv, q = vF.xy - pr * vec2(-.35, .35); vec2 c = vF.xy - pr * vec2(-.06, .06);
  vec3 room = mix(vec3(.05, .042, .035), vec3(.11, .1, .085), smoothstep(0., 1.6, q.y)) * (.7 + .5 * step(.5, fract(q.x * .7 + id))); float cu = step(fract(c.x * .83 + id), .12 + .4 * id) * step(.25, id); room = mix(room, (vec3(.32, .2, .14) + .2 * cos(6.28 * (id * 3. + vec3(0., .33, .6)))) * (.6 + .4 * sin(c.x * 46.)), cu); float on = step(.4, id) * zNt;
  totalEmissiveRadiance += room * (1. - .75 * zNt) * .5 + room * on * vec3(1., .74, .42) * 9.; }
totalEmissiveRadiance += al * gl * (zNt * 3.4 + .22);`;

/** Standard lighting (roughness, relief, mirrored sky) on the middle level and above, plain lighting on phones. */
export function zoneMat(S, mask, uni, shine) {
  const m = shine ? new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }) : new THREE.MeshLambertMaterial(), fine = shine && S.relief; m.customProgramCacheKey = () => `zone${fine ? 1 : 0}${FX.v}`;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { zA: { value: S.albedo }, zR: { value: S.relief }, zM: { value: mask }, zC: uni, zNt: U.night, zW: U.wet });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 fuv; attribute vec4 tint; varying vec3 vF, vW, vNw; varying vec4 vT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvF = fuv; vT = tint; vW = (modelMatrix * vec4(position, 1.)).xyz; vNw = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${fine ? '#define FINE\n' : ''}uniform highp sampler2DArray zA; uniform highp sampler2DArray zR; uniform sampler2D zM; uniform highp vec4 zC; uniform float zNt, zW; varying highp vec3 vF, vW; varying vec3 vNw; varying vec4 vT;\n${NOISE}`)
      .replace('#include <map_fragment>', SURFACE).replace('#include <normal_fragment_maps>', RELIEF).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = ro;').replace('#include <emissivemap_fragment>', PANE)
      .replace('#include <lights_fragment_maps>', '#ifdef RE_IndirectDiffuse\nvec3 soft = irradiance;\n#endif\n#include <lights_fragment_maps>\n#ifdef RE_IndirectDiffuse\nirradiance = soft;\n#endif\n#ifdef RE_IndirectSpecular\nradiance *= ao;\n#endif'); // the sky's soft light already comes from shade.js
  }; return m;
}

/** Shop signs. Every name is made up: it says what is sold there, in Chhattisgarhi, with English below. [name, English, ground, letters, shelf] */
export const SIGNS = [
  ['संगवारी किराना', 'KIRANA & GENERAL STORE', '#b3261e', '#fff3d6', 0], ['दवई दुकान', 'MEDICINES 8 AM TO 10 PM', '#f4f5f0', '#0b7a3f', 1], ['बुधारू चाहा', 'TEA, SAMOSA, BHAJIYA', '#e0a21c', '#5a1708', 0], ['मीठ मया बेकरी', 'CAKES & BAKERY', '#5b2340', '#ffe3ee', 3],
  ['थाली घर', 'PURE VEG THALI', '#1f6a3a', '#fff6c9', 3], ['काफी अड्डा', 'COFFEE & SNACKS', '#3a2418', '#f3d9b0', 3], ['फटफटी मरम्मत', 'TWO WHEELER REPAIR', '#16386b', '#ffe05a', 2], ['मोबाइल मरम्मत', 'MOBILE & RECHARGE', '#0f6f86', '#ffffff', 2],
  ['कापी किताब', 'BOOKS, STATIONERY, XEROX', '#f0c419', '#1b2a6b', 1], ['केश सैलून', 'GENTS SALON', '#151517', '#e9c46a', 2], ['दर्जी दुकान', 'LADIES & GENTS TAILOR', '#7d1f56', '#ffe9f4', 2], ['लुगरा घर', 'SAREE CENTRE', '#a01538', '#ffd98a', 2],
  ['पनही दुकान', 'FOOTWEAR', '#e6e1d4', '#a32014', 1], ['बिजली सामान', 'ELECTRICALS & FANS', '#23408f', '#ffe05a', 1], ['लोहा लक्कड़', 'HARDWARE & PAINTS', '#d2571b', '#fff6e0', 1], ['चश्मा घर', 'OPTICIANS', '#e9eef2', '#1b4a8a', 1],
  ['जर जमीन', 'PROPERTY & RENT', '#2e5d34', '#ffffff', 1], ['साग भाजी', 'FRESH VEGETABLES', '#3c7a26', '#fff3b0', 0], ['कसरत घर', 'GYM, FIRST FLOOR', '#1a1a1c', '#ff5a36', 1], ['पढ़ई ठिहा', 'COMPUTER CLASSES', '#f7f7f2', '#8a1c7a', 1],
];
/** All lettering and four shelf pictures on one sheet. Returns the texture and where row i lies: [u0, v0, u1, v1]. */
export function signSheet(extra) {
  const S = LITE.v ? 1024 : 2048, all = [...SIGNS, ...extra], k = S / 2048, W = 1024, H = 128, t = ctex(canvas(S, S, (x) => {
    x.scale(k, k); x.fillStyle = '#ddd'; x.fillRect(0, 0, 2048, 2048); x.textAlign = 'center'; x.textBaseline = 'middle';
    all.forEach(([hi, en, bg, fg], i) => { const X = i % 2 * W, Y = (i >> 1) * H; x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip(); const g = x.createLinearGradient(0, Y, 0, Y + H); g.addColorStop(0, bg); g.addColorStop(1, bg); x.fillStyle = g; x.fillRect(X, Y, W, H); x.fillStyle = 'rgba(0,0,0,.13)'; x.fillRect(X, Y + H - 14, W, 14); x.strokeStyle = fg; x.globalAlpha = .55; x.lineWidth = 4; x.strokeRect(X + 9, Y + 9, W - 18, H - 18); x.globalAlpha = 1; x.fillStyle = fg; let s = 74; do { x.font = `700 ${s--}px ${FONT}`; } while (x.measureText(hi).width > 520); x.fillText(hi, X + (en ? 290 : 512), Y + 70); if (en) { s = 40; do { x.font = `700 ${s--}px ${FONT}`; } while (x.measureText(en).width > 400); x.fillText(en, X + 780, Y + 68); }
      for (let n = 0; n < 26; n++) { const a = (n * 137 + i * 61) % W, b = (n * 53) % H; x.fillStyle = `rgba(70,50,30,${.03 + (n % 5) * .014})`; x.fillRect(X + a, Y + b, 3 + n % 7, H); } x.restore(); });
    const P = [['#c8402f', '#e0a21c', '#2f6fae', '#efe6d0', '#3f8f5f', '#d9682c'], ['#f2f2ee', '#8fc0dc', '#f3d9b0', '#e9e4da', '#c9d8c0', '#d9482b'], ['#2b2b30', '#8a2c4a', '#2f6fae', '#c9a24a', '#5a3a6a', '#d8d4cc'], ['#e8b53a', '#c9742a', '#efe0c0', '#8a4a2a', '#f0a52a', '#d9d2c4']];
    P.forEach((c, i) => { const X = i * 512, Y = 1536; x.fillStyle = '#6d6257'; x.fillRect(X, Y, 512, 512); for (let r = 0; r < 6; r++) { const y = Y + 10 + r * 84; x.fillStyle = '#3a332c'; x.fillRect(X, y, 512, 74); let u = X + 6, n = r * 7 + i; while (u < X + 500) { const w = 14 + (n * 37 % 23), h = 34 + (n * 53 % 32); x.fillStyle = c[n * 5 % 6]; x.fillRect(u, y + 74 - h, w, h); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(u + 2, y + 78 - h, 3, h - 10); x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(u + w - 3, y + 74 - h, 3, h); x.fillRect(u + 3, y + 74 - h * .6, w - 6, 5); u += w + 1 + (n % 5 === 0 ? 7 : 0); n++; } x.fillStyle = '#b8aa94'; x.fillRect(X, y + 74, 512, 10); } });
  })); t.anisotropy = LITE.v ? 2 : 8; const e = .002;
  return { t, at: (i) => [(i % 2) / 2 + e, 1 - ((i >> 1) + 1) / 16 + e, (i % 2 + 1) / 2 - e, 1 - (i >> 1) / 16 - e], shelf: (i) => [i / 4 + e, e, (i + 1) / 4 - e, .25 - e], n: all.length };
}
