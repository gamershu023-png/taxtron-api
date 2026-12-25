// A small Jira Cloud in memory: just the endpoints Belvoid Gantt uses, with Jira's own rules and errors.
export interface FakeIssue {
  id: string;
  key: string;
  project: string;
  summary: string;
  type: 'Epic' | 'Story' | 'Task' | 'Bug' | 'Milestone';
  parent?: string;
  start: string | null;
  due: string | null;
  status: 'To Do' | 'In Progress' | 'Done';
  assignee?: string;
  estimate?: number;
  spent?: number;
  sprint?: { id: number; state: string; startDate: string; endDate: string };
  /** How Jira refuses an edit. */
  refuses?: 'permission' | 'screen';
}

export interface Request {
  method: string;
  path: string;
  body: any;
}

const LEVEL = { Epic: 1, Story: 0, Task: 0, Bug: 0, Milestone: 0 };
const CATEGORY = { 'To Do': 'new', 'In Progress': 'indeterminate', Done: 'done' };
const START = 'customfield_10015';
const SPRINT = 'customfield_10020';

export class FakeJira {
  readonly requests: Request[] = [];
  readonly issues = new Map<string, FakeIssue>();
  readonly links = new Map<string, { from: string; to: string }>();
  blocks = { id: '10000', name: 'Blocks', inward: 'is blocked by', outward: 'blocks' };
  hasStartField = true;
  hasBoards = true;
  isAdmin = true;
  /** Answer the next n edits with 429. */
  throttleNext = 0;
  private running = 0;
  maxParallelEdits = 0;
  private nextLink = 500;

  add(...issues: Omit<FakeIssue, 'id' | 'project'>[]) {
    for (const issue of issues) {
      this.issues.set(issue.key, { ...issue, id: String(10_000 + this.issues.size), project: issue.key.split('-')[0]! });
    }
  }

  link(from: string, to: string) {
    this.links.set(String(this.nextLink++), { from, to });
  }

  async handle(request: Request): Promise<{ status: number; body: any; headers?: Record<string, string> }> {
    this.requests.push(request);
    const { method, body } = request;
    const url = new URL(request.path, 'https://x.atlassian.net');
    const route = `${method} ${url.pathname}`;
    const ok = (value: any) => ({ status: 200, body: value });
    const fail = (status: number, errorMessages: string[], errors = {}) => ({ status, body: { errorMessages, errors } });

    if (route === 'GET /rest/api/3/field') {
      return ok([
        { id: 'summary', name: 'Summary', schema: { type: 'string' } },
        { id: 'duedate', name: 'Due date', schema: { type: 'date' } },
        { id: SPRINT, name: 'Sprint', schema: { type: 'array', custom: 'com.pyxis.greenhopper.jira:gh-sprint' } },
        ...(this.hasStartField ? [{ id: START, name: 'Start date', schema: { type: 'date', custom: 'x:datepicker' } }] : []),
      ]);
    }
    if (route === 'GET /rest/api/3/issueLinkType') {
      return ok({ issueLinkTypes: [{ id: '10001', name: 'Cloners', inward: 'is cloned by', outward: 'clones' }, this.blocks] });
    }
    if (route === 'GET /rest/api/3/project/search') {
      const needle = (url.searchParams.get('query') ?? '').toLowerCase();
      const values = [...new Set([...this.issues.values()].map((issue) => issue.project))]
        .map((key) => ({ key, name: `Project ${key}` }))
        .filter((project) => project.name.toLowerCase().includes(needle));
      return ok({ values });
    }
    if (route === 'GET /rest/api/3/mypermissions') return ok({ permissions: { ADMINISTER: { havePermission: this.isAdmin } } });
    if (route === 'GET /rest/api/3/filter/my') return ok([{ id: '10100', name: 'My open work' }]);
    if (route === 'GET /rest/agile/1.0/board') {
      return this.hasBoards ? ok({ values: [{ id: 1, name: 'KAN board', location: { projectKey: 'KAN' } }] }) : fail(404, ['No boards']);
    }
    if (route === 'GET /rest/agile/1.0/board/1/sprint') return fail(400, ['The board does not support sprints']);
    if (route === 'POST /rest/api/3/search/jql') return this.search(body, ok, fail);

    const issueKey = /^\/rest\/api\/3\/issue\/([A-Z]+-\d+)$/.exec(url.pathname)?.[1];
    if (issueKey) {
      const issue = this.issues.get(issueKey);
      if (!issue) return fail(404, ['Issue does not exist or you do not have permission to see it.']);
      if (method === 'GET') return ok({ id: issue.id, key: issue.key, fields: this.fieldsOf(issue) });
      this.running++;
      this.maxParallelEdits = Math.max(this.maxParallelEdits, this.running);
      await new Promise((resolve) => setTimeout(resolve, 15));
      this.running--;
      if (this.throttleNext > 0) {
        this.throttleNext--;
        return { status: 429, body: { errorMessages: ['Rate limit exceeded'] }, headers: { 'retry-after': '1' } };
      }
      if (issue.refuses === 'permission') return fail(403, ['You do not have permission to edit issues in this project.']);
      if (issue.refuses === 'screen') {
        const errors = Object.fromEntries(
          Object.keys(body.fields).map((id) => [id, `Field '${id}' cannot be set. It is not on the appropriate screen, or unknown.`]),
        );
        return fail(400, [], errors);
      }
      if (START in body.fields) issue.start = body.fields[START];
      if ('duedate' in body.fields) issue.due = body.fields.duedate;
      return { status: 204, body: null };
    }
    if (route === 'POST /rest/api/3/issueLink') {
      if (body.type.name !== this.blocks.name) return fail(404, ['No issue link type with that name']);
      this.link(body.inwardIssue.key, body.outwardIssue.key);
      return { status: 201, body: null };
    }
    const linkId = /^\/rest\/api\/3\/issueLink\/(\d+)$/.exec(url.pathname)?.[1];
    if (linkId && method === 'DELETE') {
      return this.links.delete(linkId) ? { status: 204, body: null } : fail(404, ['No issue link with that id']);
    }
    return fail(410, [`Not in the fake Jira: ${route}`]);
  }

