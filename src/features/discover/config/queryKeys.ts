import { USER_CONFIG_QUERY_KEY_ROOT } from '~/shared/config/queryKeys';

export const DISCOVER_QUERY_KEYS = {
  trendingTags: ['tags', 'trending'],
  pinnedCategoryIds: (userId: string | undefined) =>
    [...USER_CONFIG_QUERY_KEY_ROOT, 'pinned_category_ids', userId || 'no-session'] as const,
} as const;
