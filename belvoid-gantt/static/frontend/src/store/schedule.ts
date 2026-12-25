// Pure derivations: live Jira tasks + staged changes -> what the chart shows.
import type { WorkCalendar } from '../engine/calendar';
import { cascade, moveDates } from '../engine/cascade';
import { computeCpm } from '../engine/cpm';
import { DEP_TYPES, buildGraph, type TaskGraph } from '../engine/graph';
import { computeRollup, type Rollup } from '../engine/rollup';
import { spanOf, type CpmResult, type DependencyEdge, type EpochDay, type GanttTask, type PendingChange, type Span } from '../engine/types';

export type Pending = ReadonlyMap<string, PendingChange>;
export type Dates = Pick<GanttTask, 'startDay' | 'endDay'>;

export interface Schedule {
  /** Tasks with the staged dates applied. */
  tasks: GanttTask[];
  graph: TaskGraph;
  cpm: CpmResult;
  rollup: Rollup;
}

export function withPending(tasks: readonly GanttTask[], pending: Pending): GanttTask[] {
  if (pending.size === 0) return tasks as GanttTask[];
  return tasks.map((task) => {
    const change = pending.get(task.key);
    return change ? { ...task, startDay: change.newStartDay, endDay: change.newEndDay } : task;
  });
}

/**
 * Links and issue keys stay the same while dates move, so one graph serves every step of a drag.
 * Building it means thousands of string lookups: about a quarter of a full recalculation.
 */
let lastGraph: { live: readonly GanttTask[]; edges: readonly DependencyEdge[]; graph: TaskGraph } | null = null;

function graphOf(live: readonly GanttTask[], edges: readonly DependencyEdge[]): TaskGraph {
  if (lastGraph?.live !== live || lastGraph.edges !== edges) lastGraph = { live, edges, graph: buildGraph(live, edges) };
  return lastGraph.graph;
}

export function computeSchedule(
  live: readonly GanttTask[],
  edges: readonly DependencyEdge[],
  pending: Pending,
  calendar: WorkCalendar,
): Schedule {
  const tasks = withPending(live, pending);
  const graph = graphOf(live, edges);
  return {
    tasks,
    graph,
    cpm: computeCpm(tasks, graph, calendar),
    rollup: computeRollup(tasks, graph.indexOf, calendar),
  };
}

export interface StageInput {
  live: readonly GanttTask[];
  edges: readonly DependencyEdge[];
  pending: Pending;
  calendar: WorkCalendar;
  autoCascade: boolean;
  /** Without a Start Date field on the site, only due dates can be staged. */
  hasStartField: boolean;
}

/** Stages new dates for some tasks and, with auto-cascade on, for everything they push. */
export function stageDates(input: StageInput, edits: ReadonlyMap<string, Dates>, source: 'drag' | 'resize' | 'schedule'): Pending {
  const next = new Map(input.pending);
  const liveByKey = new Map(input.live.map((task) => [task.key, task]));
  for (const [key, dates] of edits) put(next, liveByKey.get(key), dates, source, input.hasStartField);
  if (input.autoCascade) pushSuccessors(input, next, liveByKey, new Set(edits.keys()), 'cascade');
  return next;
}

/** Repairs every violated link in the plan. */
export function autoSchedule(input: StageInput): Pending {
  const next = new Map(input.pending);
  pushSuccessors(input, next, new Map(input.live.map((task) => [task.key, task])), undefined, 'schedule');
  return next;
}

/**
 * Gives every open issue without dates its first ones: after everything it waits for, and one issue at a time
 * per person around the work that person already has. Issues nobody is assigned to may overlap.
 */
