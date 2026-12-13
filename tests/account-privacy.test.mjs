// node tests/account-privacy.test.mjs — /api/account data export + account deletion (privacy rights),
// plus static checks that every legal page is linked, consent gating for analytics, and no hard-coded plan prices.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

delete process.env.FIREBASE_SERVICE_ACCOUNT;
const { handleAccount, deleteAccount, DELETE_CONFIRM_PHRASE, hashId } = await import("../api/_lib/account.js");
const uploadUrl = (await import("../api/upload-url.js")).default;

/* ---------- fake Firestore with subcollections ---------- */
function fakeDb(seed = {}) {
  const store = new Map(Object.entries(seed));
  const docRef = (p) => ({
    path: p,
    id: p.split("/").pop(),
    get: async () => ({ exists: store.has(p), data: () => (store.has(p) ? structuredClone(store.get(p)) : undefined) }),
    set: async (d) => void store.set(p, structuredClone(d)),
    delete: async () => void store.delete(p),
    listCollections: async () => {
      const depth = p.split("/").length;
      const names = new Set();
      for (const k of store.keys()) if (k.startsWith(p + "/") && k.split("/").length >= depth + 2) names.add(k.split("/")[depth]);
      return [...names].map((n) => colRef(`${p}/${n}`));
    }
  });
  const colRef = (p) => ({
    path: p,
    listDocuments: async () => {
      const depth = p.split("/").length;
      const ids = new Set();
      for (const k of store.keys()) if (k.startsWith(p + "/") && k.split("/").length > depth) ids.add(k.split("/")[depth]);
      return [...ids].map((id) => docRef(`${p}/${id}`));
    },
    where: (field, _op, value) => ({
      limit: () => ({
        get: async () => ({
          docs: [...store.entries()]
            .filter(([k, v]) => k.startsWith(p + "/") && k.split("/").length === p.split("/").length + 1 && v[field] === value)
            .map(([k, v]) => ({ ref: docRef(k), data: () => structuredClone(v) }))
        })
      })
    })
  });
  return { store, doc: docRef, collection: colRef, async runTransaction(fn) { return fn({ get: (r) => r.get(), set: (r, d) => store.set(r.path, d) }); } };
}

function fakeAuth(claims) {
  const deleted = [];
  return {
    deleted,
    verifyIdToken: async (t) => {
      if (t !== "good") throw new Error("bad token");
      return claims;
    },
    deleteUser: async (uid) => void deleted.push(uid)
  };
}

function call(body, { db, auth, token = "good", url = "/api/account" } = {}) {
  return new Promise((resolve) => {
    const res = {
      headers: {},
      statusCode: 200,
      setHeader(k, v) { this.headers[k] = v; },
      status(c) { this.statusCode = c; return this; },
      json(o) { resolve({ status: this.statusCode, body: o }); return this; },
      end() { resolve({ status: this.statusCode, body: null }); return this; }
    };
    const req = {
      method: "POST",
      url,
      query: { mode: "account" },
      headers: token ? { authorization: `Bearer ${token}`, origin: "https://belvoid.com" } : { origin: "https://belvoid.com" },
      body,
      _adminDb: db,
      _adminAuth: auth,
      _skipRateLimit: true, _storageCleanup: true
    };
    uploadUrl(req, res);
  });
}

const now = Math.floor(Date.now() / 1000);
const seed = () => ({
  "users/u1": { name: "Test" },
  "users/u1/wallet/main": { balance: 12 },
  "users/u1/wallet/main/transactions/run_1": { status: "settled", amount: 12 },
  "users/u1/wallet/main/transactions/topup_pay_A": { type: "topup", paymentId: "pay_A", amountPaise: 15000 },
  "users/u1/payments/pay_A": { orderId: "order_A", amount: 15000 },
  "copilot_trials/u1": { used: true },
  "edit_jobs/j1": { uid: "u1", projectTitle: "Reel" },
  "edit_jobs/j2": { uid: "someone_else" },
  "users/u2/wallet/main": { balance: 30 }
});

let passed = 0;
async function test(name, fn) {
  await fn();
  passed++;
  console.log("ok -", name);
}

await test("export needs a sign-in", async () => {
  const r = await call({ action: "export" }, { db: fakeDb(seed()), auth: fakeAuth({ uid: "u1" }), token: "" });
  assert.equal(r.status, 401);
});

await test("export returns only the caller's data", async () => {
  const r = await call({ action: "export" }, { db: fakeDb(seed()), auth: fakeAuth({ uid: "u1", email: "a@b.c", auth_time: now }) });
  assert.equal(r.status, 200);
  const paths = r.body.documents.map((d) => d.path).sort();
  assert.ok(paths.includes("users/u1/wallet/main/transactions/topup_pay_A"));
  assert.ok(paths.includes("users/u1/payments/pay_A"));
  assert.ok(paths.includes("copilot_trials/u1"));
  assert.ok(paths.includes("edit_jobs/j1"));
  assert.ok(!paths.some((p) => p.includes("u2") || p === "edit_jobs/j2"));
});

await test("delete needs the confirm phrase", async () => {
  const r = await call({ action: "delete" }, { db: fakeDb(seed()), auth: fakeAuth({ uid: "u1", auth_time: now }) });
  assert.equal(r.status, 400);
  assert.equal(r.body.code, "CONFIRM_REQUIRED");
});

