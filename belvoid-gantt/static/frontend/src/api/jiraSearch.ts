import { parseDay } from '../engine/calendar';
import type { DependencyEdge, GanttTask } from '../engine/types';
import { jira } from './jiraClient';
import type { FieldMap } from './jiraFields';
import { toEdges, type LinkType, type RawIssueLink } from './jiraLinks';

export const MAX_ISSUES = 2_500;
const PAGE_SIZE = 100;
/** Jira accepts at most this many ids in reconcileIssues. */
const MAX_RECONCILE = 50;

interface RawSprint {
  state?: string;
  startDate?: string;
  endDate?: string;
}

export interface RawIssue {
  id: string;
  key: string;
  fields: {
    summary?: string | null;
    issuetype?: { name: string; hierarchyLevel?: number } | null;
    status?: { name: string; statusCategory?: { key?: string } } | null;
    assignee?: { accountId: string; displayName: string } | null;
    parent?: { key: string } | null;
    issuelinks?: RawIssueLink[] | null;
    timetracking?: {
      originalEstimateSeconds?: number;
      remainingEstimateSeconds?: number;
      timeSpentSeconds?: number;
    } | null;
    [fieldId: string]: unknown;
  };
}

interface SearchPage {
  issues: RawIssue[];
  nextPageToken?: string;
}

export interface IssueSet {
  tasks: GanttTask[];
  edges: DependencyEdge[];
  /** More issues match than were loaded. */
  truncated: boolean;
}

export interface SearchOptions {
  fields: FieldMap;
  blocks: LinkType | null;
  /** Ids of issues changed a moment ago: Jira's search index may lag behind them. */
  reconcileIds?: readonly string[];
  maxIssues?: number;
  onProgress?: (loaded: number) => void;
}

export async function searchIssues(jql: string, options: SearchOptions): Promise<IssueSet> {
  const { fields, blocks, reconcileIds = [], maxIssues = MAX_ISSUES, onProgress } = options;
  const wanted = [
    'summary',
    'issuetype',
    'status',
    'assignee',
    'parent',
    'created',
    'issuelinks',
    'timetracking',
    fields.dueFieldId,
    ...(fields.startFieldId ? [fields.startFieldId] : []),
    ...(fields.sprintFieldId ? [fields.sprintFieldId] : []),
  ];
  const issues = new Map<string, RawIssue>();
  let nextPageToken: string | undefined;
  let truncated = false;
  do {
    const page: SearchPage = await jira<SearchPage>('POST', '/rest/api/3/search/jql', {
      jql,
      fields: wanted,
      maxResults: PAGE_SIZE,
      ...(nextPageToken ? { nextPageToken } : {}),
      ...(reconcileIds.length > 0 ? { reconcileIssues: reconcileIds.slice(0, MAX_RECONCILE).map(Number) } : {}),
    });
    for (const issue of page.issues) {
      // An issue that moves between pages while loading must not appear twice.
      if (issues.size < maxIssues || issues.has(issue.key)) issues.set(issue.key, issue);
      else truncated = true;
    }
    nextPageToken = page.nextPageToken;
    onProgress?.(issues.size);
    if (nextPageToken && issues.size >= maxIssues) truncated = true;
  } while (nextPageToken && !truncated);

  const edges = new Map<string, DependencyEdge>();
  for (const issue of issues.values()) {
    for (const edge of toEdges(issue.key, issue.fields.issuelinks ?? [], blocks)) edges.set(edge.linkId, edge);
  }
  return { tasks: [...issues.values()].map((issue) => toTask(issue, fields)), edges: [...edges.values()], truncated };
}

export function toTask(issue: RawIssue, fieldMap: FieldMap): GanttTask {
  const { fields } = issue;
  const read = (id: string | null) => (id ? fields[id] : null);
  const startDay = parseDay(read(fieldMap.startFieldId) as string | null);
  const endDay = parseDay(read(fieldMap.dueFieldId) as string | null);
  const category = fields.status?.statusCategory?.key;
  const statusCategory = category === 'done' || category === 'indeterminate' ? category : 'new';
  const typeName = fields.issuetype?.name ?? '';
  const isUndated = startDay === null && endDay === null;
  const sprint = isUndated ? currentSprint(read(fieldMap.sprintFieldId) as RawSprint[] | null) : null;
  const spent = fields.timetracking?.timeSpentSeconds ?? 0;
  const remaining = fields.timetracking?.remainingEstimateSeconds;
  const original = fields.timetracking?.originalEstimateSeconds;
  return {
    id: issue.id,
    key: issue.key,
    summary: fields.summary ?? '',
    issueType: typeName,
    hierarchyLevel: fields.issuetype?.hierarchyLevel ?? 0,
    parentKey: fields.parent?.key ?? null,
    statusName: fields.status?.name ?? '',
    statusCategory,
    assigneeId: fields.assignee?.accountId ?? null,
    assigneeName: fields.assignee?.displayName ?? 'Unassigned',
    startDay,
    endDay,
    inferredStartDay: sprint?.start ?? null,
    inferredEndDay: sprint?.end ?? null,
    isMilestone: /milestone/i.test(typeName),
    progressPct:
      statusCategory === 'done'
        ? 100
        : spent > 0 && remaining !== undefined
          ? Math.round((100 * spent) / (spent + remaining))
          : 0,
    // What is left to do is what loads the assignee.
    estimateHours: (remaining ?? original ?? 0) / 3600,
  };
}

/** The sprint an issue is in now: active first, then the next future one. */
function currentSprint(sprints: RawSprint[] | null): { start: number; end: number } | null {
  const dated = (Array.isArray(sprints) ? sprints : [])
    .filter((sprint) => sprint.state !== 'closed')
    .map((sprint) => ({ active: sprint.state === 'active', start: parseDay(sprint.startDate), end: parseDay(sprint.endDate) }))
    .filter((sprint): sprint is { active: boolean; start: number; end: number } => sprint.start !== null && sprint.end !== null)
    .sort((a, b) => Number(b.active) - Number(a.active) || a.start - b.start);
  return dated[0] ?? null;
}
