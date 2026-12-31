import { REX_QUERY_KEYS } from '~/shared/config/queryKeys';

const MY_COLLECTIONS_ROOT = ['my-collections'] as const;
const COLLECTION_DETAIL_ROOT = ['collection-detail'] as const;

export const COLLECTIONS_QUERY_KEYS = {
  myCollections: MY_COLLECTIONS_ROOT,
  pickerCollections: (profileId: string | undefined) =>
    [...MY_COLLECTIONS_ROOT, 'picker', profileId] as const,
  rexMembership: (rexId: string | undefined) =>
    [...MY_COLLECTIONS_ROOT, 'membership', rexId] as const,
  mySavedCollections: ['my-saved-collections'],
  collectionDetail: COLLECTION_DETAIL_ROOT,
  collectionDetailById: (collectionId: string) =>
    [...COLLECTION_DETAIL_ROOT, collectionId] as const,
  mySavedRexes: REX_QUERY_KEYS.mySavedRexes,
} as const;

export const SAVED_REX_DEPENDENT_QUERY_KEYS = [
  REX_QUERY_KEYS.mySavedRexes,
  REX_QUERY_KEYS.discoverFeed,
  REX_QUERY_KEYS.mapRexesInBounds,
  REX_QUERY_KEYS.mapRexPins,
] as const;
