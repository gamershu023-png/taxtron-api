// Shared redaction steps used by the real-time trigger and the retention job.
import { createDetector } from '../engine/detector';
import { redactAdf, redactText, createTokenFactory, collectTokens } from '../engine/adfRedactor';
import { buildCertificate } from '../engine/certificate';
import { detectorConfigFor } from '../storage/configStore';
import { storeOriginal } from '../storage/vault';
import { appendAudit } from '../storage/auditLog';
import { getIssueState, recordRedaction, usedTokenIds, bumpStats } from '../storage/issueState';

export function makeContext(config, projectKey, existingState, issueContent) {
  const detect = createDetector(detectorConfigFor(config, projectKey));
  const used = usedTokenIds(existingState || {});
  for (const t of collectTokens(issueContent || '')) used.add(t.tokenId);
  return { detect, nextTokenId: createTokenFactory(used) };
}

// Redacts summary (plain text) and description (ADF) of one issue object as returned by
// GET /issue?fields=summary,description. Returns { update, findings, redacted }.
export function redactIssueFields(issue, ctx, { summary = true, description = true } = {}) {
  const findings = [];
  const update = {};
  const redacted = {};
  const fields = issue.fields || {};
  if (summary && typeof fields.summary === 'string') {
    const r = redactText(fields.summary, ctx.detect, ctx.nextTokenId, 'summary');
    if (r.findings.length) {
      update.summary = r.text.slice(0, 255);
      redacted.summary = update.summary;
      findings.push(...r.findings);
    }
  }
  if (description && fields.description && typeof fields.description === 'object') {
    const r = redactAdf(fields.description, ctx.detect, ctx.nextTokenId, 'description');
    if (r.changed) {
      update.description = r.doc;
      redacted.description = r.doc;
      findings.push(...r.findings);
    }
  }
  return { update, findings, redacted };
}

// Vaults originals (Advanced only), then records certificate, audit entry and panel state.
// Originals are vaulted BEFORE the caller writes redacted content back to Jira, so a vault
// failure never destroys data silently.
export async function vaultFindings(issueId, findings, { vault }) {
  if (!vault) return false;
  for (const f of findings) await storeOriginal(issueId, f);
  return true;
}

export async function finishRedaction({ issue, findings, redacted, action, vaulted, tier, actor = 'app' }) {
  const cert = buildCertificate({ issueKey: issue.key, issueId: issue.id, action, findings, redacted, actor });
  await recordRedaction(issue.id, issue.key, findings, cert, { vaulted });
  await appendAudit({ type: action, actor, issueKey: issue.key, issueId: issue.id, counts: cert.counts, certificateSha256: cert.certificateSha256 }, { tier });
  await bumpStats(cert.counts);
  return cert;
}

export { getIssueState };
