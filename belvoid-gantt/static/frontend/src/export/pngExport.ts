import type { ChartModel } from '../chart/draw';
import { CanvasPainter } from '../chart/painter';
import { LABELS_WIDTH, drawSheet, sheetHeight, type SheetOptions } from './sheet';

/** Browsers refuse canvases beyond roughly these sizes. */
const MAX_SIDE = 16_000;
const MAX_AREA = 120_000_000;

/** Pixels per chart unit: sharp when it fits, smaller for a big plan. */
export function pngScale(width: number, height: number): number {
  return Math.min(2, MAX_SIDE / width, MAX_SIDE / height, Math.sqrt(MAX_AREA / (width * height)));
}

export async function exportPng(model: ChartModel, options: Pick<SheetOptions, 'title' | 'note'>): Promise<Blob> {
  const timelineWidth = Math.ceil(model.scale.days * model.scale.pxPerDay);
  const width = LABELS_WIDTH + timelineWidth;
  const height = sheetHeight(model.rows.length);
  const scale = pngScale(width, height);
  if (scale < 0.5) {
    throw new Error('This plan is too large for one readable image. Collapse some epics, zoom out, or use PDF.');
  }
  const canvas = document.createElement('canvas');
  canvas.width = Math.floor(width * scale);
  canvas.height = Math.floor(height * scale);
  const context = canvas.getContext('2d')!;
  context.scale(scale, scale);
  drawSheet(new CanvasPainter(context), model, timelineWidth, { ...options, firstRow: 0, lastRow: model.rows.length });
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('The browser could not create the image.'))), 'image/png'),
  );
}
