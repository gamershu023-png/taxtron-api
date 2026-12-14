// node tests/proof.test.mjs — Belvoid Proof server: signing key, start/seal/verify, tamper checks,
// limits, link revoke/relink/delete, expiry sweep, account cleanup, recorder format choice.
import assert from "node:assert/strict";
import crypto from "node:crypto";

delete process.env.FIREBASE_SERVICE_ACCOUNT;
const { handleProof, deleteUserProofs, newProofId, newShareToken, newFreshnessCode } = await import("../api/_lib/proof.js");
const { loadSigningKey, publicKeys, signPayload, verifySignature } = await import("../api/_lib/proof-seal.js");
const core = await import("../assets/proof/proof-core.js");
const uploadUrl = (await import("../api/upload-url.js")).default;
const { fakeDb, fakeAuth, fakeStorage, fakeReqRes } = await import("./lib/proof-fakes.mjs");

let passed = 0;
const ok = (name) => {
  passed += 1;
  console.log(`ok - ${name}`);
};

const SEED = crypto.randomBytes(32);
const ENV = { PROOF_SIGNING_KEY: SEED.toString("base64"), CRON_SECRET: "cron-secret-123" };
const T0 = Date.parse("2026-12-14T06:00:00Z");

function world(env = ENV) {
  const db = fakeDb();
  const auth = fakeAuth({ "tok-a": "userA", "tok-b": "userB", "tok-anon": "anon1" }, {
    anon1: { uid: "anon1", providerData: [] }
  });
  const storage = fakeStorage();
  const deps = { _adminDb: db, _adminAuth: auth, _proofStorage: storage, _skipRateLimit: true };
  const call = async ({ method = "POST", action, body = {}, query = {}, token, headers = {}, now = T0, envOver } = {}) => {
    const h = { ...headers };
    if (token) h.authorization = `Bearer ${token}`;
    const { req, res } = fakeReqRes({ method, query: { action, ...query }, body: method === "POST" ? { action, ...body } : undefined, headers: h, deps });
    await handleProof(req, res, { env: envOver || env, now });
    return res;
  };
  return { db, auth, storage, call };
}

async function recordAndSeal(w, { token = "tok-a", bytes = crypto.randomBytes(5000), now = T0, durationSec = 12.3, extra = {} } = {}) {
  const s = await w.call({ action: "start", token, body: { scenario: "unboxing", title: "Phone from shop", mime: "video/webm;codecs=vp9,opus" }, now });
  assert.equal(s.statusCode, 200, JSON.stringify(s.body));
  const key = decodeURIComponent(s.body.upload.url.split("/upload/")[1]);
  w.storage.put(key, bytes);
  const sha256 = crypto.createHash("sha256").update(bytes).digest("hex");
  const seal = await w.call({ action: "seal", token, now: now + 60_000, body: { id: s.body.id, sha256, size: bytes.length, durationSec, stamp: "burned-in", ...extra } });
  return { start: s, seal, key, bytes, sha256 };
}

/* ---------- 1. keys and signatures ---------- */
{
  const k1 = loadSigningKey({ PROOF_SIGNING_KEY: SEED.toString("base64") });
  const k2 = loadSigningKey({ PROOF_SIGNING_KEY: SEED.toString("hex") });
  const k3 = loadSigningKey({ PROOF_SIGNING_KEY: SEED.toString("base64url") });
  const pem = crypto.createPrivateKey({ key: Buffer.concat([Buffer.from("302e020100300506032b657004220420", "hex"), SEED]), format: "der", type: "pkcs8" }).export({ format: "pem", type: "pkcs8" });
  const k4 = loadSigningKey({ PROOF_SIGNING_KEY: pem });
  assert.ok(k1 && k2 && k3 && k4);
  assert.equal(new Set([k1.keyId, k2.keyId, k3.keyId, k4.keyId]).size, 1);
  assert.match(k1.keyId, /^bp1-[a-f0-9]{16}$/);
  assert.equal(loadSigningKey({}), null);
  assert.equal(loadSigningKey({ PROOF_SIGNING_KEY: "too-short" }), null);
  const payload = { b: 2, a: { z: 1, y: [3, { q: 1, p: 2 }] } };
  const { signature, message } = signPayload(payload, k1);
  assert.equal(message, '{"a":{"y":[3,{"p":2,"q":1}],"z":1},"b":2}');
  assert.ok(verifySignature({ a: { z: 1, y: [3, { p: 2, q: 1 }] }, b: 2 }, signature, k1.publicKey), "key order does not matter");
  assert.equal(verifySignature({ ...payload, b: 3 }, signature, k1.publicKey), false, "changed payload fails");
  assert.equal(verifySignature(payload, signature, loadSigningKey({ PROOF_SIGNING_KEY: crypto.randomBytes(32).toString("base64") }).publicKey), false, "other key fails");
  const retired = loadSigningKey({ PROOF_SIGNING_KEY: crypto.randomBytes(32).toString("base64") });
  const keys = publicKeys({ ...ENV, PROOF_RETIRED_PUBLIC_KEYS: `${retired.publicKey}, junk` });
  assert.deepEqual(Object.keys(keys).sort(), [k1.keyId, retired.keyId].sort());
  ok("signing key: base64 / hex / PEM give one key id; canonical JSON; tampered payload or other key fails; retired keys listed");
}

