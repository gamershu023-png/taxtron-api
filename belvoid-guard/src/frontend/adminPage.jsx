import React, { useEffect, useState, useCallback } from 'react';
import ForgeReconciler, {
  Box, Button, ButtonGroup, DynamicTable, Heading, Inline, Label, Lozenge, RadioGroup, SectionMessage, Spinner, Stack,
  Tab, TabList, TabPanel, Tabs, Text, TextArea, Textfield, Toggle, Code, User, UserPicker,
} from '@forge/react';
import { invoke } from '@forge/bridge';
import { parseProjectAllowlists, formatProjectAllowlists } from './projectAllowlist';
import { actorKind } from './actor';

function Actor({ actor }) {
  const kind = actorKind(actor);
  if (kind === 'app') return 'Belvoid Guard';
  if (kind === 'user') return <User accountId={actor} />;
  return actor;
}

const CATEGORY_LABELS = {
  CARD: 'Payment cards (Luhn + issuer check)',
  SECRET: 'Cloud and API secrets (45+ formats: AWS, Azure, GCP, Stripe, GitHub, GitLab, Slack, OpenAI, Anthropic, JWT, private keys, webhook URLs, passwords in URLs)',
  GOVID: 'Government and bank IDs with check digits (US SSN/ITIN, UK NI, Canada SIN, Brazil CPF, Spain DNI/NIE, Singapore NRIC, Australia TFN, IBAN, India PAN, Aadhaar)',
  EMAIL: 'Email addresses',
  PHONE: 'Phone numbers (+country format, or labelled "Phone:", "Mobile:", "Tel")',
  CUSTOM: 'Your custom rules',
};
const TIER_LABEL = { advanced: 'Advanced', standard: 'Standard', unlicensed: 'No active license' };

async function call(name, payload) {
  const r = await invoke(name, payload);
  if (!r || !r.ok) throw new Error((r && r.error) || 'Request failed');
  return r.data;
}

const lines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean);

function ErrorBox({ error }) {
  if (!error) return null;
  return <SectionMessage appearance="error" title="That did not work"><Text>{error}</Text></SectionMessage>;
}

function SavedBox({ saved }) {
  if (!saved) return null;
  return <SectionMessage appearance="success"><Text>{saved}</Text></SectionMessage>;
}

// ---------------- Overview ----------------
function GettingStarted({ mode }) {
  return (
    <SectionMessage appearance="discovery" title="Getting started (about 5 minutes)">
      <Text>1. Open "Detection rules and allowlist" and paste a sample ticket into "Try it" to see what would be redacted.</Text>
      <Text>2. Add your own company email domain and any internal IDs that must stay readable to the allowlist.</Text>
      <Text>{`3. Optional: turn on Monitor mode for a few days. Belvoid Guard then logs what it would redact without changing any issue.${mode === 'monitor' ? ' (Monitor mode is on now.)' : ''}`}</Text>
      <Text>4. Choose which projects to protect, then save. New and edited issues and comments are redacted within seconds.</Text>
      <Text>5. Advanced: add a retention policy so old tickets are cleaned up every day.</Text>
    </SectionMessage>
  );
}

