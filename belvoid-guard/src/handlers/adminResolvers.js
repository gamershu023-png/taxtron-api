// Backend resolvers for the admin page and the issue panel (UI Kit 2 -> invoke()).
// Every admin resolver re-checks "Administer Jira" server-side: the issue panel shares
// this resolver function, so any Jira user could otherwise call admin methods directly.
// The issue id always comes from the Forge-signed context, never from the payload.
import { jira } from '../utils/jira';
import { currentTier, featuresFor, requireFeature } from '../utils/license';
import { getConfig, saveConfig, sanitizePolicy, detectorConfigFor, LIMITS, ValidationError } from '../storage/configStore';
import { appendAudit, listAudit, exportAuditCsv } from '../storage/auditLog';
import { revealOriginal } from '../storage/vault';
import { getIssueState, getStats, bumpStats } from '../storage/issueState';
import { rememberAccount } from '../storage/personalData';
import { validateCustomPattern, createDetector } from '../engine/detector';
import { redactText, createTokenFactory } from '../engine/adfRedactor';

export class ForbiddenError extends Error {
  constructor(message = 'Only Jira administrators can do this.') { super(message); this.code = 'FORBIDDEN'; }
}

const accountOf = (req) => (req && req.context && req.context.accountId) || null;

async function requireAdmin(req) {
  if (!accountOf(req)) throw new ForbiddenError('Sign in to Jira to use Belvoid Guard.');
  if (!(await jira.isJiraAdmin())) throw new ForbiddenError();
}

function issueFromContext(req) {
  const ext = (req && req.context && req.context.extension) || {};
  const issue = ext.issue || {};
  if (!issue.id || !/^\d{1,20}$/.test(String(issue.id))) throw new ValidationError('This only works inside a Jira issue.');
  return { id: String(issue.id), key: issue.key };
}

export const isConsentError = (e) => !!e && (e.name === 'NEEDS_AUTHENTICATION_ERR' || e.constructor?.name === 'NeedsAuthenticationError');

// Wraps a resolver so errors come back as { ok:false, error } instead of an opaque failure.
// Forge's "Allow access" error is re-thrown: the platform turns it into the consent prompt
// the user needs before asUser() calls (the admin check) can work.
function safe(fn) {
  return async (req) => {
    try {
      return { ok: true, data: await fn(req) };
    } catch (e) {
      if (isConsentError(e)) throw e;
      const code = e.code || (e.status ? `JIRA_${e.status}` : 'ERROR');
      if (code === 'ERROR') console.error('Belvoid Guard resolver failed', e.message);
      return { ok: false, code, error: code === 'ERROR' ? 'Something went wrong. Please try again.' : e.message };
    }
  };
}

async function canReveal(req, config, tier, { quiet = false } = {}) {
  if (!featuresFor(tier).reveal) return false;
  const accountId = accountOf(req);
  if (!accountId) return false;
  if (config.revealAccountIds.includes(accountId)) return true;
  try {
    return await jira.isJiraAdmin();
  } catch (e) {
    // The panel is opened by every agent; one who has not granted access yet must still see it.
    if (quiet && isConsentError(e)) return false;
    throw e;
  }
}

