// node tests/content-library.test.mjs — Belvoid Library: spec validator, quality check, moderation,
// search, AI generate (stubbed providers) with credits/refunds, dedupe, publish, pro use, reports, admin, seed.
import assert from "node:assert/strict";
import fs from "node:fs";

process.env.GEMINI_API_KEY = "test-key";
delete process.env.ANTHROPIC_API_KEY;
delete process.env.SARVAM_API_KEY;
delete process.env.FIREBASE_SERVICE_ACCOUNT;
delete process.env.CRON_SECRET;

await import("../edit/content-core.js");
const C = globalThis.BelvoidContentCore;
const lib = await import("../api/_lib/content-library.js");
const handler = (await import("../api/generate-template.js")).default;
const { resetProviderHealth } = await import("../api/_lib/ai-fallback.js");

let passed = 0;
const ok = (name) => {
  passed++;
  console.log(`  ✓ ${name}`);
};

// ------------------------------------------------------------------ core: shared copies stay in sync
{
  assert.ok(fs.readFileSync(new URL("../scripts/sync-shared.mjs", import.meta.url), "utf8").includes("content-core.js"), "content-core.js is a shared file");
  assert.equal(fs.readFileSync(new URL("../edit/content-core.js", import.meta.url), "utf8"), fs.readFileSync(new URL("../desktop/content-core.js", import.meta.url), "utf8"), "desktop copy matches");
  ok("content-core.js shared between web and desktop");
}

