/**
 * The small part of firebase-admin that api/export-payment.js uses, over Firestore's REST API.
 * wrangler.jsonc puts it in place of firebase-admin/app, /firestore and /auth.
 *
 * Has: doc().get/set, set merge, getAll, runTransaction (get, set), one-field where + limit, batch delete, increment.
 * Doesn't have: update(), add(), listeners, sign-in checks. Sign-in was only used by the retired Studio.
 */
import crypto from "node:crypto";

/* ---------------------------------------------------------------- app */
const apps = [];
export const getApps = () => apps;
export const getApp = () => apps[0];
export const cert = (account) => account;
export const applicationDefault = () => { throw new Error("Set FIREBASE_SERVICE_ACCOUNT"); };
export function initializeApp({ credential, projectId }) {
  const app = { credential, projectId };
  apps.push(app);
  return app;
}
export const getAuth = () => ({ verifyIdToken: async () => { throw new Error("Sign-in is not available on this host"); } });

/* ---------------------------------------------------------------- values */
class Increment { constructor(by) { this.by = by; } }
export const FieldValue = { increment: (by) => new Increment(by) };
export class Timestamp {
  constructor(iso) { this.iso = iso; }
  toDate() { return new Date(this.iso); }
  toMillis() { return Date.parse(this.iso); }
}
const isMap = (v) => v !== null && typeof v === "object" && [Object.prototype, null].includes(Object.getPrototypeOf(v));

export function encode(v, at = "value") {
  if (v === null) return { nullValue: null };
  if (typeof v === "string") return { stringValue: v };
  if (typeof v === "boolean") return { booleanValue: v };
  if (typeof v === "number") return Number.isSafeInteger(v) && !Object.is(v, -0) ? { integerValue: String(v) } : { doubleValue: Number.isFinite(v) ? v : String(v) };
  if (v instanceof Date) return { timestampValue: v.toISOString() };
  if (v instanceof Timestamp) return { timestampValue: v.iso };
  if (Array.isArray(v)) return { arrayValue: { values: v.map((x, i) => encode(x, `${at}[${i}]`)) } };
  if (isMap(v)) return { mapValue: { fields: encodeFields(v, at) } };
  // firebase-admin refuses undefined too. Saving it silently would hide a bug.
  throw new Error(`Firestore can't store ${at} (${v === undefined ? "undefined" : v?.constructor?.name || typeof v})`);
}
const encodeFields = (o, at = "") => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, encode(v, at ? `${at}.${k}` : k)]));

export function decode(v) {
  if ("nullValue" in v) return null;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return Number(v.doubleValue);
  if ("timestampValue" in v) return new Timestamp(v.timestampValue);
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(decode);
  if ("mapValue" in v) return decodeFields(v.mapValue.fields);
  return Object.values(v)[0];
}
const decodeFields = (f) => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, decode(v)]));

