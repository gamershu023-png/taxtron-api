import type { WorkCalendar } from './calendar';
import { earliestStart } from './cascade';
import type { TaskGraph } from './graph';
import { NO_DAY, spanOf, type CpmResult, type GanttTask } from './types';

const FS = 0;
const SS = 1;
const FF = 2;

/**
 * Critical path over the schedule as planned: a task starts no earlier than its own date and no
 * earlier than its links allow. Total float is how many work days it can slip without moving the
 * end of the whole plan. Finished work keeps its dates and is never critical.
 */
export function computeCpm(tasks: readonly GanttTask[], graph: TaskGraph, calendar: WorkCalendar): CpmResult {
  const n = graph.size;
  const es = new Int32Array(n).fill(NO_DAY);
  const ef = new Int32Array(n).fill(NO_DAY);
  const ls = new Int32Array(n).fill(NO_DAY);
  const lf = new Int32Array(n).fill(NO_DAY);
  const totalFloat = new Int32Array(n).fill(NO_DAY);
  const isCritical = new Uint8Array(n);
  const durations = new Int32Array(n);
  const { successors: succ, predecessors: pred, order } = graph;

  // A parent only mirrors its children. Left in, an epic that ends last would hide the real path.
  const isParent = new Uint8Array(n);
  for (const task of tasks) {
    const parent = task.parentKey === null ? undefined : graph.indexOf.get(task.parentKey);
    if (parent !== undefined) isParent[parent] = 1;
  }

  let finish = NO_DAY;
  for (const i of order) {
    const task = tasks[i]!;
    const span = spanOf(task);
    if (!span) continue;
    const from = pred.offsets[i]!;
    const to = pred.offsets[i + 1]!;
    if (isParent[i] && from === to && succ.offsets[i] === succ.offsets[i + 1]) continue;
    const duration = calendar.duration(span.start, span.end);
    durations[i] = duration;
    let start = calendar.snapForward(span.start);
    if (task.statusCategory !== 'done') {
      for (let e = from; e < to; e++) {
        const p = pred.nodes[e]!;
        if (es[p] === NO_DAY) continue;
        start = Math.max(start, earliestStart(calendar, pred.types[e]!, pred.lags[e]!, es[p]!, ef[p]!, duration));
      }
    }
    es[i] = start;
    ef[i] = calendar.addWorkDays(start, duration - 1);
    if (ef[i]! > finish) finish = ef[i]!;
  }

  for (let o = order.length - 1; o >= 0; o--) {
    const i = order[o]!;
    if (es[i] === NO_DAY) continue;
    const duration = durations[i]!;
    let end = finish;
    for (let e = succ.offsets[i]!; e < succ.offsets[i + 1]!; e++) {
      const s = succ.nodes[e]!;
      // Finished work cannot be delayed any more.
      if (es[s] === NO_DAY || tasks[s]!.statusCategory === 'done') continue;
      const lag = succ.lags[e]!;
      const type = succ.types[e]!;
      let limit: number;
      if (type === FS) limit = calendar.addWorkDays(ls[s]!, -1 - lag);
      else if (type === FF) limit = calendar.addWorkDays(lf[s]!, -lag);
      else limit = calendar.addWorkDays(calendar.addWorkDays(type === SS ? ls[s]! : lf[s]!, -lag), duration - 1);
      if (limit < end) end = limit;
    }
    lf[i] = end;
    ls[i] = calendar.addWorkDays(end, 1 - duration);
    totalFloat[i] = end >= ef[i]! ? calendar.countWorkDays(ef[i]!, end) - 1 : 1 - calendar.countWorkDays(end, ef[i]!);
    isCritical[i] = totalFloat[i]! <= 0 && tasks[i]!.statusCategory !== 'done' ? 1 : 0;
  }

  return { es, ef, ls, lf, totalFloat, isCritical, cycleEdges: graph.cycleEdges };
}
