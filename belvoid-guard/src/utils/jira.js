// Thin wrapper over the Jira REST API. Every call stays inside Atlassian (requestJira);
// paths are built with Forge's `route` tag so ids and keys are always URL-encoded.
import api, { route } from '@forge/api';

export class JiraError extends Error {
  constructor(status, message, body) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

const sleep = (ms) => new Promise((r) => { setTimeout(r, ms); });
export const RETRY = { attempts: 4, baseMs: 1000, maxMs: 20000 };

// Retries 429 and 503 with Retry-After (or exponential backoff), as Jira asks apps to do.
async function requestWithRetry(as, path, init) {
  for (let attempt = 1; ; attempt += 1) {
    const res = await as.requestJira(path, init);
    if ((res.status !== 429 && res.status !== 503) || attempt >= RETRY.attempts) return res;
    const header = res.headers && res.headers.get ? Number(res.headers.get('retry-after')) : NaN;
    const wait = Number.isFinite(header) && header > 0 ? header * 1000 : RETRY.baseMs * 2 ** (attempt - 1);
    await sleep(Math.min(wait, RETRY.maxMs));
  }
}

async function call(as, path, { method = 'GET', body, okStatuses = [200, 201, 204] } = {}) {
  const res = await requestWithRetry(as, path, {
    method,
    headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (!okStatuses.includes(res.status)) {
    let text = '';
    try { text = await res.text(); } catch { /* ignore */ }
    throw new JiraError(res.status, `Jira ${method} failed with ${res.status}`, text.slice(0, 300));
  }
  if (res.status === 204) return null;
  const ct = (res.headers && res.headers.get && res.headers.get('content-type')) || 'application/json';
  return ct.includes('json') ? res.json() : res.text();
}

const app = () => api.asApp();

export const jira = {
  getIssue: (issueIdOrKey, fields) => call(app(), route`/rest/api/3/issue/${issueIdOrKey}?fields=${fields.join(',')}`),
  editIssue: (issueIdOrKey, payload) => call(app(), route`/rest/api/3/issue/${issueIdOrKey}?notifyUsers=false`, { method: 'PUT', body: payload }),
  editIssueNotify: (issueIdOrKey, payload) => call(app(), route`/rest/api/3/issue/${issueIdOrKey}`, { method: 'PUT', body: payload }),
  getComment: (issueIdOrKey, commentId) => call(app(), route`/rest/api/3/issue/${issueIdOrKey}/comment/${commentId}`),
  listComments: (issueIdOrKey, startAt) => call(app(), route`/rest/api/3/issue/${issueIdOrKey}/comment?startAt=${startAt}&maxResults=100`),
  updateComment: (issueIdOrKey, commentId, body) => call(app(), route`/rest/api/3/issue/${issueIdOrKey}/comment/${commentId}?notifyUsers=false`, { method: 'PUT', body }),
  getAttachmentText: async (attachmentId) => {
    const res = await requestWithRetry(app(), route`/rest/api/3/attachment/content/${attachmentId}?redirect=false`, { headers: { Accept: '*/*' } });
    if (res.status !== 200) throw new JiraError(res.status, `Attachment download failed with ${res.status}`);
    return res.text();
  },
  deleteAttachment: (attachmentId) => call(app(), route`/rest/api/3/attachment/${attachmentId}`, { method: 'DELETE' }),
  searchJql: (body) => call(app(), route`/rest/api/3/search/jql`, { method: 'POST', body }),
  approximateCount: (jql) => call(app(), route`/rest/api/3/search/approximate-count`, { method: 'POST', body: { jql } }),
  parseJql: (jql) => call(app(), route`/rest/api/3/jql/parse?validation=strict`, { method: 'POST', body: { queries: [jql] } }),
  // Runs as the signed-in user: true only if they hold the global "Administer Jira" permission.
  isJiraAdmin: async () => {
    const r = await call(api.asUser(), route`/rest/api/3/mypermissions?permissions=ADMINISTER`);
    return !!(r && r.permissions && r.permissions.ADMINISTER && r.permissions.ADMINISTER.havePermission);
  },
};

// Edit with notifyUsers=false (avoids an email per redaction); some sites refuse that flag
// to apps without admin rights, so fall back to a normal edit on 400/403.
export async function editIssueQuietly(issueIdOrKey, payload) {
  try {
    return await jira.editIssue(issueIdOrKey, payload);
  } catch (e) {
    if (e instanceof JiraError && (e.status === 400 || e.status === 403)) return jira.editIssueNotify(issueIdOrKey, payload);
    throw e;
  }
}
