import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { projectSource, type Source } from '../api/jiraSources';
import { MAX_ISSUES } from '../api/jiraSearch';
import { linkHolds } from '../engine/cascade';
import { spanOf } from '../engine/types';
import { csvBlob, download, scheduleCsv } from '../export/csvExport';
import { printPdf } from '../export/pdfExport';
import { exportPng } from '../export/pngExport';
import type { HostModule } from '../moduleContext';
import { store, useGantt } from '../store/ganttStore';
import type { Schedule } from '../store/schedule';
import { formatShort } from '../chart/layout';
import { Confirm } from './Dialog';
import { DetailsPanel } from './DetailsPanel';
import { ReviewBanner } from './ReviewBanner';
import { SandboxBar } from './SandboxBar';
import { SettingsModal } from './SettingsModal';
import { SourcePicker } from './SourcePicker';
import { SummaryBar } from './SummaryBar';
import { SplitPaneGantt } from './SplitPaneGantt';
import { Toolbar, type ExportKind } from './Toolbar';
import { exportModel, type Chart } from './useChart';

const LAST_SOURCE_KEY = 'belvoid-gantt:last-source';

function lastSource(): Source | null {
  try {
    const source = JSON.parse(localStorage.getItem(LAST_SOURCE_KEY) ?? 'null') as Partial<Source> | null;
    return source?.jql && source.viewId && source.label ? (source as Source) : null;
  } catch {
    return null;
  }
}

/** Jira sizes the frame to its content, so 100vh would chase itself. The screen is the stable measure. */
const appHeight = () => Math.min(1_400, Math.max(480, window.screen.availHeight - 250));

