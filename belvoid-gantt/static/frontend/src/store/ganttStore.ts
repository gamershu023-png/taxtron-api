import { useSyncExternalStore } from 'react';
import type { BaselineMeta, SavedView, ScheduleTuple, SiteConfig, UndoSnapshot } from '../../../../src/types';
import { JiraError } from '../api/jiraClient';
import { loadFields, mapFields, type FieldMap, type JiraField } from '../api/jiraFields';
import { createLink, deleteLink, findBlocksType, loadLinkTypes, type LinkType } from '../api/jiraLinks';
import { searchIssues } from '../api/jiraSearch';
import type { Source } from '../api/jiraSources';
import { writeDates, type DateWrite, type WriteResult } from '../api/jiraWriter';
import { callKvs } from '../api/kvsClient';
import { WorkCalendar, formatDay, today } from '../engine/calendar';
import { wouldCreateCycle } from '../engine/graph';
import type { DependencyEdge, GanttTask } from '../engine/types';
import type { ColorBy } from '../chart/colors';
import type { QuickFilter } from './insights';
import { autoSchedule, computeSchedule, planUnscheduled, pushFrom, stageDates, type Dates, type Pending, type Schedule, type StageInput } from './schedule';

export type Zoom = 'day' | 'week' | 'month' | 'quarter' | 'fit';
export type Toggle = 'showCritical' | 'autoCascade' | 'showBaseline' | 'showWorkload' | 'showDates';

/** Person filter value for issues nobody is assigned to. */
export const UNASSIGNED = 'unassigned';

export interface ActiveBaseline {
  meta: BaselineMeta;
  dates: ReadonlyMap<string, Dates>;
}

export interface WriteRun {
  kind: 'apply' | 'undo';
  total: number;
  done: number;
  /** Null while the run is still going. */
  results: WriteResult[] | null;
}

export interface Toast {
  id: number;
  kind: 'info' | 'error';
  text: string;
}

export interface GanttState {
  phase: 'idle' | 'loading' | 'ready' | 'error';
  error: string | null;
  loadedCount: number;
  source: Source | null;
  truncated: boolean;
  /** Exactly what Jira holds. Never changed by editing the chart. */
  tasks: GanttTask[];
  edges: DependencyEdge[];
  config: SiteConfig | null;
  fields: JiraField[];
  fieldMap: FieldMap | null;
  linkTypes: LinkType[];
  blocks: LinkType | null;
  pending: Pending;
  /** Shown instead of `pending` while a bar is being dragged. */
  preview: Pending | null;
  undoStack: Pending[];
  redoStack: Pending[];
  run: WriteRun | null;
  lastApply: UndoSnapshot | null;
  /** The last Apply happened in this tab, so the bar offers to undo it. */
  justApplied: boolean;
  baselines: BaselineMeta[];
  activeBaseline: ActiveBaseline | null;
  views: SavedView[];
  zoom: Zoom;
  showCritical: boolean;
  autoCascade: boolean;
  showBaseline: boolean;
  showWorkload: boolean;
  /** Start and due columns in the issue list. */
  showDates: boolean;
  colorBy: ColorBy;
  quickFilter: QuickFilter | null;
  /** An account id or UNASSIGNED. */
  person: string | null;
  collapsed: ReadonlySet<string>;
  selectedKey: string | null;
  search: string;
  toasts: Toast[];
  /** First Apply or Export has succeeded. */
  hasSucceeded: boolean;
}

const NO_CHANGES: Pending = new Map();

const INITIAL: GanttState = {
  phase: 'idle',
  error: null,
  loadedCount: 0,
  source: null,
  truncated: false,
  tasks: [],
  edges: [],
  config: null,
  fields: [],
  fieldMap: null,
  linkTypes: [],
  blocks: null,
  pending: NO_CHANGES,
  preview: null,
  undoStack: [],
  redoStack: [],
  run: null,
  lastApply: null,
  justApplied: false,
  baselines: [],
  activeBaseline: null,
  views: [],
  zoom: 'week',
  showCritical: true,
  autoCascade: true,
  showBaseline: false,
  showWorkload: false,
  showDates: false,
  colorBy: 'schedule',
  quickFilter: null,
  person: null,
  collapsed: new Set(),
  selectedKey: null,
  search: '',
  toasts: [],
  hasSucceeded: false,
};

