// Stands in for @forge/api: answers mypermissions, the only Jira endpoint the resolver may call.
const EVERYTHING = { hidden: [] as string[], isAdmin: true, status: 200, needsConsent: false };
export const user = { ...EVERYTHING };
export const reset = () => Object.assign(user, EVERYTHING, { hidden: [] });

export const route = (parts: TemplateStringsArray, ...values: string[]) =>
  parts.reduce((path, part, i) => path + encodeURIComponent(values[i - 1]!) + part);

async function requestJira(path: string) {
  if (user.needsConsent) throw Object.assign(new Error('Authentication Required'), { name: 'NEEDS_AUTHENTICATION_ERR' });
  const url = new URL(path, 'https://x.atlassian.net');
  if (url.pathname !== '/rest/api/3/mypermissions') throw new Error(`Unexpected call to ${url.pathname}`);
  const permission = url.searchParams.get('permissions')!;
  const project = url.searchParams.get('projectKey');
  if (project !== null && user.hidden.includes(project)) return { ok: false, status: 404, json: async () => ({}) };
  const havePermission = permission === 'ADMINISTER' ? user.isAdmin : permission === 'BROWSE_PROJECTS' && project !== null;
  return { ok: user.status === 200, status: user.status, json: async () => ({ permissions: { [permission]: { havePermission } } }) };
}

export default { asUser: () => ({ requestJira }) };
