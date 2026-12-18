// AES-256-GCM vault for redacted originals (Advanced edition).
// The 32-byte master key lives in Forge secret storage (kvs.setSecret), created on first
// use with FAIL_IF_EXISTS so two concurrent invocations can never create different keys.
// Each value gets a fresh 12-byte IV, and issueId + tokenId are bound in as AAD, so a
// ciphertext copied to another issue or token fails authentication.
import { kvs, WhereConditions } from '@forge/kvs';
import { randomBytes, createCipheriv, createDecipheriv } from 'crypto';

export const MASTER_KEY_NAME = 'belvoid_master_key';
const PREFIX = 'vault:';
let cachedKey = null;

export function _resetKeyCache() { cachedKey = null; }

export async function getMasterKey() {
  if (cachedKey) return cachedKey;
  let hex = await kvs.getSecret(MASTER_KEY_NAME);
  if (!hex) {
    const fresh = randomBytes(32).toString('hex');
    try {
      await kvs.setSecret(MASTER_KEY_NAME, fresh, { keyPolicy: 'FAIL_IF_EXISTS' });
      hex = fresh;
    } catch (e) {
      hex = await kvs.getSecret(MASTER_KEY_NAME); // another invocation won the race
      if (!hex) throw e;
    }
  }
  if (!/^[0-9a-f]{64}$/.test(hex)) throw new Error('Vault master key is malformed');
  cachedKey = Buffer.from(hex, 'hex');
  return cachedKey;
}

export function encryptValue(key, plaintext, aad) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(Buffer.from(aad, 'utf8'));
  const ct = Buffer.concat([cipher.update(String(plaintext), 'utf8'), cipher.final()]);
  return { v: 1, alg: 'AES-256-GCM', iv: iv.toString('base64'), tag: cipher.getAuthTag().toString('base64'), ct: ct.toString('base64') };
}

export function decryptValue(key, box, aad) {
  if (!box || box.v !== 1) throw new Error('Unknown vault record version');
  const decipher = createDecipheriv('aes-256-gcm', key, Buffer.from(box.iv, 'base64'));
  decipher.setAAD(Buffer.from(aad, 'utf8'));
  decipher.setAuthTag(Buffer.from(box.tag, 'base64'));
  return Buffer.concat([decipher.update(Buffer.from(box.ct, 'base64')), decipher.final()]).toString('utf8');
}

function vaultKey(issueId, tokenId) {
  if (!/^\d{1,20}$/.test(String(issueId))) throw new Error('Bad issue id');
  if (!/^BV-[0-9A-Z]{4}$/.test(tokenId)) throw new Error('Bad token id');
  return `${PREFIX}${issueId}:${tokenId}`;
}

export async function storeOriginal(issueId, finding) {
  const key = await getMasterKey();
  const k = vaultKey(issueId, finding.tokenId);
  const box = encryptValue(key, finding.original, `${issueId}:${finding.tokenId}`);
  await kvs.set(k, { ...box, category: finding.category, field: finding.field, createdAt: new Date().toISOString() }, { keyPolicy: 'FAIL_IF_EXISTS' });
}

export async function revealOriginal(issueId, tokenId) {
  const record = await kvs.get(vaultKey(issueId, tokenId));
  if (!record) return null;
  const key = await getMasterKey();
  return { value: decryptValue(key, record, `${issueId}:${tokenId}`), category: record.category, field: record.field, createdAt: record.createdAt };
}

export async function hasOriginal(issueId, tokenId) {
  return !!(await kvs.get(vaultKey(issueId, tokenId)));
}

// Permanently destroys every vaulted original for an issue (used by retention purge).
export async function destroyIssueVault(issueId) {
  const prefix = `${PREFIX}${issueId}:`;
  let cursor;
  let removed = 0;
  do {
    let q = kvs.query().where('key', WhereConditions.beginsWith(prefix)).limit(100);
    if (cursor) q = q.cursor(cursor);
    const page = await q.getMany();
    for (const r of page.results) {
      await kvs.delete(r.key);
      removed += 1;
    }
    cursor = page.nextCursor;
  } while (cursor);
  return removed;
}
