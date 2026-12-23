import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { KvsApi, KvsResponse, ScheduleTuple, SiteConfig } from '../src/types';
import { data, failure } from './fakeKvs';
import { reset, user } from './fakePermissions';

vi.mock('@forge/kvs', () => import('./fakeKvs'));
vi.mock('@forge/api', () => import('./fakePermissions'));
const { handler } = await import('../src/index');
const { chunkTuples, CHUNK_BYTES, DEFAULT_CONFIG } = await import('../src/kvs');

/** Calls the resolver the way Forge does. */
const call = async <K extends keyof KvsApi>(functionKey: K, payload: unknown = {}) =>
  (await handler({ call: { functionKey, payload: payload as never }, context: {} as never })) as KvsResponse<
    KvsApi[K]['result']
  >;
const ok = async <K extends keyof KvsApi>(functionKey: K, payload?: unknown) => {
  const response = await call(functionKey, payload);
  if (!response.ok) throw new Error(`${functionKey}: ${response.error.message}`);
  return response.data;
};
const errorCode = async (functionKey: keyof KvsApi, payload?: unknown) => {
  const response = await call(functionKey, payload);
  return response.ok ? null : response.error.code;
};

const makeTuples = (count: number, prefix = 'PROJ'): ScheduleTuple[] =>
  Array.from({ length: count }, (_, i) => [`${prefix}-${i + 1}`, 20_000 + i, i % 5 === 0 ? null : 20_003 + i]);
// The longest key the validator accepts, so 10,000 of them need many chunks.
const LONG = 'A'.repeat(100);
const keysLike = (part: string) => [...data.keys()].filter((key) => key.includes(part)).sort();

beforeEach(() => {
  data.clear();
  failure.next = null;
  reset();
});

describe('chunkTuples', () => {
  it('keeps order, loses nothing and respects the size limit', () => {
    const tuples = makeTuples(10_000, LONG);
    const chunks = chunkTuples(tuples, CHUNK_BYTES);
    expect(chunks.length).toBeGreaterThan(5);
    expect(chunks.flat()).toEqual(tuples);
    for (const chunk of chunks) expect(Buffer.byteLength(JSON.stringify(chunk))).toBeLessThanOrEqual(CHUNK_BYTES);
  });

  it('fits the 2,500-issue load cap in one chunk', () => {
    expect(chunkTuples(makeTuples(2_500), CHUNK_BYTES)).toHaveLength(1);
  });
});

describe('site config', () => {
  const config: SiteConfig = { ...DEFAULT_CONFIG, startFieldId: 'customfield_10015', linkTypeName: 'Blockiert' };

  it('returns defaults before anything is saved', async () => {
    expect(await ok('config.get')).toEqual(DEFAULT_CONFIG);
  });

  it('round-trips, with holidays sorted and unique', async () => {
    await ok('config.set', { config: { ...config, holidays: [20_500, 20_100, 20_500] } });
    expect(await ok('config.get')).toEqual({ ...config, holidays: [20_100, 20_500] });
  });

  it('falls back to Mon-Fri when no day is a working day', async () => {
    const saved = await ok('config.set', { config: { ...config, workingDays: Array(7).fill(false) } });
    expect(saved.workingDays).toEqual(DEFAULT_CONFIG.workingDays);
  });

  it.each([
    ['unknown property', { ...config, ownerEmail: 'someone@example.com' }],
    ['six weekdays', { ...config, workingDays: Array(6).fill(true) }],
    ['fractional holiday', { ...config, holidays: [20_100.5] }],
    ['zero hours', { ...config, hoursPerDay: 0 }],
    ['NaN hours', { ...config, hoursPerDay: NaN }],
    ['bad field id', { ...config, startFieldId: 'x"; drop' }],
    ['missing', undefined],
  ])('rejects %s', async (_name, bad) => {
    expect(await errorCode('config.set', { config: bad })).toBe('INVALID_PAYLOAD');
    expect(data.size).toBe(0);
  });
});

