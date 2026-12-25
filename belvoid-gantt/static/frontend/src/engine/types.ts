export type { EpochDay } from '../../../../src/types';
import type { EpochDay } from '../../../../src/types';

export type DepType = 'FS' | 'SS' | 'FF' | 'SF';

export interface GanttTask {
  id: string;
  key: string;
  summary: string;
  issueType: string;
  hierarchyLevel: number;
  parentKey: string | null;
  statusName: string;
  statusCategory: 'new' | 'indeterminate' | 'done';
  assigneeId: string | null;
  assigneeName: string;
  startDay: EpochDay | null;
  endDay: EpochDay | null;
  /** Sprint dates, shown as a dashed ghost bar while the issue has no dates of its own. */
  inferredStartDay: EpochDay | null;
  inferredEndDay: EpochDay | null;
  isMilestone: boolean;
  progressPct: number;
  /** 0 = no estimate. */
  estimateHours: number;
}

export interface DependencyEdge {
  linkId: string;
  fromKey: string;
  toKey: string;
  type: DepType;
  lagWorkDays: number;
}

export interface CalendarConfig {
  /** [Sun..Sat] */
  workingDays: boolean[];
  /** Sorted. */
  holidays: EpochDay[];
}

/**
 * All days are EpochDays (ef and lf are the last day of work, inclusive); totalFloat is in work days.
 * Tasks outside the network (no dates, or a parent without links of its own) hold NO_DAY.
 */
export interface CpmResult {
  es: Int32Array;
  ef: Int32Array;
  ls: Int32Array;
  lf: Int32Array;
  totalFloat: Int32Array;
  isCritical: Uint8Array;
  cycleEdges: DependencyEdge[];
}

export interface PendingChange {
  issueKey: string;
  oldStartDay: EpochDay | null;
  oldEndDay: EpochDay | null;
  newStartDay: EpochDay | null;
  newEndDay: EpochDay | null;
  source: 'drag' | 'resize' | 'cascade' | 'schedule';
}

/** "No date" inside an Int32Array. */
export const NO_DAY = -2147483648;

export interface Span {
  start: EpochDay;
  end: EpochDay;
}

/** The bar a task really has: one missing date means a one-day bar. Null when it has neither. */
export function spanOf(task: Pick<GanttTask, 'startDay' | 'endDay'>): Span | null {
  const start = task.startDay ?? task.endDay;
  const end = task.endDay ?? task.startDay;
  if (start === null || end === null) return null;
  // Jira does not stop anyone from entering a due date before the start date.
  return start <= end ? { start, end } : { start: end, end: start };
}
