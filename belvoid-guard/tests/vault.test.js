import { kvs } from '@forge/kvs';
import {
  getMasterKey, encryptValue, decryptValue, storeOriginal, revealOriginal, destroyIssueVault, hasOriginal, MASTER_KEY_NAME, _resetKeyCache,
} from '../src/storage/vault';
import { randomBytes } from 'crypto';

beforeEach(() => { kvs.__reset(); _resetKeyCache(); });

test('creates a 32-byte master key once, in secret storage', async () => {
  const k1 = await getMasterKey();
  expect(k1).toHaveLength(32);
  expect(kvs.__secrets.get(MASTER_KEY_NAME)).toMatch(/^[0-9a-f]{64}$/);
  _resetKeyCache();
  const k2 = await getMasterKey();
  expect(k2.equals(k1)).toBe(true);
  expect([...kvs.__store.keys()]).toEqual([]); // nothing in normal storage
});

test('loses a creation race gracefully and uses the winner key', async () => {
  const winner = randomBytes(32).toString('hex');
  const orig = kvs.setSecret;
  kvs.setSecret = async (key, value, opts) => { await orig(key, winner); return orig(key, value, opts); };
  const k = await getMasterKey();
  kvs.setSecret = orig;
  expect(k.toString('hex')).toBe(winner);
});

test('AES-256-GCM round trip with fresh IVs', () => {
  const key = randomBytes(32);
  const a = encryptValue(key, '4111 1111 1111 1111', '10001:BV-AAAA');
  const b = encryptValue(key, '4111 1111 1111 1111', '10001:BV-AAAA');
  expect(a.iv).not.toBe(b.iv);
  expect(a.ct).not.toBe(b.ct);
  expect(Buffer.from(a.iv, 'base64')).toHaveLength(12);
  expect(decryptValue(key, a, '10001:BV-AAAA')).toBe('4111 1111 1111 1111');
  expect(decryptValue(key, { ...encryptValue(key, 'ünïcödé ✓', 'x'), }, 'x')).toBe('ünïcödé ✓');
});

test('tampering, wrong key or moved ciphertext fails', () => {
  const key = randomBytes(32);
  const box = encryptValue(key, 'secret', '10001:BV-AAAA');
  expect(() => decryptValue(randomBytes(32), box, '10001:BV-AAAA')).toThrow();
  expect(() => decryptValue(key, box, '10002:BV-AAAA')).toThrow(); // copied to another issue
  const ct = Buffer.from(box.ct, 'base64'); ct[0] ^= 1;
  expect(() => decryptValue(key, { ...box, ct: ct.toString('base64') }, '10001:BV-AAAA')).toThrow();
  expect(() => decryptValue(key, { ...box, v: 2 }, '10001:BV-AAAA')).toThrow(/version/);
});

test('store, reveal and destroy per issue', async () => {
  await storeOriginal('10001', { tokenId: 'BV-AAAA', original: 'a@b.org', category: 'EMAIL', field: 'description' });
  await storeOriginal('10001', { tokenId: 'BV-BBBB', original: '536-22-1234', category: 'GOVID', field: 'comment:1' });
  await storeOriginal('10002', { tokenId: 'BV-AAAA', original: 'other', category: 'CUSTOM', field: 'summary' });
  const stored = kvs.__store.get('vault:10001:BV-AAAA');
  expect(JSON.stringify(stored)).not.toContain('a@b.org');
  expect(await revealOriginal('10001', 'BV-AAAA')).toMatchObject({ value: 'a@b.org', category: 'EMAIL' });
  expect(await revealOriginal('10001', 'BV-ZZZZ')).toBeNull();
  expect(await destroyIssueVault('10001')).toBe(2);
  expect(await hasOriginal('10001', 'BV-BBBB')).toBe(false);
  expect(await hasOriginal('10002', 'BV-AAAA')).toBe(true);
});

test('never overwrites an existing vault entry', async () => {
  await storeOriginal('10001', { tokenId: 'BV-AAAA', original: 'first', category: 'EMAIL', field: 'x' });
  await expect(storeOriginal('10001', { tokenId: 'BV-AAAA', original: 'second', category: 'EMAIL', field: 'x' })).rejects.toThrow();
  expect((await revealOriginal('10001', 'BV-AAAA')).value).toBe('first');
});

test('rejects keys that could escape the vault prefix', async () => {
  await expect(revealOriginal('10001:x', 'BV-AAAA')).rejects.toThrow(/issue id/);
  await expect(revealOriginal('10001', '../BV')).rejects.toThrow(/token id/);
});