describe('saved views', () => {
  const view = (n: number, jql = 'project = A') => ({ id: `v${n}`, name: `View ${n}`, jql });

  it('adds, updates in place and deletes', async () => {
    await ok('views.save', { view: view(1) });
    await ok('views.save', { view: view(2) });
    await ok('views.save', { view: view(1, 'project = B') });
    expect(await ok('views.list')).toEqual([view(1, 'project = B'), view(2)]);
    expect(await ok('views.delete', { id: 'v1' })).toEqual([view(2)]);
  });

  it('stops at 50 views but still lets one be edited', async () => {
    for (let n = 1; n <= 50; n++) await ok('views.save', { view: view(n) });
    expect(await errorCode('views.save', { view: view(51) })).toBe('LIMIT_REACHED');
    expect(await errorCode('views.save', { view: view(50, 'project = C') })).toBeNull();
  });

  it('refuses to outgrow one KVS value', async () => {
    const codes = [];
    for (let n = 1; n <= 50; n++) codes.push(await errorCode('views.save', { view: view(n, '日'.repeat(4_000)) }));
    expect(codes).toContain('LIMIT_REACHED');
    expect(codes).not.toContain('STORAGE_ERROR');
  });
});

describe('baselines', () => {
  const save = (id: string, tuples = makeTuples(3), viewId = 'board-1') =>
    call('baseline.save', { viewId, id, name: `Plan ${id}`, tuples });

  it('round-trips a snapshot that needs several chunks, then deletes every chunk', async () => {
    const tuples = makeTuples(10_000, LONG);
    await save('q1', tuples);
    expect(keysLike(':q1:c').length).toBeGreaterThan(5);
    expect(await ok('baseline.get', { viewId: 'board-1', id: 'q1' })).toEqual(tuples);
    expect(await ok('baseline.delete', { viewId: 'board-1', id: 'q1' })).toEqual([]);
    expect(keysLike(':q1:c')).toEqual([]);
  });

  it('stores tuples only under the documented keys', async () => {
    await save('q1');
    expect([...data.keys()].sort()).toEqual(['baseline:board-1:index', 'baseline:board-1:q1:c0']);
    expect(JSON.parse(data.get('baseline:board-1:q1:c0')!)).toEqual(makeTuples(3));
  });

  it('allows 10 per view and never overwrites one', async () => {
    for (let n = 1; n <= 10; n++) expect((await save(`b${n}`)).ok).toBe(true);
    expect(await save('b11')).toMatchObject({ ok: false, error: { code: 'LIMIT_REACHED' } });
    expect((await save('b11', makeTuples(3), 'board-2')).ok).toBe(true);
    expect(await save('b11', makeTuples(1), 'board-2')).toMatchObject({ ok: false, error: { code: 'INVALID_PAYLOAD' } });
    expect(await ok('baseline.list', { viewId: 'board-1' })).toHaveLength(10);
  });

  it('returns null for an unknown baseline', async () => {
    expect(await ok('baseline.get', { viewId: 'board-1', id: 'nope' })).toBeNull();
  });
});

describe('undo snapshot', () => {
  it('round-trips and clears', async () => {
    const { timestamp } = await ok('undo.save', { viewId: 'p1', tuples: makeTuples(25) });
    expect(await ok('undo.get', { viewId: 'p1' })).toEqual({ timestamp, appliedCount: 25, tuples: makeTuples(25) });
    await ok('undo.clear', { viewId: 'p1' });
    expect(await ok('undo.get', { viewId: 'p1' })).toBeNull();
    expect(data.size).toBe(0);
  });

  it('leaves no stale chunks when a smaller snapshot replaces a bigger one', async () => {
    await ok('undo.save', { viewId: 'p1', tuples: makeTuples(10_000, LONG) });
    expect(keysLike('undo:p1:latest:c').length).toBeGreaterThan(5);
    await ok('undo.save', { viewId: 'p1', tuples: makeTuples(2) });
    expect(keysLike('undo:')).toEqual(['undo:p1:latest:c0']);
    expect((await ok('undo.get', { viewId: 'p1' }))?.tuples).toEqual(makeTuples(2));
  });

  it('keeps the old snapshot when saving a new one fails', async () => {
    await ok('undo.save', { viewId: 'p1', tuples: makeTuples(3) });
    vi.spyOn(console, 'error').mockImplementationOnce(() => {});
    failure.next = new Error('TOO_MANY_REQUESTS');
    const response = await call('undo.save', { viewId: 'p1', tuples: makeTuples(9) });
    expect(response).toMatchObject({ ok: false, error: { code: 'STORAGE_ERROR' } });
    expect(JSON.stringify(response)).not.toContain('TOO_MANY_REQUESTS');
    expect((await ok('undo.get', { viewId: 'p1' }))?.tuples).toEqual(makeTuples(3));
  });
});