export function planUnscheduled(input: StageInput, today: EpochDay, hoursPerDay: number): Pending {
  const { calendar } = input;
  const { tasks, graph, rollup } = computeSchedule(input.live, input.edges, input.pending, calendar);
  const spans = tasks.map(spanOf);
  const isOpenLeaf = (i: number) => rollup.childCount[i] === 0 && tasks[i]!.statusCategory !== 'done';
  const busy = new Map<string, Span[]>();
  const occupy = ({ assigneeId, isMilestone }: GanttTask, span: Span) => {
    if (assigneeId === null || isMilestone) return;
    const taken = busy.get(assigneeId);
    if (taken) taken.push(span);
    else busy.set(assigneeId, [span]);
  };
  tasks.forEach((task, i) => {
    if (spans[i] && isOpenLeaf(i)) occupy(task, spans[i]);
  });

  const edits = new Map<string, Dates>();
  const { offsets, nodes, types, lags } = graph.predecessors;
  for (const i of graph.order) {
    if (spans[i] || !isOpenLeaf(i)) continue;
    const task = tasks[i]!;
    let start = calendar.snapForward(Math.max(today, task.inferredStartDay ?? today));
    for (let e = offsets[i]!; e < offsets[i + 1]!; e++) {
      const before = spans[nodes[e]!];
      // The other link types are settled by the cascade below.
      if (before && DEP_TYPES[types[e]!] === 'FS') start = Math.max(start, calendar.addWorkDays(before.end, 1 + Math.max(0, lags[e]!)));
    }
    const taken = task.isMilestone || task.assigneeId === null ? [] : (busy.get(task.assigneeId) ?? []);
    let dates = firstDates(task, start, calendar, hoursPerDay);
    for (;;) {
      const clash = taken.find((span) => span.start <= dates.endDay! && span.end >= dates.startDay!);
      if (!clash) break;
      dates = firstDates(task, clash.end + 1, calendar, hoursPerDay);
    }
    spans[i] = spanOf(dates);
    occupy(task, spans[i]!);
    edits.set(task.key, dates);
  }
  // Links hold in a fresh plan whether or not auto-cascade is on.
  return stageDates({ ...input, autoCascade: true }, edits, 'schedule');
}

/** Moves only what depends on `key`. */
export function pushFrom(input: StageInput, key: string): Pending {
  const next = new Map(input.pending);
  pushSuccessors(input, next, new Map(input.live.map((task) => [task.key, task])), new Set([key]), 'cascade');
  return next;
}

function pushSuccessors(
  { live, edges, calendar, hasStartField }: StageInput,
  next: Map<string, PendingChange>,
  liveByKey: ReadonlyMap<string, GanttTask>,
  pinned: ReadonlySet<string> | undefined,
  source: 'cascade' | 'schedule',
) {
  const tasks = withPending(live, next);
  const graph = graphOf(live, edges);
  for (const [key, span] of cascade(tasks, graph, calendar, { pinned })) {
    put(next, liveByKey.get(key), moveDates(tasks[graph.indexOf.get(key)!]!, span), source, hasStartField);
  }
}

function put(
  next: Map<string, PendingChange>,
  live: GanttTask | undefined,
  dates: Dates,
  source: PendingChange['source'],
  hasStartField: boolean,
) {
  if (!live) return;
  const newStartDay = hasStartField ? dates.startDay : live.startDay;
  if (newStartDay === live.startDay && dates.endDay === live.endDay) {
    next.delete(live.key);
    return;
  }
  next.set(live.key, {
    issueKey: live.key,
    oldStartDay: live.startDay,
    oldEndDay: live.endDay,
    newStartDay,
    newEndDay: dates.endDay,
    source,
  });
}

/** Moves a bar by whole days. It starts on a work day and keeps its length in work days. */
export function movedBy(task: GanttTask, days: number, calendar: WorkCalendar): Dates | null {
  const span = spanOf(task);
  if (!span) return null;
  const start = calendar.snapForward(span.start + days);
  return moveDates(task, { start, end: calendar.endFor(start, calendar.duration(span.start, span.end)) });
}

/** A task and everything below it. */
export function familyOf(tasks: readonly GanttTask[], key: string): GanttTask[] {
  const children = new Map<string, GanttTask[]>();
  for (const task of tasks) {
    if (task.parentKey === null) continue;
    const list = children.get(task.parentKey);
    if (list) list.push(task);
    else children.set(task.parentKey, [task]);
  }
  const root = tasks.find((task) => task.key === key);
  const family = new Set(root ? [root] : []);
  for (const task of family) for (const child of children.get(task.key) ?? []) family.add(child);
  return [...family];
}

/** First dates for an issue that has none: its estimate, starting on `from`. */
export function firstDates(task: GanttTask, from: EpochDay, calendar: WorkCalendar, hoursPerDay: number): Dates {
  const start = calendar.snapForward(from);
  const duration = task.isMilestone ? 1 : Math.max(1, Math.ceil(task.estimateHours / hoursPerDay));
  return { startDay: start, endDay: calendar.endFor(start, duration) };
}

/** Dates for moving a bar by whole days. A parent takes its open work along. */
export function moveEdits(tasks: readonly GanttTask[], key: string, days: number, isParent: boolean, calendar: WorkCalendar): Map<string, Dates> {
  const family = isParent ? familyOf(tasks, key) : tasks.filter((task) => task.key === key);
  const edits = new Map<string, Dates>();
  for (const member of family) {
    if (member.statusCategory === 'done' && member.key !== key) continue;
    const dates = movedBy(member, days, calendar);
    if (dates) edits.set(member.key, dates);
  }
  return edits;
}
