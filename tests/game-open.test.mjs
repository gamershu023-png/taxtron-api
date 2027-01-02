// The open world of the Raipur game (api/_lib/game-open.js). Needs the package ws. Run: node tests/game-open.test.mjs
import assert from "node:assert/strict";
import http from "node:http";
import { SIZE, today } from "../api/_lib/game-open.js";
import { relay } from "../api/_lib/game-relay.js";
const { WebSocketServer, WebSocket } = await import("ws").catch(async () => import(process.env.WS_PATH || "/tmp/wsx/node_modules/ws/wrapper.mjs")).catch(() => { console.log("game open: skipped, package ws is not installed"); process.exit(0); });

const docs = {}, ref = (id) => ({ id }); let broken = false;
const db = async () => ({ collection: (c) => { assert.equal(c, "game_rooms"); return { doc: ref }; }, runTransaction: async (f) => { if (broken) throw new Error("no database"); return f({ get: async (r) => ({ exists: r.id in docs, data: () => docs[r.id] }), set: (r, d) => { docs[r.id] = d; } }); } });
const server = http.createServer(), hub = relay(new WebSocketServer({ server, maxPayload: 4096 }), { db, open: { idle: 1500, tick: 40, players: 5, flushMs: 300 } }); await new Promise((r) => server.listen(0, r)); const url = `ws://localhost:${server.address().port}/api/game-relay?open=1`, wait = (ms) => new Promise((r) => setTimeout(r, ms));
let k = 0; const all = [];
async function player(hi = {}, { origin = "https://belvoid.com", ip = `10.0.0.${++k}` } = {}) { const ws = new WebSocket(url, { headers: { ...(origin && { origin }), "x-forwarded-for": ip } }), p = { ws, text: [], pos: [] }; ws.on("error", () => {}); ws.on("message", (d, b) => (b ? p.pos.push(d) : p.text.push(JSON.parse(d.toString())))); p.closed = new Promise((r) => ws.on("close", (c) => r(c))); p.find = (x) => p.text.filter((m) => m.k === x); ws.on("open", () => hi && ws.send(JSON.stringify({ k: "hi", v: 2, g: "m", f: "1234567", ...hi }))); for (let i = 0; i < 60 && !p.find("hi").length && ws.readyState < 2; i++) await wait(10); p.me = p.find("hi")[0]; all.push(p); return p; }
function at(p, map, x, z, len = SIZE) { const b = Buffer.alloc(len); b[0] = map; if (len >= SIZE) { b.writeFloatLE(x, 5); b.writeFloatLE(z, 9); } p.ws.send(b); }
const seen = (p) => p.pos.flatMap((b) => Array.from({ length: b.length / (SIZE + 2) }, (_, i) => b.readUInt16LE(i * (SIZE + 2))));

