// Checks the manifest, the sources and the built UI against the CLAUDE.md invariants that a
// machine can check. Run after `npm run build`; `forge lint` and `forge eligibility` still decide.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { parse } from 'yaml';

const root = fileURLToPath(new URL('..', import.meta.url));
const problems = [];
const check = (ok, message) => ok || problems.push(message);
const filesIn = (dir) =>
  readdirSync(join(root, dir), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));

// Manifest
const manifestText = readFileSync(join(root, 'manifest.yml'), 'utf8');
const manifest = parse(manifestText);
const SCOPES = [
  'read:jira-work',
  'write:jira-work',
  'read:jira-user',
  'read:board-scope:jira-software',
  'read:project:jira',
  'read:sprint:jira-software',
  'read:field:jira',
  'storage:app',
];
check(!manifest.permissions.external, 'manifest: permissions.external is not allowed (invariant 3)');
check(!manifest.remotes && !manifest.connectModules, 'manifest: remotes and Connect modules break Runs on Atlassian');
check(!manifest.permissions.content?.scripts, 'manifest: no script CSP exceptions (invariant 2)');
check(manifest.app.runtime.name === 'nodejs22.x', 'manifest: runtime must be nodejs22.x');
check(manifest.app.licensing?.enabled === true, 'manifest: a paid app needs app.licensing.enabled');
check(
  JSON.stringify([...manifest.permissions.scopes].sort()) === JSON.stringify([...SCOPES].sort()),
  'manifest: scopes differ from the approved list (spec section 3, plus read:project:jira for boards)',
);
for (const [type, modules] of Object.entries(manifest.modules)) {
  for (const { key, icon } of modules) {
    if (type === 'function') continue;
    const [, resource, file] = /^resource:([^;]+);(.+)$/.exec(icon ?? '') ?? [];
    const path = manifest.resources.find((r) => r.key === resource)?.path;
    check(path && existsSync(join(root, path, file)), `manifest: ${key} needs a bundled icon (invariant 3)`);
  }
}

// Sources
for (const file of [...filesIn('src'), ...filesIn('static/frontend/src')]) {
  const text = readFileSync(file, 'utf8');
  check(!/\/rest\/api\/[23]\/search(?!\/jql)/.test(text), `${file}: removed search endpoint (invariant 1)`);
  check(!/WebAssembly|\.wasm\b/.test(text), `${file}: WebAssembly (invariant 2)`);
}
for (const file of filesIn('src')) {
  const text = readFileSync(file, 'utf8');
  // access.ts may ask Jira for the signed-in user's own permissions, and nothing else.
  const isAccess = file.endsWith('access.ts');
  check(isAccess || !/requestJira\(|from '@forge\/api'/.test(text), `${file}: Jira call in a resolver (invariant 4)`);
  check(!/asApp\(/.test(text), `${file}: the app never acts as itself (invariant 4)`);
  const paths = [...text.matchAll(/route`([^?`]*)/g)].map(([, path]) => path);
  check(paths.every((path) => path === '/rest/api/3/mypermissions'), `${file}: only mypermissions may be called (invariant 4)`);
}

// Built UI. These hosts only occur in library error messages and XML namespaces; nothing loads them.
const TEXT_ONLY_HOSTS = ['www.w3.org', 'reactjs.org', 'developer.atlassian.com', 'go.atlassian.com', 'iframe-resizer.com'];
if (!existsSync(join(root, 'static/frontend/dist/index.html'))) {
  problems.push('static/frontend/dist is missing: run `npm run build` first');
} else {
  for (const file of filesIn('static/frontend/dist')) {
    check(!file.endsWith('.wasm'), `${file}: WebAssembly (invariant 2)`);
    if (!/\.(html|js|css|svg)$/.test(file)) continue;
    const text = readFileSync(file, 'utf8');
    check(!/\beval\(|new Function\(/.test(text), `${file}: needs unsafe-eval (invariant 2)`);
    for (const [, host] of text.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)) {
      check(TEXT_ONLY_HOSTS.includes(host), `${file}: refers to external host ${host} (invariant 3)`);
    }
    if (file.endsWith('.html')) {
      check(!/(src|href)="(?!\.\/)/.test(text), `${file}: asset paths must be relative (vite base "./")`);
    }
  }
}

if (problems.length > 0) {
  console.error(problems.map((problem) => `✗ ${problem}`).join('\n'));
  process.exit(1);
}
console.log('✓ Manifest, sources and built UI follow the platform invariants');
