// Strict payload validation. Unknown properties are rejected, so nothing outside the documented
// shapes (summaries, emails, account ids...) can reach Forge KVS by accident.
import type { EpochDay, KvsErrorCode, SavedView, ScheduleTuple, SiteConfig } from './types';

export class KvsError extends Error {
  constructor(
    readonly code: KvsErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'KvsError';
  }
}

export const MAX_TUPLES = 10_000;
export const MAX_HOLIDAYS = 1_000;
export const MAX_NAME_LENGTH = 100;
export const MAX_JQL_LENGTH = 4_000;

const ISSUE_KEY = /^[A-Z][A-Z0-9_]{0,99}-[1-9]\d{0,11}$/;
const CONFIG_ID = /^[A-Za-z0-9_-]{1,64}$/;
const FIELD_ID = /^[A-Za-z][A-Za-z0-9_]{0,99}$/;
/** Roughly years 1700 to 2240; anything outside is a bug, not a schedule. */
const MAX_ABS_DAY = 100_000;

const invalid = (message: string) => new KvsError('INVALID_PAYLOAD', message);

export function asObject<K extends string>(value: unknown, name: string, keys: readonly K[]): Record<K, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw invalid(`${name} must be an object`);
  }
  const unknownKey = Object.keys(value).find((key) => !(keys as readonly string[]).includes(key));
  if (unknownKey !== undefined) throw invalid(`${name} has an unexpected property`);
  return value as Record<K, unknown>;
}

export function asConfigId(value: unknown, name: string): string {
  if (typeof value !== 'string' || !CONFIG_ID.test(value)) {
    throw invalid(`${name} must be 1-64 letters, digits, "-" or "_"`);
  }
  return value;
}

export function asText(value: unknown, name: string, maxLength: number): string {
  if (typeof value !== 'string') throw invalid(`${name} must be text`);
  const text = value.trim();
  if (text.length === 0 || text.length > maxLength) throw invalid(`${name} must be 1-${maxLength} characters`);
  return text;
}

function isEpochDay(value: unknown): value is EpochDay {
  return Number.isInteger(value) && Math.abs(value as number) <= MAX_ABS_DAY;
}

export function asTuples(value: unknown): ScheduleTuple[] {
  if (!Array.isArray(value)) throw invalid('tuples must be a list');
  if (value.length === 0) throw invalid('tuples must not be empty');
  if (value.length > MAX_TUPLES) {
    throw new KvsError('LIMIT_REACHED', `A snapshot can hold at most ${MAX_TUPLES} issues`);
  }
  const seen = new Set<string>();
  return value.map((item: unknown, i): ScheduleTuple => {
    if (!Array.isArray(item) || item.length !== 3) throw invalid(`tuples[${i}] must be [key, startDay, endDay]`);
    const [key, start, end] = item as unknown[];
    if (typeof key !== 'string' || !ISSUE_KEY.test(key)) throw invalid(`tuples[${i}] has an invalid issue key`);
    if (seen.has(key)) throw invalid(`tuples[${i}] repeats an issue key`);
    seen.add(key);
    if (start !== null && !isEpochDay(start)) throw invalid(`tuples[${i}] has an invalid start day`);
    if (end !== null && !isEpochDay(end)) throw invalid(`tuples[${i}] has an invalid end day`);
    return [key, start, end];
  });
}

function asFieldId(value: unknown, name: string): string {
  if (typeof value !== 'string' || !FIELD_ID.test(value)) throw invalid(`${name} must be a Jira field id`);
  return value;
}

export function asSiteConfig(value: unknown): SiteConfig {
  const raw = asObject(value, 'config', [
    'startFieldId',
    'dueFieldId',
    'linkTypeName',
    'workingDays',
    'holidays',
    'hoursPerDay',
  ]);
  const { workingDays, holidays, hoursPerDay } = raw;
  if (!Array.isArray(workingDays) || workingDays.length !== 7 || workingDays.some((d) => typeof d !== 'boolean')) {
    throw invalid('workingDays must be 7 true/false values, Sunday first');
  }
  if (!Array.isArray(holidays) || !holidays.every(isEpochDay)) throw invalid('holidays must be a list of epoch days');
  if (holidays.length > MAX_HOLIDAYS) {
    throw new KvsError('LIMIT_REACHED', `At most ${MAX_HOLIDAYS} holidays can be saved`);
  }
  if (typeof hoursPerDay !== 'number' || !(hoursPerDay > 0 && hoursPerDay <= 24)) {
    throw invalid('hoursPerDay must be more than 0 and at most 24');
  }
  return {
    startFieldId: raw.startFieldId === null ? null : asFieldId(raw.startFieldId, 'startFieldId'),
    dueFieldId: asFieldId(raw.dueFieldId, 'dueFieldId'),
    linkTypeName: raw.linkTypeName === null ? null : asText(raw.linkTypeName, 'linkTypeName', 255),
    workingDays: workingDays as boolean[],
    holidays: [...new Set(holidays)].sort((a, b) => a - b),
    hoursPerDay,
  };
}

export function asSavedView(value: unknown): SavedView {
  const raw = asObject(value, 'view', ['id', 'name', 'jql']);
  return {
    id: asConfigId(raw.id, 'view.id'),
    name: asText(raw.name, 'view.name', MAX_NAME_LENGTH),
    jql: asText(raw.jql, 'view.jql', MAX_JQL_LENGTH),
  };
}
