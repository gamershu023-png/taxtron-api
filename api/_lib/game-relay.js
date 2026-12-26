/**
 * Passing on messages for friends in the Raipur game whose phones can't reach each other directly (wss /api/game-relay).
 *
 * Only used when a direct connection fails. The maker of a room holds one connection, each such friend another one; what
 * a friend sends goes to the maker and the other way round. Nothing is stored or logged: names, positions and shouts pass
 * through memory. Both have to reach the same instance of the function; if the maker isn't there the friend's page is
 * told so (4404) and tries again. While somebody is connected the instance costs about 2 US cents an hour, so quiet
 * connections are closed, and BELVOID_ROOMS_OFF=1 or BELVOID_RELAY_OFF=1 stops it.
 *
 * ?room=CODE&key=KEY   the maker. Receives "+id", "-id" and "id|text"; sends "id|text", or "-id" to let somebody go.
 * ?room=CODE&id=ID     a friend, with the id that /api/game-room gave when asking to join. Sends and receives plain text.
 * ?open=1              the open world, see game-open.js.
 */
import { isAllowedOrigin } from "./cors.js";
import { getAdminDb } from "./firebase-admin.js";
import { openWorld } from "./game-open.js";
import { roomOf } from "./game-rooms.js";
import { clientIp } from "./security.js";

const MAX_TEXT = 3000, PER_SECOND = 60, MAX_GUESTS = 6, MAX_SOCKETS = 400, MAX_PER_ADDRESS = 60, QUIET_MS = 60e3;

/** Gives a WebSocketServer (package ws) the behaviour above. */
export function relay(wss, { db = getAdminDb, quiet = QUIET_MS, open = {} } = {}) {
  const world = openWorld({ db, ...open });
  const makers = new Map(), addresses = new Map(); let sockets = 0;
  wss.on("connection", async (ws, req) => {
    const ip = clientIp(req), q = new URL(req.url, "http://x").searchParams, code = q.get("room"), id = q.get("id"), key = q.get("key"); let seen = Date.now(), n = 0, n0 = 0, room = null, ready = null, early = [];
    if (q.get("open") === "1") return world.join(ws, req, ip, isAllowedOrigin(req.headers.origin) && sockets < MAX_SOCKETS);
    sockets++; addresses.set(ip, (addresses.get(ip) || 0) + 1); const clock = setInterval(() => { if (Date.now() - seen > quiet) ws.close(4408, "quiet"); }, Math.min(quiet, 10e3)); clock.unref?.();
    ws.on("error", () => {});
    ws.on("close", () => { clearInterval(clock); sockets--; const left = addresses.get(ip) - 1; left > 0 ? addresses.set(ip, left) : addresses.delete(ip); if (!room) return; if (key) { if (makers.get(room.id) === ws) makers.delete(room.id); for (const g of ws.guests.values()) g.close(4404, "maker gone"); } else { const m = makers.get(room.id); if (m?.guests.get(id) === ws) { m.guests.delete(id); m.send(`-${id}`); } } });
    ws.on("message", (data, binary) => { const t = Date.now(); if (t - n0 > 1000) { n0 = t; n = 0; } if (binary || data.length > MAX_TEXT || ++n > PER_SECOND * (key ? MAX_GUESTS : 1)) return; seen = t; const s = data.toString(); ready ? ready(s) : early.length < 20 && early.push(s); });
    if (process.env.BELVOID_ROOMS_OFF === "1" || process.env.BELVOID_RELAY_OFF === "1") return ws.close(4403, "off");
    if (!isAllowedOrigin(req.headers.origin) || sockets > MAX_SOCKETS || addresses.get(ip) > MAX_PER_ADDRESS) return ws.close(4403, "refused");
    let found = null; try { found = await roomOf(await db(req), { code, key, id }); } catch (err) { console.warn("[game-relay]", err?.message || err); } if (ws.readyState !== 1) return; if (!found) return ws.close(4401, "no room");
    if (key) { const old = makers.get(found.id); ws.guests = new Map(); room = found; makers.set(room.id, ws); old?.close(4409, "again"); ready = (s) => { if (s[0] === "-") return ws.guests.get(s.slice(1))?.close(4000, "bye"); const i = s.indexOf("|"), g = i > 0 && ws.guests.get(s.slice(0, i)); if (g && g.bufferedAmount < 1e5) g.send(s.slice(i + 1)); }; ws.send("ready"); }
    else { const m = makers.get(found.id); if (!m || m.readyState !== 1) return ws.close(4404, "maker not here"); if (m.guests.size >= MAX_GUESTS || m.guests.has(id)) return ws.close(4429, "full"); room = found; m.guests.set(id, ws); m.send(`+${id}`); ready = (s) => { const k = makers.get(room.id); if (k?.readyState === 1 && k.bufferedAmount < 1e6) k.send(`${id}|${s}`); }; ws.send("ready"); }
    for (const s of early) ready(s); early = null;
  });
  return { makers, world };
}
