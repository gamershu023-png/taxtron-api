// Runs the built UI in Chromium against the real resolver, an in-memory KVS and the fake Jira.
import { createServer, type Server } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FakeJira } from './fakeJira';

const DIST = fileURLToPath(new URL('../static/frontend/dist/', import.meta.url));
const TYPES: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
// As strict as Forge's: nothing external, no eval.
const CSP = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'";

export const APP_ID = '79bf57a5-365f-49a6-8ded-84692fead79f';
export const ENVIRONMENT_ID = 'ea11c48c-f55a-4ad7-9acf-5fd5f3667f2f';

let server: Server;
let browser: any;
let origin = '';

export async function startBrowser() {
  server = createServer((request, response) => {
    const path = request.url === '/' ? 'index.html' : request.url!.split('?')[0]!;
    const file = join(DIST, path);
    if (!existsSync(file)) return response.writeHead(404).end();
    response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? '', 'content-security-policy': CSP }).end(readFileSync(file));
  });
  await new Promise<void>((resolve) => server.listen(0, resolve));
  origin = `http://localhost:${(server.address() as { port: number }).port}`;
  browser = await createRequire(import.meta.url)('playwright').chromium.launch();
}

export async function stopBrowser() {
  await browser?.close();
  server?.close();
}

export interface Opened {
  page: any;
  /** Console errors, uncaught errors and requests that left the app's own origin. */
  problems: string[];
  navigations: string[];
}

export async function openApp(
  jira: FakeJira,
  resolver: (event: any, runtime: any) => Promise<unknown>,
  extension: Record<string, unknown>,
  options: { width?: number; height?: number; dark?: boolean; now?: string; scale?: number; license?: { active: boolean } } = {},
): Promise<Opened> {
  const { width = 1440, height = 900, dark = false, now, scale = 1, license } = options;
  const context = await browser.newContext({ viewport: { width, height }, screen: { width, height: height + 200 }, deviceScaleFactor: scale, acceptDownloads: true });
  const page = await context.newPage();
  page.setDefaultTimeout(5_000);
  if (now) await page.clock.setFixedTime(new Date(now));
  const problems: string[] = [];
  const navigations: string[] = [];
  page.on('console', (message: any) => message.type() === 'error' && problems.push(message.text()));
  page.on('pageerror', (error: Error) => problems.push(error.message));
  page.on('request', (request: any) => {
    if (!request.url().startsWith(origin) && !request.url().startsWith('blob:')) problems.push(`external: ${request.url()}`);
  });
  await page.exposeFunction('__host', async (command: string, argument: any) => {
    if (command === 'getContext') {
      return {
        moduleKey: '',
        localId: `ari:cloud:ecosystem::extension/${APP_ID}/${ENVIRONMENT_ID}/static/x`,
        locale: 'en-US',
        extension,
        ...(license ? { license } : {}),
      };
    }
    if (command === 'invoke') return resolver({ call: { functionKey: argument.functionKey, payload: argument.payload }, context: {} }, { license });
    if (command === 'fetchProduct') {
      const { restPath, fetchRequestInit: init } = argument;
      const { status, body, headers = {} } = await jira.handle({
        method: init?.method ?? 'GET',
        path: restPath,
        body: init?.body ? JSON.parse(init.body) : null,
      });
      return { status, statusText: '', headers, body: body === null ? '' : JSON.stringify(body) };
    }
    if (command === 'navigate') navigations.push(argument.url);
    return undefined;
  });
  await page.addInitScript((isDark: boolean) => {
    (window as any).__bridge = { callBridge: (command: string, argument: unknown) => (window as any).__host(command, argument) };
    document.addEventListener('DOMContentLoaded', () => {
      if (!isDark) return;
      document.documentElement.dataset.colorMode = 'dark';
      const tokens = { surface: '#1D2125', 'surface-overlay': '#282E33', 'surface-sunken': '#161A1D', border: '#A6C5E229', text: '#B6C2CF', 'text-subtle': '#9FADBC', link: '#579DFF', 'background-selected': '#1C2B41', 'background-neutral-subtle-hovered': '#A1BDD914', 'background-brand-bold': '#579DFF', 'text-inverse': '#1D2125', 'background-warning': '#332E1B', 'background-information': '#1C2B41', 'text-information': '#85B8FF', 'background-success': '#1C3329', 'text-success': '#7EE2B8', 'background-danger': '#42221F', 'text-danger': '#FF9C8F' };
      for (const [name, value] of Object.entries(tokens)) document.documentElement.style.setProperty(`--ds-${name}`, value);
    });
  }, dark);
  await page.goto(origin);
  return { page, problems, navigations };
}
