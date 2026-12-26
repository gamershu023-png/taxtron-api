// Lane cricket on an open ground: two overs, three wickets, one button. The nearer the press is to the moment the ball
// reaches the bat, the better the shot; an early press pulls the ball to the left, a late one sends it to the right.
import * as THREE from 'three';
import { MB, rgb, canvas, ctex, FONT } from './geo.js';

export const BALLS = 12, OUTS = 3;
const V0 = -9, BAT = -8.3, END = 9, WOOD = rgb('#d8b27a'), rnd = (a, b) => a + Math.random() * (b - a);
const KIT = ['#e8e2d2', '#3a6ea5', '#d8a03a', '#4a8f4a', '#c9d6e6', '#b8327a', '#8a5fb0'];

export class Cricket {
  /** Finds an open round near `hub` and lays the pitch there. Must run before the first chunk is built, so that no tree grows on it. */
  constructor(W, scene, hub) {
    this.W = W; this.on = false; this.R = 0; this.hi = W.oval?.hi || 'गली किरकेट'; const own = W.oval, up = own ? .035 : 0; /* own: a stadium with its own grass and board */ if (own) Object.assign(this, { x: own.x, z: own.z, R: own.R, h: 0, up }); else this.find(hub); if (!this.R) return;
    const { x, z, R, h } = this, s = Math.sin(h), c = Math.cos(h); this.at = (u, v) => [x + s * v - c * u, z + c * v + s * u]; W.open.push([x, z, R + 1]);
    const m = new MB(), WH = rgb('#f4f1e8'), box = (u, y, v, a, b, d, col) => { const [X, Z] = this.at(u, v); m.box(X, y && y + up, Z, a, y ? b : b + up, d, col, h); };
    box(0, 0, 0, 2.6, .035, 22, rgb('#b9966a')); for (const v of [V0, -V0]) { box(0, .036, v + Math.sign(-v) * 1.2, 2.5, .006, .06, WH); box(0, .036, v, 2.5, .006, .06, WH); for (const u of [-.11, 0, .11]) box(u, .03, v, .035, .72, .035, WOOD); }
    for (let k = 0; k < 44; k++) { const a = k / 44 * 6.283; m.box(x + Math.sin(a) * R, 0, z + Math.cos(a) * R, .16, .07, 1.1, WH, a + Math.PI / 2); }
    const [bx, bz] = this.at(R + .6, 4); if (!own) for (const d of [-1.5, 1.5]) m.box(bx + s * d, 0, bz + c * d, .1, 2.6, .1, rgb('#6b4a30'), h);
    this.g = new THREE.Group(); this.g.add(new THREE.Mesh(m.geo(), W.still)); const t = ctex(canvas(512, 192, (q) => { q.fillStyle = '#17653a'; q.fillRect(0, 0, 512, 192); q.strokeStyle = '#fff'; q.lineWidth = 8; q.strokeRect(8, 8, 496, 176); q.fillStyle = '#fff'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = `700 82px ${FONT}`; q.fillText('गली किरकेट', 256, 82); q.font = `700 32px ${FONT}`; q.fillText('LANE CRICKET', 256, 146); }));
    const b = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.28), new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide })); b.position.set(bx, 1.95, bz); b.rotation.y = h + Math.PI / 2; if (!own) this.g.add(b); scene.add(this.g);
    const k = new MB(); k.box(0, -.32, 0, .034, .36, .034, rgb('#2b2b2e')); k.box(0, -.9, 0, .035, .6, .115, WOOD); this.bat = new THREE.Mesh(k.geo(), W.plain); this.hold = new THREE.Group(); this.bat.position.set(-.21, .82, .1); this.hold.add(this.bat);
    this.ball = new THREE.Mesh(new THREE.SphereGeometry(.075, 10, 8), new THREE.MeshLambertMaterial({ color: '#d6e02a', emissive: '#4a4e08' })); this.dot = new THREE.Mesh(new THREE.CircleGeometry(.12, 12).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .35 })); scene.add(this.hold, this.ball, this.dot); this.hold.visible = this.ball.visible = this.dot.visible = false;
    const spots = [[0, 14], [-2.7, V0 - 1.8], [-R * .5, 5], [R * .5, 6], [-R * .62, -6], [R * .62, -5], [R * .12, R * .8]]; this.men = spots.map(([u, v], i) => { const [X, Z] = this.at(u, v), f = { x: X, z: Z, u, v, u0: u, v0: v, k: 0, c: KIT[i], h: 0, ph: i, sv: 0, talk: 0, jump: 0 }; W.sites.folk.unshift(f); return f; }); this.men.forEach((f) => this.face(f, 0, 0));
    const n = W.nearest(x, z, 160, 6) || W.nearest(x, z, 300); this.road = { id: null, x: n.x, z: n.z, e: n.e, dx: n.dx, dz: n.dz };
  }
  find(hub) {
    const W = this.W; for (const R of [23, 20, 17]) for (let r = 30; r < 1100; r += 14) for (let k = 0, N = Math.ceil(r / 5); k < N; k++) {
      const a = k / N * 6.283, x = hub.x + Math.sin(a) * r, z = hub.z + Math.cos(a) * r, n = W.nearest(x, z, R + 14); if ((n && n.d < n.e.w / 2 + R + 1.5) || W.byGate(x, z) || W.hit(x, z, R + 1) || W.inWater(x, z) || [...W.places, ...W.homes].some((p) => Math.hypot(p.x - x, p.z - z) < R + 26)) continue;
      let ok = true; for (let i = 0; i < 12 && ok; i++) ok = !W.inWater(x + Math.sin(i * .524) * R, z + Math.cos(i * .524) * R) && !W.byGate(x + Math.sin(i * .524) * R, z + Math.cos(i * .524) * R); if (ok) { Object.assign(this, { x, z, R, h: 0 }); return; }
    }
  }
  face(f, u, v) { const [x, z] = this.at(u, v); f.h = Math.atan2(x - f.x, z - f.z); }
  put(f, u, v) { f.u = u; f.v = v; [f.x, f.z] = this.at(u, v); }
  /** Walks a fielder towards a spot; true once there. */
  go(f, u, v, sp, dt) { const du = u - f.u, dv = v - f.v, d = Math.hypot(du, dv); if (d < .25) { f.sv = 0; return true; } this.face(f, u, v); const k = Math.min(1, sp * dt / d); this.put(f, f.u + du * k, f.v + dv * k); f.sv = sp; f.ph += sp * dt * 1.9; return false; }
  start() { this.on = true; this.runs = 0; this.out = 0; this.n = 0; this.say = null; this.over = false; this.hold.visible = true; this.look = new THREE.Vector3(...this.p3(0, 1, 4)); this.next(1.4); }
  stop() { if (!this.on) return; this.on = false; this.hold.visible = this.ball.visible = this.dot.visible = false; for (const f of this.men) { this.put(f, f.u0, f.v0); f.sv = 0; this.face(f, 0, 0); } }
  p3(u, y, v) { const [x, z] = this.at(u, v); return [x, y + (this.up || 0), z]; }
  next(wait) { this.ph = 'wait'; this.t = -wait; this.sw = -1; this.res = null; this.line = Math.random() < .62 ? rnd(-.1, .12) : rnd(.24, .5); this.T = (Math.random() < .2 ? 1.35 : rnd(1.08, 1.2)) - this.n * .022; }
  /** The one button. Returns true when the bat was swung. */
  swing() {
    if (!this.on || this.over || this.sw >= 0) return false; this.sw = 0; if (this.ph !== 'ball') return true; const e = this.t - this.T, a = Math.abs(e); this.e = e; if (a > .27) return true;
    const side = Math.max(-1, Math.min(1, e / .2)), r = Math.random(); let run = a < .055 ? 6 : a < .11 ? 4 : a < .19 ? (r < .5 ? 2 : 1) : r < .45 ? 1 : 0, caught = a >= .19 && r > .62; if (a < .055 && r < .12) run = 4;
    const ang = side * 1.25 + rnd(-.22, .22) + (a < .055 ? rnd(-.5, .5) : 0), D = caught ? rnd(8, 12) : { 6: this.R + 13, 4: this.R + 5, 2: 15, 1: 11, 0: 5 }[run] + 8 * Math.max(0, Math.cos(ang)) * (run > 2 ? 1 : .3), b = this.pos();
    this.res = { run, caught, hit: 1, ang, D, H: caught ? 6.5 : run === 6 ? 9.5 : run === 4 ? 1.2 : .5, T: caught ? 1.7 : run === 6 ? 2.3 : run === 4 ? 1.5 : 1.3, b }; this.ph = 'fly'; this.t = 0; this.snd = 'bat';
    const u = b[0] + Math.sin(ang) * D, v = b[2] + Math.cos(ang) * D; this.to = [u, v]; this.fm = this.men.slice(2).concat(this.men[0]).sort((p, q) => Math.hypot(p.u - u, p.v - v) - Math.hypot(q.u - u, q.v - v))[0]; return true;
  }
  /** Ball in the pitch's own directions: right, up, forward. */
  pos() {
    if (this.ph === 'ball') { const s = this.t / this.T, v = END - .6 + (BAT - END + .6) * s, k = .7, y = s < k ? 2.05 * (1 - (s / k) ** 2) + .07 : .07 + 1.05 * Math.sin(Math.min(1, (s - k) / .75) * 1.75) * .8; return [.35 + (this.line - .35) * Math.min(1, s), Math.max(.07, y), v]; }
    const r = this.res; if (r?.hit) { const s = Math.min(1, this.t / r.T), q = r.run === 6 || r.caught ? s : 1 - (1 - s) ** 1.8, y = r.run === 6 || r.caught ? r.b[1] * (1 - s) + 4 * r.H * s * (1 - s) + (r.caught ? 1.3 * s : 0) : Math.abs(Math.sin(s * 7.5)) * r.H * (1 - s) ** 1.4 + .07; return [r.b[0] + Math.sin(r.ang) * r.D * q, Math.max(.07, y), r.b[2] + Math.cos(r.ang) * r.D * q]; }
    return [this.line, .5, V0 - 3];
  }
  /** One frame. `tell(kind, runs)` reports each ball: 'six', 'four', 'run', 'dot', 'bowled', 'caught', 'miss'. */
  step(dt, P, tell) {
    this.t += dt; const M = this.men, B = M[0], end = (kind, run = 0) => { this.runs += run; if (kind === 'bowled' || kind === 'caught') this.out++; this.n++; this.ph = 'dead'; this.t = 0; tell(kind, run); };
    if (this.ph === 'wait') { const back = this.t < -.05 ? this.go(B, .5, 15, 5, dt) : false; if (back) this.face(B, 0, V0); for (const f of M.slice(1)) if (this.go(f, f.u0, f.v0, 4, dt)) this.face(f, 0, V0); if (this.t >= 0) { this.ph = 'run'; this.t = 0; } }
    else if (this.ph === 'run') { if (this.go(B, .5, END, 6.5, dt)) { this.ph = 'ball'; this.t = 0; this.snd = 'bowl'; } }
    else if (this.ph === 'ball') { if (this.t > this.T + .16) { const on = Math.abs(this.line) < .17; this.snd = on ? 'wood' : ''; end(on ? 'bowled' : this.sw >= 0 ? 'miss' : 'dot'); } }
    else if (this.ph === 'fly') { const r = this.res; if (r.run < 6 && this.fm) this.go(this.fm, Math.max(-this.R, Math.min(this.R, this.to[0])), Math.max(-this.R, Math.min(this.R, this.to[1])), r.caught ? 9 : r.run === 4 ? 5 : 6.5, dt); if (this.t > r.T) end(r.caught ? 'caught' : r.run === 6 ? 'six' : r.run === 4 ? 'four' : r.run ? 'run' : 'dot', r.caught ? 0 : r.run); }
    else if (this.ph === 'dead') { if (this.t > 1.5 && !this.over) { if (this.n >= BALLS || this.out >= OUTS) this.over = true; else this.next(1.1); } }
    // hero, bat and ball
    if (this.sw >= 0) { this.sw += dt; if (this.sw > .8 && this.ph !== 'dead' && this.ph !== 'fly') this.sw = .8; } const w = this.sw < 0 ? 0 : this.sw < .13 ? this.sw / .13 : 1, back = this.ph === 'ball' && this.sw < 0 ? Math.min(1, this.t * 3) : 0, [X, Z] = this.at(-.42, V0 + .55);
    P.x = X; P.z = Z; P.y = 0; P.h = this.h; P.vx = P.vz = P.vf = 0; const y = this.h - 1.25 + w * 1.5; P.man.visible = true; P.man.position.set(X, .03, Z); P.man.rotation.y = y; P.walkMat.u.act.value.set(0, 0, 0); this.hold.position.set(X, .03, Z); this.hold.rotation.y = y; this.bat.rotation.set(-.35, 0, w ? -1.2 + w * 3.1 : -.25 - back * .95);
    const b = this.pos(), show = this.ph === 'ball' || this.ph === 'fly' || (this.ph === 'dead' && this.res?.hit && !this.res.caught); this.ball.visible = this.dot.visible = show; if (show) { this.ball.position.set(...this.p3(...b)); this.dot.position.set(...this.p3(b[0], .05, b[2])); }
  }
  camera(cam, dt) {
    const tall = cam.aspect < .8, far = this.ph === 'fly' || (this.ph === 'dead' && this.res?.hit), b = far ? this.pos() : [0, 1.0, 5], k = Math.min(1, dt * (far ? 5 : 4)); this.look.lerp(new THREE.Vector3(...this.p3(b[0] * .8, Math.max(.8, b[1] * .8), Math.max(-4, b[2]))), k); cam.position.set(...this.p3(tall ? .7 : .95, tall ? 2.5 : 2.1, V0 - (tall ? 4.6 : 3.7))); cam.lookAt(this.look); const f = tall ? 66 : 52; if (Math.abs(cam.fov - f) > .1) { cam.fov += (f - cam.fov) * Math.min(1, dt * 5); cam.updateProjectionMatrix(); }
  }
}
