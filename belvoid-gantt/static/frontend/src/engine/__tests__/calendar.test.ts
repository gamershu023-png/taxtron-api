import { describe, expect, it } from 'vitest';
import { WorkCalendar, epochDay, formatDay, parseDay, today, weekday } from '../calendar';
import { MON_FRI, calendar, day } from './helpers';

const iso = (value: number) => formatDay(value);

describe('epoch days', () => {
  it('counts from 1970-01-01', () => {
    expect(epochDay(1970, 1, 1)).toBe(0);
    expect(epochDay(1969, 12, 31)).toBe(-1);
    expect(epochDay(2026, 12, 24)).toBe(20_811);
  });
  it('handles leap years', () => {
    expect(day('2028-03-01') - day('2028-02-28')).toBe(2);
    expect(day('2027-03-01') - day('2027-02-28')).toBe(1);
    expect(day('2100-03-01') - day('2100-02-28')).toBe(1);
  });
  it('round-trips every day of four years', () => {
    for (let d = day('2026-01-01'); d < day('2030-01-01'); d++) expect(parseDay(iso(d))).toBe(d);
  });
  it('takes the calendar date of a timestamp whatever its offset', () => {
    expect(parseDay('2026-12-24T23:30:00.000-0800')).toBe(day('2026-12-24'));
    expect(parseDay('2026-12-24T00:30:00.000+0530')).toBe(day('2026-12-24'));
  });
  it('rejects dates that do not exist', () => {
    for (const bad of ['2026-02-30', '2026-13-01', '24/12/2026', '', null, undefined]) expect(parseDay(bad)).toBeNull();
  });
  it('knows weekdays, also before 1970', () => {
    expect(weekday(day('2026-12-24'))).toBe(4);
    expect(weekday(day('1969-12-28'))).toBe(0);
  });
  it('uses the local date for today', () => {
    expect(today(new Date(2026, 11, 24, 0, 5))).toBe(day('2026-12-24'));
    expect(today(new Date(2026, 11, 24, 23, 55))).toBe(day('2026-12-24'));
  });
});

describe('WorkCalendar', () => {
  const add = (from: string, n: number, cal = calendar()) => iso(cal.addWorkDays(day(from), n));

  it('skips weekends in both directions', () => {
    expect(add('2026-12-25', 1)).toBe('2026-12-28');
    expect(add('2026-12-28', -1)).toBe('2026-12-25');
    expect(add('2026-12-21', 5)).toBe('2026-12-28');
  });
  it('treats weekend days as the gap between two work days', () => {
    expect(add('2026-12-26', 0)).toBe('2026-12-28');
    expect(add('2026-12-26', 1)).toBe('2026-12-28');
    expect(add('2026-12-27', -1)).toBe('2026-12-25');
  });
  it('supports a Friday-Saturday weekend', () => {
    const cal = new WorkCalendar({ workingDays: [true, true, true, true, true, false, false], holidays: [] });
    expect(add('2026-12-24', 1, cal)).toBe('2026-12-27');
    expect(cal.isWorkDay(day('2026-12-27'))).toBe(true);
  });
  it('skips holidays, in any order', () => {
    const cal = new WorkCalendar({ ...MON_FRI, holidays: [day('2027-01-01'), day('2026-12-25')] });
    expect(add('2026-12-24', 1, cal)).toBe('2026-12-28');
    expect(add('2026-12-31', 1, cal)).toBe('2027-01-04');
  });
  it('falls back to Mon-Fri when every day is off', () => {
    const cal = new WorkCalendar({ workingDays: Array(7).fill(false), holidays: [] });
    expect(add('2026-12-25', 1, cal)).toBe('2026-12-28');
  });
  it('counts work days inclusively', () => {
    const cal = calendar();
    expect(cal.countWorkDays(day('2026-12-21'), day('2026-12-25'))).toBe(5);
    expect(cal.countWorkDays(day('2026-12-25'), day('2026-12-28'))).toBe(2);
    expect(cal.countWorkDays(day('2026-12-26'), day('2026-12-27'))).toBe(0);
    expect(cal.countWorkDays(day('2026-12-25'), day('2026-12-24'))).toBe(0);
    expect(cal.duration(day('2026-12-26'), day('2026-12-27'))).toBe(1);
  });
  it('matches a day-by-day walk for random dates, calendars and distances', () => {
    let seed = 7;
    const random = (max: number) => (seed = (seed * 48_271) % 2_147_483_647) % max;
    for (let round = 0; round < 40; round++) {
      const workingDays = Array.from({ length: 7 }, () => random(3) > 0);
      workingDays[random(7)] = true;
      const holidays = Array.from({ length: random(30) }, () => 20_000 + random(3_000));
      const cal = new WorkCalendar({ workingDays, holidays });
      for (let i = 0; i < 25; i++) {
        const from = 20_000 + random(3_000);
        const n = random(121) - 60;
        let expected = from;
        if (n === 0) while (!cal.isWorkDay(expected)) expected++;
        for (let left = Math.abs(n); left > 0; ) if (cal.isWorkDay((expected += Math.sign(n)))) left--;
        expect(cal.addWorkDays(from, n)).toBe(expected);
        const to = from + random(200);
        let count = 0;
        for (let d = from; d <= to; d++) if (cal.isWorkDay(d)) count++;
        expect(cal.countWorkDays(from, to)).toBe(count);
      }
    }
  });
});
