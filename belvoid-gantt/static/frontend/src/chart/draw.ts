import type { WorkCalendar } from '../engine/calendar';
import { linkHolds } from '../engine/cascade';
import { DEP_TYPES } from '../engine/graph';
import { spanOf, type EpochDay, type Span } from '../engine/types';
import type { Dates, Schedule } from '../store/schedule';
import {
  BAR_HEIGHT,
  HEADER_HEIGHT,
  ROW_HEIGHT,
  SCHEDULE_WIDTH,
  barOf,
  dayAt,
  ticks,
  unitsFor,
  xOf,
  type Bar,
  type Row,
  type TimeScale,
} from './layout';
import type { BarColors } from './colors';
import type { Painter } from './painter';
import type { ChartTheme } from './theme';

export interface ChartModel {
  schedule: Schedule;
  rows: readonly Row[];
  scale: TimeScale;
  calendar: WorkCalendar;
  today: EpochDay;
  theme: ChartTheme;
  showCritical: boolean;
  colors: BarColors;
  baseline: ReadonlyMap<string, Dates> | null;
  /** Dates before staging, for every task with a staged change. */
  staged: ReadonlyMap<string, Dates>;
  selectedKey?: string | null;
  hoverRow?: number | null;
  /** On-screen only: "+ Schedule" and the link handle. */
  interactive?: boolean;
}

export interface Viewport {
  /** Chart coordinates of the top left corner. */
  x: number;
  y: number;
  width: number;
  height: number;
}

const BAR_TOP = (ROW_HEIGHT - BAR_HEIGHT) / 2;
const crisp = (value: number) => Math.round(value) + 0.5;

/** Everything below the date header, in chart coordinates: the caller moves the origin. */
export function drawTimeline(p: Painter, model: ChartModel, view: Viewport) {
  const { rows, scale, theme, today, calendar, schedule, selectedKey, hoverRow } = model;
  const firstRow = Math.max(0, Math.floor(view.y / ROW_HEIGHT));
  const lastRow = Math.min(rows.length - 1, Math.floor((view.y + view.height) / ROW_HEIGHT));
  const fromDay = dayAt(scale, view.x);
  const toDay = dayAt(scale, view.x + view.width);

  p.rect(view.x, view.y, view.width, view.height, theme.surface);
  if (scale.pxPerDay >= 1.8) {
    for (let day = fromDay; day <= toDay; day++) {
      if (!calendar.isWorkDay(day)) p.rect(xOf(scale, day), view.y, scale.pxPerDay, view.height, theme.weekend);
    }
  }
  for (let r = firstRow; r <= lastRow; r++) {
    const top = r * ROW_HEIGHT;
    const isSelected = schedule.tasks[rows[r]!.index]!.key === selectedKey;
    if (isSelected || r === hoverRow) p.rect(view.x, top, view.width, ROW_HEIGHT, isSelected ? theme.selected : theme.sunken);
    p.line([[view.x, crisp(top + ROW_HEIGHT) - 1], [view.x + view.width, crisp(top + ROW_HEIGHT) - 1]], { color: theme.border });
  }
  for (const tick of ticks(unitsFor(scale.pxPerDay)[1], fromDay, toDay)) {
    const x = crisp(xOf(scale, tick.day));
    p.line([[x, view.y], [x, view.y + view.height]], { color: theme.border });
  }

  drawLinks(p, model, firstRow, lastRow);
  for (let r = firstRow; r <= lastRow; r++) drawRow(p, model, r, view);

  const todayX = crisp(xOf(scale, today) + scale.pxPerDay / 2);
  p.line([[todayX, view.y], [todayX, view.y + view.height]], { color: theme.critical, width: 2 });
}

