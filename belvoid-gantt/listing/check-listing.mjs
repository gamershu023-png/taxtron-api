// Checks the listing pack against Atlassian's field limits and the app itself. Run: node listing/check-listing.mjs
// Limits: developer.atlassian.com/platform/marketplace/building-your-presence-on-marketplace/
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url));
const listing = JSON.parse(read('listing.json'));
const problems = [];
const check = (ok, message) => ok || problems.push(message);
const fits = (label, text, max) => check(typeof text === 'string' && text.trim() !== '' && text.length <= max, `${label}: ${text?.length} characters, at most ${max}`);

fits('appName', listing.appName, 60);
fits('tagline', listing.tagline, 130);
fits('summary', listing.summary, 250);
fits('moreDetails', listing.moreDetails, 1000);
check(listing.highlights.length === 3, 'exactly 3 highlights are required');
for (const { title, summary, caption } of listing.highlights) {
  fits(`title "${title}"`, title, 50);
  fits(`summary of "${title}"`, summary, 220);
  fits(`caption of "${title}"`, caption, 220);
}
for (const { image, caption } of listing.extraScreenshots) fits(`caption of ${image}`, caption, 220);
check(!/atlassian|plugin|beta|add-?on|\bapp\b|^jira/i.test(listing.appName), 'appName uses a word that Atlassian does not allow');
check(!/compliant|certified|guarantee|\bbest\b|#1/i.test(JSON.stringify(listing)), 'listing.json makes a claim we cannot back');

const sizeOf = (path) => {
  const png = read(path);
  return `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`;
};
check(sizeOf(listing.logo) === '144x144', 'the logo must be 144 x 144');
check(sizeOf(listing.hero) === '960x600', 'the hero must be 960 x 600');
for (const { image } of [...listing.highlights, ...listing.extraScreenshots]) check(sizeOf(image) === '1840x900', `${image} must be 1840 x 900`);

const scopes = [...read('../manifest.yml').toString().matchAll(/^ {4}- ([a-z]+:[a-z:-]+)$/gm)].map(([, scope]) => scope);
const reasons = read('scope-justification.txt').toString();
check(scopes.length > 0 && scopes.every((scope) => reasons.includes(scope)), 'scope-justification.txt does not explain every scope');
check(reasons.length >= 250 && reasons.length <= 5000, `scope-justification.txt has ${reasons.length} characters, needs 250 to 5,000`);

const tiers = listing.pricingUsdPerUserPerMonth;
check(tiers.slice(2).every((tier, i) => tier.price <= tiers[i + 1].price), 'the price per user may not rise with size');

if (problems.length > 0) {
  console.error(problems.map((problem) => `✗ ${problem}`).join('\n'));
  process.exit(1);
}
console.log('✓ Listing pack fits the limits and matches the app');
