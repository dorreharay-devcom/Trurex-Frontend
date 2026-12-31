import { isOneOf } from '~/shared/lib/data/guards';

export const ACCOUNT_KIND = {
  regular: 'regular',
  converted: 'converted',
  businessOnly: 'business_only',
} as const;

export type AccountKind = (typeof ACCOUNT_KIND)[keyof typeof ACCOUNT_KIND];

export const isAccountKind = isOneOf(Object.values(ACCOUNT_KIND));

export function parseAccountKind(value: unknown): AccountKind | null {
  return isAccountKind(value) ? value : null;
}
