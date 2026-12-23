import { beforeEach, describe, expect, it, vi } from 'vitest';

const requestJira = vi.hoisted(() => vi.fn());
vi.mock('@forge/bridge', () => ({ requestJira }));

import { day } from '../../engine/__tests__/helpers';
import { mapFields } from '../jiraFields';
import { createLink, dependencyTypeOf, findBlocksType, toEdges } from '../jiraLinks';
import { searchIssues, toTask, type RawIssue } from '../jiraSearch';
import { writeDates } from '../jiraWriter';

const FIELDS = { startFieldId: 'customfield_1', dueFieldId: 'duedate', sprintFieldId: 'customfield_2' };
const BLOCKS = { id: '10000', name: 'Blocks', inward: 'is blocked by', outward: 'blocks' };
const answer = (status: number, body: unknown = null, headers = {}) =>
  new Response(body === null ? null : JSON.stringify(body), { status, headers });
const bodyOf = (call: number) => JSON.parse(requestJira.mock.calls[call]![1].body);
const issue = (n: number, fields: RawIssue['fields'] = {}): RawIssue => ({ id: String(n), key: `K-${n}`, fields });

beforeEach(() => {
  requestJira.mockReset(); // no return value: Vitest would run it as a cleanup
});

describe('search', () => {
  it('follows nextPageToken until there is none, and dedupes links seen from both ends', async () => {
    requestJira
      .mockResolvedValueOnce(
        answer(200, { issues: [issue(1, { issuelinks: [{ id: '9', type: BLOCKS, outwardIssue: { key: 'K-2' } }] })], nextPageToken: 'p2' }),
      )
      .mockResolvedValueOnce(answer(200, { issues: [issue(2, { issuelinks: [{ id: '9', type: BLOCKS, inwardIssue: { key: 'K-1' } }] })] }));
    const result = await searchIssues('project = K', { fields: FIELDS, blocks: BLOCKS });
    expect(result.tasks.map((task) => task.key)).toEqual(['K-1', 'K-2']);
    expect(result.edges).toEqual([{ linkId: '9', fromKey: 'K-1', toKey: 'K-2', type: 'FS', lagWorkDays: 0 }]);
    expect(result.truncated).toBe(false);
    expect(requestJira.mock.calls.map(([path]) => path)).toEqual(['/rest/api/3/search/jql', '/rest/api/3/search/jql']);
    expect(bodyOf(0).nextPageToken).toBeUndefined();
    expect(bodyOf(1).nextPageToken).toBe('p2');
  });

  it('stops at the limit and says so', async () => {
    requestJira.mockImplementation(async () => answer(200, { issues: [issue(1), issue(2), issue(3)], nextPageToken: 'more' }));
    const result = await searchIssues('project = K', { fields: FIELDS, blocks: BLOCKS, maxIssues: 2 });
    expect(result.tasks).toHaveLength(2);
    expect(result.truncated).toBe(true);
    expect(requestJira).toHaveBeenCalledTimes(1);
  });

  it('is not truncated when the last page exactly reaches the limit', async () => {
    requestJira.mockResolvedValueOnce(answer(200, { issues: [issue(1), issue(2)] }));
    expect((await searchIssues('x', { fields: FIELDS, blocks: null, maxIssues: 2 })).truncated).toBe(false);
  });

  it('reads dates, the active sprint and progress, and survives empty fields', () => {
    const task = toTask(
      issue(1, {
        summary: 'A',
        customfield_2: [
          { state: 'closed', startDate: '2026-11-01T00:00:00Z', endDate: '2026-11-10T00:00:00Z' },
          { state: 'future', startDate: '2027-01-01T00:00:00Z', endDate: '2027-01-10T00:00:00Z' },
          { state: 'active', startDate: '2026-12-14T00:00:00Z', endDate: '2026-12-25T00:00:00Z' },
        ],
        timetracking: { timeSpentSeconds: 3600, remainingEstimateSeconds: 10800 },
      }),
      FIELDS,
    );
    expect(task).toMatchObject({ startDay: null, inferredStartDay: day('2026-12-14'), progressPct: 25, estimateHours: 3 });
    expect(toTask(issue(2), FIELDS)).toMatchObject({ summary: '', parentKey: null, assigneeName: 'Unassigned', statusCategory: 'new' });
    expect(toTask(issue(3, { customfield_1: '2026-12-23', customfield_2: 'odd' }), FIELDS).startDay).toBe(day('2026-12-23'));
  });
});

