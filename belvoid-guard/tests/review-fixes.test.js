// Regression tests for the Dec 18 security and bug review. Each block names the finding.
import { kvs } from '@forge/kvs';
import * as forgeApi from '@forge/api';
import { detect, createDetector, validateCustomPattern } from '../src/engine/detector';
import { redactAdf, adfToText } from '../src/engine/adfRedactor';
import { eventDispatcher } from '../src/handlers/eventDispatcher';
import { retentionJob, runPolicy } from '../src/handlers/retentionJob';
import { resolvers } from '../src/handlers/adminResolvers';
import { saveConfig, getConfig, sanitizeConfig, balancedJql, PURGE_LABEL } from '../src/storage/configStore';
import { appendAudit, listAudit, exportAuditCsv } from '../src/storage/auditLog';
import { _resetKeyCache } from '../src/storage/vault';
import { listRetries, MAX_ATTEMPTS } from '../src/handlers/retryQueue';
import { createHash } from 'crypto';
const { FIXTURES } = require('./helpers');
const { createFakeJira, addIssue } = require('./jiraFake');

const doc = (...paras) => ({ type: 'doc', version: 1, content: paras.map((t) => ({ type: 'paragraph', content: [{ type: 'text', text: t }] })) });
const seq = () => { let n = 0; return () => `BV-T${String(n++).padStart(3, '0')}`; };
let jira;

beforeEach(() => {
  kvs.__reset();
  _resetKeyCache();
  forgeApi.__calls.length = 0;
  forgeApi.__setAppContext({ environmentType: 'PRODUCTION', license: { isActive: true, capabilitySet: 'capabilityadvanced' } });
  jira = createFakeJira();
});

describe('H1: cards next to other numbers were missed', () => {
  test.each([
    ['expiry and CVV after', `card ${FIXTURES.visa} 12 27 123`, FIXTURES.visa],
    ['number before', `ref 77 ${FIXTURES.visa} thanks`, FIXTURES.visa],
    ['dots', 'card 4111.1111.1111.1111 ok', '4111.1111.1111.1111'],
    ['amex then cvv', `${FIXTURES.amex} 1234`, FIXTURES.amex],
  ])('%s', (_n, text, card) => {
    expect(detect(text).map((f) => [f.category, f.value])).toEqual([['CARD', card]]);
  });

  test('version numbers and IPs with dots are still not cards', () => {
    expect(detect('build 10.20.30.40 and 1.2.3.4.5.6.7.8.9.10.11.12.13')).toEqual([]);
  });
});

describe('H2: private keys leaked when split or encrypted', () => {
  const body = 'MIIEowIBAAKCAQEA7vJ3mQ9k2LxP8tR4wZ6nB1cY5hD0sF3gH7jK9mN2pQ4rT6v';
  test('encrypted PEM with Proc-Type headers', () => {
    const pem = `-----BEGIN RSA PRIVATE KEY-----\nProc-Type: 4,ENCRYPTED\nDEK-Info: AES-128-CBC,3F17F5316E2BAC89\n\n${body}\n-----END RSA PRIVATE KEY-----`;
    const f = detect(`key:\n${pem}\nthanks`);
    expect(f).toHaveLength(1);
    expect(f[0].value).toBe(pem);
  });

  test('pasted key without the END line', () => {
    const f = detect(`-----BEGIN OPENSSH PRIVATE KEY-----\n${body}\n${body}\nPlease rotate it.`);
    expect(f[0].value).toContain(body);
    expect(f[0].value).not.toContain('Please');
  });

  test('key split into one paragraph per line in ADF', () => {
    const input = doc('Here is the key', '-----BEGIN RSA PRIVATE KEY-----', body, body, '-----END RSA PRIVATE KEY-----', 'Please rotate');
    const { doc: out, findings } = redactAdf(input, createDetector(), seq());
    const text = adfToText(out);
    expect(text).not.toContain(body);
    expect(text).not.toContain('END RSA');
    expect(text).toContain('Here is the key');
    expect(text).toContain('Please rotate');
    expect(findings.every((x) => x.category === 'SECRET')).toBe(true);
  });

  test('key split by hard breaks inside one paragraph', () => {
    const input = { type: 'doc', version: 1, content: [{ type: 'paragraph', content: [
      { type: 'text', text: '-----BEGIN PRIVATE KEY-----' }, { type: 'hardBreak' }, { type: 'text', text: body }, { type: 'hardBreak' }, { type: 'text', text: '-----END PRIVATE KEY----- done' },
    ] }] };
    const text = adfToText(redactAdf(input, createDetector(), seq()).doc);
    expect(text).not.toContain(body);
    expect(text).toContain('done');
  });
});

