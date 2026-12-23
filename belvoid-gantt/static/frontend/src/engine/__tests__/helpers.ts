import { WorkCalendar, parseDay } from '../calendar';
import type { DependencyEdge, DepType, GanttTask } from '../types';

export const MON_FRI = { workingDays: [false, true, true, true, true, true, false], holidays: [] as number[] };
export const calendar = () => new WorkCalendar(MON_FRI);
export const day = (iso: string) => parseDay(iso)!;

/** A task from ISO dates. December 2026: the 7th, 14th, 21st and 28th are Mondays. */
export function task(key: string, start: string | null, end: string | null, extra: Partial<GanttTask> = {}): GanttTask {
  return {
    id: key,
    key,
    summary: `Summary of ${key}`,
    issueType: 'Task',
    hierarchyLevel: 0,
    parentKey: null,
    statusName: 'To Do',
    statusCategory: 'new',
    assigneeId: null,
    assigneeName: 'Unassigned',
    startDay: start === null ? null : day(start),
    endDay: end === null ? null : day(end),
    inferredStartDay: null,
    inferredEndDay: null,
    isMilestone: false,
    progressPct: 0,
    estimateHours: 0,
    ...extra,
  };
}

export function link(fromKey: string, toKey: string, type: DepType = 'FS', lagWorkDays = 0): DependencyEdge {
  return { linkId: `${fromKey}>${toKey}`, fromKey, toKey, type, lagWorkDays };
}
