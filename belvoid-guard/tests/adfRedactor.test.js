import {
  redactAdf, redactText, createTokenFactory, formatToken, collectTokens, adfToText, randomTokenId, TOKEN_RE,
} from '../src/engine/adfRedactor';
import { createDetector } from '../src/engine/detector';
const { FIXTURES } = require('./helpers');

const detect = createDetector();
function seqTokens() {
  let n = 0;
  return () => `BV-T${String(n++).padStart(3, '0')}`;
}

const doc = (...content) => ({ type: 'doc', version: 1, content });
const p = (...content) => ({ type: 'paragraph', content });
const t = (text, marks) => (marks ? { type: 'text', text, marks } : { type: 'text', text });

test('token format and ids', () => {
  expect(formatToken('CARD', 'BV-7K2M')).toBe('[REDACTED:CARD:BV-7K2M]');
  for (let i = 0; i < 200; i += 1) expect(randomTokenId()).toMatch(/^BV-[0-9A-HJKMNP-TV-Z]{4}$/);
});

test('token factory never repeats inside one issue', () => {
  const ids = ['BV-AAAA', 'BV-AAAA', 'BV-BBBB'];
  const next = createTokenFactory(new Set(), () => ids.shift());
  expect(next()).toBe('BV-AAAA');
  expect(next()).toBe('BV-BBBB');
});

test('redactText replaces only the sensitive span', () => {
  const r = redactText(`Card ${FIXTURES.visa} please`, detect, seqTokens(), 'summary');
  expect(r.text).toBe('Card [REDACTED:CARD:BV-T000] please');
  expect(r.findings).toEqual([{ tokenId: 'BV-T000', category: 'CARD', ruleId: 'card', original: FIXTURES.visa, field: 'summary' }]);
});

test('keeps formatting marks and mentions, redacts text leaves', () => {
  const input = doc(p(
    { type: 'mention', attrs: { id: '5b10a2844c20165700ede21g', text: '@Priya Sharma' } },
    t(' email '),
    t(FIXTURES.email, [{ type: 'strong' }]),
  ));
  const { doc: out, findings, changed } = redactAdf(input, detect, seqTokens());
  expect(changed).toBe(true);
  expect(out.content[0].content[0]).toEqual(input.content[0].content[0]); // mention untouched
  expect(out.content[0].content[2]).toEqual(t('[REDACTED:EMAIL:BV-T000]', [{ type: 'strong' }]));
  expect(findings).toHaveLength(1);
});

test('walks nested tables, panels, lists and code blocks', () => {
  const input = doc(
    { type: 'table', attrs: { isNumberColumnEnabled: false, layout: 'default' }, content: [
      { type: 'tableRow', content: [
        { type: 'tableHeader', attrs: {}, content: [p(t('Field'))] },
        { type: 'tableCell', attrs: { colspan: 1 }, content: [p(t(`SSN ${FIXTURES.ssn}`))] },
      ] },
    ] },
    { type: 'panel', attrs: { panelType: 'warning' }, content: [
      { type: 'bulletList', content: [{ type: 'listItem', content: [p(t(FIXTURES.aws))] }] },
    ] },
    { type: 'codeBlock', attrs: { language: 'bash' }, content: [t(`export STRIPE=${FIXTURES.stripe}`)] },
  );
  const { doc: out, findings } = redactAdf(input, detect, seqTokens());
  expect(findings.map((f) => f.category)).toEqual(['GOVID', 'SECRET', 'SECRET']);
  expect(out.content[0].attrs).toEqual(input.content[0].attrs);
  expect(out.content[0].content[0].content[1].attrs).toEqual({ colspan: 1 });
  expect(out.content[0].content[0].content[1].content[0].content[0].text).toBe('SSN [REDACTED:GOVID:BV-T000]');
  expect(out.content[1].attrs).toEqual({ panelType: 'warning' });
  expect(out.content[2].content[0].text).toBe('export STRIPE=[REDACTED:SECRET:BV-T002]');
  expect(adfToText(out)).not.toContain(FIXTURES.ssn);
});

test('does not mutate its input', () => {
  const input = doc(p(t(FIXTURES.email)));
  const before = JSON.stringify(input);
  redactAdf(input, detect, seqTokens());
  expect(JSON.stringify(input)).toBe(before);
});

