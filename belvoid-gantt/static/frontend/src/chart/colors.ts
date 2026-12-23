// What a bar's colour means. Jira data keeps its colour while filtering: it follows all loaded issues.
import type { GanttTask } from '../engine/types';
import type { ChartTheme } from './theme';

export type ColorBy = 'schedule' | 'status' | 'person' | 'type';

export interface LegendEntry {
  label: string;
  color: string;
}

export interface BarColors {
  /** Null: use the schedule colours (planned, critical, done). */
  colorOf: ((task: GanttTask, theme: ChartTheme) => string) | null;
  legend(theme: ChartTheme, showCritical: boolean): LegendEntry[];
}

const STATUS = [
  ['new', 'To do'],
  ['indeterminate', 'In progress'],
  ['done', 'Done'],
] as const;

export function barColors(tasks: readonly GanttTask[], colorBy: ColorBy): BarColors {
  if (colorBy === 'schedule') {
    return {
      colorOf: null,
      legend: (theme, showCritical) => [
        { label: 'Planned', color: theme.primary },
        ...(showCritical ? [{ label: 'Critical', color: theme.critical }] : []),
        { label: 'Done', color: theme.done },
      ],
    };
  }
  if (colorBy === 'status') {
    const colorOf = (category: GanttTask['statusCategory'], theme: ChartTheme) =>
      category === 'done' ? theme.done : category === 'indeterminate' ? theme.primary : theme.baseline;
    return {
      colorOf: (task, theme) => colorOf(task.statusCategory, theme),
      legend: (theme) => STATUS.map(([category, label]) => ({ label, color: colorOf(category, theme) })),
    };
  }

  const groupOf = (task: GanttTask) =>
    colorBy === 'person'
      ? { id: task.assigneeId, label: task.assigneeName }
      : { id: task.issueType, label: task.issueType };
  const groups = new Map<string, { label: string; count: number }>();
  let hasOther = false;
  for (const task of tasks) {
    const { id, label } = groupOf(task);
    if (id === null) hasOther = true;
    else {
      const group = groups.get(id);
      if (group) group.count++;
      else groups.set(id, { label, count: 1 });
    }
  }
  const sorted = [...groups].sort(([, a], [, b]) => b.count - a.count || (a.label < b.label ? -1 : 1));
  const slots = new Map(sorted.map(([id], slot) => [id, slot]));
  return {
    colorOf: (task, theme) => {
      const { id } = groupOf(task);
      return (id === null ? undefined : theme.categories[slots.get(id)!]) ?? theme.baseline;
    },
    // More groups than colours share one grey instead of repeating a colour.
    legend: (theme) => [
      ...sorted.slice(0, theme.categories.length).map(([, { label }], slot) => ({ label, color: theme.categories[slot]! })),
      ...(sorted.length > theme.categories.length
        ? [{ label: hasOther ? 'Others and unassigned' : 'Others', color: theme.baseline }]
        : hasOther
          ? [{ label: 'Unassigned', color: theme.baseline }]
          : []),
    ],
  };
}