/* ---------- 2. ids, tokens, codes ---------- */
{
  const ids = new Set(Array.from({ length: 500 }, newProofId));
  assert.equal(ids.size, 500);
  for (const id of ids) assert.match(id, core.PROOF_ID_RE);
  assert.match(newShareToken(), core.TOKEN_RE);
  assert.match(newFreshnessCode(), /^[A-Z0-9]{3}-[A-Z0-9]{3}$/);
  assert.deepEqual(core.parseLinkFragment(`#${core.linkFragment("pabcdefghijklmnopqrst", "A".repeat(22))}`), { id: "pabcdefghijklmnopqrst", token: "A".repeat(22) });
  assert.equal(core.parseLinkFragment("#pabc.def"), null);
  ok("proof ids (100-bit), link tokens (128-bit) and freshness codes have the right shape");
}

/* ---------- 3. config ---------- */
{
  const w = world();
  let r = await w.call({ method: "GET", action: "config" });
  assert.equal(r.body.enabled, true);
  assert.equal(r.body.freePerMonth, 3);
  assert.equal(r.body.maxSeconds, 300);
  assert.equal(r.body.maxBytes, 300 * 1024 * 1024);
  assert.match(r.body.keyId, /^bp1-/);
  r = await w.call({ method: "GET", action: "config", envOver: {} });
  assert.equal(r.body.enabled, false);
  assert.equal(r.body.configured, false);
  r = await w.call({ method: "GET", action: "config", envOver: { ...ENV, BELVOID_PROOF_PAUSED: "1" } });
  assert.equal(r.body.enabled, false);
  assert.equal(r.body.paused, true);
  r = await w.call({ method: "GET", action: "config", envOver: { PROOF_SIGNING_KEY: "MyOwnPassword@123" } });
  assert.equal(r.body.enabled, false);
  assert.equal(r.body.keyProblem, "invalid", "a typed password is reported as an invalid key");
  const bad = await w.call({ action: "start", token: "tok-a", body: { scenario: "unboxing" }, envOver: { PROOF_SIGNING_KEY: "MyOwnPassword@123" } });
  assert.equal(bad.body.code, "PROOF_KEY_INVALID");
  ok("config: limits, 3 free a month, public key; off without a key or with the kill switch");
}

