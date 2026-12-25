import { describe, expect, it } from 'vitest';
import { formatDay } from '../calendar';
import { buildGraph } from '../graph';
import { computeRollup } from '../rollup';
import { NO_DAY, type GanttTask } from '../types';
import { computeWorkload } from '../workload';
import { calendar, day, task } from './helpers';

const rollup = (tasks: GanttTask[]) => computeRollup(tasks, buildGraph(tasks, []).indexOf, calendar());

describe('computeRollup', () => {
  it('spans children across two levels, in any order', () => {
    const tasks = [
      task('SUB', '2026-12-28', '2027-01-05', { parentKey: 'STORY' }),
      task('EPIC', null, null),
      task('STORY', '2026-12-21', '2026-12-22', { parentKey: 'EPIC' }),
    ];
    const { start, end, childCount } = rollup(tasks);
    expect([start[1]!, end[1]!].map(formatDay)).toEqual(['2026-12-21', '2027-01-05']);
    expect([...childCount]).toEqual([0, 1, 1]);
  });
  it('weights progress by estimate', () => {
    const tasks = [
      task('E', null, null),
      task('A', null, null, { parentKey: 'E', progressPct: 100, estimateHours: 30 }),
      task('B', null, null, { parentKey: 'E', progressPct: 0, estimateHours: 10 }),
    ];
    expect(rollup(tasks).progress[0]).toBe(75);
  });
  it('weights by duration when there is no estimate', () => {
    const tasks = [
      task('E', null, null),
      task('A', '2026-12-21', '2026-12-21', { parentKey: 'E', progressPct: 100 }),
      task('B', '2026-12-21', '2026-12-23', { parentKey: 'E' }),
    ];
    expect(rollup(tasks).progress[0]).toBe(25);
  });
  it('leaves an undated family undated and ignores parents that are not loaded', () => {
    const { start } = rollup([task('E', null, null), task('A', null, null, { parentKey: 'E' }), task('B', null, null, { parentKey: 'X' })]);
    expect(start[0]).toBe(NO_DAY);
  });
});

describe('computeWorkload', () => {
  const asha = { assigneeId: '1', assigneeName: 'Asha' };
  const run = (tasks: GanttTask[]) => computeWorkload(tasks, calendar(), day('2026-12-24'), day('2026-12-28'), 8);

  it('spreads the estimate over work days and skips the weekend', () => {
    const load = run([task('A', '2026-12-24', '2026-12-28', { ...asha, estimateHours: 12 })]);
    expect([...load.hours]).toEqual([4, 4, 0, 0, 4]);
    expect([...load.overloaded]).toEqual([0, 0, 0, 0, 0]);
  });
  it('flags days above capacity, not days exactly at it', () => {
    const load = run([
      task('A', '2026-12-24', '2026-12-25', { ...asha, estimateHours: 16 }),
      task('B', '2026-12-25', '2026-12-25', { ...asha, estimateHours: 1 }),
    ]);
    expect([...load.overloaded]).toEqual([0, 1, 0, 0, 0]);
  });
  it('counts tasks without an estimate but gives them no hours', () => {
    const load = run([task('A', '2026-12-24', '2026-12-24', asha)]);
    expect(load.taskCounts[0]).toBe(1);
    expect(load.hours[0]).toBe(0);
  });
  it('skips finished tasks and parents, and clips to the window', () => {
    const load = run([
      task('P', '2026-12-24', '2026-12-25', { ...asha, estimateHours: 99 }),
      task('A', '2026-12-01', '2027-01-31', { ...asha, parentKey: 'P' }),
      task('D', '2026-12-24', '2026-12-24', { ...asha, statusCategory: 'done' }),
    ]);
    expect([...load.taskCounts]).toEqual([1, 1, 0, 0, 1]);
  });
  it('sorts people by name, with unassigned work last and never overloaded', () => {
    const load = run([
      task('A', '2026-12-24', '2026-12-24', { estimateHours: 50 }),
      task('B', '2026-12-24', '2026-12-24', { assigneeId: '2', assigneeName: 'Zoe' }),
      task('C', '2026-12-24', '2026-12-24', asha),
    ]);
    expect(load.people.map((p) => p.name)).toEqual(['Asha', 'Zoe', 'Unassigned']);
    expect(load.overloaded.includes(1)).toBe(false);
  });
});
