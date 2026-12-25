import type { WorkCalendar } from './calendar';
import type { TaskGraph } from './graph';
import { spanOf, type GanttTask, type Span } from './types';

const FS = 0;
const SS = 1;
const FF = 2;

/**
 * Earliest start that satisfies one link, for a successor that takes `duration` work days.
 *   FS  succ.start >= addWorkDays(pred.end, 1 + lag)
 *   SS  succ.start >= addWorkDays(pred.start, lag)
 *   FF  succ.end   >= addWorkDays(pred.end, lag)
 *   SF  succ.end   >= addWorkDays(pred.start, lag)
 */
export function earliestStart(
  calendar: WorkCalendar,
  type: number,
  lag: number,
  predStart: number,
  predEnd: number,
  duration: number,
): number {
  if (type === FS) return calendar.addWorkDays(predEnd, 1 + lag);
  if (type === SS) return calendar.addWorkDays(predStart, lag);
  const end = calendar.addWorkDays(type === FF ? predEnd : predStart, lag);
  return calendar.addWorkDays(end, 1 - duration);
}

/** Whether a link holds for the two bars as they are now. */
export function linkHolds(calendar: WorkCalendar, type: number, lag: number, pred: Span, succ: Span): boolean {
  if (type === FS) return succ.start >= calendar.addWorkDays(pred.end, 1 + lag);
  if (type === SS) return succ.start >= calendar.addWorkDays(pred.start, lag);
  return succ.end >= calendar.addWorkDays(type === FF ? pred.end : pred.start, lag);
}

export interface CascadeOptions {
  /** Tasks the user has just moved: they stay where they were put. */
  pinned?: ReadonlySet<string>;
  /** Move finished work too. Off by default. */
  includeDone?: boolean;
}

/**
 * Pushes successors later until every link holds, and returns the new span of each task that moved.
 * Nothing is ever pulled earlier. With `pinned`, only tasks downstream of the pinned ones can move;
 * without it, every violated link is repaired.
 */
export function cascade(
  tasks: readonly GanttTask[],
  graph: TaskGraph,
  calendar: WorkCalendar,
  { pinned, includeDone = false }: CascadeOptions = {},
): Map<string, Span> {
  const moved = new Map<string, Span>();
  const active = new Uint8Array(graph.size);
  if (pinned) {
    for (const key of pinned) {
      const i = graph.indexOf.get(key);
      if (i !== undefined) active[i] = 1;
    }
  } else {
    active.fill(1);
  }

  const { offsets, nodes, types, lags } = graph.predecessors;
  for (const i of graph.order) {
    const from = offsets[i]!;
    const to = offsets[i + 1]!;
    if (from === to) continue;
    const task = tasks[i]!;
    if (pinned?.has(task.key)) continue;
    if (task.statusCategory === 'done' && !includeDone) continue;
    const span = spanOf(task);
    if (!span) continue;
    const duration = calendar.duration(span.start, span.end);
    let start = span.start;
    for (let e = from; e < to; e++) {
      if (!active[nodes[e]!]) continue;
      const pred = tasks[nodes[e]!]!;
      const predSpan = moved.get(pred.key) ?? spanOf(pred);
      if (!predSpan) continue;
      if (linkHolds(calendar, types[e]!, lags[e]!, predSpan, span)) continue;
      start = Math.max(
        start,
        earliestStart(calendar, types[e]!, lags[e]!, predSpan.start, predSpan.end, duration),
      );
    }
    if (start > span.start) {
      moved.set(task.key, { start, end: calendar.endFor(start, duration) });
      active[i] = 1;
    }
  }
  return moved;
}

/** The dates to store for a moved bar. A date the issue never had stays empty. */
export function moveDates(task: GanttTask, span: Span): Pick<GanttTask, 'startDay' | 'endDay'> {
  return {
    startDay: task.startDay === null && task.endDay !== null ? null : span.start,
    endDay: task.endDay === null && task.startDay !== null ? null : span.end,
  };
}
