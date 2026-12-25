// Vector PDF without a PDF library or a server: SVG pages handed to the browser's own print dialog.
import type { ChartModel } from '../chart/draw';
import { HEADER_HEIGHT, ROW_HEIGHT, buildScale } from '../chart/layout';
import { SvgPainter } from '../chart/painter';
import { LABELS_WIDTH, TITLE_HEIGHT, drawSheet, type SheetOptions } from './sheet';

/** A4 landscape inside 10 mm margins is 277 x 190 mm. */
const PAGE_WIDTH = 1_400;
const PAGE_HEIGHT = Math.floor((PAGE_WIDTH * 190) / 277);
export const ROWS_PER_PAGE = Math.floor((PAGE_HEIGHT - TITLE_HEIGHT - HEADER_HEIGHT) / ROW_HEIGHT);

/** One SVG per page. The whole time range fits the page width; rows continue on the next page. */
export function pdfPages(model: ChartModel, options: Pick<SheetOptions, 'title' | 'note'>): string[] {
  const measuring = document.createElement('canvas').getContext('2d')!;
  const timelineWidth = PAGE_WIDTH - LABELS_WIDTH;
  const scale = buildScale(model.schedule.tasks, model.today, 'fit', timelineWidth);
  const pages = Math.max(1, Math.ceil(model.rows.length / ROWS_PER_PAGE));
  return Array.from({ length: pages }, (_, page) => {
    const painter = new SvgPainter(measuring, `page${page}`);
    drawSheet(painter, { ...model, scale }, timelineWidth, {
      title: options.title,
      note: pages > 1 ? `${options.note} · page ${page + 1} of ${pages}` : options.note,
      firstRow: page * ROWS_PER_PAGE,
      lastRow: Math.min(model.rows.length, (page + 1) * ROWS_PER_PAGE),
    });
    return painter.toSvg(PAGE_WIDTH, PAGE_HEIGHT);
  });
}

export function printPdf(model: ChartModel, options: Pick<SheetOptions, 'title' | 'note'>) {
  const container = document.createElement('div');
  container.className = 'print-pages';
  // Safe: SvgPainter escapes every text it writes, and colours come from the fixed theme.
  container.innerHTML = pdfPages(model, options)
    .map((svg) => `<div class="print-page">${svg}</div>`)
    .join('');
  document.body.append(container);
  window.addEventListener('afterprint', () => container.remove(), { once: true });
  window.print();
}
