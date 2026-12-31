import { isOneOf } from '~/shared/lib/data/guards';

export const BUSINESS_CLAIM_STATUS = {
  pending: 'pending',
  approved: 'approved',
  rejected: 'rejected',
} as const;

export type BusinessClaimStatus =
  (typeof BUSINESS_CLAIM_STATUS)[keyof typeof BUSINESS_CLAIM_STATUS];

export const isBusinessClaimStatus = isOneOf(Object.values(BUSINESS_CLAIM_STATUS));

export function parseBusinessClaimStatus(value: unknown): BusinessClaimStatus | null {
  return isBusinessClaimStatus(value) ? value : null;
}
