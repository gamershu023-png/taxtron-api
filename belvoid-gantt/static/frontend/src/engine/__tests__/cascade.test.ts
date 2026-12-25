import { describe, expect, it } from 'vitest';
import { formatDay } from '../calendar';
import { cascade, moveDates, type CascadeOptions } from '../cascade';
import { buildGraph } from '../graph';
import type { DependencyEdge, GanttTask } from '../types';
import { calendar, day, link, task } from './helpers';

const run = (tasks: GanttTask[], links: DependencyEdge[], options?: CascadeOptions) =>
  Object.fromEntries(
    [...cascade(tasks, buildGraph(tasks, links), calendar(), options)].map(([key, { start, end }]) => [
      key,
      `${formatDay(start)}..${formatDay(end)}`,
    ]),
  );

describe('cascade', () => {
  // A: Mon 21 - Wed 23 Dec. B: Mon 21 - Tue 22 Dec (two work days).
  const a = task('A', '2026-12-21', '2026-12-23');
  const b = task('B', '2026-12-21', '2026-12-22');

  it('FS starts the successor on the next work day and keeps its duration', () => {
    expect(run([a, b], [link('A', 'B')])).toEqual({ B: '2026-12-24..2026-12-25' });
  });
  it('FS adds lag in work days, across a weekend', () => {
    expect(run([a, b], [link('A', 'B', 'FS', 2)])).toEqual({ B: '2026-12-28..2026-12-29' });
  });
  it('FS accepts a lead (negative lag)', () => {
    expect(run([a, b], [link('A', 'B', 'FS', -1)])).toEqual({ B: '2026-12-23..2026-12-24' });
  });
  it('SS aligns starts', () => {
    expect(run([a, b], [link('A', 'B', 'SS')])).toEqual({});
    expect(run([a, b], [link('A', 'B', 'SS', 1)])).toEqual({ B: '2026-12-22..2026-12-23' });
  });
  it('FF aligns ends and keeps the duration', () => {
    expect(run([a, b], [link('A', 'B', 'FF')])).toEqual({ B: '2026-12-22..2026-12-23' });
    expect(run([a, b], [link('A', 'B', 'FF', 2)])).toEqual({ B: '2026-12-24..2026-12-25' });
  });
  it('SF makes the end wait for the predecessor start', () => {
    expect(run([a, b], [link('A', 'B', 'SF')])).toEqual({});
    expect(run([a, b], [link('A', 'B', 'SF', 3)])).toEqual({ B: '2026-12-23..2026-12-24' });
  });
  it('runs down a chain and takes the latest of several predecessors', () => {
    const c = task('C', '2026-12-21', '2026-12-21');
    expect(run([a, b, c], [link('A', 'B'), link('B', 'C'), link('A', 'C')])).toEqual({
      B: '2026-12-24..2026-12-25',
      C: '2026-12-28..2026-12-28',
    });
  });
  it('never pulls work earlier', () => {
    expect(run([a, task('B', '2027-01-11', '2027-01-12')], [link('A', 'B')])).toEqual({});
  });
  it('leaves finished work alone unless asked', () => {
    const done = { ...b, statusCategory: 'done' as const };
    expect(run([a, done], [link('A', 'B')])).toEqual({});
    expect(run([a, done], [link('A', 'B')], { includeDone: true })).toHaveProperty('B');
  });
  it('skips tasks without dates', () => {
    expect(run([a, task('B', null, null)], [link('A', 'B')])).toEqual({});
    expect(run([task('A', null, null), b], [link('A', 'B')])).toEqual({});
  });
  it('with pinned tasks, moves only what is downstream of them', () => {
    const x = task('X', '2026-12-21', '2026-12-23');
    const y = task('Y', '2026-12-21', '2026-12-22');
    const links = [link('A', 'B'), link('X', 'Y')];
    expect(Object.keys(run([a, b, x, y], links, { pinned: new Set(['A']) }))).toEqual(['B']);
    expect(run([a, b], [link('A', 'B')], { pinned: new Set(['B']) })).toEqual({});
  });
  it('terminates on circular links', () => {
    expect(run([a, b], [link('A', 'B'), link('B', 'A')])).toEqual({});
  });
  it('leaves every link satisfied after one pass, for all types', () => {
    const tasks = Array.from({ length: 60 }, (_, i) => task(`T-${i}`, '2026-12-21', `2026-12-${22 + (i % 4)}`));
    const types = ['FS', 'SS', 'FF', 'SF'] as const;
    const links = tasks.slice(3).flatMap((t, i) => [link(`T-${i}`, t.key, types[i % 4], i % 3), link(`T-${i + 1}`, t.key)]);
    const moved = cascade(tasks, buildGraph(tasks, links), calendar());
    const after = tasks.map((t) => {
      const span = moved.get(t.key);
      return span ? { ...t, startDay: span.start, endDay: span.end } : t;
    });
    expect(moved.size).toBeGreaterThan(40);
    expect(run(after, links)).toEqual({});
  });
});

describe('moveDates', () => {
  it('does not invent a date the issue never had', () => {
    const span = { start: day('2026-12-24'), end: day('2026-12-24') };
    expect(moveDates(task('A', null, '2026-12-21'), span)).toEqual({ startDay: null, endDay: span.end });
    expect(moveDates(task('A', '2026-12-21', null), span)).toEqual({ startDay: span.start, endDay: null });
    expect(moveDates(task('A', null, null), span)).toEqual({ startDay: span.start, endDay: span.end });
  });
});
