import { expect, it } from 'vitest';
import { toCsv } from '../csvExport';

it('quotes, and disarms formulas, without touching numbers', () => {
  expect(toCsv([['a,b', 'say "hi"', 'two\nlines', -3], ['=1+1', '+x', '-y', '@z']])).toBe(
    '"a,b","say ""hi""","two\nlines",-3\r\n\'=1+1,\'+x,\'-y,\'@z\r\n',
  );
});
