import { expect, it } from 'vitest';
import { WorkCalendar } from '../calendar';
import { cascade } from '../cascade';
import { computeCpm } from '../cpm';
import { buildGraph } from '../graph';
import { computeRollup } from '../rollup';
import type { DepType } from '../types';
import { computeWorkload } from '../workload';
import { MON_FRI, day, link, task } from './helpers';

it('recalculates 2,000 tasks and 3,000 links in under 5 ms', () => {
  const first = day('2026-12-21');
  const types: DepType[] = ['FS', 'FS', 'FS', 'SS', 'FF', 'SF'];
  const tasks = Array.from({ length: 2_000 }, (_, i) => ({
    ...task(`P-${i}`, null, null),
    parentKey: i % 20 === 0 ? null : `P-${i - (i % 20)}`,
    startDay: first + Math.floor(i / 8),
    endDay: first + Math.floor(i / 8) + (i % 9),
    assigneeId: `u${i % 25}`,
    assigneeName: `User ${i % 25}`,
    estimateHours: (i % 5) * 4,
  }));
  const links = Array.from({ length: 3_000 }, (_, i) => {
    const from = (i * 7) % 1_950;
    return link(`P-${from}`, `P-${from + 1 + (i % 45)}`, types[i % 6], i % 3);
  });

  const calendar = new WorkCalendar(MON_FRI);
  const times: number[] = [];
  for (let round = 0; round < 60; round++) {
    const started = performance.now();
    const graph = buildGraph(tasks, links);
    const cpm = computeCpm(tasks, graph, calendar);
    const moved = cascade(tasks, graph, calendar);
    computeRollup(tasks, graph.indexOf, calendar);
    computeWorkload(tasks, calendar, first, first + 400, 8);
    times.push(performance.now() - started);
    expect(cpm.cycleEdges).toHaveLength(0);
    expect(moved.size).toBeGreaterThan(500);
  }
  // The median of the warm rounds: one garbage collection on a busy CI machine is not a regression.
  const median = times.slice(20).sort((a, b) => a - b)[20]!;
  console.log(`full recalculation: ${median.toFixed(2)} ms median, ${times[0]!.toFixed(2)} ms cold`);
  expect(median).toBeLessThan(5);
});
