// Friends in the same room, as they are seen: walking or driving beside the player, their names, and their marks on the maps.
import * as THREE from 'three';
import { SHIRT } from './face.js';
import { SPEC } from './models.js';
import { SHOUTS } from './room.js';
import { Player, wrap } from './sim.js';

const FAR = 520, AWAY = 6000, V = new THREE.Vector3();
export const tone = (f) => SHIRT[f.face.t] === '#f2efe6' ? '#8a8578' : SHIRT[f.face.t];
/** Has this friend's phone been silent for a while (another app, a call, no network)? */
export const quiet = (f) => performance.now() - f.at > AWAY;

export class Friends {
  constructor(world, scene, map, box) { Object.assign(this, { w: world, scene, map, box, a: new Map() }); }
  /** Where a friend is on this map right now, or null. */
  at(id) { const o = this.a.get(id); return o?.on ? o : null; }
  drop(id) { const o = this.a.get(id); if (!o) return; this.a.delete(id); o.tag.remove(); this.hide(o); }
  hide(o) { const p = o.p; if (!p) return; o.p = null; this.scene.remove(p.root, p.man); p.root.traverse((q) => q.geometry?.dispose()); p.man.geometry.dispose(); p.mat.dispose(); p.walkMat.m.dispose(); p.walkMat.depth.dispose(); }
  /** `here`: the inside the player is in, or ''. Only friends in the same one are seen there. */
  update(dt, list, eye, here, show) {
    for (const id of [...this.a.keys()]) if (!list.has(id)) this.drop(id);
    for (const f of list.values()) {
      let o = this.a.get(f.id); if (!o) { const tag = document.createElement('div'); tag.className = 'tag'; tag.innerHTML = '<q hidden></q><b></b><small></small>'; this.box.append(tag); o = { f, tag, x: 0, z: 0, y: 0, h: 0, v: 0, st: 0, on: false, look: -1 }; this.a.set(f.id, o); }
      const s = f.s, was = o.on; o.on = !!s && s.map === this.map; if (!o.on) { this.hide(o); o.tag.hidden = true; continue; }
      // Go on with the reported speed and steering between two messages (their arrival is too uneven to measure it), and slide over to where the friend really is.
      const age = Math.min(.45, (performance.now() - f.at) / 1000), go0 = s.how < 2 ? s.v : 0, vx = Math.sin(s.h) * go0, vz = Math.cos(s.h) * go0, vh = s.how ? 0 : go0 * Math.tan(s.st) / SPEC[s.type].wb;
      const tx = s.x + vx * age, tz = s.z + vz * age, th = s.h + Math.max(-2, Math.min(2, vh)) * age, d = Math.hypot(tx - o.x, tz - o.z), g = d > 40 || !was || o.inn !== s.inn ? 1 : 1 - Math.exp(-dt * 9); o.inn = s.inn; [o.mx, o.mz] = s.inn ? this.w.at(s.lon, s.lat) : [tx, tz]; const ox = o.x, oz = o.z; o.x += (tx - o.x) * g; o.z += (tz - o.z) * g; o.y += (s.y - o.y) * (g === 1 ? 1 : Math.min(1, dt * 12)); o.h = g === 1 ? th : wrap(o.h + wrap(th - o.h) * g); o.v += ((age >= .45 && quiet(f) ? 0 : s.v) - o.v) * Math.min(1, dt * 8); o.st += (s.st - o.st) * Math.min(1, dt * 8);
      const go = g === 1 ? 0 : ((o.x - ox) * Math.sin(o.h) + (o.z - oz) * Math.cos(o.h)), dist = Math.hypot(o.x - eye.x, o.z - eye.z), same = s.inn === here, near = same && s.how < 2 && dist < (o.p ? FAR + 40 : FAR) && show !== 'title';
      if (!near) this.hide(o); else { this.body(o, f, s); this.pose(o.p, o, s, go, dt); }
      this.tag(o, f, s, dist, same && show === 'play');
    }
  }
  body(o, f, s) {
    let p = o.p; if (!p) { p = o.p = new Player(this.w, this.scene); o.look = -1; o.key = ''; } if (o.look !== f.look) { o.look = f.look; p.setHero(f.g, f.face); } const key = s.type + s.col; if (s.how === 0 && o.key !== key) { o.key = key; p.setVehicle(s.type, s.col); }
    if (p.bare !== !!s.inn.startsWith('t')) p.barefoot(s.inn.startsWith('t')); p.root.visible = s.how === 0; p.man.visible = s.how === 1;
  }
  /** Sets the body without steering, walls or weight: the friend's own phone has already done that. */
  pose(p, o, s, go, dt) {
    p.x = o.x; p.z = o.z; p.y = o.y; p.h = o.h; p.vf = o.v; if (s.how === 1) { const v = Math.abs(o.v); p.phase += go * (3.5 - Math.min(1.5, v * .3)); p.idle = v > .3 ? 0 : (p.idle || 0) + dt; p.walkMat.u.act.value.set(p.phase, v < .15 ? 0 : Math.min(1.5, .55 + v * .16), o.wave > performance.now() ? 2 : p.idle > 1.5 ? 1 : 0); p.man.position.set(o.x, o.y + .12, o.z); p.man.rotation.y = o.h; return; }
    const two = p.type === 'bike' || p.type === 'cycle', S = p.S, aL = Math.tan(o.st) * o.v * o.v / S.wb; p.steer = o.st; p.spin = (p.spin || 0) + go / S.r; p.lean = two ? Math.max(-.62, Math.min(.62, -aL * .055)) : 0; p.roll = two ? 0 : Math.max(-.08, Math.min(.08, aL * .006)); p.ax = 0; const nx = Math.sin(o.h) * 1.4, nz = Math.cos(o.h) * 1.4, sl = (this.w.height(o.x + nx, o.z + nz, o.y + .2) - this.w.height(o.x - nx, o.z - nz, o.y + .2)) / 2.8;
    p.root.position.set(o.x, o.y, o.z); p.root.rotation.set(0, o.h, 0); p.root.rotateX(Math.max(-.12, Math.min(.12, -Math.atan(sl)))); p.body.rotation.set(0, 0, two ? p.lean : p.roll); for (const q of p.wheels) { q.x0 ??= q.position.x; q.rotation.set(0, q.front ? o.st * 1.1 : 0, p.lean); if (two) { q.position.x = -Math.sin(p.lean) * S.r; q.position.y = Math.cos(p.lean) * S.r; } q.children[0].rotation.x = p.spin * q.k; } p.rider?.update(dt, p);
  }
  tag(o, f, s, dist, show) { o.dist = dist; o.show = show && dist < 1500; o.top = s.how === 0 ? SPEC[s.type].ch + .75 : 2.25; const q = quiet(f), t = q ? 'थोरिक रुके हे' : dist > 60 ? `${dist < 1000 ? Math.round(dist / 10) * 10 + ' m' : (dist / 1000).toFixed(1) + ' km'}` : ''; if (o.t !== t || o.n !== f.n) { o.t = t; o.n = f.n; const [, b, m] = o.tag.children; b.textContent = f.n; m.textContent = t; o.tag.style.setProperty('--c', tone(f)); } }
  /** After the camera has moved: puts the names over the heads. */
  names(cam, W, H) {
    for (const o of this.a.values()) { if (!o.on) continue; let ok = o.show; if (ok) { V.set(o.x, o.y + o.top, o.z).project(cam); ok = V.z < 1 && Math.abs(V.x) < 1.05 && Math.abs(V.y) < 1.1; } if (o.tag.hidden === ok) o.tag.hidden = !ok; if (!ok) continue; const k = Math.max(.72, Math.min(1, 1.1 - o.dist / 160)); o.tag.style.transform = `translate(${((V.x + 1) / 2 * W).toFixed(1)}px,${((1 - V.y) / 2 * H).toFixed(1)}px) translate(-50%,-100%) scale(${k.toFixed(2)})`; }
  }
  /** A ready-made shout over the head, and a wave. */
  shout(f) { const o = this.a.get(f.id); if (!o) return; const q = o.tag.children[0]; q.textContent = SHOUTS[f.shout][0]; q.hidden = false; o.wave = performance.now() + 2600; clearTimeout(o.tq); o.tq = setTimeout(() => { q.hidden = true; }, 3500); }
}
