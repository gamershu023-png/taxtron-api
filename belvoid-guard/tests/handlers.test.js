import { kvs } from '@forge/kvs';
import * as forgeApi from '@forge/api';
import { eventDispatcher } from '../src/handlers/eventDispatcher';
import { retentionJob, runPolicy, policyJql, BATCH_SIZE } from '../src/handlers/retentionJob';
import { resolvers } from '../src/handlers/adminResolvers';
import { saveConfig, getConfig, PURGE_LABEL } from '../src/storage/configStore';
import { listAudit } from '../src/storage/auditLog';
import { _resetKeyCache } from '../src/storage/vault';
import { adfToText } from '../src/engine/adfRedactor';
const { FIXTURES } = require('./helpers');
const { createFakeJira, addIssue } = require('./jiraFake');

const doc = (text) => ({ type: 'doc', version: 1, content: [{ type: 'paragraph', content: [{ type: 'text', text }] }] });
let jira;

beforeEach(() => {
  kvs.__reset();
  _resetKeyCache();
  forgeApi.__calls.length = 0;
  forgeApi.__setAppContext({ environmentType: 'PRODUCTION', license: { isActive: true, capabilitySet: 'capabilityadvanced' } });
  jira = createFakeJira();
});

const adminReq = (payload, extra = {}) => ({ payload, context: { accountId: 'admin-1', ...extra } });
const panelReq = (payload, accountId = 'admin-1') => ({ payload, context: { accountId, extension: { issue: { id: '10001', key: 'SUP-1' } } } });