describe('payload validation', () => {
  it.each([
    ['a summary slipped into a tuple', [['PROJ-1', 1, 2, 'Fix login']]],
    ['an email as key', [['someone@example.com', 1, 2]]],
    ['a date string', [['PROJ-1', '2026-12-24', 2]]],
    ['a fractional day', [['PROJ-1', 1.5, 2]]],
    ['a duplicate key', [['PROJ-1', 1, 2], ['PROJ-1', 3, 4]]],
    ['an empty list', []],
    ['not a list', { 'PROJ-1': [1, 2] }],
  ])('rejects %s', async (_name, tuples) => {
    expect(await errorCode('undo.save', { viewId: 'p1', tuples })).toBe('INVALID_PAYLOAD');
    expect(data.size).toBe(0);
  });

  it('rejects ids that could reach another storage key, unknown properties and missing payloads', async () => {
    expect(await errorCode('undo.get', { viewId: 'p1:latest' })).toBe('INVALID_PAYLOAD');
    expect(await errorCode('undo.get', { viewId: '' })).toBe('INVALID_PAYLOAD');
    expect(await errorCode('undo.get', { viewId: 'p1', accountId: 'x' })).toBe('INVALID_PAYLOAD');
    expect(await errorCode('undo.get', null)).toBe('INVALID_PAYLOAD');
  });

  it('caps a snapshot at 10,000 issues', async () => {
    expect(await errorCode('undo.save', { viewId: 'p1', tuples: makeTuples(10_001) })).toBe('LIMIT_REACHED');
  });
});

describe('access', () => {
  const tuples = [...makeTuples(2, 'OPEN'), ...makeTuples(3, 'SECRET')];
  const open = async () => {
    await ok('baseline.save', { viewId: 'v', id: 'b1', name: 'Both', tuples });
    await ok('baseline.save', { viewId: 'v', id: 'b2', name: 'Takeover', tuples: makeTuples(1, 'SECRET') });
    await ok('undo.save', { viewId: 'v', tuples });
    user.hidden = ['SECRET'];
  };

  it('returns only what this user may browse in Jira', async () => {
    await open();
    expect((await ok('baseline.list', { viewId: 'v' })).map((b) => b.id)).toEqual(['b1']);
    expect((await ok('baseline.get', { viewId: 'v', id: 'b1' }))!.map(([key]) => key)).toEqual(['OPEN-1', 'OPEN-2']);
    expect(await ok('baseline.get', { viewId: 'v', id: 'b2' })).toBeNull();
    expect(await ok('undo.get', { viewId: 'v' })).toMatchObject({ appliedCount: 2 });
    user.hidden = ['SECRET', 'OPEN'];
    expect(await ok('undo.get', { viewId: 'v' })).toBeNull();
  });

  it('does not let them delete or write what they may not see', async () => {
    await open();
    const before = new Map(data);
    expect((await ok('baseline.delete', { viewId: 'v', id: 'b2' })).map((b) => b.id)).toEqual(['b1']);
    expect(await errorCode('undo.save', { viewId: 'v', tuples })).toBe('FORBIDDEN');
    expect(await errorCode('baseline.save', { viewId: 'v', id: 'b3', name: 'X', tuples })).toBe('FORBIDDEN');
    user.hidden = ['SECRET', 'OPEN'];
    await ok('undo.clear', { viewId: 'v' });
    expect(data).toEqual(before);
  });

  it('keeps hidden baselines when a visible one is deleted', async () => {
    await open();
    expect(await ok('baseline.delete', { viewId: 'v', id: 'b1' })).toEqual([]);
    user.hidden = [];
    expect((await ok('baseline.list', { viewId: 'v' })).map((b) => b.id)).toEqual(['b2']);
  });

  it('lets only Jira admins change the site settings', async () => {
    user.isAdmin = false;
    expect(await errorCode('config.set', { config: DEFAULT_CONFIG })).toBe('FORBIDDEN');
    expect(data.size).toBe(0);
  });

  it('refuses when Jira cannot answer, and passes the consent prompt on', async () => {
    await open();
    user.status = 503;
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(await errorCode('baseline.get', { viewId: 'v', id: 'b1' })).toBe('STORAGE_ERROR');
    expect(await errorCode('config.set', { config: DEFAULT_CONFIG })).toBe('STORAGE_ERROR');
    log.mockRestore();
    user.needsConsent = true;
    await expect(call('undo.get', { viewId: 'v' })).rejects.toThrow('Authentication Required');
  });
});
