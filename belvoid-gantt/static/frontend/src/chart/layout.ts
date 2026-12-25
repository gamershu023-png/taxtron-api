// Geometry shared by the task tree, the canvas and the exports.
import { dateParts, epochDay, weekday } from '../engine/calendar';
import { NO_DAY, spanOf, type EpochDay, type GanttTask, type Span } from '../engine/types';
import type { Zoom } from '../store/ganttStore';
import type { Schedule } from '../store/schedule';

export const ROW_HEIGHT = 36;
export const HEADER_HEIGHT = 48;
export const BAR_HEIGHT = 18;

export interface Row {
  /** Index into schedule.tasks. */
  index: number;
  depth: number;
  hasChildren: boolean;
}

/** Tasks in tree order. A search or filter keeps the matches and the parents they sit under. */
export function buildRows(
  tasks: readonly GanttTask[],
  indexOf: ReadonlyMap<string, number>,
  collapsed: ReadonlySet<string>,
  search = '',
  filter: ((index: number) => boolean) | null = null,
): Row[] {
  const children = new Map<number, number[]>();
  const roots: number[] = [];
  tasks.forEach((task, i) => {
    const parent = task.parentKey === null ? undefined : indexOf.get(task.parentKey);
    if (parent === undefined || parent === i) roots.push(i);
    else if (children.has(parent)) children.get(parent)!.push(i);
    else children.set(parent, [i]);
  });
  // Epics first, then loose issues in the order Jira returned them.
  roots.sort((a, b) => tasks[b]!.hierarchyLevel - tasks[a]!.hierarchyLevel || a - b);

  const needle = search.trim().toLowerCase();
  const isFiltered = needle !== '' || filter !== null;
  const matches = (task: GanttTask, index: number) =>
    (filter === null || filter(index)) &&
    `${task.key} ${task.summary} ${task.assigneeName} ${task.statusName}`.toLowerCase().includes(needle);
  const kept = new Set<number>();
  if (isFiltered) {
    tasks.forEach((task, i) => {
      if (!matches(task, i)) return;
      for (let at: number | undefined = i; at !== undefined && !kept.has(at); ) {
        kept.add(at);
        const parentKey: string | null = tasks[at]!.parentKey;
        at = parentKey === null ? undefined : indexOf.get(parentKey);
      }
    });
  }

  const rows: Row[] = [];
  const visit = (index: number, depth: number) => {
    if (isFiltered && !kept.has(index)) return;
    const below = children.get(index) ?? [];
    rows.push({ index, depth, hasChildren: below.length > 0 });
    // A match is never hidden inside a collapsed parent.
    if (isFiltered || !collapsed.has(tasks[index]!.key)) for (const child of below) visit(child, depth + 1);
  };
  for (const root of roots) visit(root, 0);
  return rows;
}

export interface TimeScale {
  firstDay: EpochDay;
  days: number;
  pxPerDay: number;
}

const PX_PER_DAY: Record<Exclude<Zoom, 'fit'>, number> = { day: 40, week: 16, month: 5, quarter: 2 };

export const xOf = (scale: TimeScale, day: EpochDay) => (day - scale.firstDay) * scale.pxPerDay;
export const dayAt = (scale: TimeScale, x: number) => scale.firstDay + Math.floor(x / scale.pxPerDay);

/** Everything on the chart plus today, with room around it, at least as wide as the viewport. */
export function buildScale(tasks: readonly GanttTask[], today: EpochDay, zoom: Zoom, viewportWidth: number): TimeScale {
  let first = Infinity;
  let last = -Infinity;
  for (const task of tasks) {
    for (const day of [task.startDay, task.endDay, task.inferredStartDay, task.inferredEndDay]) {
      if (day === null) continue;
      if (day < first) first = day;
      if (day > last) last = day;
    }
  }
  if (zoom === 'fit') {
    if (first === Infinity) [first, last] = [today, today + 30];
    const days = last - first + 1;
    const pad = Math.max(2, Math.ceil(days * 0.04));
    const total = days + 2 * pad;
    // Leave room for the label of the last bar.
    const pxPerDay = Math.min(40, Math.max(0.25, (viewportWidth - Math.min(130, viewportWidth * 0.15)) / total));
    return { firstDay: first - pad, days: Math.max(total, Math.ceil(viewportWidth / pxPerDay)), pxPerDay };
  }
  const pxPerDay = PX_PER_DAY[zoom];
  const margin = Math.ceil(240 / pxPerDay);
  const firstDay = Math.min(first, today) - margin;
  const lastDay = Math.max(last, today) + margin;
  return { firstDay, days: Math.max(lastDay - firstDay + 1, Math.ceil(viewportWidth / pxPerDay)), pxPerDay };
}