export const resolvers = {
  // ---------- admin page ----------
  getOverview: safe(async (req) => {
    await requireAdmin(req);
    const tier = currentTier();
    const [config, stats, audit] = await Promise.all([getConfig(), getStats(), listAudit({ limit: 10 })]);
    return { tier, features: featuresFor(tier), stats, recent: audit.entries, policies: config.retentionPolicies.length, customRules: config.customRules.length, limits: LIMITS };
  }),

  getConfig: safe(async (req) => {
    await requireAdmin(req);
    return { config: await getConfig(), tier: currentTier() };
  }),

  saveConfig: safe(async (req) => {
    await requireAdmin(req);
    const tier = currentTier();
    const patch = (req.payload && req.payload.config) || {};
    if (patch.retentionPolicies && patch.retentionPolicies.length) requireFeature(tier, 'retention');
    const saved = await saveConfig(patch);
    for (const id of [accountOf(req), ...(saved.revealAccountIds || [])]) await rememberAccount(id);
    await appendAudit({ type: 'config-change', actor: accountOf(req), detail: `Changed: ${Object.keys(patch).join(', ').slice(0, 200)}` }, { tier });
    return { config: saved };
  }),

  // Validates a custom rule and shows what it would redact in sample text.
  testRule: safe(async (req) => {
    await requireAdmin(req);
    const { pattern = '', flags = '', sample = '' } = req.payload || {};
    const v = validateCustomPattern(pattern, flags);
    if (!v.ok) return { valid: false, error: v.error };
    const detect = createDetector({ categories: { CARD: false, SECRET: false, GOVID: false, EMAIL: false, PHONE: false, CUSTOM: true }, customRules: [{ id: 'test', pattern, flags }] });
    const r = redactText(String(sample).slice(0, 5000), detect, createTokenFactory(), 'test');
    return { valid: true, preview: r.text, matches: r.findings.length };
  }),

  // Runs the full saved detector over pasted text (nothing is stored). With a project key,
  // uses that project's category overrides and allowlist too.
  previewText: safe(async (req) => {
    await requireAdmin(req);
    const config = await getConfig();
    const projectKey = String((req.payload && req.payload.projectKey) || '').trim().toUpperCase();
    const detect = createDetector(/^[A-Z][A-Z0-9_]{0,19}$/.test(projectKey) ? detectorConfigFor(config, projectKey) : config);
    const r = redactText(String((req.payload && req.payload.text) || '').slice(0, 20000), detect, createTokenFactory(), 'preview');
    return { preview: r.text, found: r.findings.map((f) => ({ category: f.category, ruleId: f.ruleId })) };
  }),

  validateJql: safe(async (req) => {
    await requireAdmin(req);
    const policy = sanitizePolicy({ jql: req.payload && req.payload.jql });
    const parsed = await jira.parseJql(policy.jql);
    const q = parsed && parsed.queries && parsed.queries[0];
    const errors = (q && q.errors) || [];
    if (errors.length) return { valid: false, errors };
    let count = null;
    try {
      const c = await jira.approximateCount(policy.jql);
      count = c && typeof c.count === 'number' ? c.count : null;
    } catch { /* count is optional */ }
    return { valid: true, approximateCount: count };
  }),

  listAudit: safe(async (req) => {
    await requireAdmin(req);
    return listAudit({ cursor: req.payload && req.payload.cursor, limit: 50 });
  }),

  exportAuditCsv: safe(async (req) => {
    await requireAdmin(req);
    const tier = currentTier();
    requireFeature(tier, 'csvExport');
    const days = featuresFor(tier).auditDays; // Standard: last 30 days; Advanced: everything
    const out = await exportAuditCsv({ sinceDays: days });
    await appendAudit({ type: 'config-change', actor: accountOf(req), detail: `Exported audit log CSV (${out.rows} rows)` }, { tier });
    await rememberAccount(accountOf(req));
    return out;
  }),

  // ---------- issue panel ----------
  getIssueStatus: safe(async (req) => {
    const issue = issueFromContext(req);
    const tier = currentTier();
    const [state, config] = await Promise.all([getIssueState(issue.id), getConfig()]);
    const cert = state.lastCertificate;
    return {
      tier,
      issueKey: issue.key,
      counts: state.counts || {},
      tokens: (state.tokens || []).slice(-50).reverse(),
      flags: state.flags || [],
      purgedAt: state.purgedAt,
      certificate: cert || null,
      mode: config.mode || 'redact',
      monitor: state.monitor || null,
      canReveal: await canReveal(req, config, tier, { quiet: true }),
    };
  }),

  reveal: safe(async (req) => {
    const issue = issueFromContext(req);
    const tier = currentTier();
    requireFeature(tier, 'reveal');
    const config = await getConfig();
    if (!(await canReveal(req, config, tier))) throw new ForbiddenError('You are not allowed to reveal originals.');
    const tokenId = String((req.payload && req.payload.tokenId) || '');
    if (!/^BV-[0-9A-Z]{4}$/.test(tokenId)) throw new ValidationError('Unknown token.');
    const original = await revealOriginal(issue.id, tokenId);
    // The reveal is audited before the value is returned; if logging fails, nothing is shown.
    await rememberAccount(accountOf(req));
    await appendAudit({ type: 'reveal', actor: accountOf(req), issueKey: issue.key, issueId: issue.id, tokenId, detail: original ? null : 'No vaulted original (purged or never stored)' }, { tier });
    if (!original) return { found: false };
    await bumpStats(1, 'reveals');
    return { found: true, value: original.value, category: original.category, field: original.field };
  }),

};
