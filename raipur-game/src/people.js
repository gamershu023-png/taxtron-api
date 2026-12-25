// How bodies move: the walk, standing gestures, dogs and cows, and the jointed rider on bikes, cycles, the auto and the jeep.
import * as THREE from 'three';
import { MB, U, rgb, paintOnly } from './geo.js';

const DK = rgb('#17181b'), WH = rgb('#ffffff'), SK = rgb('#8a5a3c'), HAIR = rgb('#15100d'), RIM = rgb('#b9bdc0');

// `limb` holds the side (+1 or -1) and the height of the hip or shoulder; 0, 0 is the trunk.
// Knees fold only while the leg swings forward, and the trunk sinks as the legs spread, so the feet stay on the ground.
/** Head from the chin (y) up, facing +z: face, ears, eyes, nose, lips. hair: 0 none (helmet), 1 short, 2 pulled back. */
export function headOn(m, y, hair = 1, o = {}) {
  const N = o.seg || 12, z = o.z || .012, x = o.x || 0, R = [[0, .03, .034, .036], [.012, .046, .05, .03], [.04, .064, .074, .018], [.08, .076, .092, .006], [.12, .083, .1, 0], [.17, .087, .104, -.004], [.215, .083, .099, -.008], [.25, .067, .08, -.012], [.275, .04, .048, -.014], [.285, .004, .004, -.014]].map(([h, a, b, c]) => [y + h, a, b, x, z + c]); m.tube(R.map((r) => [...r, SK]), N);
  const B = (dx, h, dz, w, t, d, c, tx = 1, tz = 1) => m.box(x + dx, y + h, z + dz, w, t, d, c, 0, tx, tz), LIP = rgb('#6d3528'), W = rgb('#e9e4dc');
  B(0, .082, .1, .03, .05, .034, SK, .45, .2); B(0, .05, .087, .042, .012, .014, LIP, .9, .8); for (const s of [-1, 1]) { B(s * .034, .13, .089, .024, .011, .012, W); B(s * .034, .13, .0915, .011, .011, .012, DK); B(s * .035, .15, .09, .034, .007, .012, HAIR); m.ball(x + s * .088, y + .115, z - .01, .012, .028, .018, SK, SK, 6, 4); }
  if (o.mo) B(0, .063, .09, .056, .011, .016, HAIR, .8, .8);
  if (hair) m.tube(R.slice(hair > 1 ? 3 : 4).map((r) => [r[0] + (r[0] > y + .2 ? .013 : 0), r[1] + .011, r[2] + .012, x, r[4], HAIR]), N, (a, j) => (Math.cos(a) > (hair > 1 ? .1 : .3) && j < (hair > 1 ? 3 : 2) ? .84 : 1)); if (hair > 1) m.ball(x, y + .13, z - .125, .045, .045, .035, HAIR, HAIR, 8, 6);
}
/** Trunk with y = 0 at the hip line .9 m up: shoulders, chest, waist. hem: how far the shirt hangs below. */
export function trunkOn(m, y, col, o = {}) {
  const w = o.she ? .92 : 1, h = o.hem || .06, x = o.x || 0, z = o.z || 0, R = [[-h, .17 + h * .15, .122 + h * .1], [-h * .4, .162 + h * .08, .116 + h * .05], [.08, .146, .104], [.2, .156, .108], [.32, .178 * w, .116], [.41, .192 * w, .106], [.455, .176 * w, .09], [.492, .11, .07], [.52, .058, .056]]; m.tube(R.map(([a, b, c]) => [y + a, b, c, x, z, col]), o.seg || 12, o.fold ? (a, j) => 1 + (j < 2 ? .05 * Math.cos(a * 6) : 0) : null); m.cyl(x, y + .48, z, .05, .09, SK, 8);
}
const HEAD = (inst) => `attribute vec2 limb; uniform float time; ${inst ? 'attribute vec3 act;' : 'uniform vec3 act;'}
mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
void walk(inout vec3 p, inout vec3 n, bool nrm) {
  float ph = act.x, am = act.y, pose = act.z, y0 = p.y, run = max(0., am - 1.);
  if (limb.y > 0.) {
    bool leg = limb.y < 1.; float q = ph + (limb.x < 0. ? 3.1416 : 0.), hip = .5 * sin(q) * am, knee = 0., j = leg ? .47 : 1.1;
    if (leg) knee = (.08 + .85 * max(0., cos(q))) * min(am, 1.4);
    else { hip *= .85; knee = -(.18 + .12 * am + run * 2.2 + .25 * am * max(0., sin(q)));
      if (pose > 2.5 || pose > .5 && limb.x > 0.) { if (pose > 3.5) { hip = 2.15 + .55 * sin(ph); knee = -.55; } else if (pose > 2.5) { hip = .62 + .06 * sin(time * 1.3 + ph); knee = -.75; } else if (pose < 1.5) { float g = sin(time * 1.1 + ph) * .5 + .5; hip = .15 + .5 * g; knee = -(.5 + g * (1. + .35 * sin(time * 5. + ph))); } else { hip = 2.75; knee = -.25; } } }
    vec2 v = p.zy, m = n.zy; if (y0 < j - .001) { v -= vec2(0., j); v = turn(-knee) * v; m = turn(-knee) * m; v += vec2(0., j); }
    v -= vec2(0., limb.y); v = turn(hip) * v; m = turn(hip) * m; v += vec2(0., limb.y); p.zy = v; n.zy = m;
    if (pose > 1.5 && pose < 2.5 && limb.x > 0. && !leg) p.x += sin(time * 7.) * .16 * max(0., p.y - 1.5);
  } else if (y0 < .8) { p.z += sin(ph) * .09 * (.95 - y0) * am; p.x += cos(ph) * .03 * (.95 - y0) * am; }
  float up = smoothstep(.8, 1.35, p.y); if (limb.y < .01 || limb.y > 1.) { p.xz = turn(sin(ph) * .13 * am * up) * p.xz; p.z += (p.y - .86) * (.03 * am + run * .3) * step(.86, p.y); }
  if (pose > .5) { float w = sin(time * .8 + ph * 3.) * .02; p.x += w * p.y; if (y0 > 1.4 && limb.y < .01) p.xz = turn(sin(time * .6 + ph) * .35) * p.xz; }
  p.y -= .86 * (1. - cos(.5 * sin(ph) * am)) - run * .12 * abs(cos(ph)); p.x += cos(ph) * .02 * min(am, 1.);
}`;
const DOG = `attribute vec2 limb; attribute vec3 act; uniform float time; void walk(inout vec3 p, inout vec3 n, bool nrm) { if (limb.y > 0.) { float a = sin(act.x + (limb.x < 0. ? 3.1416 : 0.)) * .6 * min(act.y, 1.); float d = limb.y - p.y; p.z += d * sin(a); p.y = limb.y - d * cos(a); } else { float t = max(0., -p.z - .3); p.x += sin(time * 11.) * t * .5; p.y += abs(cos(act.x)) * .025 * min(act.y, 1.); if (p.z > .3) p.y += sin(time * 1.7 + act.x * .3) * .03; } }`;
/** Material for people (`inst` for crowds) and dogs, with a matching one for their shadows. */
export function bodyMat(inst, dog) {
  const u = { act: { value: new THREE.Vector3() }, time: U.time }, head = dog ? DOG : HEAD(inst);
  const patch = (m, lit) => { m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = head + '\n' + s.vertexShader.replace('#include <beginnormal_vertex>', lit ? '#include <beginnormal_vertex>\n{ vec3 q = position; walk(q, objectNormal, true); }' : '#include <beginnormal_vertex>').replace('#include <begin_vertex>', 'vec3 transformed = position; { vec3 q = vec3(0., 1., 0.); walk(transformed, q, false); }'); }; m.customProgramCacheKey = () => `body${inst ? 1 : 0}${dog ? 1 : 0}${lit ? 1 : 0}`; return m; };
  return { m: paintOnly(patch(new THREE.MeshLambertMaterial({ vertexColors: true }), true), { mix: inst && !dog }), depth: patch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), false), u };
}
/** Cows nod, chew and swing the tail. */
export function cowMat() {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true }); m.onBeforeCompile = (s) => { s.uniforms.time = U.time; s.vertexShader = 'uniform float time;\n' + s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position; { float k = instanceMatrix[3].x * .7 + instanceMatrix[3].z, h = smoothstep(.62, 1.15, position.z), t = step(position.z, -.94) * step(position.x * position.x, .003);
    transformed.y += h * (sin(time * .7 + k) * .1 - .05 + sin(time * 5. + k) * .008); transformed.x += h * sin(time * .45 + k) * .12; transformed.x += t * sin(time * 2.6 + k) * .32 * max(0., 1.3 - position.y); }`); }; return paintOnly(m);
}
/** Bullocks in front of a cart: the legs swing with act.x, act.y says how much, act.z sets the tails apart. */
export function cartMat() {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true }); m.onBeforeCompile = (s) => { s.uniforms.time = U.time; s.vertexShader = 'attribute vec2 limb; attribute vec3 act; uniform float time;\n' + s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position; if (limb.y > 0.) { float a = sin(act.x + (limb.x < 0. ? 3.1416 : 0.)) * .42 * act.y, d = limb.y - position.y; transformed.z += d * sin(a); transformed.y = limb.y - d * cos(a); } else if (position.z > 1.8) transformed.y += smoothstep(1.8, 2.3, position.z) * (sin(act.x * 2.) * .035 * act.y + sin(time * .8 + act.z) * .03);`); }; m.customProgramCacheKey = () => 'cart'; return paintOnly(m);
}
export function dogGeo() {
  const m = new MB(false, true), s = (w, a, b) => [[w * .5, a], [w, a + (b - a) * .35], [w, a + (b - a) * .7], [w * .45, b]];
  m.loft([[.3, s(.09, .34, .6)], [.12, s(.115, .3, .6)], [-.2, s(.09, .36, .58)], [-.34, s(.06, .42, .56)]], WH); m.loft([[.5, s(.075, .56, .76)], [.4, s(.085, .52, .78)], [.24, s(.07, .42, .64)]], WH); m.box(0, .57, .55, .075, .08, .16, WH); m.box(0, .62, .635, .04, .035, .03, DK);
  for (const k of [-1, 1]) { m.box(k * .06, .74, .4, .045, .1, .03, WH, 0, .3, 1); m.box(k * .045, .68, .497, .02, .02, .02, DK); } m.quad([-.02, .54, -.32], [.02, .54, -.32], [.012, .78, -.52], [-.012, .78, -.52], WH); m.quad([.02, .54, -.32], [-.02, .54, -.32], [-.012, .78, -.52], [.012, .78, -.52], WH);
  for (const [x, z, w] of [[.07, .2, 1], [-.07, .2, -1], [.06, -.25, -1], [-.06, -.25, 1]]) { m.lw = [w, .4]; m.cyl(x, 0, z, .022, .42, WH, 5, 'y', .042); }
  return m.geo();
}

