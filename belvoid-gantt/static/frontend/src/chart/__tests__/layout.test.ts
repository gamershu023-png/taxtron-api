import { describe, expect, it } from 'vitest';
import { calendar, day, task } from '../../engine/__tests__/helpers';
import { computeSchedule } from '../../store/schedule';
import { ROW_HEIGHT, buildRows, buildScale, dayAt, hitTest, ticks, xOf } from '../layout';

const tasks = [
  task('LOOSE', null, null),
  task('EPIC', null, null, { hierarchyLevel: 1 }),
  task('S1', '2026-12-07', '2026-12-11', { parentKey: 'EPIC', summary: 'Login page' }),
  task('S2', '2026-12-14', '2026-12-14', { parentKey: 'EPIC', isMilestone: true }),
  task('ORPHAN', '2026-12-08', '2026-12-08', { parentKey: 'NOT-LOADED' }),
];
const schedule = computeSchedule(tasks, [], new Map(), calendar());
const { indexOf } = schedule.graph;
const keys = (collapsed: string[] = [], search = '') =>
  buildRows(tasks, indexOf, new Set(collapsed), search).map((row) => `${'>'.repeat(row.depth)}${tasks[row.index]!.key}`);

describe('rows', () => {
  it('puts epics first and keeps issues whose parent is not loaded', () => {
    expect(keys()).toEqual(['EPIC', '>S1', '>S2', 'LOOSE', 'ORPHAN']);
    expect(keys(['EPIC'])).toEqual(['EPIC', 'LOOSE', 'ORPHAN']);
  });

  it('searches inside collapsed parents', () => {
    expect(keys(['EPIC'], ' login')).toEqual(['EPIC', '>S1']);
    expect(keys([], 'nothing like this')).toEqual([]);
  });
});

describe('time scale', () => {
  it('converts days and pixels both ways', () => {
    const scale = buildScale(tasks, day('2026-12-10'), 'week', 800);
    expect(dayAt(scale, xOf(scale, day('2026-12-11')))).toBe(day('2026-12-11'));
    expect(dayAt(scale, xOf(scale, day('2026-12-11')) + 15.9)).toBe(day('2026-12-11'));
  });

  it('fits everything into the width, leaving room for the last label', () => {
    const scale = buildScale(tasks, day('2030-01-01'), 'fit', 1000);
    expect(xOf(scale, day('2026-12-15'))).toBeLessThanOrEqual(870);
    expect(xOf(scale, day('2026-12-07'))).toBeGreaterThan(0);
    expect(buildScale([], day('2026-12-10'), 'fit', 1000).days).toBeGreaterThan(30);
  });

  it('labels weeks from Monday and carries months over the year', () => {
    expect(ticks('week', day('2026-12-30'), day('2027-01-05')).map((t) => t.label)).toEqual(['28 Dec', '4 Jan']);
    expect(ticks('month', day('2026-12-30'), day('2027-01-05')).map((t) => t.label)).toEqual(['Dec 2026', 'Jan 2027']);
    expect(ticks('quarter', day('2026-12-30'), day('2027-01-05')).map((t) => t.label)).toEqual(['Q4', 'Q1']);
  });
});

describe('hit test', () => {
  const today = day('2026-12-10');
  const scale = buildScale(tasks, today, 'week', 800);
  const rows = buildRows(tasks, indexOf, new Set());
  const at = (row: number, x: number) => hitTest(schedule, rows, scale, today, x, (row + 0.5) * ROW_HEIGHT);
  const left = xOf(scale, day('2026-12-07'));
  const right = xOf(scale, day('2026-12-12'));

  it('tells the edges, the middle and the link handle apart', () => {
    expect([left + 3, left + 40, right - 3, right + 8, right + 30].map((x) => at(1, x)?.part)).toEqual(['start', 'move', 'end', 'link', undefined]);
  });

  it('cannot resize a summary or a milestone, and offers a schedule button', () => {
    expect(at(0, left + 1)?.part).toBe('move');
    expect(at(2, xOf(scale, day('2026-12-14')) + 1)?.part).toBe('move');
    expect(at(3, xOf(scale, today) + 5)?.part).toBe('schedule');
    expect(at(99, left)).toBeNull();
  });
});
