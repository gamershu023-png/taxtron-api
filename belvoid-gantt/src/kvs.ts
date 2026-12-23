// Forge KVS persistence. Forge caps a value at 240 KiB, a key at 500 characters and a transaction
// at 25 operations and 4 MB; snapshots are split into chunks of at most 200 KiB.
//
//   cfg:site                       SiteConfig
//   views:index                    SavedView[] (max 50)
//   baseline:{viewId}:index        BaselineMeta[] (max 10)
//   baseline:{viewId}:{id}:c{n}    ScheduleTuple[]
//   undo:{viewId}:latest:c{n}      UndoChunk
import { kvs } from '@forge/kvs';
import { browsable, projectsOf, visible } from './access';
import type { BaselineMeta, SavedView, ScheduleTuple, SiteConfig, UndoSnapshot } from './types';
import { KvsError } from './validate';

export const CHUNK_BYTES = 200 * 1024;
export const MAX_VIEWS = 50;
export const MAX_BASELINES = 10;

export const DEFAULT_CONFIG: SiteConfig = {
  startFieldId: null,
  dueFieldId: 'duedate',
  linkTypeName: null,
  workingDays: [false, true, true, true, true, true, false],
  holidays: [],
  hoursPerDay: 8,
};

/** Every chunk repeats the header, so a read can tell how many chunks belong to the snapshot. */
interface UndoChunk {
  timestamp: number;
  appliedCount: number;
  chunks: number;
  tuples: ScheduleTuple[];
}

const CONFIG_KEY = 'cfg:site';
const VIEWS_KEY = 'views:index';
const baselineIndexKey = (viewId: string) => `baseline:${viewId}:index`;
const baselineChunkKey = (viewId: string, id: string, n: number) => `baseline:${viewId}:${id}:c${n}`;
const undoChunkKey = (viewId: string, n: number) => `undo:${viewId}:latest:c${n}`;

const byteLength = (value: unknown) => Buffer.byteLength(JSON.stringify(value), 'utf8');
const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from) }, (_, i) => from + i);

/** Splits tuples so that each chunk's JSON is at most maxBytes. */
export function chunkTuples(tuples: ScheduleTuple[], maxBytes: number): ScheduleTuple[][] {
  const chunks: ScheduleTuple[][] = [];
  let current: ScheduleTuple[] = [];
  let size = 2; // the array's brackets
  for (const tuple of tuples) {
    const tupleSize = byteLength(tuple) + 1; // and its comma
    if (current.length > 0 && size + tupleSize > maxBytes) {
      chunks.push(current);
      current = [];
      size = 2;
    }
    current.push(tuple);
    size += tupleSize;
  }
  if (current.length > 0) chunks.push(current);
  return chunks;
}

// ---- Site config ----

export async function getConfig(): Promise<SiteConfig> {
  return { ...DEFAULT_CONFIG, ...(await kvs.get<Partial<SiteConfig>>(CONFIG_KEY)) };
}

export async function setConfig(config: SiteConfig): Promise<SiteConfig> {
  // With no working day at all, date math would never find the next one: fall back to Mon-Fri.
  const saved = config.workingDays.includes(true) ? config : { ...config, workingDays: DEFAULT_CONFIG.workingDays };
  await kvs.set(CONFIG_KEY, saved);
  return saved;
}

// ---- Saved views ----

export async function listViews(): Promise<SavedView[]> {
  return (await kvs.get<SavedView[]>(VIEWS_KEY)) ?? [];
}

export async function saveView(view: SavedView): Promise<SavedView[]> {
  const views = await listViews();
  const at = views.findIndex((v) => v.id === view.id);
  if (at === -1 && views.length >= MAX_VIEWS) {
    throw new KvsError('LIMIT_REACHED', `At most ${MAX_VIEWS} views can be saved. Delete one first.`);
  }
  const next = at === -1 ? [...views, view] : views.with(at, view);
  if (byteLength(next) > CHUNK_BYTES) {
    throw new KvsError('LIMIT_REACHED', 'Saved views are full. Shorten a JQL query or delete a view.');
  }
  await kvs.set(VIEWS_KEY, next);
  return next;
}

export async function deleteView(id: string): Promise<SavedView[]> {
  const views = await listViews();
  const next = views.filter((v) => v.id !== id);
  if (next.length !== views.length) await kvs.set(VIEWS_KEY, next);
  return next;
}

// ---- Baselines ----

async function allBaselines(viewId: string): Promise<BaselineMeta[]> {
  return (await kvs.get<BaselineMeta[]>(baselineIndexKey(viewId))) ?? [];
}

