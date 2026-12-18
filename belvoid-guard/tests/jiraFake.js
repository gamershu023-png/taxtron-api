// A tiny in-memory Jira used by handler tests (answers the REST paths our code calls).
const api = require('@forge/api');

function createFakeJira() {
  const state = { issues: new Map(), comments: new Map(), attachments: new Map(), searchPages: [], parseErrors: [], admin: true, failLabelEdit: false, edits: [] };
  const respond = api.__respond;

  api.__setJiraHandler(async (path, opts = {}) => {
    const method = opts.method || 'GET';
    const body = opts.body ? JSON.parse(opts.body) : undefined;
    let m;
    if ((m = /^\/rest\/api\/3\/issue\/([^/?]+)\?fields=/.exec(path)) && method === 'GET') {
      const issue = state.issues.get(decodeURIComponent(m[1]));
      if (issue && state.onIssueGet) state.onIssueGet(issue);
      if (state.issueStatus) return respond(state.issueStatus, {});
      return issue ? respond(200, JSON.parse(JSON.stringify(issue))) : respond(404, {});
    }
    if ((m = /^\/rest\/api\/3\/issue\/([^/?]+)(\?notifyUsers=false)?$/.exec(path)) && method === 'PUT') {
      const issue = state.issues.get(m[1]);
      if (!issue) return respond(404, {});
      if (body.update && body.update.labels && state.failLabelEdit) return respond(400, { errors: { labels: 'Field cannot be set' } });
      state.edits.push({ id: m[1], body });
      Object.assign(issue.fields, body.fields || {});
      if (body.update && body.update.labels) issue.fields.labels = [...(issue.fields.labels || []), body.update.labels[0].add];
      return respond(204, null);
    }
    if ((m = /^\/rest\/api\/3\/issue\/([^/]+)\/comment\/([^/?]+)(\?notifyUsers=false)?$/.exec(path))) {
      const key = `${m[1]}/${m[2]}`;
      if (method === 'GET') return state.comments.has(key) ? respond(200, state.comments.get(key)) : respond(404, {});
      if (method === 'PUT') {
        if (state.failCommentPut) return respond(500, {});
        state.comments.set(key, { ...state.comments.get(key), ...body });
        return respond(200, state.comments.get(key));
      }
    }
    if ((m = /^\/rest\/api\/3\/issue\/([^/]+)\/comment\?startAt=(\d+)/.exec(path))) {
      const list = [...state.comments.entries()].filter(([k]) => k.startsWith(`${m[1]}/`)).map(([, v]) => v);
      return respond(200, { comments: list.slice(Number(m[2]), Number(m[2]) + 100), total: list.length, startAt: Number(m[2]) });
    }
    if ((m = /^\/rest\/api\/3\/attachment\/content\/([^/?]+)\?redirect=false$/.exec(path))) {
      return state.attachments.has(m[1]) ? respond(200, state.attachments.get(m[1])) : respond(404, {});
    }
    if ((m = /^\/rest\/api\/3\/attachment\/([^/?]+)$/.exec(path)) && method === 'DELETE') {
      state.attachments.delete(m[1]);
      for (const issue of state.issues.values()) issue.fields.attachment = (issue.fields.attachment || []).filter((a) => a.id !== m[1]);
      return respond(204, null);
    }
    if (path === '/rest/api/3/search/jql') {
      state.lastSearch = body;
      const page = state.searchPages.shift() || { issues: [], isLast: true };
      return respond(200, page);
    }
    if (path === '/rest/api/3/jql/parse?validation=strict') return respond(200, { queries: [{ query: body.queries[0], errors: state.parseErrors }] });
    if (path === '/rest/api/3/search/approximate-count') return respond(200, { count: 42 });
    return respond(404, { path });
  });

  api.__setUserHandler(async (path) => {
    if (path.startsWith('/rest/api/3/mypermissions')) return respond(200, { permissions: { ADMINISTER: { havePermission: state.admin } } });
    return respond(404, {});
  });

  return state;
}

function addIssue(state, { id, key, summary = 'Help', description, project = 'SUP', attachment = [], labels = [] }) {
  const issue = { id: String(id), key, fields: { summary, description, project: { key: project }, attachment, labels } };
  state.issues.set(String(id), issue);
  state.issues.set(key, issue);
  return issue;
}

module.exports = { createFakeJira, addIssue };
