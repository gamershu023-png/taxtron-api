import { describe, expect, it } from 'vitest';
import { detectModule, ganttPath } from './moduleContext';

describe('detectModule', () => {
  it('recognises the three Jira modules by extension type', () => {
    expect(detectModule({ moduleKey: 'x', extension: { type: 'jira:globalPage' } })).toEqual({ kind: 'global', focusKey: null });
    expect(
      detectModule({ moduleKey: 'x', extension: { type: 'jira:projectPage', project: { key: 'KAN' } } }),
    ).toEqual({ kind: 'project', projectKey: 'KAN' });
    expect(
      detectModule({
        moduleKey: 'x',
        extension: { type: 'jira:issuePanel', project: { key: 'KAN' }, issue: { key: 'KAN-4' } },
      }),
    ).toEqual({ kind: 'issue', issueKey: 'KAN-4' });
  });

  it('falls back to the manifest module key', () => {
    expect(detectModule({ moduleKey: 'belvoid-gantt-global', extension: {} })).toEqual({ kind: 'global', focusKey: null });
  });

  it('refuses an unknown location', () => {
    expect(() => detectModule({ moduleKey: 'other', extension: { type: 'jira:adminPage' } })).toThrow('jira:adminPage');
  });
});

describe('opening the chart from an issue', () => {
  const app = '79bf57a5-365f-49a6-8ded-84692fead79f';
  const environment = 'ea11c48c-f55a-4ad7-9acf-5fd5f3667f2f';

  it('links to the global page and reads the issue back from its URL', () => {
    const path = ganttPath(`ari:cloud:ecosystem::extension/${app}/${environment}/static/belvoid-gantt-issue-panel`, 'KAN-4');
    expect(path).toBe(`/jira/apps/${app}/${environment}/focus/KAN-4`);
    const location = `https://belvoid-dev.atlassian.net${path}`;
    expect(detectModule({ moduleKey: 'x', extension: { type: 'jira:globalPage', location } })).toEqual({
      kind: 'global',
      focusKey: 'KAN-4',
    });
  });
  it('gives no link when the id has another shape', () => {
    expect(ganttPath('something-else', 'KAN-4')).toBeNull();
  });
});
