// Rooms for friends in the Raipur game (api/_lib/game-rooms.js). Run: node tests/game-rooms.test.mjs
import assert from "node:assert/strict";
import handler from "../api/export-payment.js";
import { handleGameRoom, isSdp, roomOf } from "../api/_lib/game-rooms.js";

const saved = new Map(); let n = 0, reads = 0;
const ref = (id) => ({ id, async get() { reads++; return { exists: saved.has(id), data: () => structuredClone(saved.get(id)) }; }, async set(d, o) { saved.set(id, o?.merge ? { ...saved.get(id), ...d } : d); }, async delete() { saved.delete(id); } });
const _adminDb = { runTransaction() { throw new Error("no hashed IP address may be saved"); }, collection(c) { assert.equal(c, "game_rooms"); return { doc: ref, where: (f, op, v) => ({ limit: (k) => ({ get: async () => ({ docs: [...saved].filter(([, d]) => (f in d) && (op === "==" ? d[f] === v : d[f] < v)).slice(0, k).map(([id, d]) => ({ ref: ref(id), data: () => structuredClone(d) })) }) }) }) }; } };
const now = Date.parse("2026-12-26T10:00:00Z"), HOUR = 3600e3;
const word = (c) => String(++n + 1e5).replace(/[01]/g, "Z").padStart(20, c), rooms = () => [...saved.keys()].filter((k) => !k.startsWith("w_")).length;
async function call(body, { origin = "https://belvoid.com", ip = `10.2.0.${n++ & 255}`, at = now, via } = {}) {
  if (body?.do === "open" && !body.lan && !("code" in body) && !("who" in body)) body = { ...body, who: word("A") };
  const res = { setHeader() {}, status(c) { this.code = c; return this; }, json(d) { this.body = d; return this; }, end() { return this; } }, req = { method: "POST", url: "/api/game-room", query: { action: "room" }, body, headers: { origin, "x-forwarded-for": ip }, _adminDb };
  await (via ? via(req, res) : handleGameRoom(req, body, res, { now: at })); return res;
}
const sdp = (x) => `v=0\r\no=- ${x} 2 IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\na=group:BUNDLE 0\r\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\r\nc=IN IP4 0.0.0.0\r\na=ice-ufrag:abcd\r\n`;

// A room is made, a player asks, the maker answers, the player picks the answer up once.
const { code, key } = (await call({ do: "open" }, { via: handler })).body; assert.match(code, /^[2-9A-HJ-NP-Z]{6}$/); assert.match(key, /^[2-9A-HJ-NP-Z]{20}$/); saved.clear();
const R = (await call({ do: "open" })).body, { left, until } = R, A = { code: R.code, key: R.key }; assert.ok(!JSON.stringify([...saved]).includes(R.key) && !JSON.stringify([...saved]).includes(R.code), "code and key are not stored");
assert.deepEqual((await call({ do: "wait", ...A, since: 0 })).body, { asks: [], since: 0 });
const { id } = (await call({ do: "ask", code: R.code, o: sdp(1) })).body; assert.deepEqual((await call({ do: "look", code: R.code, id })).body, {});
const w = (await call({ do: "wait", ...A, since: 0 })).body; assert.deepEqual(w.asks, [{ id, o: sdp(1) }]);
reads = 0; assert.deepEqual((await call({ do: "wait", ...A, since: w.since })).body.asks, []); assert.equal(reads, 1, "waiting costs one read when nobody is new");
assert.equal((await call({ do: "say", ...A, id, a: sdp(2) })).code, 200); assert.deepEqual((await call({ do: "wait", ...A })).body.asks, [], "an answered player is not listed again");
assert.deepEqual((await call({ do: "look", code: R.code, id })).body, { a: sdp(2) }); assert.equal((await call({ do: "look", code: R.code, id })).code, 404); assert.equal(rooms(), 1, "the offer is gone after the answer is picked up");
const two = (await call({ do: "ask", code: R.code, o: sdp(3) }, { at: now })).body.id; assert.equal((await call({ do: "wait", ...A, since: w.since })).body.asks.length, 1, "two players in the same millisecond are both seen");
await call({ do: "say", ...A, id: two, no: "full" }); assert.deepEqual((await call({ do: "look", code: R.code, id: two })).body, { no: "full" });

