import { useRef, type ReactNode } from 'react';
import { store, type GanttState, type Zoom } from '../store/ganttStore';
import { formatShort } from '../chart/layout';

const ZOOMS: [Zoom, string][] = [
  ['day', 'Day'],
  ['week', 'Week'],
  ['month', 'Month'],
  ['quarter', 'Quarter'],
  ['fit', 'Fit'],
];

export type ExportKind = 'png' | 'pdf' | 'csv';

interface Props {
  state: GanttState;
  /** Violated dependency links in the plan as shown. */
  conflicts: number;
  onSource: () => void;
  onSettings: () => void;
  onExport: (kind: ExportKind) => void;
  onUndoApply: () => void;
  onToday: () => void;
}

export function Toolbar({ state, conflicts, onSource, onSettings, onExport, onUndoApply, onToday }: Props) {
  const exportRef = useRef<HTMLDetailsElement>(null);
  const isReady = state.tasks.length > 0;
  const schedule = store.schedule();
  const parents = state.tasks.filter((_, i) => schedule.rollup.childCount[i]! > 0).map((task) => task.key);
  const allCollapsed = parents.length > 0 && parents.every((key) => state.collapsed.has(key));
  const exportAs = (kind: ExportKind) => {
    exportRef.current!.open = false;
    onExport(kind);
  };

  return (
    <div className="toolbar" role="toolbar" aria-label="Gantt chart">
      <button type="button" className="source" onClick={onSource} title={state.source?.jql}>
        <span className="ellipsis">{state.source?.label ?? 'Choose a project'}</span> ▾
      </button>
      <input
        type="search"
        className="search"
        placeholder="Search issues"
        aria-label="Search issues"
        value={state.search}
        disabled={!isReady}
        onChange={(event) => store.setSearch(event.target.value)}
      />
      <div className="segmented" role="group" aria-label="Zoom">
        {ZOOMS.map(([zoom, label]) => (
          <button key={zoom} type="button" aria-pressed={state.zoom === zoom} onClick={() => store.setZoom(zoom)}>
            {label}
          </button>
        ))}
      </div>
      <button type="button" onClick={onToday} disabled={!isReady} title="Scroll to today">
        Today
      </button>
      <Toggle on={state.showCritical} onClick={() => store.toggle('showCritical')} title="Show the tasks that decide the end date in red">
        Critical path
      </Toggle>
      <Toggle on={state.autoCascade} onClick={() => store.toggle('autoCascade')} title="Moving a task pushes everything that depends on it">
        Auto-cascade
      </Toggle>
      {state.baselines.length > 0 && (
        <select
          aria-label="Baseline"
          value={state.showBaseline ? (state.activeBaseline?.meta.id ?? '') : ''}
          disabled={!isReady}
          title="Compare with a saved baseline"
          onChange={(event) => void store.showBaselineOf(event.target.value || null)}
        >
          <option value="">Baseline: off</option>
          {state.baselines.map((baseline) => (
            <option key={baseline.id} value={baseline.id}>
              {baseline.name}
            </option>
          ))}
        </select>
      )}
      <Toggle on={state.showWorkload} onClick={() => store.toggle('showWorkload')} title="Show hours per person and day">
        Workload
      </Toggle>
      {parents.length > 0 && (
        <button type="button" onClick={() => store.collapseAll(allCollapsed ? [] : parents)}>
          {allCollapsed ? 'Expand all' : 'Collapse all'}
        </button>
      )}
      {conflicts > 0 && (
        <button
          type="button"
          className="warning"
          title="Move dependent tasks later until every link holds. Nothing is saved to Jira yet."
          onClick={() => store.fixConflicts()}
        >
          Fix {conflicts} {conflicts === 1 ? 'conflict' : 'conflicts'}
        </button>
      )}
      <span className="spacer" />
      {state.lastApply && !state.justApplied && state.pending.size === 0 && (
        <button
          type="button"
          onClick={onUndoApply}
          title={`${state.lastApply.appliedCount} issues, ${formatShort(Math.floor(state.lastApply.timestamp / 86_400_000))}`}
        >
          Undo last Apply
        </button>
      )}
      <button type="button" className="subtle" title="Reload from Jira" aria-label="Reload" disabled={!state.source} onClick={() => void store.reload()}>
        ⟳
      </button>
      <details ref={exportRef} className="menu">
        <summary aria-disabled={!isReady}>Export ▾</summary>
        <div>
          <button type="button" disabled={!isReady} onClick={() => exportAs('png')}>
            Image (PNG)
          </button>
          <button type="button" disabled={!isReady} onClick={() => exportAs('pdf')}>
            Print or save as PDF
          </button>
          <button type="button" disabled={!isReady} onClick={() => exportAs('csv')}>
            Spreadsheet (CSV)
          </button>
        </div>
      </details>
      <button type="button" onClick={onSettings} disabled={!state.config}>
        Settings
      </button>
    </div>
  );
}

function Toggle({ on, onClick, title, children }: { on: boolean; onClick: () => void; title: string; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={on} title={title} onClick={onClick}>
      {children}
    </button>
  );
}