const a = await player({ n: [1, 2, 3] }), b = await player({ n: [1, 2, 3] }), c = await player({ n: "Raju, call 98…", name: "x", g: "<b>", f: "<script>" }); assert.deepEqual(a.me.n, [1, 2, 3], "a name is kept"); assert.notDeepEqual(b.me.n, [1, 2, 3], "but not given twice"); assert.ok(c.me.n.every(Number.isInteger));
at(a, 0, 10, 10); at(b, 0, 20, 10); at(c, 1, 10, 10); await wait(150);
assert.deepEqual([...new Set(seen(a))], [b.me.i], "the same map only"); assert.equal(seen(c).length, 0); assert.deepEqual(a.find("in")[0].l, [[b.me.i, b.me.n, "m", "1234567"]]);
at(c, 0, 30, 10); await wait(120); const card = a.find("in").flatMap((m) => m.l).find((l) => l[0] === c.me.i); assert.deepEqual(card, [c.me.i, c.me.n, "m", ""], "nothing typed gets through"); assert.ok(!JSON.stringify([a.text, b.text]).includes("98"));
const before = seen(b).length; at(a, 0, NaN, 1); at(a, 0, 1e9, 1); at(a, 0, 1, 1, 10); a.ws.send("rubbish"); a.ws.send("[1]"); a.ws.send('{"k":"hi","v":1}'); await wait(120); assert.equal(seen(b).length, before, "still players and rubbish cost no messages");
a.ws.send('{"k":"y","t":3}'); a.ws.send('{"k":"y","t":4}'); a.ws.send('{"k":"y","t":"hello"}'); await wait(60); assert.deepEqual(b.find("y"), [{ k: "y", i: a.me.i, t: 3 }], "one shout in three seconds, numbers only");
b.ws.send(JSON.stringify({ k: "hide", i: a.me.i })); await wait(60); const n = seen(b).filter((i) => i === a.me.i).length; at(a, 0, 12, 10); await wait(120); assert.equal(seen(b).filter((i) => i === a.me.i).length, n, "hidden is hidden");
const d = await player(), e = await player({}, { origin: "" }); // the Android game sends no Origin
 assert.equal(await (await player()).closed, 4429, "five players at most here"); for (const p of [d, e]) at(p, 0, 15, 15); await wait(120); for (const p of [c, d, e]) p.ws.send(JSON.stringify({ k: "hide", i: a.me.i })); assert.equal(await a.closed, 4403, "hidden by four players: out"); assert.deepEqual(a.find("end"), [{ k: "end", why: "out" }]);
assert.equal(await (await player({}, { origin: "https://spam.example" })).closed, 4403); assert.equal(await (await player({ v: 9 })).closed, 4400);
assert.deepEqual((await Promise.all([b, c, d, e].map((p) => p.closed))), [4408, 4408, 4408, 4408], "standing still for long ends it"); await wait(60); assert.equal(hub.world.all.size, 0);

// Coming back within 90 seconds with the same random number: the same player, not a second one.
const S = "ABCDEFGHJKMNPQRS", g1 = await player({ s: S }), w1 = await player(); at(g1, 0, 1, 1); at(w1, 0, 2, 2); await wait(100); assert.equal(w1.find("in").length, 1); g1.ws.terminate(); await wait(30); assert.equal(w1.find("o").length, 0, "a break is not a farewell");
const g2 = await player({ s: S }); assert.deepEqual([g2.me.i, g2.me.n], [g1.me.i, g1.me.n]); const g3 = await player({ s: S }); assert.equal(g3.me.i, g1.me.i); assert.notEqual(await g2.closed, 1000, "the new connection replaces the old one"); await wait(50); assert.equal(hub.world.all.size, 2);
at(g3, 0, 3, 3); await wait(100); at(g3, 4, 3, 3); await wait(60); assert.deepEqual(w1.find("o"), [{ k: "o", i: g1.me.i }], "gone to another map"); at(g3, 0, 3, 3); await wait(100); g3.ws.send('{"k":"bye"}'); await g3.closed; await wait(30); assert.equal(w1.find("o").length, 2); w1.ws.close(); await w1.closed; await wait(60); assert.equal(hub.world.all.size, 0);

// Money: what was used is counted for the day, and the limit ends it for everybody.
const day = `open-${today()}`; assert.ok(docs[day].c > 0 && docs[day].c < 1, "cents: " + docs[day].c); assert.ok(docs[day].t > Date.now()); assert.equal(Object.keys(docs).length, 1, "nothing is stored about players");
const f = await player(); assert.ok(f.me); docs[day].c = 25; assert.equal(await f.closed, 4402); assert.equal(await (await player()).closed, 4402); docs[day].c = 0; broken = true; assert.equal(await (await player()).closed, 4403, "no count, no open world"); broken = false; process.env.BELVOID_OPEN_OFF = "1"; assert.equal(await (await player()).closed, 4403); delete process.env.BELVOID_OPEN_OFF; assert.ok((await player()).me);
assert.equal(today(Date.parse("2026-12-26T18:29:00Z")), "2026-12-26"); assert.equal(today(Date.parse("2026-12-26T18:31:00Z")), "2026-12-27");
server.close(); console.log("game open: all passed"); process.exit(0);
