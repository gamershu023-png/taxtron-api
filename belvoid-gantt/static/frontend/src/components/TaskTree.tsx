import { useRef, type KeyboardEvent } from 'react';
import { router } from '@forge/bridge';
import { ROW_HEIGHT, barOf, formatShort } from '../chart/layout';
import { store, type GanttState } from '../store/ganttStore';
import { moveEdits } from '../store/schedule';
import { spanOf } from '../engine/types';
import type { Chart } from './useChart';

interface Props {
  state: GanttState;
  chart: Chart;
  /** Rows to render; the rest of the height is empty space. */
  firstRow: number;
  lastRow: number;
  scrollTop: number;
  onOpen: (key: string) => void;
  /** Scrolls a row into view. */
  onReveal: (row: number) => void;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => [...word][0] ?? '')
    .slice(0, 2)
    .join('')
    .toUpperCase();

/** The accessible half of the chart: everything on the canvas can be read and opened from here. */
export function TaskTree({ state, chart, firstRow, lastRow, scrollTop, onOpen, onReveal }: Props) {
  const { rows, schedule } = chart;
  const treeRef = useRef<HTMLDivElement>(null);
  const selected = rows.findIndex((row) => schedule.tasks[row.index]!.key === state.selectedKey);

  /** Alt + arrows move a bar by a work day; with Shift they move only its due date. */
  const nudge = (index: number, step: 1 | -1, isResize: boolean) => {
    const calendar = store.calendar();
    const task = schedule.tasks[index]!;
    const bar = barOf(schedule, index);
    if (bar.kind === 'none' || bar.kind === 'ghost') return;
    const { start, end } = bar.span;
    if (!isResize) {
      const days = calendar.addWorkDays(start, step) - start;
      return store.stage(moveEdits(schedule.tasks, task.key, days, bar.kind === 'summary', calendar), 'drag');
    }
    const span = spanOf(task);
    if (bar.kind !== 'task' || !span) return;
    store.stage(new Map([[task.key, { startDay: span.start, endDay: Math.max(span.start, calendar.addWorkDays(end, step)) }]]), 'resize');
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.target !== treeRef.current) return;
    const move = (row: number) => {
      const target = rows[Math.max(0, Math.min(rows.length - 1, row))];
      if (!target) return;
      store.select(schedule.tasks[target.index]!.key);
      onReveal(rows.indexOf(target));
    };
    const row = rows[selected];
    const key = row && schedule.tasks[row.index]!.key;
    const isCollapsed = key !== undefined && state.collapsed.has(key);
    if (event.altKey && row && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault(); // Alt + arrow is Back and Forward in browsers
      return nudge(row.index, event.key === 'ArrowRight' ? 1 : -1, event.shiftKey);
    }
    if (event.key === 'ArrowDown') move(selected + 1);
    else if (event.key === 'ArrowUp') move(selected - 1);
    else if (event.key === 'Home') move(0);
    else if (event.key === 'End') move(rows.length - 1);
    else if (event.key === 'Enter' && key) onOpen(key);
    else if (event.key === 'ArrowRight' && row?.hasChildren && isCollapsed) store.toggleCollapsed(key!);
    else if (event.key === 'ArrowLeft' && row?.hasChildren && !isCollapsed) store.toggleCollapsed(key!);
    else return;
    event.preventDefault();
  };

  return (
    <div
      ref={treeRef}
      className="tree"
      role="treegrid"
      aria-label="Issues"
      aria-keyshortcuts="Alt+ArrowLeft Alt+ArrowRight Alt+Shift+ArrowLeft Alt+Shift+ArrowRight"
      aria-rowcount={rows.length}
      aria-activedescendant={selected >= firstRow && selected <= lastRow ? `row-${selected}` : undefined}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div style={{ transform: `translateY(${-scrollTop}px)` }}>
        {rows.slice(firstRow, lastRow + 1).map((row, i) => {
          const r = firstRow + i;
          const task = schedule.tasks[row.index]!;
          const bar = barOf(schedule, row.index);
          const isPlanned = bar.kind !== 'none' && bar.kind !== 'ghost';
          const isCollapsed = state.collapsed.has(task.key);
          const isLate = isPlanned && !row.hasChildren && task.statusCategory !== 'done' && bar.span.end < chart.today;
          const days = isPlanned ? store.calendar().duration(bar.span.start, bar.span.end) : null;
          return (
            <div
              key={task.key}
              id={`row-${r}`}
              role="row"
              aria-rowindex={r + 1}
              aria-level={row.depth + 1}
              aria-selected={r === selected}
              aria-expanded={row.hasChildren ? !isCollapsed : undefined}
              className={`tree-row${r === selected ? ' is-selected' : ''}${row.hasChildren ? ' is-parent' : ''}`}
              style={{ top: r * ROW_HEIGHT, height: ROW_HEIGHT }}
              onClick={() => {
                store.select(task.key);
                onOpen(task.key);
              }}
            >
              <span role="gridcell" className="cell-issue" style={{ paddingLeft: 4 + row.depth * 16 }}>
                {row.hasChildren ? (
                  <button
                    type="button"
                    className="chevron"
                    tabIndex={-1}
                    aria-label={isCollapsed ? `Expand ${task.key}` : `Collapse ${task.key}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      store.toggleCollapsed(task.key);
                    }}
                  >
                    {isCollapsed ? '▸' : '▾'}
                  </button>
                ) : (
                  <span className="chevron" />
                )}
                <span className={`type type-${typeClass(task.issueType, task.hierarchyLevel)}`} title={task.issueType} />
                <button
                  type="button"
                  className="issue-key"
                  tabIndex={-1}
                  title={`Open ${task.key} in Jira`}
                  onClick={(event) => {
                    event.stopPropagation();
                    void router.open(`/browse/${task.key}`);
                  }}
                >
                  {task.key}
                </button>
                <span className="ellipsis" title={task.summary}>
                  {task.summary}
                </span>
              </span>
              {state.showDates && (
                <>
                  <span role="gridcell" className="cell-date">
                    {isPlanned ? formatShort(bar.span.start) : '–'}
                  </span>
                  <span role="gridcell" className={`cell-date${isLate ? ' over' : ''}`}>
                    {isPlanned ? formatShort(bar.span.end) : '–'}
                  </span>
                </>
              )}
              <span
                role="gridcell"
                className={`cell-days${state.pending.has(task.key) ? ' is-staged' : ''}`}
                title={isPlanned ? `${formatShort(bar.span.start)} to ${formatShort(bar.span.end)}` : 'Not scheduled'}
              >
                {days === null ? '–' : `${days}d`}
              </span>
              <span role="gridcell" className="cell-person">
                <span className={task.assigneeId ? 'avatar' : 'avatar is-empty'} title={task.assigneeName}>
                  {task.assigneeId ? initials(task.assigneeName) : ''}
                </span>
              </span>
              <span role="gridcell" className="cell-status">
                <span className={`status status-${task.statusCategory}`} title={task.statusName}>
                  {task.statusName}
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function typeClass(name: string, level: number): string {
  if (level > 0) return 'epic';
  if (level < 0) return 'subtask';
  if (/bug/i.test(name)) return 'bug';
  if (/story/i.test(name)) return 'story';
  if (/milestone/i.test(name)) return 'milestone';
  return 'task';
}
