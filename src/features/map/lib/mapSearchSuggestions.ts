import { uniqueBy } from '~/shared/lib/data/grouping';
import type { Recommendation } from '~/shared/types/recommendation';

export const MAP_SEARCH_SUGGEST_MIN_QUERY_LENGTH = 2;
export const MAP_SEARCH_SUGGEST_LIMIT = 5;

function normalizedQuery(raw: string): string {
  return raw.trim().toLowerCase();
}

export function mapSearchTitleSuggestions(
  recommendations: readonly Recommendation[],
  rawQuery: string,
): Recommendation[] {
  const q = normalizedQuery(rawQuery);
  if (q.length < MAP_SEARCH_SUGGEST_MIN_QUERY_LENGTH) return [];

  const matches = recommendations.filter((r) => r.title.toLowerCase().includes(q));
  return uniqueBy(matches, (r) => r.id).slice(0, MAP_SEARCH_SUGGEST_LIMIT);
}
