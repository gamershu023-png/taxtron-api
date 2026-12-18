// Daily JQL retention "voiding" (Advanced edition).
// For each enabled policy: search matching issues 50 at a time, permanently redact the
// chosen fields and comments (no vault copy), delete attachments if asked, destroy any
// vaulted originals, add the belvoid-purged label, and log a SHA-256 certificate.
// Idempotent: purged issues are excluded by label in JQL and by a storage marker (for
// projects whose screens refuse the label), so re-runs never touch an issue twice.
import { kvs } from '@forge/kvs';
import { getAppContext } from '@forge/api';
import { jira, editIssueQuietly, JiraError } from '../utils/jira';
import { currentTier, featuresFor } from '../utils/license';
import { getConfig, PURGE_LABEL } from '../storage/configStore';
import { appendAudit } from '../storage/auditLog';
import { destroyIssueVault } from '../storage/vault';
import { recordPurge, bumpStats, getIssueState } from '../storage/issueState';
import { redactAdf } from '../engine/adfRedactor';
import { buildCertificate } from '../engine/certificate';
import { makeContext, redactIssueFields } from './redaction';

export const BATCH_SIZE = 50;
const SAFETY_MS = 60000; // stop starting new issues with < 60 s left of the 600 s budget
const purgedKey = (issueId) => `purged:${issueId}`;

export function policyJql(policy) {
  return `(${policy.jql}) AND (labels IS EMPTY OR labels NOT IN ("${PURGE_LABEL}")) ORDER BY created ASC`;
}

function remainingMs() {
  try {
    const ctx = getAppContext();
    return ctx && ctx.invocationRemainingTimeInMillis ? ctx.invocationRemainingTimeInMillis() : 600000;
  } catch {
    return 600000;
  }
}

async function scrubComments(issue, ctx) {
  const findings = [];
  const redacted = {};
  let startAt = 0;
  for (let page = 0; page < 50; page += 1) {
    const res = await jira.listComments(issue.id, startAt);
    const comments = (res && res.comments) || [];
    for (const c of comments) {
      if (!c.body || typeof c.body !== 'object') continue;
      const field = `comment:${c.id}`;
      const r = redactAdf(c.body, ctx.detect, ctx.nextTokenId, field);
      if (!r.changed) continue;
      const body = { body: r.doc };
      if (c.visibility) body.visibility = c.visibility;
      await jira.updateComment(issue.id, c.id, body);
      findings.push(...r.findings);
      redacted[field] = r.doc;
    }
    startAt += comments.length;
    if (!comments.length || startAt >= (res.total || 0)) break;
  }
  return { findings, redacted };
}

export async function purgeIssue(issue, policy, config, tier) {
  if (await kvs.get(purgedKey(issue.id))) return { skipped: 'already-purged' };
  const projectKey = issue.fields && issue.fields.project && issue.fields.project.key;
  const state = await getIssueState(issue.id);
  const ctx = makeContext(config, projectKey, state, issue.fields);

  const { update, findings, redacted } = redactIssueFields(issue, ctx, { summary: policy.scrubSummary, description: policy.scrubDescription });
  const all = [...findings];
  const fieldUpdate = Object.keys(update).length ? { fields: update } : {};
  let labelled = true;
  try {
    await editIssueQuietly(issue.id, { ...fieldUpdate, update: { labels: [{ add: PURGE_LABEL }] } });
  } catch (e) {
    // Some JSM screens hide Labels; retry without the label so the redaction still lands.
    if (!(e instanceof JiraError) || e.status !== 400) throw e;
    labelled = false;
    if (fieldUpdate.fields) await editIssueQuietly(issue.id, fieldUpdate);
  }

  if (policy.scrubComments) {
    const c = await scrubComments(issue, ctx);
    all.push(...c.findings);
    Object.assign(redacted, c.redacted);
  }

  let attachmentsDeleted = 0;
  if (policy.deleteAttachments) {
    for (const a of (issue.fields && issue.fields.attachment) || []) {
      await jira.deleteAttachment(a.id);
      attachmentsDeleted += 1;
    }
  }

  const vaultDestroyed = await destroyIssueVault(issue.id);
  const cert = buildCertificate({ issueKey: issue.key, issueId: issue.id, action: 'retention-purge', findings: all, redacted, actor: `policy:${policy.id}` });
  await kvs.set(purgedKey(issue.id), { at: cert.at, policyId: policy.id, certificateSha256: cert.certificateSha256 });
  await recordPurge(issue.id, issue.key, cert);
  await appendAudit({
    type: 'retention-purge',
    actor: `policy:${policy.id}`,
    issueKey: issue.key,
    issueId: issue.id,
    counts: { ...cert.counts, attachmentsDeleted, vaultDestroyed },
    certificateSha256: cert.certificateSha256,
    detail: labelled ? null : 'Label could not be added (field not on edit screen); storage marker used instead',
  }, { tier });
  await bumpStats(1, 'purgedIssues');
  return { purged: true, findings: all.length, attachmentsDeleted, vaultDestroyed, labelled };
}

export async function runPolicy(policy, config, tier, { maxIssues = 2000, timeLeft = remainingMs } = {}) {
  const summary = { policyId: policy.id, processed: 0, purged: 0, skipped: 0, errors: 0, stoppedEarly: false };
  let nextPageToken;
  do {
    if (timeLeft() < SAFETY_MS || summary.processed >= maxIssues) { summary.stoppedEarly = true; break; }
    const body = {
      jql: policyJql(policy),
      maxResults: BATCH_SIZE,
      fields: ['summary', 'description', 'attachment', 'labels', 'project'],
    };
    if (nextPageToken) body.nextPageToken = nextPageToken;
    const page = await jira.searchJql(body);
    for (const issue of (page && page.issues) || []) {
      if (timeLeft() < SAFETY_MS) { summary.stoppedEarly = true; break; }
      summary.processed += 1;
      try {
        const r = await purgeIssue(issue, policy, config, tier);
        if (r.purged) summary.purged += 1; else summary.skipped += 1;
      } catch (e) {
        summary.errors += 1;
        await appendAudit({ type: 'error', actor: `policy:${policy.id}`, issueKey: issue.key, issueId: issue.id, detail: `retention: ${e.status || ''} ${e.message}` }, { tier }).catch(() => {});
      }
    }
    if (summary.stoppedEarly) break;
    nextPageToken = page && !page.isLast ? page.nextPageToken : undefined;
  } while (nextPageToken);
  return summary;
}

export async function retentionJob(_event, options = {}) {
  const tier = currentTier();
  if (!featuresFor(tier).retention) return { skipped: 'edition' };
  const config = await getConfig();
  const results = [];
  for (const policy of config.retentionPolicies.filter((p) => p.enabled)) {
    try {
      results.push(await runPolicy(policy, config, tier, options));
    } catch (e) {
      results.push({ policyId: policy.id, error: e.message });
      await appendAudit({ type: 'error', actor: `policy:${policy.id}`, detail: `retention search: ${e.status || ''} ${e.message}` }, { tier }).catch(() => {});
    }
  }
  return { results };
}
