/** Where in Jira this copy of the UI is running. */
export type HostModule =
  /** focusKey: opened from an issue, at /focus/KEY-1 below the page's own URL. */
  | { kind: 'global'; focusKey: string | null }
  | { kind: 'project'; projectKey: string }
  | { kind: 'issue'; issueKey: string };

interface HostContext {
  moduleKey: string;
  extension: { type?: string; location?: string; project?: { key?: string }; issue?: { key?: string } };
}

/** All three Jira modules load the same bundle; view.getContext() says which one this is. */
export function detectModule({ moduleKey, extension }: HostContext): HostModule {
  const is = (type: string, key: string) => extension.type === type || moduleKey === key;
  if (is('jira:issuePanel', 'belvoid-gantt-issue-panel') && extension.issue?.key) {
    return { kind: 'issue', issueKey: extension.issue.key };
  }
  if (is('jira:projectPage', 'belvoid-gantt-project') && extension.project?.key) {
    return { kind: 'project', projectKey: extension.project.key };
  }
  if (is('jira:globalPage', 'belvoid-gantt-global')) {
    const focusKey = /\/focus\/([A-Z][A-Z0-9_]*-\d+)(?:[/?#]|$)/.exec(extension.location ?? '')?.[1] ?? null;
    return { kind: 'global', focusKey };
  }
  throw new Error(`Belvoid Gantt does not support this Jira location (${extension.type ?? moduleKey})`);
}

/** The global page's path, from this module's own id: ari:cloud:ecosystem::extension/{app}/{environment}/... */
export function ganttPath(localId: string, issueKey: string): string | null {
  const [, appId, environmentId] = /extension\/([0-9a-f-]{36})\/([0-9a-f-]{36})\//.exec(localId) ?? [];
  return appId ? `/jira/apps/${appId}/${environmentId}/focus/${issueKey}` : null;
}
