// Failed redactions are not dropped. When an event fails (Jira rate limit after retries,
// a timeout, a vault write error), the issue or comment is queued in storage and the daily
// job scans it again, up to MAX_ATTEMPTS times, so data is not left unmasked silently.
import { kvs, WhereConditions } from '@forge/kvs';

const PREFIX = 'retry:';
export const MAX_ATTEMPTS = 5;

const retryKey = (issueId, commentId) => `${PREFIX}${String(issueId).replace(/\D/g, '')}:${commentId ? `c${String(commentId).replace(/\D/g, '')}` : 'issue'}`;

export async function enqueueRetry({ issueId, issueKey, commentId, reason }) {
  if (!issueId) return;
  const key = retryKey(issueId, commentId);
  const prev = await kvs.get(key);
  const attempts = prev ? prev.attempts : 0;
  await kvs.set(key, { issueId: String(issueId), issueKey: issueKey || null, commentId: commentId ? String(commentId) : null, attempts, reason: String(reason || '').slice(0, 200), queuedAt: new Date().toISOString() });
}

export async function listRetries(limit = 200) {
  const page = await kvs.query().where('key', WhereConditions.beginsWith(PREFIX)).limit(Math.min(limit, 100)).getMany();
  return page.results;
}

// run(item) must throw on failure. Returns a summary.
export async function processRetries(run, { timeLeft = () => Infinity, safetyMs = 60000, limit = 100 } = {}) {
  const summary = { retried: 0, fixed: 0, failed: 0, gaveUp: 0 };
  for (const { key, value } of await listRetries(limit)) {
    if (timeLeft() < safetyMs) break;
    summary.retried += 1;
    try {
      await run(value);
      await kvs.delete(key);
      summary.fixed += 1;
    } catch (e) {
      const attempts = (value.attempts || 0) + 1;
      if (attempts >= MAX_ATTEMPTS) {
        await kvs.delete(key);
        summary.gaveUp += 1;
      } else {
        await kvs.set(key, { ...value, attempts, reason: String(e.message || '').slice(0, 200) });
        summary.failed += 1;
      }
    }
  }
  return summary;
}

// Drops queued work for an issue that no longer exists.
export async function dropRetries(issueId) {
  const prefix = `${PREFIX}${String(issueId).replace(/\D/g, '')}:`;
  const page = await kvs.query().where('key', WhereConditions.beginsWith(prefix)).limit(100).getMany();
  for (const r of page.results) await kvs.delete(r.key);
  return page.results.length;
}
