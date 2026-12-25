import { jira } from './jiraClient';

export interface JiraField {
  id: string;
  name: string;
  schema?: { type?: string; custom?: string };
}

export interface FieldMap {
  /** null: this site has no usable Start Date field. */
  startFieldId: string | null;
  dueFieldId: string;
  sprintFieldId: string | null;
}

const JPO_START = 'com.atlassian.jpo:jpo-custom-field-baseline-start';
const SPRINT = 'com.pyxis.greenhopper.jira:gh-sprint';

export const isDateField = (field: JiraField) => field.schema?.type === 'date';

export function loadFields(): Promise<JiraField[]> {
  return jira<JiraField[]>('GET', '/rest/api/3/field');
}

/** Settings win while the chosen field still exists; otherwise the best match on this site. */
export function mapFields(
  fields: readonly JiraField[],
  config: { startFieldId: string | null; dueFieldId: string },
): FieldMap {
  const dates = fields.filter(isDateField);
  const exists = (id: string | null) => dates.some((field) => field.id === id);
  const detected =
    dates.find((field) => field.schema?.custom === JPO_START) ??
    dates.find((field) => /^start\s*date$/i.test(field.name.trim())) ??
    dates.find((field) => /start/i.test(field.name));
  return {
    startFieldId: exists(config.startFieldId) ? config.startFieldId : (detected?.id ?? null),
    dueFieldId: exists(config.dueFieldId) ? config.dueFieldId : 'duedate',
    sprintFieldId: fields.find((field) => field.schema?.custom === SPRINT)?.id ?? null,
  };
}
