/** Where in Jira this copy of the UI is running. */
export type HostModule =
  | { kind: 'global' }
  | { kind: 'project'; projectKey: string }
  | { kind: 'issue'; issueKey: string };

interface HostContext {
  moduleKey: string;
  extension: { type?: string; project?: { key?: string }; issue?: { key?: string } };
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
  if (is('jira:globalPage', 'belvoid-gantt-global')) return { kind: 'global' };
  throw new Error(`Belvoid Gantt does not support this Jira location (${extension.type ?? moduleKey})`);
}
