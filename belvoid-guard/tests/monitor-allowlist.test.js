// Monitor mode (detect and log only) and per-project allowlists.
import { kvs } from '@forge/kvs';
import * as forgeApi from '@forge/api';
import { eventDispatcher } from '../src/handlers/eventDispatcher';
import { resolvers } from '../src/handlers/adminResolvers';
import { saveConfig, getConfig, sanitizeConfig, detectorConfigFor } from '../src/storage/configStore';
import { listAudit } from '../src/storage/auditLog';
import { getStats } from '../src/storage/issueState';
import { _resetKeyCache } from '../src/storage/vault';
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

const panelReq = () => ({ payload: {}, context: { accountId: 'admin-1', extension: { issue: { id: '10001', key: 'SUP-1' } } } });

describe('monitor mode', () => {
  test('issue: nothing is edited or vaulted; counts are logged, panel shows them', async () => {
    await saveConfig({ mode: 'monitor' });
    addIssue(jira, { id: 10001, key: 'SUP-1', summary: `Card ${FIXTURES.visa}`, description: doc(`mail ${FIXTURES.email}`) });
    const before = JSON.stringify(jira.issues.get('10001').fields);
    const r = await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001', key: 'SUP-1' } });
    expect(r).toEqual({ monitored: 2 });
    expect(JSON.stringify(jira.issues.get('10001').fields)).toBe(before);
    expect(forgeApi.__calls.some((c) => c.method === 'PUT')).toBe(false);
    expect([...kvs.__store.keys()].some((k) => k.startsWith('vault:'))).toBe(false);
    const { entries } = await listAudit();
    expect(entries[0]).toMatchObject({ type: 'monitor', issueKey: 'SUP-1', counts: { CARD: 1, EMAIL: 1 } });
    expect(JSON.stringify(entries[0])).not.toContain(FIXTURES.email);
    expect((await getStats()).monitored).toEqual({ CARD: 1, EMAIL: 1 });
    const status = await resolvers.getIssueStatus(panelReq());
    expect(status.data).toMatchObject({ mode: 'monitor', monitor: { counts: { CARD: 1, EMAIL: 1 } }, tokens: [] });
  });

  test('comment: left as written in monitor mode', async () => {
    await saveConfig({ mode: 'monitor' });
    addIssue(jira, { id: 10001, key: 'SUP-1', summary: 'Hi', description: doc('nothing') });
    jira.comments.set('10001/501', { id: '501', body: doc(`ssn ${FIXTURES.ssn}`) });
    const r = await eventDispatcher({ eventType: 'avi:jira:commented:issue', issue: { id: '10001', key: 'SUP-1' }, comment: { id: '501' } });
    expect(r).toEqual({ monitored: 1 });
    expect(forgeApi.__calls.some((c) => c.method === 'PUT')).toBe(false);
    expect(JSON.stringify(jira.comments.get('10001/501').body)).toContain(FIXTURES.ssn);
  });

  test('switching back to redact redacts the next change', async () => {
    await saveConfig({ mode: 'monitor' });
    await saveConfig({ mode: 'redact' });
    addIssue(jira, { id: 10001, key: 'SUP-1', summary: `Card ${FIXTURES.visa}`, description: doc('x') });
    const r = await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001', key: 'SUP-1' } });
    expect(r.redacted).toBe(1);
  });

  test('unknown modes are ignored', () => {
    expect(sanitizeConfig({ mode: 'delete-everything' }).mode).toBe('redact');
  });
});

describe('per-project allowlist', () => {
  test('applies only to its project, on top of the global list', async () => {
    await saveConfig({ allowlist: { values: [], emailDomains: ['belvoid.com'] }, projectAllowlists: { SUP: { values: [], emailDomains: ['partner.org'] } } });
    const config = await getConfig();
    expect(detectorConfigFor(config, 'SUP').allowlist.emailDomains).toEqual(['belvoid.com', 'partner.org']);
    expect(detectorConfigFor(config, 'HR').allowlist.emailDomains).toEqual(['belvoid.com']);

    addIssue(jira, { id: 10001, key: 'SUP-1', summary: 'Mail ana@partner.org', description: doc('x') });
    expect((await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001', key: 'SUP-1' } })).redacted).toBe(0);
    addIssue(jira, { id: 10002, key: 'HR-1', project: 'HR', summary: 'Mail ana@partner.org', description: doc('x') });
    expect((await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10002', key: 'HR-1' } })).redacted).toBe(1);
  });

  test('bad project keys and empty lists are dropped; limits hold', () => {
    const many = Object.fromEntries(Array.from({ length: 150 }, (_, i) => [`P${i}`, { values: ['x'] }]));
    const out = sanitizeConfig({ projectAllowlists: { 'bad key': { values: ['a'] }, sup: { values: ['ok'] }, EMPTY: { values: [] }, ...many } });
    expect(out.projectAllowlists.SUP).toEqual({ values: ['ok'], emailDomains: [] });
    expect(out.projectAllowlists['BAD KEY']).toBeUndefined();
    expect(out.projectAllowlists.EMPTY).toBeUndefined();
    expect(Object.keys(out.projectAllowlists).length).toBeLessThanOrEqual(100);
  });

  test('preview uses the project allowlist when a project key is given', async () => {
    await saveConfig({ projectAllowlists: { SUP: { values: [], emailDomains: ['partner.org'] } } });
    const req = (projectKey) => ({ payload: { text: 'mail ana@partner.org', projectKey }, context: { accountId: 'admin-1' } });
    expect((await resolvers.previewText(req('SUP'))).data.found).toHaveLength(0);
    expect((await resolvers.previewText(req(''))).data.found).toHaveLength(1);
  });
});

describe('per-project allowlist text format (admin page)', () => {
  const { parseProjectAllowlists, formatProjectAllowlists } = require('../src/frontend/projectAllowlist');
  test('parses, ignores junk lines, and round-trips', () => {
    const map = parseProjectAllowlists('SUP: @partner.org\nsup: EMP-0001\nnot a rule\nHR:@corp.com\n');
    expect(map).toEqual({ SUP: { values: ['EMP-0001'], emailDomains: ['partner.org'] }, HR: { values: [], emailDomains: ['corp.com'] } });
    expect(parseProjectAllowlists(formatProjectAllowlists(map))).toEqual(map);
  });
});

describe('audit actor display (admin page)', () => {
  const { actorKind } = require('../src/frontend/actor');
  test('account ids render as a Jira user, the app as Belvoid Guard', () => {
    expect(actorKind('631cb0a1d2e3f4a5b6c7d8e9')).toBe('user');
    expect(actorKind('557058:f58131cb-b67d-43c7-b30d-6b58d40bd077')).toBe('user');
    expect(actorKind('app')).toBe('app');
    expect(actorKind(undefined)).toBe('app');
    expect(actorKind('daily job')).toBe('text');
    expect(actorKind('policy:pol-mj2k1x-0')).toBe('text');
    expect(actorKind('retry-queue')).toBe('text');
    expect(actorKind('qm:a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d')).toBe('user');
  });
});
