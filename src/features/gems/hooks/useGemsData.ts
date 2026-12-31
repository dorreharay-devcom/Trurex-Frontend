import { useEffect, useMemo } from 'react';
import {
  useMyCollections,
  useMySavedCollections,
} from '~/features/collections/hooks/data/useCollectionQueries';
import { useSavedRexes } from '~/features/collections/hooks/data/useSavedRexes';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import { SHOW_MORE_STEP } from '~/shared/config/layout';

type PagedSource = {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
};

function useFetchRemainingPages(active: boolean, source: PagedSource) {
  const { hasNextPage, isFetchingNextPage, fetchNextPage } = source;
  useEffect(() => {
    if (active && hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [active, hasNextPage, isFetchingNextPage, fetchNextPage]);
}

export function useGemsData(searchQuery: string) {
  const { activeProfileId } = useAccountMode();
  const query = searchQuery.trim().toLowerCase();

  const mine = useMyCollections(activeProfileId, SHOW_MORE_STEP);
  const saved = useMySavedCollections(SHOW_MORE_STEP);
  const uncollectedQuery = useSavedRexes({
    uncollected: true,
    search_term: null,
  });

  useFetchRemainingPages(query.length > 0, mine);
  useFetchRemainingPages(query.length > 0, saved);

  const collections = useMemo(() => {
    const loaded = mine.hasNextPage ? mine.data : [...mine.data, ...saved.data];
    if (!query) return loaded;
    return loaded.filter((c) => c.display_name.toLowerCase().includes(query));
  }, [mine.data, mine.hasNextPage, saved.data, query]);

  const nextPageSource = mine.hasNextPage ? mine : saved;
  const uncollectedItems = uncollectedQuery.data ?? [];
  const uncollectedLoading = uncollectedQuery.isLoading;
  const collectionsLoading = mine.isLoading || saved.isLoading;

  return {
    collections: {
      items: collections,
      total: mine.total + saved.total,
      loading: collectionsLoading,
      isError: (mine.isError || saved.isError) && collections.length === 0 && !collectionsLoading,
      hasNextPage: mine.hasNextPage || saved.hasNextPage,
      isFetchingNextPage: mine.isFetchingNextPage || saved.isFetchingNextPage,
      isFetchNextPageError: mine.isFetchNextPageError || saved.isFetchNextPageError,
      fetchNextPage: nextPageSource.fetchNextPage,
      retry: () => {
        void mine.refetch();
        void saved.refetch();
      },
      refresh: () => Promise.all([mine.refetch(), saved.refetch()]),
    },
    uncollected: {
      items: uncollectedLoading ? [] : uncollectedItems,
      loading: uncollectedLoading,
      isError: uncollectedQuery.isError && uncollectedItems.length === 0,
      hasNextPage: uncollectedQuery.hasNextPage,
      isFetchingNextPage: uncollectedQuery.isFetchingNextPage,
      isFetchNextPageError: uncollectedQuery.isFetchNextPageError,
      fetchNextPage: uncollectedQuery.fetchNextPage,
      retry: () => void uncollectedQuery.refetch(),
      refresh: uncollectedQuery.refetch,
    },
  };
}

export type GemsCollectionsState = ReturnType<typeof useGemsData>['collections'];
export type GemsUncollectedState = ReturnType<typeof useGemsData>['uncollected'];