describe('M5: auth headers', () => {
  test('Bearer token is redacted, plain words after Bearer are not', () => {
    expect(detect('Authorization: Bearer 9fK2mQ7xL4vR8tW1zN6cB3hJ5pS0dY2a').map((f) => f.value)).toEqual(['9fK2mQ7xL4vR8tW1zN6cB3hJ5pS0dY2a']);
    expect(detect('the Token expired yesterday afternoon')).toEqual([]);
  });
});

describe('H4: custom-rule ReDoS', () => {
  test.each(['(.*a){20}', '\\d*\\s?\\d*x', '(\\w+\\s?){3}', '(a|b){2,5}', 'a+b+'])('rejects %s', (p) => {
    expect(validateCustomPattern(p).ok).toBe(false);
  });

  test.each(['EMP-\\d{6}', 'INV-[A-Z]{2}\\d{4,8}', '\\bACME-\\w+', '(?:SO|PO)-\\d{5}'])('accepts %s', (p) => {
    expect(validateCustomPattern(p)).toEqual({ ok: true });
  });

  test('worst accepted pattern on a 100,000-char comment stays fast and bounded', () => {
    const run = createDetector({ customRules: [{ id: 'a', pattern: '\\d+x' }, { id: 'b', pattern: '\\w+@corp' }] });
    const t = Date.now();
    run('1'.repeat(100000));
    run('a'.repeat(100000));
    expect(Date.now() - t).toBeLessThan(2000);
  });

  test('custom matches are still found deep in long text (chunk boundaries)', () => {
    const text = `${'lorem '.repeat(3000)}EMP-123456${' ipsum'.repeat(3000)}`;
    const f = detect(text, { customRules: [{ id: 'e', pattern: 'EMP-\\d{6}' }] });
    expect(f.map((x) => x.value)).toEqual(['EMP-123456']);
  });
});

describe('M4: long attachments were only scanned for the first 100,000 chars', () => {
  test('secret at 500,000 chars is found', () => {
    const f = detect(`${'x,y,z\n'.repeat(85000)}${FIXTURES.aws}\n`);
    expect(f.map((x) => x.category)).toEqual(['SECRET']);
  });

  test('built-in rules stay fast on hostile input', () => {
    const inputs = ['1 '.repeat(50000), '4'.repeat(100000), `a@${'b.'.repeat(50000)}`, `-----BEGIN PRIVATE KEY-----${' A'.repeat(50000)}`, 'eyJ'.repeat(33000), `password=${'x'.repeat(100000)}`];
    const t = Date.now();
    for (const i of inputs) detect(i, { categories: { PHONE: true } });
    expect(Date.now() - t).toBeLessThan(5000);
  });
});

describe('M2: text outside paragraphs and fields', () => {
  test('expand titles and status lozenges are scanned', () => {
    const input = { type: 'doc', version: 1, content: [
      { type: 'expand', attrs: { title: `Card ${FIXTURES.visa}` }, content: [] },
      { type: 'paragraph', content: [{ type: 'status', attrs: { text: FIXTURES.email, color: 'blue' } }] },
    ] };
    const { doc: out, findings } = redactAdf(input, createDetector(), seq());
    expect(findings.map((f) => f.category)).toEqual(['CARD', 'EMAIL']);
    expect(JSON.stringify(out)).not.toContain(FIXTURES.email);
    expect(out.content[1].content[0].attrs.color).toBe('blue');
  });

  test('Environment field is redacted', async () => {
    const issue = addIssue(jira, { id: 10001, key: 'SUP-1', description: doc('fine') });
    issue.fields.environment = doc(`prod key ${FIXTURES.github}`);
    await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001' } });
    expect(adfToText(issue.fields.environment)).not.toContain(FIXTURES.github);
  });
});