const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error));
const newId = () => crypto.randomUUID().replaceAll('-', '').slice(0, 16);

const PREFERENCES_KEY = 'belvoid-gantt:view';
const ZOOMS: readonly Zoom[] = ['day', 'week', 'month', 'quarter', 'fit'];
const COLORS: readonly ColorBy[] = ['schedule', 'status', 'person', 'type'];

type Preferences = Pick<GanttState, 'zoom' | 'colorBy' | 'showCritical' | 'autoCascade' | 'showWorkload' | 'showDates'>;

/** How this person last looked at a chart, in this browser only. */
function readPreferences(): Partial<Preferences> {
  let saved: Partial<Record<keyof Preferences, unknown>>;
  try {
    saved = JSON.parse(localStorage.getItem(PREFERENCES_KEY) ?? '{}') ?? {};
  } catch {
    return {};
  }
  const result: Partial<Preferences> = {};
  const zoom = ZOOMS.find((value) => value === saved.zoom);
  const colorBy = COLORS.find((value) => value === saved.colorBy);
  if (zoom) result.zoom = zoom;
  if (colorBy) result.colorBy = colorBy;
  for (const name of ['showCritical', 'autoCascade', 'showWorkload', 'showDates'] as const) {
    const value = saved[name];
    if (typeof value === 'boolean') result[name] = value;
  }
  return result;
}

function writePreferences({ zoom, colorBy, showCritical, autoCascade, showWorkload, showDates }: GanttState) {
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify({ zoom, colorBy, showCritical, autoCascade, showWorkload, showDates }));
  } catch {
    // Storage is full or blocked: the choice lasts until the page closes.
  }
}

export class GanttStore {
  private state = INITIAL;
  private readonly listeners = new Set<() => void>();
  private loadNumber = 0;
  private toastNumber = 0;
  /** Ids written a moment ago; Jira's search index may still hold their old dates. */
  private recentIds: string[] = [];
  private calendarFor: { config: SiteConfig; calendar: WorkCalendar } | null = null;
  private scheduleFor: { inputs: unknown[]; schedule: Schedule } | null = null;

  getState = () => this.state;

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private set(patch: Partial<GanttState>) {
    this.state = { ...this.state, ...patch };
    for (const listener of this.listeners) listener();
  }

  // ---- Derived ----

  calendar(): WorkCalendar {
    const config = this.state.config ?? { workingDays: [], holidays: [] };
    if (this.calendarFor?.config !== config) {
      this.calendarFor = { config: config as SiteConfig, calendar: new WorkCalendar(config) };
    }
    return this.calendarFor.calendar;
  }

  schedule(): Schedule {
    const { tasks, edges, pending, preview } = this.state;
    const inputs = [tasks, edges, preview ?? pending, this.calendar()];
    if (!this.scheduleFor || this.scheduleFor.inputs.some((input, i) => input !== inputs[i])) {
      this.scheduleFor = { inputs, schedule: computeSchedule(tasks, edges, preview ?? pending, this.calendar()) };
    }
    return this.scheduleFor.schedule;
  }

  // ---- Loading ----

  /** Site-wide settings, once per page. */
  async start() {
    this.set(readPreferences());
    try {
      const [config, fields, linkTypes, views] = await Promise.all([
        callKvs('config.get', {}),
        loadFields(),
        loadLinkTypes(),
        callKvs('views.list', {}),
      ]);
      this.set({ config, fields, linkTypes, views, ...this.mapped(config, fields, linkTypes) });
    } catch (error) {
      this.set({ phase: 'error', error: messageOf(error) });
    }
  }

  private mapped(config: SiteConfig, fields: JiraField[], linkTypes: LinkType[]) {
    return { fieldMap: mapFields(fields, config), blocks: findBlocksType(linkTypes, config.linkTypeName) };
  }

  /** Opens a source. Staged changes belong to the old one, so callers confirm first. */
  async open(source: Source) {
    this.set({
      source,
      tasks: [],
      edges: [],
      pending: NO_CHANGES,
      preview: null,
      undoStack: [],
      redoStack: [],
      lastApply: null,
      justApplied: false,
      baselines: [],
      activeBaseline: null,
      collapsed: new Set(),
      selectedKey: null,
      search: '',
      quickFilter: null,
      person: null,
    });
    await this.reload();
  }

