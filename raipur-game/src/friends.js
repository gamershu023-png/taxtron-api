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

/** [x, z, heading, speed] of a friend at this moment. */
function where(f, s) {
  const far = Math.max(.5, Math.min(2.2, (f.gap || 0) * 1.4)), T = Math.max(0, Math.min(far, (performance.now() - s.t - f.off + f.lag) / 1000)); if (s.how > 1) return [s.x, s.z, s.h, 0]; let v = s.v + (f.acc || 0) * Math.min(T, .25); if (v * s.v < 0) v = 0; const a = (s.v + v) / 2, w = s.how ? 0 : Math.max(-2, Math.min(2, a * Math.tan(s.st) / SPEC[s.type].wb, .7 / T), -.7 / T);
  if (Math.abs(w) < .02) return [s.x + Math.sin(s.h) * a * T, s.z + Math.cos(s.h) * a * T, s.h + w * T, v]; const h = s.h + w * T; return [s.x + (Math.cos(s.h) - Math.cos(h)) * a / w, s.z + (Math.sin(h) - Math.sin(s.h)) * a / w, h, v];
}

export class Friends {
  constructor(world, scene, map, box) { Object.assign(this, { w: world, scene, map, box, a: new Map() }); }
  /** Where a friend is on this map right now, or null. */
  at(id) { const o = this.a.get(id); return o?.on ? o : null; }
  /** Friends' vehicles that are seen here. */
  cars() { const l = []; for (const o of this.a.values()) if (o.on && o.p && o.f.s?.how === 0 && !o.f.s.inn) l.push({ x: o.x, z: o.z, y: o.y, h: o.h, v: o.v, S: SPEC[o.f.s.type] }); return l; }
  drop(id) { const o = this.a.get(id); if (!o) return; this.a.delete(id); o.tag.remove(); this.hide(o); }
  hide(o) { const p = o.p; if (!p) return; o.p = null; this.scene.remove(p.root, p.man); p.root.traverse((q) => q.geometry?.dispose()); p.man.geometry.dispose(); p.mat.dispose(); p.walkMat.m.dispose(); p.walkMat.depth.dispose(); }
  /** `here`: the inside the player is in, or ''. Only friends in the same one are seen there. */
  update(dt, list, eye, here, show) {
    for (const id of [...this.a.keys()]) if (!list.has(id)) this.drop(id);
    for (const f of list.values()) {
      let o = this.a.get(f.id); if (!o) { const tag = document.createElement('div'); tag.className = 'tag'; tag.innerHTML = '<q hidden></q><b></b><small></small>'; this.box.append(tag); o = { f, tag, x: 0, z: 0, y: 0, h: 0, v: 0, st: 0, on: false, look: -1 }; this.a.set(f.id, o); }
      const s = f.s, was = o.on; o.on = !!s && s.map === this.map; if (!o.on) { this.hide(o); o.tag.hidden = true; continue; }
      // Where the friend is by now: the last message, carried on along its bend for the time it was on its way (room.js works that out).
      // When a new message shows something else, the difference melts away instead of making the friend jump.
      const q = where(f, s), jump = !was || o.inn !== s.inn; if (o.seen !== f.at || jump) { o.seen = f.at; o.ex = o.x - q[0]; o.ez = o.z - q[1]; o.eh = wrap(o.h - q[2]); } const cut = jump || Math.hypot(o.ex, o.ez) > 30 + (f.gap || 0) * 20; if (cut) o.ex = o.ez = o.eh = 0; const m = Math.exp(-dt * Math.min(7, 2.4 / (f.gap || .1))); o.ex *= m; o.ez *= m; o.eh *= m; o.inn = s.inn;
      const ox = o.x, oz = o.z; o.x = q[0] + o.ex; o.z = q[1] + o.ez; o.h = wrap(q[2] + o.eh); o.y += (s.y - o.y) * (cut ? 1 : Math.min(1, dt * 12)); [o.mx, o.mz] = s.inn ? this.w.at(s.lon, s.lat) : [o.x, o.z]; o.v += ((quiet(f) ? 0 : q[3]) - o.v) * Math.min(1, dt * 12); o.st += (s.st - o.st) * Math.min(1, dt * 10);
      const go = cut ? 0 : ((o.x - ox) * Math.sin(o.h) + (o.z - oz) * Math.cos(o.h)), dist = Math.hypot(o.x - eye.x, o.z - eye.z), same = s.inn === here, near = same && s.how < 2 && dist < (o.p ? FAR + 40 : FAR) && show !== 'title';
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
    for (const o of this.a.values()) { if (!o.on) continue; let ok = o.show; if (ok) { V.set(o.x, o.y + o.top + (this.w.land?.up(o.x, o.z) || 0), o.z).project(cam); ok = V.z < 1 && Math.abs(V.x) < 1.05 && Math.abs(V.y) < 1.1; } if (o.tag.hidden === ok) o.tag.hidden = !ok; if (!ok) continue; const k = Math.max(.72, Math.min(1, 1.1 - o.dist / 160)); o.tag.style.transform = `translate(${((V.x + 1) / 2 * W).toFixed(1)}px,${((1 - V.y) / 2 * H).toFixed(1)}px) translate(-50%,-100%) scale(${k.toFixed(2)})`; }
  }
  /** A ready-made shout over the head, and a wave. */
  shout(f) { const o = this.a.get(f.id); if (!o) return; const q = o.tag.children[0]; q.textContent = SHOUTS[f.shout][0]; q.hidden = false; o.wave = performance.now() + 2600; clearTimeout(o.tq); o.tq = setTimeout(() => { q.hidden = true; }, 3500); }
}