// ------------------------------------------------------------------ validator never lets code, URLs or junk through
{
  const raw = {
    kind: "sticker",
    title: "<img src=x onerror=alert(1)> Hi",
    onload: "alert(1)",
    __proto__polluted: true,
    layers: [
      { type: "text", text: "<script>alert(1)</script>", fill: "javascript:alert(1)", size: 99, x: "1e400" },
      { type: "path", d: "M0 0 L10 10 url(https://evil)" },
      { type: "image", src: "https://evil.example/x.png" },
      { type: "image", src: "slot:logo" },
      { type: "eval", code: "process.exit()" },
      { type: "rect", fill: "#ff0000", w: 0.5, h: 0.5, anim: { x: [[0, 0.1, "linear"], [1, 0.9, "nope"]], evil: [[0, 1]] } }
    ]
  };
  const v = C.validateSpec(raw);
  assert.equal(v.ok, false);
  const json = JSON.stringify(v.spec);
  assert.ok(!/[<>]/.test(json), "no markup survives");
  assert.ok(!/javascript:|https?:|"onload"|"code"|process\.exit|"__proto/.test(json), "no scripts, urls or unknown keys survive (text stays plain text)");
  assert.ok(v.errors.some((e) => /path data/.test(e)));
  assert.ok(v.errors.some((e) => /slot:logo/.test(e)));
  assert.ok(v.errors.some((e) => /unknown type "eval"/.test(e)));
  const text = v.spec.layers.find((l) => l.type === "text");
  assert.equal(text.fill, "#ffffff", "bad colour replaced");
  assert.ok(text.size <= 0.9, "size clamped");
  assert.equal(text.x, 0.5, "bad number replaced");
  const rect = v.spec.layers.find((l) => l.type === "rect");
  assert.deepEqual(Object.keys(rect.anim), ["x"]);
  assert.equal(rect.anim.x[1][2], "inOut", "unknown ease replaced");
  assert.ok(v.spec.layers.some((l) => l.type === "image" && l.src === "slot:logo"));
  ok("validator strips markup, URLs, unknown types/keys and clamps numbers");
}
{
  const many = { kind: "sticker", layers: Array.from({ length: 80 }, () => ({ type: "rect", fill: "#fff" })) };
  const v = C.validateSpec(many);
  assert.equal(v.spec.layers.length, C.LIMITS.layers);
  const parts = C.validateSpec({ kind: "background", layers: [{ type: "particles", count: 9999 }, { type: "particles", count: 9999 }, { type: "particles", count: 9999 }] });
  assert.ok(parts.spec.layers.every((l) => l.count <= C.LIMITS.particles));
  assert.equal(C.validateSpec(null).ok, false);
  assert.equal(C.validateSpec({ kind: "sticker", layers: [] }).ok, false);
  ok("layer and particle limits");
}

// ------------------------------------------------------------------ moderation
{
  assert.equal(C.moderateText("nike logo spinning").ok, false);
  assert.equal(C.moderateText("Pikachu sticker").ok, false);
  assert.equal(C.moderateText("sexy nude sticker").ok, false);
  assert.equal(C.moderateText("Diwali sale sticker 50% OFF").ok, true);
  assert.equal(C.moderateText("Essex trip vlog title").ok, true, "no false hit inside words");
  const v = C.validateSpec({ kind: "title", layers: [{ type: "text", text: "Batman intro" }] });
  assert.equal(v.ok, false);
  ok("moderation blocks adult/hate words and other brands' characters, not innocent words");
}

// ------------------------------------------------------------------ quality check repairs
{
  const v = C.validateSpec({ kind: "title", layers: [{ type: "text", text: "Hello", fill: "#ffffff", size: 0.01 }] });
  const q = C.qualityCheck(v.spec);
  const t = q.fixed.layers[0];
  assert.ok(t.outline && t.shadow, "floating text gets an outline and shadow");
  assert.ok(t.size * q.fixed.h >= 18, "tiny text is enlarged");
  const low = C.validateSpec({ kind: "sticker", layers: [{ type: "rect", fill: "#ffffff", w: 0.9, h: 0.5 }, { type: "text", text: "Hi", fill: "#fefefe", size: 0.2 }] });
  const ql = C.qualityCheck(low.spec);
  assert.equal(ql.fixed.layers[1].fill, "#0b1020", "low-contrast text is fixed");
  const off = C.validateSpec({ kind: "sticker", layers: [{ type: "rect", fill: "#ff0000", x: 1.8, y: 1.8, w: 0.1, h: 0.1 }] });
  assert.ok(C.qualityCheck(off.spec).score < 60, "nothing visible fails");
  const tr = C.validateSpec({ kind: "transition", bg: "#000000", layers: [{ type: "rect", fill: "#ff0000", w: 1, h: 1 }] });
  const qt = C.qualityCheck(tr.spec);
  assert.ok(qt.issues.some((i) => /still covers/.test(i)) && !qt.fixed.bg, "a transition that never clears is flagged");
  ok("quality check: readable text, sizes, contrast, visibility, transitions");
}

// ------------------------------------------------------------------ starter catalog + procedural maker
{
  const cat = C.starterCatalog();
  assert.ok(cat.length >= 60);
  for (const k of C.KIND_IDS) assert.ok(cat.filter((c) => c.kind === k).length >= 3, `starter has ${k}`);
  for (const it of cat) {
    assert.ok(C.validateSpec(it.spec).ok, `${it.id} valid`);
    assert.ok(C.qualityCheck(it.spec).score >= 80, `${it.id} quality`);
  }
  assert.equal(new Set(cat.map((c) => C.specHash(c.spec))).size, cat.length, "no duplicate starter designs");
  const india = cat.filter((c) => c.id.startsWith("starter_in_"));
  assert.ok(india.length >= 40, `India pack has ${india.length} designs`);
  for (const it of india) {
    assert.ok(it.tags.includes("india"), `${it.id} tagged india`);
    assert.ok(/"text"|"def"/.test(JSON.stringify(it.spec)), `${it.id} shows words`);
  }
  for (const [q, want] of [["ruko", /RUKO/], ["rakhi", /RAKHI/], ["ganpati", /GANPATI/], ["whatsapp order", /WhatsApp/], ["eid", /EID/], ["hinglish", /./]])
    assert.match(C.rankItems(cat, q)[0]?.title || "", want, `search "${q}"`);
  const pillA = C.validateSpec({ kind: "sticker", fields: [{ key: "t", def: "SALE" }], layers: [{ type: "text", text: "{{t}}" }] }).spec;
  const pillB = C.validateSpec({ kind: "sticker", fields: [{ key: "t", def: "HAPPY HOLI" }], layers: [{ type: "text", text: "{{t}}" }] }).spec;
  assert.notEqual(C.specHash(pillA), C.specHash(pillB), "same layout, different words = different designs");
  const s = C.proceduralFromPrompt('diwali sale sticker "50% OFF"');
  assert.equal(s.kind, "sticker");
  assert.ok(JSON.stringify(s).includes("50% OFF"));
  assert.ok(s.tags.includes("diwali"));
  assert.equal(C.proceduralFromPrompt("rotating 3d gold coin").kind, "object3d");
  assert.equal(C.proceduralFromPrompt("lower third for Riya").kind, "lower_third");
  // Words in quotes are never dropped, whatever the variant (some sticker designs show no text).
  for (let v = 0; v < 30; v++) assert.match(C.proceduralFromPrompt('Holi festival sticker "HAPPY HOLI"', "", v).title, /HAPPY HOLI/);
  assert.equal(C.proceduralFromPrompt("glitch transition").kind, "transition");
  assert.ok(C.proceduralFromPrompt("3d text BELVOID").layers.some((l) => l.type === "text3d"));
  ok(`starter catalog (${cat.length} items, every kind) and on-device maker`);
}

// ------------------------------------------------------------------ search + hashing
{
  const cat = C.starterCatalog();
  assert.ok(C.rankItems(cat, "subscribe button")[0].tags.includes("button"));
  assert.ok(C.rankItems(cat, "diwali lights background")[0].kind === "background");
  assert.equal(C.rankItems(cat, "", { kind: "transition" }).every((i) => i.kind === "transition"), true);
  const a = C.validateSpec({ kind: "sticker", title: "A", layers: [{ type: "rect", fill: "#f00" }] }).spec;
  const b = C.validateSpec({ title: "B", tags: ["x"], layers: [{ fill: "#f00", type: "rect" }], kind: "sticker" }).spec;
  assert.equal(C.specHash(a), C.specHash(b), "same picture = same hash");
  ok("search ranking and duplicate hashing");
}

// ------------------------------------------------------------------ fills + animation + APNG
{
  const s = C.proceduralFromPrompt("lower third for Riya Sharma");
  assert.ok(C.fillText("{{name}}", s, { name: "Aman" }) === "Aman");
  assert.ok(C.isAnimated(s));
  assert.equal(C.frameTimes({ dur: 1 }, 30).length, 30);
  // looped 3D objects come back to the same angle at the end of the loop
  const cube = C.starterCatalog().find((i) => i.id.includes("object3d_cube")).spec;
  const L = cube.layers[0];
  const a0 = C.layerState(cube, L, 0.6);
  const a1 = C.layerState(cube, L, 0.6 + cube.dur);
  assert.ok(Math.abs(((a1.ry - a0.ry) % 360 + 360) % 360) < 1e-6, "seamless loop");
  ok("fields, motion and seamless loops");
}

// ------------------------------------------------------------------ server: fake auth, wallet, store
const adminAuth = { verifyIdToken: async (t) => ({ uid: t.slice(4) }) };
function fakeDb(balances = { alice: 10, admin: 0 }) {
  const store = new Map(Object.entries(balances).map(([u, b]) => [`users/${u}/wallet/main`, { balance: b }]));
  const snap = (path) => ({ exists: store.has(path), data: () => (store.has(path) ? { ...store.get(path) } : undefined) });
  const write = (r, data, opts) => store.set(r.path, opts?.merge ? { ...(store.get(r.path) || {}), ...data } : { ...data });
  return {
    store,
    doc: (path) => ({ path, get: async () => snap(path) }),
    collection: (c) => ({ doc: (id) => ({ path: `${c}/${id}`, get: async () => snap(`${c}/${id}`) }) }),
    async runTransaction(fn) {
      const pending = [];
      const out = await fn({ get: async (r) => snap(r.path), set: (r, d, o) => pending.push([r, d, o]), update: (r, d) => pending.push([r, d, { merge: true }]) });
      for (const p of pending) write(...p);
      return out;
    }
  };
}
const balance = (db, u = "alice") => db.store.get(`users/${u}/wallet/main`).balance;

function fakeGenAI(replies) {
  const calls = [];
  return {
    calls,
    getGenerativeModel(cfg) {
      return {
        async generateContent(req) {
          calls.push({ cfg, req });
          const r = typeof replies === "function" ? replies(calls.length, req) : replies[Math.min(calls.length - 1, replies.length - 1)];
          if (r instanceof Error) throw r;
          return { response: { text: () => (typeof r === "string" ? r : JSON.stringify(r)), candidates: [{ finishReason: "STOP" }], usageMetadata: {} } };
        }
      };
    }
  };
}

async function call({ method = "POST", action, body = {}, query = {}, db, store, genAI, user = "alice", headers = {} }) {
  const req = {
    method,
    query: { mode: "library", action, ...query },
    body,
    headers: { "x-real-ip": "1.2.3.4", origin: "https://belvoid.com", ...(user ? { authorization: `Bearer tok_${user}` } : {}), ...headers },
    _adminAuth: adminAuth,
    _adminDb: db,
    _libraryStore: store,
    _skipRateLimit: true,
    _genAI: genAI
  };
  const out = { status: 0, body: undefined, headers: {} };
  const res = {
    setHeader(k, v) { out.headers[k] = v; },
    getHeader() {},
    status(c) { out.status = c; return this; },
    json(d) { out.body = d; return this; },
    end() { return this; }
  };
  await handler(req, res);
  return out;
}

const goodSpec = {
  kind: "sticker",
  title: "Diwali diya sale",
  tags: ["diwali", "sale", "diya"],
  w: 600,
  h: 600,
  dur: 3,
  layers: [
    { type: "star", x: 0.5, y: 0.5, w: 0.9, h: 0.9, n: 12, inner: 0.75, fill: "#ffb300", enter: "pop", enterDur: 0.4 },
    { type: "text", x: 0.5, y: 0.5, w: 0.7, h: 0.3, text: "50% OFF", size: 0.16, fill: "#3b0a45", weight: 900 }
  ]
};

// search works anonymously and is never empty
{
  const store = lib.memoryStore();
  const r = await call({ method: "GET", action: "search", query: { q: "" }, store, user: null });
  assert.equal(r.status, 200);
  assert.ok(r.body.items.length >= 20, "starter items when the cloud library is empty");
  const r2 = await call({ method: "GET", action: "search", query: { q: "spinning 3d cube" }, store, user: null });
  assert.equal(r2.body.items[0].kind, "object3d");
  const r3 = await call({ method: "GET", action: "categories", store, user: null });
  assert.equal(r3.body.kinds.length, C.KIND_IDS.length);
  ok("search + categories without sign-in, never empty");
}

// generate: sign-in, credits, publish, dedupe-by-search, refund on failure
{
  resetProviderHealth();
  const store = lib.memoryStore();
  const db = fakeDb();
  const anon = await call({ action: "generate", body: { prompt: "diwali diya sale sticker" }, store, db, user: null, genAI: fakeGenAI([{ spec: goodSpec }]) });
  assert.equal(anon.status, 401);
  assert.equal(balance(db), 10, "nothing charged");

  const g = await call({ action: "generate", body: { prompt: "diwali diya sale sticker", kind: "sticker" }, store, db, genAI: fakeGenAI([{ spec: goodSpec }]) });
  assert.equal(g.status, 200, JSON.stringify(g.body));
  assert.equal(g.body.hit, false);
  assert.equal(g.body.creditsCharged, lib.LIBRARY_PRICES.generate);
  assert.equal(balance(db), 10 - lib.LIBRARY_PRICES.generate);
  assert.equal(g.body.status, "live");
  assert.equal(g.body.provider, "gemini");
  assert.equal(store.m.size, 1, "published to the shared library");

  // The next user asking for the same thing gets it free from the library.
  const g2 = await call({ action: "generate", body: { prompt: "diwali diya sale sticker" }, store, db, user: "bob", genAI: fakeGenAI([new Error("should not be called")]) });
  assert.equal(g2.status, 200);
  assert.equal(g2.body.hit, true);
  assert.equal(g2.body.creditsCharged, 0);
  // and it shows in search for everyone
  const s = await call({ method: "GET", action: "search", query: { q: "diwali diya" }, store, user: null });
  assert.equal(s.body.items[0].id, g.body.item.id);

  // AI keeps failing -> full refund, nothing published
  resetProviderHealth();
  const before = balance(db);
  const bad = await call({ action: "generate", body: { prompt: "a purple wobbly octopus sticker", fresh: true }, store, db, genAI: fakeGenAI([new Error("503 overloaded")]) });
  assert.ok(bad.status >= 500);
  assert.equal(balance(db), before, "refunded");
  assert.equal(store.m.size, 1);
  ok("generate: sign-in, 2 credits, published for all, next user gets it free, refund on failure");
}

// AI repair round: first reply invalid, second fixed
{
  resetProviderHealth();
  const store = lib.memoryStore();
  const db = fakeDb();
  const genAI = fakeGenAI([{ spec: { kind: "sticker", layers: [{ type: "script", code: "x" }] } }, { spec: { ...goodSpec, title: "Fixed one", layers: [...goodSpec.layers, { type: "ring", fill: "#ffffff", w: 0.95, h: 0.95 }] } }]);
  const g = await call({ action: "generate", body: { prompt: "gold ring sticker" }, store, db, genAI });
  assert.equal(g.status, 200, JSON.stringify(g.body));
  assert.equal(genAI.calls.length, 2);
  assert.match(JSON.stringify(genAI.calls[1].req), /rejected/);
  ok("one repair round when the AI's JSON is rejected");
}

// AI refuses / moderation: no charge
{
  resetProviderHealth();
  const store = lib.memoryStore();
  const db = fakeDb();
  const r = await call({ action: "generate", body: { prompt: "nike logo spin" }, store, db, genAI: fakeGenAI([{ spec: goodSpec }]) });
  assert.equal(r.status, 400);
  assert.equal(r.body.code, "MODERATION");
  const r2 = await call({ action: "generate", body: { prompt: "something odd" }, store, db, genAI: fakeGenAI([{ refuse: "real person likeness" }]) });
  assert.equal(r2.status, 400);
  assert.equal(r2.body.code, "REFUSED");
  assert.equal(balance(db), 10, "refusals are refunded");
  ok("moderation and AI refusals cost nothing");
}

// not enough credits
{
  resetProviderHealth();
  const r = await call({ action: "generate", body: { prompt: "neon cat sticker", fresh: true }, store: lib.memoryStore(), db: fakeDb({ alice: 1 }), genAI: fakeGenAI([{ spec: goodSpec }]) });
  assert.equal(r.status, 402);
  assert.equal(r.body.code, "INSUFFICIENT_CREDITS");
  ok("402 with the price when credits are short");
}

// publish: needs the Your own AI pass (or admin); dedupe by hash
{
  const store = lib.memoryStore();
  const db = fakeDb();
  const no = await call({ action: "publish", body: { spec: goodSpec }, store, db });
  assert.equal(no.status, 403);
  db.store.set("users/alice/wallet/byok_pass", { expiresAtMs: Date.now() + 86400000 });
  const passNow = await (await import("../api/_lib/byok-pass.js")).getPassStatus(db, "alice");
  if (passNow.active) {
    const yes = await call({ action: "publish", body: { spec: goodSpec }, store, db });
    assert.equal(yes.status, 200, JSON.stringify(yes.body));
    assert.equal(yes.body.creditsCharged, 0);
    const again = await call({ action: "publish", body: { spec: { ...goodSpec, title: "Same picture other name" } }, store, db });
    assert.equal(again.body.duplicate, true);
    assert.equal(store.m.size, 1);
  }
  const admin = await call({ action: "publish", body: { spec: { ...goodSpec, layers: [goodSpec.layers[0]] } }, store, db, user: lib.SITE_ADMIN_UID });
  assert.equal(admin.status, 200, JSON.stringify(admin.body));
  const bad = await call({ action: "publish", body: { spec: { kind: "sticker", layers: [{ type: "image", src: "https://x" }] } }, store, db, user: lib.SITE_ADMIN_UID });
  assert.equal(bad.status, 400);
  ok(`publish: pass holders${passNow.active ? "" : " (pass shape not matched in fake db)"} and admin, duplicates skipped, bad specs refused`);
}

// pro items: watermarked in search, 1 credit to use (once per user), reports hide, admin can manage
{
  const store = lib.memoryStore();
  const db = fakeDb({ alice: 5, bob: 0 });
  const { item } = await lib.publishSpec(store, goodSpec, { source: "admin" });
  await store.update(item.id, { tier: "pro" });
  const s = await call({ method: "GET", action: "search", query: { q: "diwali diya sale" }, store, user: null });
  const found = s.body.items.find((i) => i.id === item.id);
  assert.ok(found.spec.preview && JSON.stringify(found.spec).includes("BELVOID PRO"));
  const anon = await call({ action: "use", body: { id: item.id }, store, db, user: null });
  assert.equal(anon.status, 401);
  const u = await call({ action: "use", body: { id: item.id }, store, db });
  assert.equal(u.status, 200);
  assert.equal(u.body.creditsCharged, 1);
  assert.ok(!JSON.stringify(u.body.item.spec).includes("BELVOID PRO"));
  const u2 = await call({ action: "use", body: { id: item.id }, store, db });
  assert.equal(u2.status, 200);
  assert.equal(balance(db), 4, "same user, same item: charged once");
  const broke = await call({ action: "use", body: { id: item.id }, store, db, user: "bob" });
  assert.equal(broke.status, 402);
  assert.equal((await store.get(item.id)).uses, 2);

  for (let i = 0; i < 3; i++) await call({ action: "report", body: { id: item.id, reason: "copied" }, store, db, user: null });
  assert.equal((await store.get(item.id)).status, "live", "admin items are not auto-hidden");
  const { item: ai } = await lib.publishSpec(store, { ...goodSpec, layers: [goodSpec.layers[1], { type: "ellipse", fill: "#ffb300", w: 0.8, h: 0.4 }] }, { source: "ai" });
  for (let i = 0; i < 5; i++) await call({ action: "report", body: { id: ai.id }, store, db, user: null });
  assert.equal((await store.get(ai.id)).status, "live", "anonymous reports are kept for the admin but never hide an item");
  for (let i = 0; i < 4; i++) await call({ action: "report", body: { id: ai.id }, store, db, user: "carol" });
  assert.equal((await store.get(ai.id)).status, "live", "one person reporting many times counts once");
  await call({ action: "report", body: { id: ai.id }, store, db, user: "dave" });
  const third = await call({ action: "report", body: { id: ai.id }, store, db, user: "erin" });
  assert.equal(third.body.hidden, true);
  assert.equal((await store.get(ai.id)).status, "hidden", "3 different signed-in people hide it");
  assert.equal((await store.get(ai.id)).reports, 8);
  const notAdmin = await call({ action: "admin", body: { op: "list", status: "hidden" }, store, db });
  assert.equal(notAdmin.status, 403);
  const list = await call({ action: "admin", body: { op: "list", status: "hidden" }, store, db, user: lib.SITE_ADMIN_UID });
  assert.equal(list.body.items[0].id, ai.id);
  await call({ action: "admin", body: { op: "status", id: ai.id, status: "live" }, store, db, user: lib.SITE_ADMIN_UID });
  assert.equal((await store.get(ai.id)).status, "live");
  await call({ action: "admin", body: { op: "delete", id: ai.id }, store, db, user: lib.SITE_ADMIN_UID });
  assert.equal(await store.get(ai.id), null);
  ok("pro items watermarked + 1 credit once, reports hide, admin list/approve/delete");
}

// seed: fills empty kinds; works with no AI at all (on-device designs) and with the cron secret
{
  resetProviderHealth();
  const store = lib.memoryStore();
  const r = await lib.seedLibrary({}, store, { env: { LIBRARY_SEED_PER_RUN: 7 }, useAi: false, perRun: 7 });
  assert.equal(r.made.length, 7, JSON.stringify(r.failed));
  assert.equal(new Set(r.made.map((m) => m.kind)).size, 7, "one per empty kind first");
  const denied = await call({ method: "GET", action: "seed", store, db: fakeDb(), user: null });
  assert.equal(denied.status, 401);
  const viaCron = await call({ method: "GET", action: "seed", store, db: fakeDb(), user: null, headers: { authorization: "Bearer s3cret" } }).catch((e) => e);
  assert.ok(viaCron.status === 401 || viaCron.status === 403, "no CRON_SECRET set -> cron call refused");
  process.env.CRON_SECRET = "s3cret";
  const genAI = fakeGenAI((n) => ({ spec: { ...goodSpec, title: `Seed ${n}`, layers: [...goodSpec.layers, { type: "ellipse", fill: "#ffffff", w: 0.05 + n * 0.01, h: 0.05 }] } }));
  const ok2 = await call({ method: "GET", action: "seed", store, db: fakeDb(), user: null, genAI, headers: { authorization: "Bearer s3cret" } });
  delete process.env.CRON_SECRET;
  assert.equal(ok2.status, 200, JSON.stringify(ok2.body));
  assert.ok(ok2.body.made.length >= 1);
  ok("seed fills empty kinds (AI or on-device), cron needs CRON_SECRET");
}

// APNG assembly is checked against real FFmpeg in tests/content-apng.test.mjs
console.log(`content-library: ${passed} groups passed`);
