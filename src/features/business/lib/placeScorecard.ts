import type { DetailRatingRow } from '~/features/rex-detail/lib/detailRatings';
import type { PlaceScorecardEntry } from '~/features/business/types/placeSummary';
import { isFiniteNumber } from '~/shared/lib/data/guards';

export function buildScorecardRows(
  scorecard: Record<string, PlaceScorecardEntry>,
): DetailRatingRow[] {
  return Object.values(scorecard)
    .filter((entry) => isFiniteNumber(entry.avg_score))
    .map((entry) => ({ label: entry.label, value: entry.avg_score }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

export const SCORECARD_COLLAPSED_COUNT = 5;
