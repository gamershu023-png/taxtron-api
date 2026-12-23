import { useMemo } from 'react';
import { barColors, type ColorBy } from '../chart/colors';
import { formatShort } from '../chart/layout';
import { currentTheme } from '../chart/theme';
import { today } from '../engine/calendar';
import { UNASSIGNED, store, type GanttState } from '../store/ganttStore';
import { insightsOf, type QuickFilter } from '../store/insights';

const QUICK: [QuickFilter, string, string][] = [
  ['overdue', 'overdue', 'Open issues whose due date has passed'],
  ['critical', 'critical', 'Issues that move the end of the plan if they slip'],
  ['unscheduled', 'unscheduled', 'Open issues without a start or due date'],
];

/** The state of the plan in one line; every count is also a filter. */
export function SummaryBar({ state }: { state: GanttState }) {
  const schedule = store.schedule();
  const day = today();
  const insights = useMemo(() => insightsOf(schedule, day), [schedule, day]);
  const people = useMemo(() => {
    const names = new Map<string, string>();
    for (const task of state.tasks) if (task.assigneeId !== null) names.set(task.assigneeId, task.assigneeName);
    return [...names].sort(([, a], [, b]) => (a < b ? -1 : 1));
  }, [state.tasks]);
  const colors = useMemo(() => barColors(state.tasks, state.colorBy), [state.tasks, state.colorBy]);
  const legend = colors.legend(currentTheme(), state.showCritical);

  return (
    <div className="summary-bar" role="group" aria-label="Plan summary">
      <span>
        <span className="muted">Finish</span> <strong>{formatShort(insights.finish)}</strong>
      </span>
      <span>
        <strong>{insights.progress}%</strong> <span className="muted">done</span>
      </span>
      {QUICK.map(([filter, label, title]) => (
        <button
          key={filter}
          type="button"
          className={`chip${filter === 'overdue' && insights.overdue > 0 ? ' is-late' : ''}`}
          aria-pressed={state.quickFilter === filter}
          title={title}
          // Stays available while active, so that the filter can always be switched off.
          disabled={insights[filter] === 0 && state.quickFilter !== filter}
          onClick={() => store.setQuickFilter(state.quickFilter === filter ? null : filter)}
        >
          <strong>{insights[filter]}</strong> {label}
        </button>
      ))}
      {insights.unscheduled > 0 && (
        <button
          type="button"
          title="Give every unscheduled issue dates: after what it waits for, one at a time per person, as long as its estimate. Nothing is saved to Jira yet."
          onClick={() => store.planUnscheduled()}
        >
          Auto-plan
        </button>
      )}
      <select aria-label="Person" value={state.person ?? ''} onChange={(event) => store.setPerson(event.target.value || null)}>
        <option value="">Everyone</option>
        {people.map(([id, name]) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
        <option value={UNASSIGNED}>Unassigned</option>
      </select>
      <button
        type="button"
        aria-pressed={state.showDates}
        title="Show start and due dates in the issue list"
        onClick={() => store.toggle('showDates')}
      >
        Dates
      </button>
      <span className="spacer" />
      <ul className="legend" aria-label="Bar colours">
        {legend.map(({ label, color }) => (
          <li key={label} title={label}>
            <span className="swatch" style={{ background: color }} />
            <span className="ellipsis">{label}</span>
          </li>
        ))}
      </ul>
      <select aria-label="Colour bars by" value={state.colorBy} onChange={(event) => store.setColorBy(event.target.value as ColorBy)}>
        <option value="schedule">Colour: schedule</option>
        <option value="status">Colour: status</option>
        <option value="person">Colour: person</option>
        <option value="type">Colour: issue type</option>
      </select>
    </div>
  );
}
