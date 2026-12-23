import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { HEADER_HEIGHT, ROW_HEIGHT, xOf } from '../chart/layout';
import { store, type GanttState } from '../store/ganttStore';
import { TaskTree } from './TaskTree';
import { TimelineCanvas } from './TimelineCanvas';
import { useChart, type Chart } from './useChart';
import { STRIP_HEIGHT, WorkloadStrip } from './WorkloadStrip';

interface Props {
  state: GanttState;
  height: number;
  onOpen: (key: string) => void;
  onLink: (fromKey: string, toKey: string) => void;
  /** Hands the current chart to the export menu. */
  chartRef: { current: Chart | null };
  /** Lets the toolbar scroll to today. */
  goToTodayRef: { current: (() => void) | null };
}

const SPLIT_KEY = 'belvoid-gantt:split';
const OVERSCAN = 6;

export function SplitPaneGantt({ state, height, onOpen, onLink, chartRef, goToTodayRef }: Props) {
  const paneRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [paneWidth, setPaneWidth] = useState(0);
  const [split, setSplit] = useState(() => Number(localStorage.getItem(SPLIT_KEY)) || 0.34);
  const [scrollTop, setScrollTop] = useState(0);
  const [scrollbar, setScrollbar] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const pane = paneRef.current!;
    const measure = () => setPaneWidth(pane.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(pane);
    return () => observer.disconnect();
  }, []);

  const minTreeWidth = state.showDates ? 600 : 220;
  const treeWidth = Math.round(Math.min(Math.max(paneWidth * split, minTreeWidth), Math.max(220, paneWidth - 200)));
  const bodyHeight = height - (state.showWorkload ? STRIP_HEIGHT : 0);
  const chartWidth = Math.max(0, paneWidth - treeWidth - scrollbar.width);
  const chartHeight = bodyHeight - scrollbar.height;
  const chart = useChart(state, chartWidth);
  chartRef.current = chart;
  const { rows, scale } = chart;
  goToTodayRef.current = () =>
    scrollRef.current?.scrollTo({ left: xOf(scale, chart.today) - chartWidth * 0.25, behavior: 'smooth' });

  // Ctrl + wheel, or a pinch on a touchpad, steps through the zoom levels.
  useEffect(() => {
    const scroll = scrollRef.current!;
    let last = -Infinity;
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      if (event.timeStamp - last < 200 || event.deltaY === 0) return;
      last = event.timeStamp;
      store.stepZoom(event.deltaY < 0 ? -1 : 1);
    };
    scroll.addEventListener('wheel', onWheel, { passive: false });
    return () => scroll.removeEventListener('wheel', onWheel);
  }, []);

  useLayoutEffect(() => {
    const scroll = scrollRef.current!;
    const next = { width: scroll.offsetWidth - scroll.clientWidth, height: scroll.offsetHeight - scroll.clientHeight };
    if (next.width !== scrollbar.width || next.height !== scrollbar.height) setScrollbar(next);
  });

  // Keep the same date at the left edge when the scale changes; start at today.
  const lastScale = useRef<{ scale: typeof scale; source: string } | null>(null);
  useLayoutEffect(() => {
    const scroll = scrollRef.current!;
    const source = state.phase === 'ready' ? (state.source?.viewId ?? '') : '';
    const last = lastScale.current;
    if (!last || last.source !== source) {
      scroll.scrollLeft = xOf(scale, chart.today) - chartWidth * 0.25;
      scroll.scrollTop = 0;
    } else if (last.scale !== scale) {
      const middle = last.scale.firstDay + (scroll.scrollLeft + chartWidth / 2) / last.scale.pxPerDay;
      const isZoom = last.scale.pxPerDay !== scale.pxPerDay;
      scroll.scrollLeft = isZoom
        ? (middle - scale.firstDay) * scale.pxPerDay - chartWidth / 2
        : scroll.scrollLeft + (last.scale.firstDay - scale.firstDay) * scale.pxPerDay;
    }
    lastScale.current = { scale, source };
  }, [scale, state.phase, state.source, chart.today, chartWidth]);

  // A row selected elsewhere (issue panel link, keyboard) must be visible.
  const reveal = (row: number) => {
    const scroll = scrollRef.current!;
    const top = row * ROW_HEIGHT;
    const visible = chartHeight - HEADER_HEIGHT;
    if (top < scroll.scrollTop) scroll.scrollTop = top;
    else if (top + ROW_HEIGHT > scroll.scrollTop + visible) scroll.scrollTop = top + ROW_HEIGHT - visible;
  };
  useEffect(() => {
    const row = rows.findIndex((candidate) => state.tasks[candidate.index]!.key === state.selectedKey);
    if (row >= 0) reveal(row);
    // Only when the selection changes: scrolling away from the selected row must stay possible.
  }, [state.selectedKey, state.phase]);

  const onSplitDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const saveSplit = (value: number) => {
    const next = Math.min(0.8, Math.max(0.15, value));
    setSplit(next);
    localStorage.setItem(SPLIT_KEY, String(next));
  };

  const firstRow = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN);
  const lastRow = Math.min(rows.length - 1, Math.ceil((scrollTop + chartHeight) / ROW_HEIGHT) + OVERSCAN);

  return (
    <div ref={paneRef} className="gantt" style={{ height }}>
      <div className="gantt-body" style={{ height: bodyHeight }}>
        <div
          className="tree-pane"
          style={{ width: treeWidth }}
          onWheel={(event) => scrollRef.current!.scrollBy({ top: event.deltaY, left: event.shiftKey ? event.deltaX : 0 })}
        >
          <div className="tree-header" style={{ height: HEADER_HEIGHT }}>
            <span className="cell-issue">Issue</span>
            {state.showDates && (
              <>
                <span className="cell-date">Start</span>
                <span className="cell-date">Due</span>
              </>
            )}
            <span className="cell-days">Days</span>
            <span className="cell-person" />
            <span className="cell-status">Status</span>
          </div>
          <TaskTree
            state={state}
            chart={chart}
            firstRow={firstRow}
            lastRow={lastRow}
            scrollTop={scrollTop}
            onOpen={onOpen}
            onReveal={reveal}
          />
        </div>
        <div
          className="splitter"
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize the issue list"
          aria-valuenow={Math.round(split * 100)}
          tabIndex={0}
          style={{ left: treeWidth - 3 }}
          onPointerDown={onSplitDown}
          onPointerMove={(event) => {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
            saveSplit((event.clientX - paneRef.current!.getBoundingClientRect().left) / paneWidth);
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') saveSplit(split - 0.02);
            if (event.key === 'ArrowRight') saveSplit(split + 0.02);
          }}
        />
        <div
          ref={scrollRef}
          className="timeline-scroll"
          tabIndex={-1}
          onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
        >
          <div className="timeline-sticky">
            <TimelineCanvas
              state={state}
              chart={chart}
              scrollRef={scrollRef}
              width={chartWidth}
              height={chartHeight}
              onOpen={onOpen}
              onLink={onLink}
            />
          </div>
          <div style={{ width: scale.days * scale.pxPerDay, height: HEADER_HEIGHT + rows.length * ROW_HEIGHT }} />
        </div>
        {rows.length === 0 && state.phase === 'ready' && (
          <div className="gantt-empty">
            {state.tasks.length > 0 ? (
              <>
                <p>{state.search !== '' ? `No issue matches “${state.search}”.` : 'No issue matches these filters.'}</p>
                <button type="button" onClick={() => store.clearFilters()}>
                  Clear search and filters
                </button>
              </>
            ) : (
              <p>There are no issues here yet. Create one in Jira, then reload.</p>
            )}
          </div>
        )}
      </div>
      {state.showWorkload && (
        <WorkloadStrip state={state} chart={chart} scrollRef={scrollRef} treeWidth={treeWidth} width={chartWidth} />
      )}
    </div>
  );
}
