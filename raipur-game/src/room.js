// A room for friends. The phones talk to each other directly (WebRTC data channels): everybody is connected to the maker
// of the room, whose phone passes the messages on. Our server only introduces them (api/_lib/game-rooms.js).
// Where two phones can't reach each other directly, our server passes the messages on (api/_lib/game-relay.js).
// A room for the same Wi-Fi uses home network addresses only: then the game's messages never leave the house.
// Everything that arrives comes from somebody else's phone, so every field is checked before it is used.
import { openFace } from './face.js';
import { SPEC } from './models.js';

export const MAX = 6;
/** Ready-made shouts instead of typed chat: children play this too. Only the number travels. */
export const SHOUTS = [['जय जोहार!', 'Hello'], ['एती आवव!', 'Come here'], ['चलव!', "Let's go"], ['मोर पाछू आवव', 'Follow me'], ['दउड़ लगाबो?', 'Race?'], ['रुकव!', 'Wait'], ['बने हे!', 'Great'], ['हा हा हा!', 'Ha ha'], ['मैं जात हंव', 'I have to go']];
const V = 2, ICE = [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302'] }], LETTERS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export const word = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => LETTERS[b & 31]).join('');
const WHY = { NO_ROOM: 'none', ROOMS_OFF: 'off', AWAY: 'away' }, wait = (ms) => new Promise((r) => setTimeout(r, ms)), fail = (code) => Object.assign(new Error(code), { code });
export const newId = () => word(20);
export const isCode = (c) => typeof c === 'string' && /^[2-9A-HJ-NP-Z]{6}$/.test(c);
export const canPlay = () => typeof RTCPeerConnection === 'function';

/** Asks our server. No answer within 15 seconds counts as "did not work". */
export async function ask(o) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 15e3);
  try { const r = await fetch('/api/game-room', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(o), signal: c.signal }), j = await r.json().catch(() => null); if (!r.ok || !j) throw fail(j?.code || 'NET'); return j; } catch (e) { throw e.code && typeof e.code === 'string' ? e : fail('NET'); } finally { clearTimeout(t); }
}

const num = (v, l) => typeof v === 'number' && Number.isFinite(v) && Math.abs(v) <= l;
/** [map, how, vehicle, colour, x, z, y, heading, speed, steering, lon, lat, place inside, the phone's clock in ms]. how: 0 drives, 1 walks, 2 not to be seen (train, boat). */
export function state(d, maps) {
  if (!Array.isArray(d) || d.length !== 14) return null; const [map, how, type, col, x, z, y, h, v, st, lon, lat, inn, t] = d;
  if (!Object.hasOwn(maps, map) || ![0, 1, 2].includes(how) || typeof type !== 'string' || !Object.hasOwn(SPEC, type) || type === 'bela' || typeof col !== 'string' || !/^#[0-9a-f]{6}$/i.test(col) || typeof inn !== 'string' || !/^[\w-]{0,24}$/.test(inn)) return null;
  return num(x, 2e5) && num(z, 2e5) && num(y, 500) && num(h, 50) && num(v, 200) && num(st, 2) && num(lon, 180) && num(lat, 90) && num(t, 1e11) ? { map, how, type, col, x, z, y, h, v, st, lon, lat, inn, t } : null;
}

/** Leaves only addresses inside the home network in a description. */
export const homeOnly = (sdp) => sdp.split('\r\n').filter((l) => !l.startsWith('a=candidate:') || (/ typ host/.test(l) && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|f[cde][0-9a-f]{2}:|[\w-]+\.local$)/i.test(l.split(' ')[4]))).join('\r\n');
/** One message from a phone: not too many, not too long, and readable. */
export function take(l, s) { const t = performance.now(); if (t - (l.n0 || -1e9) > 1000) { l.n0 = t; l.n = 0; } if (++l.n > 150 || typeof s !== 'string' || s.length > 3000) return; l.seen = t; let m; try { m = JSON.parse(s); } catch { return; } if (!m || typeof m !== 'object') return;
  // How long a message takes: the other phone sends the number straight back.
  if (m.k === 'q') { if (num(m.t, 1e11)) l.say({ k: 'a', t: m.t }); } else if (m.k === 'a') { const d = t - m.t; if (d >= 0 && d < 5000) l.rtt = l.rtt === undefined ? d : l.rtt + (Math.min(d, l.rtt * 3) - l.rtt) * .25; } else l.on.message(l, m); }

