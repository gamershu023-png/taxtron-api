// Append-only audit log in Forge storage. Entries are written with FAIL_IF_EXISTS and
// the app exposes no edit or delete path; each entry carries an HMAC-SHA256 of its content,
// keyed with a secret that only lives in Forge secret storage, so an edited entry cannot be
// re-signed without that key and shows up as MODIFIED. Keys sort newest-first. Standard edition keeps 30 days
// (storage TTL); Advanced keeps entries until the app is uninstalled.
import { kvs, WhereConditions } from '@forge/kvs';
import { randomBytes } from 'crypto';
import { createHmac } from 'crypto';
import { canonicalJson } from '../engine/certificate';
import { getOrCreateSecretKey } from './vault';

export const AUDIT_KEY_NAME = 'belvoid_audit_key';
let auditKey = null;
export function _resetAuditKey() { auditKey = null; }
async function getAuditKey() {
  if (!auditKey) auditKey = await getOrCreateSecretKey(AUDIT_KEY_NAME);
  return auditKey;
}
const mac = (key, body) => createHmac('sha256', key).update(canonicalJson(body)).digest('hex');

const PREFIX = 'audit:v2:'; // v2 = microsecond keys (v1 entries from the first dev install are not listed)
const MAX_US = 9000000000000000; // microseconds; below 2^53 so the subtraction is exact

// Microsecond key order so two entries written in the same millisecond still sort
// newest-first (e.g. a redaction immediately followed by a reveal).
let lastUs = 0;
function nowMicros(nowMs) {
  const frac = Math.floor((performance.now() % 1) * 1000);
  let us = nowMs * 1000 + frac;
  if (us <= lastUs) us = lastUs + 1;
  lastUs = us;
  return us;
}

export const AUDIT_TYPES = ['redact', 'reveal', 'retention-purge', 'attachment-flag', 'config-change', 'error', 'monitor', 'comment-deleted', 'issue-deleted', 'privacy'];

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
  const record = { ...body, entryMac: mac(await getAuditKey(), body) };
  const key = `${PREFIX}${String(MAX_US - nowMicros(now)).padStart(16, '0')}:${randomBytes(4).toString('hex')}`;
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

// Privacy erasure: replaces an account id in every entry that names it and re-signs those
// entries with the audit key (the only sanctioned rewrite; it is itself logged by the caller).
export async function rewriteAuditActor(fromActor, toActor) {
  const key = await getAuditKey();
  let cursor;
  let changed = 0;
  do {
    let q = kvs.query().where('key', WhereConditions.beginsWith(PREFIX)).limit(100);
    if (cursor) q = q.cursor(cursor);
    const page = await q.getMany();
    for (const r of page.results) {
      if (!r.value || r.value.actor !== fromActor) continue;
      const next = { ...r.value, actor: toActor };
      delete next.entryMac;
      await kvs.set(r.key, { ...next, entryMac: mac(key, next) });
      changed += 1;
    }
    cursor = page.nextCursor;
  } while (cursor);
  return changed;
}

export function verifyEntryWithKey(key, record) {
  const { entryMac, ...body } = record || {};
  return typeof entryMac === 'string' && mac(key, body) === entryMac;
}

export async function verifyEntry(record) {
  return verifyEntryWithKey(await getAuditKey(), record);
}

// CSV with spreadsheet formula injection neutralised (=, +, -, @, tab, CR at cell start).
export function csvCell(v) {
  let s = v === null || v === undefined ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const COLUMNS = ['at', 'type', 'actor', 'issueKey', 'issueId', 'tokenId', 'counts', 'certificateSha256', 'detail', 'entryMac', 'integrity'];

export function toCsv(entries, key) {
  const rows = [COLUMNS.join(',')];
  for (const e of entries) {
    rows.push(COLUMNS.map((c) => csvCell(c === 'integrity' ? (key && verifyEntryWithKey(key, e) ? 'ok' : 'MODIFIED') : e[c])).join(','));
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
  return { csv: toCsv(entries, await getAuditKey()), rows: entries.length, truncated };
}
