import type { Recommendation } from '~/shared/types/recommendation';

export const PEOPLE_SUGGESTIONS_AFTER_REX_COUNT = 10;

export type DiscoverRexFeedItem = {
  type: 'rex';
  id: string;
  recommendation: Recommendation;
};

export type DiscoverPeopleSuggestionsFeedItem = {
  type: 'people_suggestions';
  id: 'people_suggestions';
};

export type DiscoverFeedItem = DiscoverRexFeedItem | DiscoverPeopleSuggestionsFeedItem;

const PEOPLE_SUGGESTIONS_ITEM: DiscoverPeopleSuggestionsFeedItem = {
  type: 'people_suggestions',
  id: 'people_suggestions',
};

export function buildDiscoverFeedItems(
  rows: Recommendation[],
  options?: { includePeopleSuggestions?: boolean; afterCount?: number },
): DiscoverFeedItem[] {
  const afterCount = options?.afterCount ?? PEOPLE_SUGGESTIONS_AFTER_REX_COUNT;
  const includePeopleSuggestions = options?.includePeopleSuggestions ?? false;

  return rows.flatMap((recommendation, index): DiscoverFeedItem[] => {
    const rex: DiscoverRexFeedItem = { type: 'rex', id: recommendation.id, recommendation };
    return includePeopleSuggestions && index + 1 === afterCount
      ? [rex, PEOPLE_SUGGESTIONS_ITEM]
      : [rex];
  });
}
