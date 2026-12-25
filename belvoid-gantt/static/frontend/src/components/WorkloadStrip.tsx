import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from 'react';
import { dayAt, formatShort, xOf } from '../chart/layout';
import { CanvasPainter } from '../chart/painter';
import { currentTheme } from '../chart/theme';
import { computeWorkload } from '../engine/workload';
import { store, type GanttState } from '../store/ganttStore';
import type { Chart } from './useChart';

const ROW = 28;
export const STRIP_HEIGHT = 160;

interface Props {
  state: GanttState;
  chart: Chart;
  scrollRef: RefObject<HTMLDivElement | null>;
  treeWidth: number;
  width: number;
}

/** Hours per person and day, under the timeline and scrolling with it. */
export function WorkloadStrip({ state, chart, scrollRef, treeWidth, width }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scale, schedule } = chart;
  const capacity = state.config?.hoursPerDay ?? 8;
  const load = useMemo(
    () => computeWorkload(schedule.tasks, store.calendar(), scale.firstDay, scale.firstDay + scale.days - 1, capacity),
    [schedule.tasks, scale, capacity, state.config],
  );
  const height = Math.max(STRIP_HEIGHT - ROW, load.people.length * ROW);

  const draw = () => {
    const canvas = canvasRef.current;
    const scroll = scrollRef.current;
    if (!canvas || !scroll || width === 0) return;
    const theme = currentTheme();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const context = canvas.getContext('2d')!;
    context.scale(ratio, ratio);
    const painter = new CanvasPainter(context);
    const { scrollLeft } = scroll;
    painter.rect(0, 0, width, height, theme.surface);
    const from = Math.max(0, dayAt(scale, scrollLeft) - scale.firstDay);
    const to = Math.min(load.days - 1, dayAt(scale, scrollLeft + width) - scale.firstDay);
    load.people.forEach((_, row) => {
      const top = row * ROW;
      for (let d = from; d <= to; d++) {
        const cell = row * load.days + d;
        const count = load.taskCounts[cell]!;
        if (count === 0) continue;
        const hours = load.hours[cell]!;
        const isOver = load.overloaded[cell] === 1;
        const x = xOf(scale, scale.firstDay + d) - scrollLeft;
        const gap = scale.pxPerDay >= 6 ? 1 : 0;
        context.globalAlpha = isOver ? 1 : hours > 0 ? 0.25 + 0.6 * Math.min(1, hours / capacity) : 0.15;
        painter.rect(x, top + 3, scale.pxPerDay - gap, ROW - 6, isOver ? theme.critical : theme.primary, gap ? 2 : 0);
        context.globalAlpha = 1;
        if (scale.pxPerDay >= 24) {
          const label = hours > 0 ? `${Math.round(hours * 10) / 10}h` : `${count}×`;
          const isDark = isOver || hours / capacity > 0.5;
          painter.text(label, x + scale.pxPerDay / 2, top + ROW / 2, { color: isDark ? theme.inverse : theme.text, size: 10, align: 'center' });
        }
      }
      painter.line([[0, top + ROW - 0.5], [width, top + ROW - 0.5]], { color: theme.border });
    });
  };
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useLayoutEffect(draw);
  useEffect(() => {
    const scroll = scrollRef.current;
    const onScroll = () => requestAnimationFrame(() => drawRef.current());
    scroll?.addEventListener('scroll', onScroll, { passive: true });
    return () => scroll?.removeEventListener('scroll', onScroll);
  }, [scrollRef]);

  return (
    <section className="workload" aria-label="Workload" style={{ height: STRIP_HEIGHT }}>
      <div className="workload-title muted" style={{ height: ROW }}>
        <strong>Workload</strong> Hours per day from remaining estimates. Red is above {capacity} h; “2×” is open tasks without an estimate.
      </div>
      {load.people.length === 0 && <p className="workload-empty muted">No open, scheduled work in this view.</p>}
      <div className="workload-body">
        <ul style={{ width: treeWidth }}>
          {load.people.map((person, row) => {
            const days = load.overloaded.subarray(row * load.days, (row + 1) * load.days);
            const first = days.indexOf(1);
            const count = days.reduce((sum, day) => sum + day, 0);
            return (
              <li key={person.id ?? ''} style={{ height: ROW }}>
                <span className="ellipsis">{person.name}</span>
                {count > 0 && (
                  <span className="over" title={`First: ${formatShort(load.firstDay + first)}`}>
                    {count} {count === 1 ? 'day' : 'days'} over
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        <canvas ref={canvasRef} style={{ width, height }} aria-hidden="true" />
      </div>
    </section>
  );
}
