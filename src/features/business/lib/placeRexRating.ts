import type { CategoryRatingRead } from '~/features/rex-detail/types/rexDetail';
import { isPositiveFiniteNumber } from '~/shared/lib/data/guards';

export function averagePlaceRexScore(
  categoryRatings: Record<string, CategoryRatingRead>,
): number | null {
  const scores = Object.values(categoryRatings)
    .map((entry) => entry.score)
    .filter(isPositiveFiniteNumber);

  if (scores.length === 0) return null;

  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  return Math.round(average * 10) / 10;
}
