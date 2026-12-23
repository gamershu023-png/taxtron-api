import { router } from '@forge/bridge';
import { useEffect, useState } from 'react';
import { projectSource } from '../api/jiraSources';
import { loadFields, mapFields } from '../api/jiraFields';
import { findBlocksType, loadLinkTypes } from '../api/jiraLinks';
import { searchIssues, type IssueSet } from '../api/jiraSearch';
import { callKvs } from '../api/kvsClient';
import { formatShort } from '../chart/layout';
import { WorkCalendar } from '../engine/calendar';
import { NO_DAY } from '../engine/types';
import { computeSchedule, type Schedule } from '../store/schedule';

/** Enough for the critical path of most projects without making every issue page slow. */
const PROJECT_LIMIT = 500;

interface Loaded {
  schedule: Schedule;
  issues: IssueSet;
}

export function IssuePanelMini({ issueKey, ganttUrl }: { issueKey: string; ganttUrl: string | null }) {
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;
    load(issueKey).then(
      (result) => isCurrent && setLoaded(result),
      (reason: Error) => isCurrent && setError(reason.message),
    );
    return () => {
      isCurrent = false;
    };
  }, [issueKey]);

  const openButton = ganttUrl && (
    <button type="button" onClick={() => void router.navigate(ganttUrl)}>
      Open in Belvoid Gantt
    </button>
  );
  if (error) return <p role="alert">{error}</p>;
  if (!loaded) return <p role="status">Loading the schedule…</p>;

  const { schedule, issues } = loaded;
  const index = schedule.graph.indexOf.get(issueKey);
  if (index === undefined) return <div className="issue-panel">{openButton}</div>;
  const task = schedule.tasks[index]!;
  const slack = schedule.cpm.totalFloat[index]!;
  const before = issues.edges.filter((edge) => edge.toKey === issueKey).map((edge) => edge.fromKey);
  const after = issues.edges.filter((edge) => edge.fromKey === issueKey).map((edge) => edge.toKey);
  return (
    <div className="issue-panel">
      <dl>
        <div>
          <dt>Start</dt>
          <dd>{formatShort(task.startDay)}</dd>
        </div>
        <div>
          <dt>Due</dt>
          <dd>{formatShort(task.endDay)}</dd>
        </div>
        <div>
          <dt>Waits for</dt>
          <dd>{before.join(', ') || '–'}</dd>
        </div>
        <div>
          <dt>Blocks</dt>
          <dd>{after.join(', ') || '–'}</dd>
        </div>
      </dl>
      <div className="row">
        {issues.truncated ? (
          <span className="muted small">Open the chart to see slack: this project is too large to check here.</span>
        ) : slack !== NO_DAY && task.statusCategory !== 'done' ? (
          schedule.cpm.isCritical[index] ? (
            <span className="pill is-critical">On the critical path</span>
          ) : (
            <span className="pill">
              {slack} {slack === 1 ? 'work day' : 'work days'} of slack
            </span>
          )
        ) : null}
        {openButton}
      </div>
    </div>
  );
}

async function load(issueKey: string): Promise<Loaded> {
  const [config, allFields, linkTypes] = await Promise.all([callKvs('config.get', {}), loadFields(), loadLinkTypes()]);
  const options = { fields: mapFields(allFields, config), blocks: findBlocksType(linkTypes, config.linkTypeName) };
  const [own, project] = await Promise.all([
    searchIssues(`key = ${issueKey}`, options),
    searchIssues(projectSource(issueKey.slice(0, issueKey.lastIndexOf('-'))).jql, { ...options, maxIssues: PROJECT_LIMIT }),
  ]);
  // The issue itself may lie beyond the project limit.
  const isIncluded = project.tasks.some((task) => task.key === issueKey);
  const issues: IssueSet = isIncluded
    ? project
    : {
        tasks: [...own.tasks, ...project.tasks],
        edges: [...new Map([...own.edges, ...project.edges].map((edge) => [edge.linkId, edge])).values()],
        truncated: project.truncated,
      };
  return { issues, schedule: computeSchedule(issues.tasks, issues.edges, new Map(), new WorkCalendar(config)) };
}
