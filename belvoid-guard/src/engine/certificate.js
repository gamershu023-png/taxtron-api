// SHA-256 redaction certificate. Proves what was redacted, when, and what the content
// looked like afterwards, without containing or hashing the sensitive values themselves
// (a plain hash of a card number or SSN can be brute-forced, so originals never go in).
import { createHash } from 'crypto';

export function sha256Hex(input) {
  return createHash('sha256').update(typeof input === 'string' ? input : canonicalJson(input)).digest('hex');
}

// Deterministic JSON: object keys sorted at every level.
export function canonicalJson(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value === undefined ? null : value);
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`;
  const keys = Object.keys(value).filter((k) => value[k] !== undefined).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(',')}}`;
}

// findings: [{ tokenId, category, field }] (any `original` is ignored)
// redacted: { description?: adf, summary?: string, comments?: {id: adf} } after redaction
export function buildCertificate({ issueKey, issueId, action, findings, redacted, actor = 'app', at = new Date().toISOString(), appVersion = '1' }) {
  const counts = {};
  for (const f of findings) counts[f.category] = (counts[f.category] || 0) + 1;
  const payload = {
    schema: 'belvoid-guard/redaction-certificate@1',
    issueKey,
    issueId: String(issueId),
    action, // 'redact' | 'retention-purge' | 'attachment-flag'
    actor,
    at,
    appVersion,
    counts,
    tokens: findings.map((f) => ({ tokenId: f.tokenId, category: f.category, field: f.field })),
    contentSha256: sha256Hex(redacted || {}),
  };
  return { ...payload, certificateSha256: sha256Hex(payload) };
}

export function verifyCertificate(cert) {
  const { certificateSha256, ...payload } = cert;
  return sha256Hex(payload) === certificateSha256;
}
