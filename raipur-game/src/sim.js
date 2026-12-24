// Driving, walking, traffic, people and police. No drawing decisions beyond placing the models.
import * as THREE from 'three';
import { U, canvas, ctex, rgb, paintOnly } from './geo.js';
import { SPEC, vehicleGeo, riderGeo, walkerGeo, wheel } from './models.js';

const cl = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
export { cl, wrap };

export class Player {
  constructor(world, scene, env) {
    this.w = world; this.scene = scene; this.x = this.z = this.y = this.h = this.vx = this.vz = this.vy = 0; this.steer = 0; this.onFoot = false; this.roll = this.pitch = 0; this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body); scene.add(this.root);
    this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .34, metalness: .15, envMapIntensity: 1 }); paintOnly(this.mat, { glow: true });
    this.walkMat = limbMat(); this.man = new THREE.Mesh(walkerGeo('shirt'), this.walkMat.m); this.man.visible = false; this.man.castShadow = true; scene.add(this.man); this.phase = 0; this.setVehicle('car', '#c5342b');
  }
  setVehicle(t, col) {
    this.type = t; this.col = col; const S = this.S = SPEC[t]; this.body.clear(); this.root.children.filter((o) => o !== this.body).forEach((o) => this.root.remove(o)); this.wheels = [];
    // Paint: multiply only the white parts, so glass, tyres and lights keep their own colours.
    const g = vehicleGeo(t, false).clone(), c = g.attributes.color, p = rgb(col); for (let i = 0; i < c.count; i++) if (c.getX(i) > .98 && c.getY(i) > .98 && c.getZ(i) > .98) c.setXYZ(i, ...p);
    const b = new THREE.Mesh(g, this.mat); b.castShadow = true; this.body.add(b); if (t !== 'bus' && t !== 'truck') { const y = { car: .58, suv: .59, police: .59, ambulance: .5, auto: .62, bike: .72 }[t]; for (const f of t === 'bike' || t === 'auto' ? [-1] : [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(t === 'bike' ? .26 : .5, .13), plate()); p.position.set(0, y, f * (S.hl + (t === 'auto' ? .04 : t === 'bike' ? .06 : .035))); p.rotation.y = f < 0 ? Math.PI : 0; this.body.add(p); } } if (t === 'bike') { const r = new THREE.Mesh(riderGeo(), this.w.plain); r.castShadow = true; this.body.add(r); }
    if (t !== 'truck') { const W = wheel(S.r, t === 'bike' ? .11 : t === 'bus' ? .26 : t === 'auto' ? .14 : .2), P = t === 'bike' ? [[0, .68], [0, -.62]] : t === 'auto' ? [[0, 1.02], [.56, -.95], [-.56, -.95]] : t === 'bus' ? [[1.06, 3.1], [-1.06, 3.1], [1.06, -2.9], [-1.06, -2.9]] : [[S.track, S.wb / 2], [-S.track, S.wb / 2], [S.track, -S.wb / 2], [-S.track, -S.wb / 2]]; for (const [x, z] of P) { const o = new THREE.Group(), q = new THREE.Mesh(W, this.w.plain); o.position.set(x, S.r, z); o.add(q); o.front = z > 0; this.root.add(o); this.wheels.push(o); q.castShadow = true; } }
  }
  get speed() { return Math.hypot(this.vx, this.vz); }
  put(x, z, h, y = 0) { Object.assign(this, { x, z, h, y, vx: 0, vz: 0, vy: 0, steer: 0 }); this.w.height(x, z, y); }
  step(dt, inp, ev) { this.onFoot ? this.walk(dt, inp) : this.drive(dt, inp, ev); }
  drive(dt, inp, ev) {
    const S = this.S, fx = Math.sin(this.h), fz = Math.cos(this.h); let vf = this.vx * fx + this.vz * fz, vl = this.vx * fz - this.vz * fx; // vl: sideways speed, + is left
    const air = this.y > this.gy + .25, lim = Math.min(.62, 9.5 * S.wb / (vf * vf + 4) + .035), want = inp.steer * lim; this.steer += cl(want - this.steer, -3.4 * dt, 3.4 * dt) * (Math.abs(want) < Math.abs(this.steer) ? 1.7 : 1);
    this.road = this.w.nearest(this.x, this.z, 16, 9, this.y); const off = !this.road || this.road.d > this.road.e.w / 2 + 1.4, top = S.top * (off ? .5 : 1);
    if (!air) {
      if (inp.gas > 0) vf += (vf < 0 ? 16 : S.acc * (1 - Math.max(0, vf) / top)) * inp.gas * dt;
      if (inp.brake > 0) vf += (vf > .4 ? -19 : vf > -8 ? -S.acc * .7 : 0) * inp.brake * dt;
      if (inp.gas <= 0 && inp.brake <= 0) vf -= Math.sign(vf) * Math.min(Math.abs(vf), (1.6 + Math.abs(vf) * .1) * dt); if (vf > top) vf -= (vf - top) * 2 * dt; if (inp.hand) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 5.5 * dt);
      const drift = inp.hand && Math.abs(vf) > 5, grip = drift ? 1.5 : Math.abs(vl) > 3.4 ? S.grip * .42 : S.grip; vl *= Math.exp(-grip * dt); let yr = vf * Math.tan(this.steer) / S.wb; if (drift) yr = yr * 1.45 + inp.steer * .55 * Math.sign(vf); yr = cl(yr, -2.5, 2.5); this.yr = (this.yr || 0) + (yr - (this.yr || 0)) * Math.min(1, dt * 11); this.h = wrap(this.h + this.yr * dt); this.slip = Math.abs(vl) > 2.6 || (drift && Math.abs(this.steer) > .05) ? Math.min(1, Math.abs(vl) / 6 + .25) : 0;
    } else this.slip = 0;
    // The car turns but its motion lags behind: that is what makes it slide.
    const nx = Math.sin(this.h), nz = Math.cos(this.h), mx = fx * vf + fz * vl, mz = fz * vf - fx * vl; vf = mx * nx + mz * nz; vl = mx * nz - mz * nx; const aL = (this.yr || 0) * vf;
    this.vx = nx * vf + nz * vl; this.vz = nz * vf - nx * vl; const ox = this.x, oz = this.z; this.x += this.vx * dt; this.z += this.vz * dt; this.vf = vf;
    this.collide(S, ev, ox, oz); this.ground(dt, ox, oz);
    const k = Math.min(1, dt * 8), acc = (inp.gas > 0 ? 1 : 0) - (inp.brake > 0 && vf > 1 ? 1.6 : 0); this.roll += ((this.type === 'bike' ? -aL * .055 : aL * .0075 * (this.type === 'auto' ? 1.8 : 1)) - this.roll) * k; this.pitch += (-acc * .014 - this.pitch) * k; this.spin = (this.spin || 0) + vf * dt / S.r;
    this.root.position.set(this.x, this.y, this.z); this.root.rotation.set(0, this.h, 0); const sl = (this.w.height(this.x + nx * 1.4, this.z + nz * 1.4, this.y + .2) - this.w.height(this.x - nx * 1.4, this.z - nz * 1.4, this.y + .2)) / 2.8; this.tilt = (this.tilt || 0) + (cl(-Math.atan(sl), -.12, .12) - (this.tilt || 0)) * k; this.root.rotateX(this.tilt);
    this.body.rotation.set(this.pitch, 0, cl(this.roll, -.6, .6)); this.body.position.y = (off ? Math.sin(this.spin * 1.7) * .018 * Math.min(1, Math.abs(vf) / 8) : 0); for (const o of this.wheels) { o.rotation.set(0, o.front ? this.steer * 1.1 : 0, this.type === 'bike' ? cl(this.roll, -.6, .6) : 0); o.children[0].rotation.x = this.spin; }
    this.off = off;
  }
  collide(S, ev, ox, oz) {
    const n = Math.max(1, Math.round(S.hl / S.hw)), nx = Math.sin(this.h), nz = Math.cos(this.h);
    for (let it = 0; it < 2; it++) for (let i = 0; i <= n; i++) { const o = (i / n * 2 - 1) * (S.hl - S.hw * .9), h = this.w.hit(this.x + nx * o, this.z + nz * o, S.hw, this.y); if (!h) continue; this.x += h[0] * h[2]; this.z += h[1] * h[2]; const vn = this.vx * h[0] + this.vz * h[1]; if (vn < 0) { this.vx -= h[0] * vn * 1.25; this.vz -= h[1] * vn * 1.25; const f = Math.min(1, -vn * .05); this.vx *= 1 - f; this.vz *= 1 - f; this.yr = (this.yr || 0) + cl((h[0] * nz - h[1] * nx) * Math.sign(o) * -vn * .05, -1, 1); if (-vn > 2.2) ev.crash?.(-vn, h[3]); } }
    if (this.y < 1 && !(this.road && this.road.d < this.road.e.w / 2 + 1) && this.w.inWater(this.x, this.z)) { this.x = ox; this.z = oz; if (this.speed > 3) ev.crash?.(4, 'water'); this.vx *= -.35; this.vz *= -.35; }
    const X = this.w.hx - 8, Z = this.w.hz - 8; if (Math.abs(this.x) > X || Math.abs(this.z) > Z) { this.x = cl(this.x, -X, X); this.z = cl(this.z, -Z, Z); this.vx *= .8; this.vz *= .8; ev.edge?.(); }
  }
  ground(dt, ox, oz) {
    let g = this.w.height(this.x, this.z, this.y); if (this.y > 1.2 && g < this.y - 1.2 && !this.vy) { // keep inside the parapet
      const p = this.w.nearest(ox, oz, 14, 9, this.y); if (p && p.y > .6) { const l = Math.max(0, p.e.w / 2 - 1), d = p.d || 1; this.x = p.x + (ox - p.x) / d * Math.min(d, l); this.z = p.z + (oz - p.z) / d * Math.min(d, l); const a = this.vx * p.dx + this.vz * p.dz; this.vx = p.dx * a * .97; this.vz = p.dz * a * .97; g = this.w.height(this.x, this.z, this.y); } }
    this.gy = g; if (this.y > g + .3) { this.vy = (this.vy || 0) - 22 * dt; this.y = Math.max(g, this.y + this.vy * dt); if (this.y === g) this.vy = 0; } else { this.vy = 0; this.y += (g - this.y) * Math.min(1, dt * 16); }
  }
  walk(dt, inp) {
    this.h = wrap(this.h + inp.steer * 2.6 * dt); const v = inp.gas > 0 ? (inp.hand ? 7.2 : 4.6) : inp.brake > 0 ? -2 : 0; this.wv = (this.wv || 0) + (v - (this.wv || 0)) * Math.min(1, dt * 9); const ox = this.x, oz = this.z; this.vx = Math.sin(this.h) * this.wv; this.vz = Math.cos(this.h) * this.wv; this.x += this.vx * dt; this.z += this.vz * dt; const h = this.w.hit(this.x, this.z, .35, this.y); if (h) { this.x += h[0] * h[2]; this.z += h[1] * h[2]; } this.road = this.w.nearest(this.x, this.z, 16, 9, this.y); if (this.y < 1 && !(this.road && this.road.d < this.road.e.w / 2 + 1) && this.w.inWater(this.x, this.z)) { this.x = ox; this.z = oz; } this.ground(dt, ox, oz); this.slip = 0; this.vf = this.wv;
    this.phase += this.wv * dt * 2.1; this.walkMat.u.ph.value = this.phase; this.walkMat.u.am.value = Math.min(1, Math.abs(this.wv) / 4); this.man.position.set(this.x, this.y + .12, this.z); this.man.rotation.y = this.h;
  }
  exit() { this.onFoot = true; const s = this.S.hw + .7; let x = this.x - Math.cos(this.h) * s, z = this.z + Math.sin(this.h) * s; if (this.w.hit(x, z, .4)) { x = this.x + Math.cos(this.h) * s; z = this.z - Math.sin(this.h) * s; } this.left = { t: this.type, c: this.col, x: this.x, z: this.z, h: this.h, y: this.y }; this.x = x; this.z = z; this.vx = this.vz = this.wv = 0; this.man.visible = true; }
  enter(t, c, x, z, h, y) { this.onFoot = false; this.man.visible = false; this.root.visible = true; this.setVehicle(t, c); this.put(x, z, h, y); }
}

