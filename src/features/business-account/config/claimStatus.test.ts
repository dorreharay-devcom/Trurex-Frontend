import { describe, expect, it } from 'vitest';
import {
  BUSINESS_CLAIM_STATUS,
  parseBusinessClaimStatus,
} from '~/features/business-account/config/claimStatus';

describe('parseBusinessClaimStatus', () => {
  it('accepts known statuses only', () => {
    expect(parseBusinessClaimStatus('pending')).toBe(BUSINESS_CLAIM_STATUS.pending);
    expect(parseBusinessClaimStatus('approved')).toBe(BUSINESS_CLAIM_STATUS.approved);
    expect(parseBusinessClaimStatus('rejected')).toBe(BUSINESS_CLAIM_STATUS.rejected);
    expect(parseBusinessClaimStatus('unknown')).toBeNull();
    expect(parseBusinessClaimStatus(undefined)).toBeNull();
  });
});