/** A connection over our server, with the same handles as a direct one. `out` sends, `cut` ends it at the other side. */
class Passed {
  constructor(on, out, cut) { Object.assign(this, { on, out, cut, seen: performance.now() }); }
  say(m) { this.out(JSON.stringify(m)); }
  quick(s) { const t = performance.now(); if (t - (this.q0 || 0) > 1000) { this.q0 = t; this.q = 0; } if (++this.q < 90) this.out(s); }
  end() { if (this.over) return; this.over = true; this.cut(); this.on.close(this); }
}
export const socket = (q) => new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/api/game-relay?${new URLSearchParams(q)}`);

/** One connection to one phone. `r` is the sure channel (names, shouts), `u` the quick one, where a lost position doesn't matter. */
class Line {
  constructor(on, lan) {
    this.on = on; this.lan = lan; this.seen = performance.now(); const pc = this.pc = new RTCPeerConnection({ iceServers: lan ? [] : ICE });
    this.r = pc.createDataChannel('r', { negotiated: true, id: 0 }); this.u = pc.createDataChannel('u', { negotiated: true, id: 1, ordered: false, maxRetransmits: 0 });
    for (const c of [this.r, this.u]) c.onmessage = (e) => take(this, e.data);
    this.r.onopen = () => on.open(this); this.r.onclose = () => this.end(); pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') { this.failed = true; this.end(); } };
  }
  /** Our description with all addresses in it, so that one message each way is enough. */
  async sdp() { const pc = this.pc; if (pc.iceGatheringState !== 'complete') await Promise.race([wait(this.lan ? 1200 : 2500), new Promise((r) => { pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') r(); }); })]); return this.lan ? homeOnly(pc.localDescription.sdp) : pc.localDescription.sdp; }
  async offer() { await this.pc.setLocalDescription(await this.pc.createOffer()); return this.sdp(); }
  async answer(o) { await this.pc.setRemoteDescription({ type: 'offer', sdp: this.lan ? homeOnly(o) : o }); await this.pc.setLocalDescription(await this.pc.createAnswer()); return this.sdp(); }
  say(m) { if (this.r.readyState === 'open') try { this.r.send(JSON.stringify(m)); } catch { /* closing */ } }
  quick(s) { if (this.u.readyState === 'open' && this.u.bufferedAmount < 2e4) try { this.u.send(s); } catch { /* closing */ } }
  end() { if (this.over) return; this.over = true; try { this.pc.close(); } catch { /* already closed */ } this.on.close(this); }
}

/**
 * tell(what, friend): 'change' (list or status), 'in', 'out', 'shout', 'lost', 'closed', 'removed'.
 * me(): {n, g, f}; now(): the state array to send, or null in the menu before the game.
 */
export class Room {
  constructor({ tell, me, now, name, maps, who }) { Object.assign(this, { tell, me, now, name, maps, who }); this.friends = new Map(); this.lines = new Set(); this.on = false; this.status = ''; this.run = 0; setInterval(() => this.beat(), 33); addEventListener('visibilitychange', () => { if (!document.hidden) this.hot = performance.now(); }); }
  get count() { return this.on ? this.friends.size + 1 : 0; }
  keep() { try { if (this.on) sessionStorage.sang = JSON.stringify({ l: !!this.lan, c: this.code, k: this.key || '', i: this.id, s: this.secret, x: !!this.shut, r: !!this.far, h: [...this.mute || []], t: Date.now() }); else sessionStorage.removeItem('sang'); } catch { /* no storage: the room ends with the page */ } }
  set(status) { this.status = status; this.tell('change'); }
  start(code, key, lan) { this.stop(); this.lan = !!lan; this.code = code; this.key = key; this.host = !!key; this.id ||= word(8); this.secret ||= word(16); this.on = true; this.hot = performance.now(); this.keep(); return ++this.run; }

  // ---------- making a room ----------
  async open(lan, old) {
    if (this.busy) return; this.busy = true; if (!old) this.id = this.secret = this.out = null; this.set('wait'); try { const { code, key, until } = await ask({ do: 'open', lan: !!lan, ...(old ? { code: old.code, key: old.key } : !lan && { who: this.who() }) }); this.until = until; const run = this.start(code, key, lan); this.shut = !!old?.shut; this.opened = Date.now(); this.set('open'); this.keep(); this.listen(run); } catch (e) { if (old && e.code === 'NET') { this.busy = false; await wait(3000); if ((this.tries = (this.tries || 0) + 1) < 6) return this.open(lan, old); } this.on = false; this.keep(); this.set({ ROOMS_OFF: 'off', WEEK: 'week', NO_ROOM: 'none' }[e.code] || 'net'); if (old && e.code === 'NO_ROOM') this.tell('ended', { code: old.code }); } finally { this.busy = false; }
  }
  /** Looks for new players: often while somebody may be on the way, seldom later. */
  async listen(run) {
    let since; while (run === this.run) {
      try { if (Date.now() - this.opened > (this.lan ? 5e5 : 36e5)) { await ask({ do: 'open', lan: this.lan, code: this.code, key: this.key }); this.opened = Date.now(); } const w = await ask({ do: 'wait', code: this.code, key: this.key, since }); since = w.since; if (run !== this.run) return; for (const a of Array.isArray(w.asks) ? w.asks : []) this.admit(a, run); } catch (e) { if (run !== this.run) return; if (e.code === 'NO_ROOM') { if (!this.lan) { this.tell('ended', { code: this.code }); this.leave(); this.set('none'); return; } this.opened = 0; since = undefined; } if (e.code === 'ROOMS_OFF') return; }
      const idle = performance.now() - this.hot; await wait(this.shut || this.count >= MAX ? 2e4 : idle < 18e4 ? 2000 : idle < 6e5 ? 8000 : 2e4);
    }
  }
  async admit(a, run) {
    const base = { do: 'say', code: this.code, key: this.key, id: a.id }, waiting = [...this.lines].filter((l) => !l.f).length; if (this.friends.size + waiting >= MAX + 1) return ask({ ...base, no: 'full' }).catch(() => {});
    if (a.o === 'relay') { if (this.lan) return ask({ ...base, no: 'lan' }).catch(() => {}); this.hot = performance.now(); this.hub(run); return ask({ ...base, a: 'relay' }).catch(() => {}); }
    const l = this.line(); this.hot = performance.now(); try { const s = await l.answer(a.o); if (run !== this.run) return l.end(); await ask({ ...base, a: s }); setTimeout(() => { if (!l.f) l.end(); }, 3e4); } catch { l.end(); }
  }
  /** The maker's connection to our server, open only while a friend needs it. */
  hub(run, kept) {
    /* A friend who asks again didn't find this connection: a new one, unless somebody plays through it. */ const was = this.ws; if (!kept && was && was.readyState < 2 && (was.l.size || performance.now() - was.t0 < 8000)) return; const ws = this.ws = socket({ room: this.code, key: this.key }), l = ws.l = kept || new Map(), unsure = (x, ms) => { x.unsure = true; clearTimeout(x.clock); x.clock = setTimeout(() => { if (x.unsure) x.end(); }, ms); }; if (kept) for (const x of l.values()) { x.ws = ws; unsure(x, 12e3); } ws.t0 = ws.t = performance.now(); was?.close();
    ws.onmessage = (e) => { const s = String(e.data), id = s.slice(1); if (s[0] === '+') { const old = l.get(id); if (old) { old.unsure = false; old.seen = performance.now(); return; } const x = new Passed(this.wire(), (t) => { if (x.ws.readyState === 1 && x.ws.bufferedAmount < 1e5) x.ws.send(`${id}|${t}`); }, () => { l.delete(id); if (x.ws.readyState === 1) x.ws.send('-' + id); }); x.ws = ws; l.set(id, x); this.lines.add(x); setTimeout(() => { if (!x.f) x.end(); }, 2e4); } else if (s[0] === '-') { const x = l.get(id); if (x) unsure(x, 10e3); } else { const i = s.indexOf('|'), x = i > 0 && l.get(s.slice(0, i)); if (x) take(x, s.slice(i + 1)); } };
    /* The server ends every connection after a while: the friends wait there, so the maker goes straight back. */ let up = false; ws.onopen = () => { up = true; }; ws.onclose = () => { if (this.ws !== ws) return; this.ws = null; if (up && run === this.run && this.on && l.size) return this.hub(run, l); for (const x of [...l.values()]) x.end(); }; const idle = setInterval(() => { if (run !== this.run || (!l.size && performance.now() - ws.t > 9e4)) ws.close(); if (ws.readyState > 1) clearInterval(idle); else if (l.size) ws.t = performance.now(); }, 5000);
  }
  /** A friend's connection to our server. The maker may still be on the way to it, so a few tries are made. */
  async over(id, run, x = null) {
    for (let i = 0; i < 8 && run === this.run; i++) { const r = await new Promise((done) => { const ws = socket({ room: this.code, id }), t = setTimeout(() => ws.close(), 9000); let here = false; ws.onmessage = (e) => { if (here) return take(x, String(e.data)); here = true; clearTimeout(t); if (x?.over) return ws.close(); if (x) { x.ws = ws; x.seen = performance.now(); return done('in'); } x = new Passed(this.wire(), (s) => { if (x.ws.readyState === 1 && x.ws.bufferedAmount < 1e5) x.ws.send(s); }, () => x.ws.close()); x.ws = ws; this.lines.add(x); this.hello(x); done('in'); }; ws.onclose = (e) => { clearTimeout(t); if (here && !x.over) { if (e.code === 4000 || e.code === 4404 || run !== this.run) x.end(); else this.over(id, run, x).then((r) => { if (r !== 'in') x.end(); }); } done(e.code === 4404 || e.code === 1006 ? 'again' : 'net'); }; }); if (r !== 'again') return r; await wait(700); } return 'net';
  }
  hello(x) { x.say({ k: 'hi', v: V, i: this.id, s: this.secret, ...this.me() }); }
  line() { const l = new Line(this.wire(), this.lan); this.lines.add(l); return l; }
  wire() { return { open: (x) => { if (!this.host) this.hello(x); this.up?.(x); }, message: (x, m) => { try { this.host ? this.fromGuest(x, m) : this.fromHost(x, m); } catch (e) { console.warn('room message skipped', e); } }, close: (x) => this.gone(x) }; }
  /** Shuts the door to new players, or opens it again. */
  door(shut) { this.shut = shut; this.hot = performance.now(); this.keep(); this.tell('change'); }

  // ---------- joining ----------
  async join(code, lan, again) {
    if (this.busy) return; this.busy = true; if (!again) { this.id = null; this.secret = null; this.far = false; } const run = again && this.on ? this.run : this.start(code, null, lan), ends = Date.now() + (again ? 15e4 : 9e4); this.busy = true; /* start() ends what was going on, and with it busy */ this.set(again ? 'back' : 'call');
    let why = 'nobody'; try {
      while (run === this.run && Date.now() < ends) {
        const r = await this.knock(code, run); if (run !== this.run || r === 'in') return; why = r; if (['full', 'shut', 'off', 'lan', 'away'].includes(r) || (r === 'direct' && this.lan && !again) || (r === 'none' && !again)) break; await wait(r === 'nobody' ? 200 : 2500);
      }
    } catch { why = 'net'; } finally { if (run === this.run) this.busy = false; }
    if (run === this.run) { this.stop(); this.set(why); }
  }
  /** Rooms on the same Wi-Fi: their codes. */
  async near() { try { const r = await ask({ do: 'near' }); return Array.isArray(r.rooms) ? r.rooms.filter(isCode) : []; } catch { return null; } }
  /** Leaves an offer. The one of the try before is taken back, so that they don't pile up in front of the maker. */
  async request(code, o) { const { id } = await ask({ do: 'ask', code, o, ...(this.asked?.code === code && { old: this.asked.id }) }); this.asked = { code, id }; return id; }
  /** One try: leave an offer, wait for the answer, then wait until the phones have found each other. */
  async knock(code, run) {
    if (this.far && !this.lan) return this.viaServer(code, run); const l = this.line(), live = () => run === this.run && !l.over; let open; const up = new Promise((r) => { open = r; }); this.up = (x) => { if (x === l) open(true); }; const drop = (r) => { l.end(); return r; };
    try { const o = await l.offer(); if (!live()) return drop('nobody'); const id = await this.request(code, o), t0 = Date.now(); let a = null; while (live() && Date.now() - t0 < 55e3) { await wait(Date.now() - t0 < 2e4 ? 900 : 2500); if (!live()) break; const r = await ask({ do: 'look', code, id }); if (r.no) return drop(r.no); if (r.a) { a = r.a; break; } if (Date.now() - t0 > 7000 && this.status === 'call') this.set('ring'); } if (!live()) return drop('nobody'); if (!a) return drop('nobody'); await l.pc.setRemoteDescription({ type: 'answer', sdp: a }); return await Promise.race([up, wait(this.lan ? 16e3 : 5e3)]) && !l.over ? 'in' : (drop('direct'), this.lan ? 'direct' : this.viaServer(code, run)); } catch (e) { return drop(WHY[e.code] || 'net'); }
  }

  /** The phones can't reach each other: ask again, now over our server. The room remembers it for the next map. */
  async viaServer(code, run) {
    this.far = true; if (this.status === 'call' || this.status === 'ring') this.set('far'); try { const id = await this.request(code, 'relay'), t0 = Date.now(); while (run === this.run && Date.now() - t0 < 55e3) { await wait(1500); if (run !== this.run) break; const r = await ask({ do: 'look', code, id }); if (r.no) return r.no; if (r.a) return this.over(id, run); } return 'nobody'; } catch (e) { return WHY[e.code] || 'net'; }
  }

  // ---------- messages ----------
  /** Name, hero and face of a friend, whatever was sent. */
  card(m) { return { n: this.name(m.n), g: m.g === 'f' ? 'f' : 'm', f: typeof m.f === 'string' && /^\d{7}$/.test(m.f) ? m.f : '' }; }
  meet(id, c, l) { const old = this.friends.get(id), f = old || { id, s: null, at: 0, hid: !!this.mute?.has(id) }; Object.assign(f, c, { face: openFace(c.f, c.g), l, look: (f.look || 0) + 1 }); this.friends.set(id, f); const same = (n) => n === this.me().n || [...this.friends.values()].some((o) => o !== f && o.n === n); if (same(f.n)) { let i = 2; while (same(`${c.n} ${i}`)) i++; f.n = `${c.n} ${i}`; } f.sent0 = c.n; if (!old) this.tell('in', f); return f; }
  move(f, d) { const s = state(d, this.maps); if (!s) return false; if (f.hid) return true; const t = performance.now(), o = f.s, late = t - s.t; if (o && s.t < o.t && o.t - s.t < 2000) return; /* overtaken by a newer one */
    // The quickest message of the last while tells how the two clocks differ; `lag` is the time even that one was on its way.
    const jump = f.off === undefined || (o && s.t < o.t) || late > f.off + 3000; f.off = jump ? late : Math.min(late, f.off + (t - f.at) * .02); f.lag = Math.min(180, ((this.host ? f.l?.rtt : this.link?.rtt) || 0) / 2 * (this.host || f.id === this.first ? 1 : 1.8)); f.acc = o && !jump && s.t > o.t && s.map === o.map ? Math.max(-14, Math.min(6, (s.v - o.v) / Math.max(.03, (s.t - o.t) / 1000))) : 0; /* how often news comes, for where() in friends.js */ const gap = o && !jump ? Math.min(2.5, (s.t - o.t) / 1000) : 0; if (gap > 0) f.gap = f.gap ? f.gap + (gap - f.gap) * .3 : gap; f.s = s; f.at = t; if (o?.map !== s.map || !o) this.tell('change'); }
  fromGuest(l, m) {
    let f = l.f; if (m.k === 'hi' && !f) {
      const id = typeof m.i === 'string' && /^[2-9A-HJ-NP-Z]{8}$/.test(m.i) ? m.i : null, s = typeof m.s === 'string' && m.s.length === 16 ? m.s : null, old = this.friends.get(id), no = m.v !== V ? 'old' : !id || !s || id === this.id || (old && old.secret !== s) ? 'bad' : this.out?.has(s) || (this.shut && !old) ? 'shut' : !old && this.friends.size >= MAX - 1 ? 'full' : null;
      if (no) { l.say({ k: 'no', why: no }); setTimeout(() => l.end(), 500); return; } if (old?.l && old.l !== l) { old.l.f = null; old.l.end(); } f = l.f = this.meet(id, this.card(m), l); f.secret = s; this.hot = performance.now(); this.roll(); return;
    } if (!f) return;
    if (m.k === 's') { if (this.move(f, m.d) !== false && (f.s || f.hid)) this.pass(f, m.d); } else if (m.k === 'me') { this.meet(f.id, this.card(m), l); this.roll(); } else if (m.k === 'y') this.heard(f, m.t); else if (m.k === 'bye') l.end();
  }
  fromHost(l, m) {
    if (m.k === 'no') { this.stop(); return this.set(['full', 'shut', 'old'].includes(m.why) ? m.why : 'none'); }
    if (m.k === 'who' && Array.isArray(m.l)) { const seen = new Set(); this.first = m.l[0]?.i; /* the maker */ for (const c of m.l.slice(0, MAX)) if (c && typeof c.i === 'string' && /^[2-9A-HJ-NP-Z]{8}$/.test(c.i) && c.i !== this.id) { seen.add(c.i); const o = this.friends.get(c.i), k = this.card(c); if (!o || o.sent0 !== k.n || o.g !== k.g || o.f !== k.f) this.meet(c.i, k, l); } for (const [id, f] of this.friends) if (!seen.has(id)) { this.friends.delete(id); this.tell('out', f); } if (this.status !== 'in') { this.status = 'in'; this.link = l; this.keep(); } this.tell('change'); return; }
    if (m.k === 'end') { this.stop(); this.set('closed'); return; } if (m.k === 'out') { this.stop(); this.set('removed'); return; } if (m.k === 'brb') { this.away = true; if (l.cut) l.end(); return; }
    const f = this.friends.get(m.i); if (!f) return; if (m.k === 's') this.move(f, m.d); else if (m.k === 'y') this.heard(f, m.t);
  }
  heard(f, t) { if (!Number.isInteger(t) || !SHOUTS[t] || performance.now() - (f.said || -9e9) < 700) return; f.said = performance.now(); f.shout = t; if (this.host) for (const o of this.friends.values()) if (o !== f) o.l?.say({ k: 'y', i: f.id, t }); if (!f.hid) this.tell('shout', f); }
  /** The maker passes a position on: always to friends on the same map, once a second to the others. */
  pass(f, d) { const s = JSON.stringify({ k: 's', i: f.id, d }), t = performance.now(); for (const o of this.friends.values()) if (o !== f && o.l && (o.s?.map === d[0] || t - ((o.sent ||= {})[f.id] || 0) > 1000)) { (o.sent ||= {})[f.id] = t; o.l.quick(s); } }
  roll() { const l = [{ i: this.id, ...this.me() }, ...[...this.friends.values()].map((f) => ({ i: f.id, n: f.sent0, g: f.g, f: f.f }))]; for (const f of this.friends.values()) f.l?.say({ k: 'who', l }); this.tell('change'); }

  // ---------- going on ----------
  /** Fifteen times a second (ten over our server): where I am, if I moved, and at least once a second. Four times when nobody is on the same map. */
  beat() {
    if (!this.on) return; const t = performance.now(); if (t - (this.askAt || 0) > 2000) { this.askAt = t; for (const l of this.lines) if (l.f || l === this.link) l.say({ k: 'q', t: Math.round(t) }); }
    const d = this.now(), gap = !d || [...this.friends.values()].some((f) => f.s?.map === d[0]) ? [...this.lines].some((l) => l.cut) ? 95 : 60 : 240; if (t - (this.sentAt || 0) < gap) return; if (d) { const s = JSON.stringify(d), k = s.slice(0, s.lastIndexOf(',')), moved = k !== this.last, all = t - (this.sentAt || 0) > 950; if (moved || all) { this.last = k; this.sentAt = t; if (this.host) this.pass({ id: this.id }, d); else this.link?.quick(`{"k":"s","d":${s}}`); } } else if (t - (this.sentAt || 0) > 950) { this.sentAt = t; const p = '{"k":"p"}'; if (this.host) for (const f of this.friends.values()) f.l?.quick(p); else this.link?.quick(p); }
    for (const l of this.lines) if (l.f || l === this.link) { if (t - l.seen > 45e3 && t - (this.beatAt || 0) < 2000) l.end(); } this.beatAt = t;
  }
  gone(l) {
    this.lines.delete(l); if (!this.on) return; if (this.host) { const f = l.f; if (f && this.friends.get(f.id)?.l === l) { this.friends.delete(f.id); this.tell('out', f); this.roll(); this.hot = performance.now(); } return; }
    if (l === this.link) { this.link = null; const code = this.code; this.set('back'); const run = this.run; setTimeout(() => { if (run === this.run && !this.link) this.join(code, this.lan, true); }, this.away ? 2500 : 800); this.away = false; }
  }
  /** After a new name or face. */
  dress() { if (!this.on) return; if (this.host) this.roll(); else this.link?.say({ k: 'me', ...this.me() }); }
  shout(t) { if (!this.on) return; if (this.host) for (const f of this.friends.values()) f.l?.say({ k: 'y', i: this.id, t }); else this.link?.say({ k: 'y', t }); }
  remove(id) { const f = this.friends.get(id); if (!this.host || !f) return; (this.out ||= new Set()).add(f.secret); f.l.say({ k: 'out' }); setTimeout(() => f.l.end(), 300); this.door(true); }
  /** Not to be seen or heard any more on this phone. Friends of the others still see the player. */
  hide(id) { const f = this.friends.get(id); if (!f) return; (this.mute ||= new Set()).add(id); f.hid = true; f.s = null; this.keep(); this.tell('out', { ...f, quiet: true }); }
  /** The page is about to open another map; the room goes on there. */
  hop() { if (!this.on) return; this.keep(); if (this.host) for (const f of this.friends.values()) f.l?.say({ k: 'brb' }); }
  leave() { if (!this.on) return; if (this.host) { for (const f of this.friends.values()) f.l?.say({ k: 'end' }); ask({ do: 'close', code: this.code, key: this.key, keep: !this.lan }).catch(() => {}); } else this.link?.say({ k: 'bye' }); this.run++; this.busy = false; this.on = false; this.keep(); const l = [...this.lines]; setTimeout(() => l.forEach((x) => x.end()), 300); this.friends.clear(); this.out = null; this.link = null; this.set(''); }
  stop() { this.run++; this.busy = false; const was = this.on; this.on = false; this.link = null; for (const l of [...this.lines]) l.end(); for (const f of this.friends.values()) this.tell('out', { ...f, quiet: true }); this.friends.clear(); if (was) this.keep(); }
  /** Back in the room after the page opened another map (or was loaded again). */
  resume() { let a = null; try { a = JSON.parse(sessionStorage.sang || 'null'); } catch { /* no storage */ } if (!a || !isCode(a.c) || Date.now() - a.t > 72e5) return false; this.id = a.i; this.secret = a.s; this.on = true; this.lan = !!a.l; this.far = !!a.r; this.mute = new Set(Array.isArray(a.h) ? a.h : []); if (a.k) this.open(a.l, { code: a.c, key: a.k, shut: a.x }); else { this.run++; this.code = a.c; this.host = false; this.hot = performance.now(); this.join(a.c, a.l, true); } return true; }
}
