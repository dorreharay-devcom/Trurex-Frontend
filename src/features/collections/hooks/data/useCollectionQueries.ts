import { useCallback, useMemo } from 'react';
import { useInfiniteQuery, useQuery, type QueryKey } from '@tanstack/react-query';
import {
  CollectionsApi,
  type CollectionPageParams,
} from '~/features/collections/api/collectionsApi';
import type { CollectionDetailRow, UserCollection } from '~/features/collections/types/collection';
import { COLLECTIONS_QUERY_KEYS } from '~/features/collections/config/queryKeys';
import { rowsTotalCount } from '~/shared/lib/data/guards';

const USER_COLLECTIONS_PAGE_LIMIT = 50;

function hasMoreCollections(lastPage: UserCollection[], nextOffset: number, pageSize: number) {
  const totalCount = rowsTotalCount(lastPage);
  if (totalCount != null) return nextOffset < totalCount;
  return lastPage.length === pageSize;
}

type CollectionPagesOptions = {
  queryKey: QueryKey;
  fetchPage: (params: CollectionPageParams) => Promise<UserCollection[]>;
  pageSize: number;
  enabled?: boolean;
};

function useCollectionPages({
  queryKey,
  fetchPage,
  pageSize,
  enabled = true,
}: CollectionPagesOptions) {
  const query = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam }) => fetchPage({ result_limit: pageSize, result_offset: pageParam }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      const nextOffset = allPages.length * pageSize;
      return hasMoreCollections(lastPage, nextOffset, pageSize) ? nextOffset : undefined;
    },
    enabled,
  });

  const rows = useMemo(() => query.data?.pages.flat() ?? [], [query.data?.pages]);
  const hasNextPage = Boolean(query.hasNextPage);
  const { isFetchingNextPage, fetchNextPage: fetchNext } = query;
  const fetchNextPage = useCallback(() => {
    if (!hasNextPage || isFetchingNextPage) return;
    void fetchNext();
  }, [hasNextPage, isFetchingNextPage, fetchNext]);

  return {
    ...query,
    data: rows,
    total: rowsTotalCount(rows) ?? rows.length,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  };
}

export const useMyCollections = (userId?: string, pageSize = USER_COLLECTIONS_PAGE_LIMIT) =>
  useCollectionPages({
    queryKey: [...COLLECTIONS_QUERY_KEYS.myCollections, userId, pageSize],
    fetchPage: (params) => CollectionsApi.userCollections(userId!, params),
    pageSize,
    enabled: !!userId,
  });

export const useMySavedCollections = (pageSize = USER_COLLECTIONS_PAGE_LIMIT) =>
  useCollectionPages({
    queryKey: [...COLLECTIONS_QUERY_KEYS.mySavedCollections, pageSize],
    fetchPage: CollectionsApi.mySavedCollections,
    pageSize,
  });

export const useCollectionDetail = (collectionId: string) => {
  return useQuery<CollectionDetailRow>({
    queryKey: COLLECTIONS_QUERY_KEYS.collectionDetailById(collectionId),
    queryFn: () => CollectionsApi.collectionDetail(collectionId),
    enabled: !!collectionId,
  });
};
