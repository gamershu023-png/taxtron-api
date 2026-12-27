// The open world: everybody who comes in without a code meets here, over our server (api/_lib/game-open.js).
// Strangers and children meet, so nobody can write anything: the name is picked from the lists below, and there are only
// the ready-made shouts. To the rest of the game it looks like a room for friends; players without a line of their own.
import { openFace } from './face.js';
import { SPEC } from './models.js';
import { Room, socket, take, word } from './room.js';

const SIZE = 24, V = 2, TYPES = Object.keys(SPEC), LOST = 7000;
/** Names nobody has to think of, and nobody can misuse. The lengths are in game-open.js as WORDS. */
const A = ['लाल', 'गुलाबी', 'आसमानी', 'केसरिया', 'बैंगनी', 'चमकदार', 'तेज', 'बहादुर', 'मस्त', 'नटखट', 'होशियार', 'खुशदिल'], B = ['मैना', 'मोर', 'बघवा', 'हिरन', 'भालू', 'हाथी', 'चीतल', 'तोता', 'बाज', 'खरगोश', 'हंस', 'नेवला', 'कछुआ', 'गिलहरी'];
export const nick = (n) => (Array.isArray(n) && A[n[0]] && B[n[1]] && Number.isInteger(n[2]) && n[2] >= 0 && n[2] < 90 ? `${A[n[0]]} ${B[n[1]]} ${n[2] + 10}` : 'खिलाड़ी');

/** A position as 24 bytes: map, how and vehicle, colour, x, z, height, heading, speed, steering, clock. Nobody is shown inside a house or temple. */
export function pack(d, maps, at) {
  const v = new DataView(new ArrayBuffer(SIZE)), c = parseInt(d[3].slice(1), 16) || 0, [x, z] = d[12] ? at(d[10], d[11]) : [d[4], d[5]], i16 = (o, n, k) => v.setInt16(o, Math.max(-32768, Math.min(32767, Math.round(n * k))), true);
  v.setUint8(0, maps.indexOf(d[0])); v.setUint8(1, (d[12] ? 2 : d[1]) | Math.max(0, TYPES.indexOf(d[2])) << 2); v.setUint8(2, c >> 16); v.setUint8(3, c >> 8 & 255); v.setUint8(4, c & 255); v.setFloat32(5, x, true); v.setFloat32(9, z, true);
  i16(13, d[6], 50); i16(15, Math.atan2(Math.sin(d[7]), Math.cos(d[7])), 1e4); i16(17, d[8], 200); v.setInt8(19, Math.max(-127, Math.min(127, Math.round(d[9] * 120)))); v.setUint32(20, d[13] >>> 0, true); return v.buffer;
}
export function unpack(v, o, maps, lonlat) {
  const how = v.getUint8(o + 1) & 3, type = TYPES[v.getUint8(o + 1) >> 2], map = maps[v.getUint8(o)], x = v.getFloat32(o + 5, true), z = v.getFloat32(o + 9, true); if (!map || !type || !Number.isFinite(x + z)) return null; const [lon, lat] = lonlat(x, z);
  return [map, how, type, '#' + [2, 3, 4].map((i) => v.getUint8(o + i).toString(16).padStart(2, '0')).join(''), x, z, v.getInt16(o + 13, true) / 50, v.getInt16(o + 15, true) / 1e4, v.getInt16(o + 17, true) / 200, v.getInt8(o + 19) / 120, lon, lat, '', v.getUint32(o + 20, true)];
}

