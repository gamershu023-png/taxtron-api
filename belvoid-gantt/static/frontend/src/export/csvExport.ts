import { formatDay, type WorkCalendar } from '../engine/calendar';
import { DEP_TYPES } from '../engine/graph';
import { NO_DAY, spanOf } from '../engine/types';
import type { Row } from '../chart/layout';
import type { Schedule } from '../store/schedule';

const HEADER = [
  'Key',
  'Summary',
  'Type',
  'Parent',
  'Status',
  'Assignee',
  'Start',
  'Due',
  'Duration (work days)',
  'Progress %',
  'Estimate (hours)',
  'Slack (work days)',
  'Critical',
  'Predecessors',
  'Successors',
];

/** RFC 4180: CRLF lines, quotes doubled. */
export function toCsv(rows: readonly (readonly (string | number)[])[]): string {
  return rows.map((row) => row.map(cell).join(',')).join('\r\n') + '\r\n';
}

function cell(value: string | number): string {
  if (typeof value === 'number') return String(value);
  // A spreadsheet would run a summary like "=HYPERLINK(...)" as a formula.
  const text = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function scheduleCsv(schedule: Schedule, rows: readonly Row[], calendar: WorkCalendar): string {
  const { tasks, cpm, rollup, graph } = schedule;
  const links = (index: number, side: 'predecessors' | 'successors') => {
    const { offsets, nodes, types, lags } = graph[side];
    const parts: string[] = [];
    for (let e = offsets[index]!; e < offsets[index + 1]!; e++) {
      const lag = lags[e]!;
      parts.push(`${tasks[nodes[e]!]!.key} ${DEP_TYPES[types[e]!]}${lag === 0 ? '' : `${lag > 0 ? '+' : ''}${lag}d`}`);
    }
    return parts.join('; ');
  };
  const body = rows.map(({ index }) => {
    const task = tasks[index]!;
    const isParent = rollup.childCount[index]! > 0 && rollup.start[index] !== NO_DAY;
    const span = isParent ? { start: rollup.start[index]!, end: rollup.end[index]! } : spanOf(task);
    const slack = cpm.totalFloat[index]!;
    return [
      task.key,
      task.summary,
      task.issueType,
      task.parentKey ?? '',
      task.statusName,
      task.assigneeName,
      span ? formatDay(span.start) : '',
      span ? formatDay(span.end) : '',
      span ? calendar.duration(span.start, span.end) : '',
      Math.round(rollup.progress[index]!),
      task.estimateHours > 0 ? Math.round(task.estimateHours * 10) / 10 : '',
      slack === NO_DAY ? '' : slack,
      cpm.isCritical[index] ? 'Yes' : 'No',
      links(index, 'predecessors'),
      links(index, 'successors'),
    ];
  });
  return toCsv([HEADER, ...body]);
}

/** The byte order mark makes Excel read the file as UTF-8. */
export const csvBlob = (csv: string) => new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' });

export function download(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
