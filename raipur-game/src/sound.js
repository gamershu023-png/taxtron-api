// All sound is made here in code; there are no recordings.
export class Sound {
  constructor() { this.on = true; }
  start() { if (this.ac) { this.ac.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const a = this.ac = new A(), G = (v, to) => { const g = a.createGain(); g.gain.value = v; g.connect(to); return g; }; this.out = G(this.on ? .5 : 0, a.destination);
    this.lp = a.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 500; this.eg = G(0, this.out); this.lp.connect(this.eg); this.o1 = a.createOscillator(); this.o1.type = 'sawtooth'; this.o2 = a.createOscillator(); this.o2.type = 'square'; const g2 = G(.35, this.lp); this.o1.connect(this.lp); this.o2.connect(g2); this.o1.start(); this.o2.start();
    const b = this.nb = a.createBuffer(1, a.sampleRate, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const n = a.createBufferSource(); n.buffer = b; n.loop = true; const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = 1.4; this.sg = G(0, this.out); n.connect(f); f.connect(this.sg); const w = a.createBiquadFilter(); w.type = 'lowpass'; w.frequency.value = 420; this.wg = G(0, this.out); n.connect(w); w.connect(this.wg); const rf = a.createBiquadFilter(); rf.type = 'highpass'; rf.frequency.value = 2200; this.rg = G(0, this.out); n.connect(rf); rf.connect(this.rg); n.start(); this.si = a.createOscillator(); this.si.type = 'triangle'; this.ig = G(0, this.out); this.si.connect(this.ig); this.si.start(); }
  /** Quiet while the phone is locked or another app is open. */
  sleep(on) { if (this.ac) (on ? this.ac.suspend() : this.ac.resume())?.catch?.(() => {}); }
  /** iPhones start sound only inside a tap: after a call, another app or the way to the other map the next touch brings it back. */
  wake() { if (this.ac && this.ac.state !== 'running') this.sleep(false); }
  mute(m) { this.on = !m; if (this.out) this.out.gain.value = m ? 0 : .5; }
  engine(sp, gas, tone, slip, foot, cop, t) { if (!this.ac) return; const T = this.ac.currentTime, s = (p, v) => p.setTargetAtTime(v, T, .06), g = Math.min(4, Math.floor(sp / 7.5)), r = foot ? 0 : .28 + (sp - g * 7.5) / 7.5 * .55 + g * .05 + gas * .1; s(this.o1.frequency, (38 + r * 92) * tone); s(this.o2.frequency, (19 + r * 46) * tone); s(this.lp.frequency, 260 + r * 900 + gas * 500); s(this.eg.gain, foot ? 0 : .05 + gas * .055 + r * .03); s(this.sg.gain, slip * .16); s(this.wg.gain, Math.min(.12, sp * .0035)); s(this.ig.gain, cop < 150 ? .07 * (1 - cop / 150) : 0); this.si.frequency.value = 760 + Math.sin(t * 5) * 260; }
  tone(f, d, v = .15, type = 'square', to = f, at = 0) { if (!this.ac) return; const a = this.ac, T = a.currentTime + at, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, T); o.frequency.linearRampToValueAtTime(to, T + d); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + .015); g.gain.setValueAtTime(v, T + d * .7); g.gain.linearRampToValueAtTime(0, T + d); o.connect(g); g.connect(this.out); o.start(T); o.stop(T + d + .02); }
  horn(t) { if (t === 'bus' || t === 'truck') [392, 494, 587, 494, 659].forEach((f, i) => this.tone(f, .13, .13, 'sawtooth', f, i * .13)); else if (t === 'ambulance') [660, 880, 660, 880].forEach((f, i) => this.tone(f, .2, .1, 'triangle', f, i * .22)); else if (t === 'bike') this.tone(620, .16, .1); else if (t === 'auto') { this.tone(300, .12, .12); this.tone(300, .2, .12, 'square', 290, .16); } else { this.tone(420, .28, .08); this.tone(530, .28, .08); } }
  /** The roar of falling water, 0 to 1. */
  roar(v) { if (!this.ac || !this.nb) return; if (!this.fg) { if (v <= 0) return; const a = this.ac, n = a.createBufferSource(), f = a.createBiquadFilter(), g = this.fg = a.createGain(); n.buffer = this.nb; n.loop = true; n.playbackRate.value = .62; f.type = 'lowpass'; f.frequency.value = 760; g.gain.value = 0; n.connect(f); f.connect(g); g.connect(this.out); n.start(); } this.fg.gain.setTargetAtTime(v * .3, this.ac.currentTime, .4); }
  crash(v) { if (!this.ac) return; const a = this.ac, s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; s.buffer = this.nb; g.gain.setValueAtTime(Math.min(.55, v * .045), a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .32); s.connect(f); f.connect(g); g.connect(this.out); s.start(); s.stop(a.currentTime + .34); this.tone(90, .14, Math.min(.3, v * .03), 'sine', 45); }
  /** Something light was knocked over. */
  thud(k, v) { const g = Math.min(.2, .04 + v * .012), [f, t, d] = { drum: [150, 'triangle', .3], cone: [260, 'triangle', .08], crate: [330, 'square', .06], can: [210, 'sine', .12], pot: [900, 'triangle', .09], tyre: [110, 'sine', .12], ball: [180, 'sine', .1], gate: [520, 'triangle', .16], hump: [70, 'sine', .14] }[k] || [170, 'sine', .08]; this.tone(f, d, g, t, f * .6); if (k === 'pot') { this.tone(1500, .06, g * .6, 'triangle', 1200, .04); this.tone(2100, .05, g * .4, 'triangle', 1700, .08); } }
  /** One stroke on a drum: the deep side or the sharp one. */
  dhol(low, v = 1) { if (low) { this.tone(135, .2, .34 * v, 'sine', 62); this.tone(210, .05, .1 * v, 'triangle', 120); } else { this.tone(520, .045, .11 * v, 'triangle', 330); this.tone(1250, .025, .035 * v, 'square', 800); } }
  moo() { this.tone(170, .9, .16, 'sawtooth', 115); this.tone(173, .9, .1, 'triangle', 118); }
  win() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, .16, .12, 'triangle', f, i * .09)); }
  /** The town clock: a short tune of our own, then the bell. */
  chime() { [587, 659, 784, 880, 784, 659, 587].forEach((f, i) => this.tone(f, .26, .06, 'triangle', f, i * .24)); for (let i = 0; i < 3; i++) for (const [f, v] of [[392, .09], [784, .04], [1046, .025]]) this.tone(f, 1.5, v, 'sine', f, 2 + i * 1.5); }
  /** A temple bell that rings for a long while. */
  temple(v = 1) { for (const [f, a, d] of [[523, .11, 3.4], [1049, .06, 2.6], [1562, .035, 1.8], [2098, .02, 1.1], [526, .05, 3.4]]) this.tone(f, d, a * v, 'sine', f); }
  /** Speaks a line with a Hindi voice that is on the device; without one there is only the bubble. */
  say(s, pitch = 1) { try { const S = window.speechSynthesis; if (!this.on || !S) return; const v = S.getVoices().find((v) => v.localService && /^hi/i.test(v.lang)); if (!v) return; const u = new SpeechSynthesisUtterance(s); u.voice = v; u.lang = v.lang; u.pitch = pitch; u.rate = 1.05; S.cancel(); S.speak(u); } catch { /* no voice */ } }
  /** The three notes before an announcement at a railway station, the bell of a level crossing, the horn of a locomotive. */
  jingle() { [523, 659, 784].forEach((f, i) => { this.tone(f, .55, .08, 'sine', f, i * .26); this.tone(f * 2, .4, .025, 'sine', f * 2, i * .26); }); }
  bell() { this.tone(1180, .3, .05, 'triangle', 1170); this.tone(2360, .18, .02, 'sine', 2350); }
  hoot(v = 1) { for (const [f, t, d] of [[311, 0, .9], [370, 0, .9]]) this.tone(f, d, .06 * v, 'sawtooth', f, t); }
  ding() { [784, 659, 523].forEach((f, i) => this.tone(f, .5, .08, 'sine', f, i * .32)); }
  tick() { this.tone(880, .07, .09, 'triangle'); }
  lose() { this.tone(330, .22, .12, 'triangle', 300); this.tone(220, .4, .12, 'triangle', 180, .2); }
}
