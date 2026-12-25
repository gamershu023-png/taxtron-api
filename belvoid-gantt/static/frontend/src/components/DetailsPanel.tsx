import { router } from '@forge/bridge';
import { useState } from 'react';
import { formatShort } from '../chart/layout';
import { formatDay, parseDay, today } from '../engine/calendar';
import { NO_DAY, type DependencyEdge } from '../engine/types';
import { store, type GanttState } from '../store/ganttStore';
import { firstDates } from '../store/schedule';
import { Confirm } from './Dialog';

interface Props {
  state: GanttState;
  taskKey: string;
  onClose: () => void;
  onLink: (fromKey: string, toKey: string) => void;
}

/** Dates, slack and links of one issue. The keyboard way to do everything the canvas does by mouse. */
export function DetailsPanel({ state, taskKey, onClose, onLink }: Props) {
  const [removing, setRemoving] = useState<DependencyEdge | null>(null);
  const [newLink, setNewLink] = useState('');
  const schedule = store.schedule();
  const index = schedule.graph.indexOf.get(taskKey);
  if (index === undefined) return null;
  const task = schedule.tasks[index]!;
  const { cpm, rollup } = schedule;
  const slack = cpm.totalFloat[index]!;
  const isParent = rollup.childCount[index]! > 0;
  const hasStartField = state.fieldMap?.startFieldId != null;
  const links = state.edges.filter((edge) => edge.fromKey === taskKey || edge.toKey === taskKey);

  const setDates = (startDay: number | null, endDay: number | null) => {
    // Dates the wrong way round: the one just typed wins.
    const isReversed = startDay !== null && endDay !== null && startDay > endDay;
    const [start, end] = !isReversed ? [startDay, endDay] : startDay !== task.startDay ? [startDay, startDay] : [endDay, endDay];
    store.stage(new Map([[taskKey, { startDay: start, endDay: end }]]), 'resize');
  };
  const connect = () => {
    const other = newLink.trim().toUpperCase();
    if (other === '') return;
    if (schedule.graph.indexOf.has(other)) onLink(other, taskKey);
    else store.toast('error', `${other} is not in this view.`);
    setNewLink('');
  };

  return (
    <aside className="details" aria-label={`Details of ${taskKey}`}>
      <header>
        <button type="button" className="issue-key" onClick={() => void router.open(`/browse/${taskKey}`)}>
          {taskKey} ↗
        </button>
        <button type="button" className="subtle" aria-label="Close details" onClick={onClose}>
          ✕
        </button>
      </header>
      <h2>{task.summary}</h2>
      <p>
        <span className={`status status-${task.statusCategory}`}>{task.statusName}</span> {task.assigneeName}
      </p>
      <p>
        {slack === NO_DAY ? (
          <span className="muted">{isParent ? 'Dates come from the issues below it.' : 'No dates yet.'}</span>
        ) : task.statusCategory === 'done' ? (
          <span className="pill">Done</span>
        ) : cpm.isCritical[index] ? (
          <span className="pill is-critical">Critical: any delay moves the end of the plan</span>
        ) : (
          <span className="pill">
            {slack} {slack === 1 ? 'work day' : 'work days'} of slack
          </span>
        )}
      </p>
      <div className="dates">
        <label>
          Start
          <DateInput value={task.startDay} disabled={!hasStartField} onChange={(day) => setDates(day, task.endDay)} />
        </label>
        <label>
          Due
          <DateInput value={task.endDay} onChange={(day) => setDates(task.startDay, day)} />
        </label>
      </div>
      {!hasStartField && <p className="muted small">This site has no Start Date field. Choose one in Settings.</p>}
      {isParent && rollup.start[index] !== NO_DAY && (
        <p className="muted small">
          Issues below it run from {formatShort(rollup.start[index]!)} to {formatShort(rollup.end[index]!)}.
        </p>
      )}
      {task.startDay === null && task.endDay === null && (
        <button
          type="button"
          className="primary"
          onClick={() => {
            const dates = firstDates(task, task.inferredStartDay ?? today(), store.calendar(), state.config?.hoursPerDay ?? 8);
            store.stage(new Map([[taskKey, dates]]), 'drag');
          }}
        >
          + Schedule
        </button>
      )}
      <h3>Dependencies</h3>
      {links.length === 0 && <p className="muted">None.</p>}
      <ul className="links">
        {links.map((edge) => {
          const isPredecessor = edge.toKey === taskKey;
          const other = isPredecessor ? edge.fromKey : edge.toKey;
          const isLoaded = schedule.graph.indexOf.has(other);
          const isCircular = cpm.cycleEdges.some((cycle) => cycle.linkId === edge.linkId);
          return (
            <li key={edge.linkId}>
              <span>
                {isPredecessor ? 'Waits for ' : 'Blocks '}
                {isLoaded ? (
                  <button type="button" className="issue-key" onClick={() => store.select(other)}>
                    {other}
                  </button>
                ) : (
                  <span title="Not in this view, so it does not affect the schedule">{other} (not shown)</span>
                )}
                {edge.type !== 'FS' && <span className="muted"> {edge.type}</span>}
                {isCircular && <span className="over"> circular</span>}
              </span>
              <button type="button" className="subtle" aria-label={`Remove link with ${other}`} onClick={() => setRemoving(edge)}>
                ✕
              </button>
            </li>
          );
        })}
      </ul>
      <form
        className="row"
        onSubmit={(event) => {
          event.preventDefault();
          connect();
        }}
      >
        <input value={newLink} onChange={(event) => setNewLink(event.target.value)} placeholder="Waits for, e.g. KAN-12" aria-label="Add a predecessor by key" />
        <button type="submit" disabled={newLink.trim() === ''}>
          Add
        </button>
      </form>
      {removing && (
        <Confirm
          title="Remove this link?"
          text={`${removing.fromKey} will no longer block ${removing.toKey}. This changes Jira right away and cannot be undone from here.`}
          action="Remove link in Jira"
          onConfirm={() => void store.removeLink(removing.linkId)}
          onClose={() => setRemoving(null)}
        />
      )}
    </aside>
  );
}

/** Commits on blur or Enter: while typing a year, browsers report dates like 0002-12-24. */
function DateInput({ value, disabled, onChange }: { value: number | null; disabled?: boolean; onChange: (day: number | null) => void }) {
  const text = value === null ? '' : formatDay(value);
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft === null || draft === text) return setDraft(null);
    const day = parseDay(draft);
    if (draft === '' || (day !== null && draft >= '1990-01-01')) onChange(day);
    setDraft(null);
  };
  return (
    <input
      type="date"
      value={draft ?? text}
      disabled={disabled}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={commit}
      onKeyDown={(event) => event.key === 'Enter' && commit()}
    />
  );
}
