import {
  detect, createDetector, validateCustomPattern, resolveOverlaps, MAX_CUSTOM_PATTERN_LENGTH,
} from '../src/engine/detector';
import {
  luhnValid, cardValid, shannonEntropy, entropyThreshold, ssnValid, ibanValid, aadhaarValid, jwtValid,
} from '../src/engine/patterns';
const { FIXTURES } = require('./helpers');

const cats = (text, config) => detect(text, config).map((m) => m.category);
const values = (text, config) => detect(text, config).map((m) => m.value);

describe('validators', () => {
  test('Luhn accepts test cards and rejects off-by-one', () => {
    expect(luhnValid('4111111111111111')).toBe(true);
    expect(luhnValid('4111111111111112')).toBe(false);
    expect(luhnValid('378282246310005')).toBe(true);
  });

  test('card validator needs issuer prefix, right length and not repeated digits', () => {
    expect(cardValid('4242 4242 4242 4242')).toBe(true);
    expect(cardValid('0000000000000000')).toBe(false); // passes Luhn, repeated digits
    expect(cardValid('1234567812345670')).toBe(false); // passes Luhn, no issuer starts with 1
    expect(cardValid('42424242424242')).toBe(false); // too short for Visa
  });

  test('Shannon entropy', () => {
    expect(shannonEntropy('aaaa')).toBe(0);
    expect(shannonEntropy('abcd')).toBeCloseTo(2);
    expect(entropyThreshold(64)).toBe(4.2);
    expect(entropyThreshold(16)).toBeCloseTo(3.2);
  });

  test('SSN area/group/serial bounds', () => {
    expect(ssnValid('536-22-1234')).toBe(true);
    for (const bad of ['000-12-3456', '666-12-3456', '900-12-3456', '999-12-3456', '536-00-1234', '536-22-0000', '078-05-1120']) {
      expect(ssnValid(bad)).toBe(false);
    }
  });

  test('IBAN mod-97 and country length', () => {
    expect(ibanValid('GB82WEST12345698765432')).toBe(true);
    expect(ibanValid('DE89370400440532013000')).toBe(true);
    expect(ibanValid('GB82WEST12345698765431')).toBe(false); // checksum
    expect(ibanValid('GB82WEST1234569876543')).toBe(false); // length
    expect(ibanValid('QQ82WEST12345698765432')).toBe(false); // unknown country
  });

  test('Aadhaar Verhoeff', () => {
    expect(aadhaarValid(FIXTURES.aadhaar)).toBe(true);
    const bad = FIXTURES.aadhaar.slice(0, 11) + ((Number(FIXTURES.aadhaar[11]) + 1) % 10);
    expect(aadhaarValid(bad)).toBe(false);
  });

  test('JWT header must decode to JSON with alg', () => {
    expect(jwtValid(FIXTURES.jwt)).toBe(true);
    expect(jwtValid('eyJub3QiOiJqc29u.eyJhIjoxfQ.abcdefghij')).toBe(false);
  });
});

describe('true positives', () => {
  test.each([
    ['visa with spaces', FIXTURES.visa, 'CARD'],
    ['visa plain', FIXTURES.visaPlain, 'CARD'],
    ['amex with dashes', FIXTURES.amex, 'CARD'],
    ['mastercard', FIXTURES.mastercard, 'CARD'],
    ['aws key', FIXTURES.aws, 'SECRET'],
    ['stripe live key', FIXTURES.stripe, 'SECRET'],
    ['github token', FIXTURES.github, 'SECRET'],
    ['slack token', FIXTURES.slack, 'SECRET'],
    ['jwt', FIXTURES.jwt, 'SECRET'],
    ['ssn', FIXTURES.ssn, 'GOVID'],
    ['iban spaced', FIXTURES.iban, 'GOVID'],
    ['iban plain', FIXTURES.ibanDe, 'GOVID'],
    ['uk nino', FIXTURES.nino, 'GOVID'],
    ['india pan', FIXTURES.pan, 'GOVID'],
    ['aadhaar', FIXTURES.aadhaar, 'GOVID'],
    ['email', FIXTURES.email, 'EMAIL'],
  ])('%s', (_name, value, category) => {
    const found = detect(`Customer said: ${value}. Thanks!`);
    expect(found).toHaveLength(1);
    expect(found[0].category).toBe(category);
    expect(found[0].value).toBe(value);
  });

  test('assigned secret captures only the value', () => {
    const found = detect('config: api_key = "Zq8vN3kT7wLp2Xr9Bm4Hc6Yd"');
    expect(found).toHaveLength(1);
    expect(found[0].value).toBe('Zq8vN3kT7wLp2Xr9Bm4Hc6Yd');
  });

  test('private key block', () => {
    const pem = '-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAKCAQEA7vJ3mQ9k2LxP8tR4wZ6nB1cY5hD0sF3gH7jK9mN2pQ4rT6v\n-----END RSA PRIVATE KEY-----';
    expect(cats(pem)).toEqual(['SECRET']);
  });

  test('phone is off by default and on when enabled', () => {
    expect(cats(`call ${FIXTURES.phone}`)).toEqual([]);
    expect(cats(`call ${FIXTURES.phone}`, { categories: { PHONE: true } })).toEqual(['PHONE']);
  });

  test('several findings keep their offsets', () => {
    const text = `card ${FIXTURES.visaPlain} mail ${FIXTURES.email}`;
    const found = detect(text);
    expect(found.map((f) => text.slice(f.start, f.end))).toEqual([FIXTURES.visaPlain, FIXTURES.email]);
  });
});

