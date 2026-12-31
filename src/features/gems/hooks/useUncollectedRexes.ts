import { useSavedRexes } from '~/features/collections/hooks/data/useSavedRexes';

export function useUncollectedRexes() {
  const query = useSavedRexes({ uncollected: true, search_term: null });

  return {
    items: query.data,
    loading: query.isLoading,
    isError: query.isError && query.data.length === 0,
    hasNextPage: query.hasNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
    isFetchNextPageError: query.isFetchNextPageError,
    fetchNextPage: query.fetchNextPage,
    retry: () => void query.refetch(),
    refresh: query.refetch,
  };
}

export type UncollectedRexesState = ReturnType<typeof useUncollectedRexes>;