/** One label on the date header, or one grid line. */
export interface Tick {
  day: EpochDay;
  /** First day after this unit. */
  end: EpochDay;
  label: string;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
type Unit = 'day' | 'week' | 'month' | 'quarter' | 'year';

/** The two header rows for a scale: large units on top, small ones below. */
export function unitsFor(pxPerDay: number): [Unit, Unit] {
  if (pxPerDay >= 24) return ['month', 'day'];
  if (pxPerDay >= 7) return ['month', 'week'];
  if (pxPerDay >= 1.2) return ['year', 'month'];
  return ['year', 'quarter'];
}

export function ticks(unit: Unit, from: EpochDay, to: EpochDay): Tick[] {
  const result: Tick[] = [];
  let day = startOf(unit, from);
  while (day <= to) {
    const end = nextOf(unit, day);
    result.push({ day, end, label: labelOf(unit, day) });
    day = end;
  }
  return result;
}

function startOf(unit: Unit, day: EpochDay): EpochDay {
  if (unit === 'day') return day;
  if (unit === 'week') return day - ((weekday(day) + 6) % 7);
  const { year, month } = dateParts(day);
  if (unit === 'month') return epochDay(year, month, 1);
  if (unit === 'quarter') return epochDay(year, month - ((month - 1) % 3), 1);
  return epochDay(year, 1, 1);
}

function nextOf(unit: Unit, day: EpochDay): EpochDay {
  if (unit === 'day') return day + 1;
  if (unit === 'week') return day + 7;
  const { year, month } = dateParts(day);
  // Date.UTC carries month 13 over into January.
  return epochDay(year, month + (unit === 'month' ? 1 : unit === 'quarter' ? 3 : 12), 1);
}

function labelOf(unit: Unit, day: EpochDay): string {
  const { year, month, date } = dateParts(day);
  if (unit === 'day') return String(date);
  if (unit === 'week') return `${date} ${MONTHS[month - 1]}`;
  if (unit === 'month') return `${MONTHS[month - 1]} ${year}`;
  if (unit === 'quarter') return `Q${(month + 2) / 3}`;
  return String(year);
}

/** "24 Dec 2026" */
export function formatShort(day: EpochDay | null): string {
  if (day === null) return '–';
  const { year, month, date } = dateParts(day);
  return `${date} ${MONTHS[month - 1]} ${year}`;
}

export type Bar =
  | { kind: 'summary'; span: Span }
  | { kind: 'task'; span: Span }
  | { kind: 'milestone'; span: Span }
  /** Sprint dates standing in for missing ones. */
  | { kind: 'ghost'; span: Span }
  | { kind: 'none' };

/** What a row draws on the timeline. */
export function barOf(schedule: Schedule, index: number): Bar {
  const task = schedule.tasks[index]!;
  const { rollup } = schedule;
  if (rollup.childCount[index]! > 0 && rollup.start[index] !== NO_DAY) {
    return { kind: 'summary', span: { start: rollup.start[index]!, end: rollup.end[index]! } };
  }
  const span = spanOf(task);
  if (span) return { kind: task.isMilestone ? 'milestone' : 'task', span };
  if (task.inferredStartDay !== null && task.inferredEndDay !== null) {
    return { kind: 'ghost', span: { start: task.inferredStartDay, end: task.inferredEndDay } };
  }
  return { kind: 'none' };
}

export type HitPart = 'move' | 'start' | 'end' | 'link' | 'schedule';

export interface Hit {
  row: number;
  part: HitPart;
}

const EDGE = 7;
const LINK_GAP = 14;

/** The bar under a point in chart coordinates (y = 0 is the first row). */
export function hitTest(schedule: Schedule, rows: readonly Row[], scale: TimeScale, today: EpochDay, x: number, y: number): Hit | null {
  const row = Math.floor(y / ROW_HEIGHT);
  const target = rows[row];
  if (!target || y < 0) return null;
  const bar = barOf(schedule, target.index);
  if (bar.kind === 'none') {
    const left = xOf(scale, today);
    return x >= left && x <= left + SCHEDULE_WIDTH ? { row, part: 'schedule' } : null;
  }
  let left = xOf(scale, bar.span.start);
  let right = xOf(scale, bar.span.end + 1);
  if (bar.kind === 'milestone') {
    const middle = (xOf(scale, bar.span.end) + right) / 2;
    [left, right] = [middle - BAR_HEIGHT / 2, middle + BAR_HEIGHT / 2];
  }
  if (bar.kind !== 'ghost' && x > right + 2 && x <= right + LINK_GAP) return { row, part: 'link' };
  if (x < left - 2 || x > right + 2) return null;
  if (bar.kind !== 'task') return { row, part: 'move' };
  const edge = Math.min(EDGE, (right - left) / 4);
  if (x <= left + edge) return { row, part: 'start' };
  if (x >= right - edge) return { row, part: 'end' };
  return { row, part: 'move' };
}

export const SCHEDULE_WIDTH = 84;
