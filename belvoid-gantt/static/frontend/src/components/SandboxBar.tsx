import { useState } from 'react';
import { formatShort } from '../chart/layout';
import { store, type GanttState } from '../store/ganttStore';
import { Dialog } from './Dialog';

const SOURCES = { drag: 'Moved', resize: 'Resized', cascade: 'Pushed by a dependency', schedule: 'Conflict fixed' } as const;

/** Floating bar for staged changes. Jira is only written from here. */
export function SandboxBar({ state }: { state: GanttState }) {
  const [isDiffOpen, setDiffOpen] = useState(false);
  const { pending, run, justApplied, lastApply } = state;
  const isRunning = run !== null && run.results === null;

  if (run?.results) return <RunSummary state={state} />;
  if (isRunning) {
    return (
      <div className="sandbox" role="status">
        <span>
          {run.kind === 'apply' ? 'Applying to Jira' : 'Restoring dates in Jira'}: {run.done} of {run.total}
        </span>
        <progress value={run.done} max={Math.max(1, run.total)} />
      </div>
    );
  }
  if (pending.size === 0) {
    if (!justApplied || !lastApply) return null;
    return (
      <div className="sandbox">
        <span>
          Applied to Jira: {lastApply.appliedCount} {lastApply.appliedCount === 1 ? 'issue' : 'issues'}
        </span>
        <button type="button" onClick={() => void store.undoApply()}>
          Undo last Apply
        </button>
      </div>
    );
  }
  const apply = () => {
    setDiffOpen(false);
    void store.apply();
  };
  return (
    <>
      <div className="sandbox">
        <span>
          <strong>{pending.size}</strong> unsaved date {pending.size === 1 ? 'change' : 'changes'}
        </span>
        <button type="button" className="subtle" disabled={state.undoStack.length === 0} title="Undo (Ctrl+Z)" aria-label="Undo" onClick={() => store.undoEdit()}>
          ↶
        </button>
        <button type="button" className="subtle" disabled={state.redoStack.length === 0} title="Redo (Ctrl+Y)" aria-label="Redo" onClick={() => store.redoEdit()}>
          ↷
        </button>
        <button type="button" onClick={() => setDiffOpen(true)}>
          Preview diff
        </button>
        <button type="button" className="primary" onClick={apply}>
          Apply to Jira
        </button>
        <button type="button" onClick={() => store.discard()}>
          Discard
        </button>
      </div>
      {isDiffOpen && (
        <Dialog
          title={`${pending.size} date ${pending.size === 1 ? 'change' : 'changes'}`}
          wide
          onClose={() => setDiffOpen(false)}
          footer={
            <>
              <button type="button" onClick={() => setDiffOpen(false)}>
                Keep editing
              </button>
              <button type="button" className="primary" onClick={apply}>
                Apply to Jira
              </button>
            </>
          }
        >
          <DiffTable state={state} />
        </Dialog>
      )}
    </>
  );
}

function DiffTable({ state }: { state: GanttState }) {
  const summaries = new Map(state.tasks.map((task) => [task.key, task.summary]));
  return (
    <table className="diff">
      <thead>
        <tr>
          <th>Issue</th>
          <th>Start</th>
          <th>Due</th>
          <th>Why</th>
        </tr>
      </thead>
      <tbody>
        {[...state.pending.values()].map((change) => (
          <tr key={change.issueKey}>
            <td>
              <strong>{change.issueKey}</strong> {summaries.get(change.issueKey)}
            </td>
            <td>
              <Change from={change.oldStartDay} to={change.newStartDay} />
            </td>
            <td>
              <Change from={change.oldEndDay} to={change.newEndDay} />
            </td>
            <td className="muted">{SOURCES[change.source]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Change({ from, to }: { from: number | null; to: number | null }) {
  if (from === to) return <span className="muted">{formatShort(from)}</span>;
  return (
    <>
      <del>{formatShort(from)}</del> <ins>{formatShort(to)}</ins>
    </>
  );
}

/** Shown when at least one issue failed. */
function RunSummary({ state }: { state: GanttState }) {
  const { kind, results } = state.run!;
  const failed = results!.filter((result) => result.error !== null);
  const written = results!.length - failed.length;
  return (
    <Dialog
      title={kind === 'apply' ? 'Some changes were not applied' : 'Some dates were not restored'}
      wide
      onClose={() => store.closeRun()}
      footer={
        <button type="button" className="primary" onClick={() => store.closeRun()}>
          Close
        </button>
      }
    >
      <p>
        {written} of {results!.length} issues were updated in Jira.
        {kind === 'apply' && ' The rest are still staged, so you can fix the cause and apply again.'}
      </p>
      <table className="diff">
        <tbody>
          {failed.map((result) => (
            <tr key={result.key}>
              <td>
                <strong>{result.key}</strong>
              </td>
              <td>{result.error}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Dialog>
  );
}
