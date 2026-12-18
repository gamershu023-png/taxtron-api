// Detection corpus: realistic ticket text that MUST be caught (true positives) and text
// that MUST NOT be touched (false positives). Every key below is generated at test time
// from a seeded generator, so no real credential (or scanner-shaped literal) is committed.
import { detect } from '../src/engine/detector';
import {
  looksRandom, itinValid, sinValid, cpfValid, tfnValid, spainIdValid, nricValid,
} from '../src/engine/patterns';

let seed = 20261218;
function rnd() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
}
const ALNUM = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const HEX = '0123456789abcdef';
const gen = (n, set = ALNUM) => Array.from({ length: n }, () => set[Math.floor(rnd() * set.length)]).join('');
const j = (...p) => p.join('');

const ALL_ON = { categories: { PHONE: true } };

// [description, text, expected category, expected redacted value (optional)]
const POSITIVES = [
  ['GitLab PAT', `token ${j('gl', 'pat-')}${gen(20)} for CI`, 'SECRET'],
  ['SendGrid key', `SENDGRID=${j('S', 'G.')}${gen(22)}.${gen(43)}`, 'SECRET'],
  ['Twilio key', `twilio ${j('S', 'K')}${gen(32, HEX)}`, 'SECRET'],
  ['npm token', `//registry.npmjs.org/:_authToken=${j('np', 'm_')}${gen(36)}`, 'SECRET'],
  ['PyPI token', `password = ${j('py', 'pi-', 'AgEIcHlwaS5vcmc')}${gen(70)}`, 'SECRET'],
  ['DigitalOcean token', `DO ${j('do', 'p_v1_')}${gen(64, HEX)}`, 'SECRET'],
  ['Shopify token', `X-Shopify-Access-Token: ${j('sh', 'pat_')}${gen(32, HEX)}`, 'SECRET'],
  ['Hugging Face token', `HF ${j('h', 'f_')}${gen(34)}`, 'SECRET'],
  ['Razorpay live key', `key_id ${j('rz', 'p_live_')}${gen(14)}`, 'SECRET'],
  ['Google OAuth secret', `client secret ${j('GOC', 'SPX-')}${gen(28)}`, 'SECRET'],
  ['Telegram bot token', `bot ${'1234567890'}:${j('A', 'A')}${gen(33)}`, 'SECRET'],
  ['Mailgun key', `mailgun ${j('ke', 'y-')}${gen(32, HEX)}`, 'SECRET'],
  ['Vault token', `VAULT_TOKEN ${j('hv', 's.')}${gen(95)}`, 'SECRET'],
  ['Doppler token', `${j('d', 'p.pt.')}${gen(43)}`, 'SECRET'],
  ['Linear key', `${j('li', 'n_api_')}${gen(40)}`, 'SECRET'],
  ['Notion token', `${j('nt', 'n_')}${gen(46)}`, 'SECRET'],
  ['Databricks token', `${j('da', 'pi')}${gen(32, HEX)}`, 'SECRET'],
  ['Grafana service account', `${j('gl', 'sa_')}${gen(32)}_${gen(8, HEX)}`, 'SECRET'],
  ['Postman key', `${j('PM', 'AK-')}${gen(24, HEX)}-${gen(34, HEX)}`, 'SECRET'],
  ['Sentry user token', `${j('sn', 'tryu_')}${gen(64, HEX)}`, 'SECRET'],
  ['Square token', `${j('EA', 'AA')}${gen(60)}`, 'SECRET'],
  ['Heroku key', `${j('HR', 'KU-')}${gen(60)}`, 'SECRET'],
  ['Supabase token', `${j('sb', 'p_')}${gen(40, HEX)}`, 'SECRET'],
  ['OpenRouter key', `${j('sk', '-or-v1-')}${gen(64, HEX)}`, 'SECRET'],
  ['Groq key', `${j('gs', 'k_')}${gen(52)}`, 'SECRET'],
  ['xAI key', `${j('xa', 'i-')}${gen(80)}`, 'SECRET'],
  ['Azure storage key', `DefaultEndpointsProtocol=https;AccountName=acme;${j('Account', 'Key=')}${gen(86)}==;EndpointSuffix=core.windows.net`, 'SECRET'],
  ['GCP private_key_id', `"private_key_id": "${gen(40, HEX)}",`, 'SECRET'],
  ['Slack webhook', `posting to ${j('hooks.sl', 'ack.com/services/')}T0${gen(8)}/B0${gen(8)}/${gen(24)}`, 'SECRET'],
  ['Discord webhook', `${j('discord', '.com/api/webhooks/')}112233445566778899/${gen(68)}`, 'SECRET'],
  ['DB URL password', 'DATABASE_URL=postgres://app:Xk29fLq7pZ@db.internal:5432/prod', 'SECRET', 'Xk29fLq7pZ'],
  ['US ITIN', 'ITIN on file: 912-70-1234', 'GOVID'],
  ['Canada SIN', 'SIN 130 692 544 for payroll', 'GOVID'],
  ['Brazil CPF', 'CPF do cliente: 529.982.247-25', 'GOVID'],
  ['Australia TFN', 'TFN: 123 456 782', 'GOVID', '123 456 782'],
  ['Spain DNI', 'DNI 12345678Z adjunto', 'GOVID'],
  ['Spain NIE', 'NIE X1234567L', 'GOVID'],
  ['Singapore NRIC', 'NRIC S9812381D verified', 'GOVID'],
  ['Labelled mobile', 'Mobile: 98765 43210', 'PHONE', '98765 43210'],
  ['Labelled UK phone', 'tel 020 7946 0958', 'PHONE', '020 7946 0958'],
];

