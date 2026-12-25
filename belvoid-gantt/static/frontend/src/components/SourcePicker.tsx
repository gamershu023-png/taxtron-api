import { useEffect, useState, type FormEvent } from 'react';
import { boardSource, findBoards, findProjects, jqlSource, loadFilters, type Board, type Source } from '../api/jiraSources';
import { store, type GanttState } from '../store/ganttStore';
import { Dialog } from './Dialog';

type Tab = 'projects' | 'boards' | 'filters' | 'views' | 'jql';
const TABS: [Tab, string][] = [
  ['projects', 'Projects'],
  ['boards', 'Boards'],
  ['filters', 'Filters'],
  ['views', 'Saved views'],
  ['jql', 'JQL'],
];

interface Item {
  id: string;
  label: string;
  open: () => Promise<Source> | Source;
}

interface Props {
  state: GanttState;
  onPick: (source: Source) => void;
  onClose: () => void;
}

export function SourcePicker({ state, onPick, onClose }: Props) {
  const [tab, setTab] = useState<Tab>('projects');
  const [search, setSearch] = useState('');
  const [items, setItems] = useState<Item[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasBoards, setHasBoards] = useState(true);
  const [jql, setJql] = useState(state.source?.jql ?? '');
  const [viewName, setViewName] = useState('');

  // Jira Work Management and Service Management sites have no boards.
  useEffect(() => {
    findBoards('').then(
      (boards) => setHasBoards(boards !== null),
      () => {},
    );
  }, []);

  useEffect(() => {
    if (tab === 'jql' || tab === 'views') return;
    let isCurrent = true;
    setItems(null);
    setError(null);
    const timer = setTimeout(
      () => {
        loadItems(tab, search).then(
          (loaded) => isCurrent && setItems(loaded),
          (reason: Error) => isCurrent && setError(reason.message),
        );
      },
      search === '' ? 0 : 250,
    );
    return () => {
      isCurrent = false;
      clearTimeout(timer);
    };
  }, [tab, search]);

  const pick = async (item: Item) => {
    try {
      onPick(await item.open());
    } catch (reason) {
      setError((reason as Error).message);
    }
  };

  const submitJql = (event: FormEvent) => {
    event.preventDefault();
    if (jql.trim() !== '') onPick(jqlSource(jql));
  };
  const saveView = async (event: FormEvent) => {
    event.preventDefault();
    if (viewName.trim() === '') return;
    await store.saveView(viewName.trim());
    setViewName('');
  };

  return (
    <Dialog title="Choose what to plan" onClose={onClose}>
      <div className="tabs" role="tablist">
        {TABS.filter(([id]) => id !== 'boards' || hasBoards).map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>
      {tab === 'jql' && (
        <form onSubmit={submitJql} className="stack">
          <label className="stack">
            JQL, across any projects
            <textarea rows={4} value={jql} onChange={(event) => setJql(event.target.value)} spellCheck={false} />
          </label>
          <button type="submit" className="primary" disabled={jql.trim() === ''}>
            Open
          </button>
        </form>
      )}
      {tab === 'views' && (
        <>
          <ul className="picks">
            {state.views.map((view) => (
              <li key={view.id}>
                <button
                  type="button"
                  className="pick"
                  onClick={() => onPick({ viewId: `view-${view.id}`, label: view.name, jql: view.jql })}
                >
                  {view.name}
                </button>
                <button type="button" className="subtle" aria-label={`Delete ${view.name}`} onClick={() => store.deleteView(view.id)}>
                  ✕
                </button>
              </li>
            ))}
          </ul>
          {state.views.length === 0 && <p className="muted">No saved views yet.</p>}
          {state.source && (
            <form onSubmit={saveView} className="row">
              <input
                value={viewName}
                maxLength={100}
                onChange={(event) => setViewName(event.target.value)}
                placeholder={`Name for “${state.source.label}”`}
                aria-label="View name"
              />
              <button type="submit" disabled={viewName.trim() === ''}>
                Save current view
              </button>
            </form>
          )}
          <p className="muted small">Everyone who can open this app sees saved views and their JQL.</p>
        </>
      )}
      {tab !== 'jql' && tab !== 'views' && (
        <>
          {tab !== 'filters' && (
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={`Search ${tab}`}
              aria-label={`Search ${tab}`}
            />
          )}
          {error && <p role="alert">{error}</p>}
          {!error && items === null && <p role="status">Loading…</p>}
          {items?.length === 0 && <p className="muted">Nothing found.</p>}
          <ul className="picks">
            {items?.map((item) => (
              <li key={item.id}>
                <button type="button" className="pick" onClick={() => void pick(item)}>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      {tab === 'views' || tab === 'jql' ? null : <p className="muted small">Showing up to 50. Search to narrow the list.</p>}
    </Dialog>
  );
}

async function loadItems(tab: 'projects' | 'boards' | 'filters', search: string): Promise<Item[]> {
  if (tab === 'boards') {
    return ((await findBoards(search)) ?? []).map((board: Board) => ({
      id: String(board.id),
      label: board.projectKey ? `${board.name} (${board.projectKey})` : board.name,
      open: () => boardSource(board),
    }));
  }
  const sources = tab === 'projects' ? await findProjects(search) : await loadFilters();
  return sources.map((source) => ({ id: source.viewId, label: source.label, open: () => source }));
}
