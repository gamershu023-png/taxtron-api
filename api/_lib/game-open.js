/**
 * The open world of the Raipur game: everybody who taps "Open world" meets here, without a code (wss /api/game-relay?open=1).
 *
 * Strangers and children meet, so nothing a player typed gets in: no chat, and the name comes from the game's own list
 * (three numbers, see open.js). Players never see each other's internet address, because everything passes through here.
 * Whoever is hidden by four others is taken out.
 *
 * Nothing is stored about players. Positions and shouts pass through memory; an instance is one world of up to 40 players,
 * and more players than that, or a second instance, are simply another world.
 *
 * Cost. The instance is billed while somebody is connected, so this counts what it uses (memory, processor time and
 * data, at Vercel's Mumbai prices) in Firestore, game_rooms/open-<day> {c: US cents, t}. When a day's limit is
 * reached (BELVOID_OPEN_CENTS, 20 by default) the open world rests until midnight India time. If the count can't be
 * read or written it doesn't open. BELVOID_OPEN_OFF=1 closes it.
 *
 * A connection ends after 13 minutes, when the phone changes from Wi-Fi to mobile data, and with every new map. The game then
 * comes back with the random number `s` it made up for this visit and gets its place, number and name again, so that the others
 * don't see a second player. For that a player who left is remembered for 90 seconds, in memory only.
 *
 * To the server: text {k:"hi", v, s, n:[a,b,c]|null, g, f}, {k:"y", t}, {k:"hide", i}, {k:"q", t}, {k:"bye"}; binary: a position, SIZE bytes, see below.
 * To a player: text {k:"hi", i, n}, {k:"in", l:[[id, n, g, f]]}, {k:"y", i, t}, {k:"o", i} (has left the map), {k:"n", on, m:{map: players}}, {k:"a", t}, {k:"end", why};
 * binary: a list of (id as uint16, position). Positions stay as they came, the game checks every field again.
 */
export const SIZE = 24, VERSION = 2, WORDS = [12, 14, 90];
const PRICE = { memory: 2 * 0.0116 / 3600, cpu: 0.14 / 3600, byte: 0.45e-9 }; // US dollars per second of a 2 GB instance, second of processor time, byte (Fast Data + Fast Origin Transfer)
const PLAYERS = 40, PER_ADDRESS = 16, NEAR = 12, TICK = 200, IDLE_MS = 4 * 60e3, OVERHEAD = 8, HIDES = 4, SILENT_MS = 25e3, BACK_MS = 90e3;
/** The day in India, as in "2026-12-26". */
export const today = (now = Date.now()) => new Date(now + 5.5 * 3600e3).toISOString().slice(0, 10);
const whole = (v, max) => Number.isInteger(v) && v >= 0 && v < max;

