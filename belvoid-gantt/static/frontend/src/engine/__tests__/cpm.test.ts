import { describe, expect, it } from 'vitest';
import { formatDay } from '../calendar';
import { computeCpm } from '../cpm';
import { buildGraph } from '../graph';
import { NO_DAY, type DependencyEdge, type GanttTask } from '../types';
import { calendar, link, task } from './helpers';

const iso = (value: number) => (value === NO_DAY ? '-' : formatDay(value));
const run = (tasks: GanttTask[], links: DependencyEdge[]) => {
  const cpm = computeCpm(tasks, buildGraph(tasks, links), calendar());
  const by = <T>(read: (i: number) => T) => Object.fromEntries(tasks.map((t, i) => [t.key, read(i)]));
  return {
    cpm,
    floats: by((i) => cpm.totalFloat[i]!),
    critical: tasks.filter((_, i) => cpm.isCritical[i]).map((t) => t.key).join(''),
    es: by((i) => iso(cpm.es[i]!)),
    lf: by((i) => iso(cpm.lf[i]!)),
  };
};

describe('computeCpm', () => {
  it('finds the longest path and the float beside it', () => {
    // A(2) -> B(4) -> D(1); A -> C(1) -> D, so C can slip three days.
    const tasks = [
      task('A', '2026-12-21', '2026-12-22'),
      task('B', '2026-12-23', '2026-12-28'),
      task('C', '2026-12-23', '2026-12-23'),
      task('D', '2026-12-29', '2026-12-29'),
    ];
    const result = run(tasks, [link('A', 'B'), link('A', 'C'), link('B', 'D'), link('C', 'D')]);
    expect(result.critical).toBe('ABD');
    expect(result.floats).toEqual({ A: 0, B: 0, C: 3, D: 0 });
    expect(result.lf.C).toBe('2026-12-28');
  });
  it('counts a planned gap as float of the task before it', () => {
    const tasks = [task('A', '2026-12-21', '2026-12-22'), task('B', '2026-12-28', '2026-12-29')];
    expect(run(tasks, [link('A', 'B')]).floats).toEqual({ A: 3, B: 0 });
  });
  it('pushes the earliest start past a violated link', () => {
    const tasks = [task('A', '2026-12-21', '2026-12-25'), task('B', '2026-12-22', '2026-12-22')];
    const result = run(tasks, [link('A', 'B')]);
    expect(result.es.B).toBe('2026-12-28');
    expect(result.critical).toBe('AB');
  });
  it.each([
    ['SS', 1, 'AB'],
    ['FF', 0, 'AB'],
    ['SF', 5, 'AB'],
  ] as const)('works backwards through %s links', (type, lag, critical) => {
    // B is pushed until the link is tight and then ends the plan.
    const tasks = [task('A', '2026-12-21', '2026-12-23'), task('B', '2026-12-21', '2026-12-23')];
    const result = run(tasks, [link('A', 'B', type, lag)]);
    expect(result.critical).toBe(critical);
    expect(result.floats).toEqual({ A: 0, B: 0 });
  });
  it('measures float against the end of the whole plan', () => {
    const tasks = [task('A', '2026-12-21', '2026-12-21'), task('Z', '2026-12-21', '2026-12-25')];
    expect(run(tasks, []).floats).toEqual({ A: 4, Z: 0 });
  });
  it('never marks finished work as critical', () => {
    const tasks = [
      task('A', '2026-12-21', '2026-12-22', { statusCategory: 'done' }),
      task('B', '2026-12-23', '2026-12-24'),
    ];
    expect(run(tasks, [link('A', 'B')]).critical).toBe('B');
  });
  it('leaves out tasks without dates and parents without links', () => {
    const tasks = [
      task('E', '2026-12-01', '2027-06-30', { hierarchyLevel: 1 }),
      task('A', '2026-12-21', '2026-12-22', { parentKey: 'E' }),
      task('N', null, null),
    ];
    const result = run(tasks, [link('N', 'A')]);
    expect(result.critical).toBe('A');
    expect(result.floats).toEqual({ E: NO_DAY, A: 0, N: NO_DAY });
  });
  it('still computes the rest when two tasks block each other', () => {
    const tasks = [
      task('A', '2026-12-21', '2026-12-22'),
      task('B', '2026-12-21', '2026-12-22'),
      task('C', '2026-12-23', '2026-12-24'),
    ];
    const result = run(tasks, [link('A', 'B'), link('B', 'A'), link('B', 'C')]);
    expect(result.cpm.cycleEdges).toHaveLength(2);
    expect(result.critical).toBe('BC');
  });
  it('handles an empty plan', () => {
    expect(run([], []).critical).toBe('');
  });
});