/** tell(), me() and now() as for Room; at(lon, lat) and lonlat(x, z) belong to the map that is open. */
export class Open extends Room {
  constructor(o) { super(o); this.at = o.at; this.lonlat = o.lonlat; this.world = true; this.ids = Object.keys(o.maps).sort(); this.cards = new Map(); this.spots = {}; this.total = 0; this.hidden = new Set(); }
  get count() { return this.on ? Math.max(1, this.total) : 0; }
  keep() { try { if (this.on) sessionStorage.sang = JSON.stringify({ o: 1, w: this.nick, s: this.secret, t: Date.now() }); else sessionStorage.removeItem('sang'); } catch { /* no storage */ } }
  resume() { let a = null; try { a = JSON.parse(sessionStorage.sang || 'null'); } catch { /* no storage */ } if (!a?.o || Date.now() - a.t > 36e5) return false; this.nick = a.w; this.secret = a.s; this.enter(true); return true; }
  enter(again) { if (this.on) return; this.run++; this.on = this.busy = true; this.mine = null; if (!again) this.secret = null; this.secret ||= word(16); this.tries = 0; this.set(again ? 'back' : 'enter'); this.dial(this.run); }
  dial(run) {
    let why = null, x = null; const ws = socket({ open: 1 }); ws.binaryType = 'arraybuffer'; const late = setTimeout(() => ws.close(), 12e3); this.ws = ws;
    ws.onopen = () => ws.send(JSON.stringify({ k: 'hi', v: V, s: this.secret, n: this.nick || null, ...this.looks() }));
    ws.onmessage = (e) => {
      if (run !== this.run) return; if (typeof e.data !== 'string') return this.seen(e.data); if (!x) { let m; try { m = JSON.parse(e.data); } catch { return; } if (m?.k === 'end') { why = m.why; return; } if (m?.k !== 'hi') return; clearTimeout(late); this.busy = false; this.tries = 0; this.nick = m.n; clearTimeout(this.slow); /* Another number: this is a new world, the players of the old one are not here. */ if (this.mine !== m.i) { this.mine = m.i; this.cards.clear(); for (const f of [...this.friends.values()]) this.lose(f.id); }
        x = this.link = { on: { message: (l, y) => this.word(y) }, say: (y) => { if (ws.readyState === 1) ws.send(JSON.stringify(y)); }, quick: (b) => { if (ws.readyState === 1 && ws.bufferedAmount < 2e4) ws.send(b); }, end: () => ws.close(), over: false }; this.lines.add(x); this.last = null; this.set('in'); this.keep(); return; }
      if (e.data.startsWith('{"k":"end"')) { try { why = JSON.parse(e.data).why; } catch { /* closing */ } } else take(x, e.data);
    };
    ws.onclose = () => {
      clearTimeout(late); if (x) this.lines.delete(x); if (run !== this.run) return; this.link = null; if (why === 'full' && x) why = null; if (why || ++this.tries > 6) { this.stop(); return this.set({ rest: 'rest', full: 'packed', idle: 'idle', out: 'cast', old: 'old1', off: 'off' }[why] || 'net'); }
      /* Most breaks last less than a second: only a longer one is worth telling. */ if (x) { clearTimeout(this.slow); this.slow = setTimeout(() => { if (run === this.run && !this.link) this.set('back'); }, 2500); } setTimeout(() => { if (run === this.run) this.dial(run); }, x ? 100 : Math.min(8000, 500 * 2 ** this.tries));
    };
  }
  looks() { const { g, f } = this.me(); return { g, f }; }
  word(m) {
    if (m.k === 'in' && Array.isArray(m.l)) { for (const c of m.l.slice(0, 40)) { if (!Array.isArray(c) || !Number.isInteger(c[0])) continue; const g = c[2] === 'f' ? 'f' : 'm', face = openFace(typeof c[3] === 'string' && /^\d{7}$/.test(c[3]) ? c[3] : '', g), old = this.friends.get(c[0]), k = { n: nick(c[1]), g, face }; this.cards.set(c[0], k); if (old) Object.assign(old, k, { look: old.look + 1 }); } }
    else if (m.k === 'o') this.lose(m.i);
    else if (m.k === 'y') { const f = this.friends.get(m.i); if (f) this.heard(f, m.t); }
    else if (m.k === 'n') { this.total = m.on | 0; this.spots = {}; for (const [i, n] of Object.entries(m.m || {})) if (this.ids[i]) this.spots[this.ids[i]] = n | 0; this.tell('change'); }
  }
  lose(id) { const f = this.friends.get(id); if (!f) return; this.friends.delete(id); this.tell('out', f); }
  /** A list of positions, 26 bytes each. The server repeats the last one of a silent player: that is a sign of life, not news. */
  seen(b) { const v = new DataView(b); for (let o = 0; o + SIZE + 2 <= v.byteLength; o += SIZE + 2) { const id = v.getUint16(o, true), c = this.cards.get(id); if (!c || this.hidden.has(id)) continue; const d = unpack(v, o + 2, this.ids, this.lonlat); if (!d) continue; let f = this.friends.get(id); const raw = d.join(), t = performance.now(); if (f) { f.live = t; if (f.raw === raw) continue; f.raw = raw; } if (!f) { f = { id, s: null, at: 0, look: 1, live: t, raw, ...c }; this.friends.set(id, f); this.move(f, d); if (!f.s) this.friends.delete(id); else this.tell('in', f); } else this.move(f, d); } }
  /** Five times a second while others are here, else once; every two seconds while standing still. */
  beat() {
    if (!this.on || !this.link) return; const t = performance.now(); if (t - (this.askAt || 0) > 4000) { this.askAt = t; this.link.say({ k: 'q', t: Math.round(t) }); for (const f of [...this.friends.values()]) if (t - f.live > LOST) this.lose(f.id); }
    if (t - (this.sentAt || 0) < (this.friends.size ? 200 : 1000)) return; const d = this.now(); if (!d) return; const k = d.slice(0, 13).join(); if (k === this.last && t - this.sentAt < 2000) return; this.last = k; this.sentAt = t; this.link.quick(pack(d, this.ids, this.at));
  }
  dress() { if (this.on) this.link?.say({ k: 'me', ...this.looks() }); }
  shout(t) { this.link?.say({ k: 'y', t }); }
  /** Not to be seen or heard any more. Whoever is hidden by four players has to leave. */
  hide(id) { const f = this.friends.get(id); this.hidden.add(id); this.link?.say({ k: 'hide', i: id }); if (f) { this.friends.delete(id); this.tell('out', f); } }
  hop() { if (!this.on) return; this.keep(); this.link?.say({ k: 'bye' }); }
  leave() { if (!this.on) return; const ws = this.ws; this.link?.say({ k: 'bye' }); this.stop(); ws?.close(); this.keep(); this.total = 0; this.set(''); }
  stop() { clearTimeout(this.slow); super.stop(); this.ws?.close(); this.ws = null; }
}