test('drops a link mark whose href carries PII but keeps the text', () => {
  const input = doc(p(t('Write to support', [{ type: 'link', attrs: { href: `mailto:${FIXTURES.email}` } }, { type: 'em' }])));
  const { doc: out, findings } = redactAdf(input, detect, seqTokens());
  expect(out.content[0].content[0]).toEqual(t('Write to support', [{ type: 'em' }]));
  expect(findings).toHaveLength(1);
});

test('an auto-linked email (same value in text and mailto href) gives one token', () => {
  const email = FIXTURES.email;
  const input = doc(p(t('email '), t(email, [{ type: 'link', attrs: { href: `mailto:${email}` } }]), t('.')));
  const { doc: out, findings } = redactAdf(input, detect, seqTokens());
  expect(findings).toHaveLength(1);
  expect(findings[0].category).toBe('EMAIL');
  const text = out.content[0].content.map((n) => n.text).join('');
  expect(text).toContain(`[REDACTED:EMAIL:${findings[0].tokenId}]`);
  expect(JSON.stringify(out)).not.toContain(email);
  expect(JSON.stringify(out)).not.toContain('"link"');
});

test('the same value twice in one document gets one token', () => {
  const email = FIXTURES.email;
  const input = doc(p(t(`mail ${email} or ${email}`)), p({ type: 'inlineCard', attrs: { url: `mailto:${email}` } }));
  const { doc: out, findings } = redactAdf(input, detect, seqTokens());
  expect(findings).toHaveLength(1);
  const s = JSON.stringify(out);
  expect(s).not.toContain(email);
  expect(s.split(`[REDACTED:EMAIL:${findings[0].tokenId}]`).length - 1).toBe(3);
});

test('keeps a safe link untouched', () => {
  const input = doc(p(t('docs', [{ type: 'link', attrs: { href: 'https://belvoid.com/docs' } }])));
  const { doc: out, changed } = redactAdf(input, detect, seqTokens());
  expect(changed).toBe(false);
  expect(out).toEqual(input);
});

test('smart link with a secret in its URL becomes redacted text', () => {
  const input = doc(
    p({ type: 'inlineCard', attrs: { url: `https://example.org/hook?token=${FIXTURES.github}` } }),
    { type: 'blockCard', attrs: { url: `https://example.org/x?k=${FIXTURES.stripe}` } },
  );
  const { doc: out } = redactAdf(input, detect, seqTokens());
  expect(out.content[0].content[0]).toEqual(t('https://example.org/hook?token=[REDACTED:SECRET:BV-T000]'));
  expect(out.content[1]).toEqual(p(t('https://example.org/x?k=[REDACTED:SECRET:BV-T001]')));
});

test('running twice is idempotent (tokens are not re-detected)', () => {
  const first = redactAdf(doc(p(t(`${FIXTURES.visa} ${FIXTURES.email}`))), detect, seqTokens());
  const second = redactAdf(first.doc, detect, seqTokens());
  expect(second.changed).toBe(false);
  expect(second.doc).toEqual(first.doc);
});

test('collectTokens finds tokens in ADF and strings', () => {
  const { doc: out } = redactAdf(doc(p(t(`${FIXTURES.visa} and ${FIXTURES.ssn}`))), detect, seqTokens());
  expect(collectTokens(out)).toEqual([{ category: 'CARD', tokenId: 'BV-T000' }, { category: 'GOVID', tokenId: 'BV-T001' }]);
  expect('[REDACTED:CARD:BV-7K2M]'.match(TOKEN_RE)).toHaveLength(1);
});

test('very deep documents do not overflow the stack', () => {
  let node = p(t(FIXTURES.email));
  for (let i = 0; i < 500; i += 1) node = { type: 'blockquote', content: [node] };
  const { doc: out } = redactAdf(doc(node), detect, seqTokens());
  expect(adfToText(out)).toBe('[REDACTED:EMAIL:BV-T000]');
});

test('absurdly deep documents are refused instead of half-scanned', () => {
  let node = p(t(FIXTURES.email));
  for (let i = 0; i < 3000; i += 1) node = { type: 'blockquote', content: [node] };
  expect(() => redactAdf(doc(node), detect, seqTokens())).toThrow(/too deeply/);
});
