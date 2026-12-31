import { isDefined, isPositiveFiniteNumber, trimmedString } from '~/shared/lib/data/guards';

export type DetailRatingRow = {
  label: string;
  value: number;
};

export type DetailRatingsDisplay = {
  overall: DetailRatingRow | null;
  dimensions: DetailRatingRow[];
};

type CategoryRating = {
  label?: string | null;
  display_label?: string | null;
  score?: number | null;
};

type RexDetailRatingsSource = {
  overall_rating?: number | null;
  category_ratings: Record<string, CategoryRating>;
};

const OVERALL_LABEL = 'Overall quality';

const roundToTenth = (value: number): number => Math.round(value * 10) / 10;

const byLabel = (a: DetailRatingRow, b: DetailRatingRow): number => a.label.localeCompare(b.label);

function dimensionRow(code: string, entry: CategoryRating): DetailRatingRow | undefined {
  const score = entry?.score;
  if (!isPositiveFiniteNumber(score)) return undefined;
  const label = trimmedString(entry.display_label) || trimmedString(entry.label) || code;
  return { label, value: score };
}

function overallRow(rating: number | null | undefined): DetailRatingRow | null {
  return isPositiveFiniteNumber(rating)
    ? { label: OVERALL_LABEL, value: roundToTenth(rating) }
    : null;
}

export function buildDetailRatingsFromRexDetail(
  detail: RexDetailRatingsSource,
): DetailRatingsDisplay {
  return {
    overall: overallRow(detail.overall_rating),
    dimensions: Object.entries(detail.category_ratings)
      .map(([code, entry]) => dimensionRow(code, entry))
      .filter(isDefined)
      .sort(byLabel),
  };
}
