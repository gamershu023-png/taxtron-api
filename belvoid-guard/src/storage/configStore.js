// Tenant settings: detection categories, allowlist, custom rules, retention policies.
import { kvs } from '@forge/kvs';
import { DEFAULT_CATEGORIES, CATEGORIES } from '../engine/patterns';
import { validateCustomPattern } from '../engine/detector';

const CONFIG_KEY = 'config:v1';
export const LIMITS = { customRules: 50, allowValues: 500, emailDomains: 100, policies: 20, revealers: 50, jqlLength: 1000 };
export const PURGE_LABEL = 'belvoid-purged';

export const DEFAULT_CONFIG = Object.freeze({
  version: 1,
  categories: { ...DEFAULT_CATEGORIES },
  allowlist: { values: [], emailDomains: [] },
  customRules: [],
  fields: { summary: true, description: true, comments: true, attachments: true },
  projects: { mode: 'all', keys: [] }, // mode: all | include | exclude
  projectOverrides: {}, // { SUP: { EMAIL: false, PHONE: true } }
  vaultEnabled: true,
  revealAccountIds: [],
  retentionPolicies: [],
});

export class ValidationError extends Error {
  constructor(message) { super(message); this.code = 'INVALID'; }
}

const PROJECT_KEY = /^[A-Z][A-Z0-9_]{0,19}$/;
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const bool = (v, d) => (typeof v === 'boolean' ? v : d);
const ACCOUNT_ID = /^[A-Za-z0-9:_-]{1,128}$/;

function cleanCategories(input, base) {
  const out = { ...base };
  if (input && typeof input === 'object') {
    for (const c of CATEGORIES) if (typeof input[c] === 'boolean') out[c] = input[c];
  }
  return out;
}

