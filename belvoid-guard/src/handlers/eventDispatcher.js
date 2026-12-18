// One trigger, many events: routes Jira issue / comment / attachment events.
// The manifest sets ignoreSelf: true, so our own redaction edits never re-trigger this.
import { jira, editIssueQuietly } from '../utils/jira';
import { currentTier, featuresFor } from '../utils/license';
import { getConfig, projectInScope, isMonitorMode } from '../storage/configStore';
import { appendAudit } from '../storage/auditLog';
import { enqueueRetry, dropRetries } from './retryQueue';
import { withIssueLock } from '../storage/issueLock';
import { recordAttachmentFlag, bumpStats, recordMonitor, forgetField, deleteIssueState } from '../storage/issueState';
import { discardOriginals, destroyIssueVault } from '../storage/vault';
import { createDetector } from '../engine/detector';
import { redactAdf } from '../engine/adfRedactor';
import { detectorConfigFor } from '../storage/configStore';
import {
  makeContext, redactIssueFields, vaultFindings, finishRedaction, getIssueState, discardVaulted, sameFields,
} from './redaction';

const ISSUE_FIELDS = ['summary', 'description', 'environment', 'project', 'attachment'];
const TEXT_FIELDS = ['summary', 'description', 'environment'];
const TEXT_ATTACHMENT = /^(text\/|application\/(json|xml|csv|x-yaml|yaml|x-sh|javascript|x-ndjson))/i;
export const MAX_ATTACHMENT_BYTES = 1024 * 1024;

function changelogItems(event) {
  return event.changelog && Array.isArray(event.changelog.items) ? event.changelog.items : null;
}

function touchesTextFields(event) {
  if (event.eventType !== 'avi:jira:updated:issue') return true;
  const items = changelogItems(event);
  if (!items) return true; // no changelog: be safe and scan
  return items.some((i) => TEXT_FIELDS.includes(i.fieldId || String(i.field || '').toLowerCase()));
}

// Attachment ids added in this event. Jira's attachment-created event carries no issue, so
// new attachments are picked up from the issue's changelog ("Attachment" item, `to` = id).
function addedAttachmentIds(event, issue) {
  if (event.eventType === 'avi:jira:created:issue') return ((issue.fields && issue.fields.attachment) || []).map((a) => String(a.id));
  const items = changelogItems(event) || [];
  return items.filter((i) => (i.fieldId || i.field || '').toLowerCase() === 'attachment' && i.to).map((i) => String(i.to));
}

function projectKeyOf(issue) {
  return issue.fields && issue.fields.project && issue.fields.project.key;
}

// Attachments cannot be edited through the API, so small text files are scanned and
// flagged for an admin (audit log + issue panel). Contents are never stored.
async function scanAttachment(issue, att, config, tier) {
  const id = String(att.id);
  const state = await getIssueState(issue.id);
  if ((state.scannedAttachments || []).includes(id)) return { skipped: 'already-scanned' };
  if (!TEXT_ATTACHMENT.test(att.mimeType || '') || !(att.size > 0) || att.size > MAX_ATTACHMENT_BYTES) return { skipped: 'not-scannable' };
  const text = await jira.getAttachmentText(id);
  const matches = createDetector(detectorConfigFor(config, projectKeyOf(issue)))(text);
  const counts = {};
  for (const m of matches) counts[m.category] = (counts[m.category] || 0) + 1;
  const fileName = String(att.filename || att.fileName || 'attachment').slice(0, 120);
  await recordAttachmentFlag(issue.id, issue.key, matches.length ? { attachmentId: id, fileName, counts, at: new Date().toISOString() } : null, id);
  if (!matches.length) return { flagged: false };
  await appendAudit({ type: 'attachment-flag', issueKey: issue.key, issueId: issue.id, counts, detail: `Attachment ${fileName} (${id}) contains sensitive data` }, { tier });
  await bumpStats(1, 'flaggedAttachments');
  return { flagged: true, counts };
}

function countByCategory(findings) {
  const counts = {};
  for (const f of findings) counts[f.category] = (counts[f.category] || 0) + 1;
  return counts;
}

// Monitor mode: log what would have been redacted, change nothing in Jira, vault nothing.
async function monitorOnly(issue, findings, where, tier) {
  const counts = countByCategory(findings);
  await recordMonitor(issue.id, issue.key, counts);
  await appendAudit({ type: 'monitor', issueKey: issue.key, issueId: issue.id, counts, detail: `Monitor mode: would redact in ${where}` }, { tier });
  await bumpStats(counts, 'monitored');
  return { monitored: findings.length };
}