function limbMat(inst) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true }), u = { ph: { value: 0 }, am: { value: 1 }, time: U.time };
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = 'attribute vec2 limb; uniform float ph, am, time;\n' + s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position; ${inst ? 'float P = time * 6.5 + instanceMatrix[3].x * 0. + float(gl_InstanceID) * 1.7;' : 'float P = ph;'} float A = sin(P) * .62 * am * limb.x; if (limb.y > 0.) { float dy = position.y - limb.y; transformed.y = limb.y + dy * cos(A); transformed.z = position.z * cos(A) - dy * sin(A); } transformed.y += abs(cos(P)) * .035 * am;`); }; paintOnly(m); return { m, u };
}

let plateM; function plate() { if (!plateM) plateM = new THREE.MeshLambertMaterial({ map: ctex(canvas(256, 64, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 64); x.strokeStyle = x.fillStyle = '#111'; x.lineWidth = 5; x.strokeRect(4, 4, 248, 56); x.font = '700 40px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('CG04 R 0001', 128, 35); })) }); return plateM; }
const TYPES = ['car', 'bike', 'auto', 'bike', 'car', 'suv', 'auto', 'bike', 'bus', 'truck', 'car', 'auto'];
export class Traffic {
  constructor(world, scene, q) {
    this.w = world; this.q = q; this.a = []; this.M = {}; this.cops = []; for (const t of Object.keys(SPEC)) { const m = new THREE.InstancedMesh(vehicleGeo(t, true), world.shiny, t === 'police' ? 4 : q.traffic); m.setColorAt(0, new THREE.Color(1, 1, 1)); m.frustumCulled = false; m.count = 0; m.castShadow = q.shadow > 0; scene.add(m); this.M[t] = m; }
    this.P = ['shirt', 'kurta', 'sari'].map((k) => { const m = new THREE.InstancedMesh(walkerGeo(k), limbMat(true).m, q.peds); m.setColorAt(0, new THREE.Color(1, 1, 1)); m.frustumCulled = false; m.count = 0; m.castShadow = q.shadow > 0; scene.add(m); return m; }); this.peds = [];
    // Soft shadow under every vehicle.
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 6, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,.62)'); g.addColorStop(.6, 'rgba(0,0,0,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); this.sh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), q.traffic + 10); this.sh.frustumCulled = false; this.sh.renderOrder = 1; scene.add(this.sh);
    // Head and tail lights at night.
    this.li = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: beam(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: .55 }), q.traffic + 6); this.li.frustumCulled = false; this.li.renderOrder = 2; scene.add(this.li); this.o = new THREE.Object3D(); this.c = new THREE.Color(); this.copT = 0;
  }
  path(e, dir, s, off) { // point on an edge, `off` metres to the left of travel
    s = cl(s, 0, e.len); const S = dir > 0 ? s : e.len - s; let i = 0; while (i < e.N - 2 && e.s[i + 1] < S) i++; const L = e.s[i + 1] - e.s[i] || 1, t = cl((S - e.s[i]) / L, 0, 1), dx = (e.x[i + 1] - e.x[i]) / L * dir, dz = (e.z[i + 1] - e.z[i]) / L * dir; return [e.x[i] + (e.x[i + 1] - e.x[i]) * t + dz * off, e.z[i] + (e.z[i + 1] - e.z[i]) * t - dx * off, dx, dz, e.y[i] + (e.y[i + 1] - e.y[i]) * t];
  }
  lane(e, t) { const b = SPEC[t].hw; return e.o ? (Math.random() - .35) * (e.w / 2 - b - .5) * 1.1 : cl(e.w / 4 + (Math.random() - .3) * .8, .2, e.w / 2 - b); }
  spawn(p, first) {
    for (let k = 0; k < 14; k++) { const a = Math.random() * 6.283, d = first ? 25 + Math.random() * 200 : 120 + Math.random() * 130, x = p.x + Math.sin(a) * d, z = p.z + Math.cos(a) * d; if (!first && Math.cos(a - this.camH) > .55 && d < 190) continue; const n = this.w.nearest(x, z, 60, Math.random() < .75 ? 3 : 5) || this.w.nearest(x, z, 40, 5); if (!n || n.e.len < 14 || n.e.w < 4.7) continue; if (Math.hypot(n.x - p.x, n.z - p.z) < (first ? 14 : 70)) continue; if (this.a.some((q) => Math.hypot(q.x - n.x, q.z - n.z) < 13)) continue;
      let t = TYPES[Math.random() * TYPES.length | 0]; if (n.e.k > 3 && (t === 'bus' || t === 'truck')) t = 'bike'; const dir = n.e.o ? 1 : Math.random() < .5 ? 1 : -1, s = dir > 0 ? n.s : n.e.len - n.s, off = this.lane(n.e, t), q = this.path(n.e, dir, s, off), C = SPEC[t].cols; return { t, c: C[Math.random() * C.length | 0], e: n.e, dir, s, off, x: q[0], z: q[1], y: q[4], h: Math.atan2(q[2], q[3]), v: 4, vm: .75 + Math.random() * .45, stun: 0, block: 0, kx: 0, kz: 0 }; }
    return null;
  }
  next(a) {
    const n = this.w.nodes[a.dir > 0 ? a.e.b : a.e.a], q = this.w.dirAt(a.e, n), big = a.t === 'bus' || a.t === 'truck'; let best = null, bs = -1e9; for (const e of n.e) { if (e === a.e) continue; const d = this.w.nodes[e.a] === n ? 1 : -1; if (e.o && d < 0) continue; if (e.w < 4.5) continue; const r = this.w.dirAt(e, n), dot = -(r[0] * q[0] + r[1] * q[1]); if (dot < -.75) continue; const sc = dot * 1.4 - Math.abs(e.k - Math.min(a.e.k, 3)) * .5 - (big && e.k > 3 ? 6 : 0) - (e.len < 9 && e.k > 3 ? 2 : 0) + Math.random() * 1.7; if (sc > bs) { bs = sc; best = [e, d]; } }
    if (!best) { if (a.e.o) return false; best = [a.e, -a.dir]; } a.e = best[0]; a.dir = best[1]; a.s = 0; a.off = this.lane(a.e, a.t); return true;
  }
  update(dt, P, ev, camH, now) {
    this.camH = camH; const L = this.a, sp = P.speed; if (L.length < this.q.traffic) { const n = this.spawn(P, this.fresh > 0); if (n) L.push(n); if (this.fresh > 0) this.fresh--; }
    for (let i = L.length - 1; i >= 0; i--) {
      const a = L[i], S = SPEC[a.t], dp = Math.hypot(a.x - P.x, a.z - P.z); if (dp > 290 || (a.block > 9 && dp > 60)) { L.splice(i, 1); continue; }
      const fx = Math.sin(a.h), fz = Math.cos(a.h); let want = Math.min(S.top * .62, [15, 13, 11, 9.5, 7, 6][a.e.k]) * a.vm; const left = a.e.len - a.s; if (left < 14) want = Math.min(want, 5 + left * .35);
      { const g = a.e.sg?.[a.dir > 0 ? 1 : 0]; a.wait = 0; if (g && left < 34 && left > g.back + S.hl - 1.5 && this.lights.state(g) < 2 && (left - g.back - S.hl > a.v * .55 || a.v < 3)) { a.wait = 1; want = Math.min(want, Math.max(0, (left - g.back - S.hl - .3) * .75)); } } let gap = 1e9, who = null; const see = (x, z, r, o) => { const dx = x - a.x, dz = z - a.z, f = dx * fx + dz * fz, l = Math.abs(dx * fz - dz * fx); if (f > 0 && f < 24 && l < S.hw + r + .25) { const g = f - S.hl - r; if (g < gap) { gap = g; who = o; } } };
      for (const b of L) if (b !== a && Math.abs(b.y - a.y) < 2) { if (Math.cos(b.h - a.h) < -.3 && Math.hypot(b.x - a.x, b.z - a.z) < 12) { if (i < L.indexOf(b)) continue; } see(b.x, b.z, SPEC[b.t].hw + (Math.cos(b.h - a.h) > .7 ? SPEC[b.t].hl * .8 : 0), b); } if (Math.abs(P.y - a.y) < 2) see(P.x, P.z, P.onFoot ? .5 : P.S.hw + .5, P); if (dp < 90) for (const s of this.w.solids.get(Math.floor((a.x + fx * 5) / 25) * 4096 + Math.floor((a.z + fz * 5) / 25)) || []) if (s[3] === 'cow') see(s[0], s[1], .7, 'cow');
      if (gap < 16) want = Math.min(want, Math.max(0, (gap - 1.6) * 1.1)); if (a.stun > 0) { a.stun -= dt; want = 0; }
      if (who?.wait && gap < 5) a.wait = 1; if (gap < 4 && a.v < .6 && !a.wait) { a.block += dt; if (who === P && !a.honk && a.block > 1.4) { a.honk = 1; ev.honk?.(a, dp); } if (a.block > 4 && who !== P) { a.off += (Math.random() - .5) * 2; a.s += .6; if (a.block > 6) a.block = 2; if (dp > 30 || who === 'cow') { a.x += fx * .8 * dt; a.z += fz * .8 * dt; want = Math.max(want, 1.4); } } } else { a.block = 0; if (gap > 8) a.honk = 0; }
      a.v += cl(want - a.v, -13 * dt, S.acc * .5 * dt); a.s += a.v * dt; if (a.s >= a.e.len && !this.next(a)) { L.splice(i, 1); continue; }
      if (P.type === 'ambulance' && !P.onFoot && dp < 34) { a.off += (Math.max(a.off, a.e.w / 2 - S.hw * .7) - a.off) * Math.min(1, dt * 1.6); a.v = Math.min(a.v, 5); }
      const q = this.path(a.e, a.dir, a.s, a.off), hd = this.path(a.e, a.dir, a.s + 3 + a.v * .35, a.off), k = Math.min(1, dt * (1.5 + a.v * .35)); const px = a.x, pz = a.z; a.x += (q[0] - a.x) * k + q[2] * a.v * dt * (1 - k); a.z += (q[1] - a.z) * k + q[3] * a.v * dt * (1 - k); a.x += a.kx * dt; a.z += a.kz * dt; a.kx *= Math.exp(-3 * dt); a.kz *= Math.exp(-3 * dt); a.y += (q[4] - a.y) * Math.min(1, dt * 6);
      if (a.v > .3) { const mx = a.x - px, mz = a.z - pz, th = Math.hypot(mx, mz) > .004 ? Math.atan2(mx * .5 + (hd[0] - a.x) * .5 * a.v * dt / 4, mz * .5 + (hd[1] - a.z) * .5 * a.v * dt / 4) : a.h; a.h = wrap(a.h + cl(wrap(th - a.h), -2.6 * dt, 2.6 * dt)); }
      if (!P.onFoot && Math.abs(P.y - a.y) < 2 && dp < 9) this.bump(P, a, S, ev);
    }
    this.police(dt, P, ev, now); this.people(dt, P, ev, sp); this.draw(P);
  }
  bump(P, a, S, ev) { // two circles each
    const ph = [Math.sin(P.h), Math.cos(P.h)], ah = [Math.sin(a.h), Math.cos(a.h)], pr = P.S.hw * 1.02, ar = S.hw * 1.02, po = P.S.hl - pr * .9, ao = S.hl - ar * .9;
    for (const u of [-1, 0, 1]) for (const v of S.hl > 3 ? [-1, -.5, 0, .5, 1] : [-1, 0, 1]) { const dx = P.x + ph[0] * po * u - a.x - ah[0] * ao * v, dz = P.z + ph[1] * po * u - a.z - ah[1] * ao * v, d = Math.hypot(dx, dz) || .01, o = pr + ar - d; if (o <= 0) continue; const nx = dx / d, nz = dz / d, heavy = S.hl > 3 || a.cop ? .85 : S.hw < .5 ? .25 : .55; P.x += nx * o * heavy; P.z += nz * o * heavy; if (!a.cop) { a.x -= nx * o * (1 - heavy); a.z -= nz * o * (1 - heavy); }
      const vn = (P.vx - ah[0] * a.v) * nx + (P.vz - ah[1] * a.v) * nz; if (vn < 0) { P.vx -= nx * vn * heavy * 1.15; P.vz -= nz * vn * heavy * 1.15; a.kx = (a.kx || 0) + nx * vn * (1 - heavy) * 1.6; a.kz = (a.kz || 0) + nz * vn * (1 - heavy) * 1.6; if (vn < -2.5) { a.stun = 1.6; a.v *= .3; ev.crash?.(-vn, a.cop ? 'police' : 'vehicle', a); } } }
  }
  // ----- police: follow the roads to the player, then drive straight at them -----
  police(dt, P, ev, now) {
    const want = P.heat >= 3 ? 3 : P.heat >= 2 ? 2 : P.heat >= 1 ? 1 : 0; this.copT -= dt;
    if (this.cops.length < want && this.copT <= 0) { const a = Math.random() * 6.283, n = this.w.nearest(P.x + Math.sin(a) * 130, P.z + Math.cos(a) * 130, 70, 5); if (n && Math.hypot(n.x - P.x, n.z - P.z) > 60) { this.cops.push({ cop: 1, x: n.x, z: n.z, y: n.y, h: Math.atan2(n.dx, n.dz), v: 6, t: 'police', c: '#f4f5f7', route: null, rt: 0, off: 0 }); this.copT = 3; ev.siren?.(); } else this.copT = .4; }
    if (!want && this.cops.length && this.cops.every((c) => Math.hypot(c.x - P.x, c.z - P.z) > 60)) this.cops.length = 0;
    let near = 1e9; for (let i = this.cops.length - 1; i >= 0; i--) { const c = this.cops[i], d = Math.hypot(P.x - c.x, P.z - c.z), S = SPEC.police; near = Math.min(near, d); if (d > 330) { this.cops.splice(i, 1); this.copT = 4; continue; } let tx = P.x + P.vx * .4, tz = P.z + P.vz * .4; c.rt -= dt;
      if (want && d > 26) { if (c.rt <= 0) { c.route = this.route(c.x, c.z, P.x, P.z, c.y); c.ri = 0; c.rt = 1.6 + Math.random() * .6; } const r = c.route; if (r && r.length > 2) { while (c.ri < r.length - 1 && Math.hypot(r[c.ri][0] - c.x, r[c.ri][1] - c.z) < 7 + c.v * .3) c.ri++; tx = r[c.ri][0]; tz = r[c.ri][1]; } }
      let dh = wrap(Math.atan2(tx - c.x, tz - c.z) - c.h), wv = want ? Math.min(S.top * .92, 9 + d * .35 + P.speed * .9) : 5; if (Math.abs(dh) > .5) wv = Math.min(wv, 9); if (d < 9) wv = Math.min(wv, P.speed + 1.5); if (!want) dh = 0; if (c.back > 0) { c.back -= dt; wv = -5; dh = -dh; }
      c.v += cl(wv - c.v, -16 * dt, S.acc * dt); c.h = wrap(c.h + cl(dh * 3, -2.1, 2.1) * dt * cl(Math.abs(c.v) / 5, 0, 1) * Math.sign(c.v || 1)); const ox = c.x, oz = c.z; c.x += Math.sin(c.h) * c.v * dt; c.z += Math.cos(c.h) * c.v * dt; for (const o of [-1.2, 1.2]) { const h = this.w.hit(c.x + Math.sin(c.h) * o, c.z + Math.cos(c.h) * o, .85, c.y); if (h) { c.x += h[0] * h[2]; c.z += h[1] * h[2]; c.v *= .93; } } if (Math.hypot(c.x - ox, c.z - oz) < .25 * Math.abs(c.v) * dt + .002 && d > 8) { c.stuck = (c.stuck || 0) + dt; if (c.stuck > .8) { c.back = 1.1; c.stuck = 0; } } else c.stuck = 0; c.y += (this.w.height(c.x, c.z, c.y + .4) - c.y) * Math.min(1, dt * 10);
      for (const b of this.cops) if (b !== c) { const dx = c.x - b.x, dz = c.z - b.z, l = Math.hypot(dx, dz); if (l < 3 && l > .01) { c.x += dx / l * (3 - l) * .5; c.z += dz / l * (3 - l) * .5; } } if (!P.onFoot && d < 9 && Math.abs(P.y - c.y) < 2) this.bump(P, c, S, { crash: (v, k) => ev.crash?.(v * .5, 'police') }); }
    this.copD = near;
  }
  /** Shortest drive between two points, as a list of [x, z]. */
  route(x0, z0, x1, z1, y0 = 0) {
    const W = this.w, A = W.nearest(x0, z0, 120, 9, y0) || W.nearest(x0, z0, 200), B = W.nearest(x1, z1, 120); if (!A || !B) return null; const g = new Map(), from = new Map(), heap = [], push = (f, n) => { let i = heap.length; heap.push([f, n]); while (i) { const p = i - 1 >> 1; if (heap[p][0] <= f) break; heap[i] = heap[p]; i = p; } heap[i] = [f, n]; }, pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= l[0]) break; heap[i] = heap[c]; i = c; } heap[i] = l; } return t; };
    const H = (n) => Math.hypot(W.nodes[n].x - B.x, W.nodes[n].z - B.z), seed = (n, d) => { if (d < (g.get(n) ?? 1e9)) { g.set(n, d); from.set(n, null); push(d + H(n), n); } }; seed(A.e.b, A.e.len - A.s); if (!A.e.o) seed(A.e.a, A.s); const done = new Set(); let end = null; const ga = B.e.a, gb = B.e.o ? -1 : B.e.b; let it = 0;
    if (A.e === B.e && (!A.e.o || B.s > A.s)) return this.cut(A.e, A.s, B.s);
    while (heap.length && it++ < 9000) { const [, n] = pop(); if (done.has(n)) continue; done.add(n); if (n === ga || n === gb) { end = n; break; } const G = g.get(n); for (const e of W.nodes[n].e) { const f = e.a === n; if (!f && e.o) continue; const o = f ? e.b : e.a, d = G + e.len * [1, 1, 1.05, 1.1, 1.4, 1.7][e.k]; if (d < (g.get(o) ?? 1e9)) { g.set(o, d); from.set(o, [n, e, f]); push(d + H(o), o); } } }
    if (end === null) return null; const parts = []; let n = end; for (;;) { const f = from.get(n); if (!f) break; const p = []; for (let i = 0; i < f[1].N; i++) { const j = f[2] ? i : f[1].N - 1 - i; p.push([f[1].x[j], f[1].z[j]]); } parts.push(p); n = f[0]; } const out = this.cut(A.e, A.s, n === A.e.b ? A.e.len : 0); parts.reverse().forEach((p) => out.push(...p)); out.push(...this.cut(B.e, end === B.e.a ? 0 : B.e.len, B.s)); return out;
  }
  cut(e, a, b) { const o = [], p = this.path(e, 1, a, 0), q = this.path(e, 1, b, 0); o.push([p[0], p[1]]); const I = [...Array(e.N).keys()].filter((i) => e.s[i] > Math.min(a, b) && e.s[i] < Math.max(a, b)); if (a > b) I.reverse(); for (const i of I) o.push([e.x[i], e.z[i]]); o.push([q[0], q[1]]); return o; }
  // ----- people on foot. They always jump clear. -----
  people(dt, P, ev, sp) {
    const L = this.peds; if (L.length < this.q.peds) { const a = Math.random() * 6.283, d = 25 + Math.random() * 60, n = this.w.nearest(P.x + Math.sin(a) * d, P.z + Math.cos(a) * d, 30, 5); if (n && !n.e.br && n.e.len > 10) { const s = Math.random() < .5 ? 1 : -1, dir = Math.random() < .5 ? 1 : -1; L.push({ e: n.e, dir, s: dir > 0 ? n.s : n.e.len - n.s, off: s * (n.e.w / 2 + (n.e.k <= 2 ? 1 : .1)), k: Math.random() * 3 | 0, c: ['#d9482b', '#2f6fae', '#e8b53a', '#3f8f5f', '#c04a8a', '#f0ece0', '#6a4a9a', '#1f8a8a'][Math.random() * 8 | 0], v: 1 + Math.random() * .5, jump: 0, x: n.x, z: n.z, jx: 0, jz: 0, new: 1 }); } }
    for (let i = L.length - 1; i >= 0; i--) { const p = L[i]; p.s += p.v * dt * (p.jump > 0 ? 0 : 1); if (p.s > p.e.len) { p.dir *= -1; p.s = 0; p.off *= -1; } const q = this.path(p.e, p.dir, p.s, p.off); if (p.jump > 0) { p.jump -= dt; p.x += p.jx * dt; p.z += p.jz * dt; const h = this.w.hit(p.x, p.z, .4); if (h) { p.x += h[0] * h[2]; p.z += h[1] * h[2]; } } else { const k = p.new ? 1 : Math.min(1, dt * 3); p.new = 0; p.x += (q[0] - p.x) * k; p.z += (q[1] - p.z) * k; p.h = Math.atan2(q[2], q[3]); if (this.w.hit(p.x, p.z, .1)) { L.splice(i, 1); continue; } } const dx = p.x - P.x, dz = p.z - P.z, d = Math.hypot(dx, dz); if (d > 105) { L.splice(i, 1); continue; }
      if (!P.onFoot && sp > 3.5 && p.jump <= 0 && d < 3 + sp * .42) { const vx = P.vx / sp, vz = P.vz / sp, f = dx * vx + dz * vz, l = dx * vz - dz * vx; if (f > -1 && Math.abs(l) < P.S.hw + 1.1) { const s = l >= 0 ? 1 : -1, need = (P.S.hw + 1.7 - Math.abs(l)) / Math.max(.18, Math.min(.5, f / sp)); p.jump = .55; p.jx = vz * s * Math.min(14, need); p.jz = -vx * s * Math.min(14, need); p.h = Math.atan2(p.jx, p.jz); if (f < 5) ev.scare?.(p); } }
      const r = P.onFoot ? .6 : P.S.hw + .35; if (d < r && !P.onFoot) { p.x += dx / (d || 1) * (r - d + .3); p.z += dz / (d || 1) * (r - d + .3); } }
  }
  /** True for a vehicle that would stand between the camera and the player and hide the view. */
  blocks(a) { const e = this.eye; if (!e) return false; const S = SPEC[a.t], dx = a.x - e.x, dz = a.z - e.z, s = Math.sin(a.h), c = Math.cos(a.h); if (Math.abs(dx * s + dz * c) < S.hl + 1.6 && Math.abs(dx * c - dz * s) < S.hw + 1) return true; const px = this.at.x - e.x, pz = this.at.z - e.z, l = Math.hypot(px, pz) || 1, t = (dx * px + dz * pz) / l; return S.ch > 1.7 && t > 0 && t < l - 1 && Math.abs(dx * pz - dz * px) / l < S.hw + 1.2; }
  draw(P) {
    const n = {}, o = this.o; for (const t in this.M) n[t] = 0; let s = 0, l = 0; const night = U.night.value > .3; const shade = (x, y, z, h, S) => { o.position.set(x, y + .19, z); o.rotation.set(0, h, 0); o.scale.set(S.hw * 2.7, 1, S.hl * 2.35); o.updateMatrix(); this.sh.setMatrixAt(s++, o.matrix); if (night) { const L = 13; o.position.set(x + Math.sin(h) * (S.hl + L / 2 - .4), y + .22, z + Math.cos(h) * (S.hl + L / 2 - .4)); o.scale.set(8, 1, L); o.updateMatrix(); this.li.setMatrixAt(l++, o.matrix); } };
    for (const a of [...this.a, ...this.cops]) { const m = this.M[a.t]; if (n[a.t] >= m.instanceMatrix.count || this.blocks(a)) continue; o.position.set(a.x, a.y, a.z); o.rotation.set(0, a.h, 0); o.scale.set(1, 1, 1); o.updateMatrix(); m.setMatrixAt(n[a.t], o.matrix); const c = rgb(a.c); this.c.setRGB(c[0], c[1], c[2], THREE.LinearSRGBColorSpace); m.setColorAt(n[a.t]++, this.c); if (s < this.q.traffic + 9) shade(a.x, a.y, a.z, a.h, SPEC[a.t]); }
    if (!P.onFoot || P.root.visible) shade(P.root.position.x, P.root.position.y, P.root.position.z, P.root.rotation.y, P.S); for (const t in this.M) { const m = this.M[t]; m.count = n[t]; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } this.sh.count = s; this.sh.instanceMatrix.needsUpdate = true; this.li.count = l; this.li.instanceMatrix.needsUpdate = true;
    const k = [0, 0, 0]; for (const p of this.peds) { const m = this.P[p.k]; o.position.set(p.x, .12 + (p.jump > 0 ? Math.sin((.55 - p.jump) / .55 * 3.14) * .5 : 0), p.z); o.rotation.set(0, p.h || 0, 0); o.scale.set(1, 1, 1); o.updateMatrix(); m.setMatrixAt(k[p.k], o.matrix); const c = rgb(p.c); this.c.setRGB(c[0], c[1], c[2], THREE.LinearSRGBColorSpace); m.setColorAt(k[p.k]++, this.c); } this.P.forEach((m, i) => { m.count = k[i]; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; });
  }
}
function beam() { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'); const d = x.createImageData(64, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 64; i++) { const t = j / 127, w = .16 + t * .8, u = Math.abs(i / 31.5 - 1) / w, a = Math.max(0, 1 - u * u) * Math.min(1, t * 9) * (1 - t) ** 1.3, k = (j * 64 + i) * 4; d.data[k] = 255; d.data[k + 1] = 232; d.data[k + 2] = 180; d.data[k + 3] = a * 255; } x.putImageData(d, 0, 0); return new THREE.CanvasTexture(c); }
