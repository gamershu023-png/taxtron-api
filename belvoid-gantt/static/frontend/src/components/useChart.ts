import { useMemo } from 'react';
import type { ChartModel } from '../chart/draw';
import { buildRows, buildScale, type Row, type TimeScale } from '../chart/layout';
import { LIGHT_THEME } from '../chart/theme';
import { today } from '../engine/calendar';
import { store, type GanttState } from '../store/ganttStore';
import type { Dates, Schedule } from '../store/schedule';

export interface Chart {
  schedule: Schedule;
  rows: Row[];
  scale: TimeScale;
  today: number;
  /** Original dates of every staged task. */
  staged: ReadonlyMap<string, Dates>;
}

export function useChart(state: GanttState, viewportWidth: number): Chart {
  const schedule = store.schedule();
  const day = today();
  const { tasks, collapsed, search, zoom, preview } = state;
  const pending = preview ?? state.pending;
  // The tree and the time axis follow the live dates, so nothing jumps under the pointer while dragging.
  const rows = useMemo(
    () => buildRows(tasks, new Map(tasks.map((task, i) => [task.key, i])), collapsed, search),
    [tasks, collapsed, search],
  );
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
  return { schedule, rows, scale, today: day, staged };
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
    baseline: state.showBaseline ? (state.activeBaseline?.dates ?? null) : null,
    staged: chart.staged,
  };
}