describe('M1: overwriting a person\'s edit made during the scan', () => {
  test('issue edited between read and write: no write, vault cleaned up', async () => {
    const issue = addIssue(jira, { id: 10001, key: 'SUP-1', description: doc(FIXTURES.email) });
    let gets = 0;
    jira.onIssueGet = (i) => { gets += 1; if (gets === 2) i.fields.description = doc(`${FIXTURES.email} plus new text`); };
    const r = await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001' } });
    expect(r).toEqual({ skipped: 'changed-during-scan' });
    expect(jira.edits).toHaveLength(0);
    expect(adfToText(issue.fields.description)).toContain('plus new text');
    expect([...kvs.__store.keys()].some((k) => k.startsWith('vault:'))).toBe(false);
  });

  test('comment edited during the scan is not overwritten', async () => {
    addIssue(jira, { id: 10001, key: 'SUP-1' });
    jira.comments.set('10001/5', { id: '5', body: doc(FIXTURES.email) });
    const orig = jira.comments.get.bind(jira.comments);
    let n = 0;
    jira.comments.get = (k) => { n += 1; const c = orig(k); return n === 2 ? { ...c, body: doc('edited') } : c; };
    const r = await eventDispatcher({ eventType: 'avi:jira:commented:issue', issue: { id: '10001' }, comment: { id: '5' } });
    expect(r).toEqual({ skipped: 'changed-during-scan' });
  });
});

describe('M3: many findings', () => {
  test('300 emails are vaulted in batches, not 300 sequential writes', async () => {
    const emails = Array.from({ length: 300 }, (_, i) => `user${i}@example.org`).join(' ');
    addIssue(jira, { id: 10001, key: 'SUP-1', description: doc(emails) });
    const r = await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001' } });
    expect(r.redacted).toBe(300);
    expect(kvs.__batchCalls).toBe(15);
  });
});

describe('H5: retention marked issues purged before finishing', () => {
  const policy = { id: 'pol-1', name: 'Old', jql: 'project = SUP', enabled: true, scrubSummary: true, scrubDescription: true, scrubComments: true, deleteAttachments: false };

  test('a failure mid-purge leaves no label or marker, and the next run finishes it', async () => {
    const issue = addIssue(jira, { id: 10001, key: 'SUP-1', description: doc(FIXTURES.email) });
    jira.comments.set('10001/9', { id: '9', body: doc(FIXTURES.ssn) });
    jira.failCommentPut = true;
    const config = await getConfig();
    jira.searchPages.push({ issues: [JSON.parse(JSON.stringify(issue))], isLast: true });
    const first = await runPolicy(policy, config, 'advanced');
    expect(first.errors).toBe(1);
    expect(issue.fields.labels).not.toContain(PURGE_LABEL);
    expect(await kvs.get('purged:10001')).toBeUndefined();

    jira.failCommentPut = false;
    jira.searchPages.push({ issues: [JSON.parse(JSON.stringify(issue))], isLast: true });
    const second = await runPolicy(policy, config, 'advanced');
    expect(second.purged).toBe(1);
    expect(issue.fields.labels).toContain(PURGE_LABEL);
    expect(adfToText(jira.comments.get('10001/9').body)).not.toContain(FIXTURES.ssn);
  });

  test('JQL that could break out of the not-purged guard is refused', () => {
    expect(balancedJql('project = SUP AND (status = Done OR resolved <= -90d)')).toBe(true);
    expect(balancedJql('summary ~ "a ) b"')).toBe(true);
    expect(balancedJql('project = SUP) OR (project = HR')).toBe(false);
    expect(balancedJql('summary ~ "unclosed')).toBe(false);
    expect(() => sanitizeConfig({ retentionPolicies: [{ jql: 'x = 1) OR (y = 2' }] })).toThrow(/balanced/);
  });
});

