// Relay for friends in the Raipur game (api/_lib/game-relay.js). Needs the package ws. Run: node tests/game-relay.test.mjs
import assert from "node:assert/strict";
import crypto from "node:crypto";
import http from "node:http";
import { relay } from "../api/_lib/game-relay.js";
const { WebSocketServer, WebSocket } = await import("ws").catch(async () => import(process.env.WS_PATH || "/tmp/wsx/node_modules/ws/wrapper.mjs")).catch(() => { console.log("game relay: skipped, package ws is not installed"); process.exit(0); });

const hash = (s) => crypto.createHash("sha256").update(`raipuriha-room:${s}`).digest("hex"), code = "ABCDEF", key = "K".repeat(20), a = "A".repeat(16), b = "B".repeat(16), docs = { [hash(code)]: { k: hash(key), t: Date.now() + 1e6 }, [`${hash(code)}_${a}`]: { a: "relay" }, [`${hash(code)}_${b}`]: { a: "relay" } };
const db = async () => ({ collection: () => ({ doc: (id) => ({ get: async () => ({ exists: id in docs, data: () => docs[id] }) }) }) });
const server = http.createServer(), hub = relay(new WebSocketServer({ server, maxPayload: 4096 }), { db, quiet: 1500, back: 400 }); await new Promise((r) => server.listen(0, r)); const url = `ws://localhost:${server.address().port}/api/game-relay`;
function open(q, origin = "https://belvoid.com") { const ws = new WebSocket(`${url}?${new URLSearchParams(q)}`, { headers: { origin } }), got = [], w = []; ws.on("message", (d) => { const s = d.toString(); w.length ? w.shift()(s) : got.push(s); }); ws.on("error", () => {}); return { ws, next: () => (got.length ? Promise.resolve(got.shift()) : new Promise((r, j) => { w.push(r); setTimeout(() => j(new Error("nothing came")), 1000); })), closed: new Promise((r) => ws.on("close", r)) }; }

assert.equal(await open({ room: code, id: a }).closed, 4404, "the maker is not here yet");
const m = open({ room: code, key }); assert.equal(await m.next(), "ready"); const g = open({ room: code, id: a }); assert.equal(await g.next(), "ready"); assert.equal(await m.next(), `+${a}`);
g.ws.send("hello|there"); assert.equal(await m.next(), `${a}|hello|there`); m.ws.send(`${a}|welcome`); assert.equal(await g.next(), "welcome"); m.ws.send(`${b}|nobody`); m.ws.send("rubbish");
const h = open({ room: code, id: b }); await h.next(); assert.equal(await m.next(), `+${b}`); h.ws.send("only for the maker"); assert.equal(await m.next(), `${b}|only for the maker`); m.ws.send(`${b}|x`); assert.equal(await h.next(), "x");
for (const q of [{ room: "ZZZZZZ", key }, { room: code, key: "2".repeat(20) }, { room: code, id: "C".repeat(16) }, {}, { room: code }]) assert.equal(await open(q).closed, 4401); assert.equal(await open({ room: code, key }, "https://spam.example").closed, 4403);
m.ws.send(`-${b}`); assert.equal(await h.closed, 4000); assert.equal(await m.next(), `-${b}`); g.ws.send("y".repeat(3500)); g.ws.send("short"); assert.equal(await m.next(), `${a}|short`, "long messages are dropped");
for (let i = 0; i < 200; i++) g.ws.send("n" + i); await new Promise((r) => setTimeout(r, 200)); let n = 0; while (await m.next().then(() => ++n, () => 0)); assert.ok(n <= 60, "floods are cut");
const m2 = open({ room: code, key }); assert.equal(await m2.next(), "ready"); assert.equal(await m.closed, 4409, "a new connection of the maker replaces the old one"); assert.equal(await m2.next(), `+${a}`, "and finds its friends again"); g.ws.send("still here"); assert.equal(await m2.next(), `${a}|still here`);
const g2 = open({ room: code, id: a }); assert.equal(await g2.next(), "ready"); assert.equal(await g.closed, 4409, "so does a new connection of a friend"); assert.equal(await m2.next(), `+${a}`); g2.ws.send("me"); assert.equal(await m2.next(), `${a}|me`);
m2.ws.close(); await m2.closed; await new Promise((r) => setTimeout(r, 100)); const m3 = open({ room: code, key }); await m3.next(); assert.equal(await m3.next(), `+${a}`, "a friend waits for the maker"); m3.ws.send(`${a}|back`); assert.equal(await g2.next(), "back"); m3.ws.close(); assert.equal(await g2.closed, 4404, "but not for ever");
delete docs[`${hash(code)}_${a}`]; const m4 = open({ room: code, key }); await m4.next(); const g4 = open({ room: code, id: a }); assert.equal(await g4.next(), "ready", "the offer may be gone by then"); m4.ws.send(`-${a}`); await g4.closed; assert.equal(await open({ room: code, id: a }).closed, 4401);
assert.equal(await m4.closed, 4408, "quiet connections are closed"); await new Promise((r) => setTimeout(r, 100)); assert.equal(hub.makers.size, 0); process.env.BELVOID_RELAY_OFF = "1"; assert.equal(await open({ room: code, key }).closed, 4403);
server.close(); console.log("game relay: all passed"); process.exit(0);
