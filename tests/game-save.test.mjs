// Optional online save of the Raipur game (api/_lib/game-save.js). Run: node tests/game-save.test.mjs
import assert from "node:assert/strict";
import handler from "../api/export-payment.js";
import { clean, handleGameSave, makeCode } from "../api/_lib/game-save.js";

const saved = new Map(); let n = 0;
const ref = (id) => ({ id, async get() { return { exists: saved.has(id), data: () => structuredClone(saved.get(id)) }; }, async set(d, o) { saved.set(id, o?.merge ? { ...saved.get(id), ...d } : d); }, async delete() { saved.delete(id); } });
const _adminDb = { runTransaction() { throw new Error("no hashed IP address may be saved"); }, collection(c) { assert.equal(c, "game_saves"); return { doc: ref, where: (f, op, v) => ({ limit: () => ({ get: async () => ({ docs: [...saved].filter(([, d]) => d[f] < v).map(([id]) => ({ ref: ref(id) })) }) }) }) }; } };
const now = Date.parse("2026-12-25T10:00:00Z");
async function call(body, { origin = "https://belvoid.com", ip = `10.1.0.${n++ & 255}`, at = now, via } = {}) {
  const res = { setHeader() {}, status(c) { this.code = c; return this; }, json(d) { this.body = d; return this; }, end() { return this; } }, req = { method: "POST", url: "/api/game-save", query: { action: "game" }, body, headers: { origin, "x-forwarded-for": ip }, _adminDb };
  await (via ? via(req, res) : handleGameSave(req, body, res, { now: at })); return res;
}
const d = { n: "मनटोरा", g: "f", f: "3600001", c: 1234, own: ["car", "bike"], ups: { bike: 2 }, cols: { bike: "#c21f7a" } };
const { code } = (await call({ do: "new", d }, { via: handler })).body; assert.match(code, /^[2-9A-Z]{4}-[2-9A-Z]{4}-[2-9A-Z]{4}$/);
assert.equal(saved.size, 1); assert.ok(!JSON.stringify([...saved]).includes(code), "the code itself is not stored");
assert.deepEqual(Object.keys([...saved.values()][0]).sort(), ["c", "cols", "day", "f", "g", "n", "own", "ups"], "nothing else is stored");
assert.deepEqual((await call({ do: "get", code })).body.d, d);
assert.equal((await call({ do: "put", code, d: { ...d, c: 99 } })).code, 200); assert.equal((await call({ do: "get", code })).body.d.c, 99);
assert.equal((await call({ do: "get", code: makeCode() })).code, 404); for (const c of ["", null, {}, "x", "../users/a", code.toLowerCase()]) assert.equal((await call({ do: "get", code: c })).code, 404);
assert.equal((await call({ do: "put", code: makeCode(), d })).code, 404, "an unknown code can't create a save"); assert.equal(saved.size, 1);
assert.equal((await call({ do: "new", d }, { origin: "https://spam.example" })).code, 403);
// The Android game sends no Origin. Its brakes and suspension stay when the browser game saves without knowing them.
const app = (await call({ do: "new", d: { ...d, own: ["bike", "scooter"], br: { scooter: 2, tank: 1 }, so: { bike: 9 } } }, { origin: "" })).body.code; assert.ok(app); assert.deepEqual((await call({ do: "get", code: app })).body.d, { ...d, own: ["car", "bike", "scooter"], br: { scooter: 2 } });
await call({ do: "put", code: app, d }); assert.deepEqual((await call({ do: "get", code: app })).body.d.br, { scooter: 2 }); await call({ do: "put", code: app, d: { ...d, br: {} } }); assert.equal((await call({ do: "get", code: app })).body.d.br, undefined); await call({ do: "del", code: app });
assert.equal((await call({ do: "drop" })).code, 400); assert.equal((await call(null)).code, 400);
assert.deepEqual(clean({ n: "<b>Ra'm</b>\u0000 1234567890123456", g: "x", f: "12<b>45", c: 1e99, own: ["tank", "suv"], ups: { bike: 9, suv: 1, __proto__: { bus: 1 } }, cols: { car: "red", suv: "#ABCDEF" }, admin: true }), { n: "bRa'mb 123456789", g: "m", f: "", c: 1e7, own: ["car", "suv"], ups: { suv: 1 }, cols: { suv: "#ABCDEF" } });
assert.deepEqual(clean(null), { n: "", g: "m", f: "", c: 0, own: ["car"], ups: {}, cols: {} }); assert.equal(clean({ c: -5 }).c, 0); assert.equal(clean({ c: "NaN" }).c, 0);
await call({ do: "new", d }, { at: now + 400 * 864e5 }); assert.equal(saved.size, 1, "a save unused for a year is removed");
const last = (await call({ do: "new", d })).body.code; assert.equal((await call({ do: "del", code: last })).code, 200); assert.equal((await call({ do: "get", code: last })).code, 404);
let r; for (let i = 0; i < 31; i++) r = await call({ do: "get", code: makeCode() }, { ip: "9.9.9.8" }); assert.equal(r.code, 429, "codes can't be tried in bulk");
console.log("game save: all passed");
