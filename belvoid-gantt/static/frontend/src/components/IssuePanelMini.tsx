/** Compact issue panel. Dates, dependencies and slack arrive on Day 8 of the spec. */
export function IssuePanelMini({ issueKey }: { issueKey: string }) {
  return (
    <div className="issue-panel">
      <strong>{issueKey}</strong>
      <span className="muted">The schedule summary is not built yet.</span>
    </div>
  );
}
