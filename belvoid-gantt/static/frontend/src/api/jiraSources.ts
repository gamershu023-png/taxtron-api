import { JiraError, jira, query } from './jiraClient';

/** What the chart shows. `viewId` names its baselines and undo snapshot in Forge KVS. */
export interface Source {
  viewId: string;
  label: string;
  jql: string;
}

export interface Board {
  id: number;
  name: string;
  projectKey: string | null;
}

/** Quotes a value for JQL. */
export const jqlString = (value: string) => `"${value.replace(/["\\]/g, '\\$&')}"`;

export const projectSource = (key: string, name = key): Source => ({
  viewId: `project-${key}`.slice(0, 64),
  label: name,
  jql: `project = ${jqlString(key)} ORDER BY created ASC`,
});

export const filterSource = (id: string, name: string): Source => ({
  viewId: `filter-${id}`,
  label: name,
  jql: `filter = ${id} ORDER BY created ASC`,
});

export const jqlSource = (jql: string): Source => ({ viewId: `jql-${hash(jql.trim())}`, label: 'JQL', jql: jql.trim() });

/** FNV-1a: a short stable id, not a secret. */
function hash(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
}

export async function findProjects(search: string): Promise<Source[]> {
  const page = await jira<{ values: { key: string; name: string }[] }>(
    'GET',
    `/rest/api/3/project/search${query({ query: search || undefined, maxResults: 50, orderBy: 'name' })}`,
  );
  return page.values.map((project) => projectSource(project.key, project.name));
}

export async function loadFilters(): Promise<Source[]> {
  const filters = await jira<{ id: string; name: string }[]>(
    'GET',
    `/rest/api/3/filter/my${query({ includeFavourites: 'true' })}`,
  );
  return filters.map((filter) => filterSource(filter.id, filter.name));
}

/** Null when the site has no Jira Software boards, or this user may not see them. */
export async function findBoards(search: string): Promise<Board[] | null> {
  try {
    const page = await jira<{ values: { id: number; name: string; location?: { projectKey?: string } }[] }>(
      'GET',
      `/rest/agile/1.0/board${query({ name: search || undefined, maxResults: 50 })}`,
    );
    return page.values.map((board) => ({ id: board.id, name: board.name, projectKey: board.location?.projectKey ?? null }));
  } catch (error) {
    if (error instanceof JiraError && [401, 403, 404].includes(error.status)) return null;
    throw error;
  }
}

/** A scrum board shows its open sprints; a board without sprints shows its project. */
export async function boardSource(board: Board): Promise<Source> {
  const base = { viewId: `board-${board.id}`, label: board.name };
  try {
    const page = await jira<{ values: { id: number }[] }>(
      'GET',
      `/rest/agile/1.0/board/${board.id}/sprint${query({ state: 'active,future', maxResults: 50 })}`,
    );
    if (page.values.length > 0) {
      return { ...base, jql: `sprint in (${page.values.map((sprint) => sprint.id).join(', ')}) ORDER BY created ASC` };
    }
  } catch (error) {
    // Jira answers 400 for a board that does not support sprints.
    if (!(error instanceof JiraError && error.status === 400)) throw error;
  }
  if (!board.projectKey) throw new Error(`${board.name} has no open sprints and belongs to no single project`);
  return { ...base, jql: projectSource(board.projectKey).jql };
}

/** For the screen only: the resolver checks again before it saves settings. */
export async function isJiraAdmin(): Promise<boolean> {
  const { permissions } = await jira<{ permissions: { ADMINISTER?: { havePermission: boolean } } }>(
    'GET',
    '/rest/api/3/mypermissions?permissions=ADMINISTER',
  );
  return permissions.ADMINISTER?.havePermission === true;
}
