// Test fixtures. All secrets below are random strings made for tests, not real credentials.
const { createHmac } = require('crypto');

function b64url(obj) {
  return Buffer.from(JSON.stringify(obj)).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function makeJwt() {
  const h = b64url({ alg: 'HS256', typ: 'JWT' });
  const p = b64url({ sub: '1234567890', name: 'Test User', iat: 1516239022 });
  const sig = createHmac('sha256', 'test-only').update(`${h}.${p}`).digest('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
  return `${h}.${p}.${sig}`;
}

// Appends a Verhoeff check digit (Aadhaar).
const d = [[0,1,2,3,4,5,6,7,8,9],[1,2,3,4,0,6,7,8,9,5],[2,3,4,0,1,7,8,9,5,6],[3,4,0,1,2,8,9,5,6,7],[4,0,1,2,3,9,5,6,7,8],[5,9,8,7,6,0,4,3,2,1],[6,5,9,8,7,1,0,4,3,2],[7,6,5,9,8,2,1,0,4,3],[8,7,6,5,9,3,2,1,0,4],[9,8,7,6,5,4,3,2,1,0]];
const p = [[0,1,2,3,4,5,6,7,8,9],[1,5,7,6,2,8,3,0,9,4],[5,8,0,3,7,9,6,1,4,2],[8,9,1,6,0,4,3,5,2,7],[9,4,5,3,1,2,6,8,7,0],[4,2,8,6,5,7,3,9,0,1],[2,7,9,3,8,0,6,4,1,5],[7,0,4,6,9,1,3,2,5,8]];
const inv = [0,4,3,2,1,5,6,7,8,9];
function withVerhoeff(num) {
  let c = 0;
  const rev = num.split('').reverse();
  for (let i = 0; i < rev.length; i += 1) c = d[c][p[(i + 1) % 8][Number(rev[i])]];
  return num + inv[c];
}

const FIXTURES = {
  visa: '4111 1111 1111 1111',
  visaPlain: '4242424242424242',
  amex: '3782-822463-10005',
  mastercard: '5555555555554444',
  // Prefixes are split so secret scanners do not mistake these test strings for real keys.
  aws: ['AK', 'IAZ3MHT7QW9XK2LP4D'].join(''),
  stripe: ['sk', '_live_', '51Hq8ZtK2vR9mXw4pLc7NbYd'].join(''),
  github: ['gh', 'p_', '9fK2mQ7xL4vR8tW1zN6cB3hJ5pS0dY2aE7uG'].join(''),
  slack: ['xo', 'xb-', '2847561938-5629184730-Qk7Rm2Xp9LwZ4tVn8Bc3Hj6s'].join(''),
  jwt: makeJwt(),
  ssn: '536-22-1234',
  iban: 'GB82 WEST 1234 5698 7654 32',
  ibanDe: 'DE89370400440532013000',
  nino: 'AB 12 34 56 C',
  pan: 'ABCPE1234F',
  aadhaar: withVerhoeff('23456789012'),
  email: 'priya.sharma@example.org',
  phone: '+91 98765 43210',
};

module.exports = { FIXTURES, makeJwt, withVerhoeff };