function drawRow(p: Painter, model: ChartModel, r: number, view: Viewport) {
  const { schedule, rows, scale, theme, showCritical, baseline, staged, calendar, today, interactive, hoverRow } = model;
  const { index } = rows[r]!;
  const task = schedule.tasks[index]!;
  const bar = barOf(schedule, index);
  const top = r * ROW_HEIGHT + BAR_TOP;

  if (bar.kind === 'none') {
    if (!interactive) return;
    const x = xOf(scale, today);
    p.rect(x, top, SCHEDULE_WIDTH, BAR_HEIGHT, theme.surface, 3);
    p.outline(x + 0.5, top + 0.5, SCHEDULE_WIDTH - 1, BAR_HEIGHT - 1, { color: theme.primary }, 3);
    p.text('+ Schedule', x + SCHEDULE_WIDTH / 2, top + BAR_HEIGHT / 2, { color: theme.primary, align: 'center' });
    return;
  }

  const left = xOf(scale, bar.span.start);
  const right = xOf(scale, bar.span.end + 1);
  const width = Math.max(2, right - left);
  // Far outside the view: nothing of the bar or its label can show.
  if (left > view.x + view.width || right < view.x - 500) return;

  const isDone = task.statusCategory === 'done';
  const isCritical = showCritical && schedule.cpm.isCritical[index] === 1;
  const custom = model.colors.colorOf?.(task, theme);
  const color = custom ? custom : isDone ? theme.done : isCritical ? theme.critical : theme.primary;
  const dark = custom ? theme.text : isDone ? theme.doneDark : isCritical ? theme.criticalDark : theme.primaryDark;
  const progress = schedule.rollup.progress[index]! / 100;
  // Clear of the stub where dependency arrows leave the bar.
  let labelX = right + 14;

  const planned = baseline?.get(task.key);
  const plannedSpan = planned && bar.kind !== 'summary' ? spanOf(planned) : null;
  if (plannedSpan) {
    p.rect(xOf(scale, plannedSpan.start), top + BAR_HEIGHT + 2, Math.max(2, xOf(scale, plannedSpan.end + 1) - xOf(scale, plannedSpan.start)), 4, theme.baseline, 2);
  }
  const before = staged.get(task.key);
  const beforeSpan = before && bar.kind !== 'summary' ? spanOf(before) : null;
  if (beforeSpan) {
    const x = xOf(scale, beforeSpan.start);
    p.outline(x + 0.5, top + 0.5, xOf(scale, beforeSpan.end + 1) - x - 1, BAR_HEIGHT - 1, { color: theme.baseline, dash: [3, 3] }, 3);
  }

  if (bar.kind === 'summary') {
    const y = top + 3;
    p.rect(left, y, width, 6, theme.summary);
    p.polygon([[left, y + 6], [left + 7, y + 6], [left, y + 12]], theme.summary);
    p.polygon([[right, y + 6], [right - 7, y + 6], [right, y + 12]], theme.summary);
    if (progress > 0) p.rect(left, y + 1.5, width * progress, 3, theme.done);
  } else if (bar.kind === 'milestone') {
    const cx = milestoneX(scale, bar.span);
    const cy = top + BAR_HEIGHT / 2;
    const half = BAR_HEIGHT / 2;
    p.polygon([[cx, cy - half], [cx + half, cy], [cx, cy + half], [cx - half, cy]], color);
    if (custom && isCritical) {
      p.line([[cx, cy - half], [cx + half, cy], [cx, cy + half], [cx - half, cy], [cx, cy - half]], { color: theme.critical, width: 2 });
    }
    labelX = cx + half + 14;
  } else if (bar.kind === 'ghost') {
    p.outline(left + 0.5, top + 0.5, width - 1, BAR_HEIGHT - 1, { color: theme.baseline, dash: [4, 3] }, 3);
    if (width > 110) p.text(interactive ? 'Drag to schedule' : 'Sprint dates', left + 8, top + BAR_HEIGHT / 2, { color: theme.textSubtle, size: 11 });
  } else {
    p.rect(left, top, width, BAR_HEIGHT, color, 3);
    if (progress > 0 && progress < 1) p.rect(left, top + BAR_HEIGHT - 5, width * progress, 5, dark, 2);
    if (custom && isCritical) p.outline(left + 1, top + 1, width - 2, BAR_HEIGHT - 2, { color: theme.critical, width: 2 }, 2);
    if (before) p.outline(left - 1, top - 1, width + 2, BAR_HEIGHT + 2, { color: theme.staged, width: 2 }, 4);
  }

  if (interactive && r === hoverRow && bar.kind !== 'ghost') {
    const cx = (bar.kind === 'milestone' ? milestoneX(scale, bar.span) + BAR_HEIGHT / 2 : right) + 8;
    const cy = top + BAR_HEIGHT / 2;
    p.rect(cx - 5, cy - 5, 10, 10, theme.surface, 5);
    p.outline(cx - 4.5, cy - 4.5, 9, 9, { color: theme.primary, width: 2 }, 4.5);
    labelX = cx + 9;
  }
  if (plannedSpan) {
    const slip = calendar.countWorkDays(plannedSpan.end, bar.span.end) - calendar.countWorkDays(bar.span.end, plannedSpan.end);
    if (slip !== 0) {
      const text = `${slip > 0 ? '+' : '−'}${Math.max(1, Math.abs(slip) - 1)}d`;
      p.text(text, labelX, top + BAR_HEIGHT / 2, { color: slip > 0 ? theme.critical : theme.done, size: 11, bold: true });
      labelX += 34;
    }
  }
  if (bar.kind !== 'summary' && bar.kind !== 'ghost' && !isDone && bar.span.end < today) {
    const text = `${lateDays(calendar, bar.span.end, today)}d late`;
    p.text(text, labelX, top + BAR_HEIGHT / 2, { color: theme.critical, size: 11, bold: true });
    labelX += 12 + text.length * 6;
  }
  if (scale.pxPerDay >= 4) p.text(task.summary, labelX, top + BAR_HEIGHT / 2, { color: theme.textSubtle, size: 11, maxWidth: 260 });
}

