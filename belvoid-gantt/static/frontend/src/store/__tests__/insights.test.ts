import { describe, expect, it } from 'vitest';
import { barColors } from '../../chart/colors';
import { buildRows } from '../../chart/layout';
import { DARK_THEME, LIGHT_THEME } from '../../chart/theme';
import { calendar, day, link, task } from '../../engine/__tests__/helpers';
import { insightsOf, matchesQuick } from '../insights';
import { computeSchedule, moveEdits } from '../schedule';

const today = day('2026-12-23');
const tasks = [
  task('EPIC', null, '2026-12-01', { hierarchyLevel: 1 }),
  task('LATE', '2026-12-14', '2026-12-22', { parentKey: 'EPIC' }),
  task('TODAY', '2026-12-21', '2026-12-23', { parentKey: 'EPIC' }),
  task('DONE', '2026-12-07', '2026-12-08', { parentKey: 'EPIC', statusCategory: 'done', progressPct: 100, estimateHours: 32 }),
  task('END', '2026-12-28', '2026-12-30', { assigneeId: 'a', assigneeName: 'Asha' }),
  task('NONE', null, null),
];
const schedule = computeSchedule(tasks, [link('TODAY', 'END')], new Map(), calendar());

describe('insights', () => {
  it('counts issues that carry work: no parents, nothing finished, due today is not late', () => {
    const keys = (filter: 'overdue' | 'critical' | 'unscheduled') =>
      tasks.filter((_, i) => matchesQuick(schedule, i, filter, today)).map((t) => t.key);
    expect(keys('overdue')).toEqual(['LATE']);
    expect(keys('critical')).toEqual(['END']);
    expect(keys('unscheduled')).toEqual(['NONE']);
    expect(insightsOf(schedule, today)).toMatchObject({ overdue: 1, critical: 1, unscheduled: 1, finish: day('2026-12-30') });
  });

  it('weighs progress by size and handles an empty plan', () => {
    // Done 32 h of 32 + 56 + 24 + 24 + 8.
    expect(insightsOf(schedule, today).progress).toBe(22);
    expect(insightsOf(computeSchedule([], [], new Map(), calendar()), today)).toMatchObject({ finish: null, progress: 0 });
  });

  it('keeps the parents of filtered issues, also when they are collapsed', () => {
    const { indexOf } = schedule.graph;
    const rows = buildRows(tasks, indexOf, new Set(['EPIC']), '', (i) => matchesQuick(schedule, i, 'overdue', today));
    expect(rows.map((row) => tasks[row.index]!.key)).toEqual(['EPIC', 'LATE']);
  });
});

describe('bar colours', () => {
  const people = Array.from({ length: 9 }, (_, i) => task(`P${i}`, null, null, { assigneeId: `u${i}`, assigneeName: `Person ${i}` }));

  it('never repeats a colour: people beyond the palette share the grey', () => {
    const colors = barColors([...people, task('X', null, null)], 'person');
    const used = people.map((t) => colors.colorOf!(t, LIGHT_THEME));
    expect(new Set(used.slice(0, 7)).size).toBe(7);
    expect(used.slice(7)).toEqual([LIGHT_THEME.baseline, LIGHT_THEME.baseline]);
    expect(colors.legend(LIGHT_THEME, true).at(-1)!.label).toBe('Others and unassigned');
  });

  it('leaves out critical in the legend when it is not shown', () => {
    expect(barColors(tasks, 'schedule').legend(DARK_THEME, false).map((entry) => entry.label)).toEqual(['Planned', 'Done']);
  });
});

it('moves the open work of an epic, but not what is finished', () => {
  expect([...moveEdits(tasks, 'EPIC', 7, true, calendar()).keys()]).toEqual(['EPIC', 'LATE', 'TODAY']);
  expect([...moveEdits(tasks, 'LATE', 7, false, calendar()).keys()]).toEqual(['LATE']);
});
