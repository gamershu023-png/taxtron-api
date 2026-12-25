import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from 'react';
import { drawHeader, drawTimeline, type ChartModel } from '../chart/draw';
import { HEADER_HEIGHT, ROW_HEIGHT, barOf, dayAt, hitTest, xOf, type Hit } from '../chart/layout';
import { CanvasPainter } from '../chart/painter';
import { currentTheme, onThemeChange } from '../chart/theme';
import { spanOf } from '../engine/types';
import { store, type GanttState } from '../store/ganttStore';
import { firstDates, moveEdits, withPending, type Dates } from '../store/schedule';
import { BarTooltip } from './BarTooltip';
import type { Chart } from './useChart';

interface Drag {
  hit: Hit;
  key: string;
  startX: number;
  /** Where the pointer is now, in chart coordinates. */
  x: number;
  y: number;
  moved: boolean;
}

interface Props {
  state: GanttState;
  chart: Chart;
  scrollRef: RefObject<HTMLDivElement | null>;
  width: number;
  height: number;
  onOpen: (key: string) => void;
  onLink: (fromKey: string, toKey: string) => void;
}

const CURSORS = { move: 'grab', start: 'ew-resize', end: 'ew-resize', link: 'crosshair', schedule: 'pointer' } as const;

export function TimelineCanvas({ state, chart, scrollRef, width, height, onOpen, onLink }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const painterRef = useRef<CanvasPainter | null>(null);
  const dragRef = useRef<Drag | null>(null);
  const frameRef = useRef(0);
  const [hover, setHover] = useState<Hit | null>(null);
  /** Pointer position on the canvas, while it is over a bar. */
  const [tip, setTip] = useState<{ row: number; x: number } | null>(null);
  const [theme, setTheme] = useState(currentTheme);
  const { schedule, rows, scale, today, staged } = chart;

  useEffect(() => onThemeChange(() => setTheme(currentTheme())), []);

  const draw = () => {
    const canvas = canvasRef.current;
    const scroll = scrollRef.current;
    if (!canvas || !scroll || width === 0) return;
    const ratio = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    const context = canvas.getContext('2d')!;
    const painter = (painterRef.current ??= new CanvasPainter(context));
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const { scrollLeft: x, scrollTop: y } = scroll;
    const model: ChartModel = {
      schedule,
      rows,
      scale,
      calendar: store.calendar(),
      today,
      theme,
      showCritical: state.showCritical,
      colors: chart.colors,
      baseline: state.showBaseline ? (state.activeBaseline?.dates ?? null) : null,
      staged,
      selectedKey: state.selectedKey,
      hoverRow: hover?.row ?? null,
      interactive: true,
    };
    const bodyHeight = height - HEADER_HEIGHT;
    painter.within(0, HEADER_HEIGHT, width, bodyHeight, -x, HEADER_HEIGHT - y, () => {
      drawTimeline(painter, model, { x, y, width, height: bodyHeight });
      const drag = dragRef.current;
      if (drag?.moved && drag.hit.part === 'link') {
        const bar = barOf(schedule, rows[drag.hit.row]!.index);
        if (bar.kind !== 'none') {
          const from: [number, number] = [xOf(scale, bar.span.end + 1), (drag.hit.row + 0.5) * ROW_HEIGHT];
          painter.line([from, [drag.x, drag.y]], { color: theme.primary, width: 2 });
        }
      }
    });
    painter.within(0, 0, width, HEADER_HEIGHT, -x, 0, () => drawHeader(painter, model, x, width));
  };
  const drawRef = useRef(draw);
  drawRef.current = draw;

  const requestDraw = () => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => drawRef.current());
  };

  useLayoutEffect(() => {
    draw();
  });

  useEffect(() => {
    const scroll = scrollRef.current;
    const onScroll = () => {
      requestDraw();
      setTip(null);
    };
    scroll?.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      scroll?.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frameRef.current);
    };
  }, [scrollRef]);

  const position = (event: PointerEvent) => {
    const box = canvasRef.current!.getBoundingClientRect();
    const scroll = scrollRef.current!;
    return {
      x: event.clientX - box.left + scroll.scrollLeft,
      y: event.clientY - box.top - HEADER_HEIGHT + scroll.scrollTop,
      isHeader: event.clientY - box.top < HEADER_HEIGHT,
    };
  };

  const hitAt = (event: PointerEvent) => {
    const { x, y, isHeader } = position(event);
    return isHeader ? null : hitTest(schedule, rows, scale, today, x, y);
  };

  /** New dates for the current drag, from the dates staged before it began. */
  const editsFor = (drag: Drag): Map<string, Dates> => {
    const calendar = store.calendar();
    const tasks = withPending(state.tasks, state.pending);
    const days = Math.round((drag.x - drag.startX) / scale.pxPerDay);
    const edits = new Map<string, Dates>();
    const bar = barOf(schedule, rows[drag.hit.row]!.index);
    if (drag.hit.part === 'start' || drag.hit.part === 'end') {
      const span = spanOf(tasks[rows[drag.hit.row]!.index]!);
      if (!span || days === 0) return edits;
      if (drag.hit.part === 'start') edits.set(drag.key, { startDay: Math.min(span.start + days, span.end), endDay: span.end });
      else edits.set(drag.key, { startDay: span.start, endDay: Math.max(span.end + days, span.start) });
    } else if (bar.kind === 'ghost') {
      const start = calendar.snapForward(bar.span.start + days);
      const duration = calendar.duration(bar.span.start, bar.span.end);
      edits.set(drag.key, { startDay: start, endDay: calendar.endFor(start, duration) });
    } else if (days !== 0) {
      return moveEdits(tasks, drag.key, days, bar.kind === 'summary', calendar);
    }
    return edits;
  };

  const onPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (event.button !== 0 || state.run?.results === null) return;
    const hit = hitAt(event);
    if (!hit) {
      store.select(null);
      return;
    }
    const { key } = schedule.tasks[rows[hit.row]!.index]!;
    const { x, y } = position(event);
    dragRef.current = { hit, key, startX: x, x, y, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current;
    if (!drag) {
      const hit = hitAt(event);
      const { x, y, isHeader } = position(event);
      const row = isHeader ? -1 : Math.floor(y / ROW_HEIGHT);
      event.currentTarget.style.cursor = hit ? CURSORS[hit.part] : 'default';
      const next = row >= 0 && row < rows.length ? { row, part: hit?.part ?? ('move' as const) } : null;
      if (next?.row !== hover?.row) setHover(next);
      const isOnBar = hit !== null && hit.part !== 'link' && hit.part !== 'schedule';
      if (isOnBar ? tip?.row !== hit.row : tip !== null) setTip(isOnBar ? { row: hit.row, x: x - scrollRef.current!.scrollLeft } : null);
      return;
    }
    const { x, y } = position(event);
    const daysBefore = Math.round((drag.x - drag.startX) / scale.pxPerDay);
    drag.x = x;
    drag.y = y;
    const days = Math.round((x - drag.startX) / scale.pxPerDay);
    if (!drag.moved && Math.abs(event.movementX) + Math.abs(event.movementY) > 0) {
      drag.moved = Math.abs(x - drag.startX) > 3 || drag.hit.part === 'link';
    }
    if (!drag.moved) return;
    if (drag.hit.part === 'link') requestDraw();
    else if (drag.hit.part !== 'schedule' && days !== daysBefore) {
      event.currentTarget.style.cursor = drag.hit.part === 'move' ? 'grabbing' : 'ew-resize';
      setTip({ row: drag.hit.row, x: x - scrollRef.current!.scrollLeft });
      store.preview(editsFor(drag), drag.hit.part === 'move' ? 'drag' : 'resize');
    }
  };

  const onPointerUp = (event: PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag) return;
    if (drag.hit.part === 'schedule') {
      const task = state.tasks.find((candidate) => candidate.key === drag.key)!;
      const hours = state.config?.hoursPerDay ?? 8;
      store.stage(new Map([[drag.key, firstDates(task, dayAt(scale, xOf(scale, today)), store.calendar(), hours)]]), 'drag');
    } else if (!drag.moved) {
      store.preview(null);
      onOpen(drag.key);
    } else if (drag.hit.part === 'link') {
      const row = rows[Math.floor(position(event).y / ROW_HEIGHT)];
      if (row && row.index !== rows[drag.hit.row]!.index) onLink(drag.key, schedule.tasks[row.index]!.key);
      requestDraw();
    } else {
      const edits = editsFor(drag);
      if (edits.size > 0) store.stage(edits, drag.hit.part === 'move' ? 'drag' : 'resize');
      else store.preview(null);
    }
  };

  const onPointerCancel = () => {
    dragRef.current = null;
    store.preview(null);
    requestDraw();
  };

  const scrollTop = scrollRef.current?.scrollTop ?? 0;
  return (
    <>
    <canvas
      ref={canvasRef}
      className="timeline-canvas"
      style={{ width, height }}
      // The tree beside it is the accessible version: same rows, dates and actions, by keyboard.
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onPointerLeave={() => {
        if (dragRef.current) return;
        setHover(null);
        setTip(null);
      }}
    />
    {tip && rows[tip.row] && (
      <BarTooltip chart={chart} row={tip.row} x={tip.x} y={HEADER_HEIGHT + tip.row * ROW_HEIGHT - scrollTop} width={width} height={height} />
    )}
    </>
  );
}
