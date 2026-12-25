import { beforeEach, describe, expect, it, vi } from 'vitest';
import { isLapsed } from '../src/license';
import { data } from './fakeKvs';

vi.mock('@forge/kvs', () => import('./fakeKvs'));
vi.mock('@forge/api', () => import('./fakePermissions'));
const { handler } = await import('../src/index');

const save = (license: unknown) =>
  handler(
    { call: { functionKey: 'views.save', payload: { view: { id: 'v', name: 'V', jql: 'project = A' } } as never }, context: {} as never },
    { license } as never,
  );

beforeEach(() => data.clear());

describe('licence', () => {
  it('locks only when Atlassian says that it is over', () => {
    expect(isLapsed({ active: false })).toBe(true);
    expect(isLapsed({ isActive: false })).toBe(true);
    expect(isLapsed({ active: true, isActive: false })).toBe(false);
    for (const license of [undefined, null, {}, { active: true }]) expect(isLapsed(license)).toBe(false);
  });

  it('is enforced in the resolver, not only on screen', async () => {
    expect(await save({ active: false })).toMatchObject({ ok: false, error: { code: 'UNLICENSED' } });
    expect(data.size).toBe(0);
    expect(await save({ active: true })).toMatchObject({ ok: true });
    expect(await save(undefined)).toMatchObject({ ok: true });
  });
});
