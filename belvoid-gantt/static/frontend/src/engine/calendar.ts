import type { CalendarConfig, EpochDay } from './types';

const MS_PER_DAY = 86_400_000;
const MON_TO_FRI = [false, true, true, true, true, true, false];

export function epochDay(year: number, month: number, day: number): EpochDay {
  return Math.floor(Date.UTC(year, month - 1, day) / MS_PER_DAY);
}

/** Reads the calendar date at the front of "2026-12-24" or "2026-12-24T09:00:00.000+0530". */
export function parseDay(text: string | null | undefined): EpochDay | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(text ?? '');
  if (!match) return null;
  const day = epochDay(Number(match[1]), Number(match[2]), Number(match[3]));
  return formatDay(day) === match[0] ? day : null; // rejects 2026-02-30
}

export function formatDay(day: EpochDay): string {
  return new Date(day * MS_PER_DAY).toISOString().slice(0, 10);
}

export function dateParts(day: EpochDay): { year: number; month: number; date: number } {
  const date = new Date(day * MS_PER_DAY);
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, date: date.getUTCDate() };
}

/** 0 = Sunday. Day 0 (1970-01-01) was a Thursday. */
export function weekday(day: EpochDay): number {
  return (((day + 4) % 7) + 7) % 7;
}

/** The user's own calendar date, for the Today line. The only place that reads the local clock. */
export function today(now = new Date()): EpochDay {
  return epochDay(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

function hasDay(sorted: EpochDay[], day: EpochDay): boolean {
  let low = 0;
  let high = sorted.length - 1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    const value = sorted[mid]!;
    if (value === day) return true;
    if (value < day) low = mid + 1;
    else high = mid - 1;
  }
  return false;
}

/**
 * Work-day arithmetic in constant time. Every day gets an ordinal: the number of work days up to and
 * including it, counted from an arbitrary origin. The tables grow when a date falls outside them.
 */
export class WorkCalendar {
  private readonly workingDays: boolean[];
  private readonly holidays: EpochDay[];
  private origin = 0;
  private ordinals = new Int32Array(0);
  /** ordinal - 1 -> day */
  private workDays = new Int32Array(0);

  constructor(config: CalendarConfig) {
    // With no working day, addWorkDays would never find the next one.
    this.workingDays = config.workingDays.includes(true) ? config.workingDays : MON_TO_FRI;
    this.holidays = [...config.holidays].sort((a, b) => a - b);
  }

  isWorkDay(day: EpochDay): boolean {
    return this.workingDays[weekday(day)]! && !hasDay(this.holidays, day);
  }

  /** The day itself, or the next work day when it is not one. */
  snapForward(day: EpochDay): EpochDay {
    return this.addWorkDays(day, 0);
  }

  /**
   * n > 0: the nth work day after `day`. n < 0: the nth work day before it.
   * n = 0: `day` itself, or the next work day when it is not one.
   */
  addWorkDays(day: EpochDay, n: number): EpochDay {
    // Ordinals are relative to the table, so read the table only once it covers the answer.
    this.cover(day, n);
    const upTo = this.ordinals[day - this.origin]!;
    const isWork = upTo > 0 && this.workDays[upTo - 1] === day;
    return this.workDays[(isWork || n > 0 ? upTo : upTo + 1) + n - 1]!;
  }

  /** Work days in [start, end], both included. */
  countWorkDays(start: EpochDay, end: EpochDay): number {
    if (end < start) return 0;
    this.cover(start, 0);
    this.cover(end, 0); // may move the origin, so read both ordinals afterwards
    const count = this.ordinals[end - this.origin]! - this.ordinals[start - this.origin]!;
    return count + (this.isInTable(start) ? 1 : 0);
  }

  /** Length of a bar in work days; a bar that lies entirely on a weekend still counts as one. */
  duration(start: EpochDay, end: EpochDay): number {
    return Math.max(1, this.countWorkDays(start, end));
  }

  /** Last day of a bar that starts on `start` and takes `duration` work days. */
  endFor(start: EpochDay, duration: number): EpochDay {
    return this.addWorkDays(this.snapForward(start), duration - 1);
  }

  private isInTable(day: EpochDay): boolean {
    const ordinal = this.ordinals[day - this.origin]!;
    return ordinal > 0 && this.workDays[ordinal - 1] === day;
  }

  private cover(day: EpochDay, n: number) {
    // Worst case: one work day a week, and every holiday falls on one.
    const reach = (Math.abs(n) + this.holidays.length + 2) * 7;
    const last = this.origin + this.ordinals.length - 1;
    const isEmpty = this.ordinals.length === 0;
    if (!isEmpty && day - reach >= this.origin && day + reach <= last) return;
    // Grow by two extra years, so that neighbouring dates do not rebuild the tables again.
    const start = Math.min(day - reach - 730, isEmpty ? Infinity : this.origin);
    const end = Math.max(day + reach + 730, isEmpty ? -Infinity : last);
    const ordinals = new Int32Array(end - start + 1);
    const workDays: number[] = [];
    for (let d = start; d <= end; d++) {
      if (this.isWorkDay(d)) workDays.push(d);
      ordinals[d - start] = workDays.length;
    }
    this.origin = start;
    this.ordinals = ordinals;
    this.workDays = Int32Array.from(workDays);
  }
}
