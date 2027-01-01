// Touch controls of the Android app (?app=1; for tests also ?pad). The website keeps the pad and the buttons of index.html.
//   Left thumb: anywhere on the left side. Driving: the middle is where the thumb lands, slide to steer, or two arrow buttons.
//   On foot the same place is a stick: the hero walks where it points, and runs when it is pushed right out.
//   Right thumb: two pedals next to each other, the thumb may roll from one to the other. Horn, drift and the door sit above.
const cl = (v, a, b) => Math.min(b, Math.max(a, v)), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
/** How far the thumb slides for full lock, in px, and the bend of the curve: calm, normal, quick. */
const SENS = { calm: [78, 1.5], normal: [60, 1.35], quick: [44, 1.15] }, STICK = 52;

export class Pad {
  constructor(btn, store, ui) {
    this.btn = btn; this.store = store; this.ui = ui; this.foot = false; this.st = 0; this.x = this.y = 0; this.id = null; this.lock = false; this.t0 = 0;
    this.mode = store.get('steer', 'slide') === 'arrows' ? 'arrows' : 'slide'; this.sens = SENS[store.get('sens', 'normal')] ? store.get('sens', 'normal') : 'normal'; this.stay = store.get('gasstay', false);
    const pads = this.pads = document.querySelector('#pads'), z = this.zone = document.createElement('div'); z.id = 'zone'; z.innerHTML = '<div id="ring"><svg viewBox="0 0 24 24"><path d="M14 5l-7 7 7 7"/></svg><svg viewBox="0 0 24 24"><path d="M10 5l7 7-7 7"/></svg><i></i></div>'; this.ring = z.firstChild; this.knob = z.querySelector('i');
    const ar = document.createElement('div'); ar.id = 'arrows'; ar.innerHTML = '<button data-ar="1" aria-label="Left"><svg viewBox="0 0 24 24"><path d="M14 5l-7 7 7 7"/></svg></button><button data-ar="-1" aria-label="Right"><svg viewBox="0 0 24 24"><path d="M10 5l7 7-7 7"/></svg></button>';
    pads.prepend(z, ar); document.body.classList.add('pad2'); this.arrows(ar); this.slide(z); this.pedals(pads.querySelector('#right')); addEventListener('blur', () => this.free()); document.addEventListener('visibilitychange', () => this.free()); this.show();
  }
  /** Lets go of everything, also the gas that stays on. */
  free() { this.up(); this.ar = 0; this.latch(false); }
  show() {
    const c = document.body.classList; c.toggle('arrowed', this.mode === 'arrows'); c.toggle('afoot', this.foot);
    document.querySelector('#right [data-do=exit]').textContent = this.foot ? this.room ? 'Go out' : 'Get in' : 'Get off';
    for (const b of document.querySelectorAll('[data-do=ctl]')) b.classList.toggle('sel', String(this[b.dataset.k]) === b.dataset.v);
  }
  /** From the menu. */
  set(k, v) { this[k] = k === 'stay' ? v === 'true' : v; this.store.set({ mode: 'steer', sens: 'sens', stay: 'gasstay' }[k], this[k]); this.free(); this.show(); }
  latch(v) { if (this.lock === v) return; this.lock = v; document.querySelector('#right .go').classList.toggle('lock', v); }
  slide(z) {
    z.addEventListener('pointerdown', (e) => {
      if (this.id !== null) return; e.preventDefault(); this.id = e.pointerId; try { z.setPointerCapture(this.id); } catch { /* synthetic event */ }
      this.cx = e.clientX; this.cy = e.clientY; this.place(true); this.x = this.y = 0; this.draw();
    });
    z.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.id) return; let dx = e.clientX - this.cx, dy = e.clientY - this.cy; const R = this.foot ? STICK : SENS[this.sens][0], d = this.foot ? Math.hypot(dx, dy) : Math.abs(dx), far = R * 1.15;
      if (d > far) { const k = 1 - far / d; this.cx += dx * k; if (this.foot) this.cy += dy * k; dx *= 1 - k; dy *= 1 - k; this.place(true); } // the middle comes along, so turning back works at once
      this.x = dx / R; this.y = dy / R; this.draw();
    });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) z.addEventListener(t, (e) => { if (e.pointerId === this.id) this.up(); });
  }
  up() { this.id = null; this.x = this.y = 0; this.place(false); this.draw(); }
  place(on) { const r = this.ring, b = this.zone.getBoundingClientRect(); r.classList.toggle('on', on); r.style.left = on ? this.cx - b.left + 'px' : ''; r.style.top = on ? this.cy - b.top + 'px' : ''; }
  draw() { const k = cl(Math.hypot(this.x, this.foot ? this.y : 0), 0, 1), a = this.foot ? Math.atan2(this.y, this.x) : this.x < 0 ? Math.PI : 0; this.knob.style.transform = `translate(${(Math.cos(a) * k * 46).toFixed(1)}px,${(this.foot ? Math.sin(a) * k * 46 : 0).toFixed(1)}px)`; }
  /** The thumb may slide from one arrow to the other. */
  arrows(el) {
    const bs = [...el.children], ids = new Map(), on = () => { const s = [...ids.values()]; this.ar = s.length ? s[s.length - 1] : 0; for (const b of bs) b.classList.toggle('dn', +b.dataset.ar === this.ar); }, at = (e) => { const r = el.getBoundingClientRect(); ids.set(e.pointerId, e.clientX < r.left + r.width / 2 ? 1 : -1); on(); };
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch { /* synthetic event */ } at(e); }); el.addEventListener('pointermove', (e) => { if (ids.has(e.pointerId)) at(e); });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, (e) => { if (ids.delete(e.pointerId)) on(); }); addEventListener('blur', () => { ids.clear(); on(); });
  }
  /** Gas and brake: main.js holds the button that was touched first, this moves the hold to the one under the thumb. */
  pedals(el) {
    const gas = el.querySelector('[data-hold=gas]'), brk = el.querySelector('[data-hold=brake]'), ids = new Map();
    const on = (b, k, v) => { this.btn[k] = v ? 1 : 0; b.classList.toggle('dn', !!v); }, all = () => { const s = new Set(ids.values()); on(gas, 'gas', s.has('gas')); on(brk, 'brake', s.has('brake')); };
    for (const [b, k] of [[gas, 'gas'], [brk, 'brake']]) {
      b.addEventListener('pointerdown', (e) => { ids.set(e.pointerId, k); this.t0 = performance.now(); if (k === 'brake') this.latch(false); all(); });
      b.addEventListener('pointermove', (e) => { const now = ids.get(e.pointerId); if (!now) return; const g = gas.getBoundingClientRect(), r = brk.getBoundingClientRect(), to = e.clientX > (g.left + r.right) / 2 + (now === 'gas' ? -8 : 8) ? 'gas' : 'brake'; if (to !== now) { ids.set(e.pointerId, to); this.t0 = 0; if (to === 'brake') this.latch(false); all(); } });
      for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, (e) => { const now = ids.get(e.pointerId); if (!now) return; ids.delete(e.pointerId); if (t === 'pointerup' && now === 'gas' && this.stay && this.ui.driving() && performance.now() - this.t0 < 350) this.latch(!this.lock); all(); });
    }
    addEventListener('blur', () => { ids.clear(); all(); });
  }
  /** Every step, after the keys. foot: the hero walks. camH: where the camera looks, h: where the hero looks. Keys and gamepads win. */
  read(inp, dt, foot, camH, h) {
    if (foot !== this.foot || this.room !== this.ui.inside()) { this.foot = foot; this.room = this.ui.inside(); this.free(); this.st = 0; this.show(); }
    if (this.lock && !this.ui.driving()) this.latch(false); if (this.lock && !inp.brake) inp.gas = 1;
    if (foot) {
      const m = cl(Math.hypot(this.x, this.y), 0, 1); this.a = 0; if (m < .18) return; const a = this.a = Math.atan2(this.x, -this.y), off = wrap(camH - a - h);
      inp.steer = cl(off * 4, -3, 3); inp.gas = Math.abs(off) > 2 ? .35 : cl((m - .1) * 1.15, .3, 1); inp.hand ||= m > .97; inp.brake = 0; return;
    }
    const v = this.mode === 'arrows' ? this.ar || 0 : 0, x = Math.abs(this.x) < .06 ? 0 : cl(-this.x, -1, 1), to = this.mode === 'arrows' ? v : Math.sign(x) * Math.abs(x) ** SENS[this.sens][1];
    const r = this.mode === 'arrows' ? { calm: 2.2, normal: 3.2, quick: 5 }[this.sens] * (v && Math.sign(v) === Math.sign(this.st || v) ? 1 : 2.4) : 14; this.st += cl(to - this.st, -r * dt, r * dt); if (!inp.steer) inp.steer = this.st;
  }
  /** How fast the camera turns in behind a walking hero. It waits while he comes towards it. */
  get follow() { return this.id === null || Math.hypot(this.x, this.y) < .18 ? 2 : .75 * cl(1 - (Math.abs(this.a || 0) - 1.3) / .8, 0, 1); }
  /** The hints for a new player. */
  get tip() { return this.mode === 'arrows' ? ['तीर ला दबा के मोड़व', 'Hold an arrow to steer', '#arrows button'] : ['डेरी कोति अंगठा ला खिसकावव', 'Put your left thumb here and slide to steer', '#ring']; }
}
