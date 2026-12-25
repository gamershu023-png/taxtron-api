// Questions a planner asks first: when does it end, what is late, what decides the end, what has no dates.
import { NO_DAY, spanOf, type EpochDay } from '../engine/types';
import type { Schedule } from './schedule';

export type QuickFilter = 'overdue' | 'critical' | 'unscheduled';

/** Parents mirror the issues below them, so only the issues that carry the work are counted. */
export function matchesQuick(schedule: Schedule, index: number, filter: QuickFilter, today: EpochDay): boolean {
  if (schedule.rollup.childCount[index]! > 0) return false;
  const task = schedule.tasks[index]!;
  if (task.statusCategory === 'done') return false;
  if (filter === 'critical') return schedule.cpm.isCritical[index] === 1;
  const span = spanOf(task);
  return filter === 'unscheduled' ? span === null : span !== null && span.end < today;
}

export interface Insights extends Record<QuickFilter, number> {
  /** Last day of the plan; null when nothing has dates. */
  finish: EpochDay | null;
  /** 0-100, weighted by size. */
  progress: number;
}

export function insightsOf(schedule: Schedule, today: EpochDay): Insights {
  const { tasks, rollup, graph } = schedule;
  const result: Insights = { finish: null, progress: 0, overdue: 0, critical: 0, unscheduled: 0 };
  let weight = 0;
  let done = 0;
  tasks.forEach((task, i) => {
    for (const filter of ['overdue', 'critical', 'unscheduled'] as const) {
      if (matchesQuick(schedule, i, filter, today)) result[filter]++;
    }
    const isRoot = task.parentKey === null || !graph.indexOf.has(task.parentKey);
    if (!isRoot) return;
    const end = rollup.end[i]!;
    if (end !== NO_DAY && (result.finish === null || end > result.finish)) result.finish = end;
    weight += rollup.weight[i]!;
    done += rollup.weight[i]! * rollup.progress[i]!;
  });
  result.progress = weight > 0 ? Math.floor(done / weight) : 0; // 99.6 % is not finished
  return result;
}