/* ---------- 4. start guards ---------- */
{
  const w = world();
  assert.equal((await w.call({ action: "start", body: { scenario: "unboxing" } })).statusCode, 401);
  assert.equal((await w.call({ action: "start", token: "tok-zzz", body: { scenario: "unboxing" } })).statusCode, 401);
  const anon = await w.call({ action: "start", token: "tok-anon", body: { scenario: "unboxing" } });
  assert.equal(anon.statusCode, 403);
  assert.equal(anon.body.code, "SIGN_IN_GOOGLE");
  assert.equal((await w.call({ action: "start", token: "tok-a", body: { scenario: "nope" } })).statusCode, 400);
  const bot = await w.call({ action: "start", token: "tok-a", body: { scenario: "unboxing", website: "http://spam" } });
  assert.equal(bot.statusCode, 403);
  const paused = await w.call({ action: "start", token: "tok-a", body: { scenario: "unboxing" }, envOver: { ...ENV, BELVOID_PROOF_PAUSED: "true" } });
  assert.equal(paused.statusCode, 503);
  assert.equal(paused.body.code, "PROOF_PAUSED");
  const nokey = await w.call({ action: "start", token: "tok-a", body: { scenario: "unboxing" }, envOver: {} });
  assert.equal(nokey.body.code, "NOT_CONFIGURED");
  const s = await w.call({ action: "start", token: "tok-a", body: { scenario: "move", title: "Flat 4B <script>", mime: "video/mp4;codecs=avc1" } });
  assert.equal(s.statusCode, 200);
  assert.match(s.body.id, core.PROOF_ID_RE);
  assert.match(s.body.code, /^[A-Z0-9]{3}-[A-Z0-9]{3}$/);
  assert.equal(s.body.serverNow, T0);
  assert.equal(s.body.upload.method, "PUT");
  const doc = w.db._store.get(`proofs/${s.body.id}`);
  assert.equal(doc.status, "recording");
  assert.equal(doc.key, `proofs/userA/${s.body.id}.mp4`);
  assert.equal(doc.title, "Flat 4B script");
  assert.equal(doc.device, "Android phone, Chrome");
  ok("start: needs a real Google sign-in, a known scenario, no bots; kill switch and missing key answer 503; stores a recording session");
}