/** Work days since the due date; a due date on Friday is one day late on Monday, and on Saturday too. */
export const lateDays = (calendar: WorkCalendar, due: EpochDay, today: EpochDay) => Math.max(1, calendar.countWorkDays(due + 1, today));

const milestoneX = (scale: TimeScale, span: Span) => xOf(scale, span.end) + scale.pxPerDay / 2;

/** Orthogonal arrows between visible rows. */
function drawLinks(p: Painter, model: ChartModel, firstRow: number, lastRow: number) {
  const { schedule, rows, scale, theme, showCritical, calendar } = model;
  const { offsets, nodes, types, lags } = schedule.graph.successors;
  const rowOf = new Map(rows.map((row, r) => [row.index, r]));
  for (let r = 0; r < rows.length; r++) {
    const { index } = rows[r]!;
    for (let e = offsets[index]!; e < offsets[index + 1]!; e++) {
      const to = rowOf.get(nodes[e]!);
      if (to === undefined || Math.max(r, to) < firstRow || Math.min(r, to) > lastRow) continue;
      const pred = barOf(schedule, index);
      const succ = barOf(schedule, nodes[e]!);
      if (!hasSpan(pred) || !hasSpan(succ)) continue;
      const type = DEP_TYPES[types[e]!]!;
      const isBroken = !linkHolds(calendar, types[e]!, lags[e]!, pred.span, succ.span);
      const isCritical = showCritical && schedule.cpm.isCritical[index] === 1 && schedule.cpm.isCritical[nodes[e]!] === 1;
      const fromEnd = type[0] === 'F';
      const toEnd = type[1] === 'F';
      drawArrow(
        p,
        edgeX(scale, pred, fromEnd),
        r * ROW_HEIGHT + ROW_HEIGHT / 2,
        fromEnd,
        edgeX(scale, succ, toEnd),
        to * ROW_HEIGHT + ROW_HEIGHT / 2,
        toEnd,
        isBroken || isCritical ? theme.critical : theme.link,
        isBroken,
      );
    }
  }
}

