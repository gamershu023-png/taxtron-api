import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { data } from '../tests/fakeKvs';
import { reset, user } from '../tests/fakePermissions';
import { FakeJira, demoProject } from './fakeJira';
import { APP_ID, ENVIRONMENT_ID, openApp, startBrowser, stopBrowser, type Opened } from './harness';

vi.mock('@forge/kvs', () => import('../tests/fakeKvs'));
vi.mock('@forge/api', () => import('../tests/fakePermissions'));
const { handler } = await import('../src/index');
const resolver = handler as unknown as (event: any, runtime: any) => Promise<unknown>;

const NOW = '2026-12-23T10:00:00Z'; // a Wednesday
const day = (offset: number) => new Date(Date.parse('2026-12-23') + offset * 86_400_000).toISOString().slice(0, 10);
const PROJECT = { type: 'jira:projectPage', project: { key: 'KAN' } };
const SHOTS = process.env.SHOTS;

let jira: FakeJira;
beforeAll(startBrowser);
afterAll(stopBrowser);
beforeEach(() => {
  data.clear();
  reset();
  jira = new FakeJira();
  demoProject(jira, day);
});

const open = async (extension: Record<string, unknown> = PROJECT, options = {}) => {
  const app = await openApp(jira, resolver, extension, { now: NOW, ...options });
  return app;
};
const ready = async (app: Opened) => app.page.waitForSelector('.tree-row');
const shot = async ({ page }: Opened, name: string) => SHOTS && page.screenshot({ path: `${SHOTS}/${name}.png` });
const edits = () => jira.requests.filter((request) => request.method === 'PUT');
const row = (app: Opened, key: string) => app.page.locator('.tree-row', { has: app.page.getByRole('button', { name: key, exact: true, includeHidden: true }) });

/** Screen position of a calendar day on an issue's bar, from what the page itself shows. */
async function barPoint(app: Opened, key: string, date: string) {
  const top = await row(app, key).boundingBox();
  const x = await app.page.evaluate((iso: string) => {
    const scroll = document.querySelector('.timeline-scroll')!;
    // Week zoom: 16 px a day, starting 15 days before the earliest bar (7 Dec).
    const days = (Date.parse(iso) - Date.parse('2026-12-07')) / 86_400_000 + 15;
    return scroll.getBoundingClientRect().left - scroll.scrollLeft + days * 16 + 8;
  }, date);
  return { x, y: top!.y + top!.height / 2 };
}
async function drag(app: Opened, from: { x: number; y: number }, to: { x: number; y: number }) {
  const { mouse } = app.page;
  await mouse.move(from.x, from.y);
  await mouse.down();
  await mouse.move((from.x + to.x) / 2, (from.y + to.y) / 2, { steps: 4 });
  await mouse.move(to.x, to.y, { steps: 4 });
  await mouse.up();
}
const text = (app: Opened, selector: string) => app.page.locator(selector).innerText();

