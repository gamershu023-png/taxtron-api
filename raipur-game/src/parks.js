// Gardens behind the named gates, and swan boats and ducks on the lakes. All of it is made up: the real gardens are laid out in another way.
import * as THREE from 'three';
import { MB, rgb, rng, rich, grassTex } from './geo.js';
import { World } from './world.js';

const ST = rgb('#cfc4ae'), KERB = rgb('#b9695a'), WOOD = rgb('#8a5a34'), IRON = rgb('#2f4a3c'), HEDGE = rgb('#5f8a3a'), HEDGE2 = rgb('#3a5a26'), WATER = rgb('#4f93a8'), FOAM = rgb('#e6f4f6'), WHITE = rgb('#f7f5ee'), ORANGE = rgb('#ee8a1f'), DARK = rgb('#22262a');
const BLOOM = ['#e0342b', '#f2b91d', '#e85fa0', '#f7f2e6', '#8a4fc0'].map(rgb);

/** Lawn, paths, fountain, flower beds, benches and swings behind the gate of p. Takes the largest free size. */
export function garden(S, p) {
  if (!p.face) return null; const W = S.W, m = S.m, [fx, fz] = p.face, a = Math.atan2(fx, fz), c = Math.cos(a), s = Math.sin(a), R = rng(Math.round(p.x) + 7); let g = null;
  // how far back is it free, for every 2 m along the wall
  const deep = new Map(); for (let u = -32; u <= 32; u += 2) { let o = 3; for (; o <= 47; o += 2) { const X = p.x + c * u - s * o, Z = p.z - s * u - c * o, n = W.nearest(X, Z, 14); if (W.hit(X, Z, 1) || W.inWater(X, Z) || (n && n.d < n.e.w / 2 + 1)) break; } deep.set(u, o - 2); }
  for (let l = -32; l <= -4; l += 2) for (let r = 4; r <= 32; r += 2) { if (r - l > 44 || r - l < 20) continue; let d = 47; for (let u = l; u <= r; u += 2) d = Math.min(d, deep.get(u)); d -= 4; if (d >= 16 && (!g || (r - l) * d > g[0] * g[1])) g = [r - l, d, (l + r) / 2]; }
  if (!g) return null; const [w, d, v] = g, at = (u, o) => [p.x + c * u - s * o, p.z - s * u - c * o], bx = (u, y, o, bw, h, bd, col, ...r) => { const [x, z] = at(u, o); m.box(x, y, z, bw, h, bd, col, a, ...r); }, solid = (u, o, r) => { const [x, z] = at(u, o); W.solid(x, z, r); }, man = (u, o, k, col, h) => { const [x, z] = at(u, o); S.folk.push({ x, z, k, c: col, h: a + h, ph: u * 3 + o, sv: 0, talk: 1, jump: 0 }); };
  const x0 = v - w / 2, x1 = v + w / 2, o0 = 2.5, o1 = d + 2.5, oc = o0 + d * .5, r0 = Math.min(5.5, w * .17), rr = r0 + 3.4, uc = Math.max(x0 + rr, Math.min(x1 - rr, 0)); // uc: the fountain stands in line with the gate when there is room
  { const P = [], U = [], q = [[x0, o1], [x1, o1], [x1, o0], [x0, o0]].map(([u, o]) => at(u, o)); for (const [x, z] of q) { P.push(x, .075, z); U.push(x / 9, z / 9); } S.lawns.push([P, U]); }
  // paths: from the gate, round the fountain, across
  const path = (u, o, bw, bd) => { bx(u, .02, o, bw + .4, .1, bd, KERB); bx(u, .03, o, bw, .11, bd + .02, ST); }; path(0, (oc + 1) / 2 - .5, 3, oc); path(v, oc, w - 3, 2.2); path(uc, (oc + o1) / 2 - 1, 2.4, d / 2 - 2);
  { const [x, z] = at(uc, oc); m.cyl(x, .02, z, r0 + 2.6, .13, KERB, 28); m.cyl(x, .03, z, r0 + 2.4, .14, ST, 28); m.cyl(x, .1, z, r0 * .62, .62, ST, 24); m.cyl(x, .6, z, r0 * .62 - .3, .13, WATER, 24); m.cyl(x, .5, z, .42, 1.3, ST, 12, 'y', .28); m.cyl(x, 1.75, z, .3, .28, ST, 16, 'y', 1.25, WATER); m.cyl(x, 2, z, .16, .8, ST, 10); m.ball(x, 2.9, z, .24, .24, .24, WHITE, ST, 8, 6);
    S.jets.push([x, 3, z, r0 * .62 - .5]); W.solid(x, z, r0 * .62 + .2); }
  // hedge all round with a gap at the gate
  const hedge = (u, o, bw, bd) => { const n = Math.max(1, Math.round(Math.max(bw, bd) / 4)); for (let i = 0; i < n; i++) { const t = (i + .5) / n - .5, h = .85 + R() * .12; bx(u + (bw > bd ? t * bw : 0), 0, o + (bd > bw ? t * bd : 0), bw > bd ? bw / n : bw, h, bd > bw ? bd / n : bd, i % 2 ? HEDGE : HEDGE2, .96, .92); } }; hedge(x0, (o0 + o1) / 2, .8, d); hedge(x1, (o0 + o1) / 2, .8, d); hedge(v, o1, w, .8); for (let o = o0 + 1.5; o < o1; o += 3) { solid(x0, o, .8); solid(x1, o, .8); } for (let u = x0 + 1.5; u < x1; u += 3) solid(u, o1, .8);
  // flower beds beside the path and round balls of leaves
  for (const q of [-1, 1]) for (let o = o0 + 2.2; o < oc - r0 - 3 && q * 2.6 > x0 + 1 && q * 2.6 < x1 - 1; o += 1) { bx(q * 2.6, .05, o, 1.1, .16, 1, rgb('#5a3d28')); for (let i = 0; i < 4; i++) { const u = q * 2.6 + (i % 2 ? .27 : -.27), y = .42 + R() * .14, k = BLOOM[Math.floor(o / 2) % 5], o2 = o + (i > 1 ? .25 : -.25); bx(u, .15, o2, .3, y - .15, .3, HEDGE2, .6, .6); bx(u, y - .03, o2, .36, .16, .36, k, .4, .4); } }
  for (const [u, o] of [[uc - r0 - 4.2, oc - 3.2], [uc + r0 + 4.2, oc - 3.2], [uc - r0 - 4.2, oc + 3.2], [uc + r0 + 4.2, oc + 3.2]]) if (u > x0 + 1.5 && u < x1 - 1.5) { const [x, z] = at(u, o); m.ball(x, 1, z, 1, 1, 1, HEDGE, HEDGE2, 9, 6, .1, R); solid(u, o, .9); }
  // benches that look at the fountain, with people
  const bench = (u, o, h) => { const [x, z] = at(u, o), A = a + h, C = Math.cos(A), N = Math.sin(A), b = (q, y, e, bw, H, bd, col) => m.box(x + C * q + N * e, y, z - N * q + C * e, bw, H, bd, col, A); b(0, .45, 0, 1.8, .07, .5, WOOD); b(0, .7, -.24, 1.8, .34, .06, WOOD); for (const q of [-.75, .75]) { b(q, .1, 0, .08, .36, .46, IRON); b(q, .5, -.27, .08, .5, .06, IRON); } solid(u, o, .7); }; for (const [u, o, h] of [[-r0 - 1.7, oc - 1.8, 1.9], [r0 + 1.7, oc - 1.8, -1.9], [-r0 - 1.7, oc + 1.8, 1.2], [r0 + 1.7, oc + 1.8, -1.2]]) bench(uc + u, o, h);
  // swings and a slide in the far corner
  if (w >= 26) { const u = x0 + 5.5, o = o1 - 5, r = (p1, p2, k, col) => { const [ax, az] = at(p1[0], p1[2]), [bx2, bz] = at(p2[0], p2[2]); m.rod([ax, p1[1], az], [bx2, p2[1], bz], k, col); }, Y = rgb('#f2b91d'), B = rgb('#2f6fae'), D = rgb('#c4342b'); for (const q of [-2, 2]) for (const e of [-1, 1]) r([u + q, 0, o + e], [u + q, 2.6, o], .06, B); r([u - 2, 2.6, o], [u + 2, 2.6, o], .06, B); for (const q of [-.9, .9]) { for (const e of [-.22, .22]) r([u + q + e, 2.6, o], [u + q + e, .55, o + q * .3], .018, DARK); bx(u + q, .5, o + q * .3, .55, .06, .28, D); } solid(u, o, 2);
    const u2 = x1 - 5; for (const e of [-.4, .4]) { r([u2 + e, 0, o + 1.6], [u2 + e, 2.2, o + 1.2], .05, D); r([u2 + e, 0, o + .4], [u2 + e, 2.2, o + .8], .05, D); } bx(u2, 1.9, o + 1, 1, .08, .9, Y); for (let i = 0; i < 6; i++) bx(u2, .25 + i * .3, o + 1.62 - i * .06, .8, .05, .08, B); { const N = 6; for (let i = 0; i < N; i++) { const t = i / N, y = 1.9 - 1.65 * t, e = o + .5 - 3 * t; bx(u2, y - .3, e - .25, .8, .34, .56, Y); for (const q of [-.42, .42]) bx(u2 + q, y - .2, e - .25, .06, .42, .56, D); } } solid(u2, o, 1.6); }
  const T = ['t0', 't1', 't3', 't1', 't0', 't2']; let i = 0; for (const [u, o] of [[x0 + 3, o0 + 4], [x1 - 3, o0 + 4], [x0 + 3, oc - 4], [x1 - 3, oc + 5], [x0 + 12, o1 - 3], [x1 - 11, o1 - 3]]) { if (Math.abs(u) < 7.5) continue; const [x, z] = at(u, o); W.place({ items: W.parked }, T[i++ % 6], x, z, R() * 6, .75 + R() * .3); W.solid(x, z, .4); }
  man(1.2, oc - r0 - 2.6, 0, '#2f6fae', 2.6); man(.3, oc - r0 - 3.4, 1, '#c04a8a', -.5); man(uc - r0 - 1, oc + .2, 2, '#e8b53a', -1.4); man(uc + r0 + 1.2, oc + .4, 1, '#d9482b', 1.5); if (w >= 26) { man(x0 + 5.5, o1 - 7.4, 1, '#3f8f5f', 3.1); man(x1 - 3.6, o1 - 6, 0, '#f0ece0', 2.4); }
  for (let o = o0 + 8; o < o1; o += 14) { const [x, z] = at(v, o); W.open.push([x, z, Math.min(18, w * .55)]); } return g;
}