/* ---------- 5. seal: happy path, signature verifies ---------- */
{
  const w = world();
  const { seal, sha256, bytes, key } = await recordAndSeal(w, {
    extra: {
      checklist: [{ id: "label", atSec: 4.21 }, { id: "sealed", atSec: 1 }, { id: "made-up", atSec: 2 }, { id: "item", atSec: 99 }],
      geo: { device: { lat: 21.1904123, lng: 81.2849456, accuracyM: 12.6 } },
      poster: "data:image/jpeg;base64,/9j/AAAA"
    }
  });
  assert.equal(seal.statusCode, 200, JSON.stringify(seal.body));
  const p = seal.body.payload;
  assert.equal(p.sha256, sha256);
  assert.equal(p.bytes, bytes.length);
  assert.equal(p.durationSec, 12.3);
  assert.equal(p.sessionStartedAt, new Date(T0).toISOString());
  assert.equal(p.sealedAt, new Date(T0 + 60_000).toISOString());
  assert.equal(p.capture, "live-camera");
  assert.equal(p.stamp, "burned-in");
  assert.equal(p.mime, "video/webm");
  assert.deepEqual(p.checklist.map((c) => c.id), ["sealed", "label"], "unknown items and times past the end are dropped, sorted by time");
  assert.equal(p.checklist[1].label, "Shipping label and order number, close up", "labels come from the server's list");
  assert.deepEqual(p.location.device, { lat: 21.19041, lng: 81.28495, accuracyM: 13 });
  assert.ok(verifySignature(p, seal.body.signature, seal.body.publicKey));
  assert.match(seal.body.link, /^https:\/\/belvoid\.com\/proof\/v\/#p[a-z2-7]{20}\.[A-Za-z0-9_-]{22}$/);
  assert.ok(w.storage.objects.has(key));
  assert.equal(w.db._store.get("proof_usage/userA").sealed, 1);
  // sealing twice is harmless
  const again = await w.call({ action: "seal", token: "tok-a", now: T0 + 70_000, body: { id: p.id, sha256, size: bytes.length, durationSec: 12.3 } });
  assert.equal(again.body.already, true);
  assert.equal(w.db._store.get("proof_usage/userA").sealed, 1);
  ok("seal: server re-hashes the stored file, signs hash + server times + code + checklist + location; signature verifies");
}

/* ---------- 6. tamper and bad input at seal ---------- */
{
  const w = world();
  const s = await w.call({ action: "start", token: "tok-a", body: { scenario: "selling" } });
  const key = w.db._store.get(`proofs/${s.body.id}`).key;
  const real = crypto.randomBytes(4000);
  const altered = Buffer.from(real);
  altered[2000] ^= 0xff;
  w.storage.put(key, altered);
  const sha = crypto.createHash("sha256").update(real).digest("hex");
  const r = await w.call({ action: "seal", token: "tok-a", now: T0 + 30_000, body: { id: s.body.id, sha256: sha, size: real.length, durationSec: 10 } });
  assert.equal(r.statusCode, 422);
  assert.equal(r.body.code, "HASH_MISMATCH");
  assert.equal(w.storage.objects.has(key), false, "a file that does not match is deleted");
  assert.equal(w.db._store.get(`proofs/${s.body.id}`).status, "failed");
  assert.equal((w.db._store.get("proof_usage/userA") || {}).sealed || 0, 0, "a failed seal uses no free proof");

  const s2 = await w.call({ action: "start", token: "tok-a", body: { scenario: "selling" } });
  const key2 = w.db._store.get(`proofs/${s2.body.id}`).key;
  w.storage.put(key2, real);
  const sizeBad = await w.call({ action: "seal", token: "tok-a", now: T0 + 30_000, body: { id: s2.body.id, sha256: sha, size: real.length + 1, durationSec: 10 } });
  assert.equal(sizeBad.body.code, "SIZE_MISMATCH");

  const s3 = await w.call({ action: "start", token: "tok-a", body: { scenario: "selling" } });
  const key3 = w.db._store.get(`proofs/${s3.body.id}`).key;
  w.storage.put(key3, real);
  const longer = await w.call({ action: "seal", token: "tok-a", now: T0 + 30_000, body: { id: s3.body.id, sha256: sha, size: real.length, durationSec: 60 } });
  assert.equal(longer.body.code, "BAD_DURATION", "cannot claim a recording longer than the session");
  const huge = await w.call({ action: "seal", token: "tok-a", now: T0 + 30_000, body: { id: s3.body.id, sha256: sha, size: 301 * 1024 * 1024, durationSec: 10 } });
  assert.equal(huge.statusCode, 413);
  const late = await w.call({ action: "seal", token: "tok-a", now: T0 + 25 * 3600_000, body: { id: s3.body.id, sha256: sha, size: real.length, durationSec: 10 } });
  assert.equal(late.body.code, "SESSION_EXPIRED");
  const other = await w.call({ action: "seal", token: "tok-b", now: T0 + 30_000, body: { id: s3.body.id, sha256: sha, size: real.length, durationSec: 10 } });
  assert.equal(other.statusCode, 404, "someone else cannot seal your recording");
  const missing = await w.call({ action: "start", token: "tok-a", body: { scenario: "selling" } });
  const notUp = await w.call({ action: "seal", token: "tok-a", now: T0 + 30_000, body: { id: missing.body.id, sha256: sha, size: 10, durationSec: 10 } });
  assert.equal(notUp.body.code, "UPLOAD_MISSING");
  const re = await w.call({ action: "upload", token: "tok-a", body: { id: missing.body.id } });
  assert.equal(re.statusCode, 200);
  assert.equal(re.body.upload.method, "PUT");
  ok("tamper: an altered upload is refused (422) and deleted; size, length, 300 MB, 24 h window and owner are all checked");
}

/* ---------- 7. verified link: view, revoke, relink, delete ---------- */
{
  const w = world();
  const { seal, key } = await recordAndSeal(w, { extra: { poster: "data:image/jpeg;base64,/9j/AAAA" } });
  const { id } = seal.body.payload;
  const k = seal.body.link.split(".").pop();
  let v = await w.call({ method: "GET", action: "view", query: { id, k } });
  assert.equal(v.statusCode, 200);
  assert.equal(v.body.serverCheck, true);
  assert.equal(v.body.payload.sha256, seal.body.payload.sha256);
  assert.ok(v.body.videoUrl && v.body.downloadUrl);
  assert.equal(v.body.poster, "data:image/jpeg;base64,/9j/AAAA");
  assert.equal(v.res?.headers?.["cache-control"] ?? v.headers["cache-control"], "no-store");
  const wrong = await w.call({ method: "GET", action: "view", query: { id, k: "B".repeat(22) } });
  assert.equal(wrong.statusCode, 404);
  const nobody = await w.call({ method: "GET", action: "view", query: { id: newProofId(), k } });
  assert.equal(nobody.statusCode, 404);
  assert.equal(wrong.body.error, nobody.body.error, "wrong token and missing proof look the same");

  assert.equal((await w.call({ action: "revoke", token: "tok-b", body: { id } })).statusCode, 404, "only the owner can turn a link off");
  assert.equal((await w.call({ action: "revoke", token: "tok-a", body: { id } })).statusCode, 200);
  v = await w.call({ method: "GET", action: "view", query: { id, k } });
  assert.equal(v.statusCode, 410);
  assert.equal(v.body.code, "LINK_OFF");
  const rl = await w.call({ action: "relink", token: "tok-a", body: { id } });
  const k2 = rl.body.fragment.split(".")[1];
  assert.notEqual(k2, k);
  assert.equal((await w.call({ method: "GET", action: "view", query: { id, k } })).statusCode, 404, "the old link never works again");
  assert.equal((await w.call({ method: "GET", action: "view", query: { id, k: k2 } })).statusCode, 200);

  const list = await w.call({ action: "list", token: "tok-a" });
  assert.equal(list.body.items.length, 1);
  assert.equal(list.body.items[0].fragment, rl.body.fragment);
  assert.deepEqual(list.body.quota, { used: 1, limit: 3, left: 2, unlimited: false });
  assert.equal((await w.call({ action: "list", token: "tok-b" })).body.items.length, 0, "lists only your own proofs");

  const rep = await w.call({ action: "report", body: { id, k: k2, reason: "This video shows my house without permission" } });
  assert.equal(rep.statusCode, 200);
  assert.equal([...w.db._store.keys()].filter((p) => p.startsWith("proof_reports/")).length, 1);

  assert.equal((await w.call({ action: "delete", token: "tok-a", body: { id } })).statusCode, 200);
  assert.equal(w.storage.objects.has(key), false, "delete removes the video file");
  assert.equal(w.db._store.has(`proofs/${id}`), false, "and the record");
  assert.equal((await w.call({ method: "GET", action: "view", query: { id, k: k2 } })).statusCode, 404);
  ok("verified link: public view with server check; wrong token = 404; revoke 410; relink kills the old link; report; delete is a real delete");
}

/* ---------- 8. limits: 3 free a month ---------- */
{
  const w = world();
  for (let i = 0; i < 3; i++) assert.equal((await recordAndSeal(w)).seal.statusCode, 200);
  const fourth = await w.call({ action: "start", token: "tok-a", body: { scenario: "unboxing" } });
  assert.equal(fourth.statusCode, 402);
  assert.equal(fourth.body.code, "PROOF_LIMIT");
  const nextMonth = await w.call({ action: "start", token: "tok-a", body: { scenario: "unboxing" }, now: Date.parse("2027-01-01T00:00:05Z") });
  assert.equal(nextMonth.statusCode, 200, "a new month starts again");
  const w2 = world({ ...ENV, PROOF_UNLIMITED_UIDS: "userA" });
  for (let i = 0; i < 5; i++) assert.equal((await recordAndSeal(w2)).seal.statusCode, 200);
  const w3 = world();
  for (let i = 0; i < 12; i++) await w3.call({ action: "start", token: "tok-b", body: { scenario: "other" } });
  const flood = await w3.call({ action: "start", token: "tok-b", body: { scenario: "other" } });
  assert.equal(flood.body.code, "PROOF_TOO_MANY_STARTED");
  ok("limits: 3 sealed proofs a month (402 after), resets next month, PROOF_UNLIMITED_UIDS for testing, unfinished-recording flood stopped");
}

/* ---------- 9. expiry and the nightly sweep ---------- */
{
  const w = world();
  const { seal, key } = await recordAndSeal(w);
  const { id } = seal.body.payload;
  const k = seal.body.link.split(".").pop();
  const day31 = T0 + 31 * 86400_000;
  const v = await w.call({ method: "GET", action: "view", query: { id, k }, now: day31 });
  assert.equal(v.statusCode, 410);
  assert.equal(v.body.code, "EXPIRED");
  assert.equal(w.storage.objects.has(key), false);

  const w2 = world();
  const a = await recordAndSeal(w2);
  const abandoned = await w2.call({ action: "start", token: "tok-a", body: { scenario: "rental" } });
  assert.equal((await w2.call({ method: "GET", action: "sweep" })).statusCode, 401, "sweep needs CRON_SECRET");
  const early = await w2.call({ method: "GET", action: "sweep", headers: { authorization: "Bearer cron-secret-123" }, now: T0 + 3600_000 });
  assert.equal(early.body.removed, 0);
  const s1 = await w2.call({ method: "GET", action: "sweep", headers: { authorization: "Bearer cron-secret-123" }, now: T0 + 2 * 86400_000 });
  assert.equal(s1.body.removed, 1, "abandoned upload session removed after 24 h");
  assert.equal(w2.db._store.has(`proofs/${abandoned.body.id}`), false);
  assert.equal(w2.db._store.has(`proofs/${a.seal.body.payload.id}`), true);
  const s2 = await w2.call({ method: "GET", action: "sweep", headers: { authorization: "Bearer cron-secret-123" }, now: T0 + 31 * 86400_000 });
  assert.equal(s2.body.removed, 1, "sealed proof removed after 30 days");
  assert.equal(w2.storage.objects.size, 0);
  ok("expiry: 30 days then the video is deleted (on view and by the nightly sweep); abandoned sessions cleaned after 24 h");
}

/* ---------- 10. account deletion and routing ---------- */
{
  const w = world();
  await recordAndSeal(w);
  await recordAndSeal(w, { token: "tok-b" });
  assert.equal(await deleteUserProofs(w.db, "userA", { _proofStorage: w.storage }), 1);
  assert.equal([...w.db._store.values()].filter((d) => d.uid === "userA").length, 0);
  assert.equal(w.storage.objects.size, 1, "only the other person's video is left");

  const { req, res } = fakeReqRes({ method: "GET", query: { mode: "proof", action: "keys" } });
  process.env.PROOF_SIGNING_KEY = ENV.PROOF_SIGNING_KEY;
  await uploadUrl(req, res);
  assert.equal(res.statusCode, 200);
  assert.equal(Object.keys(res.body.keys).length, 1);
  delete process.env.PROOF_SIGNING_KEY;
  ok("account deletion removes every proof and video; /api/proof is served by the upload-url function");
}

/* ---------- 11. network location from Vercel headers ---------- */
{
  const w = world();
  const s = await w.call({ action: "start", token: "tok-a", body: { scenario: "other" } });
  const key = w.db._store.get(`proofs/${s.body.id}`).key;
  const b = crypto.randomBytes(100);
  w.storage.put(key, b);
  const r = await w.call({
    action: "seal", token: "tok-a", now: T0 + 20_000,
    headers: { "x-vercel-ip-country": "IN", "x-vercel-ip-country-region": "CT", "x-vercel-ip-city": "Bhilai%20Nagar" },
    body: { id: s.body.id, sha256: crypto.createHash("sha256").update(b).digest("hex"), size: 100, durationSec: 5, geo: { device: { lat: 200, lng: 1 } } }
  });
  assert.deepEqual(r.body.payload.location, { device: null, network: { country: "IN", region: "CT", city: "Bhilai Nagar" } });
  assert.equal(r.body.payload.stamp, "none");
  ok("location: device position only when valid, plus the connection's rough area from Vercel");
}

/* ---------- 12. recorder format: iPhone Safari, Android Chrome, old browsers ---------- */
{
  const iosSafari = (t) => /^video\/mp4(;codecs=avc1(\.[0-9A-F]+)?,mp4a\.40\.2)?$/.test(t);
  const oldAndroidChrome = (t) => t.startsWith("video/webm");
  const firefox = (t) => t === "video/webm" || t === "video/webm;codecs=vp8,opus";
  assert.equal(core.pickMimeType(iosSafari), "video/mp4;codecs=avc1.42E01F,mp4a.40.2");
  assert.equal(core.pickMimeType(oldAndroidChrome), "video/webm;codecs=vp9,opus");
  assert.equal(core.pickMimeType(firefox), "video/webm;codecs=vp8,opus");
  assert.equal(core.pickMimeType(() => false), "");
  assert.equal(core.pickMimeType(() => { throw new Error("x"); }), "");
  assert.equal(core.pickMimeType(undefined), "");
  assert.equal(core.extForMime("video/webm;codecs=vp9"), "webm");
  assert.equal(core.extForMime("video/quicktime"), "mp4");
  assert.equal(core.deviceSummary("Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Version/18.1 Mobile/15E148 Safari/604.1"), "iPhone, Safari");
  ok("recording format: H.264 MP4 on iPhone Safari, WebM on older Android Chrome and Firefox, browser default otherwise");
}

/* ---------- 13. the browser SHA-256 matches Node ---------- */
{
  for (const n of [0, 3, 63, 64, 65, 1_000_003]) {
    const b = crypto.randomBytes(n);
    const blob = new Blob([b]);
    assert.equal(await core.sha256OfBlob(blob), crypto.createHash("sha256").update(b).digest("hex"));
  }
  ok("browser-side SHA-256 (read in 4 MB pieces) matches Node's for every size");
}

console.log(`\n${passed} proof checks passed`);