describe('chart', () => {
  it('opens a project without any setup, reading only', async () => {
    const app = await open();
    await ready(app);
    expect(await app.page.locator('.tree-row').count()).toBe(12);
    expect(await row(app, 'KAN-4').innerText()).toContain('6d');
    await shot(app, '1-chart');
    expect(app.problems).toEqual([]);
    expect(jira.requests.every((r) => r.method === 'GET' || r.path === '/rest/api/3/search/jql')).toBe(true);
    const search = jira.requests.find((r) => r.path === '/rest/api/3/search/jql')!;
    expect(search.body.fields).toEqual(expect.arrayContaining(['summary', 'issuelinks', 'duedate', 'customfield_10015']));
  });

  it('stages a drag with its cascade, and writes to Jira only on Apply', async () => {
    const app = await open();
    await ready(app);
    // Build (25 Dec - 1 Jan) moves 7 days; review and go-live depend on it.
    const from = await barPoint(app, 'KAN-4', day(4));
    await drag(app, from, { x: from.x + 7 * 16, y: from.y });
    expect(await text(app, '.sandbox')).toContain('3 unsaved date changes');
    expect(edits()).toHaveLength(0);
    await shot(app, '2-staged');

    await app.page.getByRole('button', { name: 'Preview diff' }).click();
    const diff = await text(app, '.diff');
    expect(diff).toContain('KAN-4');
    expect(diff).toContain('8 Jan 2027');
    expect(diff).toContain('Pushed by a dependency');
    await shot(app, '3-diff');
    await app.page.locator('dialog').getByRole('button', { name: 'Apply to Jira' }).click();
    await app.page.getByText('Applied to 3 issues in Jira.').waitFor();
    expect(jira.issues.get('KAN-4')).toMatchObject({ start: '2027-01-01', due: '2027-01-08' });
    expect(jira.issues.get('KAN-6')!.start).toBe('2027-01-11');
    expect(edits()).toHaveLength(3);
    // The snapshot was saved before the first edit and holds the old dates.
    expect([...data.keys()]).toContain('undo:project-KAN:latest:c0');

    await app.page.locator('.sandbox').getByRole('button', { name: 'Undo last Apply' }).click();
    await app.page.getByText('Restored 3 issues.').waitFor();
    expect(jira.issues.get('KAN-4')).toMatchObject({ start: day(2), due: day(9) });
    expect(jira.issues.get('KAN-6')).toMatchObject({ start: day(12), due: day(14) });
    expect(jira.issues.get('KAN-9')).toMatchObject({ start: day(19), due: day(19) });
    expect([...data.keys()].filter((key) => key.startsWith('undo:'))).toEqual([]);
    expect(app.problems).toEqual([]);
  });

  it('undoes and redoes staged edits with the keyboard', async () => {
    const app = await open();
    await ready(app);
    const from = await barPoint(app, 'KAN-8', day(12));
    await drag(app, from, { x: from.x + 3 * 16, y: from.y });
    expect(await text(app, '.sandbox')).toContain('1 unsaved');
    await app.page.keyboard.press('Control+z');
    expect(await app.page.locator('.sandbox').count()).toBe(0);
    await app.page.keyboard.press('Control+y');
    expect(await text(app, '.sandbox')).toContain('1 unsaved');
    await app.page.getByRole('button', { name: 'Discard' }).click();
    expect(await app.page.locator('.sandbox').count()).toBe(0);
    expect(edits()).toHaveLength(0);
  });

  it('resizes from the right edge', async () => {
    const app = await open();
    await ready(app);
    const end = await barPoint(app, 'KAN-8', day(13));
    await drag(app, { x: end.x + 6, y: end.y }, { x: end.x + 6 + 16, y: end.y });
    await app.page.getByRole('button', { name: 'Apply to Jira' }).click();
    await app.page.getByText('Applied to 1 issue in Jira.').waitFor();
    expect(jira.issues.get('KAN-8')).toMatchObject({ start: day(12), due: day(14) });
    expect(edits()[0]!.body.fields).toEqual({ duedate: day(14) });
  });

  it('schedules an undated issue and moves an epic with its children', async () => {
    const app = await open();
    await ready(app);
    const button = await barPoint(app, 'KAN-12', day(1));
    await app.page.mouse.click(button.x, button.y);
    expect(await text(app, '.sandbox')).toContain('1 unsaved');
    const epic = await barPoint(app, 'KAN-7', day(15));
    await drag(app, epic, { x: epic.x + 7 * 16, y: epic.y });
    await app.page.getByRole('button', { name: 'Apply to Jira' }).click();
    await app.page.getByText('Applied to 3 issues in Jira.').waitFor();
    expect(jira.issues.get('KAN-12')).toMatchObject({ start: day(0), due: day(2) }); // 20 h = 3 days
    expect(jira.issues.get('KAN-8')).toMatchObject({ start: day(19), due: day(20) });
    expect(jira.issues.get('KAN-9')).toMatchObject({ start: day(26), due: day(26) });
    expect(jira.issues.get('KAN-7')).toMatchObject({ start: null, due: null });
  });
});

