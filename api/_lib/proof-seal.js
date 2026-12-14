/**
 * Belvoid Proof: the server's signing key (ed25519) and seal/verify helpers.
 *
 * PROOF_SIGNING_KEY (Vercel env, never in the repo): 32 random bytes as base64 / base64url / hex,
 * or an ed25519 private key in PKCS#8 PEM. Make one with:
 *     node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
 * PROOF_RETIRED_PUBLIC_KEYS (optional): comma-separated base64url public keys of older signing keys,
 * so proofs sealed before a key change still verify.
 *
 * What is signed is canonicalJson(payload) from assets/proof/proof-core.js, as UTF-8.
 */
import crypto from "node:crypto";
import { canonicalJson } from "../../assets/proof/proof-core.js";

const PKCS8_ED25519_PREFIX = Buffer.from("302e020100300506032b657004220420", "hex");
const SPKI_ED25519_PREFIX = Buffer.from("302a300506032b6570032100", "hex");

function seedFrom(raw) {
  const s = String(raw || "").trim();
  if (!s) return null;
  if (/^[a-f0-9]{64}$/i.test(s)) return Buffer.from(s, "hex");
  const b = Buffer.from(s.replace(/-/g, "+").replace(/_/g, "/"), "base64");
  return b.length === 32 ? b : null;
}

/** Returns { privateKey, publicKeyRaw (Buffer 32), publicKey (base64url), keyId } or null. */
export function loadSigningKey(env = process.env) {
  const raw = String(env.PROOF_SIGNING_KEY || "").trim();
  if (!raw) return null;
  let privateKey;
  try {
    if (raw.includes("BEGIN")) {
      privateKey = crypto.createPrivateKey(raw.replace(/\\n/g, "\n"));
    } else {
      const seed = seedFrom(raw);
      if (!seed) return null;
      privateKey = crypto.createPrivateKey({ key: Buffer.concat([PKCS8_ED25519_PREFIX, seed]), format: "der", type: "pkcs8" });
    }
    if (privateKey.asymmetricKeyType !== "ed25519") return null;
  } catch {
    return null;
  }
  const spki = crypto.createPublicKey(privateKey).export({ format: "der", type: "spki" });
  const publicKeyRaw = spki.subarray(spki.length - 32);
  return { privateKey, publicKeyRaw, publicKey: publicKeyRaw.toString("base64url"), keyId: keyIdFor(publicKeyRaw) };
}

/** "missing" | "invalid" | "" : why PROOF_SIGNING_KEY cannot be used (a typed password is "invalid"). */
export function signingKeyProblem(env = process.env) {
  if (!String(env.PROOF_SIGNING_KEY || "").trim()) return "missing";
  return loadSigningKey(env) ? "" : "invalid";
}

export function keyIdFor(publicKeyRaw) {
  return "bp1-" + crypto.createHash("sha256").update(publicKeyRaw).digest("hex").slice(0, 16);
}

/** Every public key a proof may have been signed with: { keyId: base64url }. */
export function publicKeys(env = process.env) {
  const out = {};
  const cur = loadSigningKey(env);
  if (cur) out[cur.keyId] = cur.publicKey;
  for (const k of String(env.PROOF_RETIRED_PUBLIC_KEYS || "").split(",").map((x) => x.trim()).filter(Boolean)) {
    try {
      const raw = Buffer.from(k, "base64url");
      if (raw.length === 32) out[keyIdFor(raw)] = raw.toString("base64url");
    } catch {
      /* skip a malformed entry */
    }
  }
  return out;
}

export function signPayload(payload, key) {
  const message = canonicalJson(payload);
  const signature = crypto.sign(null, Buffer.from(message, "utf8"), key.privateKey).toString("base64url");
  return { message, signature };
}

export function verifySignature(payload, signature, publicKeyB64u) {
  try {
    const raw = Buffer.from(String(publicKeyB64u || ""), "base64url");
    if (raw.length !== 32) return false;
    const pub = crypto.createPublicKey({ key: Buffer.concat([SPKI_ED25519_PREFIX, raw]), format: "der", type: "spki" });
    return crypto.verify(null, Buffer.from(canonicalJson(payload), "utf8"), pub, Buffer.from(String(signature || ""), "base64url"));
  } catch {
    return false;
  }
}
