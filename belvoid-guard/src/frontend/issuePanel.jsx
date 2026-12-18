import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Button, Code, DynamicTable, Inline, Lozenge, SectionMessage, Spinner, Stack, Text, Heading,
} from '@forge/react';
import { invoke } from '@forge/bridge';

// Never sit on a spinner forever: a resolver that does not answer becomes a visible error.
const CALL_TIMEOUT_MS = 20000;
const REVEAL_VISIBLE_MS = 60000;

async function call(name, payload) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Belvoid Guard did not answer (${name}). Reload the page; if it repeats, contact bliss@belvoid.com.`)), CALL_TIMEOUT_MS);
  });
  const r = await Promise.race([invoke(name, payload), timeout]).finally(() => clearTimeout(timer));
  if (!r || !r.ok) throw new Error((r && r.error) || 'Request failed');
  return r.data;
}

function App() {
  const [status, setStatus] = useState(null);
  const [error, setError] = useState(null);
  const [revealed, setRevealed] = useState({});
  const [busy, setBusy] = useState(null);

  useEffect(() => {
    call('getIssueStatus').then(setStatus).catch((e) => setError(e.message));
  }, []);

  const hide = (tokenId) => setRevealed((prev) => {
    const next = { ...prev };
    delete next[tokenId];
    return next;
  });

  const reveal = async (tokenId) => {
    setBusy(tokenId); setError(null);
    try {
      const r = await call('reveal', { tokenId });
      setRevealed((prev) => ({ ...prev, [tokenId]: r.found ? r.value : '(original no longer stored)' }));
      // Revealed values only live in this browser tab and hide themselves after a minute.
      setTimeout(() => hide(tokenId), REVEAL_VISIBLE_MS);
    } catch (e) { setError(e.message); }
    setBusy(null);
  };

  if (error && !status) return <SectionMessage appearance="error"><Text>{error}</Text></SectionMessage>;
  if (!status) return <Spinner label="Loading privacy status" />;

  const total = Object.values(status.counts).reduce((a, b) => a + b, 0);
  const cert = status.certificate;

  return (
    <Stack space="space.150">
      <Inline space="space.100" alignBlock="center">
        {status.purgedAt
          ? <Lozenge appearance="removed">Purged by retention</Lozenge>
          : total > 0 ? <Lozenge appearance="success">{`${total} item(s) redacted`}</Lozenge> : <Lozenge>Nothing redacted</Lozenge>}
        {status.tier === 'unlicensed' && <Lozenge appearance="moved">Not licensed</Lozenge>}
      </Inline>

      {status.monitor && (
        <SectionMessage appearance="information" title="Monitor mode">
          <Text>{`Belvoid Guard found ${Object.entries(status.monitor.counts).map(([c, n]) => `${n} ${c}`).join(', ')} here but did not change anything${status.mode === 'monitor' ? ', because monitor mode is on' : ' while monitor mode was on'}.`}</Text>
        </SectionMessage>
      )}

      {status.flags.length > 0 && (
        <SectionMessage appearance="warning" title="Attachment with sensitive data">
          {status.flags.map((f) => <Text key={f.attachmentId}>{`${f.fileName}: ${Object.entries(f.counts).map(([c, n]) => `${n} ${c}`).join(', ')}. Review and remove it if needed.`}</Text>)}
        </SectionMessage>
      )}

      {cert && (
        <Stack space="space.050">
          <Heading size="xsmall">Redaction certificate</Heading>
          <Text>{`${cert.action === 'retention-purge' ? 'Retention purge' : 'Redaction'} on ${cert.at.replace('T', ' ').slice(0, 19)} UTC`}</Text>
          <Code>{`SHA-256 ${cert.sha256}`}</Code>
        </Stack>
      )}

      {status.tokens.length > 0 && (
        <DynamicTable
          head={{ cells: [{ key: 't', content: 'Token' }, { key: 'c', content: 'Type' }, { key: 'f', content: 'Where' }, { key: 'r', content: '' }] }}
          rows={status.tokens.map((t) => ({
            key: t.tokenId,
            cells: [
              { key: 't', content: <Code>{t.tokenId}</Code> },
              { key: 'c', content: t.category },
              { key: 'f', content: t.field.startsWith('comment:') ? 'Comment' : t.field },
              {
                key: 'r',
                content: revealed[t.tokenId] !== undefined
                  ? (
                    <Inline space="space.050" alignBlock="center">
                      <Code>{revealed[t.tokenId]}</Code>
                      <Button spacing="compact" appearance="subtle" onClick={() => hide(t.tokenId)}>Hide</Button>
                    </Inline>
                  )
                  : status.canReveal && t.vaulted
                    ? <Button spacing="compact" isDisabled={busy === t.tokenId} onClick={() => reveal(t.tokenId)}>Reveal original</Button>
                    : '',
              },
            ],
          }))}
        />
      )}
      {status.canReveal && <Text>Every reveal is recorded in the audit log with your name and the time. A revealed value is shown only to you, in this tab, and hides itself after one minute.</Text>}
      {error && <SectionMessage appearance="error"><Text>{error}</Text></SectionMessage>}
    </Stack>
  );
}

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
