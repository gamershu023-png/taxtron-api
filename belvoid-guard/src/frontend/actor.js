// Audit entries store the Atlassian accountId (stable, and what the CSV keeps). The admin
// page shows it as the person's name with UI Kit's <User>, which Jira resolves in the
// browser: no extra scope and no server-side user lookup.
export const ACCOUNT_ID = /^(?:[0-9a-f]{24}|[0-9a-z]{1,10}:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

export function actorKind(actor) {
  if (!actor || actor === 'app') return 'app';
  return ACCOUNT_ID.test(actor) ? 'user' : 'text';
}
