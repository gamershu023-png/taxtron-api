import type { WorkCalendar } from './calendar';
import { spanOf, type EpochDay, type GanttTask } from './types';

export interface WorkloadPerson {
  id: string | null;
  name: string;
}

export interface Workload {
  people: WorkloadPerson[];
  firstDay: EpochDay;
  days: number;
  /** people x days: hours from estimates, spread evenly over each task's work days. */
  hours: Float32Array;
  /** people x days: open tasks, with or without an estimate. */
  taskCounts: Uint16Array;
  /** people x days: 1 when hours exceed the daily capacity. */
  overloaded: Uint8Array;
}

/**
 * Who is working on what, per day, inside [firstDay, lastDay]. Finished tasks, parents and
 * weekends carry no load. A task without an estimate adds to the count but not to the hours.
 */
export function computeWorkload(
  tasks: readonly GanttTask[],
  calendar: WorkCalendar,
  firstDay: EpochDay,
  lastDay: EpochDay,
  hoursPerDay: number,
): Workload {
  const days = Math.max(0, lastDay - firstDay + 1);
  const parents = new Set<string>();
  for (const task of tasks) if (task.parentKey !== null) parents.add(task.parentKey);

  const isWorkDay = new Uint8Array(days);
  for (let d = 0; d < days; d++) isWorkDay[d] = calendar.isWorkDay(firstDay + d) ? 1 : 0;

  const people: WorkloadPerson[] = [];
  const rowOf = new Map<string | null, number>();
  const load: { task: GanttTask; row: number; start: number; end: number }[] = [];
  for (const task of tasks) {
    if (task.statusCategory === 'done' || parents.has(task.key)) continue;
    const span = spanOf(task);
    if (!span) continue;
    let row = rowOf.get(task.assigneeId);
    if (row === undefined) {
      row = people.length;
      rowOf.set(task.assigneeId, row);
      people.push({ id: task.assigneeId, name: task.assigneeName });
    }
    load.push({ task, row, start: span.start, end: span.end });
  }

  // By name, with unassigned work last.
  const sorted = people
    .map((person, row) => ({ person, row }))
    .sort((a, b) => Number(a.person.id === null) - Number(b.person.id === null) || (a.person.name < b.person.name ? -1 : 1));
  const newRow = new Int32Array(people.length);
  sorted.forEach(({ row }, i) => (newRow[row] = i));

  const hours = new Float32Array(people.length * days);
  const taskCounts = new Uint16Array(people.length * days);
  const overloaded = new Uint8Array(people.length * days);
  for (const { task, row, start, end } of load) {
    const base = newRow[row]! * days;
    const perDay = task.estimateHours / calendar.duration(start, end);
    const to = Math.min(end, lastDay) - firstDay;
    for (let d = Math.max(start, firstDay) - firstDay; d <= to; d++) {
      if (!isWorkDay[d]) continue;
      hours[base + d]! += perDay;
      taskCounts[base + d]!++;
    }
  }
  // Unassigned work has no capacity to exceed. The margin absorbs Float32 rounding.
  for (let row = 0; row < sorted.length; row++) {
    if (sorted[row]!.person.id === null) continue;
    for (let d = row * days; d < (row + 1) * days; d++) overloaded[d] = hours[d]! > hoursPerDay + 0.01 ? 1 : 0;
  }
  return { people: sorted.map(({ person }) => person), firstDay, days, hours, taskCounts, overloaded };
}
