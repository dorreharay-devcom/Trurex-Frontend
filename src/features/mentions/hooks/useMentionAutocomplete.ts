import { useCallback, useMemo, useState } from 'react';
import {
  keepPreviousData,
  skipToken,
  useInfiniteQuery,
  type InfiniteData,
} from '@tanstack/react-query';
import { searchMentionCandidates } from '~/features/mentions/api/mentionsApi';
import { MENTION_QUERY_KEYS } from '~/features/mentions/config/queryKeys';
import {
  extractActiveMentionQuery,
  insertMentionIntoText,
  pruneStaleMentions,
} from '~/features/mentions/lib/mentionText';
import type { MentionCandidate, MentionRef } from '~/features/mentions/types/mention';
import { DEFAULT_SEARCH_DEBOUNCE_MS, useDebouncedValue } from '~/shared/hooks/useDebouncedValue';
import { nextPageOffset } from '~/shared/lib/data/guards';

const MENTION_PAGE_LIMIT = 8;
const IDLE_SEARCH: InfiniteData<MentionCandidate[], number> = { pages: [], pageParams: [] };

type Params = {
  text: string;
  setText: (value: string) => void;
};

export function useMentionAutocomplete({ text, setText }: Params) {
  const [taggedMentions, setTaggedMentions] = useState<MentionRef[]>([]);
  const activeQuery = useMemo(() => extractActiveMentionQuery(text), [text]);
  const debouncedQuery = useDebouncedValue(activeQuery?.query ?? null, DEFAULT_SEARCH_DEBOUNCE_MS);

  const search = useInfiniteQuery({
    queryKey: MENTION_QUERY_KEYS.candidates(debouncedQuery),
    queryFn:
      debouncedQuery === null
        ? skipToken
        : ({ pageParam }) =>
            searchMentionCandidates({
              query: debouncedQuery,
              limit: MENTION_PAGE_LIMIT,
              offset: pageParam,
            }),
    initialData: debouncedQuery === null ? IDLE_SEARCH : undefined,
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) =>
      nextPageOffset(lastPage, allPages, MENTION_PAGE_LIMIT),
    placeholderData: keepPreviousData,
    retry: false,
    meta: { persist: false },
  });

  const candidates = useMemo(() => search.data?.pages.flat() ?? [], [search.data]);
  const isLoading = search.isFetching && !search.isFetchingNextPage;
  const isLoadingMore = search.isFetchingNextPage;
  const hasMore = search.hasNextPage && !search.isFetchNextPageError;
  const { fetchNextPage } = search;

  const loadMore = useCallback(() => {
    if (!hasMore || isLoadingMore) return;
    void fetchNextPage();
  }, [hasMore, isLoadingMore, fetchNextPage]);

  const showDropdown = activeQuery !== null && (candidates.length > 0 || isLoading);

  const selectMention = useCallback(
    (candidate: MentionCandidate) => {
      if (!activeQuery) return;
      setText(insertMentionIntoText(text, activeQuery.triggerIndex, candidate.handle));
      setTaggedMentions((prev) => {
        if (prev.some((ref) => ref.userId === candidate.userId)) return prev;
        return [...prev, { userId: candidate.userId, handle: candidate.handle }];
      });
    },
    [activeQuery, text, setText],
  );

  const resolveTaggedMentions = useCallback(
    (finalBody: string) => pruneStaleMentions(finalBody, taggedMentions),
    [taggedMentions],
  );

  const reset = useCallback(() => setTaggedMentions([]), []);

  return {
    showDropdown,
    candidates,
    isLoading,
    isLoadingMore,
    loadMore,
    selectMention,
    resolveTaggedMentions,
    reset,
  };
}

export type MentionAutocompleteState = ReturnType<typeof useMentionAutocomplete>;
