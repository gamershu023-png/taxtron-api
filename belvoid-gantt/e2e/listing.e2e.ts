// Takes the pictures for the Marketplace listing from the built app with made-up data:
//   LISTING=<folder> npm run e2e -- listing
import { mkdirSync } from 'node:fs';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { FakeJira, type FakeIssue } from './fakeJira';
import { openApp, startBrowser, stopBrowser, type Opened } from './harness';

vi.mock('@forge/kvs', () => import('../tests/fakeKvs'));
vi.mock('@forge/api', () => import('../tests/fakePermissions'));
const { handler } = await import('../src/index');

const FOLDER = process.env.LISTING;
const day = (offset: number) => new Date(Date.parse('2027-01-13') + offset * 86_400_000).toISOString().slice(0, 10);

type Row = [key: number, summary: string, type: FakeIssue['type'], parent: number | null, from: number | null, to: number | null, status: FakeIssue['status'], assignee?: string, estimate?: number];
const [ASHA, DEV, MINA, TOM, LEA] = ['Asha Rao', 'Dev Patel', 'Mina Lee', 'Tom Baker', 'Lea Fischer'];
const PLAN: Row[] = [
  [1, 'Discovery', 'Epic', null, null, null, 'Done'],
  [2, 'Interview eight customers', 'Story', 1, -23, -15, 'Done', ASHA, 30],
  [3, 'Agree the scope with sales', 'Task', 1, -14, -9, 'Done', LEA, 16],
  [4, 'Customer portal', 'Epic', null, null, null, 'In Progress'],
  [5, 'Design the account page', 'Story', 4, -8, -2, 'Done', ASHA, 32],
  [6, 'Build the account page', 'Story', 4, -1, 8, 'In Progress', DEV, 44],
  [7, 'Payment history API', 'Task', 4, -6, 5, 'In Progress', TOM, 40],
  [8, 'Invoice download', 'Story', 4, 6, 13, 'To Do', TOM, 36],
  [9, 'Single sign-on', 'Story', 4, 9, 20, 'To Do', DEV, 64],
  [10, 'Accessibility review', 'Task', 4, 14, 20, 'To Do', MINA, 24],
  [11, 'Move existing customers', 'Epic', null, null, null, 'To Do'],
  [12, 'Write the import script', 'Task', 11, 0, 7, 'In Progress', LEA, 40],
  [13, 'Trial run with 50 accounts', 'Task', 11, 21, 23, 'To Do', LEA, 20],
  [14, 'Fix what the trial run finds', 'Bug', 11, 26, 30, 'To Do', DEV, 30],
  [15, 'Launch', 'Epic', null, null, null, 'To Do'],
  [16, 'Help pages and release notes', 'Task', 15, 16, 23, 'To Do', MINA, 28],
  [17, 'Train the support team', 'Task', 15, 26, 28, 'To Do', ASHA, 16],
  [18, 'Go live', 'Milestone', 15, 33, 33, 'To Do'],
];
const LINKS = [[2, 3], [3, 5], [5, 6], [6, 9], [7, 8], [8, 10], [9, 13], [12, 13], [13, 14], [14, 18], [16, 17], [17, 18]];

function portal(isDated = true): FakeJira {
  const jira = new FakeJira();
  jira.add(
    ...PLAN.map(([key, summary, type, parent, from, to, status, assignee, estimate]) => {
      const hasDates = from !== null && (isDated || status !== 'To Do');
      return {
        key: `PORT-${key}`, summary, type, status,
        start: hasDates ? day(from) : null,
        due: hasDates ? day(to!) : null,
        ...(parent ? { parent: `PORT-${parent}` } : {}),
        ...(assignee ? { assignee } : {}),
        ...(estimate ? { estimate } : {}),
      };
    }),
  );
  for (const [from, to] of LINKS) jira.link(`PORT-${from}`, `PORT-${to}`);
  return jira;
}

const open = async (jira: FakeJira) => {
  // 1,472 x 720 at 1.25 is the 1,840 x 900 that the listing asks for.
  const app = await openApp(jira, handler as never, { type: 'jira:projectPage', project: { key: 'PORT' } }, { width: 1472, height: 720, scale: 1.25, now: '2027-01-13T10:00:00Z' });
  await app.page.waitForSelector('.tree-row');
  await app.page.addStyleTag({ content: '.app { height: 100vh !important; }' });
  return app;
};
const save = async ({ page, problems }: Opened, name: string) => {
  await page.waitForTimeout(150); // the chart draws in the next frame
  await page.screenshot({ path: `${FOLDER}/${name}.png` });
  expect(problems).toEqual([]);
};
const row = (app: Opened, key: string) => app.page.locator('.tree-row', { has: app.page.getByRole('button', { name: key, exact: true, includeHidden: true }) });
const push = async (app: Opened, key: string, times: number) => {
  await row(app, key).click();
  await app.page.locator('.tree').focus();
  for (let i = 0; i < times; i++) await app.page.keyboard.press('Alt+ArrowRight');
  await app.page.locator('.details').getByRole('button', { name: 'Close' }).click();
  await app.page.mouse.move(5, 5);
};

describe.runIf(FOLDER)('listing pictures', () => {
  beforeAll(async () => {
    mkdirSync(FOLDER!, { recursive: true });
    await startBrowser();
  });
  afterAll(stopBrowser);

  it('1: the plan and its critical path', async () => {
    await save(await open(portal()), 'highlight1');
  });

  it('2: what a delay does, before Jira changes', async () => {
    const app = await open(portal());
    await push(app, 'PORT-6', 3);
    await save(app, 'highlight2-chart');
    await app.page.getByRole('button', { name: 'Preview diff' }).click();
    await save(app, 'highlight2');
  });

  it('3: baseline and workload', async () => {
    const app = await open(portal());
    await app.page.getByRole('button', { name: 'Settings' }).click();
    await app.page.getByLabel('Baseline name').fill('Agreed with sales');
    await app.page.getByRole('button', { name: 'Save baseline' }).click();
    await app.page.locator('dialog').getByText('Agreed with sales').waitFor();
    await app.page.getByRole('button', { name: 'Cancel' }).click();
    await push(app, 'PORT-6', 4);
    await app.page.getByRole('button', { name: 'Workload' }).click();
    await save(app, 'highlight3');
  });

  it('extra: auto-plan before and after, and colours by person', async () => {
    const app = await open(portal(false));
    await save(app, 'extra-autoplan-before');
    await app.page.getByRole('button', { name: 'Auto-plan' }).click();
    await app.page.mouse.move(5, 5);
    await save(app, 'extra-autoplan-after');
    const colours = await open(portal());
    await colours.page.getByLabel('Colour bars by').selectOption('person');
    await colours.page.getByRole('button', { name: 'Dates' }).click();
    await save(colours, 'extra-by-person');
  });
});