describe('real-time redaction', () => {
  test('created issue: summary + description redacted, originals vaulted, certificate logged', async () => {
    addIssue(jira, { id: 10001, key: 'SUP-1', summary: `Refund card ${FIXTURES.visa}`, description: doc(`My SSN is ${FIXTURES.ssn}, mail ${FIXTURES.email}`) });
    const r = await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001', key: 'SUP-1' } });
    expect(r.redacted).toBe(3);
    const issue = jira.issues.get('10001');
    expect(issue.fields.summary).toMatch(/^Refund card \[REDACTED:CARD:BV-[0-9A-Z]{4}\]$/);
    expect(adfToText(issue.fields.description)).not.toContain(FIXTURES.ssn);
    expect(adfToText(issue.fields.description)).not.toContain(FIXTURES.email);
    expect(forgeApi.__calls.find((c) => c.method === 'PUT').path).toContain('notifyUsers=false');
    const vaultKeys = [...kvs.__store.keys()].filter((k) => k.startsWith('vault:10001:'));
    expect(vaultKeys).toHaveLength(3);
    const { entries } = await listAudit();
    expect(entries[0]).toMatchObject({ type: 'redact', issueKey: 'SUP-1', counts: { CARD: 1, GOVID: 1, EMAIL: 1 } });
    expect(entries[0].certificateSha256).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify([...kvs.__store.values()])).not.toContain(FIXTURES.ssn);
  });

  test('re-running on the redacted issue changes nothing (no loop)', async () => {
    addIssue(jira, { id: 10001, key: 'SUP-1', description: doc(FIXTURES.email) });
    await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001' } });
    const edits = jira.edits.length;
    const r = await eventDispatcher({ eventType: 'avi:jira:updated:issue', issue: { id: '10001' } });
    expect(r).toEqual({ redacted: 0 });
    expect(jira.edits.length).toBe(edits);
  });

  test('updates that do not touch text fields are skipped without a Jira call', async () => {
    const r = await eventDispatcher({ eventType: 'avi:jira:updated:issue', issue: { id: '10001' }, changelog: { items: [{ fieldId: 'status' }] } });
    expect(r).toEqual({ skipped: 'no-text-change' });
    expect(forgeApi.__calls).toHaveLength(0);
  });

  test('Standard edition redacts but keeps no vault copy', async () => {
    forgeApi.__setAppContext({ environmentType: 'PRODUCTION', license: { isActive: true, capabilitySet: 'capabilitystandard' } });
    addIssue(jira, { id: 10001, key: 'SUP-1', description: doc(FIXTURES.aws) });
    await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001' } });
    expect([...kvs.__store.keys()].some((k) => k.startsWith('vault:'))).toBe(false);
    expect(kvs.__secrets.has('belvoid_master_key')).toBe(false); // vault key never created
    expect([...kvs.__ttls.keys()].every((k) => k.startsWith('audit:'))).toBe(true);
  });

  test('unlicensed production site does nothing', async () => {
    forgeApi.__setAppContext({ environmentType: 'PRODUCTION', license: { isActive: false } });
    addIssue(jira, { id: 10001, key: 'SUP-1', description: doc(FIXTURES.aws) });
    expect(await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001' } })).toEqual({ skipped: 'unlicensed' });
    expect(forgeApi.__calls).toHaveLength(0);
  });

  test('project scope and per-project overrides', async () => {
    await saveConfig({ projects: { mode: 'exclude', keys: ['HR'] }, projectOverrides: { OPS: { EMAIL: false } } });
    addIssue(jira, { id: 1, key: 'HR-1', project: 'HR', description: doc(FIXTURES.email) });
    addIssue(jira, { id: 2, key: 'OPS-1', project: 'OPS', description: doc(`${FIXTURES.email} ${FIXTURES.github}`) });
    expect(await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '1' } })).toEqual({ skipped: 'project-out-of-scope' });
    const r = await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '2' } });
    expect(r.redacted).toBe(1);
    expect(adfToText(jira.issues.get('2').fields.description)).toContain(FIXTURES.email);
  });

  test('comment redaction keeps JSM visibility', async () => {
    addIssue(jira, { id: 10001, key: 'SUP-1' });
    jira.comments.set('10001/500', { id: '500', body: doc(`token ${FIXTURES.stripe}`), visibility: { type: 'role', value: 'Service Desk Team' } });
    const r = await eventDispatcher({ eventType: 'avi:jira:commented:issue', issue: { id: '10001' }, comment: { id: '500' } });
    expect(r.redacted).toBe(1);
    const c = jira.comments.get('10001/500');
    expect(adfToText(c.body)).toMatch(/token \[REDACTED:SECRET:BV-/);
    expect(c.visibility).toEqual({ type: 'role', value: 'Service Desk Team' });
  });

  test('attachment added (issue-updated changelog) is scanned once and flagged; binary skipped', async () => {
    const issue = addIssue(jira, { id: 10001, key: 'SUP-1' });
    issue.fields.attachment = [
      { id: '77', filename: 'export.csv', mimeType: 'text/csv', size: 40 },
      { id: '78', filename: 'photo.png', mimeType: 'image/png', size: 4000 },
    ];
    jira.attachments.set('77', `name,card\nPriya,${FIXTURES.visaPlain}\n`);
    const ev = { eventType: 'avi:jira:updated:issue', issue: { id: '10001' }, changelog: { items: [{ fieldId: 'attachment', field: 'Attachment', to: '77' }, { fieldId: 'attachment', to: '78' }] } };
    const r = await eventDispatcher(ev);
    expect(r).toEqual({ redacted: 0, flaggedAttachments: ['77'] });
    const status = await resolvers.getIssueStatus(panelReq());
    expect(status.data.flags[0]).toMatchObject({ fileName: 'export.csv', counts: { CARD: 1 } });
    expect(JSON.stringify([...kvs.__store.values()])).not.toContain(FIXTURES.visaPlain);
    // The attachment-created event for the same file (if it ever carries an issue id) is not double-counted.
    const again = await eventDispatcher({ eventType: 'avi:jira:created:attachment', attachment: { id: '77', issueId: '10001' } });
    expect(again).toEqual({ skipped: 'already-scanned' });
    const audits = (await listAudit()).entries.filter((e) => e.type === 'attachment-flag');
    expect(audits).toHaveLength(1);
  });

  test('attachment-created event without an issue id is left to the issue event', async () => {
    const r = await eventDispatcher({ eventType: 'avi:jira:created:attachment', attachment: { id: '90', mimeType: 'text/plain', size: 10 } });
    expect(r).toEqual({ skipped: 'no-issue-id' });
  });

  test('attachments present at issue creation are scanned', async () => {
    const issue = addIssue(jira, { id: 10003, key: 'SUP-3', description: doc('hello') });
    issue.fields.attachment = [{ id: '91', filename: 'keys.env', mimeType: 'text/plain', size: 60 }];
    jira.attachments.set('91', `AWS_KEY=${FIXTURES.aws}`);
    const r = await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10003' } });
    expect(r).toEqual({ redacted: 0, flaggedAttachments: ['91'] });
  });

  test('Jira errors are logged without content and do not throw', async () => {
    const r = await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '999', key: 'SUP-9' } });
    expect(r.error).toMatch(/404/);
    const { entries } = await listAudit();
    expect(entries[0]).toMatchObject({ type: 'error', issueKey: 'SUP-9' });
  });
});

