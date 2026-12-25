import { lateDays } from '../chart/draw';
import { ROW_HEIGHT, barOf, formatShort } from '../chart/layout';
import { NO_DAY } from '../engine/types';
import { store } from '../store/ganttStore';
import type { Chart } from './useChart';

const WIDTH = 260;
const HEIGHT = 104;

interface Props {
  chart: Chart;
  row: number;
  x: number;
  /** Top of the row on the canvas. */
  y: number;
  width: number;
  height: number;
}

/** Dates and slack of the bar under the pointer. While dragging it shows the dates the bar would get. */
export function BarTooltip({ chart, row, x, y, width, height }: Props) {
  const { schedule, rows, today } = chart;
  const { index } = rows[row]!;
  const bar = barOf(schedule, index);
  if (bar.kind === 'none') return null;
  const task = schedule.tasks[index]!;
  const calendar = store.calendar();
  const { start, end } = bar.span;
  const slack = schedule.cpm.totalFloat[index]!;
  const isDone = task.statusCategory === 'done';
  const days = calendar.duration(start, end);
  const below = y + ROW_HEIGHT;
  return (
    <div
      className="bar-tooltip"
      // The issue list and the details panel say the same to screen readers.
      aria-hidden="true"
      style={{
        width: WIDTH,
        left: Math.max(4, Math.min(x + 12, width - WIDTH - 4)),
        // Above the bar when there is no room below it.
        top: below + HEIGHT > height ? y - HEIGHT + 16 : below,
      }}
    >
      <strong className="ellipsis">
        {task.key} {task.summary}
      </strong>
      <span>
        {formatShort(start)} to {formatShort(end)} · {days} {days === 1 ? 'work day' : 'work days'}
      </span>
      <span>
        {task.statusName}, {task.assigneeName}, {Math.round(schedule.rollup.progress[index]!)}% done
      </span>
      {bar.kind === 'ghost' ? (
        <span>Sprint dates. Drag to give it its own.</span>
      ) : !isDone && end < today && bar.kind !== 'summary' ? (
        <span className="over">{lateDays(calendar, end, today)} work days late</span>
      ) : slack !== NO_DAY && !isDone ? (
        <span>{schedule.cpm.isCritical[index] ? 'Critical: any delay moves the end' : `${slack} work days of slack`}</span>
      ) : null}
    </div>
  );
}
