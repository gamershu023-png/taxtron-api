// One small drawing interface with two outputs: canvas for the screen and PNG, SVG for vector PDF.

export interface TextStyle {
  color: string;
  size?: number;
  bold?: boolean;
  align?: 'left' | 'center' | 'right';
  /** Longer text is cut and ends in an ellipsis. */
  maxWidth?: number;
}

export interface StrokeStyle {
  color: string;
  width?: number;
  dash?: number[];
}

export interface Painter {
  rect(x: number, y: number, width: number, height: number, fill: string, radius?: number): void;
  outline(x: number, y: number, width: number, height: number, stroke: StrokeStyle, radius?: number): void;
  line(points: readonly [number, number][], stroke: StrokeStyle): void;
  polygon(points: readonly [number, number][], fill: string): void;
  /** y is the vertical middle of the text. */
  text(text: string, x: number, y: number, style: TextStyle): void;
  /** Draws inside a rectangle, with the origin moved by (dx, dy). */
  within(x: number, y: number, width: number, height: number, dx: number, dy: number, draw: () => void): void;
}

export const FONT_FAMILY = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const fontOf = ({ size = 12, bold = false }: TextStyle) => `${bold ? 600 : 400} ${size}px ${FONT_FAMILY}`;

/** Cuts text to a width. Text widths are cached: the same labels are drawn every frame. */
class Measurer {
  private readonly cache = new Map<string, string>();

  constructor(private readonly context: CanvasRenderingContext2D) {}

  fit(text: string, style: TextStyle): string {
    if (style.maxWidth === undefined) return text;
    const width = Math.floor(style.maxWidth);
    if (width < 8) return '';
    const font = fontOf(style);
    const key = `${font}|${width}|${text}`;
    let fitted = this.cache.get(key);
    if (fitted === undefined) {
      this.context.font = font;
      fitted = this.cut(text, width);
      if (this.cache.size > 5_000) this.cache.clear();
      this.cache.set(key, fitted);
    }
    return fitted;
  }

  private cut(text: string, width: number): string {
    if (this.context.measureText(text).width <= width) return text;
    const characters = [...text];
    let low = 0;
    let high = characters.length;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (this.context.measureText(`${characters.slice(0, mid).join('')}…`).width <= width) low = mid;
      else high = mid - 1;
    }
    return low === 0 ? '' : `${characters.slice(0, low).join('').trimEnd()}…`;
  }
}

export class CanvasPainter implements Painter {
  private readonly measurer: Measurer;

  constructor(private readonly context: CanvasRenderingContext2D) {
    this.measurer = new Measurer(context);
  }

  rect(x: number, y: number, width: number, height: number, fill: string, radius = 0) {
    if (width <= 0) return;
    this.context.fillStyle = fill;
    if (radius === 0) return this.context.fillRect(x, y, width, height);
    this.context.beginPath();
    this.context.roundRect(x, y, width, height, radius);
    this.context.fill();
  }

  outline(x: number, y: number, width: number, height: number, stroke: StrokeStyle, radius = 0) {
    this.stroke(stroke, () => this.context.roundRect(x, y, Math.max(0, width), height, radius));
  }

  line(points: readonly [number, number][], stroke: StrokeStyle) {
    this.stroke(stroke, () => points.forEach(([x, y], i) => (i === 0 ? this.context.moveTo(x, y) : this.context.lineTo(x, y))));
  }

  polygon(points: readonly [number, number][], fill: string) {
    this.context.fillStyle = fill;
    this.context.beginPath();
    points.forEach(([x, y], i) => (i === 0 ? this.context.moveTo(x, y) : this.context.lineTo(x, y)));
    this.context.closePath();
    this.context.fill();
  }

  text(text: string, x: number, y: number, style: TextStyle) {
    const fitted = this.measurer.fit(text, style);
    this.context.font = fontOf(style);
    this.context.fillStyle = style.color;
    this.context.textAlign = style.align ?? 'left';
    this.context.textBaseline = 'middle';
    this.context.fillText(fitted, x, y + 0.5);
  }

  within(x: number, y: number, width: number, height: number, dx: number, dy: number, draw: () => void) {
    this.context.save();
    this.context.beginPath();
    this.context.rect(x, y, width, height);
    this.context.clip();
    this.context.translate(dx, dy);
    draw();
    this.context.restore();
  }

  private stroke({ color, width = 1, dash = [] }: StrokeStyle, path: () => void) {
    this.context.strokeStyle = color;
    this.context.lineWidth = width;
    this.context.setLineDash(dash);
    this.context.beginPath();
    path();
    this.context.stroke();
  }
}

export const escapeXml = (text: string) =>
  text
    // Control characters are not allowed in XML at all.
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
    .replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const n = (value: number) => String(Math.round(value * 100) / 100);

export class SvgPainter implements Painter {
  private readonly parts: string[] = [];
  private clips = 0;
  private readonly measurer: Measurer;

  constructor(
    measuring: CanvasRenderingContext2D,
    private readonly idPrefix: string,
  ) {
    this.measurer = new Measurer(measuring);
  }

  toSvg(width: number, height: number): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(width)} ${n(height)}" font-family="${escapeXml(FONT_FAMILY)}">${this.parts.join('')}</svg>`;
  }

  rect(x: number, y: number, width: number, height: number, fill: string, radius = 0) {
    if (width <= 0) return;
    this.parts.push(`<rect x="${n(x)}" y="${n(y)}" width="${n(width)}" height="${n(height)}" rx="${n(radius)}" fill="${fill}"/>`);
  }

  outline(x: number, y: number, width: number, height: number, stroke: StrokeStyle, radius = 0) {
    this.parts.push(
      `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, width))}" height="${n(height)}" rx="${n(radius)}" fill="none" ${this.stroke(stroke)}/>`,
    );
  }

  line(points: readonly [number, number][], stroke: StrokeStyle) {
    this.parts.push(`<polyline points="${this.points(points)}" fill="none" ${this.stroke(stroke)}/>`);
  }

  polygon(points: readonly [number, number][], fill: string) {
    this.parts.push(`<polygon points="${this.points(points)}" fill="${fill}"/>`);
  }

  text(text: string, x: number, y: number, style: TextStyle) {
    const fitted = this.measurer.fit(text, style);
    if (fitted === '') return;
    const anchor = { left: 'start', center: 'middle', right: 'end' }[style.align ?? 'left'];
    this.parts.push(
      `<text x="${n(x)}" y="${n(y)}" dy="0.35em" font-size="${style.size ?? 12}" font-weight="${style.bold ? 600 : 400}" text-anchor="${anchor}" fill="${style.color}">${escapeXml(fitted)}</text>`,
    );
  }

  within(x: number, y: number, width: number, height: number, dx: number, dy: number, draw: () => void) {
    const id = `${this.idPrefix}-${++this.clips}`;
    this.parts.push(
      `<clipPath id="${id}"><rect x="${n(x)}" y="${n(y)}" width="${n(width)}" height="${n(height)}"/></clipPath>`,
      `<g clip-path="url(#${id})"><g transform="translate(${n(dx)} ${n(dy)})">`,
    );
    draw();
    this.parts.push('</g></g>');
  }

  private points(points: readonly [number, number][]) {
    return points.map(([x, y]) => `${n(x)},${n(y)}`).join(' ');
  }

  private stroke({ color, width = 1, dash = [] }: StrokeStyle) {
    return `stroke="${color}" stroke-width="${width}"${dash.length > 0 ? ` stroke-dasharray="${dash.join(' ')}"` : ''}`;
  }
}
