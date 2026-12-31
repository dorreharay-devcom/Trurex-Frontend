import { isOneOf } from '~/shared/lib/data/guards';

export const ACCOUNT_MODE = {
  personal: 'personal',
  business: 'business',
} as const;

export type AccountMode = (typeof ACCOUNT_MODE)[keyof typeof ACCOUNT_MODE];

export const isAccountMode = isOneOf(Object.values(ACCOUNT_MODE));

export function parseAccountMode(value: unknown): AccountMode | null {
  return isAccountMode(value) ? value : null;
}

export const ACCOUNT_MODE_OPTIONS = [
  {
    id: ACCOUNT_MODE.personal,
    label: 'Personal',
  },
  {
    id: ACCOUNT_MODE.business,
    label: 'Business',
  },
] as const;
