import { describe, expect, it } from 'vitest';
import { detectModule } from './moduleContext';

describe('detectModule', () => {
  it('recognises the three Jira modules by extension type', () => {
    expect(detectModule({ moduleKey: 'x', extension: { type: 'jira:globalPage' } })).toEqual({ kind: 'global' });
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
    expect(detectModule({ moduleKey: 'belvoid-gantt-global', extension: {} })).toEqual({ kind: 'global' });
  });

  it('refuses an unknown location', () => {
    expect(() => detectModule({ moduleKey: 'other', extension: { type: 'jira:adminPage' } })).toThrow('jira:adminPage');
  });
});