async function redactTextFields(issue, config, tier) {
  if (!config.fields.summary && !config.fields.description) return { redacted: 0 };
  const state = await getIssueState(issue.id);
  const ctx = makeContext(config, projectKeyOf(issue), state, issue.fields);
  const { update, findings, redacted } = redactIssueFields(issue, ctx, config.fields);
  if (!findings.length) return { redacted: 0 };
  if (isMonitorMode(config)) return monitorOnly(issue, findings, Object.keys(update).join(', '), tier);
  const vault = featuresFor(tier).vault && config.vaultEnabled;
  const vaulted = await vaultFindings(issue.id, findings, { vault });
  const fresh = await jira.getIssue(issue.id, TEXT_FIELDS);
  if (!sameFields(issue, fresh, Object.keys(update))) {
    await discardVaulted(issue.id, findings, vaulted);
    return { skipped: 'changed-during-scan' };
  }
  await editIssueQuietly(issue.id, { fields: update });
  const cert = await finishRedaction({ issue, findings, redacted, action: 'redact', vaulted, tier });
  return { redacted: findings.length, certificate: cert.certificateSha256 };
}

async function handleIssue(event, config, tier) {
  const issueId = event.issue && event.issue.id;
  if (!issueId) return { skipped: 'no-issue' };
  const textChanged = touchesTextFields(event);
  const items = changelogItems(event);
  const mayHaveAttachment = config.fields.attachments && (event.eventType === 'avi:jira:created:issue' || !items || items.some((i) => (i.fieldId || i.field || '').toLowerCase() === 'attachment'));
  if (!textChanged && !mayHaveAttachment) return { skipped: 'no-text-change' };
  const issue = await jira.getIssue(issueId, ISSUE_FIELDS);
  if (!projectInScope(config, projectKeyOf(issue))) return { skipped: 'project-out-of-scope' };

  const result = textChanged ? await redactTextFields(issue, config, tier) : { redacted: 0 };
  if (mayHaveAttachment) {
    const wanted = new Set(addedAttachmentIds(event, issue));
    const flagged = [];
    for (const att of (issue.fields.attachment || []).filter((a) => wanted.has(String(a.id)))) {
      const r = await scanAttachment(issue, att, config, tier);
      if (r.flagged) flagged.push(String(att.id));
    }
    if (flagged.length) result.flaggedAttachments = flagged;
  }
  return result;
}

async function handleComment(event, config, tier) {
  if (!config.fields.comments) return { skipped: 'fields-off' };
  const issueId = event.issue && event.issue.id;
  const commentId = event.comment && event.comment.id;
  if (!issueId || !commentId) return { skipped: 'no-comment' };
  const issue = await jira.getIssue(issueId, ['project']);
  if (!projectInScope(config, projectKeyOf(issue))) return { skipped: 'project-out-of-scope' };
  const comment = await jira.getComment(issue.id, commentId);
  if (!comment || !comment.body || typeof comment.body !== 'object') return { skipped: 'no-adf-body' };
  const state = await getIssueState(issue.id);
  const ctx = makeContext(config, projectKeyOf(issue), state, comment.body);
  const field = `comment:${comment.id}`;
  const r = redactAdf(comment.body, ctx.detect, ctx.nextTokenId, field);
  if (!r.changed) return { redacted: 0 };
  if (isMonitorMode(config)) return monitorOnly(issue, r.findings, 'a comment', tier);
  const vault = featuresFor(tier).vault && config.vaultEnabled;
  const vaulted = await vaultFindings(issue.id, r.findings, { vault });
  const fresh = await jira.getComment(issue.id, comment.id);
  if (!fresh || JSON.stringify(fresh.body) !== JSON.stringify(comment.body)) {
    await discardVaulted(issue.id, r.findings, vaulted);
    return { skipped: 'changed-during-scan' };
  }
  const body = { body: r.doc };
  if (comment.visibility) body.visibility = comment.visibility;
  await jira.updateComment(issue.id, comment.id, body);
  const cert = await finishRedaction({ issue, findings: r.findings, redacted: { [field]: r.doc }, action: 'redact', vaulted, tier });
  return { redacted: r.findings.length, certificate: cert.certificateSha256 };
}

// Forge's attachment-created payload documents no issue, so this only acts when the
// attachment object does carry an issue id; otherwise the issue-updated event covers it.
async function handleAttachment(event, config, tier) {
  if (!config.fields.attachments) return { skipped: 'fields-off' };
  const att = event.attachment || {};
  const issueId = (event.issue && event.issue.id) || att.issueId;
  if (!att.id || !issueId) return { skipped: 'no-issue-id' };
  const issue = await jira.getIssue(issueId, ['project', 'attachment']);
  if (!projectInScope(config, projectKeyOf(issue))) return { skipped: 'project-out-of-scope' };
  const meta = (issue.fields.attachment || []).find((a) => String(a.id) === String(att.id)) || att;
  return scanAttachment(issue, meta, config, tier);
}