/** Water that jumps from the fountains, and the lawns. */
export class Jets {
  constructor(S) {
    this.list = S.jets; const n = 60; this.n = n; if (S.lawns.length) { const g = new THREE.BufferGeometry(), P = [], U = [], I = []; S.lawns.forEach(([p, u], i) => { P.push(...p); U.push(...u); const k = i * 4; I.push(k, k + 2, k + 1, k, k + 3, k + 2); }); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); const o = new THREE.Mesh(g, rich(new THREE.MeshLambertMaterial({ map: grassTex(), side: THREE.DoubleSide }))); o.receiveShadow = true; S.W.scene.add(o); }
    if (!this.list.length) return; this.m = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.055), new THREE.MeshBasicMaterial({ color: 0xe4f3f7, transparent: true, opacity: .8 }), n); this.m.frustumCulled = false; this.m.visible = false; S.W.scene.add(this.m); this.o = new THREE.Object3D();
  }
  update(t, P) {
    if (!this.m) return; let b = null, d = 110; for (const j of this.list) { const k = Math.hypot(j[0] - P.x, j[2] - P.z); if (k < d) { d = k; b = j; } } this.m.visible = !!b; if (!b) return;
    for (let i = 0; i < this.n; i++) { const f = (t * .8 + i * .618) % 1, a = i * 2.4, r = b[3] * f * (.55 + (i % 3) * .2), o = this.o; o.position.set(b[0] + Math.sin(a) * r, b[1] + 2.6 * f - 4.9 * f * f, b[2] + Math.cos(a) * r); o.scale.set(1, 1.8, 1); o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); } this.m.instanceMatrix.needsUpdate = true;
  }
}