await test("delete needs a recent sign-in", async () => {
  const db = fakeDb(seed());
  const r = await call({ action: "delete", confirm: DELETE_CONFIRM_PHRASE }, { db, auth: fakeAuth({ uid: "u1", auth_time: now - 3600 }) });
  assert.equal(r.status, 401);
  assert.equal(r.body.code, "RECENT_SIGN_IN_REQUIRED");
  assert.ok(db.store.has("users/u1/wallet/main"));
});

await test("delete erases the account but keeps billing records under a hash", async () => {
  const db = fakeDb(seed());
  const auth = fakeAuth({ uid: "u1", email: "A@B.c", auth_time: now - 60 });
  const r = await call({ action: "delete", confirm: DELETE_CONFIRM_PHRASE }, { db, auth });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.billingRecordsKept, 2);
  assert.deepEqual(auth.deleted, ["u1"]);
  const left = [...db.store.keys()];
  assert.ok(!left.some((k) => k.startsWith("users/u1")), left.join(","));
  assert.ok(!db.store.has("copilot_trials/u1"));
  assert.ok(!db.store.has("edit_jobs/j1"));
  assert.ok(db.store.has("edit_jobs/j2"));
  assert.ok(db.store.has("users/u2/wallet/main"));
  const key = hashId("u1");
  assert.ok(db.store.has(`billing_archive/${key}`));
  const recs = left.filter((k) => k.startsWith(`billing_archive/${key}/records/`));
  assert.equal(recs.length, 2);
  for (const k of recs) assert.ok(!JSON.stringify(db.store.get(k)).includes("u1"), "archive must not hold the uid");
  assert.ok(db.store.has(`deleted_accounts/${hashId("a@b.c", "belvoid-email")}`));
});

await test("delete stops a running auto-pay first, and deletes nothing if that fails", async () => {
  const mk = () => fakeDb({ ...seed(), "users/u1/wallet/byok_pass": { plan: "at_cost", autopay: { subscriptionId: "sub_1", status: "active" } } });
  const cancelled = [];
  const db = mk();
  const r = await deleteAccount(db, fakeAuth({ uid: "u1" }), { uid: "u1", auth_time: now - 60 }, { now: now * 1000, storageCleanup: async () => true, cancelAutopay: async (id) => void cancelled.push(id) });
  assert.equal(r.autopayCancelled, true);
  assert.deepEqual(cancelled, ["sub_1"]);
  const db2 = mk();
  const auth2 = fakeAuth({ uid: "u1" });
  await assert.rejects(
    deleteAccount(db2, auth2, { uid: "u1", auth_time: now - 60 }, { now: now * 1000, storageCleanup: async () => true, cancelAutopay: async () => { throw Object.assign(new Error("no"), { statusCode: 502 }); } }),
    /no/
  );
  assert.ok(db2.store.has("users/u1/wallet/byok_pass"), "nothing deleted");
  assert.deepEqual(auth2.deleted, []);
});

/* ---------- static site checks ---------- */
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const LEGAL = ["privacy", "terms", "refund", "shipping", "contact", "cookies", "acceptable-use", "ai-content", "grievance", "security", "your-data", "aboutus", "brand-identity-disclaimer"];

await test("every legal page exists and links all the others", async () => {
  for (const slug of LEGAL) {
    const html = read(`${slug}/index.html`);
    for (const other of LEGAL) assert.ok(html.includes(`href="/${other}"`), `${slug} is missing a link to /${other}`);
    assert.ok(!/FILL-IN/.test(html.replace(/<!--[\s\S]*?-->/g, "")) || html.includes('class="fill-in"'), `${slug}: raw FILL-IN marker`);
  }
});

await test("policy pages do not hard-code plan prices (pricing lives on /pricing)", async () => {
  for (const slug of ["privacy", "terms", "refund", "shipping", "contact", "cookies", "acceptable-use", "ai-content", "grievance", "security", "your-data", "aboutus"]) {
    const text = read(`${slug}/index.html`).replace(/<[^>]+>/g, " ");
    assert.ok(!/₹\s?(150|200|1,?500|50)\b/.test(text), `${slug} still shows a plan price`);
  }
});

await test("Google Analytics only loads through the consent script", async () => {
  const files = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(path.join(root, d), { withFileTypes: true })) {
      if (["node_modules", ".git", "src-tauri", "cli"].includes(e.name)) continue;
      const rel = path.join(d, e.name);
      if (e.isDirectory()) walk(rel);
      else if (e.name.endsWith(".html")) files.push(rel);
    }
  };
  walk(".");
  for (const f of files) {
    const html = read(f);
    assert.ok(!/<script[^>]+googletagmanager\.com\/gtag\/js/.test(html), `${f} loads gtag.js without consent`);
    assert.ok(!/<script[^>]+googletagmanager\.com\/gtm\.js/.test(html), `${f} loads Google Tag Manager without consent`);
  }
  const consent = read("assets/site/consent.js");
  assert.ok(consent.includes("globalPrivacyControl"));
  assert.ok(consent.includes("googletagmanager.com/gtag/js"));
  assert.ok(consent.includes("googletagmanager.com/gtm.js"), "GTM container loads through the consent script");
  assert.ok(consent.includes("GTM-N37FWR27"));
});

console.log(`\n${passed} account/privacy checks passed`);