  /** Reads the current source again. Staged changes are kept on top of the fresh dates. */
  async reload() {
    const { source, fieldMap, blocks } = this.state;
    if (!source || !fieldMap) return;
    const load = ++this.loadNumber;
    const isCurrent = () => load === this.loadNumber;
    this.set({ phase: 'loading', error: null, loadedCount: 0 });
    try {
      const [issues, baselines, lastApply] = await Promise.all([
        searchIssues(source.jql, {
          fields: fieldMap,
          blocks,
          reconcileIds: this.recentIds,
          onProgress: (loadedCount) => isCurrent() && this.set({ loadedCount }),
        }),
        callKvs('baseline.list', { viewId: source.viewId }),
        callKvs('undo.get', { viewId: source.viewId }),
      ]);
      if (!isCurrent()) return;
      this.set({ phase: 'ready', ...issues, pending: this.rebased(issues.tasks), baselines, lastApply });
    } catch (error) {
      if (isCurrent()) this.set({ phase: 'error', error: messageOf(error) });
    }
  }

  /** Staged changes against freshly loaded tasks. */
  private rebased(tasks: readonly GanttTask[]): Pending {
    const next = new Map(this.state.pending);
    const byKey = new Map(tasks.map((task) => [task.key, task]));
    for (const [key, change] of next) {
      const task = byKey.get(key);
      if (!task || (task.startDay === change.newStartDay && task.endDay === change.newEndDay)) next.delete(key);
      else next.set(key, { ...change, oldStartDay: task.startDay, oldEndDay: task.endDay });
    }
    return next;
  }

  // ---- Staging: nothing below touches Jira until apply() ----

  private stageInput(): StageInput {
    const { tasks, edges, pending, autoCascade, fieldMap } = this.state;
    return {
      live: tasks,
      edges,
      pending,
      calendar: this.calendar(),
      autoCascade,
      hasStartField: fieldMap?.startFieldId != null,
    };
  }

  preview(edits: ReadonlyMap<string, Dates> | null, source: 'drag' | 'resize' = 'drag') {
    if (edits || this.state.preview) this.set({ preview: edits && stageDates(this.stageInput(), edits, source) });
  }

  stage(edits: ReadonlyMap<string, Dates>, source: 'drag' | 'resize') {
    this.commit(stageDates(this.stageInput(), edits, source));
  }

  fixConflicts() {
    this.commit(autoSchedule(this.stageInput()));
  }

  /** Stages dates for everything that has none yet. */
  planUnscheduled() {
    this.commit(planUnscheduled(this.stageInput(), today(), this.state.config!.hoursPerDay));
    this.set({ quickFilter: null });
  }

  private commit(pending: Pending) {
    if (this.state.run?.results === null) return this.set({ preview: null }); // Jira is being written
    this.set({
      pending,
      preview: null,
      undoStack: [...this.state.undoStack.slice(-99), this.state.pending],
      redoStack: [],
      justApplied: false,
    });
  }

  undoEdit() {
    const { undoStack, redoStack, pending, run } = this.state;
    const previous = undoStack.at(-1);
    if (!previous || run?.results === null) return;
    this.set({ pending: previous, undoStack: undoStack.slice(0, -1), redoStack: [...redoStack, pending] });
  }

  redoEdit() {
    const { undoStack, redoStack, pending, run } = this.state;
    const next = redoStack.at(-1);
    if (!next || run?.results === null) return;
    this.set({ pending: next, redoStack: redoStack.slice(0, -1), undoStack: [...undoStack, pending] });
  }

  discard() {
    if (this.state.pending.size > 0) this.commit(NO_CHANGES);
  }

  // ---- Writing to Jira ----

