// Atlassian user privacy (account id reporting + erasure) and deleted-issue cleanup.
import { kvs } from '@forge/kvs';
import * as forgeApi from '@forge/api';
import { eventDispatcher } from '../src/handlers/eventDispatcher';
import { retentionJob } from '../src/handlers/retentionJob';
import { resolvers } from '../src/handlers/adminResolvers';
import { reportPersonalData, rememberAccount, isAccountId, ERASED_ACTOR } from '../src/storage/personalData';
import { listAudit, appendAudit, verifyEntry } from '../src/storage/auditLog';
import { getConfig, saveConfig } from '../src/storage/configStore';
import { getIssueState } from '../src/storage/issueState';
import { enqueueRetry } from '../src/handlers/retryQueue';
import { _resetKeyCache } from '../src/storage/vault';
const { FIXTURES } = require('./helpers');
const { createFakeJira, addIssue } = require('./jiraFake');

const doc = (text) => ({ type: 'doc', version: 1, content: [{ type: 'paragraph', content: [{ type: 'text', text }] }] });
const ALICE = '631cb0a1d2e3f4a5b6c7d8e9';
const BOB = '557058:f58131cb-b67d-43c7-b30d-6b58d40bd077';
let jira;

beforeEach(() => {
  kvs.__reset();
  _resetKeyCache();
  forgeApi.__calls.length = 0;
  forgeApi.__setPrivacyHandler(async () => []);
  forgeApi.__setAppContext({ environmentType: 'PRODUCTION', license: { isActive: true, capabilitySet: 'capabilityadvanced' } });
  jira = createFakeJira();
});

describe('personal data reporting', () => {
  test('account ids are recognised; "unknown" and app actors are not', () => {
    expect(isAccountId(ALICE)).toBe(true);
    expect(isAccountId(BOB)).toBe(true);
    expect(isAccountId('unknown')).toBe(false);
    expect(isAccountId('app')).toBe(false);
    expect(isAccountId('policy:pol-1')).toBe(false);
  });

  test('a reveal records the account id for reporting', async () => {
    addIssue(jira, { id: 10001, key: 'SUP-1', summary: `Card ${FIXTURES.visa}`, description: doc('x') });
    await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001', key: 'SUP-1' } });
    const tokenId = (await getIssueState('10001')).tokens[0].tokenId;
    await resolvers.reveal({ payload: { tokenId }, context: { accountId: ALICE, extension: { issue: { id: '10001', key: 'SUP-1' } } } });
    expect(await kvs.get(`pd:${ALICE}`)).toBeTruthy();
  });

  test('reports weekly; a closed account is erased from the audit log (re-signed) and settings', async () => {
    await rememberAccount(ALICE);
    await rememberAccount(BOB);
    await saveConfig({ revealAccountIds: [ALICE, BOB] });
    await appendAudit({ type: 'reveal', actor: ALICE, issueKey: 'SUP-1', tokenId: 'BV-AAAA' });
    await appendAudit({ type: 'reveal', actor: BOB, issueKey: 'SUP-1', tokenId: 'BV-BBBB' });
    const sent = [];
    forgeApi.__setPrivacyHandler(async (accounts) => {
      sent.push(accounts);
      return sent.length === 1 ? [{ accountId: ALICE, status: 'closed' }, { accountId: BOB, status: 'updated' }] : [];
    });
    const now = Date.parse('2026-12-20T00:00:00Z');
    expect(await reportPersonalData({ now })).toEqual({ reported: 2, closed: 1, updated: 1 });
    expect(sent[0].map((a) => a.accountId).sort()).toEqual([BOB, ALICE].sort());
    expect(sent[0].every((a) => !Number.isNaN(Date.parse(a.updatedAt)))).toBe(true);

    const { entries } = await listAudit();
    expect(entries.some((e) => e.actor === ALICE)).toBe(false);
    const erased = entries.find((e) => e.tokenId === 'BV-AAAA');
    expect(erased.actor).toBe(ERASED_ACTOR);
    expect(await verifyEntry(erased)).toBe(true);
    expect(entries.find((e) => e.tokenId === 'BV-BBBB').actor).toBe(BOB);
    expect((await getConfig()).revealAccountIds).toEqual([BOB]);
    expect(await kvs.get(`pd:${ALICE}`)).toBeUndefined();
    expect((await kvs.get(`pd:${BOB}`)).updatedAt).toBe('2026-12-20T00:00:00.000Z');

    // Not again within the 7-day cycle; due again after it.
    expect(await reportPersonalData({ now: now + 86400000 })).toEqual({ skipped: 'not-due' });
    expect((await reportPersonalData({ now: now + 8 * 86400000 })).reported).toBe(1);
  });

  test('the daily job runs the report and survives a failure of the privacy API', async () => {
    await rememberAccount(ALICE);
    forgeApi.__setPrivacyHandler(async () => { throw new Error('503'); });
    const r = await retentionJob({}, { timeLeft: () => 600000 });
    expect(r.privacy).toEqual({ error: '503' });
    expect((await listAudit()).entries[0]).toMatchObject({ type: 'error' });
  });
});

describe('deleted issue', () => {
  test('destroys vaulted originals, panel state and queued retries', async () => {
    addIssue(jira, { id: 10001, key: 'SUP-1', summary: `Card ${FIXTURES.visa}`, description: doc(`mail ${FIXTURES.email}`) });
    await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001', key: 'SUP-1' } });
    await enqueueRetry({ issueId: '10001', issueKey: 'SUP-1', commentId: '9', reason: 'x' });
    expect([...kvs.__store.keys()].filter((k) => k.startsWith('vault:10001:'))).toHaveLength(2);

    const r = await eventDispatcher({ eventType: 'avi:jira:deleted:issue', issue: { id: '10001', key: 'SUP-1' } });
    expect(r).toEqual({ removed: 2 });
    const left = [...kvs.__store.keys()].filter((k) => /^(vault|retry):10001:|^issue:10001$/.test(k));
    expect(left).toEqual([]);
    expect((await listAudit()).entries[0]).toMatchObject({ type: 'issue-deleted', issueKey: 'SUP-1' });
  });

  test('runs without a license and is harmless for unknown issues', async () => {
    forgeApi.__setAppContext({ environmentType: 'PRODUCTION', license: { isActive: false } });
    expect(await eventDispatcher({ eventType: 'avi:jira:deleted:issue', issue: { id: '999' } })).toEqual({ removed: 0 });
  });
});