describe('retention job', () => {
  const policy = { id: 'pol-1', name: 'Old SUP', jql: 'project = SUP AND resolved <= -90d', enabled: true, scrubSummary: true, scrubDescription: true, scrubComments: true, deleteAttachments: true };

  test('JQL excludes purged issues and has no user ORDER BY', () => {
    expect(policyJql(policy)).toBe(`(project = SUP AND resolved <= -90d) AND (labels IS EMPTY OR labels NOT IN ("${PURGE_LABEL}")) ORDER BY created ASC`);
  });

  test('purges in batches of 50, labels, deletes attachments, destroys vault, certifies', async () => {
    await saveConfig({ retentionPolicies: [policy] });
    addIssue(jira, { id: 10001, key: 'SUP-1', description: doc(FIXTURES.email) });
    await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001' } });
    expect([...kvs.__store.keys()].filter((k) => k.startsWith('vault:'))).toHaveLength(1);

    const issue = jira.issues.get('10001');
    issue.fields.attachment = [{ id: '55' }];
    jira.attachments.set('55', 'x');
    jira.comments.set('10001/9', { id: '9', body: doc(`call me on ${FIXTURES.ssn}`) });
    jira.searchPages.push({ issues: [JSON.parse(JSON.stringify(issue))], isLast: true });

    const out = await retentionJob({});
    expect(jira.lastSearch.maxResults).toBe(BATCH_SIZE);
    expect(out.results[0]).toMatchObject({ processed: 1, purged: 1, errors: 0 });
    expect(issue.fields.labels).toContain(PURGE_LABEL);
    expect(jira.attachments.has('55')).toBe(false);
    expect(adfToText(jira.comments.get('10001/9').body)).not.toContain(FIXTURES.ssn);
    expect([...kvs.__store.keys()].filter((k) => k.startsWith('vault:'))).toHaveLength(0);
    const { entries } = await listAudit();
    const purge = entries.find((e) => e.type === 'retention-purge');
    expect(purge.counts).toMatchObject({ GOVID: 1, attachmentsDeleted: 1, vaultDestroyed: 1 });
    expect(purge.certificateSha256).toMatch(/^[0-9a-f]{64}$/);
  });

  test('idempotent: a second run skips an already purged issue even without the label', async () => {
    jira.failLabelEdit = true;
    const issue = addIssue(jira, { id: 10002, key: 'SUP-2', description: doc(FIXTURES.email) });
    const config = { ...(await getConfig()), retentionPolicies: [policy] };
    jira.searchPages.push({ issues: [JSON.parse(JSON.stringify(issue))], isLast: true });
    const first = await runPolicy(policy, config, 'advanced');
    expect(first.purged).toBe(1);
    expect(adfToText(issue.fields.description)).not.toContain(FIXTURES.email);
    jira.searchPages.push({ issues: [JSON.parse(JSON.stringify(issue))], isLast: true });
    const second = await runPolicy(policy, config, 'advanced');
    expect(second).toMatchObject({ purged: 0, skipped: 1 });
  });

  test('follows nextPageToken and stops before the time budget runs out', async () => {
    const config = await getConfig();
    for (let i = 0; i < 3; i += 1) addIssue(jira, { id: 20000 + i, key: `SUP-${20 + i}` });
    jira.searchPages.push({ issues: [jira.issues.get('20000')], nextPageToken: 'p2', isLast: false });
    jira.searchPages.push({ issues: [jira.issues.get('20001')], nextPageToken: 'p3', isLast: false });
    let left = 300000;
    const r = await runPolicy(policy, config, 'advanced', { timeLeft: () => { left -= 100000; return left; } });
    expect(r.stoppedEarly).toBe(true);
    expect(r.processed).toBeLessThan(3);
  });

  test('Standard edition never runs retention', async () => {
    forgeApi.__setAppContext({ environmentType: 'PRODUCTION', license: { isActive: true } });
    expect(await retentionJob({})).toMatchObject({ skipped: 'edition' });
  });
});

