// Free / Standard / Advanced gating.
// - Free (up to 10 users) is a Marketplace pricing setting: those sites get an active
//   license with the Standard capability set, so they are treated as Standard here.
// - Editions come from license.capabilitySet ('capabilityadvanced' = Advanced). An install
//   with no edition value yet counts as Standard (Atlassian's recommended pattern).
// - Development and staging installs have no license unless installed with --license, so
//   they get Advanced to allow testing. Production with no license gets nothing.
import { getAppContext } from '@forge/api';

export const TIERS = ['unlicensed', 'standard', 'advanced'];

export const FEATURES = {
  unlicensed: { realtimeRedaction: false, vault: false, reveal: false, retention: false, auditDays: 0, csvExport: false },
  standard: { realtimeRedaction: true, vault: false, reveal: false, retention: false, auditDays: 30, csvExport: true },
  advanced: { realtimeRedaction: true, vault: true, reveal: true, retention: true, auditDays: null, csvExport: true },
};

export function tierFromLicense(license, environmentType) {
  const env = String(environmentType || '').toUpperCase();
  if (!license) return env === 'PRODUCTION' ? 'unlicensed' : 'advanced';
  const active = license.isActive !== undefined ? license.isActive : license.active;
  if (active === false) return 'unlicensed';
  const cap = String(license.capabilitySet || '').trim().toLowerCase();
  return cap === 'capabilityadvanced' ? 'advanced' : 'standard';
}

export function currentTier() {
  let ctx;
  try { ctx = getAppContext() || {}; } catch { ctx = {}; }
  return tierFromLicense(ctx.license, ctx.environmentType);
}

export function featuresFor(tier) {
  return FEATURES[tier] || FEATURES.unlicensed;
}

export function requireFeature(tier, feature) {
  if (!featuresFor(tier)[feature]) {
    const e = new Error(`This needs the ${feature === 'realtimeRedaction' ? 'Standard' : 'Advanced'} edition of Belvoid Guard.`);
    e.code = 'EDITION_REQUIRED';
    throw e;
  }
}
