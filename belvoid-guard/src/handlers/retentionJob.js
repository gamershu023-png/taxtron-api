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
import { processRetries } from './retryQueue';
import { retryItem } from './eventDispatcher';
import { withIssueLock } from '../storage/issueLock';
import { reportPersonalData } from '../storage/personalData';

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
  // Order matters: scrub everything first and add the belvoid-purged label LAST. The label
  // takes the issue out of the policy's JQL, so if it were added first and a later step
  // failed, the issue would never be picked up again and would stay half-purged.
  if (Object.keys(update).length) await editIssueQuietly(issue.id, { fields: update });

  if (policy.scrubComments) {
    const c = await scrubComments(issue, ctx);
    all.push(...c.findings);
    Object.assign(redacted, c.redacted);
  }

  let attachmentsDeleted = 0;
  if (policy.deleteAttachments) {
    for (const a of (issue.fields && issue.fields.attachment) || []) {
      try {
        await jira.deleteAttachment(a.id);
      } catch (e) {
        if (!(e instanceof JiraError) || e.status !== 404) throw e; // already gone is fine
      }
      attachmentsDeleted += 1;
    }
  }

  const vaultDestroyed = await destroyIssueVault(issue.id);

  let labelled = true;
  try {
    await editIssueQuietly(issue.id, { update: { labels: [{ add: PURGE_LABEL }] } });
  } catch (e) {
    // Some JSM screens hide Labels; the storage marker below still makes re-runs skip it.
    if (!(e instanceof JiraError) || e.status !== 400) throw e;
    labelled = false;
  }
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
        const r = await withIssueLock(issue.id, () => purgeIssue(issue, policy, config, tier));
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

// Daily job: first re-scan anything a failed event left unmasked (all paid editions),
// then run retention policies (Advanced).
export async function retentionJob(_event, options = {}) {
  const tier = currentTier();
  if (!featuresFor(tier).realtimeRedaction) return { skipped: 'unlicensed' };
  const config = await getConfig();
  const timeLeft = options.timeLeft || remainingMs;
  // Atlassian user privacy: report stored account ids weekly, erase closed accounts.
  let privacyReport;
  try {
    privacyReport = await reportPersonalData(options.privacy || {});
    if (privacyReport.closed) await appendAudit({ type: 'privacy', detail: `Erased ${privacyReport.closed} closed Atlassian account(s) from the audit log and settings` }, { tier });
  } catch (e) {
    privacyReport = { error: e.message || String(e.status || 'failed') };
    await appendAudit({ type: 'error', detail: `privacy report: ${privacyReport.error}` }, { tier }).catch(() => {});
  }
  const retries = await processRetries((item) => retryItem(item, config, tier), { timeLeft, safetyMs: SAFETY_MS });
  if (retries.retried) {
    await appendAudit({ type: 'redact', actor: 'retry-queue', counts: retries, detail: 'Daily re-scan of items whose real-time redaction failed' }, { tier }).catch(() => {});
  }
  if (!featuresFor(tier).retention) return { retries, privacy: privacyReport, skipped: 'edition' };
  const results = [];
  for (const policy of config.retentionPolicies.filter((p) => p.enabled)) {
    try {
      results.push(await runPolicy(policy, config, tier, options));
    } catch (e) {
      results.push({ policyId: policy.id, error: e.message });
      await appendAudit({ type: 'error', actor: `policy:${policy.id}`, detail: `retention search: ${e.status || ''} ${e.message}` }, { tier }).catch(() => {});
    }
  }
  return { retries, privacy: privacyReport, results };
}