  /** Snapshot first, then write. Issues that fail, or changed in Jira meanwhile, stay staged. */
  async apply() {
    const { source, pending, fieldMap, run } = this.state;
    if (!source || !fieldMap || pending.size === 0 || run?.results === null) return;
    const changes = [...pending.values()];
    this.set({ run: { kind: 'apply', total: changes.length, done: 0, results: null } });
    try {
      const current = await this.currentDates(changes.map((change) => change.issueKey));
      const conflicts: WriteResult[] = [];
      const writes: DateWrite[] = [];
      const tuples: ScheduleTuple[] = [];
      for (const change of changes) {
        const { issueKey: key, oldStartDay, oldEndDay, newStartDay, newEndDay } = change;
        const now = current?.get(key);
        if (now && (now.startDay !== oldStartDay || now.endDay !== oldEndDay)) {
          const was = [now.startDay, now.endDay].map((day) => (day === null ? 'none' : formatDay(day))).join(' to ');
          conflicts.push({ key, error: `Someone changed this issue in Jira since you loaded it (now ${was}). Reload, then apply again.` });
          continue;
        }
        tuples.push([key, oldStartDay, oldEndDay]);
        writes.push({
          key,
          ...(newStartDay !== oldStartDay ? { startDay: newStartDay } : {}),
          ...(newEndDay !== oldEndDay ? { endDay: newEndDay } : {}),
        });
      }
      let lastApply = this.state.lastApply;
      let results: WriteResult[] = [];
      if (writes.length > 0) {
        const { timestamp } = await callKvs('undo.save', { viewId: source.viewId, tuples });
        lastApply = { timestamp, appliedCount: tuples.length, tuples };
        results = await writeDates(writes, fieldMap, (done) => this.progress(done));
      }
      const written = this.settle(results, new Map(changes.map((c) => [c.issueKey, { startDay: c.newStartDay, endDay: c.newEndDay }])));
      this.finish('apply', [...results, ...conflicts], { lastApply, justApplied: written > 0 });
    } catch (error) {
      this.set({ run: null });
      this.toast('error', `Nothing was changed in Jira. ${messageOf(error)}`);
    }
  }

  /** Puts back the dates from before the last Apply, skipping issues that already have them. */
  async undoApply() {
    const { source, fieldMap, run } = this.state;
    if (!source || !fieldMap || run?.results === null) return;
    this.set({ run: { kind: 'undo', total: 0, done: 0, results: null } });
    try {
      const snapshot = await callKvs('undo.get', { viewId: source.viewId });
      if (!snapshot) {
        this.set({ run: null, lastApply: null, justApplied: false });
        return this.toast('info', 'There is no Apply to undo.');
      }
      const current = await this.currentDates(snapshot.tuples.map(([key]) => key));
      const writes = snapshot.tuples.flatMap(([key, startDay, endDay]): DateWrite[] => {
        const now = current?.get(key);
        if (!now) return [{ key, endDay, ...(fieldMap.startFieldId ? { startDay } : {}) }];
        const write: DateWrite = { key };
        if (now.startDay !== startDay) write.startDay = startDay;
        if (now.endDay !== endDay) write.endDay = endDay;
        return 'startDay' in write || 'endDay' in write ? [write] : [];
      });
      this.set({ run: { kind: 'undo', total: writes.length, done: 0, results: null } });
      const results = await writeDates(writes, fieldMap, (done) => this.progress(done));
      this.settle(results, new Map(snapshot.tuples.map(([key, startDay, endDay]) => [key, { startDay, endDay }])));
      const isClean = results.every((result) => result.error === null);
      if (isClean) await callKvs('undo.clear', { viewId: source.viewId });
      this.finish('undo', results, { lastApply: isClean ? null : snapshot, justApplied: !isClean });
    } catch (error) {
      this.set({ run: null });
      this.toast('error', `Undo failed. ${messageOf(error)}`);
    }
  }

  /** Dates as they are in Jira right now. Null when Jira cannot look them all up, e.g. after a delete. */
  private async currentDates(keys: string[]): Promise<Map<string, Dates> | null> {
    const { fieldMap, blocks, tasks } = this.state;
    const idOf = new Map(tasks.map((task) => [task.key, task.id]));
    const dates = new Map<string, Dates>();
    try {
      for (let i = 0; i < keys.length; i += 50) {
        const chunk = keys.slice(i, i + 50);
        const { tasks: found } = await searchIssues(`key in (${chunk.join(', ')})`, {
          fields: fieldMap!,
          blocks,
          reconcileIds: chunk.flatMap((key) => idOf.get(key) ?? []),
        });
        for (const { key, startDay, endDay } of found) dates.set(key, { startDay, endDay });
      }
      return dates;
    } catch (error) {
      if (error instanceof JiraError && error.status === 400) return null;
      throw error;
    }
  }

  private progress(done: number) {
    const { run } = this.state;
    if (run) this.set({ run: { ...run, done } });
  }