function Overview({ overview, mode }) {
  if (!overview) return <Spinner />;
  const { tier, stats, recent, policies, customRules } = overview;
  const redacted = Object.entries(stats.redacted || {});
  const monitored = Object.entries(stats.monitored || {});
  const fresh = !redacted.length && !monitored.length && !(recent || []).some((e) => e.type !== 'config-change');
  return (
    <Stack space="space.200">
      <Inline space="space.100" alignBlock="center">
        <Text>Edition:</Text>
        <Lozenge appearance={tier === 'advanced' ? 'success' : tier === 'standard' ? 'inprogress' : 'removed'}>{TIER_LABEL[tier]}</Lozenge>
        <Text>Mode:</Text>
        {mode === 'monitor' ? <Lozenge appearance="moved">Monitor only</Lozenge> : <Lozenge appearance="success">Redacting</Lozenge>}
      </Inline>
      {fresh && <GettingStarted mode={mode} />}
      {mode === 'monitor' && (
        <SectionMessage appearance="warning" title="Monitor mode is on">
          <Text>Sensitive data is detected and logged but NOT removed from issues. Switch to redact mode on the Detection rules tab when you are happy with the results.</Text>
        </SectionMessage>
      )}
      {tier === 'unlicensed' && (
        <SectionMessage appearance="warning" title="Belvoid Guard is paused">
          <Text>This site has no active license, so new issues and comments are not being scanned.</Text>
        </SectionMessage>
      )}
      <SectionMessage appearance="information" title="Zero egress">
        <Text>All scanning, encryption and logging run inside Atlassian Forge. Belvoid Guard has no external servers and no outbound network access.</Text>
      </SectionMessage>
      <DynamicTable
        caption="Totals since install"
        head={{ cells: [{ key: 'what', content: 'What' }, { key: 'n', content: 'Count' }] }}
        rows={[
          ...redacted.map(([c, n]) => ({ key: c, cells: [{ key: 'what', content: `Redacted: ${c}` }, { key: 'n', content: String(n) }] })),
          ...monitored.map(([c, n]) => ({ key: `m-${c}`, cells: [{ key: 'what', content: `Found in monitor mode: ${c}` }, { key: 'n', content: String(n) }] })),
          { key: 'flag', cells: [{ key: 'what', content: 'Attachments flagged' }, { key: 'n', content: String(stats.flaggedAttachments || 0) }] },
          { key: 'purged', cells: [{ key: 'what', content: 'Issues purged by retention' }, { key: 'n', content: String(stats.purgedIssues || 0) }] },
          { key: 'reveals', cells: [{ key: 'what', content: 'Audited reveals' }, { key: 'n', content: String(stats.reveals || 0) }] },
          { key: 'rules', cells: [{ key: 'what', content: 'Custom rules / retention policies' }, { key: 'n', content: `${customRules} / ${policies}` }] },
        ]}
      />
      <Heading size="small">Latest activity</Heading>
      <AuditTable entries={recent} />
    </Stack>
  );
}