export function swan() { // a pedal boat for two in the shape of a swan
  const m = new MB(), F = rgb('#dfe6ea'); m.tube([[-.1, .75, 1.35, 0, 0, F], [.12, .98, 1.7, 0, 0, WHITE], [.5, 1.02, 1.78, 0, 0, WHITE], [.62, .85, 1.55, 0, 0, F]], 16); m.box(0, .5, -.25, 1.3, .1, 1.5, rgb('#2f6fae')); m.box(0, .6, -.95, 1.3, .55, .12, rgb('#c4342b'));
  for (const s of [-1, 1]) { m.ball(s * .98, .72, -.35, .2, .42, 1.15, WHITE, F, 8, 6); m.ball(s * 1.06, .86, -.85, .14, .3, .8, F, WHITE, 7, 5); for (const z of [-1, .55]) m.rod([s * .62, .55, z], [s * .62, 1.95, z], .03, rgb('#aeb6ba')); } m.box(0, 1.95, -.22, 1.6, .1, 1.9, rgb('#f2b91d'), 0, .9, .9, true);
  const N = [[.5, 1.5], [1, 1.78], [1.5, 1.72], [1.95, 1.55], [2.3, 1.6]]; for (let i = 0; i < 4; i++) m.rod([0, N[i][0], N[i][1]], [0, N[i + 1][0], N[i + 1][1]], .22 - i * .025, WHITE, .195 - i * .025, 9); for (const [y, z] of N.slice(1, 4)) m.ball(0, y, z, .18, .18, .18, WHITE, WHITE, 8, 5); m.ball(0, 2.38, 1.7, .22, .21, .3, WHITE, F, 9, 6); m.rod([0, 2.36, 1.95], [0, 2.26, 2.3], .085, ORANGE, .03); for (const s of [-1, 1]) m.ball(s * .18, 2.44, 1.82, .045, .05, .05, DARK, DARK, 5, 4);
  for (const [s, skin, shirt] of [[-1, '#8a5a3a', '#ee7a1f'], [1, '#9a6a48', '#ee7a1f']]) { const x = s * .34; m.ball(x, 1.02, -.6, .2, .34, .16, rgb(shirt), rgb(shirt), 7, 5); m.ball(x, 1.5, -.58, .13, .16, .14, rgb(skin), rgb(skin), 8, 6); m.ball(x, 1.57, -.62, .14, .13, .14, DARK, DARK, 7, 5); m.rod([x, .72, -.5], [x, .75, -.05], .09, rgb('#2b3345')); } return m.geo();
}
function duck() { const m = new MB(), B = rgb('#efe9dc'); m.ball(0, .08, 0, .15, .13, .26, WHITE, B, 7, 5); m.ball(0, .16, -.24, .06, .05, .1, B, WHITE, 5, 4); m.rod([0, .14, .16], [0, .32, .22], .05, WHITE, .04, 5); m.ball(0, .36, .24, .07, .07, .08, WHITE, WHITE, 6, 5); m.box(0, .34, .33, .06, .025, .1, ORANGE); return m.geo(); }

