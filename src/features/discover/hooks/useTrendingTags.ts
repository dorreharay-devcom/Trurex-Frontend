import { useQuery } from '@tanstack/react-query';
import { TagsApi, type TagRow } from '~/features/discover/api/tagsApi';
import { DISCOVER_QUERY_KEYS } from '~/features/discover/config/queryKeys';

export const useTrendingTags = () => {
  return useQuery<TagRow[]>({
    queryKey: DISCOVER_QUERY_KEYS.trendingTags,
    queryFn: () => TagsApi.trendingNow(),
    staleTime: 5 * 60_000,
  });
};
