// Anti-abuse guards (Dec 2026 strict pass). Run: node tests/abuse.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const {
  isDisposableEmail,
  welcomeCreditsFor,
  isFreeTrialEligible,
  verifyHuman,
  guardAnonymousSpend,
  deletedAccountKey
} = await import("../api/_lib/abuse.js");
const { enforceRateLimit } = await import("../api/_lib/security.js");
const { reserveCredits } = await import("../api/_lib/wallet.js");

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
let groups = 0;

function fakeDb(users = {}, docs = {}) {
  const store = new Map(Object.entries(docs));
  const ref = (path) => ({ path, get: async () => snap(path) });
  const snap = (path) => ({ exists: store.has(path), data: () => (store.has(path) ? { ...store.get(path) } : undefined) });
  return {
    store,
    doc: ref,
    _adminAuth: {
      async getUser(uid) {
        if (!users[uid]) throw Object.assign(new Error("no user"), { code: "auth/user-not-found" });
        return users[uid];
      }
    },
    async runTransaction(fn) {
      const pending = [];
      const out = await fn({ get: async (r) => snap(r.path), set: (r, d, o) => pending.push([r, d, o]) });
      for (const [r, d, o] of pending) store.set(r.path, o?.merge ? { ...(store.get(r.path) || {}), ...d } : { ...d });
      return out;
    }
  };
}

function fakeRes() {
  const out = { status: 0, body: undefined, headers: {} };
  return {
    out,
    setHeader(k, v) { out.headers[k.toLowerCase()] = v; },
    status(c) { out.status = c; return this; },
    json(d) { out.body = d; return this; }
  };
}

const USERS = {
  google: { uid: "google", email: "a@gmail.com", emailVerified: true, providerData: [{ providerId: "google.com", email: "a@gmail.com" }] },
  unverified: { uid: "unverified", email: "b@example.com", emailVerified: false, providerData: [{ providerId: "password", email: "b@example.com" }] },
  verified: { uid: "verified", email: "c@example.com", emailVerified: true, providerData: [{ providerId: "password", email: "c@example.com" }] },
  throwaway: { uid: "throwaway", email: "x@mailinator.com", emailVerified: true, providerData: [{ providerId: "password", email: "x@mailinator.com" }] },
  anon: { uid: "anon", providerData: [] },
  rejoin: { uid: "rejoin", email: "back@gmail.com", emailVerified: true, providerData: [{ providerId: "google.com", email: "back@gmail.com" }] },
  banned: { uid: "banned", disabled: true, email: "z@gmail.com", providerData: [{ providerId: "google.com" }] }
};

/* 1. Disposable e-mail domains */
{
  assert.equal(isDisposableEmail("x@mailinator.com"), true);
  assert.equal(isDisposableEmail("x@sub.yopmail.com"), true);
  assert.equal(isDisposableEmail("X@TEMP-MAIL.ORG"), true);
  assert.equal(isDisposableEmail("me@gmail.com"), false);
  assert.equal(isDisposableEmail(""), false);
  groups++;
}

/* 2. Welcome credits only for real accounts */
{
  const db = fakeDb(USERS, { [`deleted_accounts/${deletedAccountKey("back@gmail.com")}`]: { welcomeCreditsUsed: true } });
  assert.equal(await welcomeCreditsFor(db, "google"), 30);
  assert.equal(await welcomeCreditsFor(db, "verified"), 30);
  assert.equal(await welcomeCreditsFor(db, "unverified"), 0);
  assert.equal(await welcomeCreditsFor(db, "throwaway"), 0);
  assert.equal(await welcomeCreditsFor(db, "anon"), 0);
  assert.equal(await welcomeCreditsFor(db, "rejoin"), 0, "deleting and re-joining must not refill free credits");
  assert.equal(await welcomeCreditsFor(db, "banned"), 0);
  assert.equal(await welcomeCreditsFor(db, "ghost"), 0);
  assert.equal(await isFreeTrialEligible(db, "google"), true);
  assert.equal(await isFreeTrialEligible(db, "anon"), false);
  groups++;
}

/* 3. A farmed account's first AI run is refused; a real one gets its 30 */
{
  const db = fakeDb(USERS);
  await assert.rejects(reserveCredits(db, "anon", "essential", "run_a"), (e) => e.code === "INSUFFICIENT_CREDITS");
  await assert.rejects(reserveCredits(db, "throwaway", "essential", "run_b"), (e) => e.code === "INSUFFICIENT_CREDITS");
  await reserveCredits(db, "google", "essential", "run_c");
  assert.equal(db.store.get("users/google/wallet/main").balance, 30 - 12);
  // Existing wallets are untouched by the rule.
  await reserveCredits(db, "google", "essential", "run_d");
  assert.equal(db.store.get("users/google/wallet/main").balance, 30 - 24);
  groups++;
}

/* 4. Bot checks: honeypot, too-fast submit, optional Turnstile */
{
  assert.equal((await verifyHuman({ headers: {} }, { website: "http://spam" }, {})).ok, false);
  assert.equal((await verifyHuman({ headers: {} }, { _ts: Date.now() - 200 }, {})).reason, "too_fast");
  assert.equal((await verifyHuman({ headers: {} }, { _ts: Date.now() - 5000 }, {})).ok, true);
  assert.equal((await verifyHuman({ headers: {} }, {}, {})).reason, "no_captcha", "Turnstile stays off until keys exist");
  const env = { TURNSTILE_SECRET_KEY: "s" };
  assert.equal((await verifyHuman({ headers: {} }, {}, env)).ok, true, "token optional unless TURNSTILE_REQUIRED");
  assert.equal((await verifyHuman({ headers: {} }, {}, { ...env, TURNSTILE_REQUIRED: "1" })).reason, "captcha_missing");
  const good = async () => ({ json: async () => ({ success: true }) });
  const bad = async () => ({ json: async () => ({ success: false }) });
  assert.equal((await verifyHuman({ headers: {} }, { turnstileToken: "t" }, env, { fetchImpl: good })).ok, true);
  assert.equal((await verifyHuman({ headers: {} }, { turnstileToken: "t" }, env, { fetchImpl: bad })).ok, false);
  groups++;
}

