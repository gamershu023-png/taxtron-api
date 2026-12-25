import { formatDay } from '../engine/calendar';
import type { EpochDay } from '../engine/types';
import { JiraError, jira } from './jiraClient';
import type { FieldMap } from './jiraFields';

const CONCURRENCY = 5;

export interface DateWrite {
  key: string;
  /** undefined = leave the field alone. */
  startDay?: EpochDay | null;
  endDay?: EpochDay | null;
}

export interface WriteResult {
  key: string;
  /** What went wrong and what to do about it; null on success. */
  error: string | null;
}

/** Writes dates to Jira, five issues at a time. One failure never stops the others. */
export async function writeDates(
  writes: readonly DateWrite[],
  fields: FieldMap,
  onProgress?: (done: number) => void,
): Promise<WriteResult[]> {
  const results = new Array<WriteResult>(writes.length);
  let next = 0;
  let done = 0;
  const worker = async () => {
    while (next < writes.length) {
      const i = next++;
      results[i] = { key: writes[i]!.key, error: await writeOne(writes[i]!, fields) };
      onProgress?.(++done);
    }
  };
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, writes.length) }, worker));
  return results;
}

async function writeOne({ key, startDay, endDay }: DateWrite, fields: FieldMap): Promise<string | null> {
  const values: Record<string, string | null> = {};
  const toText = (day: EpochDay | null) => (day === null ? null : formatDay(day));
  if (endDay !== undefined) values[fields.dueFieldId] = toText(endDay);
  if (startDay !== undefined) {
    if (!fields.startFieldId) return 'This site has no Start Date field. Choose one in Settings.';
    values[fields.startFieldId] = toText(startDay);
  }
  try {
    await jira('PUT', `/rest/api/3/issue/${encodeURIComponent(key)}`, { fields: values });
    return null;
  } catch (error) {
    return explain(error, fields);
  }
}

function explain(error: unknown, fields: FieldMap): string {
  if (!(error instanceof JiraError)) return error instanceof Error ? error.message : String(error);
  if (error.status === 400) {
    const names = [
      ...(fields.startFieldId && error.fieldErrors[fields.startFieldId] ? ['Start date'] : []),
      ...(error.fieldErrors[fields.dueFieldId] ? ['Due date'] : []),
    ];
    if (names.length > 0 && /screen|cannot be set/i.test(error.message)) {
      return `${names.join(' and ')} cannot be edited on this issue. Ask a Jira admin to add the field to the project's edit screen.`;
    }
    return error.message;
  }
  if (error.status === 401 || error.status === 403) return 'You do not have permission to edit this issue.';
  if (error.status === 404) return 'The issue was deleted, or you can no longer see it.';
  if (error.status === 429) return 'Jira is limiting requests. Wait a minute and apply again.';
  return error.message;
}
