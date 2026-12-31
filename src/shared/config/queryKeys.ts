import type { PlaceRef } from '~/shared/types/placeRef';

export const REX_QUERY_KEYS = {
  discoverFeed: ['discover-recommendations'],
  discoverCollectionsFeed: ['discover-collections-feed'],
  mySavedRexes: ['my-saved-rexes'],
  myRexes: ['my-rexes'],
  searchRexes: ['search-rexes'],
  mapRexesInBounds: ['mapRexesInBounds'],
  mapRexPins: ['mapRexPins'],
  thankCopyOptions: ['thank-copy-options'],
  detail: (rexId: string | null | undefined) => ['rexDetail', rexId] as const,
  forEdit: (rexId: string | null) => ['rexForEdit', rexId] as const,
} as const;

export const CIRCLE_QUERY_KEYS = {
  myCircles: ['myCircles'],
} as const;

export const ACTIVE_CATEGORIES_QUERY_KEY = ['activeCategories'] as const;

export const NOTIFICATIONS_QUERY_KEY = ['notifications'] as const;

export const REX_SCORE_TIERS_QUERY_KEY = ['rexScoreTiers'] as const;

export const REFERRALS_QUERY_KEY = ['myReferralInfo'] as const;

export const PLACE_SUMMARY_QUERY_KEY_ROOT = ['placeSummary'] as const;
export const PLACE_SUMMARY_QUERY_KEY = (ref: PlaceRef | null) =>
  [...PLACE_SUMMARY_QUERY_KEY_ROOT, ref?.kind ?? null, ref?.id ?? null] as const;

export const PLACE_REXES_QUERY_KEY_ROOT = ['placeRexes'] as const;
export const PLACE_REXES_QUERY_KEY = (ref: PlaceRef | null, networkOnly: boolean) =>
  [...PLACE_REXES_QUERY_KEY_ROOT, ref?.kind ?? null, ref?.id ?? null, networkOnly] as const;

export const MY_COLLECTIONS_QUERY_KEY_ROOT = ['my-collections'] as const;

export const COLLECTION_DETAIL_QUERY_KEY_ROOT = ['collection-detail'] as const;

export const PRODUCT_BRAND_REXES_QUERY_KEY_ROOT = ['wish-list', 'product-brand-rexes'] as const;

export const USER_CONFIG_QUERY_KEY_ROOT = ['user_config'] as const;
export const USER_CONFIG_QUERY_KEY = (userId: string | undefined) =>
  [...USER_CONFIG_QUERY_KEY_ROOT, userId ?? 'no-session'] as const;

export const BUSINESS_PROFILE_QUERY_KEY_ROOT = ['businessProfile'] as const;

export const MY_PROFILES_QUERY_KEY_ROOT = ['myProfiles'] as const;

export const ACCOUNT_MODE_QUERY_KEY_ROOT = ['accountMode'] as const;

export const IDENTITY_VERIFICATION_QUERY_KEY_ROOT = ['identityVerification'] as const;

export const BUSINESS_ACCOUNT_REFRESH_KEYS = [
  USER_CONFIG_QUERY_KEY_ROOT,
  BUSINESS_PROFILE_QUERY_KEY_ROOT,
  MY_PROFILES_QUERY_KEY_ROOT,
] as const;

export const LOGIN_SCOPED_QUERY_ROOTS = [
  ACCOUNT_MODE_QUERY_KEY_ROOT,
  MY_PROFILES_QUERY_KEY_ROOT,
  BUSINESS_PROFILE_QUERY_KEY_ROOT,
  REX_SCORE_TIERS_QUERY_KEY,
  IDENTITY_VERIFICATION_QUERY_KEY_ROOT,
] as const;