const hasSpan = (bar: Bar): bar is Exclude<Bar, { kind: 'none' }> => bar.kind !== 'none' && bar.kind !== 'ghost';

function edgeX(scale: TimeScale, bar: Exclude<Bar, { kind: 'none' }>, atEnd: boolean): number {
  if (bar.kind === 'milestone') return milestoneX(scale, bar.span) + (atEnd ? 1 : -1) * (BAR_HEIGHT / 2);
  return atEnd ? xOf(scale, bar.span.end + 1) : xOf(scale, bar.span.start);
}

function drawArrow(
  p: Painter,
  x1: number,
  y1: number,
  fromEnd: boolean,
  x2: number,
  y2: number,
  toEnd: boolean,
  color: string,
  isBroken: boolean,
) {
  const STUB = 8;
  const out = x1 + (fromEnd ? STUB : -STUB);
  const into = x2 + (toEnd ? STUB : -STUB);
  const isDirect = toEnd ? out >= into : out <= into;
  const points: [number, number][] = isDirect
    ? [[x1, y1], [out, y1], [out, y2], [x2, y2]]
    : // Go around: along the line between the rows, then in from the correct side.
      [[x1, y1], [out, y1], [out, y1 + (Math.sign(y2 - y1) * ROW_HEIGHT) / 2], [into, y1 + (Math.sign(y2 - y1) * ROW_HEIGHT) / 2], [into, y2], [x2, y2]];
  p.line(points, { color, width: isBroken ? 1.5 : 1.25, dash: isBroken ? [4, 3] : [] });
  const tip = toEnd ? 6 : -6;
  p.polygon([[x2, y2], [x2 + tip, y2 - 4], [x2 + tip, y2 + 4]], color);
}

/** The two-row date header, HEADER_HEIGHT tall, for the days in view. x is in chart coordinates. */
export function drawHeader(p: Painter, model: Pick<ChartModel, 'scale' | 'theme' | 'today'>, viewX: number, width: number) {
  const { scale, theme, today } = model;
  const half = HEADER_HEIGHT / 2;
  const [large, small] = unitsFor(scale.pxPerDay);
  const from = dayAt(scale, viewX);
  const to = dayAt(scale, viewX + width);
  p.rect(viewX, 0, width, HEADER_HEIGHT, theme.sunken);
  for (const tick of ticks(large, from, to)) {
    const x = xOf(scale, tick.day);
    const right = xOf(scale, tick.end);
    p.line([[crisp(x), 0], [crisp(x), half]], { color: theme.border });
    // Keep the label in view while its month scrolls out on the left.
    const labelX = Math.max(x, viewX) + 8;
    p.text(tick.label, labelX, half / 2, { color: theme.text, bold: true, maxWidth: right - labelX - 4 });
  }
  for (const tick of ticks(small, from, to)) {
    const x = xOf(scale, tick.day);
    const tickWidth = (tick.end - tick.day) * scale.pxPerDay;
    p.line([[crisp(x), half], [crisp(x), HEADER_HEIGHT]], { color: theme.border });
    const isToday = small === 'day' && tick.day === today;
    if (isToday) p.rect(x + tickWidth / 2 - 11, half + 2, 22, 20, theme.critical, 10);
    p.text(tick.label, x + tickWidth / 2, half * 1.5, {
      color: isToday ? theme.inverse : theme.textSubtle,
      size: 11,
      align: 'center',
      maxWidth: tickWidth - 2,
    });
  }
  p.line([[viewX, half + 0.5], [viewX + width, half + 0.5]], { color: theme.border });
  p.line([[viewX, HEADER_HEIGHT - 0.5], [viewX + width, HEADER_HEIGHT - 0.5]], { color: theme.border });
}
