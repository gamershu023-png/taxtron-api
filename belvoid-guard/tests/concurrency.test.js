// Jira can deliver "created" and "updated" for one issue at the same moment. Both runs used
// to scan the original text, so the panel listed tokens whose placeholders were overwritten
// (seen on belvoid-dev: two EMAIL tokens for one address). The per-issue lock serialises them.
import { kvs } from '@forge/kvs';
import * as forgeApi from '@forge/api';
import { eventDispatcher } from '../src/handlers/eventDispatcher';
import { getIssueState } from '../src/storage/issueState';
import { _resetKeyCache } from '../src/storage/vault';
import { collectTokens, adfToText } from '../src/engine/adfRedactor';
import { withIssueLock, LockedError, LOCK_MS } from '../src/storage/issueLock';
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

test('simultaneous created + updated events leave no orphan tokens', async () => {
  addIssue(jira, { id: 10001, key: 'SUP-1', summary: 'Refund', description: doc(`Card ${FIXTURES.visa}, mail ${FIXTURES.email}`) });
  const created = { eventType: 'avi:jira:created:issue', issue: { id: '10001', key: 'SUP-1' } };
  const updated = { eventType: 'avi:jira:updated:issue', issue: { id: '10001', key: 'SUP-1' }, changelog: { items: [{ fieldId: 'description' }] } };
  const results = await Promise.all([eventDispatcher(created), eventDispatcher(updated)]);
  expect(results.map((r) => r.redacted).sort()).toEqual([0, 2]);

  const text = adfToText(jira.issues.get('10001').fields.description);
  const inText = collectTokens(text).map((t) => t.tokenId).sort();
  const state = await getIssueState('10001');
  expect(state.tokens.map((t) => t.tokenId).sort()).toEqual(inText);
  expect(state.counts).toEqual({ CARD: 1, EMAIL: 1 });
  const vaulted = [...kvs.__store.keys()].filter((k) => k.startsWith('vault:10001:')).map((k) => k.split(':')[2]).sort();
  expect(vaulted).toEqual(inText);
  expect([...kvs.__store.keys()].some((k) => k.startsWith('lock:'))).toBe(false);
});

describe('issue lock', () => {
  test('a second holder waits, then runs', async () => {
    const order = [];
    let release;
    const first = withIssueLock('1', () => new Promise((r) => { order.push('a-start'); release = () => { order.push('a-end'); r(); }; }));
    await new Promise((r) => setTimeout(r, 5));
    const second = withIssueLock('1', async () => { order.push('b'); }, { pollMs: 5 });
    await new Promise((r) => setTimeout(r, 20));
    release();
    await Promise.all([first, second]);
    expect(order).toEqual(['a-start', 'a-end', 'b']);
  });

  test('gives up after the wait budget with LockedError (the event is then queued for retry)', async () => {
    await kvs.set('lock:2', { token: 'other', expiresAt: Date.now() + LOCK_MS });
    await expect(withIssueLock('2', async () => 'ran', { waitMs: 30, pollMs: 5 })).rejects.toBeInstanceOf(LockedError);
  });

  test('a stale lock from a crashed run is taken over', async () => {
    await kvs.set('lock:3', { token: 'dead', expiresAt: Date.now() - 1 });
    await expect(withIssueLock('3', async () => 'ran')).resolves.toBe('ran');
    expect(await kvs.get('lock:3')).toBeUndefined();
  });

  test('releases on error and never deletes someone else\'s lock', async () => {
    await expect(withIssueLock('4', async () => { throw new Error('boom'); })).rejects.toThrow('boom');
    expect(await kvs.get('lock:4')).toBeUndefined();
    await withIssueLock('5', async () => { await kvs.set('lock:5', { token: 'stolen', expiresAt: Date.now() + LOCK_MS }); });
    expect((await kvs.get('lock:5')).token).toBe('stolen');
  });

  test('a storage outage is not mistaken for a held lock', async () => {
    const orig = kvs.set;
    kvs.set = async () => { throw new Error('KVS down'); };
    try {
      await expect(withIssueLock('6', async () => 'ran')).rejects.toThrow('KVS down');
    } finally { kvs.set = orig; }
  });
});

test('the panel status never contains an original value (only an explicit Reveal returns one)', async () => {
  const { resolvers } = require('../src/handlers/adminResolvers');
  addIssue(jira, { id: 10001, key: 'SUP-1', summary: 'Refund', description: doc(`Card ${FIXTURES.visa}, mail ${FIXTURES.email}`) });
  await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001', key: 'SUP-1' } });
  const req = { payload: {}, context: { accountId: 'admin-1', extension: { issue: { id: '10001', key: 'SUP-1' } } } };
  const status = JSON.stringify(await resolvers.getIssueStatus(req));
  expect(status).not.toContain(FIXTURES.email);
  expect(status).not.toContain(FIXTURES.visa);
  expect(status).not.toContain(FIXTURES.visa.replace(/ /g, ''));
});

test('deleting a comment removes its tokens and vaulted originals; other tokens stay', async () => {
  addIssue(jira, { id: 10001, key: 'SUP-1', summary: `Card ${FIXTURES.visa}`, description: doc('x') });
  await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001', key: 'SUP-1' } });
  jira.comments.set('10001/700', { id: '700', body: doc(`mail ${FIXTURES.email} and ${FIXTURES.ssn}`) });
  await eventDispatcher({ eventType: 'avi:jira:commented:issue', issue: { id: '10001', key: 'SUP-1' }, comment: { id: '700' } });
  let state = await getIssueState('10001');
  expect(state.tokens).toHaveLength(3);
  const commentTokens = state.tokens.filter((t) => t.field === 'comment:700').map((t) => t.tokenId);

  const r = await eventDispatcher({ eventType: 'avi:jira:deleted:comment', issue: { id: '10001', key: 'SUP-1' }, comment: { id: '700' } });
  expect(r).toEqual({ removed: 2 });
  state = await getIssueState('10001');
  expect(state.tokens.map((t) => t.field)).toEqual(['summary']);
  expect(state.counts).toEqual({ CARD: 1 });
  for (const t of commentTokens) expect(kvs.__store.has(`vault:10001:${t}`)).toBe(false);
  expect([...kvs.__store.keys()].filter((k) => k.startsWith('vault:10001:'))).toHaveLength(1);
  const { listAudit } = require('../src/storage/auditLog');
  expect((await listAudit()).entries[0]).toMatchObject({ type: 'comment-deleted', counts: { EMAIL: 1, GOVID: 1 } });

  // A second delivery of the same event is harmless.
  expect(await eventDispatcher({ eventType: 'avi:jira:deleted:comment', issue: { id: '10001', key: 'SUP-1' }, comment: { id: '700' } })).toEqual({ removed: 0 });
});

test('comment deletion cleanup also runs without a license', async () => {
  forgeApi.__setAppContext({ environmentType: 'PRODUCTION', license: { isActive: false } });
  expect(await eventDispatcher({ eventType: 'avi:jira:deleted:comment', issue: { id: '10001' }, comment: { id: '1' } })).toEqual({ removed: 0 });
});