// The policy is wrapped as "(<jql>) AND (not purged)". Unbalanced brackets or quotes could
// break out of the wrapper and drop the not-purged guard, so they are refused.
export function balancedJql(jql) {
  let depth = 0;
  let quote = null;
  for (let i = 0; i < jql.length; i += 1) {
    const c = jql[i];
    if (quote) {
      if (c === '\\') { i += 1; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") quote = c;
    else if (c === '(') depth += 1;
    else if (c === ')') { depth -= 1; if (depth < 0) return false; }
  }
  return depth === 0 && !quote;
}

export const MAX_CONFIG_BYTES = 100 * 1024; // Forge KVS values are capped at 128 KiB

export function sanitizePolicy(p, i = 0) {
  const jql = str(p && p.jql, LIMITS.jqlLength + 1);
  if (!jql) throw new ValidationError(`Retention policy ${i + 1} needs a JQL query.`);
  if (jql.length > LIMITS.jqlLength) throw new ValidationError(`Retention policy ${i + 1}: JQL is longer than ${LIMITS.jqlLength} characters.`);
  if (/\border\s+by\b/i.test(jql)) throw new ValidationError(`Retention policy ${i + 1}: remove ORDER BY, Belvoid Guard adds its own.`);
  if (!balancedJql(jql)) throw new ValidationError(`Retention policy ${i + 1}: brackets or quotes are not balanced.`);
  return {
    id: /^[a-z0-9-]{1,40}$/.test(p.id || '') ? p.id : `pol-${Date.now().toString(36)}-${i}`,
    name: str(p.name, 80) || `Policy ${i + 1}`,
    jql,
    enabled: bool(p.enabled, true),
    scrubSummary: bool(p.scrubSummary, true),
    scrubDescription: bool(p.scrubDescription, true),
    scrubComments: bool(p.scrubComments, true),
    deleteAttachments: bool(p.deleteAttachments, false),
  };
}

// Validates everything an admin can send. Throws with a readable message on bad input.
export function sanitizeConfig(input, base = DEFAULT_CONFIG) {
  const src = input && typeof input === 'object' ? input : {};
  const out = JSON.parse(JSON.stringify(base));
  if (src.categories) out.categories = cleanCategories(src.categories, base.categories);
  if (src.allowlist) {
    const values = Array.isArray(src.allowlist.values) ? src.allowlist.values : base.allowlist.values;
    const domains = Array.isArray(src.allowlist.emailDomains) ? src.allowlist.emailDomains : base.allowlist.emailDomains;
    out.allowlist = {
      values: [...new Set(values.map((v) => str(v, 200)).filter(Boolean))].slice(0, LIMITS.allowValues),
      emailDomains: [...new Set(domains.map((d) => str(d, 253).toLowerCase().replace(/^@/, '')).filter((d) => /^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)))].slice(0, LIMITS.emailDomains),
    };
  }
  if (Array.isArray(src.customRules)) {
    if (src.customRules.length > LIMITS.customRules) throw new ValidationError(`At most ${LIMITS.customRules} custom rules.`);
    out.customRules = src.customRules.map((r, i) => {
      const pattern = typeof r.pattern === 'string' ? r.pattern : '';
      const flags = str(r.flags, 4);
      const v = validateCustomPattern(pattern, flags);
      if (!v.ok) throw new ValidationError(`Custom rule "${str(r.name, 80) || i + 1}": ${v.error}`);
      return { id: /^[a-z0-9-]{1,40}$/.test(r.id || '') ? r.id : `rule-${Date.now().toString(36)}-${i}`, name: str(r.name, 80) || `Rule ${i + 1}`, pattern, flags, enabled: bool(r.enabled, true) };
    });
  }
  if (src.fields) {
    for (const f of Object.keys(out.fields)) out.fields[f] = bool(src.fields[f], out.fields[f]);
  }
  if (src.projects) {
    const mode = ['all', 'include', 'exclude'].includes(src.projects.mode) ? src.projects.mode : 'all';
    const keys = Array.isArray(src.projects.keys) ? src.projects.keys.map((k) => str(k, 20).toUpperCase()).filter((k) => PROJECT_KEY.test(k)) : [];
    out.projects = { mode, keys: [...new Set(keys)].slice(0, 500) };
  }
  if (src.projectOverrides && typeof src.projectOverrides === 'object') {
    out.projectOverrides = {};
    for (const [k, v] of Object.entries(src.projectOverrides).slice(0, 500)) {
      const key = k.toUpperCase();
      if (PROJECT_KEY.test(key)) out.projectOverrides[key] = cleanCategories(v, {});
    }
  }
  out.vaultEnabled = bool(src.vaultEnabled, out.vaultEnabled);
  if (Array.isArray(src.revealAccountIds)) {
    out.revealAccountIds = [...new Set(src.revealAccountIds.filter((a) => typeof a === 'string' && ACCOUNT_ID.test(a)))].slice(0, LIMITS.revealers);
  }
  if (Array.isArray(src.retentionPolicies)) {
    if (src.retentionPolicies.length > LIMITS.policies) throw new ValidationError(`At most ${LIMITS.policies} retention policies.`);
    out.retentionPolicies = src.retentionPolicies.map(sanitizePolicy);
  }
  out.version = 1;
  return out;
}

export async function getConfig() {
  const stored = await kvs.get(CONFIG_KEY);
  if (!stored) return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  return sanitizeConfig(stored, DEFAULT_CONFIG);
}

export async function saveConfig(partial) {
  const current = await getConfig();
  const next = sanitizeConfig(partial, current);
  if (Buffer.byteLength(JSON.stringify(next)) > MAX_CONFIG_BYTES) {
    throw new ValidationError('Settings are too large to save. Shorten the allowlist or project overrides.');
  }
  await kvs.set(CONFIG_KEY, next);
  return next;
}

export function projectInScope(config, projectKey) {
  const { mode, keys } = config.projects || { mode: 'all', keys: [] };
  if (mode === 'include') return keys.includes(projectKey);
  if (mode === 'exclude') return !keys.includes(projectKey);
  return true;
}

// Detector config for one project (global categories + that project's overrides).
export function detectorConfigFor(config, projectKey) {
  return {
    categories: { ...config.categories, ...((config.projectOverrides || {})[projectKey] || {}) },
    allowlist: config.allowlist,
    customRules: config.customRules,
  };
}
