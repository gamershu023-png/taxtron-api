import { useMemo } from 'react';
import { barColors, type BarColors } from '../chart/colors';
import type { ChartModel } from '../chart/draw';
import { buildRows, buildScale, type Row, type TimeScale } from '../chart/layout';
import { LIGHT_THEME } from '../chart/theme';
import { today } from '../engine/calendar';
import { UNASSIGNED, store, type GanttState } from '../store/ganttStore';
import { matchesQuick } from '../store/insights';
import type { Dates, Schedule } from '../store/schedule';

export interface Chart {
  schedule: Schedule;
  rows: Row[];
  scale: TimeScale;
  colors: BarColors;
  today: number;
  /** Original dates of every staged task. */
  staged: ReadonlyMap<string, Dates>;
}

export function useChart(state: GanttState, viewportWidth: number): Chart {
  const schedule = store.schedule();
  const day = today();
  const { tasks, collapsed, search, zoom, preview, quickFilter, person, colorBy } = state;
  const pending = preview ?? state.pending;
  // The tree and the time axis follow the live dates, so nothing jumps under the pointer while dragging.
  const rows = useMemo(() => {
    const isFiltered = quickFilter !== null || person !== null;
    const filter = (i: number) => {
      const task = tasks[i]!;
      if (person !== null && (task.assigneeId ?? UNASSIGNED) !== person) return false;
      // What the user is changing stays in sight, even when the change makes it leave the filter.
      return quickFilter === null || state.pending.has(task.key) || matchesQuick(schedule, i, quickFilter, day);
    };
    return buildRows(tasks, schedule.graph.indexOf, collapsed, search, isFiltered ? filter : null);
  }, [tasks, state.edges, state.pending, state.config, collapsed, search, quickFilter, person, day]);
  const colors = useMemo(() => barColors(tasks, colorBy), [tasks, colorBy]);
  const committed = useMemo(
    () =>
      tasks.map((task) => {
        const change = state.pending.get(task.key);
        return change ? { ...task, startDay: change.newStartDay, endDay: change.newEndDay } : task;
      }),
    [tasks, state.pending],
  );
  const scale = useMemo(() => buildScale(committed, day, zoom, viewportWidth), [committed, day, zoom, viewportWidth]);
  const staged = useMemo(
    () =>
      new Map(
        [...pending.values()].map((change) => [change.issueKey, { startDay: change.oldStartDay, endDay: change.oldEndDay }]),
      ),
    [pending],
  );
  return { schedule, rows, scale, colors, today: day, staged };
}

/** The chart as it goes to paper. */
export function exportModel(state: GanttState, chart: Chart): ChartModel {
  return {
    schedule: chart.schedule,
    rows: chart.rows,
    scale: chart.scale,
    calendar: store.calendar(),
    today: chart.today,
    theme: LIGHT_THEME,
    showCritical: state.showCritical,
    colors: chart.colors,
    baseline: state.showBaseline ? (state.activeBaseline?.dates ?? null) : null,
    staged: chart.staged,
  };
}