describe('H3: Allow-access (consent) errors', () => {
  const consent = () => { const e = new Error('Authentication Required'); e.name = 'NEEDS_AUTHENTICATION_ERR'; throw e; };
  test('issue panel still loads for an agent who has not granted access', async () => {
    forgeApi.__setUserHandler(async () => consent());
    const r = await resolvers.getIssueStatus({ payload: {}, context: { accountId: 'agent-1', extension: { issue: { id: '10001', key: 'SUP-1' } } } });
    expect(r.ok).toBe(true);
    expect(r.data.canReveal).toBe(false);
  });

  test('admin page passes the consent error to Forge so the Allow access prompt appears', async () => {
    forgeApi.__setUserHandler(async () => consent());
    await expect(resolvers.getConfig({ payload: {}, context: { accountId: 'admin-1' } })).rejects.toMatchObject({ name: 'NEEDS_AUTHENTICATION_ERR' });
  });
});

describe('L2: settings over the storage size limit', () => {
  test('refused with a clear message', async () => {
    const big = Array.from({ length: 500 }, (_, i) => `${'v'.repeat(190)}${i}`);
    const overrides = Object.fromEntries(Array.from({ length: 400 }, (_, i) => [`P${i}`, { EMAIL: false, CARD: false, SECRET: false }]));
    await expect(saveConfig({ allowlist: { values: big }, projectOverrides: overrides })).rejects.toMatchObject({ code: 'INVALID' });
  });
});

describe('Audit log integrity and order', () => {
  test('an edited entry with a recomputed plain SHA-256 is still caught', async () => {
    await appendAudit({ type: 'reveal', issueKey: 'A-1', actor: 'admin-1' });
    const [key] = [...kvs.__store.keys()].filter((k) => k.startsWith('audit:'));
    const edited = { ...kvs.__store.get(key), actor: 'someone-else' };
    edited.entryMac = createHash('sha256').update(JSON.stringify(edited)).digest('hex');
    kvs.__store.set(key, edited);
    expect((await exportAuditCsv()).csv).toContain('MODIFIED');
  });

  test('entries written in the same millisecond stay newest-first', async () => {
    const now = Date.now();
    for (let i = 0; i < 20; i += 1) await appendAudit({ type: 'redact', issueKey: `A-${i}` }, { now });
    expect((await listAudit()).entries.map((e) => e.issueKey)).toEqual(Array.from({ length: 20 }, (_, i) => `A-${19 - i}`));
  });
});

describe('Failed events are retried by the daily job', () => {
  test('rate-limited event is queued, then fixed by the daily run', async () => {
    const issue = addIssue(jira, { id: 10001, key: 'SUP-1', description: doc(FIXTURES.email) });
    const jiraMod = await import('../src/utils/jira');
    jiraMod.RETRY.baseMs = 1;
    jira.issueStatus = 429;
    const r = await eventDispatcher({ eventType: 'avi:jira:created:issue', issue: { id: '10001', key: 'SUP-1' } });
    expect(r).toMatchObject({ queued: true });
    expect(await listRetries()).toHaveLength(1);

    jira.issueStatus = null;
    const out = await retentionJob({});
    expect(out.retries).toMatchObject({ retried: 1, fixed: 1 });
    expect(adfToText(issue.fields.description)).not.toContain(FIXTURES.email);
    expect(await listRetries()).toHaveLength(0);
  });

  test('queued comment is retried as a comment; gives up after the attempt limit', async () => {
    addIssue(jira, { id: 10001, key: 'SUP-1' });
    jira.comments.set('10001/5', { id: '5', body: doc(FIXTURES.email) });
    jira.failCommentPut = true;
    await eventDispatcher({ eventType: 'avi:jira:commented:issue', issue: { id: '10001' }, comment: { id: '5' } });
    expect((await listRetries())[0].key).toBe('retry:10001:c5');
    for (let i = 0; i < MAX_ATTEMPTS; i += 1) await retentionJob({});
    expect(await listRetries()).toHaveLength(0);
    expect((await listAudit()).entries.some((e) => e.actor === 'retry-queue')).toBe(true);
  });

  test('Standard edition also gets retries (but not retention)', async () => {
    forgeApi.__setAppContext({ environmentType: 'PRODUCTION', license: { isActive: true } });
    const out = await retentionJob({});
    expect(out).toMatchObject({ skipped: 'edition', retries: { retried: 0 } });
  });
});
