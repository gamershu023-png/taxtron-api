// Append-only audit log in Forge storage. Entries are written with FAIL_IF_EXISTS and
// the app exposes no edit or delete path; each entry carries a SHA-256 of its own content
// so later changes are detectable. Keys sort newest-first. Standard edition keeps 30 days
// (storage TTL); Advanced keeps entries until the app is uninstalled.
import { kvs, WhereConditions } from '@forge/kvs';
import { randomBytes } from 'crypto';
import { sha256Hex } from '../engine/certificate';

const PREFIX = 'audit:';
const MAX_TS = 9999999999999;

export const AUDIT_TYPES = ['redact', 'reveal', 'retention-purge', 'attachment-flag', 'config-change', 'error'];

export async function appendAudit(entry, { tier = 'advanced', now = Date.now() } = {}) {
  const body = {
    at: new Date(now).toISOString(),
    type: entry.type,
    actor: entry.actor || 'app',
    issueKey: entry.issueKey || null,
    issueId: entry.issueId ? String(entry.issueId) : null,
    tokenId: entry.tokenId || null,
    counts: entry.counts || null,
    certificateSha256: entry.certificateSha256 || null,
    detail: entry.detail ? String(entry.detail).slice(0, 500) : null,
  };
  const record = { ...body, entrySha256: sha256Hex(body) };
  const key = `${PREFIX}${String(MAX_TS - now).padStart(13, '0')}:${randomBytes(4).toString('hex')}`;
  const options = { keyPolicy: 'FAIL_IF_EXISTS' };
  if (tier !== 'advanced') options.ttl = { value: 30, unit: 'DAYS' };
  await kvs.set(key, record, options);
  return record;
}

export async function listAudit({ cursor, limit = 50 } = {}) {
  let q = kvs.query().where('key', WhereConditions.beginsWith(PREFIX)).limit(Math.min(Math.max(limit, 1), 100));
  if (cursor) q = q.cursor(cursor);
  const page = await q.getMany();
  return { entries: page.results.map((r) => r.value), nextCursor: page.nextCursor || null };
}

export function verifyEntry(record) {
  const { entrySha256, ...body } = record;
  return sha256Hex(body) === entrySha256;
}

// CSV with spreadsheet formula injection neutralised (=, +, -, @, tab, CR at cell start).
export function csvCell(v) {
  let s = v === null || v === undefined ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const COLUMNS = ['at', 'type', 'actor', 'issueKey', 'issueId', 'tokenId', 'counts', 'certificateSha256', 'detail', 'entrySha256', 'integrity'];

export function toCsv(entries) {
  const rows = [COLUMNS.join(',')];
  for (const e of entries) {
    rows.push(COLUMNS.map((c) => csvCell(c === 'integrity' ? (verifyEntry(e) ? 'ok' : 'MODIFIED') : e[c])).join(','));
  }
  return `${rows.join('\r\n')}\r\n`;
}

// Collects entries newer than `sinceDays` (null = all), capped to keep the response small.
export async function exportAuditCsv({ sinceDays = null, maxRows = 5000, now = Date.now() } = {}) {
  const cutoff = sinceDays ? now - sinceDays * 86400000 : 0;
  const entries = [];
  let cursor;
  let truncated = false;
  do {
    const page = await listAudit({ cursor, limit: 100 });
    for (const e of page.entries) {
      if (Date.parse(e.at) < cutoff) { cursor = null; break; }
      if (entries.length >= maxRows) { truncated = true; cursor = null; break; }
      entries.push(e);
    }
    if (cursor !== null) cursor = page.nextCursor;
  } while (cursor);
  return { csv: toCsv(entries), rows: entries.length, truncated };
}
