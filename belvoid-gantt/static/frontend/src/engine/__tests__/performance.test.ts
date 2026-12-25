import { expect, it } from 'vitest';
import { WorkCalendar } from '../calendar';
import { cascade } from '../cascade';
import { computeCpm } from '../cpm';
import { buildGraph } from '../graph';
import { computeRollup } from '../rollup';
import { computeSchedule, moveEdits, stageDates } from '../../store/schedule';
import type { DepType } from '../types';
import { computeWorkload } from '../workload';
import { MON_FRI, day, link, task } from './helpers';

function largePlan() {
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

  return { first, tasks, links };
}

/** The median of the warm rounds: one garbage collection on a busy CI machine is not a regression. */
function medianOf(rounds: number, run: (round: number) => void): number {
  const times: number[] = [];
  for (let round = 0; round < rounds; round++) {
    const started = performance.now();
    run(round);
    times.push(performance.now() - started);
  }
  const warm = times.slice(rounds / 3).sort((a, b) => a - b);
  return warm[warm.length >> 1]!;
}

// The spec's limit, for what happens each time a dragged bar reaches another day.
it('recalculates 2,000 tasks and 3,000 links in under 5 ms while dragging', () => {
  const { tasks, links } = largePlan();
  const calendar = new WorkCalendar(MON_FRI);
  const input = { live: tasks, edges: links, pending: new Map(), calendar, autoCascade: true, hasStartField: true };
  const median = medianOf(90, (round) => {
    const edits = moveEdits(tasks, 'P-7', 20 + (round % 30), false, calendar);
    const pending = stageDates(input, edits, 'drag');
    const { cpm } = computeSchedule(tasks, links, pending, calendar);
    expect(pending.size).toBeGreaterThan(100);
    expect(cpm.cycleEdges).toHaveLength(0);
  });
  console.log(`one step of a drag: ${median.toFixed(2)} ms`);
  expect(median).toBeLessThan(5);
});

// After loading or changing links: nothing can be reused. Twice the limit, as nobody is dragging then.
it('schedules a plan of that size from scratch in under 10 ms', () => {
  const { first, tasks, links } = largePlan();
  const calendar = new WorkCalendar(MON_FRI);
  const median = medianOf(60, () => {
    const graph = buildGraph(tasks, links);
    computeCpm(tasks, graph, calendar);
    expect(cascade(tasks, graph, calendar).size).toBeGreaterThan(500);
    computeRollup(tasks, graph.indexOf, calendar);
    computeWorkload(tasks, calendar, first, first + 400, 8);
  });
  console.log(`from scratch: ${median.toFixed(2)} ms`);
  expect(median).toBeLessThan(10);
});