/** Boats go round slowly on open water, ducks keep near the bank. */
export class Lakes {
  constructor(W, scene) {
    this.at = { b: [], d: [] }; const near = ['marine', 'budha', 'katora', 'raja', 'maitri', 'sendh', 'jhanjh', 'rani', 'budhas', 'pendra', 'dhamdha', 'makait', 'amat', 'gview', 'madam', 'sondur', 'dudhawa', 'balsam', 'birds', 'khudiya', 'khuta', 'ghongha', 'tandula', 'admabad', 'gondli', 'boirdih', 'khark', 'bandhwa'].map((i) => W.places.find((p) => p.id === i)).filter(Boolean), edge = (w, x, z) => { let b = 1e9; for (const r of w.r) for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length, ax = r[i], az = r[i + 1], dx = r[j] - ax, dz = r[j + 1] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); b = Math.min(b, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return b; };
    const big = W.water.filter((w) => !w.river).map((w) => ({ w, s: (w.x1 - w.x0) * (w.z1 - w.z0) })).filter((q) => q.s > 2500).sort((a, b) => b.s - a.s).slice(0, 60);
    const nest = W.places.find((p) => p.id === 'birds'); this.todo = big; this.fill = ({ w }) => { const cx = (w.x0 + w.x1) / 2, cz = (w.z0 + w.z1) / 2, out = (p) => Math.hypot(Math.max(w.x0 - p.x, 0, p.x - w.x1), Math.max(w.z0 - p.z, 0, p.z - w.z1)); let p = near.filter((q) => out(q) < 120).sort((a, b) => out(a) - out(b))[0]; if (!p) { const n = W.nearest(cx, cz, 400); p = n || { x: cx, z: cz }; }
      const c = []; const g = Math.max(8, Math.sqrt((w.x1 - w.x0) * (w.z1 - w.z0)) / 26); for (let x = w.x0 + g / 2; x < w.x1; x += g) for (let z = w.z0 + g / 2; z < w.z1; z += g) if (World.pip(w.r, x, z) && !W.hit(x, z, 8)) { const e = edge(w, x, z); if (e > 6) c.push([x, z, e, Math.hypot(x - p.x, z - p.z)]); } c.sort((a, b) => a[3] - b[3]);
      const got = [], wild = (nest && out(nest) < 1500) || W.sites.van?.inside(cx, cz); for (const q of c) { if (wild || q[2] < 17 || got.length > 2 || got.some((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) < 40)) continue; got.push(q); this.at.b.push({ x: q[0], z: q[1], r: Math.min(18, q[2] - 5), a: q[0], k: got.length % 2 ? 1 : -1 }); } if (wild) for (let i = 0; i < 40 && c.length; i++) { const e = c[Math.floor((i * .618 % 1) ** 1.6 * c.length)]; this.at.d.push({ x: e[0] + i % 5 - 2, z: e[1] + i % 7 - 3, a: i * 1.3 }); } const e = !wild && c.find((q) => q[2] < 15); if (e) for (let i = 0; i < 6; i++) this.at.d.push({ x: e[0] + (i % 3) * 1.1 - 1, z: e[1] + (i >> 1) * 1.2 - 1, a: i * 1.3 }); }; // a lake is worked out when the player comes near it
    const mk = (g, n) => { const o = new THREE.InstancedMesh(g, W.plain, n); o.frustumCulled = false; o.count = 0; scene.add(o); return o; }; this.b = mk(swan(), 6); this.d = mk(duck(), 40); this.o = new THREE.Object3D();
  }
  /** The boat place nearest to (x, z). */
  close(x, z) {
    const out = ({ w }) => Math.hypot(Math.max(w.x0 - x, 0, x - w.x1), Math.max(w.z0 - z, 0, z - w.z1)); this.todo.sort((a, b) => out(a) - out(b)); while (this.todo.length && (!this.at.b.length || out(this.todo[0]) < 300)) this.fill(this.todo.shift());
    return this.at.b.reduce((b, q) => { const d = Math.hypot(q.x - x, q.z - z); return !b || d < b[0] ? [d, q] : b; }, null)?.[1] || null;
  }
  update(t, P) {
    const near = this.todo.findIndex(({ w }) => Math.hypot(Math.max(w.x0 - P.x, 0, P.x - w.x1), Math.max(w.z0 - P.z, 0, P.z - w.z1)) < 420); if (near >= 0) this.fill(this.todo.splice(near, 1)[0]);
    const o = this.o; let n = 0; for (const b of this.at.b) { if (n >= 6 || b === this.mine || Math.hypot(b.x - P.x, b.z - P.z) > 330) continue; const a = b.a + t * 1.1 / b.r * b.k; o.position.set(b.x + Math.sin(a) * b.r, .1 + Math.sin(t * 1.3 + b.a) * .04, b.z + Math.cos(a) * b.r); o.rotation.set(Math.sin(t * 1.1 + b.a) * .02, a + 1.571 * b.k, Math.sin(t * .9 + b.a) * .03); o.scale.setScalar(1); o.updateMatrix(); this.b.setMatrixAt(n++, o.matrix); } this.b.count = n; this.b.visible = n > 0; if (n) this.b.instanceMatrix.needsUpdate = true;
    n = 0; for (const b of this.at.d) { if (n >= 40 || Math.hypot(b.x - P.x, b.z - P.z) > 120) continue; const a = b.a + t * .12; o.position.set(b.x + Math.sin(a) * 2.2, .05 + Math.sin(t * 2 + b.a) * .015, b.z + Math.cos(a) * 2.2); o.rotation.set(0, a + 1.571, 0); o.scale.setScalar(1.15); o.updateMatrix(); this.d.setMatrixAt(n++, o.matrix); } this.d.count = n; this.d.visible = n > 0; if (n) this.d.instanceMatrix.needsUpdate = true;
  }
}