// ---------- the jointed rider ----------
const UP = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3(), D = new THREE.Vector3(), K = new THREE.Vector3(), V = new THREE.Vector3();
const seg = (len, r1, r2, col, end) => { const m = new MB(); m.tube([[0, r1 * .9, r1 * .9], [len * .3, r1, r1 * 1.04], [len * .7, (r1 + r2) / 2, (r1 + r2) / 2], [len, r2, r2]].map((q) => [...q, 0, 0, col]), 9); m.ball(0, 0, 0, r1, r1, r1, col, col, 7, 4); if (end) end(m, len); return m.geo(); };
const hand = (m, l) => m.ball(0, l + .02, 0, .045, .055, .045, SK, SK, 6, 4), shoe = (m, l) => { m.ball(0, l + .01, .05, .05, .045, .13, DK, DK, 8, 6); m.ball(0, l - .02, -.02, .046, .05, .055, DK, DK, 8, 5); };
/** Where each vehicle's rider sits. Offsets are metres from the middle of the vehicle, at road height. x is to the left. */
export const SEAT = {
  bike: { hip: [0, .9, -.3], lean: .3, bar: [0, 1.04, .46], grip: [.31, .0, -.06], peg: [.17, .36, -.12], ground: 1, helmet: 1 },
  cycle: { hip: [0, .98, -.34], lean: .34, bar: [0, 1.02, .42], grip: [.24, .0, -.1], crank: [.12, .32, .02, .16], ground: 1 },
  auto: { hip: [0, .78, .14], lean: .12, bar: [0, 1.0, .66], grip: [.26, .0, -.06], peg: [.16, .4, .52] },
  erick: { hip: [0, .84, .18], lean: .1, bar: [0, 1.14, .8], grip: [.24, .0, -.06], peg: [.15, .46, .66] },
  tractor: { hip: [0, 1.14, -.66], lean: .08, wheel: [0, 1.36, -.04, .2], peg: [.36, .54, .02] },
  jeep: { hip: [-.36, .72, -.22], lean: -.06, wheel: [-.36, 1.06, .32, .17], peg: [.12, .42, .52] },
};
export const HERO = { m: '#d9482b', f: '#c21f7a' };
export class Rider {
  constructor(t, mat, shadow, hero = 'm') {
    const S = this.s = SEAT[t]; this.g = new THREE.Group(); this.t = 0; this.crank = 0; this.stand = 0; this.ax = 0; const M = (g) => { const o = new THREE.Mesh(g, mat); o.castShadow = shadow; return o; }, she = hero === 'f', shirt = rgb(HERO[hero]), pants = rgb(she ? '#f2c14e' : '#29405e');
    { const m = new MB(); trunkOn(m, 0, shirt, { she, hem: she ? .12 : .06 }); m.tube([[-.1, .13, .1, 0, 0, pants], [.02, .145, .102, 0, 0, pants]], 12); if (she) { m.cyl(0, .16, -.17, .02, .46, HAIR, 6, 'y', .04); m.ball(0, .14, -.17, .032, .05, .032, pants, pants, 6, 4); for (const s of [-1, 1]) m.box(s * .1, .12, .115, .08, .38, .03, pants, 0, .8, .6); } this.torso = M(m.geo()); }
    { const m = new MB(), H = rgb('#e8b53a'); headOn(m, .0, S.helmet ? 0 : she ? 2 : 1); if (S.helmet) { m.tube([[.05, .118, .132], [.1, .128, .145], [.17, .134, .152], [.23, .122, .138], [.28, .085, .098], [.305, .04, .046], [.312, .004, .004]].map(([a, b, c]) => [a, b, c, 0, -.008, H]), 14, (a, j) => (j < 2 && Math.cos(a) > .45 ? .7 : 1)); m.tube([[.168, .137, .156], [.186, .137, .156]].map(([a, b, c]) => [a, b, c, 0, -.008, DK]), 14); m.box(0, .19, .14, .2, .014, .07, DK, 0, .8, .8); } this.head = M(m.geo()); this.head.position.y = .57; this.torso.add(this.head); }
    this.torso.rotation.order = this.head.rotation.order = 'YXZ'; this.g.add(this.torso); const ua = seg(.29, .058, .046, shirt), fa = seg(.27, .043, .034, SK, hand), th = seg(.42, .092, .068, pants), sh = seg(.42, .066, .05, pants, shoe);
    this.limbs = [1, -1].flatMap((s) => [{ s, arm: 1, a: M(ua), b: M(fa), l: .29, k: .29 }, { s, arm: 0, a: M(th), b: M(sh), l: .42, k: .42 }]); for (const q of this.limbs) this.g.add(q.a, q.b);
    // Handlebar or steering wheel, and the pedals.
    if (S.bar) { const m = new MB(), w = S.grip[0]; m.cyl(-w - .06, 0, S.grip[2], .02, w * 2 + .12, DK, 6, 'x'); for (const s of [-1, 1]) m.cyl(s * w - .06, 0, S.grip[2], .03, .12, DK, 6, 'x'); if (t !== 'auto') { for (const s of [-.07, .07]) { m.rod([s, -.72, .24], [s, -.02, .06], .02, RIM, .024); m.rod([s, -.72, .24], [s, -.45, .17], .03, DK); } if (t === 'bike') { m.ball(0, -.13, .22, .1, .1, .09, DK, DK, 10, 7); m.ball(0, -.13, .255, .088, .088, .07, rgb('#fff6d8'), rgb('#fff6d8'), 10, 7); m.box(0, -.03, .16, .2, .07, .06, DK, 0, .7, .7); for (const s of [-1, 1]) { m.cyl(s * .26, .02, -.02, .008, .16, DK, 4); m.ball(s * .27, .2, -.02, .06, .04, .015, DK, DK, 6, 4); } } } else m.box(0, -.4, 0, .07, .42, .07, DK); this.bar = M(m.geo()); this.bar.position.set(...S.bar); }
    if (S.wheel) { const m = new MB(), r = S.wheel[3]; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; m.ball(Math.sin(a) * r, Math.cos(a) * r, 0, .038, .038, .02, DK, DK, 5, 3); } m.box(0, -.012, 0, r * 1.9, .03, .02, DK); m.box(0, -r, 0, .03, r, .02, DK); this.bar = M(m.geo()); this.bar.position.set(...S.wheel.slice(0, 3)); this.bar.rotation.order = 'ZYX'; }
    this.g.add(this.bar); if (S.crank) { const m = new MB(), r = S.crank[3]; for (const s of [-1, 1]) { m.box(s * .07, s > 0 ? 0 : -r, 0, .02, r, .025, RIM); m.box(s * .12, s * r - .012, 0, .1, .025, .07, DK); } m.cyl(-.06, 0, 0, .09, .012, RIM, 12, 'x'); this.pedal = M(m.geo()); this.pedal.position.set(0, S.crank[1], S.crank[2]); this.g.add(this.pedal); }
  }
  /** Two-bone reach from a to b, the joint bends towards `pole`. */
  reach(q, a, b, pole) {
    D.subVectors(b, a); let d = D.length() || .01; const L = q.l + q.k - .004; if (d > L) { b.copy(a).addScaledVector(D, L / d); D.subVectors(b, a); d = L; } D.divideScalar(d); const x = (q.l * q.l - q.k * q.k + d * d) / (2 * d), h = Math.sqrt(Math.max(0, q.l * q.l - x * x)); V.copy(pole).addScaledVector(D, -pole.dot(D)).normalize(); K.copy(a).addScaledVector(D, x).addScaledVector(V, h);
    q.a.position.copy(a); q.a.quaternion.setFromUnitVectors(UP, V.subVectors(K, a).normalize()); q.b.position.copy(K); V.subVectors(b, K).normalize(); if (q.arm) q.b.quaternion.setFromUnitVectors(UP, V); else { const y = V.clone(), x1 = new THREE.Vector3().crossVectors(y, new THREE.Vector3(0, 0, 1)).normalize(), z = new THREE.Vector3().crossVectors(x1, y); q.b.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x1, y, z)); }
  }
  update(dt, P) {
    const S = this.s, v = P.vf || 0, k = Math.min(1, dt * 7), st = P.steer || 0; this.t += dt; this.ax += ((P.ax || 0) - this.ax) * k; const still = Math.abs(v) < 1.3 ? 1 : 0; this.stand += (still * (S.ground || 0) - this.stand) * Math.min(1, dt * 6); if (S.crank) { this.crank += v * dt * 1.25; this.pedal.rotation.x = this.crank; }
    const roll = P.lean || 0, sway = S.crank ? Math.sin(this.crank) * .05 * Math.min(1, Math.abs(v) / 4) : 0, T = this.torso; T.position.set(...S.hip); T.position.y += Math.sin(this.t * 1.7) * .004 + (P.hv || 0) * .02;
    T.rotation.set(S.lean + Math.min(.28, Math.max(0, v) * .009) * (S.ground || .2) - this.ax * .011, -st * .12, -roll * .35 + sway - (S.ground ? 0 : (P.roll || 0) * 1.6)); this.head.rotation.set(-T.rotation.x * .85 + Math.sin(this.t * .5) * .03, st * .9 + (still ? Math.sin(this.t * .7) * .35 : Math.sin(this.t * .33) * .08), -roll * .4 - sway);
    if (S.wheel) this.bar.rotation.set(-.45, 0, -st * 3.2); else this.bar.rotation.y = st * (S.ground ? .8 : 1.1); this.torso.updateMatrix(); this.bar.updateMatrix();
    for (const q of this.limbs) {
      const s = q.s; if (q.arm) { A.set(s * .17, .47, 0).applyMatrix4(T.matrix); if (S.wheel) B.set(s * S.wheel[3] * .96, .05, -.02).applyMatrix4(this.bar.matrix); else B.set(s * S.grip[0], S.grip[1] + .03, S.grip[2]).applyMatrix4(this.bar.matrix); this.reach(q, A, B, V.set(s * .8, -.7, -.35).clone()); } else {
        A.set(S.hip[0] + s * .1, S.hip[1], S.hip[2] + .04); if (S.crank) { const a = this.crank + (s > 0 ? 0 : Math.PI); B.set(s * S.crank[0], S.crank[1] + Math.cos(a) * S.crank[3] + .05, S.crank[2] + Math.sin(a) * S.crank[3]); } else B.set((S.wheel ? S.hip[0] : 0) + s * S.peg[0], S.peg[1] + .04, S.peg[2] + (S.wheel && s < 0 ? Math.max(0, this.ax) * .004 : 0)); if (s > 0 && S.ground) { K.set(.36, .07 / Math.max(.2, 1), S.hip[2] + .12); B.lerp(K, this.stand); }
        this.reach(q, A, B, V.set(s * .25, .5, 1).clone()); }
    }
  }
}
/** A passenger for the back seat of the auto. */
export function passengerGeo() { const m = new MB(), C = rgb('#c04a8a'); trunkOn(m, .98, C, { x: .26, z: -.7, she: 1 }); headOn(m, 1.52, 2, { x: .26, z: -.69 }); m.box(.26, .92, -.46, .34, .16, .5, C); m.box(.26, .5, -.24, .3, .44, .14, C); for (const s of [-1, 1]) m.box(.26 + s * .21, 1.16, -.54, .08, .1, .36, C); return m.geo(); }