describe('failures', () => {
  it('reports each refused issue, keeps it staged and still undoes the rest', async () => {
    jira.issues.get('KAN-6')!.refuses = 'permission';
    jira.issues.get('KAN-9')!.refuses = 'screen';
    jira.throttleNext = 1;
    const app = await open();
    await ready(app);
    const from = await barPoint(app, 'KAN-4', day(4));
    await drag(app, from, { x: from.x + 7 * 16, y: from.y });
    await app.page.getByRole('button', { name: 'Apply to Jira' }).click();
    const dialog = app.page.getByRole('dialog', { name: 'Some changes were not applied' });
    await dialog.waitFor();
    const summary = await dialog.innerText();
    expect(summary).toContain('1 of 3 issues were updated');
    expect(summary).toContain('You do not have permission to edit this issue.');
    expect(summary).toContain("add the field to the project's edit screen");
    await shot(app, '4-partial-failure');
    await dialog.getByRole('button', { name: 'Close' }).last().click();
    expect(await text(app, '.sandbox')).toContain('2 unsaved');
  });

  it('does not overwrite dates someone else changed meanwhile', async () => {
    const app = await open();
    await ready(app);
    const from = await barPoint(app, 'KAN-8', day(12));
    await drag(app, from, { x: from.x + 3 * 16, y: from.y });
    jira.issues.get('KAN-8')!.due = '2027-02-01';
    await app.page.getByRole('button', { name: 'Apply to Jira' }).click();
    await app.page.getByText('Someone changed this issue in Jira since you loaded it').waitFor();
    expect(edits()).toHaveLength(0);
    expect(jira.issues.get('KAN-8')!.due).toBe('2027-02-01');
  });

  it('shows circular links without freezing', async () => {
    jira.link('KAN-9', 'KAN-4');
    const app = await open();
    await ready(app);
    expect(await text(app, '.banner')).toContain('Circular dependencies');
  });

  it('works on a site without a Start Date field and without boards, in German', async () => {
    jira.hasStartField = false;
    jira.hasBoards = false;
    jira.blocks = { id: '10000', name: 'Blockiert', inward: 'wird blockiert von', outward: 'blockiert' };
    const app = await open();
    await ready(app);
    expect(await text(app, '.banner')).toContain('No Start Date field');
    await app.page.locator('.source').click();
    await app.page.locator('.pick').first().waitFor();
    expect(await app.page.getByRole('tab', { name: 'Boards' }).count()).toBe(0);
    await app.page.getByRole('button', { name: 'Close' }).click();
    await row(app, 'KAN-6').click();
    expect(await text(app, '.links')).toContain('KAN-4');
  });

  it('explains an empty project', async () => {
    const app = await open({ type: 'jira:projectPage', project: { key: 'EMPTY' } });
    await app.page.getByText('There are no issues here yet').waitFor();
    expect(app.problems).toEqual([]);
  });

  it('shows a bad JQL as an error and lets the user choose again', async () => {
    const app = await open({ type: 'jira:globalPage' });
    await app.page.getByRole('tab', { name: 'JQL' }).click();
    await app.page.locator('textarea').fill('nonsense');
    await app.page.getByRole('button', { name: 'Open', exact: true }).click();
    await app.page.getByText('Error in the JQL Query').waitFor();
    await app.page.getByRole('button', { name: 'Choose something else' }).click();
    await app.page.locator('.pick', { hasText: 'Project KAN' }).click();
    await ready(app);
  });
});