describe('fields and link types', () => {
  const date = (id: string, name: string, custom?: string) => ({ id, name, schema: { type: 'date', custom } });

  it('prefers the chosen field, then Jira Plans, then the name', () => {
    const fields = [date('a', 'Start of support'), date('b', 'Start date'), date('c', 'Zielstart', 'com.atlassian.jpo:jpo-custom-field-baseline-start')];
    const config = { startFieldId: null, dueFieldId: 'duedate' };
    expect(mapFields(fields, { ...config, startFieldId: 'a' }).startFieldId).toBe('a');
    expect(mapFields(fields, config).startFieldId).toBe('c');
    expect(mapFields(fields.slice(0, 2), { ...config, startFieldId: 'deleted' }).startFieldId).toBe('b');
    expect(mapFields([], config).startFieldId).toBeNull();
  });

  it('finds Blocks in any language', () => {
    const german = { id: '10000', name: 'Blockiert', inward: 'wird blockiert', outward: 'blockiert' };
    const cloners = { id: '10001', name: 'Cloners', inward: 'is cloned by', outward: 'clones' };
    expect(findBlocksType([cloners, german], null)).toBe(german);
    expect(findBlocksType([cloners, german], 'Cloners')).toBe(cloners);
    expect(findBlocksType([cloners], null)).toBeNull();
  });

  it('understands named dependency types and ignores other links', () => {
    const named = (name: string) => dependencyTypeOf({ ...BLOCKS, id: '1', name }, BLOCKS);
    expect(['Start to Start', 'Finish-to-Finish', 'Gantt (SF)', 'Relates', 'Duplicate'].map(named)).toEqual(['SS', 'FF', 'SF', null, null]);
    expect(toEdges('K-1', [{ id: '1', type: { ...BLOCKS, id: '2', name: 'Relates' }, outwardIssue: { key: 'K-2' } }], BLOCKS)).toEqual([]);
  });

  it('creates a link with the blocker as the inward issue and returns what Jira stored', async () => {
    requestJira
      .mockResolvedValueOnce(answer(201))
      .mockResolvedValueOnce(answer(200, { fields: { issuelinks: [{ id: '77', type: BLOCKS, outwardIssue: { key: 'K-2' } }] } }));
    expect((await createLink('K-1', 'K-2', BLOCKS)).linkId).toBe('77');
    expect(bodyOf(0)).toEqual({ type: { name: 'Blocks' }, inwardIssue: { key: 'K-1' }, outwardIssue: { key: 'K-2' } });
  });
});

describe('writer', () => {
  it('waits as long as Jira asks on 429, then succeeds', async () => {
    vi.useFakeTimers();
    requestJira.mockResolvedValueOnce(answer(429, {}, { 'retry-after': '7' })).mockResolvedValueOnce(answer(204));
    const writing = writeDates([{ key: 'K-1', endDay: day('2026-12-24') }], FIELDS);
    await vi.advanceTimersByTimeAsync(6_900);
    expect(requestJira).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(200);
    expect(await writing).toEqual([{ key: 'K-1', error: null }]);
    vi.useRealTimers();
  });

  it('gives up after three retries', async () => {
    vi.useFakeTimers();
    requestJira.mockImplementation(async () => answer(429));
    const writing = writeDates([{ key: 'K-1', endDay: 1 }], FIELDS);
    await vi.advanceTimersByTimeAsync(60_000);
    expect((await writing)[0]!.error).toContain('limiting requests');
    expect(requestJira).toHaveBeenCalledTimes(4);
    vi.useRealTimers();
  });

  it('runs at most five at a time, keeps order and explains each failure', async () => {
    let running = 0;
    let most = 0;
    requestJira.mockImplementation(async (path: string) => {
      most = Math.max(most, ++running);
      await new Promise((resolve) => setTimeout(resolve, 2));
      running--;
      if (path.endsWith('K-3')) return answer(403, { errorMessages: ['no'] });
      if (path.endsWith('K-4')) return answer(404);
      if (path.endsWith('K-5')) return answer(400, { errors: { customfield_1: 'Field cannot be set. It is not on the appropriate screen' } });
      return answer(204);
    });
    const results = await writeDates(Array.from({ length: 12 }, (_, i) => ({ key: `K-${i}`, startDay: null })), FIELDS);
    expect(most).toBe(5);
    expect(results.map((result) => result.key)).toEqual(Array.from({ length: 12 }, (_, i) => `K-${i}`));
    expect(results.filter((result) => result.error).map((result) => result.key)).toEqual(['K-3', 'K-4', 'K-5']);
    expect(results[5]!.error).toContain('Start date cannot be edited');
    expect(bodyOf(0)).toEqual({ fields: { customfield_1: null } });
  });
});