  private search(body: any, ok: (value: any) => any, fail: (status: number, messages: string[]) => any) {
    const jql: string = body.jql;
    const project = /project = "([^"]+)"/.exec(jql)?.[1];
    const keys = /\bkey (?:in \(([^)]+)\)|= (\S+))/.exec(jql);
    let found = [...this.issues.values()];
    if (project) found = found.filter((issue) => issue.project === project);
    else if (keys) {
      const wanted = (keys[1] ?? keys[2]!).split(/,\s*/);
      if (wanted.some((key) => !this.issues.has(key))) return fail(400, ['An issue does not exist']);
      found = found.filter((issue) => wanted.includes(issue.key));
    } else if (!jql.startsWith('filter =')) return fail(400, [`Error in the JQL Query: ${jql}`]);
    const from = Number(body.nextPageToken ?? 0);
    const page = found.slice(from, from + body.maxResults);
    const end = from + page.length;
    return ok({
      issues: page.map((issue) => {
        const all: Record<string, any> = this.fieldsOf(issue);
        return { id: issue.id, key: issue.key, fields: Object.fromEntries(body.fields.map((id: string) => [id, all[id] ?? null])) };
      }),
      ...(end < found.length ? { nextPageToken: String(end) } : { isLast: true }),
    });
  }

  private fieldsOf(issue: FakeIssue) {
    const links = [...this.links].flatMap(([id, { from, to }]) => {
      if (from === issue.key) return [{ id, type: this.blocks, outwardIssue: { key: to } }];
      if (to === issue.key) return [{ id, type: this.blocks, inwardIssue: { key: from } }];
      return [];
    });
    return {
      summary: issue.summary,
      issuetype: { name: issue.type, hierarchyLevel: LEVEL[issue.type] },
      status: { name: issue.status, statusCategory: { key: CATEGORY[issue.status] } },
      assignee: issue.assignee ? { accountId: `id-${issue.assignee}`, displayName: issue.assignee } : null,
      parent: issue.parent ? { key: issue.parent } : null,
      issuelinks: links,
      timetracking: issue.estimate
        ? {
            originalEstimateSeconds: (issue.estimate + (issue.spent ?? 0)) * 3600,
            remainingEstimateSeconds: issue.estimate * 3600,
            timeSpentSeconds: (issue.spent ?? 0) * 3600,
          }
        : {},
      duedate: issue.due,
      [START]: issue.start,
      [SPRINT]: issue.sprint ? [issue.sprint] : null,
    };
  }
}

/** A readable plan around `today` (a Wednesday works best). `day(n)` is n calendar days from today. */
export function demoProject(jira: FakeJira, day: (offset: number) => string) {
  jira.add(
    { key: 'KAN-1', summary: 'Customer portal', type: 'Epic', start: null, due: null, status: 'In Progress' },
    { key: 'KAN-2', summary: 'Interview five customers', type: 'Story', parent: 'KAN-1', start: day(-16), due: day(-9), status: 'Done', assignee: 'Asha Rao', estimate: 20 },
    { key: 'KAN-3', summary: 'Design the account page', type: 'Story', parent: 'KAN-1', start: day(-8), due: day(1), status: 'In Progress', assignee: 'Asha Rao', estimate: 16, spent: 24 },
    { key: 'KAN-4', summary: 'Build the account page', type: 'Story', parent: 'KAN-1', start: day(2), due: day(9), status: 'To Do', assignee: 'Dev Patel', estimate: 48 },
    { key: 'KAN-5', summary: 'Payment history API', type: 'Task', parent: 'KAN-1', start: day(0), due: day(5), status: 'To Do', assignee: 'Dev Patel', estimate: 40 },
    { key: 'KAN-6', summary: 'Accessibility review', type: 'Task', parent: 'KAN-1', start: day(12), due: day(14), status: 'To Do', assignee: 'Mina Lee', estimate: 12 },
    { key: 'KAN-7', summary: 'Launch', type: 'Epic', start: null, due: null, status: 'To Do' },
    { key: 'KAN-8', summary: 'Write release notes & help pages', type: 'Task', parent: 'KAN-7', start: day(12), due: day(13), status: 'To Do', assignee: 'Mina Lee', estimate: 10 },
    { key: 'KAN-9', summary: 'Go live', type: 'Milestone', parent: 'KAN-7', start: day(19), due: day(19), status: 'To Do' },
    { key: 'KAN-10', summary: 'Fix login timeout', type: 'Bug', start: null, due: day(2), status: 'In Progress', assignee: 'Dev Patel' },
    {
      key: 'KAN-11', summary: 'Rate limit alerts', type: 'Task', start: null, due: null, status: 'To Do',
      sprint: { id: 7, state: 'active', startDate: `${day(-2)}T09:00:00.000Z`, endDate: `${day(12)}T09:00:00.000Z` },
    },
    { key: 'KAN-12', summary: 'Archive old invoices', type: 'Task', start: null, due: null, status: 'To Do', estimate: 20 },
  );
  jira.link('KAN-2', 'KAN-3');
  jira.link('KAN-3', 'KAN-4');
  jira.link('KAN-4', 'KAN-6');
  jira.link('KAN-5', 'KAN-6');
  jira.link('KAN-6', 'KAN-9');
  jira.link('KAN-8', 'KAN-9');
}
