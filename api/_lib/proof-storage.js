/**
 * Belvoid Proof: where sealed videos are kept. Two interchangeable stores:
 *
 *   r2        Cloudflare R2 (no download fees). Used when R2_ACCOUNT_ID, R2_ACCESS_KEY_ID,
 *             R2_SECRET_ACCESS_KEY and R2_BUCKET are all set. The browser PUTs to a presigned URL,
 *             so the bucket needs a CORS rule for https://belvoid.com (PUT, GET, HEAD; header content-type).
 *   firebase  Firebase Storage (Google Cloud Storage), the default until R2 is set up. The server opens
 *             a resumable upload session for one fixed path with the caller's Origin, so the browser can
 *             upload without any change to storage.rules or the bucket's CORS settings. Files live under
 *             proofs/ which the client rules never allow (default deny).
 *
 * Every store has: name, createUpload({ key, contentType, origin }) -> { method, url, headers },
 * stat(key) -> { size, contentType } | null, sha256(key) -> hex, readUrl(key, { expiresSec, downloadName }),
 * remove(key). Tests pass their own store on req._proofStorage.
 */
import crypto from "node:crypto";
import { getAdminDb } from "./firebase-admin.js";

const DEFAULT_FIREBASE_BUCKET = "taxtron-ai.firebasestorage.app";

/* ------------------------------------------------------------------ R2 (S3 SigV4 presigned URLs) */

const enc = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());
const hmac = (key, data) => crypto.createHmac("sha256", key).update(data).digest();
const sha256hex = (data) => crypto.createHash("sha256").update(data).digest("hex");

/**
 * AWS Signature V4 query-string presign (works for R2 and S3).
 * opts: { method, host, path ("/bucket/key", unencoded), accessKeyId, secretAccessKey, region, expiresSec, now, query }
 */
