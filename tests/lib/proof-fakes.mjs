// In-memory Firestore, Auth and file store for Belvoid Proof tests (server unit tests and the browser robot).
import crypto from "node:crypto";

export function fakeDb() {
  const store = new Map();
  let autoId = 0;
  const clone = (v) => (v === undefined ? undefined : structuredClone(v));
  const docRef = (p) => ({
    path: p,
    id: p.split("/").pop(),
    get: async () => ({ exists: store.has(p), id: p.split("/").pop(), data: () => clone(store.get(p)) }),
    set: async (d) => void store.set(p, clone(d)),
    update: async (d) => {
      if (!store.has(p)) throw new Error(`NOT_FOUND ${p}`);
      store.set(p, { ...store.get(p), ...clone(d) });
    },
    delete: async () => void store.delete(p)
  });
  const query = (col, filters = [], lim = 1e9) => ({
    where: (f, op, v) => query(col, [...filters, [f, op, v]], lim),
    limit: (n) => query(col, filters, n),
    get: async () => {
      const docs = [];
      for (const [k, v] of store.entries()) {
        if (!k.startsWith(col + "/") || k.split("/").length !== col.split("/").length + 1) continue;
        const pass = filters.every(([f, op, val]) => {
          const x = v[f];
          if (op === "==") return x === val;
          if (op === "<=") return typeof x === "number" && x <= val;
          if (op === "<") return typeof x === "number" && x < val;
          throw new Error(`op ${op} not faked`);
        });
        if (pass) docs.push({ id: k.split("/").pop(), ref: docRef(k), data: () => clone(v) });
        if (docs.length >= lim) break;
      }
      return { docs, size: docs.length, empty: docs.length === 0 };
    }
  });
  return {
    _store: store,
    doc: docRef,
    collection: (name) => ({
      ...query(name),
      add: async (d) => {
        const ref = docRef(`${name}/auto${++autoId}`);
        await ref.set(d);
        return ref;
      }
    }),
    runTransaction: async (fn) =>
      fn({
        get: (ref) => ref.get(),
        set: (ref, d) => store.set(ref.path, clone(d)),
        update: (ref, d) => store.set(ref.path, { ...store.get(ref.path), ...clone(d) })
      })
  };
}

/** tokens: { "token-a": "uidA" }. users default to Google sign-ins. */
export function fakeAuth(tokens = {}, users = {}) {
  return {
    verifyIdToken: async (t) => {
      if (!tokens[t]) throw new Error("bad token");
      return { uid: tokens[t] };
    },
    getUser: async (uid) => users[uid] || { uid, emailVerified: true, email: `${uid}@gmail.com`, providerData: [{ providerId: "google.com", email: `${uid}@gmail.com` }] }
  };
}

export function fakeStorage(base = "http://store.test") {
  const objects = new Map();
  return {
    name: "memory",
    objects,
    put(key, bytes) {
      objects.set(key, Buffer.from(bytes));
    },
    async createUpload({ key, contentType }) {
      return { method: "PUT", url: `${base}/upload/${encodeURIComponent(key)}`, headers: { "Content-Type": contentType } };
    },
    async stat(key) {
      const b = objects.get(key);
      return b ? { size: b.length, contentType: "video/webm" } : null;
    },
    async sha256(key) {
      return crypto.createHash("sha256").update(objects.get(key) || Buffer.alloc(0)).digest("hex");
    },
    async readUrl(key, { downloadName } = {}) {
      return `${base}/file/${encodeURIComponent(key)}${downloadName ? "?download=1" : ""}`;
    },
    async remove(key) {
      objects.delete(key);
      return true;
    }
  };
}

/** Minimal Vercel-style req/res pair. */
export function fakeReqRes({ method = "GET", query = {}, body, headers = {}, deps = {} } = {}) {
  const req = { method, query, body, headers: { "user-agent": "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36", ...headers }, ...deps };
  const res = {
    statusCode: 200,
    headers: {},
    body: undefined,
    headersSent: false,
    setHeader(k, v) {
      this.headers[k.toLowerCase()] = v;
    },
    status(c) {
      this.statusCode = c;
      return this;
    },
    json(o) {
      this.body = o;
      this.headersSent = true;
      return this;
    },
    end() {
      this.headersSent = true;
      return this;
    }
  };
  return { req, res };
}
