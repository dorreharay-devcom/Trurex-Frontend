import { isOneOf } from '~/shared/lib/data/guards';

export const BUSINESS_PROFILE_VIEW = {
  asUser: 'asUser',
  page: 'page',
} as const;

export type BusinessProfileView =
  (typeof BUSINESS_PROFILE_VIEW)[keyof typeof BUSINESS_PROFILE_VIEW];

export const BUSINESS_PROFILE_VIEWS = [
  { id: BUSINESS_PROFILE_VIEW.asUser, label: 'Profile' },
  { id: BUSINESS_PROFILE_VIEW.page, label: 'Business Page' },
] as const;

export const isBusinessProfileView = isOneOf(Object.values(BUSINESS_PROFILE_VIEW));

export function parseBusinessProfileViewParam(value: string | undefined): BusinessProfileView {
  return isBusinessProfileView(value) ? value : BUSINESS_PROFILE_VIEW.asUser;
}