export function presignV4({ method, host, path, accessKeyId, secretAccessKey, region = "auto", service = "s3", expiresSec = 900, now = new Date(), query = {} }) {
  const amzDate = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const date = amzDate.slice(0, 8);
  const scope = `${date}/${region}/${service}/aws4_request`;
  const params = {
    ...query,
    "X-Amz-Algorithm": "AWS4-HMAC-SHA256",
    "X-Amz-Credential": `${accessKeyId}/${scope}`,
    "X-Amz-Date": amzDate,
    "X-Amz-Expires": String(Math.max(1, Math.min(604800, Math.round(expiresSec)))),
    "X-Amz-SignedHeaders": "host"
  };
  const canonicalQuery = Object.keys(params)
    .sort()
    .map((k) => `${enc(k)}=${enc(params[k])}`)
    .join("&");
  const canonicalPath = path.split("/").map(enc).join("/");
  const canonicalRequest = [method, canonicalPath, canonicalQuery, `host:${host}\n`, "host", "UNSIGNED-PAYLOAD"].join("\n");
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, scope, sha256hex(canonicalRequest)].join("\n");
  const kDate = hmac(`AWS4${secretAccessKey}`, date);
  const kSigning = hmac(hmac(hmac(kDate, region), service), "aws4_request");
  const signature = crypto.createHmac("sha256", kSigning).update(stringToSign).digest("hex");
  return `https://${host}${canonicalPath}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}

export function r2Configured(env = process.env) {
  return ["R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET"].every((k) => String(env[k] || "").trim());
}

async function hashStream(body) {
  const h = crypto.createHash("sha256");
  if (body && typeof body.getReader === "function") {
    const reader = body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      h.update(value);
    }
  } else if (body && typeof body[Symbol.asyncIterator] === "function") {
    for await (const chunk of body) h.update(chunk);
  }
  return h.digest("hex");
}

export function r2Store(env = process.env, { fetchImpl = globalThis.fetch } = {}) {
  const host = `${String(env.R2_ACCOUNT_ID).trim()}.r2.cloudflarestorage.com`;
  const bucket = String(env.R2_BUCKET).trim();
  const sign = (method, key, expiresSec, query) =>
    presignV4({
      method,
      host,
      path: `/${bucket}/${key}`,
      accessKeyId: String(env.R2_ACCESS_KEY_ID).trim(),
      secretAccessKey: String(env.R2_SECRET_ACCESS_KEY).trim(),
      expiresSec,
      query
    });
  return {
    name: "r2",
    async createUpload({ key, contentType }) {
      return { method: "PUT", url: sign("PUT", key, 6 * 3600), headers: { "Content-Type": contentType } };
    },
    async stat(key) {
      const r = await fetchImpl(sign("HEAD", key, 300), { method: "HEAD" });
      if (r.status === 404) return null;
      if (!r.ok) throw new Error(`R2 HEAD ${r.status}`);
      return { size: Number(r.headers.get("content-length")) || 0, contentType: r.headers.get("content-type") || "" };
    },
    async sha256(key) {
      const r = await fetchImpl(sign("GET", key, 900));
      if (!r.ok) throw new Error(`R2 GET ${r.status}`);
      return hashStream(r.body);
    },
    async readUrl(key, { expiresSec = 3600, downloadName = "" } = {}) {
      const q = downloadName ? { "response-content-disposition": `attachment; filename="${downloadName}"` } : {};
      return sign("GET", key, expiresSec, q);
    },
    async remove(key) {
      const r = await fetchImpl(sign("DELETE", key, 300), { method: "DELETE" });
      if (!r.ok && r.status !== 404) throw new Error(`R2 DELETE ${r.status}`);
      return true;
    }
  };
}

/* ------------------------------------------------------------------ Firebase Storage (GCS) */

export async function firebaseStore(env = process.env) {
  await getAdminDb(); // initialises the Admin app with the service account
  const { getStorage } = await import("firebase-admin/storage");
  const bucketName = String(env.FIREBASE_STORAGE_BUCKET || DEFAULT_FIREBASE_BUCKET).trim().replace(/^gs:\/\//, "").replace(/\/+$/, "");
  const bucket = getStorage().bucket(bucketName);
  return {
    name: "firebase",
    async createUpload({ key, contentType, origin }) {
      const [url] = await bucket.file(key).createResumableUpload({
        origin: origin || undefined,
        metadata: { contentType, cacheControl: "private, max-age=0" },
        preconditionOpts: { ifGenerationMatch: 0 } // never overwrite a stored proof
      });
      return { method: "PUT", url, headers: { "Content-Type": contentType } };
    },
    async stat(key) {
      try {
        const [m] = await bucket.file(key).getMetadata();
        return { size: Number(m.size) || 0, contentType: m.contentType || "" };
      } catch (err) {
        if (Number(err?.code) === 404) return null;
        throw err;
      }
    },
    async sha256(key) {
      return hashStream(bucket.file(key).createReadStream({ validation: false }));
    },
    async readUrl(key, { expiresSec = 3600, downloadName = "" } = {}) {
      const [url] = await bucket.file(key).getSignedUrl({
        version: "v4",
        action: "read",
        expires: Date.now() + expiresSec * 1000,
        ...(downloadName ? { responseDisposition: `attachment; filename="${downloadName}"` } : {})
      });
      return url;
    },
    async remove(key) {
      await bucket.file(key).delete({ ignoreNotFound: true });
      return true;
    }
  };
}

/** The store for this request: the test store, R2 when configured, else Firebase Storage. */
export async function proofStore(req, env = process.env) {
  if (req && req._proofStorage) return req._proofStorage;
  if (r2Configured(env)) return r2Store(env);
  return firebaseStore(env);
}

/** Store by name (a proof remembers which store holds it, so R2 can be switched on later). */
export async function proofStoreByName(name, req, env = process.env) {
  if (req && req._proofStorage) return req._proofStorage;
  if (name === "r2") return r2Configured(env) ? r2Store(env) : null;
  return firebaseStore(env);
}
