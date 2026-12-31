import { useEffect, useMemo, useState } from 'react';
import {
  useMyCollections,
  useMySavedCollections,
} from '~/features/collections/hooks/data/useCollectionQueries';
import { useSavedRexes } from '~/features/collections/hooks/data/useSavedRexes';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';

const COLLECTIONS_STEP = 12;

type PagedSource = {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  fetchNextPage: () => void;
};

function useFetchNextPageWhile(active: boolean, source: PagedSource) {
  const { hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage } = source;
  useEffect(() => {
    if (active && hasNextPage && !isFetchingNextPage && !isFetchNextPageError) fetchNextPage();
  }, [active, hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage]);
}

export function useGemsData(searchQuery: string) {
  const { activeProfileId } = useAccountMode();
  const query = searchQuery.trim().toLowerCase();
  const searching = query.length > 0;
  const [visibleCount, setVisibleCount] = useState(COLLECTIONS_STEP);

  const mine = useMyCollections(activeProfileId, COLLECTIONS_STEP);
  const saved = useMySavedCollections(COLLECTIONS_STEP);
  const uncollectedQuery = useSavedRexes({
    uncollected: true,
    search_term: null,
  });

  const loaded = useMemo(
    () => (mine.hasNextPage ? mine.data : [...mine.data, ...saved.data]),
    [mine.data, mine.hasNextPage, saved.data],
  );
  const nextPageSource = mine.hasNextPage ? mine : saved;
  const needsMore = searching || loaded.length < visibleCount;
  useFetchNextPageWhile(needsMore, nextPageSource);

  const collections = useMemo(
    () =>
      searching
        ? loaded.filter((c) => c.display_name.toLowerCase().includes(query))
        : loaded.slice(0, visibleCount),
    [loaded, searching, query, visibleCount],
  );

  const uncollectedItems = uncollectedQuery.data ?? [];
  const uncollectedLoading = uncollectedQuery.isLoading;
  const collectionsLoading = mine.isLoading || saved.isLoading;

  return {
    collections: {
      items: collections,
      total: mine.total + saved.total,
      loading: collectionsLoading,
      isError: (mine.isError || saved.isError) && collections.length === 0 && !collectionsLoading,
      hasNextPage: !searching && (loaded.length > visibleCount || nextPageSource.hasNextPage),
      isFetchingNextPage: needsMore && nextPageSource.isFetchingNextPage,
      isFetchNextPageError: nextPageSource.isFetchNextPageError,
      fetchNextPage: () => setVisibleCount((count) => count + COLLECTIONS_STEP),
      retryNextPage: nextPageSource.fetchNextPage,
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
