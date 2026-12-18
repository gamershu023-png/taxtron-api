// Jest stand-in for @forge/api. Tests set `__setJiraHandler(fn)` to answer requestJira calls
// and `__setAppContext(ctx)` for license / environment.
let handler = async () => ({ status: 404, json: async () => ({}), text: async () => '' });
let userHandler = async () => ({ status: 404, json: async () => ({}), text: async () => '' });
let appContext = { environmentType: 'DEVELOPMENT', license: undefined };
const calls = [];
let privacyHandler = async () => [];

function route(strings, ...values) {
  return strings.reduce((acc, s, i) => acc + s + (i < values.length ? encodeURIComponent(String(values[i])) : ''), '');
}

function respond(status, body) {
  return {
    status,
    headers: { get: () => (typeof body === 'string' ? 'text/plain' : 'application/json') },
    json: async () => body,
    text: async () => (typeof body === 'string' ? body : JSON.stringify(body)),
  };
}

const api = {
  asApp: () => ({ requestJira: async (path, opts = {}) => { calls.push({ as: 'app', path, method: opts.method || 'GET', body: opts.body ? JSON.parse(opts.body) : undefined }); return handler(path, opts); } }),
  asUser: () => ({ requestJira: async (path, opts = {}) => { calls.push({ as: 'user', path, method: opts.method || 'GET' }); return userHandler(path, opts); } }),
};

module.exports = {
  __esModule: true,
  default: api,
  route,
  privacy: { reportPersonalData: async (accounts) => { calls.push({ as: 'privacy', accounts }); return privacyHandler(accounts); } },
  __setPrivacyHandler: (fn) => { privacyHandler = fn; },
  getAppContext: () => ({ ...appContext, invocationRemainingTimeInMillis: () => appContext.remainingMs ?? 600000 }),
  __setJiraHandler: (fn) => { handler = fn; },
  __setUserHandler: (fn) => { userHandler = fn; },
  __setAppContext: (ctx) => { appContext = ctx; },
  __calls: calls,
  __respond: respond,
};
