import { view } from '@forge/bridge';
import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppShell } from './components/AppShell';
import { IssuePanelMini } from './components/IssuePanelMini';
import { detectModule, ganttPath } from './moduleContext';
import './styles.css';

const root = createRoot(document.getElementById('root')!);
const render = (content: ReactNode) => root.render(<StrictMode>{content}</StrictMode>);

async function start() {
  // Follows Jira's light/dark theme by exposing its design tokens as CSS variables.
  const [context] = await Promise.all([view.getContext(), view.theme.enable()]);
  const host = detectModule(context);
  render(
    host.kind === 'issue' ? (
      <IssuePanelMini issueKey={host.issueKey} ganttUrl={ganttPath(context.localId, host.issueKey)} />
    ) : (
      <AppShell host={host} />
    ),
  );
}

start().catch((error: unknown) => {
  console.error(error);
  render(<p role="alert">Belvoid Gantt could not start: {error instanceof Error ? error.message : String(error)}</p>);
});