// Only the maker can read offers, answer, renew or close.
const X = "2".repeat(20); for (const what of ["wait", "say", "close", "open"]) for (const key of [X, "", null, { a: 1 }, undefined]) assert.equal((await call({ do: what, code: R.code, key, id: two, a: sdp(1) })).code, 404, `${what} needs the key`);
for (const c of ["", null, {}, "abc", R.code.toLowerCase(), "../../a", "ZZZZZZZ"]) for (const what of ["ask", "look", "wait"]) assert.equal((await call({ do: what, code: c, key: R.key, id: two, o: sdp(1) })).code, 404);
for (const i of ["", null, "x", "../../../../aaaa", "2".repeat(16)]) { assert.equal((await call({ do: "look", code: R.code, id: i })).code, 404); assert.equal((await call({ do: "say", ...A, id: i, a: sdp(1) })).code, 404); }
assert.equal((await call({ do: "drop" })).code, 400); assert.equal((await call(null)).code, 400); for (const origin of ["", "https://spam.example"]) assert.equal((await call({ do: "open" }, { origin })).code, 403);

// Nothing but a data connection's description is stored.
assert.ok(isSdp(sdp(1))); for (const o of [null, 5, "", "hello", "v=0\r\n" + "x".repeat(100), sdp(1) + "x".repeat(8000), sdp(1) + "m=audio 9 RTP\r\n", sdp(1) + "\u0928", sdp(1) + "\u0000", { v: 0 }]) { assert.ok(!isSdp(o)); assert.equal((await call({ do: "ask", code: R.code, o })).code, 400); }
for (let i = 0; i < 12; i++) assert.equal((await call({ do: "ask", code: R.code, o: sdp(i) })).code, 200); assert.equal((await call({ do: "ask", code: R.code, o: sdp(1) })).code, 429, "a room can't be flooded");

// Time: an online room is its maker's for seven days, open while the maker plays, and can't be had for longer.
const DAY = 24 * HOUR; assert.equal(left, 2); assert.equal(until, now + 7 * DAY); assert.equal((await call({ do: "ask", code: R.code, o: sdp(1) }, { at: now + 3 * HOUR })).body.code, "AWAY"); assert.equal((await call({ do: "wait", ...A }, { at: now + 3 * HOUR })).code, 200);
assert.deepEqual((await call({ do: "open", ...A }, { at: now + 3 * HOUR })).body, { ...A, until }); assert.equal((await call({ do: "ask", code: R.code, o: sdp(1) }, { at: now + 3 * HOUR })).code, 200, "old offers are swept, so there is room again");
assert.equal((await call({ do: "close", ...A, keep: true }, { at: now + 4 * HOUR })).code, 200); assert.equal(rooms(), 1, "no offers are left"); assert.equal((await call({ do: "ask", code: R.code, o: sdp(1) }, { at: now + 4 * HOUR })).body.code, "AWAY"); assert.deepEqual((await call({ do: "open", ...A }, { at: now + 6 * DAY })).body, { ...A, until }, "opened again on the sixth day, for no longer");
assert.equal((await call({ do: "open", ...A }, { at: until + 1 })).code, 404); assert.equal((await call({ do: "open", ...A, lan: true }, { at: now })).code, 200); assert.equal((await call({ do: "close", ...A })).code, 200); assert.equal(rooms(), 0, "nothing is left of a closed room"); assert.equal((await call({ do: "open", ...A })).code, 404, "a code can't be made up");
{ // Three servers in seven days for one device; same Wi-Fi without a limit.
  saved.clear(); const who = word("B"), made = []; for (let i = 0; i < 3; i++) { const x = await call({ do: "open", who }, { at: now + i * DAY }); assert.equal(x.body.left, 2 - i); made.push(x.body); } const no = await call({ do: "open", who }, { at: now + 3 * DAY }); assert.equal(no.code, 429); assert.deepEqual([no.body.code, no.body.next], ["WEEK", now + 7 * DAY]); assert.ok(!JSON.stringify([...saved]).includes(who));
  for (let i = 0; i < 5; i++) assert.equal((await call({ do: "open", lan: true, who })).code, 200); assert.equal((await call({ do: "open" })).body.left, 2, "others are not affected"); for (const m of made) assert.equal((await call({ do: "open", code: m.code, key: m.key }, { at: now + 3 * DAY })).code, 200); assert.equal((await call({ do: "open", who }, { at: now + 7 * DAY + 1 })).body.left, 0); for (const w of [undefined, "", "x".repeat(20), 5]) assert.equal((await call({ do: "open", who: w })).code, 400); saved.clear(); }
