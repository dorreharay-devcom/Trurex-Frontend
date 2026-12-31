import { useEffect, useMemo, useState } from 'react';
import {
  useMyCollections,
  useMySavedCollections,
} from '~/features/collections/hooks/data/useCollectionQueries';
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

export function useGemsCollections() {
  const { activeProfileId } = useAccountMode();
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(COLLECTIONS_STEP);
  const query = searchQuery.trim().toLowerCase();
  const searching = query.length > 0;

  const mine = useMyCollections(activeProfileId, COLLECTIONS_STEP);
  const saved = useMySavedCollections(COLLECTIONS_STEP);

  const loaded = useMemo(
    () => (mine.hasNextPage ? mine.data : [...mine.data, ...saved.data]),
    [mine.data, mine.hasNextPage, saved.data],
  );
  const nextPageSource = mine.hasNextPage ? mine : saved;
  const needsMore = searching || loaded.length < visibleCount;
  useFetchNextPageWhile(needsMore, nextPageSource);

  const items = useMemo(
    () =>
      searching
        ? loaded.filter((c) => c.display_name.toLowerCase().includes(query))
        : loaded.slice(0, visibleCount),
    [loaded, searching, query, visibleCount],
  );
  const loading = mine.isLoading || saved.isLoading;

  return {
    searchQuery,
    setSearchQuery,
    items,
    total: mine.total + saved.total,
    loading,
    isError: (mine.isError || saved.isError) && items.length === 0 && !loading,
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
  };
}

export type GemsCollectionsState = ReturnType<typeof useGemsCollections>;
