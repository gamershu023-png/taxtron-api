// Per-issue redaction status shown in the issue panel (token list, last certificate).
import { kvs } from '@forge/kvs';

const MAX_TOKENS = 300;
const key = (issueId) => `issue:${String(issueId).replace(/\D/g, '')}`;

export async function getIssueState(issueId) {
  return (await kvs.get(key(issueId))) || { tokens: [], counts: {}, lastCertificate: null, purgedAt: null, flags: [] };
}

export async function recordRedaction(issueId, issueKey, findings, certificate, { vaulted = false } = {}) {
  const state = await getIssueState(issueId);
  state.issueKey = issueKey;
  for (const f of findings) {
    state.tokens.push({ tokenId: f.tokenId, category: f.category, field: f.field, at: certificate.at, vaulted });
    state.counts[f.category] = (state.counts[f.category] || 0) + 1;
  }
  state.tokens = state.tokens.slice(-MAX_TOKENS);
  state.lastCertificate = { sha256: certificate.certificateSha256, at: certificate.at, action: certificate.action, counts: certificate.counts };
  await kvs.set(key(issueId), state);
  return state;
}

export async function recordPurge(issueId, issueKey, certificate) {
  const state = await getIssueState(issueId);
  state.issueKey = issueKey;
  state.purgedAt = certificate.at;
  state.tokens = state.tokens.map((t) => ({ ...t, vaulted: false }));
  state.lastCertificate = { sha256: certificate.certificateSha256, at: certificate.at, action: certificate.action, counts: certificate.counts };
  await kvs.set(key(issueId), state);
}

// Remembers that an attachment was scanned (so the issue and attachment events never
// double-report it) and, when it held sensitive data, adds a flag for the panel.
export async function recordAttachmentFlag(issueId, issueKey, flag, attachmentId) {
  const state = await getIssueState(issueId);
  state.issueKey = issueKey;
  if (flag) state.flags = [...(state.flags || []), flag].slice(-50);
  if (attachmentId) state.scannedAttachments = [...(state.scannedAttachments || []), String(attachmentId)].slice(-300);
  await kvs.set(key(issueId), state);
}

// Monitor mode: remembers what WOULD have been redacted (categories and counts only,
// never the values) so the issue panel and admin can judge the rules before going live.
export async function recordMonitor(issueId, issueKey, counts) {
  const state = await getIssueState(issueId);
  state.issueKey = issueKey;
  const prev = state.monitor || { counts: {} };
  const merged = { ...prev.counts };
  for (const [c, n] of Object.entries(counts)) merged[c] = (merged[c] || 0) + n;
  state.monitor = { counts: merged, at: new Date().toISOString() };
  await kvs.set(key(issueId), state);
  return state;
}

// A comment was deleted in Jira: its tokens no longer point at any text, so drop them from
// the panel and return their ids (the caller destroys the vaulted originals).
export async function forgetField(issueId, field) {
  const state = await getIssueState(issueId);
  const gone = (state.tokens || []).filter((t) => t.field === field);
  if (!gone.length) return [];
  state.tokens = state.tokens.filter((t) => t.field !== field);
  for (const t of gone) state.counts[t.category] = Math.max(0, (state.counts[t.category] || 0) - 1);
  for (const c of Object.keys(state.counts)) if (!state.counts[c]) delete state.counts[c];
  await kvs.set(key(issueId), state);
  return gone;
}

// The issue was deleted in Jira: forget its panel state. Returns what it held.
export async function deleteIssueState(issueId) {
  const state = await kvs.get(key(issueId));
  if (state) await kvs.delete(key(issueId));
  return state || null;
}

export function usedTokenIds(state) {
  return new Set((state.tokens || []).map((t) => t.tokenId));
}

// Tenant-wide totals for the admin Overview tab (best effort, not used for billing).
export async function bumpStats(counts, field = 'redacted') {
  const stats = (await kvs.get('stats:v1')) || { redacted: {}, purgedIssues: 0, reveals: 0, flaggedAttachments: 0, since: new Date().toISOString() };
  if (counts && typeof counts === 'object') {
    stats[field] = stats[field] && typeof stats[field] === 'object' ? stats[field] : {};
    for (const [c, n] of Object.entries(counts)) stats[field][c] = (stats[field][c] || 0) + n;
  } else {
    stats[field] = (stats[field] || 0) + (typeof counts === 'number' ? counts : 1);
  }
  await kvs.set('stats:v1', stats);
  return stats;
}

export async function getStats() {
  return (await kvs.get('stats:v1')) || { redacted: {}, purgedIssues: 0, reveals: 0, flaggedAttachments: 0, since: null };
}
