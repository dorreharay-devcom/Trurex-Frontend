import { describe, expect, it } from 'vitest';
import { ACCOUNT_KIND, parseAccountKind } from '~/features/business-account/config/accountKind';

describe('parseAccountKind', () => {
  it('accepts the backend account types only', () => {
    expect(parseAccountKind('regular')).toBe(ACCOUNT_KIND.regular);
    expect(parseAccountKind('converted')).toBe(ACCOUNT_KIND.converted);
    expect(parseAccountKind('business_only')).toBe(ACCOUNT_KIND.businessOnly);
    expect(parseAccountKind('businessOnly')).toBeNull();
    expect(parseAccountKind(null)).toBeNull();
  });
});