describe('details, links, baselines and exports', () => {
  it('edits dates and links by keyboard-friendly controls', async () => {
    const app = await open();
    await ready(app);
    await row(app, 'KAN-8').click();
    expect(await text(app, '.details')).toContain('of slack');
    await app.page.getByLabel('Due').fill('2027-01-08');
    await app.page.getByLabel('Due').press('Enter');
    expect(await text(app, '.sandbox')).toContain('1 unsaved');

    const field = app.page.getByLabel('Add a predecessor by key');
    await field.fill('kan-9');
    await field.press('Enter');
    await app.page.getByText('so this link would be circular').waitFor();
    await field.fill('KAN-5');
    await field.press('Enter');
    await app.page.getByRole('button', { name: 'Create link in Jira' }).click();
    await app.page.locator('.links', { hasText: 'KAN-5' }).waitFor();
    expect([...jira.links.values()]).toContainEqual({ from: 'KAN-5', to: 'KAN-8' });
    await shot(app, '5-details');

    await app.page.getByRole('button', { name: 'Remove link with KAN-5' }).click();
    await app.page.getByRole('button', { name: 'Remove link in Jira' }).click();
    await app.page.locator('.links', { hasText: 'KAN-5' }).waitFor({ state: 'detached' });
    expect([...jira.links.values()]).not.toContainEqual({ from: 'KAN-5', to: 'KAN-8' });
  });

  it('creates a link by dragging from the handle', async () => {
    const app = await open();
    await ready(app);
    const from = await barPoint(app, 'KAN-5', day(5));
    const handle = { x: from.x + 8 + 8, y: from.y };
    await app.page.mouse.move(from.x, from.y);
    await drag(app, handle, await barPoint(app, 'KAN-8', day(12)));
    await app.page.getByText('KAN-5 will block KAN-8').waitFor();
    await app.page.getByRole('button', { name: 'Cancel' }).click();
    expect(jira.requests.some((r) => r.path === '/rest/api/3/issueLink')).toBe(false);
  });

  it('saves a baseline, shows slip and workload', async () => {
    const app = await open();
    await ready(app);
    await app.page.getByRole('button', { name: 'Settings' }).click();
    await app.page.getByLabel('Baseline name').fill('Plan of record');
    await app.page.getByRole('button', { name: 'Save baseline' }).click();
    await app.page.locator('dialog').getByText('Plan of record').waitFor();
    await shot(app, '6-settings');
    await app.page.getByRole('button', { name: 'Cancel' }).click();
    const from = await barPoint(app, 'KAN-4', day(4));
    await drag(app, from, { x: from.x + 7 * 16, y: from.y });
    await app.page.getByRole('button', { name: 'Workload' }).click();
    expect(await text(app, '.workload')).toContain('Dev Patel');
    expect(await text(app, '.workload')).toMatch(/days over/);
    await app.page.mouse.move(5, 5);
    await shot(app, '7-baseline-workload');
    // Only keys and day numbers are stored, never summaries.
    const stored = [...data].filter(([key]) => key.startsWith('baseline:') && key.includes(':c')).map(([, json]) => json).join('');
    expect(stored).toContain('KAN-4');
    expect(stored).not.toContain('account page');
    expect(app.problems).toEqual([]);
  });

  it('exports CSV, PNG and print pages', async () => {
    jira.issues.get('KAN-12')!.summary = '=HYPERLINK("http://x","y")';
    const app = await open();
    await ready(app);
    const exportAs = async (name: string) => {
      await app.page.locator('.menu summary').click();
      const download = app.page.waitForEvent('download');
      await app.page.getByRole('button', { name }).click();
      return (await download).path();
    };
    const csv = readFileSync(await exportAs('Spreadsheet (CSV)'), 'utf8');
    expect(csv.split('\r\n')).toHaveLength(14);
    expect(csv).toContain('KAN-6,Accessibility review,Task,KAN-1,To Do,Mina Lee,2027-01-04,2027-01-06,3,0,12,');
    expect(csv).toContain('KAN-4 FS; KAN-5 FS');
    expect(csv).toContain(`"'=HYPERLINK(""http://x"",""y"")"`);
    const png = readFileSync(await exportAs('Image (PNG)'));
    expect(png.subarray(1, 4).toString()).toBe('PNG');
    if (SHOTS) (await import('node:fs')).writeFileSync(`${SHOTS}/8-export.png`, png);

    await app.page.evaluate(() => (window.print = () => {}));
    await app.page.locator('.menu summary').click();
    await app.page.getByRole('button', { name: 'Print or save as PDF' }).click();
    expect(await app.page.locator('.print-page svg').count()).toBe(1);
    const pdf = await app.page.pdf({ preferCSSPageSize: true, ...(SHOTS ? { path: `${SHOTS}/9-print.pdf` } : {}) });
    expect(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
    expect(app.problems).toEqual([]);
  });

  it('shows the issue panel and opens the chart on that issue', async () => {
    const panel = await open({ type: 'jira:issuePanel', project: { key: 'KAN' }, issue: { key: 'KAN-6' } }, { width: 760, height: 160 });
    await panel.page.getByText('Waits for').waitFor();
    const content = await text(panel, '.issue-panel');
    expect(content).toContain('KAN-4, KAN-5');
    await shot(panel, '10-issue-panel');
    await panel.page.getByRole('button', { name: 'Open in Belvoid Gantt' }).click();
    const path = `/jira/apps/${APP_ID}/${ENVIRONMENT_ID}/focus/KAN-6`;
    await expect.poll(() => panel.navigations).toEqual([path]);

    const chart = await open({ type: 'jira:globalPage', location: `https://x.atlassian.net${path}` });
    await chart.page.locator('.details').waitFor();
    expect(await text(chart, '.details')).toContain('Accessibility review');
  });

  it('follows Jira into dark mode', async () => {
    const app = await open(PROJECT, { dark: true });
    await ready(app);
    await shot(app, '11-dark');
    expect(app.problems).toEqual([]);
  });
});

describe('plan summary, filters and colours', () => {
  it('counts what needs attention and filters by it', async () => {
    jira.issues.get('KAN-3')!.due = day(-2);
    const app = await open();
    await ready(app);
    const bar = await text(app, '.summary-bar');
    expect(bar).toContain('11 Jan 2027');
    expect(bar).toMatch(/1\s*overdue/);
    expect(bar).toMatch(/2\s*unscheduled/);
    await app.page.getByRole('button', { name: /unscheduled/ }).click();
    expect(await app.page.locator('.tree-row').count()).toBe(2);
    // Scheduling one stages it; it stays in sight until it is applied.
    await row(app, 'KAN-12').click();
    await app.page.getByRole('button', { name: '+ Schedule' }).click();
    expect(await app.page.locator('.tree-row').count()).toBe(2);
    expect(await text(app, '.summary-bar')).toMatch(/1\s*unscheduled/);
    await app.page.getByRole('button', { name: /unscheduled/ }).click();
    await app.page.getByLabel('Person').selectOption({ label: 'Mina Lee' });
    expect(await app.page.locator('.tree-row').count()).toBe(4); // two issues and their epics
    await app.page.getByRole('button', { name: /overdue/ }).click();
    await app.page.getByRole('button', { name: 'Clear search and filters' }).click();
    expect(await app.page.locator('.tree-row').count()).toBe(12);
    expect(app.problems).toEqual([]);
  });

  it('colours by person, shows date columns and bar details, and remembers the choice', async () => {
    jira.issues.get('KAN-3')!.due = day(-2);
    const app = await open();
    await ready(app);
    await app.page.getByLabel('Colour bars by').selectOption('person');
    expect(await text(app, '.legend')).toContain('Dev Patel');
    await app.page.getByRole('button', { name: 'Dates' }).click();
    expect(await row(app, 'KAN-4').innerText()).toContain('25 Dec 2026');
    const bar = await barPoint(app, 'KAN-3', day(-5));
    await app.page.mouse.move(bar.x, bar.y);
    expect(await text(app, '.bar-tooltip')).toContain('2 work days late');
    await shot(app, '13-by-person');
    await app.page.reload();
    await ready(app);
    expect(await app.page.getByLabel('Colour bars by').inputValue()).toBe('person');
    expect(await row(app, 'KAN-4').innerText()).toContain('25 Dec 2026');
    expect(app.problems).toEqual([]);
  });

  it('moves and resizes bars with the keyboard, over weekends in both directions', async () => {
    const app = await open();
    await ready(app);
    await row(app, 'KAN-8').click(); // 4 to 5 January, Monday and Tuesday
    await app.page.locator('.tree').focus();
    await app.page.keyboard.press('Alt+ArrowLeft');
    expect(await app.page.getByLabel('Start', { exact: true }).inputValue()).toBe('2027-01-01');
    expect(await app.page.getByLabel('Due', { exact: true }).inputValue()).toBe('2027-01-04');
    await app.page.locator('.tree').focus();
    await app.page.keyboard.press('Alt+ArrowRight');
    expect(await app.page.locator('.sandbox').count()).toBe(0);
    await app.page.keyboard.press('Alt+Shift+ArrowRight');
    expect(await app.page.getByLabel('Due', { exact: true }).inputValue()).toBe('2027-01-06');
    expect(edits()).toHaveLength(0);
  });

  it('zooms with Ctrl and the wheel, and returns to today', async () => {
    const app = await open();
    await ready(app);
    const point = await barPoint(app, 'KAN-4', day(4));
    await app.page.mouse.move(point.x, point.y);
    await app.page.keyboard.down('Control');
    await app.page.mouse.wheel(0, -100);
    await app.page.keyboard.up('Control');
    // The wheel event is handled after the call returns.
    await expect.poll(() => app.page.getByRole('button', { name: 'Day', exact: true }).getAttribute('aria-pressed')).toBe('true');
    const left = () => app.page.evaluate(() => document.querySelector('.timeline-scroll')!.scrollLeft);
    await app.page.evaluate(() => (document.querySelector('.timeline-scroll')!.scrollLeft = 0));
    await app.page.getByRole('button', { name: 'Today' }).click();
    await expect.poll(left).toBeGreaterThan(300);
  });
});

describe('licence, access and first plan', () => {
  it('shows settings to everyone and lets only admins change them', async () => {
    jira.isAdmin = user.isAdmin = false;
    const app = await open();
    await ready(app);
    await app.page.getByRole('button', { name: 'Settings' }).click();
    await app.page.getByText('Only a Jira admin can change them.').waitFor();
    expect(await app.page.getByLabel('Hours per day').isDisabled()).toBe(true);
    expect(await app.page.getByRole('button', { name: 'Save settings' }).count()).toBe(0);
    // Baselines belong to the plan, not to the site.
    await app.page.getByLabel('Baseline name').fill('Mine');
    await app.page.getByRole('button', { name: 'Save baseline' }).click();
    await app.page.locator('dialog').getByText('Mine').waitFor();
    expect(app.problems).toEqual([]);
  });

  it('plans everything without dates in one click, and saves nothing until Apply', async () => {
    const app = await open();
    await ready(app);
    await app.page.getByRole('button', { name: 'Auto-plan' }).click();
    expect(await text(app, '.sandbox')).toContain('2 unsaved date changes');
    expect(await text(app, '.summary-bar')).toMatch(/0\s*unscheduled/);
    expect(await app.page.getByRole('button', { name: 'Auto-plan' }).count()).toBe(0);
    expect(edits()).toHaveLength(0);
    await app.page.getByRole('button', { name: 'Apply to Jira' }).click();
    await app.page.getByText('Applied to 2 issues in Jira.').waitFor();
    expect(jira.issues.get('KAN-12')).toMatchObject({ start: day(0), due: day(2) });
  });

  it('shows how to subscribe when the licence has lapsed, and reads nothing', async () => {
    const app = await open(PROJECT, { license: { active: false } });
    await app.page.getByText('has no active subscription').waitFor();
    expect(jira.requests).toEqual([]);
    const panel = await open({ type: 'jira:issuePanel', issue: { key: 'KAN-4' } }, { license: { active: false } });
    await panel.page.getByText('needs an active subscription').waitFor();
    const paid = await open(PROJECT, { license: { active: true } });
    await ready(paid);
    expect([...app.problems, ...panel.problems, ...paid.problems]).toEqual([]);
  });
});

describe('scale', () => {
  it('stays smooth with 2,500 issues and says when there are more', async () => {
    for (let i = 1; i <= 2_600; i++) {
      jira.add({
        key: `BIG-${i}`,
        summary: `Work item ${i}`,
        type: i % 25 === 1 ? 'Epic' : 'Task',
        ...(i % 25 === 1 ? {} : { parent: `BIG-${i - ((i - 1) % 25)}` }),
        start: day(Math.floor(i / 12)),
        due: day(Math.floor(i / 12) + (i % 9)),
        status: 'To Do',
        assignee: `Person ${i % 30}`,
        estimate: i % 16,
      });
      if (i > 30 && i % 25 !== 1 && (i - 26) % 25 !== 1) jira.link(`BIG-${i - 26}`, `BIG-${i}`);
    }
    const app = await open({ type: 'jira:projectPage', project: { key: 'BIG' } });
    await app.page.getByText('Only the first 2,500 issues are shown').waitFor({ timeout: 60_000 });
    expect(await app.page.locator('.tree-row').count()).toBeLessThan(60);
    const frames: number[] = await app.page.evaluate(async () => {
      const scroll = document.querySelector('.timeline-scroll')!;
      const times: number[] = [];
      let last = performance.now();
      for (let i = 0; i < 90; i++) {
        scroll.scrollTop += 160;
        scroll.scrollLeft += 12;
        await new Promise(requestAnimationFrame);
        const now = performance.now();
        times.push(now - last);
        last = now;
      }
      return times;
    });
    const median = frames.sort((a, b) => a - b)[45]!;
    console.log(`scrolling 2,500 issues: ${median.toFixed(1)} ms per frame (median), ${frames[85]!.toFixed(1)} ms (95th)`);
    expect(median).toBeLessThan(34); // software rendering; 16.7 is one frame at 60 FPS
    await shot(app, '12-large');
  }, 120_000);
});