  /** Takes over what Jira accepted: those dates are live now and no longer staged. */
  private settle(results: readonly WriteResult[], dates: ReadonlyMap<string, Dates>): number {
    const ok = new Set(results.filter((result) => result.error === null).map((result) => result.key));
    const tasks = this.state.tasks.map((task) => (ok.has(task.key) ? { ...task, ...dates.get(task.key) } : task));
    this.recentIds = tasks.filter((task) => ok.has(task.key)).map((task) => task.id);
    this.set({ tasks });
    this.set({ pending: this.rebased(tasks), undoStack: [], redoStack: [] });
    return ok.size;
  }

  private finish(kind: WriteRun['kind'], results: WriteResult[], patch: Partial<GanttState>) {
    const failed = results.filter((result) => result.error !== null).length;
    const written = results.length - failed;
    // The summary dialog is only needed when something failed.
    const run = failed > 0 ? { kind, total: results.length, done: results.length, results } : null;
    this.set({ run, hasSucceeded: this.state.hasSucceeded || (kind === 'apply' && written > 0), ...patch });
    if (failed === 0) {
      const issues = `${written} ${written === 1 ? 'issue' : 'issues'}`;
      this.toast('info', kind === 'apply' ? `Applied to ${issues} in Jira.` : `Restored ${issues}.`);
    }
  }

  closeRun() {
    if (this.state.run?.results) this.set({ run: null });
  }

  // ---- Links: created and removed in Jira directly, after an explicit confirmation in the UI ----

  /** Why this link cannot be created, or null. */
  linkProblem(fromKey: string, toKey: string): string | null {
    const { blocks, edges } = this.state;
    if (!blocks) return 'This site has no "Blocks" link type. Choose one in Settings.';
    if (fromKey === toKey) return 'An issue cannot depend on itself.';
    if (edges.some((edge) => edge.fromKey === fromKey && edge.toKey === toKey)) return `${toKey} already depends on ${fromKey}.`;
    if (wouldCreateCycle(this.schedule().graph, fromKey, toKey)) {
      return `${fromKey} already depends on ${toKey}, so this link would be circular.`;
    }
    return null;
  }

  async addLink(fromKey: string, toKey: string) {
    const { blocks } = this.state;
    const problem = this.linkProblem(fromKey, toKey);
    if (problem || !blocks) return this.toast('error', problem ?? '');
    try {
      const edge = await createLink(fromKey, toKey, blocks);
      this.set({ edges: [...this.state.edges.filter((e) => e.linkId !== edge.linkId), edge] });
      if (this.state.autoCascade) {
        // As if the predecessor had just been moved: the new successor may have to wait for it.
        const pending = pushFrom(this.stageInput(), fromKey);
        const before = this.state.pending;
        if (pending.size !== before.size || [...pending].some(([key, change]) => before.get(key) !== change)) {
          this.commit(pending);
        }
      }
    } catch (error) {
      this.toast('error', `The link was not created. ${messageOf(error)}`);
    }
  }

  async removeLink(linkId: string) {
    try {
      await deleteLink(linkId);
      this.set({ edges: this.state.edges.filter((edge) => edge.linkId !== linkId) });
    } catch (error) {
      this.toast('error', `The link was not removed. ${messageOf(error)}`);
    }
  }

  // ---- Baselines, views, settings ----

  /** Saves what Jira holds now; staged changes are not part of the plan yet. */
  async saveBaseline(name: string) {
    const { source, tasks } = this.state;
    if (!source) return;
    const tuples = tasks
      .filter((task) => task.startDay !== null || task.endDay !== null)
      .map((task): ScheduleTuple => [task.key, task.startDay, task.endDay]);
    if (tuples.length === 0) return this.toast('error', 'No issue has dates yet, so there is nothing to save.');
    await this.attempt('The baseline was not saved.', async () => {
      const meta = await callKvs('baseline.save', { viewId: source.viewId, id: newId(), name, tuples });
      this.set({ baselines: [...this.state.baselines, meta] });
      this.activate(meta, tuples);
    });
  }

  async showBaselineOf(id: string | null) {
    const { source, baselines } = this.state;
    const meta = baselines.find((baseline) => baseline.id === id);
    if (!source || !meta) return this.set({ activeBaseline: null, showBaseline: false });
    await this.attempt('The baseline could not be loaded.', async () => {
      this.activate(meta, (await callKvs('baseline.get', { viewId: source.viewId, id: meta.id })) ?? []);
    });
  }