/** Without `projects`, saved by an early development build, nobody can be shown to have access. */
async function visibleBaselines(index: BaselineMeta[]): Promise<BaselineMeta[]> {
  const projects = await browsable(index.flatMap((b) => b.projects ?? []));
  return index.filter((b) => b.projects?.some((project) => projects.has(project)));
}

export async function listBaselines(viewId: string): Promise<BaselineMeta[]> {
  return visibleBaselines(await allBaselines(viewId));
}

export async function saveBaseline(
  viewId: string,
  id: string,
  name: string,
  tuples: ScheduleTuple[],
  now = Date.now(),
): Promise<BaselineMeta> {
  const index = await allBaselines(viewId);
  if (index.some((b) => b.id === id)) throw new KvsError('INVALID_PAYLOAD', 'A baseline with this id already exists');
  if (index.length >= MAX_BASELINES) {
    throw new KvsError('LIMIT_REACHED', `At most ${MAX_BASELINES} baselines per view. Delete one first.`);
  }
  const chunks = chunkTuples(tuples, CHUNK_BYTES);
  const meta: BaselineMeta = { id, name, createdAt: now, count: tuples.length, chunks: chunks.length, projects: projectsOf(tuples) };
  const tx = kvs.transact();
  chunks.forEach((chunk, n) => tx.set(baselineChunkKey(viewId, id, n), chunk));
  await tx.set(baselineIndexKey(viewId), [...index, meta]).execute();
  return meta;
}

export async function getBaseline(viewId: string, id: string): Promise<ScheduleTuple[] | null> {
  const meta = (await allBaselines(viewId)).find((b) => b.id === id);
  if (!meta) return null;
  const chunks = await Promise.all(
    range(0, meta.chunks).map((n) => kvs.get<ScheduleTuple[]>(baselineChunkKey(viewId, id, n))),
  );
  if (chunks.some((chunk) => chunk === undefined)) throw new Error('Baseline is missing a chunk');
  const tuples = await visible((chunks as ScheduleTuple[][]).flat());
  return tuples.length > 0 ? tuples : null;
}

export async function deleteBaseline(viewId: string, id: string): Promise<BaselineMeta[]> {
  const index = await allBaselines(viewId);
  const mine = await visibleBaselines(index);
  const meta = mine.find((b) => b.id === id);
  if (!meta) return mine;
  const next = index.filter((b) => b.id !== id);
  const tx = kvs.transact().set(baselineIndexKey(viewId), next);
  range(0, meta.chunks).forEach((n) => tx.delete(baselineChunkKey(viewId, id, n)));
  await tx.execute();
  return mine.filter((b) => b.id !== id);
}

// ---- Undo: the dates as they were just before the last Apply ----

export async function saveUndo(viewId: string, tuples: ScheduleTuple[], now = Date.now()): Promise<{ timestamp: number }> {
  const previous = await kvs.get<UndoChunk>(undoChunkKey(viewId, 0));
  // Leave room for the header that goes in front of each chunk's tuples.
  const chunks = chunkTuples(tuples, CHUNK_BYTES - 256);
  const header = { timestamp: now, appliedCount: tuples.length, chunks: chunks.length };
  // One transaction, so a failure can never leave a mix of two snapshots behind.
  const tx = kvs.transact();
  chunks.forEach((chunk, n) => tx.set(undoChunkKey(viewId, n), { ...header, tuples: chunk }));
  range(chunks.length, previous?.chunks ?? 0).forEach((n) => tx.delete(undoChunkKey(viewId, n)));
  await tx.execute();
  return { timestamp: now };
}

export async function getUndo(viewId: string): Promise<UndoSnapshot | null> {
  const first = await kvs.get<UndoChunk>(undoChunkKey(viewId, 0));
  if (!first) return null;
  const rest = await Promise.all(range(1, first.chunks).map((n) => kvs.get<UndoChunk>(undoChunkKey(viewId, n))));
  const tuples = [...first.tuples];
  for (const chunk of rest) {
    // Another Apply replaced the snapshot while it was being read.
    if (chunk?.timestamp !== first.timestamp) throw new Error('Undo snapshot changed while it was being read');
    tuples.push(...chunk.tuples);
  }
  const mine = await visible(tuples);
  return mine.length > 0 ? { timestamp: first.timestamp, appliedCount: mine.length, tuples: mine } : null;
}

export async function clearUndo(viewId: string): Promise<null> {
  const first = await kvs.get<UndoChunk>(undoChunkKey(viewId, 0));
  if (!first || (await getUndo(viewId)) === null) return null;
  const tx = kvs.transact();
  range(0, first.chunks).forEach((n) => tx.delete(undoChunkKey(viewId, n)));
  await tx.execute();
  return null;
}