// A deleted comment takes its text with it, so its tokens and vaulted originals go too.
// Runs on every edition: removing stored originals only ever reduces what is kept.
async function handleCommentDeleted(event, config, tier) {
  const issueId = event.issue && event.issue.id;
  const commentId = event.comment && event.comment.id;
  if (!issueId || !commentId) return { skipped: 'no-comment' };
  const gone = await forgetField(issueId, `comment:${commentId}`);
  if (!gone.length) return { removed: 0 };
  await discardOriginals(issueId, gone.map((t) => t.tokenId));
  const counts = {};
  for (const t of gone) counts[t.category] = (counts[t.category] || 0) + 1;
  await appendAudit({ type: 'comment-deleted', issueKey: event.issue.key, issueId, counts, detail: `Comment ${commentId} deleted in Jira: ${gone.length} token(s) and their vaulted originals removed` }, { tier });
  return { removed: gone.length };
}

// A deleted issue takes its text with it: destroy its vaulted originals, panel state and
// queued retries. The audit log keeps the entries already written (counts only, no values).
async function handleIssueDeleted(event, config, tier) {
  const issueId = event.issue && event.issue.id;
  if (!issueId) return { skipped: 'no-issue' };
  const removed = await destroyIssueVault(issueId);
  const state = await deleteIssueState(issueId);
  await dropRetries(issueId);
  if (!removed && !state) return { removed: 0 };
  await appendAudit({ type: 'issue-deleted', issueKey: (event.issue && event.issue.key) || (state && state.issueKey), issueId, detail: `Issue deleted in Jira: ${removed} vaulted original(s) and the panel state removed` }, { tier });
  return { removed };
}

const ROUTES = {
  'avi:jira:created:issue': handleIssue,
  'avi:jira:updated:issue': handleIssue,
  'avi:jira:commented:issue': handleComment,
  'avi:jira:created:attachment': handleAttachment,
  'avi:jira:deleted:comment': handleCommentDeleted,
  'avi:jira:deleted:issue': handleIssueDeleted,
};
const ALWAYS_ALLOWED = new Set(['avi:jira:deleted:comment', 'avi:jira:deleted:issue']);

export async function eventDispatcher(event) {
  const route = ROUTES[event && event.eventType];
  if (!route) return { skipped: 'unknown-event' };
  const tier = currentTier();
  if (!featuresFor(tier).realtimeRedaction && !ALWAYS_ALLOWED.has(event.eventType)) return { skipped: 'unlicensed' };
  const config = await getConfig();
  try {
    const issueId = (event.issue && event.issue.id) || (event.attachment && event.attachment.issueId);
    // One run per issue at a time; a second event waits, then scans the already redacted text.
    return issueId ? await withIssueLock(issueId, () => route(event, config, tier)) : await route(event, config, tier);
  } catch (e) {
    // Log the failure without any content (the message never includes issue text), and
    // queue the issue so the daily job scans it again.
    const issue = event.issue || {};
    const issueId = issue.id || (event.attachment && event.attachment.issueId);
    const commentId = event.eventType === 'avi:jira:commented:issue' && event.comment ? event.comment.id : null;
    await enqueueRetry({ issueId, issueKey: issue.key, commentId, reason: `${e.status || ''} ${e.message}` }).catch(() => {});
    await appendAudit({ type: 'error', issueKey: issue.key, issueId, detail: `${event.eventType}: ${e.status || ''} ${e.message} (queued for retry)` }, { tier }).catch(() => {});
    console.error('Belvoid Guard event failed', event.eventType, e.status || '', e.message);
    return { error: e.message, queued: !!issueId };
  }
}

// Re-runs a queued item with the full scan of a newly created issue (all text fields and
// attachments) or of the one comment. Throws on failure so the queue keeps it.
export async function retryItem(item, config, tier) {
  const r = await withIssueLock(item.issueId, () => (item.commentId
    ? handleComment({ eventType: 'avi:jira:commented:issue', issue: { id: item.issueId, key: item.issueKey }, comment: { id: item.commentId } }, config, tier)
    : handleIssue({ eventType: 'avi:jira:created:issue', issue: { id: item.issueId, key: item.issueKey } }, config, tier)));
  if (r && r.skipped === 'changed-during-scan') throw new Error('Issue changed during scan');
  return r;
}
