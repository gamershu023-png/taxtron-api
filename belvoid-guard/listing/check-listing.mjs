// Checks the Marketplace listing pack against Atlassian's field limits and the app itself.
// Run from belvoid-guard/:  node listing/check-listing.mjs
// Exits 1 on any problem. Limits: developer.atlassian.com/platform/marketplace/building-your-presence-on-marketplace/
import { readFileSync, existsSync, readdirSync } from 'node:fs';
/* global console, process */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const L = JSON.parse(readFileSync(join(here, 'listing.json'), 'utf8'));
const problems = [];
const fail = (m) => problems.push(m);
const max = (label, s, n) => { if (typeof s !== 'string' || !s.trim()) fail(`${label} is empty`); else if (s.length > n) fail(`${label} is ${s.length} chars (max ${n})`); };

// Field limits
max('appName', L.appName, 60);
max('tagline', L.tagline, 130);
max('summary', L.summary, 250);
max('moreDetails', L.moreDetails, 1000);
if (!Array.isArray(L.highlights) || L.highlights.length !== 3) fail('exactly 3 highlights are required');
(L.highlights || []).forEach((h, i) => {
  max(`highlight ${i + 1} title`, h.title, 50);
  max(`highlight ${i + 1} summary`, h.summary, 220);
  max(`highlight ${i + 1} caption`, h.caption, 220);
});

// Naming rules: no banned words, must not start with an Atlassian product name
const name = L.appName.toLowerCase();
for (const w of ['atlassian', 'plugin', 'beta', 'add-on', 'addon']) if (name.includes(w)) fail(`appName must not contain "${w}"`);
if (/\bapp\b/.test(name)) fail('appName must not contain the word "app"');
if (/^(jira|confluence|jsm|bitbucket|trello)\b/.test(name)) fail('appName must not start with an Atlassian product name');

// Honesty rules: no certification claims, no "GDPR compliant" style promises
const allText = JSON.stringify(L) + readdirSync(here).filter((f) => f.endsWith('.md')).map((f) => readFileSync(join(here, f), 'utf8')).join('\n');
const listingText = JSON.stringify({ ...L, _note: '' });
for (const bad of [/SOC ?2 (certified|compliant)/i, /ISO ?27001 (certified|compliant)/i, /HIPAA (certified|compliant)/i, /GDPR[- ]compliant/i, /\b100% (accurate|secure)\b/i, /\bguarantee[sd]?\b/i, /\bunhackable\b/i]) {
  if (bad.test(listingText)) fail(`listing.json makes a claim we cannot back: ${bad}`);
}
if (!/History/i.test(L.moreDetails)) fail('moreDetails must keep the Jira History limitation');

// Must match the app: scopes, no egress, contact email
const manifest = readFileSync(join(root, 'manifest.yml'), 'utf8');
const scopes = [...manifest.matchAll(/^\s+-\s+([a-z]+:[a-z-]+)\s*$/gm)].map((m) => m[1]).sort();
const expected = ['read:jira-work', 'report:personal-data', 'storage:app', 'write:jira-work'];
if (JSON.stringify(scopes) !== JSON.stringify(expected)) fail(`manifest scopes changed (${scopes.join(', ')}): update 02-privacy-security.md and scope-justification.txt`);
if (/^\s*external\s*:/m.test(manifest) || /^\s*remotes\s*:/m.test(manifest)) fail('manifest now has egress (external/remotes): the zero-egress statement in 03-data-flow.md is no longer true');
if (!/editionsEnabled:\s*true/.test(manifest)) fail('manifest no longer enables editions: update 05-pricing-editions.md');
const just = readFileSync(join(here, 'scope-justification.txt'), 'utf8').trim();
if (just.length < 250 || just.length > 5000) fail(`scope-justification.txt is ${just.length} chars (Privacy & Security tab wants 250 to 5000)`);
for (const s of expected) if (!just.includes(s)) fail(`scope-justification.txt does not explain ${s}`);
if (/support@belvoid/i.test(allText)) fail('contact is bliss@belvoid.com, not support@');
if (!existsSync(join(here, 'logo-144.png'))) fail('listing/logo-144.png is missing');
else {
  const png = readFileSync(join(here, 'logo-144.png'));
  const w = png.readUInt32BE(16), h = png.readUInt32BE(20);
  if (w !== 144 || h !== 144) fail(`logo-144.png is ${w}x${h}, must be 144x144`);
}

if (problems.length) {
  console.error(`Listing check failed (${problems.length}):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Listing check passed: name ${L.appName.length}/60, tagline ${L.tagline.length}/130, summary ${L.summary.length}/250, details ${L.moreDetails.length}/1000, 3 highlights, scopes match manifest, justification ${just.length} chars.`);
