import {
  COLLECTION_DETAIL_QUERY_KEY_ROOT,
  MY_COLLECTIONS_QUERY_KEY_ROOT,
  REX_QUERY_KEYS,
} from '~/shared/config/queryKeys';

export const COLLECTIONS_QUERY_KEYS = {
  myCollections: MY_COLLECTIONS_QUERY_KEY_ROOT,
  pickerCollections: (profileId: string | undefined) =>
    [...MY_COLLECTIONS_QUERY_KEY_ROOT, 'picker', profileId] as const,
  rexMembership: (rexId: string | undefined) =>
    [...MY_COLLECTIONS_QUERY_KEY_ROOT, 'membership', rexId] as const,
  mySavedCollections: ['my-saved-collections'],
  collectionDetail: COLLECTION_DETAIL_QUERY_KEY_ROOT,
  collectionDetailById: (collectionId: string) =>
    [...COLLECTION_DETAIL_QUERY_KEY_ROOT, collectionId] as const,
  mySavedRexes: REX_QUERY_KEYS.mySavedRexes,
} as const;

export const SAVED_REX_DEPENDENT_QUERY_KEYS = [
  REX_QUERY_KEYS.mySavedRexes,
  REX_QUERY_KEYS.discoverFeed,
  REX_QUERY_KEYS.mapRexesInBounds,
  REX_QUERY_KEYS.mapRexPins,
] as const;
