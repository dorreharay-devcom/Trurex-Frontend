import { TIME_FILTER_OPTIONS } from '~/features/discover/lib/filterOptions';
import { VALUE_FOR_MONEY_LABELS } from '~/shared/lib/recommendation';
import { soleItem } from '~/shared/lib/data/soleItem';
import type { RecencyDayToken } from '~/features/discover/lib/searchParams';
import type { Category } from '~/features/discover/types';

type CategoryOption = Pick<Category, 'code' | 'label'>;

export type FilterChipId = 'budget' | 'quality' | 'category' | 'time';

export type FilterChip = {
  id: FilterChipId;
  label: string;
  active: boolean;
};

function countedChipLabel<T>(
  base: string,
  picked: readonly T[],
  labelOfOne: (item: T) => string | undefined,
): string {
  if (picked.length === 0) return base;
  const only = soleItem(picked);
  return only === undefined ? `${base} (${picked.length})` : (labelOfOne(only) ?? base);
}

function budgetChipLabel(vfmFilter: number[]): string {
  return countedChipLabel('Budget', vfmFilter, (level) => VALUE_FOR_MONEY_LABELS[level - 1]);
}

function qualityChipLabel(qualityFilter: number | null): string {
  if (qualityFilter == null) return 'Quality';
  return `Quality (${qualityFilter}★)`;
}

function categoryChipLabel(codes: string[], allCats: readonly CategoryOption[]): string {
  return countedChipLabel('Category', codes, (code) => allCats.find((c) => c.code === code)?.label);
}

function timeChipLabel(days: RecencyDayToken[]): string {
  return countedChipLabel(
    'Time',
    days,
    (token) => TIME_FILTER_OPTIONS.find((o) => o.days === token)?.label,
  );
}

type BuildFilterChipsArgs = {
  vfmFilter: number[];
  qualityFilter: number | null;
  searchCategoryFilter: string[];
  recencyFilterDays: RecencyDayToken[];
  allCats: readonly CategoryOption[];
};

export function buildFilterChips({
  vfmFilter,
  qualityFilter,
  searchCategoryFilter,
  recencyFilterDays,
  allCats,
}: BuildFilterChipsArgs): FilterChip[] {
  return [
    {
      id: 'budget',
      label: budgetChipLabel(vfmFilter),
      active: vfmFilter.length > 0,
    },
    {
      id: 'quality',
      label: qualityChipLabel(qualityFilter),
      active: qualityFilter != null,
    },
    {
      id: 'category',
      label: categoryChipLabel(searchCategoryFilter, allCats),
      active: searchCategoryFilter.length > 0,
    },
    {
      id: 'time',
      label: timeChipLabel(recencyFilterDays),
      active: recencyFilterDays.length > 0,
    },
  ];
}
