import { useEffect, useState } from 'react';
import type { SiteConfig } from '../../../../src/types';
import { isDateField } from '../api/jiraFields';
import { isJiraAdmin } from '../api/jiraSources';
import { formatShort } from '../chart/layout';
import { formatDay, parseDay } from '../engine/calendar';
import { store, type GanttState } from '../store/ganttStore';
import { Dialog } from './Dialog';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function SettingsModal({ state, onClose }: { state: GanttState; onClose: () => void }) {
  const [config, setConfig] = useState<SiteConfig>(state.config!);
  const [holidays, setHolidays] = useState(() => state.config!.holidays.map(formatDay).join('\n'));
  const [baselineName, setBaselineName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setSaving] = useState(false);
  // Until Jira has answered, nothing is offered that may be refused later.
  const [isAdmin, setAdmin] = useState<boolean | null>(null);
  useEffect(() => {
    isJiraAdmin().then(setAdmin, () => setAdmin(false));
  }, []);
  const dateFields = state.fields.filter(isDateField);
  const change = (patch: Partial<SiteConfig>) => setConfig({ ...config, ...patch });

  const save = async () => {
    const lines = holidays.split(/[\s,;]+/).filter((line) => line !== '');
    const days = lines.map(parseDay);
    const bad = lines.find((line, i) => days[i] === null || !/^\d{4}-\d{2}-\d{2}$/.test(line));
    if (bad !== undefined) return setError(`“${bad}” is not a date. Write holidays as 2026-12-25.`);
    if (!(config.hoursPerDay > 0 && config.hoursPerDay <= 24)) return setError('Hours per day must be between 1 and 24.');
    setSaving(true);
    const isSaved = await store.saveConfig({ ...config, holidays: days as number[] });
    setSaving(false);
    if (isSaved) onClose();
    else setError('The settings were not saved. Try again.');
  };

  return (
    <Dialog
      title="Settings"
      wide
      onClose={onClose}
      footer={
        <>
          <button type="button" onClick={onClose}>
            {isAdmin === false ? 'Close' : 'Cancel'}
          </button>
          {isAdmin !== false && (
            <button type="button" className="primary" disabled={isSaving || isAdmin === null} onClick={() => void save()}>
              Save settings
            </button>
          )}
        </>
      }
    >
      {error && <p role="alert">{error}</p>}
      <fieldset className="plain" disabled={!isAdmin}>
        <h3>Jira fields</h3>
        <p className="muted small">
          These settings apply to everyone on this site.{isAdmin === false && ' Only a Jira admin can change them.'}
        </p>
        <div className="form-grid">
          <label>
            Start date
            <select value={config.startFieldId ?? ''} onChange={(event) => change({ startFieldId: event.target.value || null })}>
              <option value="">Detect automatically</option>
              {dateFields.map((field) => (
                <option key={field.id} value={field.id}>
                  {field.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Due date
            <select value={config.dueFieldId} onChange={(event) => change({ dueFieldId: event.target.value })}>
              {!dateFields.some((field) => field.id === 'duedate') && <option value="duedate">Due date</option>}
              {dateFields.map((field) => (
                <option key={field.id} value={field.id}>
                  {field.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Dependency link
            <select value={config.linkTypeName ?? ''} onChange={(event) => change({ linkTypeName: event.target.value || null })}>
              <option value="">Detect automatically</option>
              {state.linkTypes.map((type) => (
                <option key={type.id} value={type.name}>
                  {type.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Hours per day
            <input
              type="number"
              min={1}
              max={24}
              step={0.5}
              value={config.hoursPerDay}
              onChange={(event) => change({ hoursPerDay: event.target.valueAsNumber || 0 })}
            />
          </label>
        </div>
      </fieldset>
      <fieldset className="plain" disabled={!isAdmin}>
        <h3>Working days</h3>
        <div className="row">
          {DAYS.map((day, i) => (
            <label key={day} className="check">
              <input
                type="checkbox"
                checked={config.workingDays[i]}
                onChange={(event) => change({ workingDays: config.workingDays.with(i, event.target.checked) })}
              />
              {day}
            </label>
          ))}
        </div>
        {!config.workingDays.includes(true) && <p className="muted small">With no working day, Monday to Friday is used.</p>}
        <label className="stack">
          Holidays, one date per line
          <textarea rows={4} value={holidays} placeholder="2026-12-25" onChange={(event) => setHolidays(event.target.value)} />
        </label>
      </fieldset>
      <section>
        <h3>Baselines{state.source ? ` of ${state.source.label}` : ''}</h3>
        <p className="muted small">A baseline keeps the dates that are in Jira now, so you can see later what slipped. Up to 10 per view.</p>
        <ul className="links">
          {state.baselines.map((baseline) => (
            <li key={baseline.id}>
              <span>
                {baseline.name}{' '}
                <span className="muted">
                  {baseline.count} issues, {formatShort(Math.floor(baseline.createdAt / 86_400_000))}
                </span>
              </span>
              <button type="button" className="subtle" aria-label={`Delete baseline ${baseline.name}`} onClick={() => void store.deleteBaseline(baseline.id)}>
                ✕
              </button>
            </li>
          ))}
        </ul>
        <form
          className="row"
          onSubmit={(event) => {
            event.preventDefault();
            if (baselineName.trim() === '') return;
            void store.saveBaseline(baselineName.trim());
            setBaselineName('');
          }}
        >
          <input
            value={baselineName}
            maxLength={100}
            placeholder="Baseline name"
            aria-label="Baseline name"
            onChange={(event) => setBaselineName(event.target.value)}
          />
          <button type="submit" disabled={state.tasks.length === 0 || baselineName.trim() === ''}>
            Save baseline
          </button>
        </form>
      </section>
    </Dialog>
  );
}
