// Per-issue lock in Forge KVS. Jira can fire "created" and "updated" (or two "updated")
// events for the same issue within milliseconds; without a lock both invocations scan the
// same original text, both vault and record tokens, and only one write survives, leaving
// orphan tokens in the panel. The lock is a FAIL_IF_EXISTS key with an expiry, so a crashed
// invocation can never block an issue for longer than LOCK_MS.
import { randomBytes } from 'crypto';
import { kvs } from '@forge/kvs';

export const LOCK_MS = 60000;
const defaultSleep = (ms) => new Promise((r) => setTimeout(r, ms));

export class LockedError extends Error {
  constructor() { super('Another Belvoid Guard run is working on this issue'); this.code = 'LOCKED'; }
}

const lockKey = (scope) => `lock:${String(scope).replace(/[^A-Za-z0-9:_-]/g, '')}`;

export async function withIssueLock(issueId, fn, { waitMs = 20000, pollMs = 400, sleep = defaultSleep, now = Date.now } = {}) {
  const key = lockKey(issueId);
  const token = randomBytes(8).toString('hex');
  const deadline = now() + waitMs;
  let misses = 0;
  for (;;) {
    try {
      await kvs.set(key, { token, expiresAt: now() + LOCK_MS }, { keyPolicy: 'FAIL_IF_EXISTS', ttl: { value: 2, unit: 'MINUTES' } });
      break;
    } catch (e) {
      const held = await kvs.get(key);
      if (!held) {
        // Released between our attempt and the read: try again. A set that keeps failing
        // with no holder is a storage error, not a lock conflict.
        misses += 1;
        if (misses > 3) throw e;
        continue;
      }
      if (!(held.expiresAt > now())) { // stale lock from a crashed run
        await kvs.delete(key);
        continue;
      }
      if (now() >= deadline) throw new LockedError();
      await sleep(pollMs);
    }
  }
  try {
    return await fn();
  } finally {
    const held = await kvs.get(key).catch(() => null);
    if (held && held.token === token) await kvs.delete(key).catch(() => {});
  }
}
