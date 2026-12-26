// Things that can be knocked about: crates, cones, drums, pots, footballs, and the bikes and cars parked at the road.
// Every one is a box with weight that falls, tumbles, slides and comes to rest. What stands where is made up, not map data.
import * as THREE from 'three';
import { MB, rgb } from './geo.js';
import { SPEC, thelaGeo, vehicleGeo } from './models.js';

const WEIGHT = { cycle: 90, bike: 190, auto: 450, erick: 380, car: 1000, suv: 1600, jeep: 1300, tractor: 2200, police: 1600, ambulance: 2300, bus: 9000, truck: 8000, bela: 700 };
const GY = rgb('#8d9499'), WT = rgb('#f2f0ea'), DK = rgb('#23262a'), OR = rgb('#e8611c'), RED = rgb('#c4342b'), TERRA = rgb('#b5563a'), TER2 = rgb('#8f4029');
/** half width, half height, half length, weight, how much it springs back, look (white parts take the colour of the piece) */
const KIND = {
  crate: [.24, .16, .33, 5, .25, (m) => { const c = [1, 1, 1]; m.box(0, 0, 0, .46, .03, .64, c, 0, 1, 1, true); for (const y of [.02, .13, .24]) { for (const s of [-1, 1]) { m.box(s * .225, y, 0, .03, .075, .66, c, 0, 1, 1, true); m.box(0, y, s * .315, .48, .075, .03, c, 0, 1, 1, true); } } for (const s of [-1, 1]) for (const t of [-1, 1]) m.box(s * .225, 0, t * .315, .05, .32, .05, c, 0, 1, 1, true); }],
  cone: [.17, .34, .17, 4, .3, (m) => { m.box(0, 0, 0, .36, .04, .36, DK, 0, 1, 1, true); m.cyl(0, .04, 0, .145, .24, OR, 12, 'y', .1); m.cyl(0, .28, 0, .1, .15, WT, 12, 'y', .07); m.cyl(0, .43, 0, .07, .25, OR, 12, 'y', .025); }],
  drum: [.27, .43, .27, 17, .28, (m) => { const c = [1, 1, 1]; m.cyl(0, 0, 0, .28, .86, c, 16); for (const y of [.02, .28, .56, .81]) m.cyl(0, y, 0, .3, .035, c, 16); m.cyl(.12, .86, .05, .045, .03, WT, 8); }],
  box: [.27, .2, .22, 3, .12, (m) => { const c = rgb('#b98a55'); m.box(0, 0, 0, .54, .4, .44, c, 0, 1, 1, true); m.box(0, .005, 0, .1, .4, .446, rgb('#dcc08a'), 0, 1, 1, true); m.box(.15, .1, 0, .12, .1, .447, rgb('#5a4630'), 0, 1, 1, true); }],
  pot: [.2, .22, .2, 4, .1, (m) => { m.ball(0, .2, 0, .23, .2, .23, TERRA, TER2, 12, 8); m.cyl(0, .34, 0, .11, .07, TERRA, 10, 'y', .14); m.cyl(0, .41, 0, .145, .025, TER2, 10); }],
  tyre: [.31, .1, .31, 9, .45, (m) => { for (let i = 0; i < 14; i++) { const a = i * .4488 - .04, b = a + .53; m.rod([Math.sin(a) * .23, .1, Math.cos(a) * .23], [Math.sin(b) * .23, .1, Math.cos(b) * .23], .1, DK, .1, 7); } }],
  can: [.14, .24, .14, 4, .3, (m) => { const c = rgb('#7fb6d6'); m.cyl(0, 0, 0, .14, .36, c, 12); m.cyl(0, .36, 0, .14, .07, rgb('#a8d2e6'), 12, 'y', .05); m.cyl(0, .42, 0, .05, .06, rgb('#2f5f9e'), 8); for (const y of [.08, .18, .28]) m.cyl(0, y, 0, .147, .02, rgb('#a8d2e6'), 12); }],
  gate: [.75, .5, .16, 15, .15, (m) => { for (const s of [-1, 1]) { m.box(s * .6, 0, 0, .07, .95, .07, GY, 0, 1, 1, true); m.box(s * .6, 0, 0, .1, .05, .5, DK, 0, 1, 1, true); } for (const y of [.42, .72]) for (let i = 0; i < 6; i++) m.box((i - 2.5) * .25, y, 0, .25, .2, .06, i % 2 ? WT : RED, 0, 1, 1, true); }],
  veg: [.075, .07, .075, .3, .42, (m) => m.ball(0, .07, 0, .08, .075, .08, [1, 1, 1], [1, 1, 1], 8, 5)],
  plank: [.55, .03, .09, 3, .2, (m) => m.box(0, 0, 0, 1.1, .05, .18, [1, 1, 1], 0, 1, 1, true)],
  ball: [.17, .17, .17, .6, .68, (m) => { m.ball(0, .17, 0, .17, .17, .17, WT, WT, 12, 8); for (const [x, y, z] of [[0, 1, 0], [0, -1, 0], [.9, .4, 0], [-.9, .4, 0], [0, .4, .9], [0, .4, -.9], [.6, -.45, .65], [-.6, -.45, -.65], [.65, -.45, -.6], [-.65, -.45, .6]]) m.ball(x * .135, .17 + y * .135, z * .135, .055, .055, .055, DK, DK, 6, 4); }],
};
for (const [k, h] of [['bike', .52], ['auto', .75], ['car', .66], ['suv', .74]]) KIND[k] = [SPEC[k].hw * .92, h, SPEC[k].hl * .95, WEIGHT[k] * .9, .12, null];
const COL = ['#c4342b', '#2f6fae', '#e3b322', '#2f8f4a'].map(rgb), BLUE = [rgb('#2563a8'), rgb('#1f6f8f'), rgb('#2563a8'), rgb('#c4342b')], ONE = [1, 1, 1];
/** Groups: kind, across, up, along the road, turn, colour. */
const SETS = {
  crates: (r) => { const o = []; for (let y = 0; y < 3; y++) for (let i = 0; i < 3 - y; i++) o.push(['crate', 0, y * .325, (i - (2 - y) / 2) * .7, (r() - .5) * .12, COL[r() * 4 | 0]]); return o; },
  works: () => [['gate', 0, 0, 0, Math.PI / 2], ...[-4.4, -2.7, 2.7, 4.4, 6].map((s) => ['cone', 0, 0, s, 0])],
  drums: (r) => [['drum', 0, 0, -.62, r() * 6, BLUE[0]], ['drum', .1, 0, 0, r() * 6, BLUE[r() * 4 | 0]], ['drum', 0, 0, .64, r() * 6, BLUE[1]], ['drum', .05, .87, -.3, r() * 6, BLUE[r() * 4 | 0]]],
  boxes: (r) => [[0, -.58], [0, 0], [0, .6], [.41, -.3], [.41, .32], [.82, 0]].map(([y, s]) => ['box', (r() - .5) * .08, y, s, Math.PI / 2 + (r() - .5) * .3]),
  pots: (r) => { const o = []; for (let i = 0; i < 4; i++) for (const q of [-.25, .25]) o.push(['pot', q, 0, (i - 1.5) * .5, r() * 6]); return o.concat([-.25, .25].map((s) => ['pot', 0, .42, s, 0])); },
  tyres: () => [-.4, .4].flatMap((s) => [0, 1, 2, 3].map((y) => ['tyre', 0, y * .205, s, y])),
  cans: (r) => [-.62, -.3, .02, .34, .66].map((s) => ['can', 0, 0, s, r() * 6]).concat([['can', 0, .48, -.14, 0]]),
  ball: () => [['ball', 0, 0, 0, 0]],
};
const TOWN = ['crates', 'works', 'boxes', 'drums', 'tyres', 'pots', 'cans', 'ball', 'crates', 'works'], VILL = ['pots', 'ball', 'crates', 'drums', 'pots', 'boxes'];
const Q = new THREE.Quaternion(), R = new THREE.Vector3(), M4 = new THREE.Matrix4(), OF = new THREE.Vector3(), SC = new THREE.Vector3(1, 1, 1), F = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
const rnd = (s) => { let a = s >>> 0; return () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

export class Loose {
  constructor(world, scene, lite) {
    this.w = world; this.b = []; this.sets = new Map(); this.humps = []; this.t = 0; this.most = lite > 1 ? 5 : lite ? 8 : 16; this.cand = []; this.m = {};
    for (const k in KIND) { let g; const V = !KIND[k][5]; if (V) g = vehicleGeo(k, true, true); else { const m = new MB(); KIND[k][5](m); g = m.geo(); } const n = V ? 14 : 70, o = new THREE.InstancedMesh(g, V ? world.shiny : world.plain, n); o.frustumCulled = false; o.count = 0; o.castShadow = world.q.shadow > 0; o.setColorAt(0, new THREE.Color(1, 1, 1)); scene.add(o); this.m[k] = o; }
    this.flat = []; { const o = this.fm = new THREE.InstancedMesh(thelaGeo(), world.plain, 10); o.frustumCulled = false; o.count = 0; o.receiveShadow = true; scene.add(o); }
    const h = new MB(), Y = rgb('#e8b820'); for (let i = 0; i < 12; i++) { const c = i % 2 ? Y : DK; h.box((i - 5.5) / 12, 0, 0, 1 / 12, .05, 1.1, c, 0, 1, .8); h.box((i - 5.5) / 12, .05, 0, 1 / 12, .045, .86, c, 0, 1, .5); } this.hm = new THREE.InstancedMesh(h.geo(), world.plain, 40); this.hm.frustumCulled = false; this.hm.count = 0; this.hm.receiveShadow = true; scene.add(this.hm);
  }
  body(k, x, y, z, h, col, set) { const [a, b, c, m, e] = KIND[k], o = { k, a, b, c, m, e, I: (a * a + b * b + c * c) * .3, x, y: y + b, z, vx: 0, vy: 0, vz: 0, wx: 0, wy: 0, wz: 0, q: new THREE.Quaternion().setFromAxisAngle(UP, h), col: col || ONE, set, rest: 9, r: Math.min(a, c), l: Math.max(0, c - a) }; this.b.push(o); return o; }
  /** Puts one group down at (x, z), lined up along (dx, dz). */
  make(name, x, z, dx, dz, r = Math.random, side = 1) { const set = []; for (const [k, o, y, s, h, col] of SETS[name](r)) { const px = x + dx * s + dz * o * side, pz = z + dz * s - dx * o * side; set.push(this.body(k, px, this.w.height(px, pz, 0) + y + .03, pz, Math.atan2(dx, dz) + h, col, set)); } return set; }
  wake(o) { if (o.rest < 9) return; o.rest = 0; if (o.set) for (const s of o.set) if (s.rest >= 9 && Math.hypot(s.x - o.x, s.z - o.z) < 1.6) this.wake(s); }
  /** Which roads get what, near the player. The same place always gets the same things. */
  scan(P, path) {
    const W = this.w, near = [], hump = [], seen = new Set(), lone = (x, z) => W.sites.shrines.some((s) => Math.hypot(s.x - x, s.z - z) < 38);
    for (const [e] of W.near(P.x, P.z, 105)) {
      if (seen.has(e) || e.br || e.shut || e.len < 60 || e.k > 5) continue; seen.add(e); e.hump = undefined;
      if (e.k > 1 && e.k < 5 && e.len > 120 && e.w < 13 && e.id % 3 === 0 && !(e.lc?.length)) { const s = e.len * .5, q = path(e, 1, s, 0); if (q[4] < .3) { e.hump = s; hump.push([Math.hypot(q[0] - P.x, q[1] - P.z), q, e]); } }
      for (let k = 0; k * 90 + 40 < e.len; k++) { const r = rnd(e.id * 97 + k * 7919 + 5); if (r() > .5) continue; const s = 22 + k * 90 + r() * 30, side = r() < .5 ? 1 : -1, q = path(e, 1, Math.min(s, e.len - 18), side * (e.w / 2 + 1.15)), d = Math.hypot(q[0] - P.x, q[1] - P.z); if (d < 100 && q[4] < .3) near.push([d, e.id + ':' + k, q, r, side]); }
    }
    near.sort((a, b) => a[0] - b[0]); let n = 0; const keep = new Set();
    for (const [d, id, q, r, side] of near) {
      if (this.sets.has(id)) { keep.add(id); n++; continue; } if (n >= this.most) break; const [x, z, dx, dz] = q;
      if (d < 14 && this.t0 || W.onRoad(null, x, z, .75) || [-1.4, 0, 1.4].some((u) => !W.free(x + dx * u, z + dz * u, .55, .3)) || lone(x, z)) { this.sets.set(id, []); keep.add(id); continue; }
      const L = W.reg.rural ? VILL : TOWN, set = this.make(L[r() * L.length | 0], x, z, dx, dz, r, side); this.sets.set(id, set); keep.add(id); n++;
    }
    for (const [id, set] of this.sets) if (!keep.has(id)) { if (set.some((o) => Math.hypot(o.x - P.x, o.z - P.z) < 125)) continue; this.sets.delete(id); this.b = this.b.filter((o) => o.set !== set); }
    this.b = this.b.filter((o) => o.set || Math.hypot(o.x - P.x, o.z - P.z) < 170); this.t0 = 1;
    hump.sort((a, b) => a[0] - b[0]); this.humps = hump.slice(0, 40); this.humps.forEach(([, q, e], i) => { Q.setFromAxisAngle(UP, Math.atan2(q[2], q[3])); M4.compose(OF.set(q[0], q[4] + .07, q[1]), Q, SC.set(e.w - .3, 1, 1)); this.hm.setMatrixAt(i, M4); }); SC.set(1, 1, 1); this.hm.count = this.humps.length; this.hm.instanceMatrix.needsUpdate = true;
    this.cand.length = 0; for (const c of W.chunks.values()) if (Math.abs(c.cx - P.x) < 160 && Math.abs(c.cz - P.z) < 160) for (const i of c.items) if (i.solid && !i.gone && (KIND[i.t] || i.t === 'thela') && Math.hypot(i.x - P.x, i.z - P.z) < 60) this.cand.push(i);
  }
  /** Before the player moves: a parked bike or car that is about to be hit stops being a wall and becomes a loose thing. */
  ahead(P, dt, ev) {
    if (P.onFoot || P.speed < 2.4) return false; let any = false; const x = P.x + P.vx * dt, z = P.z + P.vz * dt;
    for (const i of this.cand) { if (i.gone || P.y > 1) continue; if (i.t === 'thela') { if (touch(x, z, P.h, P.S.hw, P.S.hl, i.x, i.z, .85)) { this.crush(i, P.vx, P.vz); const k = 1 - Math.min(.25, 180 / (WEIGHT[P.type] || 1000)); P.vx *= k; P.vz *= k; ev?.cart?.(P.speed); any = true; } continue; } const K = KIND[i.t]; if (!touch(x, z, P.h, P.S.hw + .3, P.S.hl + .3, i.x, i.z, Math.min(K[0], K[2]) + .25) && !touch(x, z, P.h, P.S.hw + .2, P.S.hl + .2, i.x, i.z, K[2])) continue; i.gone = true; any = true; for (const l of i.solid.in) { const k = l.indexOf(i.solid); if (k >= 0) l.splice(k, 1); } this.body(i.t, i.x, i.y + .02, i.z, i.a, i.col, null).rest = 0; if (this.b.length > 130) { const f = this.b.findIndex((o) => !o.set); if (f >= 0) this.b.splice(f, 1); } }
    return any;
  }
  /** A food cart under a car: it goes down flat, and what was on it flies. The man has jumped aside; nobody is hurt in this game. */
  crush(i, vx, vz) {
    i.gone = true; for (const l of i.solid.in) { const k = l.indexOf(i.solid); if (k >= 0) l.splice(k, 1); } if (this.flat.length > 9) this.flat.shift(); this.flat.push({ i, t: 0, y: this.w.height(i.x, i.z, 0) }); const v = Math.min(14, Math.hypot(vx, vz)), C = ['#e8b53a', '#d9682c', '#7fae3d', '#c93b32', '#f0e3c0'].map(rgb), R = Math.random;
    const fly = (k, y, col, f) => { const o = this.body(k, i.x + (R() - .5) * .9, i.y + y, i.z + (R() - .5) * 1.4, R() * 6, col, null); o.rest = 0; o.vx = vx * f + (R() - .5) * v * .45; o.vz = vz * f + (R() - .5) * v * .45; o.vy = 1.5 + R() * (1.5 + v * .22); o.wx = (R() - .5) * 14; o.wy = (R() - .5) * 8; o.wz = (R() - .5) * 14; };
    for (let n = 0; n < 16; n++) fly('veg', .9 + R() * .3, C[n % 5], .3 + R() * .6); for (let n = 0; n < 5; n++) fly('plank', .7, rgb(n % 2 ? '#9a6a3c' : '#c23a2a'), n * .12); for (const f of [.1, .3, .7]) fly('tyre', .5, ONE, f); while (this.b.length > 130) { const f = this.b.findIndex((o) => !o.set); if (f < 0) break; this.b.splice(f, 1); }
  }
  /** A vehicle or a person against one thing. `M`: weight; true when it hit. */
  push(o, v, M, ev) {
    if (Math.abs(o.x - v.x) > 7 || Math.abs(o.z - v.z) > 7 || o.y - o.b > v.y + 1.7 || o.y + o.b < v.y) return 0; let far = 0; F.set(0, 0, 1).applyQuaternion(o.q);
    for (const s of o.l > .12 ? [0, 1, -1] : [0]) {
      const bx = o.x + F.x * o.l * s, bz = o.z + F.z * o.l * s, t = touch(v.x, v.z, v.h, v.hw, v.hl, bx, bz, o.r); if (!t) continue; const [nx, nz, dep] = t, rx = bx - nx * o.r - o.x, rz = bz - nz * o.r - o.z, ry = Math.max(-o.b, Math.min(o.b, v.y + (v.foot ? .3 : o.k === 'bike' ? .08 : o.m > 100 ? .34 : .52) - o.y));
      this.wake(o); if (o.rest >= 0) o.rest = 0; const k = M / (M + o.m); o.x += nx * dep * k; o.z += nz * dep * k; if (v.give) { v.give.x -= nx * dep * (1 - k); v.give.z -= nz * dep * (1 - k); }
      const cx = ry * nz, cy = rz * nx - rx * nz, cz = -ry * nx, vn = (v.vx - o.vx - (o.wy * rz - o.wz * ry)) * nx + (v.vz - o.vz - (o.wx * ry - o.wy * rx)) * nz; if (vn <= 0) continue;
      const j = 1.25 * vn / (1 / M + (1 + (cx * cx + cy * cy + cz * cz) / o.I) / o.m), u = j / o.m; o.vx += nx * u; o.vz += nz * u; o.vy += Math.min(6, u * (o.m < 30 ? .3 : .07)); o.wx += cx * u / o.I * .8; o.wy += cy * u / o.I * .8; o.wz += cz * u / o.I * .8; if (vn > 3 && o.m < 100) { const c = Math.min(2.2, vn * .16); o.vx += (Math.random() - .5) * c; o.vz += (Math.random() - .5) * c; o.vy += Math.random() * c * .6; o.wy += (Math.random() - .5) * c * 2; } const w = Math.hypot(o.wx, o.wy, o.wz), top = o.m > 100 ? 7 : 16; if (w > top) { o.wx *= top / w; o.wy *= top / w; o.wz *= top / w; }
      if (v.give) { v.give.vx -= nx * j / M; v.give.vz -= nz * j / M; } far = Math.max(far, vn);
    } if (far > 1.5) ev?.(far, o); return far;
  }
  /** Falls, bounces and slides for one short moment. */
  fall(o, dt) {
    const W = this.w; o.vy -= 9.8 * 1.35 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; const w = Math.hypot(o.wx, o.wy, o.wz); if (w > 1e-3) { Q.setFromAxisAngle(R.set(o.wx / w, o.wy / w, o.wz / w), w * dt); o.q.premultiply(Q).normalize(); }
    const g = W.height(o.x, o.z, o.y) + .03, mu = o.k === 'ball' ? .25 : o.m > 100 ? .62 : .5; let pen = 0;
    if (o.k === 'ball') { if (o.y - o.b < g) { pen = g - o.y + o.b; if (o.vy < 0) o.vy = o.vy < -1 ? -o.vy * o.e : 0; const f = Math.exp(-dt * .55); o.vx *= f; o.vz *= f; o.wx = o.vz / o.b; o.wz = -o.vx / o.b; } }
    else if (o.y - Math.hypot(o.a, o.b, o.c) < g) for (let i = 0; i < 8; i++) {
      R.set(i & 1 ? o.a : -o.a, i & 2 ? o.b : -o.b, i & 4 ? o.c : -o.c).applyQuaternion(o.q); const d = g - o.y - R.y; if (d <= 0) continue; if (d > pen) pen = d; const vy = o.vy + o.wz * R.x - o.wx * R.z; if (vy >= 0) continue;
      const jn = -(1 + (vy < -1.2 ? o.e : 0)) * vy / (1 + (R.x * R.x + R.z * R.z) / o.I); o.vy += jn; o.wx -= R.z * jn / o.I; o.wz += R.x * jn / o.I;
      const tx = o.vx + o.wy * R.z - o.wz * R.y, tz = o.vz + o.wx * R.y - o.wy * R.x, tv = Math.hypot(tx, tz); if (tv < 1e-3) continue; const ux = -tx / tv, uz = -tz / tv, ax = R.y * uz, ay = R.z * ux - R.x * uz, az = -R.y * ux, jt = Math.min(mu * jn, tv / (1 + (ax * ax + ay * ay + az * az) / o.I)); o.vx += ux * jt; o.vz += uz * jt; o.wx += ax * jt / o.I; o.wy += ay * jt / o.I; o.wz += az * jt / o.I;
    }
    if (pen > 0) { o.y += Math.min(pen, .02 + pen * .5); const f = Math.exp(-dt * 1.6); if (o.k !== 'ball') { o.wx *= f; o.wy *= f; o.wz *= f; } }
    const h = o.y < 6 && W.hit(o.x, o.z, o.r, Math.max(0, o.y - o.b)); if (h) { o.x += h[0] * Math.min(h[2], .4); o.z += h[1] * Math.min(h[2], .4); const vn = o.vx * h[0] + o.vz * h[1]; if (vn < 0) { const k = 1 + Math.max(.2, o.e); o.vx -= h[0] * vn * k; o.vz -= h[1] * vn * k; o.wy += (Math.random() - .5) * -vn * .4; } }
    const E = o.vx * o.vx + o.vy * o.vy + o.vz * o.vz + (o.wx * o.wx + o.wy * o.wy + o.wz * o.wz) * o.I; if (pen > 0 && E < .06) { o.rest += dt; if (o.rest > .45) { o.rest = 9; o.set = null; o.vx = o.vy = o.vz = o.wx = o.wy = o.wz = 0; } } else o.rest = 0; if (W.inWater(o.x, o.z) && o.y < .3) o.y = -9;
  }
  /** `friends`: [{x, z, y, h, v, S}] vehicles of friends. */
  update(dt, P, T, ev, friends = []) {
    this.t -= dt; if (this.t <= 0) { this.t = .45; this.scan(P, (...a) => T.path(...a)); } const n = Math.ceil(dt / .011), h = dt / n, S = P.S, me = P.onFoot ? { x: P.x, z: P.z, y: P.y, h: P.h, hw: .3, hl: .3, vx: P.vx * 1.3, vz: P.vz * 1.3, foot: 1 } : { hw: S.hw, hl: S.hl, y: P.y, h: P.h, give: P }, M = P.onFoot ? 45 : WEIGHT[P.type] || 1000;
    const V = []; for (const a of T.a) if (Math.abs(a.x - P.x) < 90 && Math.abs(a.z - P.z) < 90) V.push({ x: a.x, z: a.z, y: a.y, h: a.h, hw: SPEC[a.t].hw, hl: SPEC[a.t].hl, vx: Math.sin(a.h) * a.v + a.kx, vz: Math.cos(a.h) * a.v + a.kz, W: WEIGHT[a.t] || 1000, a }); for (const c of T.cops) V.push({ x: c.x, z: c.z, y: c.y, h: c.h, hw: SPEC.police.hw, hl: SPEC.police.hl, vx: Math.sin(c.h) * c.v, vz: Math.cos(c.h) * c.v, W: 1600 }); for (const f of friends) V.push({ x: f.x, z: f.z, y: f.y, h: f.h, hw: f.S.hw, hl: f.S.hl, vx: Math.sin(f.h) * f.v, vz: Math.cos(f.h) * f.v, W: 1000 });
    for (const o of this.b) {
      const d = Math.abs(o.x - P.x) + Math.abs(o.z - P.z); if (d < 9) { if (me.give) { me.x = P.x; me.z = P.z; me.vx = P.vx; me.vz = P.vz; } this.push(o, me, M, ev.knock); }
      for (const v of V) { const k = this.push(o, v, v.W, null); if (k > 1 && v.a && o.m > 100) { v.a.v *= .6; v.a.stun = Math.max(v.a.stun, .5); } }
      if (o.rest < 9) for (let i = 0; i < n; i++) this.fall(o, h);
    }
    // Two loose things push each other apart and pass their speed on.
    const L = this.b; for (let i = 0; i < L.length; i++) { const p = L[i]; if (p.rest >= 9) continue; for (const o of L) { if (o === p || (o.rest < 9 && o.x < p.x)) continue; const dx = o.x - p.x, dy = o.y - p.y, dz = o.z - p.z, rr = (p.r + p.b + o.r + o.b) * .5; if (Math.abs(dx) > rr || Math.abs(dz) > rr || Math.abs(dy) > p.b + o.b) continue; const l = Math.hypot(dx, dy, dz) || .01; if (l >= rr) continue; const nx = dx / l, ny = dy / l, nz = dz / l, vn = (p.vx - o.vx) * nx + (p.vy - o.vy) * ny + (p.vz - o.vz) * nz; if (o.rest >= 9 && vn < .7) continue; this.wake(o); const k = p.m / (p.m + o.m), s = (rr - l) * .3; o.x += nx * s * k; o.z += nz * s * k; p.x -= nx * s * (1 - k); p.z -= nz * s * (1 - k); if (vn > 0) { const j = 1.2 * vn; o.vx += nx * j * k; o.vy += ny * j * k; o.vz += nz * j * k; p.vx -= nx * j * (1 - k); p.vy -= ny * j * (1 - k); p.vz -= nz * j * (1 - k); } } }
    if (P.road && !P.onFoot && P.road.e.hump !== undefined) { const e = P.road.e, s = P.road.s - e.hump; if (this.he === e && this.hs * s < 0 && Math.abs(s - this.hs) < 4 && P.y < .6) { const v = Math.abs(P.vf); P.hv = (P.hv || 0) + Math.min(1.5, v * .12); P.pv = (P.pv || 0) - Math.min(.9, v * .06) * Math.sign(P.vf); if (v > 12.5 && !(P.vy > 0)) { P.y += .34; P.vy = Math.min(4.6, v * .17); } if (v > 5) ev.hump?.(v); } this.he = e; this.hs = s; } else this.he = null;
    for (const f of friends) if (Math.abs(f.v) > 2.4) for (const i of this.cand) if (i.t === 'thela' && !i.gone && touch(f.x, f.z, f.h, f.S.hw, f.S.hl, i.x, i.z, .85)) this.crush(i, Math.sin(f.h) * f.v, Math.cos(f.h) * f.v);
    this.flat = this.flat.filter((q) => (q.t += dt) < 1 || Math.hypot(q.i.x - P.x, q.i.z - P.z) < 170); this.fm.count = this.flat.length; this.fm.visible = this.flat.length > 0;
    if (this.fm.visible) { this.flat.forEach((q, n) => { const k = Math.min(1, q.t / .2), y = 1 - .93 * k * k + (q.t > .2 ? Math.max(0, .5 - q.t) * .12 * Math.abs(Math.sin(q.t * 22)) : 0), w = 1 + .28 * k; Q.setFromAxisAngle(UP, q.i.a + k * .25); M4.compose(OF.set(q.i.x, q.y + .035, q.i.z), Q, SC.set(w, y, w * .94)); this.fm.setMatrixAt(n, M4); }); SC.set(1, 1, 1); this.fm.instanceMatrix.needsUpdate = true; }
    this.draw(P);
  }
  draw(P) {
    const n = {}; for (const k in this.m) n[k] = 0;
    for (const o of this.b) { const m = this.m[o.k]; if (n[o.k] >= m.instanceMatrix.count || o.y < -5) continue; OF.set(0, -o.b, 0).applyQuaternion(o.q); M4.compose(OF.set(OF.x + o.x, OF.y + o.y, OF.z + o.z), o.q, SC); m.setMatrixAt(n[o.k], M4); m.instanceColor.array.set(o.col, n[o.k]++ * 3); }
    for (const k in this.m) { const m = this.m[k]; m.count = n[k]; m.visible = n[k] > 0; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
  }
  /** Friends don't drive through each other: only this player is moved, the friend's phone does the same over there. */
  friendly(P, friends) {
    if (P.onFoot) return 0; let hard = 0; const s = Math.sin(P.h), c = Math.cos(P.h);
    for (const f of friends) { if (Math.abs(f.x - P.x) > 12 || Math.abs(f.z - P.z) > 12 || Math.abs(f.y - P.y) > 1.6) continue; const l = f.S.hl - f.S.hw, fs = Math.sin(f.h), fc = Math.cos(f.h); for (const u of [0, 1, -1]) { const t = touch(P.x, P.z, P.h, P.S.hw, P.S.hl, f.x + fs * l * u, f.z + fc * l * u, f.S.hw); if (!t) continue; const [nx, nz, d] = t, m = (WEIGHT[P.type] || 1000), k = 1000 / (1000 + m); P.x -= nx * Math.min(d * .5, .12); P.z -= nz * Math.min(d * .5, .12); const vn = (P.vx - fs * f.v) * nx + (P.vz - fc * f.v) * nz; if (vn > 0) { P.vx -= nx * vn * k * 1.2; P.vz -= nz * vn * k * 1.2; P.yr = (P.yr || 0) + Math.max(-1, Math.min(1, (s * nz - c * nx) * vn * -.04)); hard = Math.max(hard, vn); } } } return hard;
  }
}
/** A turned rectangle against a circle: [direction x, z, depth] from the rectangle to the circle, or null. */
function touch(x, z, h, hw, hl, cx, cz, r) {
  const s = Math.sin(h), c = Math.cos(h), dx = cx - x, dz = cz - z, v = dx * s + dz * c, u = dx * c - dz * s; if (Math.abs(u) > hw + r || Math.abs(v) > hl + r) return null; const a = Math.max(-hw, Math.min(hw, u)), b = Math.max(-hl, Math.min(hl, v)); let p = u - a, q = v - b, l = Math.hypot(p, q), d;
  if (l > r) return null; if (l > 1e-4) { p /= l; q /= l; d = r - l; } else { const m = hw - Math.abs(u), n = hl - Math.abs(v); if (m < n) { p = Math.sign(u) || 1; q = 0; d = m + r; } else { p = 0; q = Math.sign(v) || 1; d = n + r; } } return [p * c + q * s, -p * s + q * c, d];
}
