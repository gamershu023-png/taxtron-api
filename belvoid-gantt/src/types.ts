// DTOs shared by the Forge resolver (src/) and the Custom UI (static/frontend/src/). Types only.

/** Integer UTC day: Math.floor(Date.UTC(y, m, d) / 86_400_000). */
export type EpochDay = number;

/** One issue's dates in a baseline or undo snapshot. */
export type ScheduleTuple = [key: string, startDay: EpochDay | null, endDay: EpochDay | null];

export interface SiteConfig {
  /** null = auto-detect the Start Date field. */
  startFieldId: string | null;
  dueFieldId: string;
  /** null = auto-detect the site's "Blocks" link type. */
  linkTypeName: string | null;
  /** [Sun..Sat] */
  workingDays: boolean[];
  /** Sorted, unique. */
  holidays: EpochDay[];
  hoursPerDay: number;
}

export interface SavedView {
  id: string;
  name: string;
  jql: string;
}

export interface BaselineMeta {
  id: string;
  name: string;
  /** Epoch milliseconds. */
  createdAt: number;
  count: number;
  chunks: number;
  /** Projects of its issues: only people who may browse one of them get to see the baseline. */
  projects: string[];
}

export interface UndoSnapshot {
  /** Epoch milliseconds. */
  timestamp: number;
  appliedCount: number;
  tuples: ScheduleTuple[];
}

/** Every resolver function: its payload and what it returns. */
export interface KvsApi {
  'config.get': { payload: Record<string, never>; result: SiteConfig };
  'config.set': { payload: { config: SiteConfig }; result: SiteConfig };
  'views.list': { payload: Record<string, never>; result: SavedView[] };
  'views.save': { payload: { view: SavedView }; result: SavedView[] };
  'views.delete': { payload: { id: string }; result: SavedView[] };
  'baseline.list': { payload: { viewId: string }; result: BaselineMeta[] };
  'baseline.save': {
    payload: { viewId: string; id: string; name: string; tuples: ScheduleTuple[] };
    result: BaselineMeta;
  };
  'baseline.get': { payload: { viewId: string; id: string }; result: ScheduleTuple[] | null };
  'baseline.delete': { payload: { viewId: string; id: string }; result: BaselineMeta[] };
  'undo.save': { payload: { viewId: string; tuples: ScheduleTuple[] }; result: { timestamp: number } };
  'undo.get': { payload: { viewId: string }; result: UndoSnapshot | null };
  'undo.clear': { payload: { viewId: string }; result: null };
}

export type KvsErrorCode = 'INVALID_PAYLOAD' | 'LIMIT_REACHED' | 'STORAGE_ERROR' | 'UNLICENSED' | 'FORBIDDEN';

export type KvsResponse<T> =
  | { ok: true; data: T }
  | { ok: false; error: { code: KvsErrorCode; message: string } };