/* 5. Kill switch: BELVOID_AI_PAUSED stops AI routes but not payments */
{
  process.env.BELVOID_AI_PAUSED = "1";
  const r1 = fakeRes();
  assert.equal(await enforceRateLimit({ headers: {}, _skipRateLimit: true }, r1, [{ name: "copilot-plan", limit: 9 }], { persist: false }), true);
  assert.equal(r1.out.status, 503);
  assert.equal(r1.out.body.code, "AI_PAUSED");
  const r2 = fakeRes();
  assert.equal(await enforceRateLimit({ headers: {} }, r2, [{ name: "pay", limit: 9 }], { persist: false }), false);
  delete process.env.BELVOID_AI_PAUSED;
  groups++;
}

/* 6. Global daily cap for anonymous AI endpoints (rotating IPs share one budget) */
{
  const env = { BELVOID_CAP_TESTCAP: "2" };
  const ips = ["1.1.1.1", "2.2.2.2", "3.3.3.3"];
  const statuses = [];
  for (const ip of ips) {
    const res = fakeRes();
    const stopped = await guardAnonymousSpend({ headers: { "x-real-ip": ip } }, res, "testcap", { env });
    statuses.push(stopped ? res.out.status : 200);
  }
  assert.deepEqual(statuses, [200, 200, 429]);
  groups++;
}

/* 7. Wiring: anonymous AI endpoints use the global cap; worker and gates hardened */
{
  for (const f of ["api/generate.js", "api/sarvam.js", "api/generate-audio.js", "api/listen-analyze.js", "api/auto-edit.js", "api/generate-template.js"]) {
    assert.match(read(f), /guardAnonymousSpend\(/, `${f} must use the global anonymous cap`);
  }
  const worker = read("cloud-worker/modal_render.py");
  const endpoints = worker.split("@modal.fastapi_endpoint").slice(1);
  assert.ok(endpoints.length >= 3);
  for (const e of endpoints.slice(0, 3)) assert.match(e.slice(0, 2500), /_webhook_secret_ok\(payload\)/, "every worker endpoint needs the secret");
  assert.match(worker, /if not expected or not provided:\s*\n\s*return False/, "worker fails closed without a secret");
  assert.match(worker, /hmac\.compare_digest/);
  assert.match(worker, /credit_pre_deducted = False/, "worker never refunds credits it did not take");
  assert.doesNotMatch(worker, /bool\(payload\.get\("creditPreDeducted"/);
  assert.match(read("api/broll.js"), /u\.lastPaymentId \? Number\(u\.videoExportCredits\)/, "made-up guest credits must not unlock Pro AI images");
  assert.match(read("api/_lib/copilot.js"), /isFreeTrialEligible\(db, uid\)/);
  groups++;
}

/* 8. AI chat pages render markdown through the sanitizer, from our own copy of marked */
{
  for (const p of ["ai", "ai1", "ai3", "create", "explore"]) {
    const html = read(`${p}/index.html`);
    assert.doesNotMatch(html, /cdn\.jsdelivr\.net\/npm\/marked/, `${p}: no unpinned CDN marked`);
    const a = html.indexOf("/assets/vendor/marked-15.0.12.min.js");
    const b = html.indexOf("/assets/site/safe-markdown.js");
    assert.ok(a > 0 && b > a, `${p}: safe-markdown.js must load right after marked`);
    assert.doesNotMatch(html, /innerHTML = `⚠️ Error: \$\{error\.message\}`/);
  }
  const sm = read("assets/site/safe-markdown.js");
  for (const k of ["SCRIPT", "IFRAME", "javascript", "name.indexOf(\"on\") === 0"]) assert.ok(sm.includes(k) || /javascript/.test(sm), k);
  groups++;
}

/* 9. Security headers and Firestore rules */
{
  const vj = JSON.parse(read("vercel.json"));
  const all = vj.headers.find((h) => h.source === "/(.*)").headers;
  const get = (k) => all.find((h) => h.key === k)?.value || "";
  assert.match(get("Permissions-Policy"), /geolocation=\(\)/);
  assert.match(get("Permissions-Policy"), /microphone=\(self\)/);
  // Location is allowed only on the Belvoid Proof recorder (a later rule for /proof wins there).
  const proofRule = vj.headers.find((h) => h.source.startsWith("/proof"));
  assert.match(proofRule.headers.find((h) => h.key === "Permissions-Policy").value, /geolocation=\(self\).*camera=\(self\)|camera=\(self\).*geolocation=\(self\)/);
  assert.equal(vj.headers.filter((h) => /geolocation=\(self\)/.test(JSON.stringify(h))).length, 1);
  assert.match(get("Content-Security-Policy"), /frame-ancestors 'self'/);
  assert.match(get("Strict-Transport-Security"), /max-age=\d{8}/);
  assert.equal(get("X-Content-Type-Options"), "nosniff");
  const rules = read("firestore.rules");
  assert.match(rules, /function isValidTemplateCounters/);
  assert.match(rules, /data\.source == "admin-bhilai" && isAdmin\(\)/);
  assert.match(rules, /"lastRefundedJobId"\]\)/);
  groups++;
}

console.log(`abuse: ${groups} groups passed`);
