// Who may see or change what is in storage. The one place where the resolver talks to Jira, always as the signed-in
// user and only to ask for that user's own permissions (CLAUDE.md, invariant 4 and its exception).
import api, { route, type Route } from '@forge/api';
import type { ScheduleTuple } from './types';
import { KvsError } from './validate';

/** "PROJ-12" -> "PROJ" */
const projectOf = (issueKey: string) => issueKey.slice(0, issueKey.lastIndexOf('-'));

export const projectsOf = (tuples: readonly ScheduleTuple[]): string[] => [...new Set(tuples.map(([key]) => projectOf(key)))];

async function has(permission: string, path: Route): Promise<boolean> {
  const response = await api.asUser().requestJira(path, { headers: { Accept: 'application/json' } });
  if (response.status === 404) return false; // Jira hides projects this user may not see
  // Anything else unexpected refuses the request instead of guessing.
  if (!response.ok) throw new Error(`The permission check failed with status ${response.status}`);
  const body = (await response.json()) as { permissions?: Record<string, { havePermission?: boolean } | undefined> };
  return body.permissions?.[permission]?.havePermission === true;
}

/** The projects among `keys` that this user may browse. */
export async function browsable(keys: readonly string[]): Promise<ReadonlySet<string>> {
  const unique = [...new Set(keys)];
  const allowed = await Promise.all(
    unique.map((key) => has('BROWSE_PROJECTS', route`/rest/api/3/mypermissions?projectKey=${key}&permissions=BROWSE_PROJECTS`)),
  );
  return new Set(unique.filter((_, i) => allowed[i]));
}

/** Leaves out issues of projects this user may not browse. */
export async function visible(tuples: ScheduleTuple[]): Promise<ScheduleTuple[]> {
  const projects = await browsable(projectsOf(tuples));
  return tuples.filter(([key]) => projects.has(projectOf(key)));
}

export async function requireVisible(tuples: ScheduleTuple[]): Promise<ScheduleTuple[]> {
  const projects = projectsOf(tuples);
  if ((await browsable(projects)).size < projects.length) {
    throw new KvsError('FORBIDDEN', 'You may not see every project in this plan.');
  }
  return tuples;
}

export async function requireJiraAdmin(): Promise<void> {
  if (!(await has('ADMINISTER', route`/rest/api/3/mypermissions?permissions=ADMINISTER`))) {
    throw new KvsError('FORBIDDEN', 'Only a Jira admin can change the settings of the site.');
  }
}

/** Forge turns this error into its "Allow access" prompt, so it must not be caught. */
export const isConsentError = (error: unknown) =>
  error instanceof Error && (error.name === 'NEEDS_AUTHENTICATION_ERR' || error.constructor.name === 'NeedsAuthenticationError');