// ---------------- Detection rules ----------------
function DetectionRules({ config, onSave }) {
  const [categories, setCategories] = useState(config.categories);
  const [fields, setFields] = useState(config.fields);
  const [vaultEnabled, setVaultEnabled] = useState(config.vaultEnabled);
  const [revealers, setRevealers] = useState(config.revealAccountIds || []);
  const [allowValues, setAllowValues] = useState(config.allowlist.values.join('\n'));
  const [allowDomains, setAllowDomains] = useState(config.allowlist.emailDomains.join('\n'));
  const [mode, setMode] = useState(config.mode || 'redact');
  const [scope, setScope] = useState((config.projects && config.projects.mode) || 'all');
  const [scopeKeys, setScopeKeys] = useState(((config.projects && config.projects.keys) || []).join(', '));
  const [projectAllow, setProjectAllow] = useState(formatProjectAllowlists(config.projectAllowlists));
  const [rules, setRules] = useState(config.customRules);
  const [draft, setDraft] = useState({ name: '', pattern: '', flags: '', sample: '' });
  const [test, setTest] = useState(null);
  const [preview, setPreview] = useState({ text: '', projectKey: '', result: null });
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(null);

  const testRule = async () => {
    setError(null);
    try { setTest(await call('testRule', draft)); } catch (e) { setError(e.message); }
  };
  const addRule = () => {
    if (!test || !test.valid) return;
    setRules([...rules, { name: draft.name || `Rule ${rules.length + 1}`, pattern: draft.pattern, flags: draft.flags, enabled: true }]);
    setDraft({ name: '', pattern: '', flags: '', sample: '' });
    setTest(null);
  };
  const save = async () => {
    setError(null); setSaved(null);
    try {
      await onSave({
        mode,
        categories,
        fields,
        vaultEnabled,
        revealAccountIds: revealers,
        projects: { mode: scope, keys: scopeKeys.split(/[\s,]+/).filter(Boolean) },
        allowlist: { values: lines(allowValues), emailDomains: lines(allowDomains) },
        projectAllowlists: parseProjectAllowlists(projectAllow),
        customRules: rules,
      });
      setSaved('Detection settings saved.');
    } catch (e) { setError(e.message); }
  };
  const runPreview = async () => {
    setError(null);
    try { setPreview({ ...preview, result: await call('previewText', { text: preview.text, projectKey: preview.projectKey }) }); } catch (e) { setError(e.message); }
  };

  return (
    <Stack space="space.200">
      <Heading size="small">Mode</Heading>
      <Inline space="space.100" alignBlock="center">
        <Toggle id="mode-monitor" isChecked={mode === 'monitor'} onChange={() => setMode(mode === 'monitor' ? 'redact' : 'monitor')} />
        <Label labelFor="mode-monitor">Monitor mode: detect and log only, never change issues (good for the first days)</Label>
      </Inline>

      <Heading size="small">Projects</Heading>
      <RadioGroup
        name="scope"
        value={scope}
        onChange={(e) => setScope(e.target.value)}
        options={[
          { label: 'All projects', value: 'all' },
          { label: 'Only these projects', value: 'include' },
          { label: 'All projects except these', value: 'exclude' },
        ]}
      />
      {scope !== 'all' && (
        <Stack space="space.050">
          <Label labelFor="scope-keys">Project keys, separated by commas (e.g. SUP, HR)</Label>
          <Textfield id="scope-keys" value={scopeKeys} onChange={(e) => setScopeKeys(e.target.value)} />
        </Stack>
      )}

      <Heading size="small">What to detect</Heading>
      {Object.keys(CATEGORY_LABELS).map((c) => (
        <Inline key={c} space="space.100" alignBlock="center">
          <Toggle id={`cat-${c}`} isChecked={!!categories[c]} onChange={() => setCategories({ ...categories, [c]: !categories[c] })} />
          <Label labelFor={`cat-${c}`}>{CATEGORY_LABELS[c]}</Label>
        </Inline>
      ))}
      <Heading size="small">Where to look</Heading>
      {[['summary', 'Issue summary'], ['description', 'Issue description'], ['comments', 'Comments'], ['attachments', 'Text attachments up to 1 MB (flagged, not edited)']].map(([f, label]) => (
        <Inline key={f} space="space.100" alignBlock="center">
          <Toggle id={`field-${f}`} isChecked={!!fields[f]} onChange={() => setFields({ ...fields, [f]: !fields[f] })} />
          <Label labelFor={`field-${f}`}>{label}</Label>
        </Inline>
      ))}
      <Inline space="space.100" alignBlock="center">
        <Toggle id="vault" isChecked={vaultEnabled} onChange={() => setVaultEnabled(!vaultEnabled)} />
        <Label labelFor="vault">Keep encrypted originals for audited reveal (Advanced)</Label>
      </Inline>
      <UserPicker
        isMulti
        name="revealers"
        label="Who else can reveal originals (Jira administrators always can)"
        description="Only the Atlassian account id is stored. Every reveal is written to the audit log."
        defaultValue={revealers}
        onChange={(v) => setRevealers((Array.isArray(v) ? v : v ? [v] : []).map((u) => u.id).filter(Boolean))}
      />

      <Heading size="small">Allowlist</Heading>
      <Label labelFor="allow-values">Exact values never to redact (one per line)</Label>
      <TextArea id="allow-values" value={allowValues} onChange={(e) => setAllowValues(e.target.value)} />
      <Label labelFor="allow-domains">Email domains never to redact, e.g. yourcompany.com (one per line)</Label>
      <TextArea id="allow-domains" value={allowDomains} onChange={(e) => setAllowDomains(e.target.value)} />
      <Label labelFor="allow-projects">Per-project allowlist, one per line as PROJECT: value or PROJECT: @domain.com (e.g. SUP: @partner.org)</Label>
      <TextArea id="allow-projects" isMonospaced value={projectAllow} onChange={(e) => setProjectAllow(e.target.value)} />

      <Heading size="small">Custom rules</Heading>
      <DynamicTable
        head={{ cells: [{ key: 'n', content: 'Name' }, { key: 'p', content: 'Pattern' }, { key: 'on', content: 'On' }, { key: 'x', content: '' }] }}
        rows={rules.map((r, i) => ({
          key: `${i}`,
          cells: [
            { key: 'n', content: r.name },
            { key: 'p', content: <Code>{`/${r.pattern}/${r.flags || ''}`}</Code> },
            { key: 'on', content: <Toggle isChecked={r.enabled !== false} onChange={() => setRules(rules.map((x, j) => (j === i ? { ...x, enabled: x.enabled === false } : x)))} /> },
            { key: 'x', content: <Button appearance="subtle" onClick={() => setRules(rules.filter((_, j) => j !== i))}>Remove</Button> },
          ],
        }))}
        emptyView="No custom rules yet."
      />
      <Box>
        <Stack space="space.100">
          <Label labelFor="rule-name">Rule name</Label>
          <Textfield id="rule-name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
          <Label labelFor="rule-pattern">Regular expression (max 120 characters, no nested repeats, at most one * or +)</Label>
          <Textfield id="rule-pattern" isMonospaced value={draft.pattern} placeholder="EMP-\d{6}" onChange={(e) => { setDraft({ ...draft, pattern: e.target.value }); setTest(null); }} />
          <Label labelFor="rule-flags">Flags (i, m, s, u)</Label>
          <Textfield id="rule-flags" value={draft.flags} onChange={(e) => { setDraft({ ...draft, flags: e.target.value }); setTest(null); }} />
          <Label labelFor="rule-sample">Sample text to test</Label>
          <TextArea id="rule-sample" value={draft.sample} onChange={(e) => setDraft({ ...draft, sample: e.target.value })} />
          <ButtonGroup>
            <Button onClick={testRule}>Test rule</Button>
            <Button appearance="primary" isDisabled={!test || !test.valid} onClick={addRule}>Add rule</Button>
          </ButtonGroup>
          {test && !test.valid && <SectionMessage appearance="warning"><Text>{test.error}</Text></SectionMessage>}
          {test && test.valid && <SectionMessage appearance="success" title={`${test.matches} match(es)`}><Text>{test.preview || '(no sample text)'}</Text></SectionMessage>}
        </Stack>
      </Box>

      <ErrorBox error={error} />
      <SavedBox saved={saved} />
      <Button appearance="primary" onClick={save}>Save detection settings</Button>

      <Heading size="small">Try it</Heading>
      <Text>Paste text to see what the saved settings would redact. Nothing is stored.</Text>
      <TextArea value={preview.text} onChange={(e) => setPreview({ ...preview, text: e.target.value, result: null })} />
      <Label labelFor="preview-project">Project key (optional, applies that project's allowlist)</Label>
      <Textfield id="preview-project" value={preview.projectKey} onChange={(e) => setPreview({ ...preview, projectKey: e.target.value, result: null })} />
      <Button onClick={runPreview}>Preview redaction</Button>
      {preview.result && <SectionMessage appearance="information" title={`${preview.result.found.length} finding(s)`}><Text>{preview.result.preview}</Text></SectionMessage>}
    </Stack>
  );
}

// ---------------- Retention ----------------
function Retention({ config, tier, onSave }) {
  const [policies, setPolicies] = useState(config.retentionPolicies);
  const [draft, setDraft] = useState({ name: '', jql: 'statusCategory = Done AND resolved <= -90d', scrubSummary: true, scrubDescription: true, scrubComments: true, deleteAttachments: false });
  const [check, setCheck] = useState(null);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(null);

  if (tier !== 'advanced') {
    return (
      <SectionMessage appearance="discovery" title="Retention policies are part of the Advanced edition">
        <Text>Advanced runs your JQL retention policies every day, permanently redacts old tickets, removes expired attachments and records a SHA-256 certificate for each one.</Text>
      </SectionMessage>
    );
  }

  const checkJql = async () => {
    setError(null);
    try { setCheck(await call('validateJql', { jql: draft.jql })); } catch (e) { setError(e.message); setCheck(null); }
  };
  const add = () => {
    setPolicies([...policies, { ...draft, enabled: true }]);
    setCheck(null);
  };
  const save = async () => {
    setError(null); setSaved(null);
    try { await onSave({ retentionPolicies: policies }); setSaved('Retention policies saved. They run once a day.'); } catch (e) { setError(e.message); }
  };
  const flag = (k, label) => (
    <Inline space="space.100" alignBlock="center">
      <Toggle id={`pol-${k}`} isChecked={!!draft[k]} onChange={() => setDraft({ ...draft, [k]: !draft[k] })} />
      <Label labelFor={`pol-${k}`}>{label}</Label>
    </Inline>
  );

  return (
    <Stack space="space.200">
      <SectionMessage appearance="warning" title="Retention is permanent">
        <Text>Matching issues are redacted without a vault copy, existing vaulted originals are destroyed, and each issue gets the belvoid-purged label. Jira keeps its own field history, which apps cannot delete.</Text>
      </SectionMessage>
      <DynamicTable
        head={{ cells: [{ key: 'n', content: 'Name' }, { key: 'q', content: 'JQL' }, { key: 'on', content: 'On' }, { key: 'x', content: '' }] }}
        rows={policies.map((p, i) => ({
          key: `${i}`,
          cells: [
            { key: 'n', content: p.name },
            { key: 'q', content: <Code>{p.jql}</Code> },
            { key: 'on', content: <Toggle isChecked={p.enabled !== false} onChange={() => setPolicies(policies.map((x, j) => (j === i ? { ...x, enabled: x.enabled === false } : x)))} /> },
            { key: 'x', content: <Button appearance="subtle" onClick={() => setPolicies(policies.filter((_, j) => j !== i))}>Remove</Button> },
          ],
        }))}
        emptyView="No retention policies yet."
      />
      <Heading size="small">New policy</Heading>
      <Label labelFor="pol-name">Name</Label>
      <Textfield id="pol-name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
      <Label labelFor="pol-jql">JQL (example: project = SUP AND statusCategory = Done AND resolved &lt;= -90d)</Label>
      <TextArea id="pol-jql" isMonospaced value={draft.jql} onChange={(e) => { setDraft({ ...draft, jql: e.target.value }); setCheck(null); }} />
      {flag('scrubSummary', 'Redact summary')}
      {flag('scrubDescription', 'Redact description')}
      {flag('scrubComments', 'Redact comments')}
      {flag('deleteAttachments', 'Delete all attachments')}
      <ButtonGroup>
        <Button onClick={checkJql}>Check JQL</Button>
        <Button appearance="primary" isDisabled={!check || !check.valid} onClick={add}>Add policy</Button>
      </ButtonGroup>
      {check && !check.valid && <SectionMessage appearance="warning" title="JQL has errors"><Text>{check.errors.join(' ')}</Text></SectionMessage>}
      {check && check.valid && <SectionMessage appearance="success"><Text>{check.approximateCount === null ? 'JQL is valid.' : `JQL is valid. About ${check.approximateCount} issue(s) match today.`}</Text></SectionMessage>}
      <ErrorBox error={error} />
      <SavedBox saved={saved} />
      <Button appearance="primary" onClick={save}>Save retention policies</Button>
    </Stack>
  );
}

// ---------------- Audit log ----------------
function AuditTable({ entries }) {
  return (
    <DynamicTable
      head={{ cells: ['When (UTC)', 'Type', 'Actor', 'Issue', 'Details'].map((c) => ({ key: c, content: c })) }}
      rows={(entries || []).map((e, i) => ({
        key: `${e.at}-${i}`,
        cells: [
          { key: 'When (UTC)', content: e.at.replace('T', ' ').slice(0, 19) },
          { key: 'Type', content: e.type },
          { key: 'Actor', content: <Actor actor={e.actor} /> },
          { key: 'Issue', content: e.issueKey || '' },
          { key: 'Details', content: [e.tokenId, e.counts ? JSON.stringify(e.counts) : null, e.detail, e.certificateSha256 ? `cert ${e.certificateSha256.slice(0, 12)}...` : null].filter(Boolean).join(' · ') },
        ],
      }))}
      emptyView="Nothing logged yet."
    />
  );
}

function AuditLog({ tier }) {
  const [entries, setEntries] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [csv, setCsv] = useState(null);
  const [error, setError] = useState(null);

  const load = useCallback(async (from) => {
    setLoading(true);
    try {
      const page = await call('listAudit', { cursor: from });
      setEntries((prev) => (from ? [...prev, ...page.entries] : page.entries));
      setCursor(page.nextCursor);
    } catch (e) { setError(e.message); }
    setLoading(false);
  }, []);
  useEffect(() => { load(null); }, [load]);

  const exportCsv = async () => {
    setError(null);
    try { setCsv(await call('exportAuditCsv')); } catch (e) { setError(e.message); }
  };

  return (
    <Stack space="space.200">
      <Text>{tier === 'advanced' ? 'Entries are kept until the app is uninstalled.' : 'Standard keeps 30 days of audit history.'} Every entry is signed with a key kept in Forge secret storage, so an edited entry shows up as MODIFIED in the export.</Text>
      <ButtonGroup>
        <Button onClick={() => load(null)}>Refresh</Button>
        <Button appearance="primary" onClick={exportCsv}>Export CSV</Button>
      </ButtonGroup>
      <ErrorBox error={error} />
      {csv && (
        <Stack space="space.100">
          <Text>{`${csv.rows} row(s)${csv.truncated ? ' (first 5,000 only)' : ''}. Select all, copy and save as a .csv file.`}</Text>
          <TextArea isReadOnly isMonospaced value={csv.csv} />
        </Stack>
      )}
      <AuditTable entries={entries} />
      {loading && <Spinner />}
      {cursor && !loading && <Button onClick={() => load(cursor)}>Load more</Button>}
    </Stack>
  );
}

// ---------------- App ----------------
function App() {
  const [overview, setOverview] = useState(null);
  const [config, setConfig] = useState(null);
  const [tier, setTier] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const [o, c] = await Promise.all([call('getOverview'), call('getConfig')]);
        setOverview(o); setConfig(c.config); setTier(c.tier);
      } catch (e) { setError(e.message); }
    })();
  }, []);

  const save = async (patch) => {
    const r = await call('saveConfig', { config: patch });
    setConfig(r.config);
    setOverview(await call('getOverview'));
  };

  if (error) return <ErrorBox error={error} />;
  if (!config) return <Spinner label="Loading Belvoid Guard" />;

  return (
    <Stack space="space.200">
      <Heading size="large">Belvoid Guard</Heading>
      <Text>Zero-egress PII and secret redaction, encrypted vault and data retention for Jira.</Text>
      <Tabs id="belvoid-admin-tabs">
        <TabList>
          <Tab>Overview</Tab>
          <Tab>Detection rules and allowlist</Tab>
          <Tab>Retention policies</Tab>
          <Tab>Audit log</Tab>
        </TabList>
        <TabPanel><Box padding="space.200"><Overview overview={overview} mode={config.mode} /></Box></TabPanel>
        <TabPanel><Box padding="space.200"><DetectionRules config={config} onSave={save} /></Box></TabPanel>
        <TabPanel><Box padding="space.200"><Retention config={config} tier={tier} onSave={save} /></Box></TabPanel>
        <TabPanel><Box padding="space.200"><AuditLog tier={tier} /></Box></TabPanel>
      </Tabs>
    </Stack>
  );
}

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
