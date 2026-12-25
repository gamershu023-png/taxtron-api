import type { WorkCalendar } from './calendar';
import { NO_DAY, spanOf, type GanttTask } from './types';

export interface Rollup {
  /** Span of a task and everything below it, NO_DAY when nothing there has dates. */
  start: Int32Array;
  end: Int32Array;
  /** 0-100. Parents: average of their children, weighted by size. */
  progress: Float32Array;
  childCount: Int32Array;
  /** Size in hours, from estimates or bar lengths. Parents: sum of their children. */
  weight: Float64Array;
}

/** Bottom-up spans and progress for every level of the hierarchy. */
export function computeRollup(
  tasks: readonly GanttTask[],
  indexOf: ReadonlyMap<string, number>,
  calendar: WorkCalendar,
): Rollup {
  const n = tasks.length;
  const start = new Int32Array(n).fill(NO_DAY);
  const end = new Int32Array(n).fill(NO_DAY);
  const progress = new Float32Array(n);
  const childCount = new Int32Array(n);
  const parent = new Int32Array(n).fill(-1);
  const weight = new Float64Array(n);
  const childWeight = new Float64Array(n);
  const childProgress = new Float64Array(n);

  for (let i = 0; i < n; i++) {
    const task = tasks[i]!;
    const span = spanOf(task);
    if (span) {
      start[i] = span.start;
      end[i] = span.end;
    }
    progress[i] = task.progressPct;
    // Without an estimate, a bar's length is the best measure of its size (8 hours a day).
    weight[i] = task.estimateHours > 0 ? task.estimateHours : span ? 8 * calendar.duration(span.start, span.end) : 8;
    const p = task.parentKey === null ? undefined : indexOf.get(task.parentKey);
    if (p !== undefined && p !== i) {
      parent[i] = p;
      childCount[p]!++;
    }
  }

  // Leaves first; a parent is ready once all of its children are done.
  const waiting = childCount.slice();
  const queue = new Int32Array(n);
  let length = 0;
  for (let i = 0; i < n; i++) if (waiting[i] === 0) queue[length++] = i;
  for (let head = 0; head < length; head++) {
    const i = queue[head]!;
    if (childCount[i]! > 0) {
      progress[i] = childProgress[i]! / childWeight[i]!;
      weight[i] = childWeight[i]!;
    }
    const p = parent[i]!;
    if (p === -1) continue;
    if (start[i] !== NO_DAY) {
      if (start[p] === NO_DAY || start[i]! < start[p]!) start[p] = start[i]!;
      if (end[p] === NO_DAY || end[i]! > end[p]!) end[p] = end[i]!;
    }
    childWeight[p]! += weight[i]!;
    childProgress[p]! += weight[i]! * progress[i]!;
    if (--waiting[p]! === 0) queue[length++] = p;
  }
  return { start, end, progress, childCount, weight };
}
