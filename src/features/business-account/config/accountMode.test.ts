import { describe, expect, it } from 'vitest';
import { ACCOUNT_MODE, parseAccountMode } from '~/features/business-account/config/accountMode';

describe('parseAccountMode', () => {
  it('accepts known modes only', () => {
    expect(parseAccountMode('personal')).toBe(ACCOUNT_MODE.personal);
    expect(parseAccountMode('business')).toBe(ACCOUNT_MODE.business);
    expect(parseAccountMode('Business')).toBeNull();
    expect(parseAccountMode(null)).toBeNull();
    expect(parseAccountMode(1)).toBeNull();
  });
});
