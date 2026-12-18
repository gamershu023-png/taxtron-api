// One trigger, many events: routes Jira issue / comment / attachment events.
// The manifest sets ignoreSelf: true, so our own redaction edits never re-trigger this.
import { jira, editIssueQuietly } from '../utils/jira';
import { currentTier, featuresFor } from '../utils/license';
import { getConfig, projectInScope } from '../storage/configStore';
import { appendAudit } from '../storage/auditLog';
import { recordAttachmentFlag, bumpStats } from '../storage/issueState';
import { createDetector } from '../engine/detector';
import { redactAdf } from '../engine/adfRedactor';
import { detectorConfigFor } from '../storage/configStore';
import {
  makeContext, redactIssueFields, vaultFindings, finishRedaction, getIssueState,
} from './redaction';

const ISSUE_FIELDS = ['summary', 'description', 'project'];
const TEXT_ATTACHMENT = /^(text\/|application\/(json|xml|csv|x-yaml|yaml|x-sh|javascript|x-ndjson))/i;
export const MAX_ATTACHMENT_BYTES = 1024 * 1024;

function touchesTextFields(event) {
  const items = event.changelog && Array.isArray(event.changelog.items) ? event.changelog.items : null;
  if (!items) return true; // no changelog: be safe and scan
  return items.some((i) => ['summary', 'description'].includes(i.fieldId || i.field));
}

async function handleIssue(event, config, tier) {
  if (!config.fields.summary && !config.fields.description) return { skipped: 'fields-off' };
  if (event.eventType === 'avi:jira:updated:issue' && !touchesTextFields(event)) return { skipped: 'no-text-change' };
  const issueId = event.issue && event.issue.id;
  if (!issueId) return { skipped: 'no-issue' };
  const issue = await jira.getIssue(issueId, ISSUE_FIELDS);
  const projectKey = issue.fields && issue.fields.project && issue.fields.project.key;
  if (!projectInScope(config, projectKey)) return { skipped: 'project-out-of-scope' };
  const state = await getIssueState(issue.id);
  const ctx = makeContext(config, projectKey, state, issue.fields);
  const { update, findings, redacted } = redactIssueFields(issue, ctx, config.fields);
  if (!findings.length) return { redacted: 0 };
  const vault = featuresFor(tier).vault && config.vaultEnabled;
  const vaulted = await vaultFindings(issue.id, findings, { vault });
  await editIssueQuietly(issue.id, { fields: update });
  const cert = await finishRedaction({ issue, findings, redacted, action: 'redact', vaulted, tier });
  return { redacted: findings.length, certificate: cert.certificateSha256 };
}

async function handleComment(event, config, tier) {
  if (!config.fields.comments) return { skipped: 'fields-off' };
  const issueId = event.issue && event.issue.id;
  const commentId = event.comment && event.comment.id;
  if (!issueId || !commentId) return { skipped: 'no-comment' };
  const issue = await jira.getIssue(issueId, ['project']);
  const projectKey = issue.fields && issue.fields.project && issue.fields.project.key;
  if (!projectInScope(config, projectKey)) return { skipped: 'project-out-of-scope' };
  const comment = await jira.getComment(issue.id, commentId);
  if (!comment || !comment.body || typeof comment.body !== 'object') return { skipped: 'no-adf-body' };
  const state = await getIssueState(issue.id);
  const ctx = makeContext(config, projectKey, state, comment.body);
  const field = `comment:${comment.id}`;
  const r = redactAdf(comment.body, ctx.detect, ctx.nextTokenId, field);
  if (!r.changed) return { redacted: 0 };
  const vault = featuresFor(tier).vault && config.vaultEnabled;
  const vaulted = await vaultFindings(issue.id, r.findings, { vault });
  const body = { body: r.doc };
  if (comment.visibility) body.visibility = comment.visibility;
  await jira.updateComment(issue.id, comment.id, body);
  const cert = await finishRedaction({ issue, findings: r.findings, redacted: { [field]: r.doc }, action: 'redact', vaulted, tier });
  return { redacted: r.findings.length, certificate: cert.certificateSha256 };
}

// Attachments cannot be edited through the API, so small text files are scanned and
// flagged for an admin (audit log + issue panel). Contents are never stored.
async function handleAttachment(event, config, tier) {
  if (!config.fields.attachments) return { skipped: 'fields-off' };
  const att = event.attachment || {};
  const issueId = event.issue && event.issue.id ? event.issue.id : att.issueId;
  if (!att.id || !issueId) return { skipped: 'no-attachment' };
  if (!TEXT_ATTACHMENT.test(att.mimeType || '') || !(att.size > 0) || att.size > MAX_ATTACHMENT_BYTES) return { skipped: 'not-scannable' };
  const issue = await jira.getIssue(issueId, ['project']);
  const projectKey = issue.fields && issue.fields.project && issue.fields.project.key;
  if (!projectInScope(config, projectKey)) return { skipped: 'project-out-of-scope' };
  const text = await jira.getAttachmentText(att.id);
  const matches = createDetector(detectorConfigFor(config, projectKey))(text);
  if (!matches.length) return { flagged: false };
  const counts = {};
  for (const m of matches) counts[m.category] = (counts[m.category] || 0) + 1;
  const fileName = String(att.fileName || att.filename || 'attachment').slice(0, 120);
  await recordAttachmentFlag(issue.id, issue.key, { attachmentId: String(att.id), fileName, counts, at: new Date().toISOString() });
  await appendAudit({ type: 'attachment-flag', issueKey: issue.key, issueId: issue.id, counts, detail: `Attachment ${fileName} (${att.id}) contains sensitive data` }, { tier });
  await bumpStats(1, 'flaggedAttachments');
  return { flagged: true, counts };
}

const ROUTES = {
  'avi:jira:created:issue': handleIssue,
  'avi:jira:updated:issue': handleIssue,
  'avi:jira:commented:issue': handleComment,
  'avi:jira:created:attachment': handleAttachment,
};

export async function eventDispatcher(event) {
  const route = ROUTES[event && event.eventType];
  if (!route) return { skipped: 'unknown-event' };
  const tier = currentTier();
  if (!featuresFor(tier).realtimeRedaction) return { skipped: 'unlicensed' };
  const config = await getConfig();
  try {
    return await route(event, config, tier);
  } catch (e) {
    // Log the failure without any content (the message never includes issue text).
    const issue = event.issue || {};
    await appendAudit({ type: 'error', issueKey: issue.key, issueId: issue.id, detail: `${event.eventType}: ${e.status || ''} ${e.message}` }, { tier }).catch(() => {});
    console.error('Belvoid Guard event failed', event.eventType, e.status || '', e.message);
    return { error: e.message };
  }
}