export function AppShell({ host }: { host: Exclude<HostModule, { kind: 'issue' }> }) {
  const state = useGantt();
  const chartRef = useRef<Chart | null>(null);
  const goToTodayRef = useRef<(() => void) | null>(null);
  const mainRef = useRef<HTMLElement>(null);
  const [mainHeight, setMainHeight] = useState(400);
  const [dialog, setDialog] = useState<'source' | 'settings' | 'undo' | null>(null);
  const [detailsKey, setDetailsKey] = useState<string | null>(null);
  const [leavingFor, setLeavingFor] = useState<Source | null>(null);
  const [link, setLink] = useState<{ from: string; to: string } | null>(null);

  useEffect(() => {
    const focusKey = host.kind === 'global' ? host.focusKey : null;
    const source =
      host.kind === 'project'
        ? projectSource(host.projectKey)
        : focusKey
          ? projectSource(focusKey.slice(0, focusKey.lastIndexOf('-')))
          : lastSource();
    void store.start().then(async () => {
      if (store.getState().phase === 'error') return;
      if (!source) return setDialog('source');
      await store.open(source);
      if (focusKey) openDetails(focusKey);
    });
  }, []);

  useLayoutEffect(() => {
    const main = mainRef.current!;
    const measure = () => setMainHeight(main.clientHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(main);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || (event.target as Element).closest('input, textarea, select, dialog')) return;
      const key = event.key.toLowerCase();
      if (key === 'z' && !event.shiftKey) store.undoEdit();
      else if (key === 'y' || (key === 'z' && event.shiftKey)) store.redoEdit();
      else return;
      event.preventDefault();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Closing the tab must not silently throw staged work away.
  const hasPending = state.pending.size > 0;
  useEffect(() => {
    if (!hasPending) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [hasPending]);

  // Following a link in the details panel selects the other issue.
  useEffect(() => {
    if (detailsKey && state.selectedKey) setDetailsKey(state.selectedKey);
  }, [state.selectedKey]);

  const openDetails = (key: string) => {
    store.select(key);
    setDetailsKey(key);
  };

  const open = (source: Source) => {
    setDialog(null);
    setLeavingFor(null);
    setDetailsKey(null);
    if (host.kind === 'global') localStorage.setItem(LAST_SOURCE_KEY, JSON.stringify(source));
    void store.open(source);
  };

  const requestLink = (from: string, to: string) => {
    const problem = store.linkProblem(from, to);
    if (problem) store.toast('error', problem);
    else setLink({ from, to });
  };

  const runExport = async (kind: ExportKind) => {
    const chart = chartRef.current;
    if (!chart || !state.source) return;
    const title = state.source.label;
    const note = `Belvoid Gantt · ${formatShort(chart.today)}${hasPending ? ' · includes unsaved changes' : ''}`;
    const fileName = `${title.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'gantt'}-gantt`;
    try {
      if (kind === 'csv') download(csvBlob(scheduleCsv(chart.schedule, chart.rows, store.calendar())), `${fileName}.csv`);
      else if (kind === 'png') download(await exportPng(exportModel(state, chart), { title, note }), `${fileName}.png`);
      else printPdf(exportModel(state, chart), { title, note });
      store.noteSuccess();
    } catch (error) {
      store.toast('error', error instanceof Error ? error.message : 'The export failed.');
    }
  };

  const schedule = store.schedule();
  const conflicts = countConflicts(schedule);
  const cycles = schedule.cpm.cycleEdges;
  const isLoading = state.phase === 'loading';

  return (
    <div className="app" style={{ height: appHeight() }}>
      <Toolbar
        state={state}
        conflicts={conflicts}
        onSource={() => setDialog('source')}
        onSettings={() => setDialog('settings')}
        onExport={(kind) => void runExport(kind)}
        onUndoApply={() => setDialog('undo')}
        onToday={() => goToTodayRef.current?.()}
      />
      {state.tasks.length > 0 && <SummaryBar state={state} />}
      {state.truncated && (
        <p className="banner is-warning">
          Only the first {MAX_ISSUES.toLocaleString('en')} issues are shown. Narrow the JQL to see a complete critical path.
          <button type="button" onClick={() => setDialog('source')}>
            Change
          </button>
        </p>
      )}
      {cycles.length > 0 && (
        <p className="banner is-warning">
          Circular dependencies are ignored in the schedule: {cycles.slice(0, 5).map((edge) => `${edge.fromKey} → ${edge.toKey}`).join(', ')}
          {cycles.length > 5 && ` and ${cycles.length - 5} more`}.
        </p>
      )}
      {state.fieldMap && !state.fieldMap.startFieldId && (
        <p className="banner is-warning">
          No Start Date field was found on this site, so only due dates can be planned.
          <button type="button" onClick={() => setDialog('settings')}>
            Choose a field
          </button>
        </p>
      )}
      <ReviewBanner hasSucceeded={state.hasSucceeded} />
      <main ref={mainRef} className={state.showWorkload ? 'has-workload' : undefined}>
        <SplitPaneGantt state={state} height={mainHeight} onOpen={openDetails} onLink={requestLink} chartRef={chartRef} goToTodayRef={goToTodayRef} />
        {detailsKey && state.tasks.length > 0 && (
          <DetailsPanel key={detailsKey} state={state} taskKey={detailsKey} onClose={() => setDetailsKey(null)} onLink={requestLink} />
        )}
        {isLoading && (
          <p className="loading" role="status">
            Loading issues… {state.loadedCount > 0 && state.loadedCount}
          </p>
        )}
        {state.phase === 'error' && (
          <div className="failure" role="alert">
            <p>{state.error}</p>
            <button type="button" onClick={() => (state.fieldMap ? void store.reload() : window.location.reload())}>
              Try again
            </button>
            {state.fieldMap && (
              <button type="button" onClick={() => setDialog('source')}>
                Choose something else
              </button>
            )}
          </div>
        )}
        <SandboxBar state={state} />
      </main>
      <div className="toasts" aria-live="polite">
        {state.toasts.map((toast) => (
          <div key={toast.id} className={`toast is-${toast.kind}`} role={toast.kind === 'error' ? 'alert' : undefined}>
            <span>{toast.text}</span>
            <button type="button" className="subtle" aria-label="Dismiss" onClick={() => store.dismissToast(toast.id)}>
              ✕
            </button>
          </div>
        ))}
      </div>
      {dialog === 'source' && (
        <SourcePicker
          state={state}
          onClose={() => setDialog(null)}
          onPick={(source) => (hasPending ? setLeavingFor(source) : open(source))}
        />
      )}
      {dialog === 'settings' && <SettingsModal state={state} onClose={() => setDialog(null)} />}
      {dialog === 'undo' && state.lastApply && (
        <Confirm
          title="Undo the last Apply?"
          text={`This puts back the dates that ${state.lastApply.appliedCount} issues had before the Apply on ${formatShort(
            Math.floor(state.lastApply.timestamp / 86_400_000),
          )}, even if someone has changed them since.`}
          action="Restore dates in Jira"
          onConfirm={() => void store.undoApply()}
          onClose={() => setDialog(null)}
        />
      )}
      {leavingFor && (
        <Confirm
          title="Discard unsaved changes?"
          text={`${state.pending.size} date changes have not been applied to Jira.`}
          action="Discard and open"
          onConfirm={() => open(leavingFor)}
          onClose={() => setLeavingFor(null)}
        />
      )}
      {link && (
        <Confirm
          title="Create this dependency?"
          text={`${link.from} will block ${link.to}. This adds the link in Jira right away. Date changes that follow from it stay unsaved until you apply them.`}
          action="Create link in Jira"
          onConfirm={() => void store.addLink(link.from, link.to)}
          onClose={() => setLink(null)}
        />
      )}
    </div>
  );
}

function countConflicts({ tasks, graph }: Schedule): number {
  const { offsets, nodes, types, lags } = graph.predecessors;
  const calendar = store.calendar();
  let count = 0;
  tasks.forEach((task, i) => {
    const span = spanOf(task);
    // Finished work is history: "Fix conflicts" would not move it either.
    if (!span || task.statusCategory === 'done') return;
    for (let e = offsets[i]!; e < offsets[i + 1]!; e++) {
      const pred = spanOf(tasks[nodes[e]!]!);
      if (pred && !linkHolds(calendar, types[e]!, lags[e]!, pred, span)) count++;
    }
  });
  return count;
}
