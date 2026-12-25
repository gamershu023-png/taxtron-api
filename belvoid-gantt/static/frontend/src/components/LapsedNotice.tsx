/** Shown instead of the app once the trial or subscription is over. */
export function LapsedNotice({ isPanel }: { isPanel: boolean }) {
  if (isPanel) return <p className="muted">Belvoid Gantt needs an active subscription. A Jira admin can renew it.</p>;
  return (
    <section className="lapsed">
      <h1>Belvoid Gantt has no active subscription</h1>
      <p>
        The trial or subscription for this site has ended. A site admin can subscribe in Atlassian Administration, under
        Apps.
      </p>
      <p className="muted">
        Your plan is safe: every date and dependency you applied is stored in your Jira issues. Baselines and saved views
        are back as soon as the subscription is active.
      </p>
    </section>
  );
}
