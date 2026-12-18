import { buildCertificate, verifyCertificate, canonicalJson, sha256Hex } from '../src/engine/certificate';

const findings = [
  { tokenId: 'BV-AAAA', category: 'CARD', field: 'description', original: '4111111111111111' },
  { tokenId: 'BV-BBBB', category: 'EMAIL', field: 'comment:10', original: 'a@b.org' },
];

test('canonical JSON sorts keys at every level', () => {
  expect(canonicalJson({ b: 1, a: { d: [2, { y: 1, x: 2 }], c: null } })).toBe('{"a":{"c":null,"d":[2,{"x":2,"y":1}]},"b":1}');
});

test('known SHA-256 vector', () => {
  expect(sha256Hex('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
});

test('certificate is deterministic, verifiable and never contains originals', () => {
  const args = { issueKey: 'SUP-1', issueId: 10001, action: 'redact', findings, redacted: { description: { type: 'doc' } }, at: '2026-12-18T00:00:00.000Z' };
  const a = buildCertificate(args);
  const b = buildCertificate(args);
  expect(a.certificateSha256).toMatch(/^[0-9a-f]{64}$/);
  expect(a.certificateSha256).toBe(b.certificateSha256);
  expect(a.counts).toEqual({ CARD: 1, EMAIL: 1 });
  expect(verifyCertificate(a)).toBe(true);
  expect(JSON.stringify(a)).not.toContain('4111111111111111');
  expect(JSON.stringify(a)).not.toContain('a@b.org');
  expect(verifyCertificate({ ...a, counts: { CARD: 0 } })).toBe(false);
  expect(buildCertificate({ ...args, redacted: { description: { type: 'doc', x: 1 } } }).contentSha256).not.toBe(a.contentSha256);
});
