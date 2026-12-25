import { describe, expect, it } from 'vitest';
import { calendar, day, link, task } from '../../engine/__tests__/helpers';
import { autoSchedule, familyOf, firstDates, movedBy, planUnscheduled, pushFrom, stageDates, type StageInput } from '../schedule';

const live = [
  task('A', '2026-12-07', '2026-12-09'),
  task('B', '2026-12-10', '2026-12-11'),
  task('C', '2026-12-14', '2026-12-14'),
];
const input = (extra: Partial<StageInput> = {}): StageInput => ({
  live,
  edges: [link('A', 'B'), link('B', 'C')],
  pending: new Map(),
  calendar: calendar(),
  autoCascade: true,
  hasStartField: true,
  ...extra,
});
const dates = (start: string, end: string) => ({ startDay: day(start), endDay: day(end) });

describe('staging', () => {
  it('pushes successors across the weekend and remembers the live dates', () => {
    const pending = stageDates(input(), new Map([['A', dates('2026-12-09', '2026-12-11')]]), 'drag');
    expect(pending.get('B')).toMatchObject({ newStartDay: day('2026-12-14'), newEndDay: day('2026-12-15'), source: 'cascade' });
    expect(pending.get('C')).toMatchObject({ newStartDay: day('2026-12-16'), oldStartDay: day('2026-12-14') });
    expect(pending.get('A')!.source).toBe('drag');
  });

  it('leaves successors alone with auto-cascade off, until asked', () => {
    const edits = new Map([['A', dates('2026-12-09', '2026-12-11')]]);
    const pending = stageDates(input({ autoCascade: false }), edits, 'drag');
    expect([...pending.keys()]).toEqual(['A']);
    expect([...pushFrom(input({ pending }), 'A').keys()].sort()).toEqual(['A', 'B', 'C']);
    expect(autoSchedule(input({ pending })).get('B')!.source).toBe('schedule');
  });

  it('drops a change that lands back on the live dates', () => {
    const away = stageDates(input(), new Map([['C', dates('2026-12-16', '2026-12-16')]]), 'drag');
    expect(away.size).toBe(1);
    expect(stageDates(input({ pending: away }), new Map([['C', dates('2026-12-14', '2026-12-14')]]), 'drag').size).toBe(0);
  });

  it('never stages a start date on a site that has no field for it', () => {
    const pending = stageDates(input({ hasStartField: false }), new Map([['C', dates('2026-12-16', '2026-12-17')]]), 'drag');
    expect(pending.get('C')).toMatchObject({ newStartDay: day('2026-12-14'), newEndDay: day('2026-12-17') });
  });

  it('ignores keys that are no longer loaded', () => {
    expect(stageDates(input(), new Map([['GONE', dates('2026-12-16', '2026-12-16')]]), 'drag').size).toBe(0);
  });
});

describe('moving', () => {
  it('keeps the length in work days and starts on a work day', () => {
    expect(movedBy(live[0]!, 5, calendar())).toEqual(dates('2026-12-14', '2026-12-16')); // Saturday -> Monday
  });

  it('leaves a missing date missing', () => {
    expect(movedBy(task('D', null, '2026-12-14'), 1, calendar())).toEqual({ startDay: null, endDay: day('2026-12-15') });
  });

  it('finds whole families, even with circular parents', () => {
    const tasks = [task('E', null, null, { parentKey: 'G' }), task('F', null, null, { parentKey: 'E' }), task('G', null, null, { parentKey: 'F' })];
    expect(familyOf(tasks, 'E').map((t) => t.key)).toEqual(['E', 'F', 'G']);
    expect(familyOf(tasks, 'none')).toEqual([]);
  });

  it('gives a first length from the estimate', () => {
    const estimated = task('H', null, null, { estimateHours: 17 });
    expect(firstDates(estimated, day('2026-12-12'), calendar(), 8)).toEqual(dates('2026-12-14', '2026-12-16'));
  });
});

describe('planning unscheduled work', () => {
  const asha = { assigneeId: 'asha' };
  const plan = (tasks: StageInput['live'], extra: Partial<StageInput> = {}) =>
    planUnscheduled(input({ live: tasks, edges: [], ...extra }), day('2026-12-12'), 8); // a Saturday

  it('waits for predecessors, uses estimates and starts no earlier than today', () => {
    const pending = plan([task('A', null, null, { estimateHours: 24 }), task('B', null, null)], { edges: [link('A', 'B')], autoCascade: false });
    expect(pending.get('A')).toMatchObject({ newStartDay: day('2026-12-14'), newEndDay: day('2026-12-16'), source: 'schedule' });
    expect(pending.get('B')).toMatchObject({ newStartDay: day('2026-12-17'), newEndDay: day('2026-12-17') });
  });

  it('gives a person one issue at a time, around the work they already have', () => {
    const pending = plan([
      task('A', '2026-12-15', '2026-12-16', asha),
      task('B', null, null, { ...asha, estimateHours: 16 }),
      task('C', null, null, { ...asha, estimateHours: 8 }),
      task('D', null, null, { estimateHours: 8 }),
    ]);
    expect(pending.has('A')).toBe(false);
    expect(pending.get('B')).toMatchObject({ newStartDay: day('2026-12-17'), newEndDay: day('2026-12-18') });
    expect(pending.get('C')).toMatchObject({ newStartDay: day('2026-12-14') }); // fits in the gap
    expect(pending.get('D')).toMatchObject({ newStartDay: day('2026-12-14') });
  });

  it('leaves parents and finished work alone, and honours a later sprint', () => {
    const pending = plan([
      task('E', null, null, { hierarchyLevel: 1 }),
      task('F', null, null, { parentKey: 'E', inferredStartDay: day('2026-12-21') }),
      task('G', null, null, { statusCategory: 'done' }),
    ]);
    expect([...pending.keys()]).toEqual(['F']);
    expect(pending.get('F')!.newStartDay).toBe(day('2026-12-21'));
  });

  it('ends on circular links and without a Start Date field', () => {
    const pending = plan([task('A', null, null), task('B', null, null)], { edges: [link('A', 'B'), link('B', 'A')], hasStartField: false });
    expect(pending.get('A')).toMatchObject({ newStartDay: null, newEndDay: day('2026-12-14') });
    expect(pending.size).toBe(2);
  });
});
