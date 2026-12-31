import { REX_QUERY_KEYS } from '~/shared/config/queryKeys';

const COLLECTION_DETAIL_ROOT = ['collection-detail'] as const;

export const COLLECTIONS_QUERY_KEYS = {
  myCollections: ['my-collections'],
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