const quote = (k) => (/^[A-Za-z_][A-Za-z0-9_]*$/.test(k) ? k : "`" + k.replace(/\\/g, "\\\\").replace(/`/g, "\\`") + "`");

/** One write of the REST API. With merge, only the fields named in `data` change, at any depth. */
export function writeFor(name, data, { merge = false } = {}) {
  const mask = [], transforms = [];
  const walk = (o, path) => {
    const kept = {};
    for (const [k, v] of Object.entries(o)) {
      const p = path ? `${path}.${quote(k)}` : quote(k);
      if (v instanceof Increment) { transforms.push({ fieldPath: p, increment: encode(v.by, p) }); continue; }
      if (isMap(v) && Object.keys(v).length) {
        const before = transforms.length, inner = walk(v, p);
        if (Object.keys(inner).length || transforms.length === before) kept[k] = inner;
        continue;
      }
      mask.push(p);
      kept[k] = v;
    }
    return kept;
  };
  const kept = walk(data, "");
  return {
    update: { name, fields: encodeFields(kept) },
    ...(merge ? { updateMask: { fieldPaths: mask } } : {}),
    ...(transforms.length ? { updateTransforms: transforms } : {})
  };
}

/* ---------------------------------------------------------------- calls */
const b64 = (v) => Buffer.from(typeof v === "string" ? v : JSON.stringify(v)).toString("base64url");
let token = null; // { value, until, email }

async function accessToken(account) {
  const now = Math.floor(Date.now() / 1000);
  if (token && token.email === account.client_email && token.until > now + 60) return token.value;
  const head = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: account.client_email, scope: "https://www.googleapis.com/auth/datastore", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600
  })}`;
  const assertion = `${head}.${crypto.createSign("RSA-SHA256").update(head).sign(account.private_key, "base64url")}`;
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", signal: AbortSignal.timeout(8000),
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new Error(`Google sign-in failed (${r.status} ${j.error || ""})`);
  token = { value: j.access_token, until: now + (Number(j.expires_in) || 3600), email: account.client_email };
  return token.value;
}

export function getFirestore(app) {
  const root = `projects/${app.projectId}/databases/(default)/documents`;
  async function call(method, body) {
    const r = await fetch(`https://firestore.googleapis.com/v1/${root}:${method}`, {
      method: "POST", signal: AbortSignal.timeout(10000),
      headers: { Authorization: `Bearer ${await accessToken(app.credential)}`, "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok) return j;
    const e = (Array.isArray(j) ? j[0] : j)?.error || {};
    throw Object.assign(new Error(`Firestore ${method}: ${e.message || r.status}`), { code: e.status || r.status });
  }

  const snapshot = (ref, found) => ({ exists: Boolean(found), id: ref.id, ref, data: () => (found ? decodeFields(found.fields) : undefined) });
  async function read(refs, transaction) {
    const rows = await call("batchGet", { documents: refs.map((r) => r.name), ...(transaction ? { transaction } : {}) });
    const found = new Map(rows.filter((r) => r.found).map((r) => [r.found.name, r.found]));
    return refs.map((r) => snapshot(r, found.get(r.name)));
  }

  function doc(path) {
    const ref = { path, id: path.split("/").pop(), name: `${root}/${path}` };
    ref.get = async () => (await read([ref]))[0];
    ref.set = (data, options) => call("commit", { writes: [writeFor(ref.name, data, options)] });
    return ref;
  }

  const OPS = { "<": "LESS_THAN", "<=": "LESS_THAN_OR_EQUAL", "==": "EQUAL", ">": "GREATER_THAN", ">=": "GREATER_THAN_OR_EQUAL" };
  function query(collectionId, filter, max) {
    return {
      where: (field, op, value) => query(collectionId, { fieldFilter: { field: { fieldPath: quote(field) }, op: OPS[op], value: encode(value) } }, max),
      limit: (n) => query(collectionId, filter, n),
      async get() {
        const rows = await call("runQuery", { structuredQuery: { from: [{ collectionId }], ...(filter ? { where: filter } : {}), ...(max ? { limit: max } : {}) } });
        const docs = rows.filter((r) => r.document).map((r) => snapshot(doc(r.document.name.slice(root.length + 1)), r.document));
        return { docs, empty: docs.length === 0, size: docs.length };
      }
    };
  }

  return {
    doc,
    collection: (id) => ({ doc: (d) => doc(`${id}/${d}`), ...query(id) }),
    getAll: (...refs) => read(refs),
    batch() {
      const writes = [];
      return { delete(ref) { writes.push({ delete: ref.name }); return this; }, commit: () => call("commit", { writes }) };
    },
    async runTransaction(work) {
      let retryTransaction;
      for (let tries = 1; ; tries++) {
        const { transaction } = await call("beginTransaction", { options: { readWrite: retryTransaction ? { retryTransaction } : {} } });
        const writes = [];
        try {
          const result = await work({
            get: async (ref) => (await read([ref], transaction))[0],
            set(ref, data, options) { writes.push(writeFor(ref.name, data, options)); return this; }
          });
          await call("commit", { transaction, writes });
          return result;
        } catch (err) {
          // ABORTED: someone else changed the same document. Nothing was saved, so do it again.
          if (err.code !== "ABORTED") { await call("rollback", { transaction }).catch(() => {}); throw err; }
          if (tries >= 5) throw err;
          retryTransaction = transaction;
          await new Promise((r) => setTimeout(r, 50 * 2 ** tries * (0.5 + Math.random())));
        }
      }
    }
  };
}
