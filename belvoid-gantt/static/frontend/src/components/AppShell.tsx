import { useEffect, useState } from 'react';
import type { SiteConfig } from '../../../../src/types';
import { callKvs } from '../api/kvsClient';
import type { HostModule } from '../moduleContext';

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

type ConfigState = { status: 'loading' } | { status: 'ready'; config: SiteConfig } | { status: 'error'; message: string };

/** Page frame for the global and project pages. The Gantt itself arrives on Days 4-8 of the spec. */
export function AppShell({ host }: { host: Exclude<HostModule, { kind: 'issue' }> }) {
  const [state, setState] = useState<ConfigState>({ status: 'loading' });

  useEffect(() => {
    callKvs('config.get', {}).then(
      (config) => setState({ status: 'ready', config }),
      (error: Error) => setState({ status: 'error', message: error.message }),
    );
  }, []);

  return (
    <div className="app">
      <header className="toolbar">
        <strong>Belvoid Gantt</strong>
        <span className="muted">{host.kind === 'project' ? `Project ${host.projectKey}` : 'All projects'}</span>
      </header>
      <main className="placeholder">
        <h1>The app is running</h1>
        <p className="muted">The Gantt chart is not built yet.</p>
        {state.status === 'loading' && <p role="status">Checking storage…</p>}
        {state.status === 'error' && <p role="alert">Storage check failed: {state.message}</p>}
        {state.status === 'ready' && (
          <p role="status">
            Storage works. Working days: {DAY_NAMES.filter((_, i) => state.config.workingDays[i]).join(', ')}.
          </p>
        )}
      </main>
    </div>
  );
}