describe('false positives stay untouched', () => {
  test.each([
    ['order number failing Luhn', 'Order 4111111111111112 shipped'],
    ['16-digit id without issuer', 'Ticket ref 1234567812345670'],
    ['Indian mobile number', 'Call 9876543210 tomorrow'],
    ['date and time', 'Deployed 2026-12-18 04:55:33'],
    ['uuid', 'Request 3f2b8c1e-9d4a-4e7b-8c2f-1a5d6e7f8091 failed'],
    ['git sha', 'Fixed in 9dbf37b0e4c1a2b3c4d5e6f708192a3b4c5d6e7f'],
    ['placeholder AWS key', 'Use AKIAXXXXXXXXXXXXXXXX as a placeholder'],
    ['placeholder password', 'password=changeme'],
    ['short password', 'password: hunter2'],
    ['version numbers', 'Upgrade 1.2.3 to 10.20.30'],
    ['invalid IBAN', 'Account GB82WEST12345698765431'],
    ['invalid SSN area', 'ID 666-12-3456 and 000-12-3456'],
    ['issue keys', 'See SUP-1234 and ABC-99'],
    ['phone-like 12 digits failing Verhoeff', 'Invoice 2345 6789 0120'],
    ['existing redaction tokens', '[REDACTED:CARD:BV-7K2M] and [REDACTED:EMAIL:BV-AB12]'],
  ])('%s', (_name, text) => {
    expect(detect(text)).toEqual([]);
  });

  test('categories can be switched off', () => {
    expect(cats(FIXTURES.email, { categories: { EMAIL: false } })).toEqual([]);
  });

  test('allowlist by value and email domain', () => {
    expect(values(`${FIXTURES.visaPlain}`, { allowlist: { values: ['4242424242424242'] } })).toEqual([]);
    expect(values('ops@belvoid.com and a@b.example.org', { allowlist: { emailDomains: ['belvoid.com'] } })).toEqual(['a@b.example.org']);
    expect(values('x@mail.belvoid.com', { allowlist: { emailDomains: ['@belvoid.com'] } })).toEqual([]);
    expect(values('x@notbelvoid.com', { allowlist: { emailDomains: ['belvoid.com'] } })).toEqual(['x@notbelvoid.com']);
  });
});

describe('custom rules and ReDoS safety', () => {
  test('accepts a simple pattern and redacts with CUSTOM', () => {
    expect(validateCustomPattern('EMP-\\d{6}')).toEqual({ ok: true });
    const found = detect('Employee EMP-004211 left', { customRules: [{ id: 'emp', name: 'Employee id', pattern: 'EMP-\\d{6}' }] });
    expect(found.map((f) => [f.category, f.value])).toEqual([['CUSTOM', 'EMP-004211']]);
  });

  test.each([
    ['(a+)+$', 'Nested'],
    ['(a|aa)*b', 'Nested'],
    ['(\\w*){2,}', 'Nested'],
    ['(?:x+y?)+', 'Nested'],
    ['.*.*=', 'Two unbounded'],
    ['\\d+\\d+x', 'Two unbounded'],
    ['(a)\\1', 'Backreferences'],
    ['(?<=a)b', 'Lookbehind'],
    ['a*', 'empty'],
    ['[unclosed', 'Invalid'],
    ['x'.repeat(MAX_CUSTOM_PATTERN_LENGTH + 1), 'longer than'],
  ])('rejects %s', (pattern, msg) => {
    const r = validateCustomPattern(pattern);
    expect(r.ok).toBe(false);
    expect(r.error).toMatch(new RegExp(msg, 'i'));
  });

  test('rejects unsafe flags', () => {
    expect(validateCustomPattern('abc', 'y').ok).toBe(false);
  });

  test('invalid custom rules are skipped, not thrown', () => {
    const run = createDetector({ customRules: [{ id: 'bad', pattern: '(a+)+$' }, { id: 'off', pattern: 'SECRET\\d', enabled: false }] });
    expect(run('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa! SECRET1')).toEqual([]);
  });

  test('huge input is bounded and fast', () => {
    const big = `${'lorem ipsum 12345 '.repeat(20000)} ${FIXTURES.email}`;
    const t = Date.now();
    detect(big);
    expect(Date.now() - t).toBeLessThan(3000);
  });
});

test('overlap resolution keeps earliest, then longest', () => {
  const kept = resolveOverlaps([
    { start: 5, end: 10, v: 'b' }, { start: 0, end: 6, v: 'a' }, { start: 0, end: 3, v: 'short' }, { start: 10, end: 12, v: 'c' },
  ]);
  expect(kept.map((k) => k.v)).toEqual(['a', 'c']);
});
