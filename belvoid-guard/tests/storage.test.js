import { kvs } from '@forge/kvs';
import { appendAudit, listAudit, toCsv, csvCell, verifyEntry, exportAuditCsv } from '../src/storage/auditLog';
import { sanitizeConfig, DEFAULT_CONFIG, getConfig, saveConfig, projectInScope, detectorConfigFor } from '../src/storage/configStore';
import { tierFromLicense, featuresFor, requireFeature } from '../src/utils/license';

beforeEach(() => kvs.__reset());

describe('license gating', () => {
  test.each([
    [undefined, 'DEVELOPMENT', 'advanced'],
    [undefined, 'STAGING', 'advanced'],
    [undefined, 'PRODUCTION', 'unlicensed'],
    [{ isActive: false }, 'PRODUCTION', 'unlicensed'],
    [{ active: false }, 'PRODUCTION', 'unlicensed'],
    [{ isActive: true }, 'PRODUCTION', 'standard'],
    [{ isActive: true, capabilitySet: 'capabilitystandard ' }, 'PRODUCTION', 'standard'],
    [{ isActive: true, capabilitySet: 'capabilityAdvanced' }, 'PRODUCTION', 'advanced'],
    [{ active: true, capabilitySet: 'capabilityadvanced' }, 'PRODUCTION', 'advanced'],
  ])('%j in %s -> %s', (license, env, tier) => {
    expect(tierFromLicense(license, env)).toBe(tier);
  });

  test('feature map', () => {
    expect(featuresFor('standard')).toMatchObject({ realtimeRedaction: true, vault: false, retention: false, auditDays: 30 });
    expect(featuresFor('advanced')).toMatchObject({ vault: true, reveal: true, retention: true, auditDays: null });
    expect(featuresFor('nope').realtimeRedaction).toBe(false);
    expect(() => requireFeature('standard', 'retention')).toThrow(/Advanced/);
  });
});

describe('audit log', () => {
  test('newest first, hashed, Standard gets a 30-day TTL, Advanced none', async () => {
    await appendAudit({ type: 'redact', issueKey: 'A-1' }, { tier: 'standard', now: 1000 });
    await appendAudit({ type: 'reveal', issueKey: 'A-2' }, { tier: 'advanced', now: 2000 });
    const { entries } = await listAudit();
    expect(entries.map((e) => e.issueKey)).toEqual(['A-2', 'A-1']);
    for (const e of entries) expect(await verifyEntry(e)).toBe(true);
    expect(entries[0].entryMac).toMatch(/^[0-9a-f]{64}$/);
    const ttlValues = [...kvs.__ttls.values()];
    expect(ttlValues).toEqual([{ value: 30, unit: 'DAYS' }]);
  });

  test('tampering is detected in the export', async () => {
    await appendAudit({ type: 'redact', issueKey: 'A-1' });
    const [key] = [...kvs.__store.keys()];
    kvs.__store.set(key, { ...kvs.__store.get(key), issueKey: 'B-9' });
    const { csv } = await exportAuditCsv();
    expect(csv).toContain('MODIFIED');
  });

  test('CSV escapes quotes/commas and neutralises formulas', () => {
    expect(csvCell('a,b')).toBe('"a,b"');
    expect(csvCell('say "hi"')).toBe('"say ""hi"""');
    expect(csvCell('=HYPERLINK("http://x")')).toBe('"\'=HYPERLINK(""http://x"")"');
    expect(csvCell('+1')).toBe("'+1");
    expect(csvCell(null)).toBe('');
    expect(toCsv([])).toBe('at,type,actor,issueKey,issueId,tokenId,counts,certificateSha256,detail,entryMac,integrity\r\n');
  });

  test('export respects the day window', async () => {
    const now = Date.now();
    await appendAudit({ type: 'redact', issueKey: 'OLD' }, { now: now - 40 * 86400000 });
    await appendAudit({ type: 'redact', issueKey: 'NEW' }, { now });
    const r = await exportAuditCsv({ sinceDays: 30, now });
    expect(r.rows).toBe(1);
    expect(r.csv).toContain('NEW');
  });
});

describe('config store', () => {
  test('defaults', async () => {
    expect(await getConfig()).toEqual(JSON.parse(JSON.stringify(DEFAULT_CONFIG)));
  });

  test('partial save keeps other settings', async () => {
    await saveConfig({ categories: { PHONE: true } });
    await saveConfig({ allowlist: { values: ['a', 'a', ' b '] } });
    const c = await getConfig();
    expect(c.categories.PHONE).toBe(true);
    expect(c.allowlist.values).toEqual(['a', 'b']);
  });

  test('rejects bad input', () => {
    expect(() => sanitizeConfig({ retentionPolicies: [{ jql: '' }] })).toThrow(/needs a JQL/);
    expect(() => sanitizeConfig({ retentionPolicies: [{ jql: 'x'.repeat(1001) }] })).toThrow(/longer/);
    expect(() => sanitizeConfig({ customRules: new Array(51).fill({ pattern: 'a' }) })).toThrow(/At most/);
    const c = sanitizeConfig({ projects: { mode: 'weird', keys: ['sup', 'bad key', 'OPS'] }, revealAccountIds: ['ok-1', '<script>'], categories: { CARD: 'yes', PHONE: true } });
    expect(c.projects).toEqual({ mode: 'all', keys: ['SUP', 'OPS'] });
    expect(c.revealAccountIds).toEqual(['ok-1']);
    expect(c.categories.CARD).toBe(true);
    expect(c.categories.PHONE).toBe(true);
  });

  test('project scope and overrides', () => {
    const c = sanitizeConfig({ projects: { mode: 'include', keys: ['SUP'] }, projectOverrides: { sup: { EMAIL: false } } });
    expect(projectInScope(c, 'SUP')).toBe(true);
    expect(projectInScope(c, 'HR')).toBe(false);
    expect(detectorConfigFor(c, 'SUP').categories.EMAIL).toBe(false);
    expect(detectorConfigFor(c, 'HR').categories.EMAIL).toBe(true);
  });
});
