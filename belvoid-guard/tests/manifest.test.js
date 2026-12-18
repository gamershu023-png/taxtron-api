// Guards the "Runs on Atlassian" rules and least-privilege scopes so a later edit cannot
// silently break eligibility. (`forge eligibility` is the final check; it needs a login.)
import fs from 'fs';
import path from 'path';
import { parse } from 'yaml';

const root = path.join(__dirname, '..');
const manifest = parse(fs.readFileSync(path.join(root, 'manifest.yml'), 'utf8'));

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}

test('no egress, remotes, Connect, providers or web triggers', () => {
  expect(manifest.permissions.external).toBeUndefined();
  expect(manifest.remotes).toBeUndefined();
  expect(manifest.providers).toBeUndefined();
  expect(manifest.connectModules).toBeUndefined();
  expect(manifest.app.connect).toBeUndefined();
  expect(manifest.modules.webtrigger).toBeUndefined();
  expect(Object.keys(manifest.permissions)).toEqual(['scopes']);
});

test('least-privilege scopes', () => {
  expect(manifest.permissions.scopes.sort()).toEqual(['read:jira-work', 'report:personal-data', 'storage:app', 'write:jira-work']);
});

test('one trigger with ignoreSelf, one licensed daily job within Forge limits', () => {
  expect(manifest.modules.trigger).toHaveLength(1);
  expect(manifest.modules.trigger[0].filter).toEqual({ ignoreSelf: true });
  expect(manifest.modules.scheduledTrigger).toEqual([expect.objectContaining({ interval: 'day', filter: { appIsLicensed: true } })]);
  const job = manifest.modules.function.find((f) => f.key === manifest.modules.scheduledTrigger[0].function);
  expect(job.timeoutSeconds).toBe(600);
  expect(job.timeoutSeconds).toBeLessThanOrEqual(900);
  expect(manifest.app.runtime.name).toBe('nodejs22.x');
  expect(manifest.app.licensing).toEqual({ enabled: true, editionsEnabled: true });
});

test('every handler in the manifest is exported by src/index.js', () => {
  const index = fs.readFileSync(path.join(root, 'src/index.js'), 'utf8');
  for (const f of manifest.modules.function) {
    const name = f.handler.split('.')[1];
    expect(index).toMatch(new RegExp(`export (const\\s+|\\{[^}]*\\b)${name}\\b`));
  }
});

test('source code makes no outbound network calls', () => {
  const files = walk(path.join(root, 'src'));
  for (const file of files) {
    const src = fs.readFileSync(file, 'utf8');
    expect({ file, fetch: /\bfetch\s*\(|requestRemote|invokeRemote|XMLHttpRequest|WebSocket|from ['"](axios|node-fetch|https?|net|dgram)['"]/.test(src) }).toEqual({ file, fetch: false });
    const urls = src.match(/https?:\/\/[^\s'"`)]+/g) || [];
    expect({ file, urls }).toEqual({ file, urls: [] });
  }
});

test('no eval-like code in the app', () => {
  for (const file of walk(path.join(root, 'src'))) {
    expect(/\beval\s*\(|new Function\s*\(/.test(fs.readFileSync(file, 'utf8'))).toBe(false);
  }
});

test('every UI module points at a resource whose file exists', () => {
  const keys = new Map(manifest.resources.map((r) => [r.key, r.path]));
  const ui = [...manifest.modules['jira:adminPage'], ...manifest.modules['jira:issuePanel']];
  for (const m of ui) {
    expect(m.render).toBe('native');
    expect(keys.has(m.resource)).toBe(true);
    expect(fs.existsSync(path.join(root, keys.get(m.resource)))).toBe(true);
  }
});

test('app id is the registered Forge app', () => {
  expect(manifest.app.id).toMatch(/^ari:cloud:ecosystem::app\/[0-9a-f-]{36}$/);
});
