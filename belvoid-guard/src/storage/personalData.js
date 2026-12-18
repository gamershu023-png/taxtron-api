// Atlassian user privacy: the app stores Atlassian account IDs (audit-log actors and the
// "can reveal" list), so it reports them through Forge's privacy API about once a week and
// erases closed accounts. No names, emails or avatars are ever stored: the admin page shows
// people with UI Kit's <User>, which Jira resolves in the browser.
import { kvs, WhereConditions } from '@forge/kvs';
import { privacy } from '@forge/api';
import { getConfig, saveConfig } from './configStore';
import { rewriteAuditActor } from './auditLog';

const PREFIX = 'pd:';
const META = 'pd-meta:v1';
export const DEFAULT_CYCLE_MS = 7 * 86400000;
export const ERASED_ACTOR = 'erased-account';
export const ACCOUNT_ID = /^(?:[0-9a-f]{24}|[0-9a-z]{1,10}:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

export const isAccountId = (v) => typeof v === 'string' && v !== 'unknown' && ACCOUNT_ID.test(v);

// Remembers that we hold this account id (first time we see it). Never throws: privacy
// bookkeeping must not break the action that stored the id.
export async function rememberAccount(accountId, now = Date.now()) {
  if (!isAccountId(accountId)) return;
  try {
    const key = `${PREFIX}${accountId}`;
    if (!(await kvs.get(key))) await kvs.set(key, { updatedAt: new Date(now).toISOString() });
  } catch { /* best effort */ }
}

async function listAccounts() {
  const out = [];
  let cursor;
  do {
    let q = kvs.query().where('key', WhereConditions.beginsWith(PREFIX)).limit(100);
    if (cursor) q = q.cursor(cursor);
    const page = await q.getMany();
    for (const r of page.results) out.push({ accountId: r.key.slice(PREFIX.length), updatedAt: r.value.updatedAt });
    cursor = page.nextCursor;
  } while (cursor);
  return out;
}

// Removes every trace of a closed account: audit actors are replaced (and re-signed), the
// account leaves the reveal list, and its bookkeeping key is deleted.
export async function eraseAccount(accountId) {
  const rewritten = await rewriteAuditActor(accountId, ERASED_ACTOR);
  const config = await getConfig();
  if (config.revealAccountIds.includes(accountId)) {
    await saveConfig({ revealAccountIds: config.revealAccountIds.filter((a) => a !== accountId) });
  }
  await kvs.delete(`${PREFIX}${accountId}`);
  return rewritten;
}

// Called from the daily job; reports at most once per cycle (7 days by default).
export async function reportPersonalData({ now = Date.now(), force = false } = {}) {
  const meta = (await kvs.get(META)) || {};
  if (!force && meta.lastReportAt && now - Date.parse(meta.lastReportAt) < (meta.cycleMs || DEFAULT_CYCLE_MS)) {
    return { skipped: 'not-due' };
  }
  const accounts = await listAccounts();
  let closed = 0;
  let updated = 0;
  if (accounts.length) {
    const updates = await privacy.reportPersonalData(accounts);
    for (const u of updates || []) {
      if (u.status === 'closed') {
        await eraseAccount(u.accountId);
        closed += 1;
      } else if (u.status === 'updated') {
        // We keep no profile data to refresh; record that the id was re-checked.
        await kvs.set(`${PREFIX}${u.accountId}`, { updatedAt: new Date(now).toISOString() });
        updated += 1;
      }
    }
  }
  await kvs.set(META, { lastReportAt: new Date(now).toISOString(), cycleMs: meta.cycleMs || DEFAULT_CYCLE_MS });
  return { reported: accounts.length, closed, updated };
}