describe('resolvers and access control', () => {
  test('admin resolvers refuse non-admins', async () => {
    jira.admin = false;
    for (const name of ['getOverview', 'getConfig', 'saveConfig', 'testRule', 'previewText', 'validateJql', 'listAudit', 'exportAuditCsv']) {
      const r = await resolvers[name](adminReq({}));
      expect(r).toMatchObject({ ok: false, code: 'FORBIDDEN' });
    }
  });

  test('anonymous callers are refused', async () => {
    expect(await resolvers.getConfig({ payload: {}, context: {} })).toMatchObject({ ok: false, code: 'FORBIDDEN' });
  });

  test('saveConfig validates input and logs a config change', async () => {
    const bad = await resolvers.saveConfig(adminReq({ config: { customRules: [{ name: 'evil', pattern: '(a+)+$' }] } }));
    expect(bad).toMatchObject({ ok: false });
    expect(bad.error).toMatch(/Nested/);
    const good = await resolvers.saveConfig(adminReq({ config: { categories: { PHONE: true }, allowlist: { values: ['x'], emailDomains: ['@Belvoid.com', 'not a domain'] } } }));
    expect(good.ok).toBe(true);
    expect(good.data.config.allowlist.emailDomains).toEqual(['belvoid.com']);
    expect((await listAudit()).entries[0]).toMatchObject({ type: 'config-change', actor: 'admin-1' });
  });

  test('Standard edition cannot save retention policies', async () => {
    forgeApi.__setAppContext({ environmentType: 'PRODUCTION', license: { isActive: true } });
    const r = await resolvers.saveConfig(adminReq({ config: { retentionPolicies: [{ jql: 'project = SUP' }] } }));
    expect(r).toMatchObject({ ok: false, code: 'EDITION_REQUIRED' });
  });

  test('validateJql reports Jira parse errors and the approximate count', async () => {
    expect((await resolvers.validateJql(adminReq({ jql: 'project = SUP' }))).data).toEqual({ valid: true, approximateCount: 42 });
    jira.parseErrors = ['Field "projectx" does not exist.'];
    expect((await resolvers.validateJql(adminReq({ jql: 'projectx = 1' }))).data).toEqual({ valid: false, errors: ['Field "projectx" does not exist.'] });
    expect((await resolvers.validateJql(adminReq({ jql: 'project = SUP ORDER BY created' }))).error).toMatch(/ORDER BY/);
  });

  test('testRule previews a custom rule', async () => {
    const r = await resolvers.testRule(adminReq({ pattern: 'EMP-\\d{6}', sample: 'EMP-123456 left' }));
    expect(r.data).toEqual({ valid: true, matches: 1, preview: expect.stringMatching(/^\[REDACTED:CUSTOM:BV-[0-9A-Z]{4}\] left$/) });
  });

  test('reveal: admin sees the original, the reveal is audited; others are refused', async () => {
    addIssue(jira, { id: 10001, key: 'SUP-1', description: doc(FIXTURES.email) });
    await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001' } });
    const status = await resolvers.getIssueStatus(panelReq());
    expect(status.data.canReveal).toBe(true);
    const { tokenId } = status.data.tokens[0];
    const r = await resolvers.reveal(panelReq({ tokenId }));
    expect(r.data).toMatchObject({ found: true, value: FIXTURES.email, category: 'EMAIL' });
    expect((await listAudit()).entries[0]).toMatchObject({ type: 'reveal', actor: 'admin-1', issueKey: 'SUP-1', tokenId });

    jira.admin = false;
    expect(await resolvers.reveal(panelReq({ tokenId }, 'agent-7'))).toMatchObject({ ok: false, code: 'FORBIDDEN' });
    await saveConfig({ revealAccountIds: ['agent-7'] });
    expect((await resolvers.reveal(panelReq({ tokenId }, 'agent-7'))).data.value).toBe(FIXTURES.email);
  });

  test('reveal uses the issue from Forge context, not from the payload', async () => {
    addIssue(jira, { id: 10002, key: 'SUP-2', description: doc(FIXTURES.email) });
    await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10002' } });
    const tokenId = [...kvs.__store.keys()].find((k) => k.startsWith('vault:10002:')).split(':')[2];
    // Panel is open on SUP-1 (10001); asking for SUP-2's token through the payload must not work.
    const r = await resolvers.reveal(panelReq({ tokenId, issueId: '10002' }));
    expect(r.data).toEqual({ found: false });
  });

  test('Standard edition: no reveal button and reveal refused', async () => {
    forgeApi.__setAppContext({ environmentType: 'PRODUCTION', license: { isActive: true } });
    expect((await resolvers.getIssueStatus(panelReq())).data.canReveal).toBe(false);
    expect(await resolvers.reveal(panelReq({ tokenId: 'BV-AAAA' }))).toMatchObject({ ok: false, code: 'EDITION_REQUIRED' });
  });

  test('CSV export: Advanced exports everything with integrity column', async () => {
    addIssue(jira, { id: 10001, key: 'SUP-1', description: doc(FIXTURES.email) });
    await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001' } });
    const r = await resolvers.exportAuditCsv(adminReq({}));
    expect(r.data.rows).toBe(1);
    expect(r.data.csv.split('\r\n')[0]).toBe('at,type,actor,issueKey,issueId,tokenId,counts,certificateSha256,detail,entryMac,integrity');
    expect(r.data.csv).toContain(',ok\r\n');
    expect(r.data.csv).not.toContain(FIXTURES.email);
  });
});

describe('Jira rate limits', () => {
  test('429 is retried with Retry-After, then succeeds', async () => {
    const jiraMod = await import('../src/utils/jira');
    jiraMod.RETRY.baseMs = 1;
    let n = 0;
    forgeApi.__setJiraHandler(async () => {
      n += 1;
      if (n < 3) return { status: 429, headers: { get: (h) => (h === 'retry-after' ? '0' : null) }, text: async () => '' };
      return forgeApi.__respond(200, { id: '1', key: 'SUP-1', fields: {} });
    });
    const issue = await jiraMod.jira.getIssue('1', ['summary']);
    expect(issue.key).toBe('SUP-1');
    expect(n).toBe(3);
  });

  test('gives up after the retry limit', async () => {
    const jiraMod = await import('../src/utils/jira');
    jiraMod.RETRY.baseMs = 1;
    forgeApi.__setJiraHandler(async () => ({ status: 429, headers: { get: () => null }, text: async () => '' }));
    await expect(jiraMod.jira.getIssue('1', ['summary'])).rejects.toMatchObject({ status: 429 });
  });
});
