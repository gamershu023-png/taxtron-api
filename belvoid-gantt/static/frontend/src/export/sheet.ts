import { drawHeader, drawTimeline, type ChartModel } from '../chart/draw';
import { HEADER_HEIGHT, ROW_HEIGHT, formatShort } from '../chart/layout';
import type { Painter } from '../chart/painter';
import { barOf } from '../chart/layout';

export const TITLE_HEIGHT = 44;
export const LABELS_WIDTH = 460;

export interface SheetOptions {
  title: string;
  /** Right-hand side of the title line. */
  note: string;
  firstRow: number;
  /** Exclusive. */
  lastRow: number;
}

export const sheetHeight = (rows: number) => TITLE_HEIGHT + HEADER_HEIGHT + rows * ROW_HEIGHT;

/** A complete chart for paper: title, issue columns and timeline, for a range of rows. */
export function drawSheet(p: Painter, model: ChartModel, timelineWidth: number, options: SheetOptions) {
  const { theme, rows, schedule } = model;
  const { title, note, firstRow, lastRow } = options;
  const width = LABELS_WIDTH + timelineWidth;
  const bodyHeight = (lastRow - firstRow) * ROW_HEIGHT;
  const bodyTop = TITLE_HEIGHT + HEADER_HEIGHT;

  p.rect(0, 0, width, sheetHeight(lastRow - firstRow), theme.surface);
  p.text(title, 12, TITLE_HEIGHT / 2, { color: theme.text, size: 16, bold: true, maxWidth: width - 260 });
  p.text(note, width - 12, TITLE_HEIGHT / 2, { color: theme.textSubtle, align: 'right' });

  p.rect(0, TITLE_HEIGHT, LABELS_WIDTH, HEADER_HEIGHT, theme.sunken);
  const headerY = TITLE_HEIGHT + HEADER_HEIGHT * 0.75;
  for (const [label, x] of [['Issue', 12], ['Start', 290], ['Due', 374]] as const) {
    p.text(label, x, headerY, { color: theme.textSubtle, size: 11, bold: true });
  }
  for (let r = firstRow; r < lastRow; r++) {
    const { index, depth, hasChildren } = rows[r]!;
    const task = schedule.tasks[index]!;
    const bar = barOf(schedule, index);
    const y = bodyTop + (r - firstRow + 0.5) * ROW_HEIGHT;
    const x = 12 + depth * 14;
    p.text(`${task.key}  ${task.summary}`, x, y, { color: theme.text, bold: hasChildren, maxWidth: 280 - x });
    const isPlanned = bar.kind !== 'none' && bar.kind !== 'ghost';
    p.text(isPlanned ? formatShort(bar.span.start) : '–', 290, y, { color: theme.textSubtle, size: 11 });
    p.text(isPlanned ? formatShort(bar.span.end) : '–', 374, y, { color: theme.textSubtle, size: 11 });
    const line = Math.round(y + ROW_HEIGHT / 2) - 0.5;
    p.line([[0, line], [LABELS_WIDTH, line]], { color: theme.border });
  }

  p.within(LABELS_WIDTH, TITLE_HEIGHT, timelineWidth, HEADER_HEIGHT, LABELS_WIDTH, TITLE_HEIGHT, () =>
    drawHeader(p, model, 0, timelineWidth),
  );
  p.within(LABELS_WIDTH, bodyTop, timelineWidth, bodyHeight, LABELS_WIDTH, bodyTop - firstRow * ROW_HEIGHT, () =>
    drawTimeline(p, model, { x: 0, y: firstRow * ROW_HEIGHT, width: timelineWidth, height: bodyHeight }),
  );
  p.line([[LABELS_WIDTH + 0.5, TITLE_HEIGHT], [LABELS_WIDTH + 0.5, bodyTop + bodyHeight]], { color: theme.border });
}