export function openWorld({ db, idle = IDLE_MS, tick = TICK, limit = () => Number(process.env.BELVOID_OPEN_CENTS || 20), players = PLAYERS, flushMs = 60e3 }) {
  const all = new Map(), past = new Map(), addresses = new Map(); let clock = null, next = 1, since = 0, cpu = null, bytes = 0, known = null, counted = Promise.resolve();
  const send = (p, d) => { if (p.ws.readyState !== 1 || p.ws.bufferedAmount > 6e4) return; bytes += d.length + OVERHEAD; p.ws.send(d); }, say = (p, m) => send(p, JSON.stringify(m));
  const end = (p, why, code = 4000) => { say(p, { k: "end", why }); p.ws.close(code, why); };

  /** Adds what was used since the last time and returns the cents of today; null when that is not known. */
  async function count(req) {
    const now = Date.now(), used = process.cpuUsage(cpu || undefined), dollars = since ? (now - since) / 1000 * PRICE.memory + (used.user + used.system) / 1e6 * PRICE.cpu + bytes * PRICE.byte : 0; if (since) { since = now; cpu = process.cpuUsage(); bytes = 0; }
    try {
      const store = await db(req); if (!store) return null; const ref = store.collection("game_rooms").doc(`open-${today(now)}`);
      const c = await store.runTransaction(async (t) => { const s = await t.get(ref), c = ((s.exists && s.data().c) || 0) + dollars * 100; if (dollars || !s.exists) t.set(ref, { c, t: now + 3 * 864e5 }); return c; }); known = { c, at: now, day: today(now) }; return c;
    } catch (err) { console.warn("[game-open] count:", err?.message || err); return null; }
  }
  const flush = () => (counted = counted.then(() => count()).then((c) => { if (c === null || c >= limit()) for (const p of all.values()) end(p, "rest", 4402); }));

  /** Five times a second: to everybody the nearest players on the same map, as far as something is new; those over 150 m away less often. */
  let turn = 0, flushed = 0, told = 0;
  function beat() {
    const now = Date.now(), maps = new Map(); turn++; for (const p of all.values()) { if (now - p.heard > SILENT_MS) { p.ws.terminate(); leave(p); continue; } if (now - p.moved > idle) { end(p, "idle", 4408); continue; } if (p.pos) { const l = maps.get(p.map); l ? l.push(p) : maps.set(p.map, [p]); } }
    for (const l of maps.values()) if (l.length > 1) for (const p of l) {
      const near = l.filter((o) => o !== p && !p.hidden.has(o.id)).map((o) => [(o.x - p.x) ** 2 + (o.z - p.z) ** 2, o]).sort((a, b) => a[0] - b[0]).slice(0, NEAR), fresh = near.filter(([, o]) => !p.met.has(o.id)).map(([, o]) => o);
      if (fresh.length) { for (const o of fresh) p.met.add(o.id); say(p, { k: "in", l: fresh.map((o) => [o.id, o.n, o.g, o.f]) }); }
      const due = near.filter(([d, o]) => { const s = p.sent.get(o.id); return !s || (s[0] !== o.at && (d < 22500 || now - s[1] > (d < 49e4 ? 550 : 1900))) || now - s[1] > 2500; }).map(([, o]) => o); if (!due.length) continue;
      const out = Buffer.allocUnsafe(due.length * (SIZE + 2)); due.forEach((o, i) => { out.writeUInt16LE(o.id, i * (SIZE + 2)); o.pos.copy(out, i * (SIZE + 2) + 2); p.sent.set(o.id, [o.at, now]); }); send(p, out);
    }
    if (now - told > 5000) { told = now; const m = {}; for (const [k, l] of maps) m[k] = l.length; const s = JSON.stringify({ k: "n", on: all.size, m }); for (const p of all.values()) send(p, s); }
    if (now - flushed > flushMs) { flushed = now; flush(); }
  }
  /** Tells everybody who sees this player that they are no longer on the map; then they are news again. */
  const away = (p, tell) => { for (const o of all.values()) { if (tell && o !== p && o.met.has(p.id)) say(o, { k: "o", i: p.id }); o.met.delete(p.id); o.sent.delete(p.id); } };
  function leave(p, tell) {
    if (all.get(p.id) !== p) return; all.delete(p.id); away(p, tell); const now = Date.now(); for (const [s, o] of past) if (now - o.left > BACK_MS) forget(s); if (p.s && !p.cast) { p.left = now; past.set(p.s, p); } else for (const o of all.values()) o.hidden.delete(p.id);
    if (!all.size && clock) { clearInterval(clock); clock = null; const last = counted.then(() => count()).then(() => { if (!all.size) since = 0; }); counted = last; }
  }

  const forget = (s) => { const p = past.get(s); past.delete(s); if (p) for (const o of all.values()) o.hidden.delete(p.id); };

  async function join(ws, req, ip, allowed) {
    let p = null, n = 0, n0 = 0, y0 = 0, early = null; const shut = (code, why) => { if (ws.readyState === 1) ws.send(JSON.stringify({ k: "end", why })); ws.close(code, why); };
    addresses.set(ip, (addresses.get(ip) || 0) + 1); ws.on("error", () => {}); ws.on("close", () => { const left = addresses.get(ip) - 1; left > 0 ? addresses.set(ip, left) : addresses.delete(ip); if (p && p.ws === ws) leave(p); });
    ws.on("message", (data, binary) => {
      const now = Date.now(); if (now - n0 > 1000) { n0 = now; n = 0; } if (p) { if (p.ws !== ws) return; p.heard = now; } if (++n > 16) return; bytes += data.length + OVERHEAD;
      if (binary) { if (!p || data.length !== SIZE) return; const x = data.readFloatLE(5), z = data.readFloatLE(9); if (!(Math.abs(x) < 2e5 && Math.abs(z) < 2e5)) return; if (p.map !== data[0]) { away(p, true); p.map = data[0]; p.met.clear(); p.sent.clear(); } if (Math.abs(x - p.ax) + Math.abs(z - p.az) > 3) { p.moved = now; p.ax = x; p.az = z; } p.x = x; p.z = z; p.pos = Buffer.from(data); p.at = now; return; }
      let m; try { m = data.length < 300 && JSON.parse(data.toString()); } catch { return; } if (!m || typeof m !== "object") return;
      if (!p) { if (m.k === "hi" && !early) { early = m; ready?.(); } return; }
      if (m.k === "bye") { leave(p, true); ws.close(1000, "bye"); }
      else if (m.k === "q" && Number.isFinite(m.t)) say(p, { k: "a", t: m.t });
      else if (m.k === "me") { if (look(p, m)) for (const o of all.values()) o.met.delete(p.id); }
      else if (m.k === "y" && whole(m.t, 32) && now - y0 > 3000) { y0 = now; const s = JSON.stringify({ k: "y", i: p.id, t: m.t }); for (const o of all.values()) if (o !== p && o.map === p.map && o.met.has(p.id) && !o.hidden.has(p.id) && (o.x - p.x) ** 2 + (o.z - p.z) ** 2 < 1e6) send(o, s); }
      else if (m.k === "hide" && whole(m.i, 65536) && m.i !== p.id && p.hidden.size < 60) { p.hidden.add(m.i); const o = all.get(m.i); if (o && p.met.has(m.i)) { o.by.add(ip); if (o.by.size >= HIDES) { o.cast = true; end(o, "out", 4403); } } }
    });
    let ready = null; const hello = new Promise((r) => { ready = r; if (early) r(); setTimeout(r, 8000).unref?.(); });
    if (!allowed || process.env.BELVOID_ROOMS_OFF === "1" || process.env.BELVOID_OPEN_OFF === "1" || !(limit() > 0)) return shut(4403, "off"); if (addresses.get(ip) > PER_ADDRESS || all.size >= players) return shut(4429, "full");
    const cents = known && known.day === today() && Date.now() - known.at < 6e4 && all.size ? known.c : await count(req); if (cents === null) return shut(4403, "off"); if (cents >= limit()) return shut(4402, "rest");
    await hello; if (ws.readyState !== 1) return; if (!early || early.v !== VERSION) return shut(4400, early ? "old" : "off"); if (all.size >= players) return shut(4429, "full");
    const s = typeof early.s === "string" && /^[2-9A-HJ-NP-Z]{16}$/.test(early.s) ? early.s : null, now = Date.now(); let old = s && ([...all.values()].find((o) => o.s === s) || past.get(s)); if (old && all.get(old.id) === old) { const w = old.ws; leave(old); w.terminate(); } else if (old && now - old.left > BACK_MS) old = null; if (s) past.delete(s);
    if (old) { p = Object.assign(old, { ws, map: -1, pos: null, moved: now, heard: now }); p.met.clear(); p.sent.clear(); look(p, early); } else {
    const used = new Set([...past.values()].map((o) => o.id)); while (all.has(next) || used.has(next) || next === 0) next = next + 1 & 65535; const id = next; next = next + 1 & 65535;
    p = { id, s, ws, map: -1, x: 0, z: 0, ax: 1e9, az: 0, pos: null, at: 0, moved: now, heard: now, met: new Set(), sent: new Map(), hidden: new Set(), by: new Set() }; look(p, early);
    const taken = new Set([...all.values(), ...past.values()].map((o) => o.n.join())), pick = () => WORDS.map((w) => Math.floor(Math.random() * w)); let name = Array.isArray(early.n) && early.n.length === 3 && early.n.every((v, i) => whole(v, WORDS[i])) ? early.n : pick(); while (taken.has(name.join())) name = pick(); p.n = name; }
    all.set(p.id, p); if (!clock) { since = Date.now(); flushed = since; cpu = process.cpuUsage(); bytes = 0; clock = setInterval(beat, tick); clock.unref?.(); } say(p, { k: "hi", i: p.id, n: p.n }); told = 0;
  }
  /** Hero and face, as checked numbers. */
  const look = (p, m) => { const g = m.g === "f" ? "f" : "m", f = typeof m.f === "string" && /^\d{7}$/.test(m.f) ? m.f : ""; if (p.g === g && p.f === f) return false; p.g = g; p.f = f; return true; };
  return { join, all, flush };
}
