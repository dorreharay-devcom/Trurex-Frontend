import { useCategoryTagFilter } from '~/features/discover/hooks/useCategoryTagFilter';
import { useTrendingTags } from '~/features/discover/hooks/useTrendingTags';
import type { TrendingFilter } from '~/features/discover/ui/filters/DiscoverFiltersSheet';

export function useTrendingFilter(): TrendingFilter {
  const { activeTag, toggleTag, clearTag } = useCategoryTagFilter();
  const { data: tags, isPending: tagsPending } = useTrendingTags();

  return { tags, tagsPending, activeTag, onToggleTag: toggleTag, onClearTag: clearTag };
}