const NEGATIVES = [
  'Deployed build 2026.12.18-rc.3 to staging at 14:05:33 IST',
  'Commit 9fceb02d0ae598e95dc970b74767f19372d61af8 fixed the regression',
  'Docker image sha256:4c3b9d0e1f2a7c6b5d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1 pulled',
  'Request id 3f8e2a4c-9b1d-4e6f-8a2c-7d5e3b1f9c0a returned 502',
  'Order #100234567 shipped, tracking 1Z999AA10123456784',
  'Invoice INV-2026-000123 total ₹12,450.00 due 31/12/2026',
  'Colors #ff6600 and #1a2b3c in the header, padding 12px 24px',
  'Version 4.2.0 requires node >= 22.3.1; see KAN-42 and SUP-1234',
  'Server 10.0.12.45:8080 and 192.168.1.1 timed out after 3000 ms',
  'ISBN 978-3-16-148410-0 is the reference edition',
  'Meeting on 2026-12-18 from 10:00 to 11:30, room 4B',
  'Set SECRET_KEY=${SECRET_KEY} in the env file, never commit it',
  'password: changeme (placeholder in the template)',
  'Token expired yesterday, please re-login',
  'Use connection string postgres://user:password@localhost/db in docs',
  'Measured 123 456 789 bytes over 987 654 321 requests',
  'Employee number 20231218 started today',
  'Our phone number is on the website',
  'The sk-learn model scored 0.93 on the test set',
  'Ticket SK1234 reopened by the customer',
  'hf_hub_download(repo_id="bert-base-uncased") works fine',
  'The keyword secret_sauce_recipe_v2 is only a variable name',
  'Price 1,299.00 USD, quantity 12, SKU A1B2C3D4',
];

describe('true positives', () => {
  test.each(POSITIVES.map(([n, t, c, v]) => [n, t, c, v || null]))('%s', (name, text, category, value) => {
    const found = detect(text, ALL_ON);
    expect(found.map((f) => f.category)).toContain(category);
    if (value) expect(found.map((f) => f.value)).toContain(value);
  });
});

describe('false positives', () => {
  test.each(NEGATIVES)('%s', (text) => {
    expect(detect(text, ALL_ON).map((f) => `${f.ruleId}:${f.value}`)).toEqual([]);
  });
});

describe('new validators', () => {
  test('check digits reject near misses', () => {
    expect(itinValid('912-70-1234')).toBe(true);
    expect(itinValid('912-93-1234')).toBe(false); // group 93 is not an ITIN range
    expect(sinValid('130 692 544')).toBe(true);
    expect(sinValid('130 692 545')).toBe(false);
    expect(sinValid('046 454 286')).toBe(false); // 0 is never issued as first digit
    expect(cpfValid('529.982.247-25')).toBe(true);
    expect(cpfValid('529.982.247-26')).toBe(false);
    expect(cpfValid('111.111.111-11')).toBe(false);
    expect(tfnValid('123 456 782')).toBe(true);
    expect(tfnValid('123 456 783')).toBe(false);
    expect(spainIdValid('12345678Z')).toBe(true);
    expect(spainIdValid('12345678A')).toBe(false);
    expect(spainIdValid('X1234567L')).toBe(true);
    expect(nricValid('S9812381D')).toBe(true);
    expect(nricValid('T1234567J')).toBe(true);
    expect(nricValid('F1234567N')).toBe(true);
    expect(nricValid('S9812381E')).toBe(false);
  });

  test('looksRandom treats hex bodies fairly', () => {
    expect(looksRandom(gen(32, HEX))).toBe(true);
    expect(looksRandom('0'.repeat(32))).toBe(false);
    expect(looksRandom('deadbeefdeadbeefdeadbeefdeadbeef')).toBe(false);
    expect(looksRandom('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa')).toBe(false);
  });
});

test('PHONE stays off by default', () => {
  expect(detect('Mobile: 98765 43210').length).toBe(0);
});

test('worst-case inputs stay fast (1 MB attachment limit)', () => {
  const inputs = ['1 '.repeat(524288), 'a'.repeat(1048576), ':'.repeat(1000000), `x://${'a:'.repeat(200000)}`];
  for (const text of inputs) {
    const t0 = Date.now();
    detect(text, ALL_ON);
    expect(Date.now() - t0).toBeLessThan(3000);
  }
});