  private activate(meta: BaselineMeta, tuples: readonly ScheduleTuple[]) {
    const dates = new Map(tuples.map(([key, startDay, endDay]) => [key, { startDay, endDay }]));
    this.set({ activeBaseline: { meta, dates }, showBaseline: true });
  }

  async deleteBaseline(id: string) {
    const { source, activeBaseline } = this.state;
    if (!source) return;
    await this.attempt('The baseline was not deleted.', async () => {
      const baselines = await callKvs('baseline.delete', { viewId: source.viewId, id });
      this.set({ baselines, ...(activeBaseline?.meta.id === id ? { activeBaseline: null, showBaseline: false } : {}) });
    });
  }

  async saveView(name: string) {
    const { source } = this.state;
    if (!source) return;
    await this.attempt('The view was not saved.', async () => {
      this.set({ views: await callKvs('views.save', { view: { id: newId(), name, jql: source.jql } }) });
      this.toast('info', `Saved the view "${name}" for everyone on this site.`);
    });
  }

  async deleteView(id: string) {
    await this.attempt('The view was not deleted.', async () => {
      this.set({ views: await callKvs('views.delete', { id }) });
    });
  }

  /** Returns true once saved. */
  async saveConfig(config: SiteConfig): Promise<boolean> {
    const before = this.state;
    return this.attempt('The settings were not saved.', async () => {
      const saved = await callKvs('config.set', { config });
      const mapped = this.mapped(saved, before.fields, before.linkTypes);
      this.set({ config: saved, ...mapped });
      const isRemapped =
        mapped.fieldMap.startFieldId !== before.fieldMap?.startFieldId ||
        mapped.fieldMap.dueFieldId !== before.fieldMap?.dueFieldId ||
        mapped.blocks?.id !== before.blocks?.id;
      if (isRemapped && before.source) await this.reload();
    });
  }

  private async attempt(failure: string, run: () => Promise<void>): Promise<boolean> {
    try {
      await run();
      return true;
    } catch (error) {
      this.toast('error', `${failure} ${messageOf(error)}`);
      return false;
    }
  }

  // ---- View state ----

  setZoom(zoom: Zoom) {
    this.set({ zoom });
    writePreferences(this.state);
  }

  /** One level in (-1) or out (1), between day and quarter. */
  stepZoom(step: 1 | -1) {
    const levels = ZOOMS.slice(0, 4);
    const at = this.state.zoom === 'fit' ? (step === -1 ? 3 : 2) : levels.indexOf(this.state.zoom);
    const next = levels[at + step];
    if (next) this.setZoom(next);
  }

  setColorBy(colorBy: ColorBy) {
    this.set({ colorBy });
    writePreferences(this.state);
  }

  setQuickFilter(quickFilter: QuickFilter | null) {
    this.set({ quickFilter });
  }

  setPerson(person: string | null) {
    this.set({ person });
  }

  clearFilters() {
    this.set({ search: '', quickFilter: null, person: null });
  }

  toggle(name: Toggle) {
    this.set({ [name]: !this.state[name] });
    writePreferences(this.state);
  }

  toggleCollapsed(key: string) {
    const collapsed = new Set(this.state.collapsed);
    if (!collapsed.delete(key)) collapsed.add(key);
    this.set({ collapsed });
  }

  collapseAll(keys: readonly string[]) {
    this.set({ collapsed: new Set(keys) });
  }

  select(selectedKey: string | null) {
    if (selectedKey !== this.state.selectedKey) this.set({ selectedKey });
  }

  setSearch(search: string) {
    this.set({ search });
  }

  noteSuccess() {
    this.set({ hasSucceeded: true });
  }

  toast(kind: Toast['kind'], text: string) {
    const id = ++this.toastNumber;
    this.set({ toasts: [...this.state.toasts.slice(-3), { id, kind, text }] });
    if (kind === 'info') setTimeout(() => this.dismissToast(id), 5_000);
  }

  dismissToast(id: number) {
    this.set({ toasts: this.state.toasts.filter((toast) => toast.id !== id) });
  }
}

export const store = new GanttStore();

export function useGantt(): GanttState {
  return useSyncExternalStore(store.subscribe, store.getState);
}