await call({ do: "open" }, { at: now }); await call({ do: "open" }, { at: now + 8 * DAY }); assert.equal(rooms(), 1, "rooms past their time are removed");
// Same Wi-Fi: codes of rooms behind the same address, nothing about others, no readable address, shorter life.
saved.clear(); const H = "49.36.1.2", L = (await call({ do: "open", lan: true }, { ip: H })).body, near = async (ip, at) => (await call({ do: "near" }, { ip, at })).body.rooms;
assert.deepEqual(await near(H), [L.code]); assert.deepEqual(await near("49.36.1.3"), []); assert.ok(!JSON.stringify([...saved]).includes(H)); await call({ do: "open" }, { ip: H }); assert.deepEqual(await near(H), [L.code], "online rooms are not listed");
assert.deepEqual(await near(H, now + HOUR / 2), []); assert.equal((await call({ do: "open", ...L, lan: true }, { ip: H, at: now + HOUR / 2 })).code, 200); assert.deepEqual(await near(H, now + HOUR / 2), [L.code]);
const L6 = (await call({ do: "open", lan: true }, { ip: "2409:40d4:12:3400:1::9" })).body; assert.deepEqual(await near("2409:40d4:12:3400:aaaa:bbbb:cccc:1"), [L6.code]); assert.deepEqual(await near("2409:40d4:12:3401::1"), []);

// Relay: only online rooms, only with the maker's key or an answered id.
{ const T = Date.now(), O = (await call({ do: "open" }, { at: T })).body, { id } = (await call({ do: "ask", code: O.code, o: "relay" }, { at: T })).body, db = _adminDb; assert.equal(await roomOf(db, { code: O.code, id }), null, "not before the maker agreed"); assert.equal((await call({ do: "say", ...O, id, a: "relay" }, { at: T })).code, 200); assert.deepEqual((await call({ do: "look", code: O.code, id }, { at: T })).body, { a: "relay" });
  assert.ok(await roomOf(db, { code: O.code, id })); assert.ok(await roomOf(db, { code: O.code, key: O.key })); assert.equal(await roomOf(db, { code: O.code, key: "2".repeat(20) }), null); assert.equal(await roomOf(db, { code: O.code }), null); const W = (await call({ do: "open", lan: true }, { at: T })).body; assert.equal(await roomOf(db, { code: W.code, key: W.key }), null, "a Wi-Fi room is never relayed"); }
{ // Trying again and again must not block a room (26 Dec 2026: ten taps on "join" filled it for ten minutes).
  const O = (await call({ do: "open" })).body; let old; for (let i = 0; i < 30; i++) { const x = await call({ do: "ask", code: O.code, o: sdp(i), old }); assert.equal(x.code, 200, "try " + i); old = x.body.id; } assert.deepEqual((await call({ do: "wait", ...O })).body.asks.map((x) => x.id), [old], "only the last try is left");
  for (let i = 0; i < 11; i++) await call({ do: "ask", code: O.code, o: sdp(i) }); assert.equal((await call({ do: "ask", code: O.code, o: sdp(1) })).code, 429); const later = now + 80e3, z = await call({ do: "ask", code: O.code, o: sdp(5) }, { at: later }); assert.equal(z.code, 200, "offers nobody waits for any more don't count"); assert.deepEqual((await call({ do: "wait", ...O }, { at: later })).body.asks.map((x) => x.id), [z.body.id]); }
process.env.BELVOID_ROOMS_OFF = "1"; assert.equal((await call({ do: "open" })).body.code, "ROOMS_OFF"); delete process.env.BELVOID_ROOMS_OFF;
{ // Reports: known fields only, no address, gone after 90 days, and they work while rooms are off.
  saved.clear(); assert.equal((await call({ do: "report", why: 1, n: "<b>Rude</b> नाँव", open: false, map: "raipur", x: "more" })).code, 200); const [id, d] = [...saved][0]; assert.match(id, /^r_[2-9A-HJ-NP-Z]{16}$/); assert.deepEqual(d, { rep: now, why: 1, n: "bRudeb नाँव", open: false, map: "raipur", t: now + 90 * DAY });
  for (const why of [4, -1, "1", null]) assert.equal((await call({ do: "report", why })).code, 400); assert.equal((await call({ do: "report", why: 0 }, { origin: "https://spam.example" })).code, 403); process.env.BELVOID_ROOMS_OFF = "1"; assert.equal((await call({ do: "report", why: 0, n: 5, map: "../x" })).code, 200); delete process.env.BELVOID_ROOMS_OFF; }
let r; for (let i = 0; i < 121; i++) r = await call({ do: "ask", code: "222222", o: sdp(1) }, { ip: "9.9.9.7" }); assert.equal(r.code, 429, "codes can't be tried in bulk");
console.log("game rooms: all passed");
