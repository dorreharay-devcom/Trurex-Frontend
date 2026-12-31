import type { Recommendation } from '~/shared/types/recommendation';

export type GroupedRowPosition = { first: boolean; last: boolean };

export type UncollectedRow = { item: Recommendation; position: GroupedRowPosition };

export function uncollectedRows(
  items: readonly Recommendation[],
  hasNextPage: boolean,
): UncollectedRow[] {
  return items.map((item, index) => ({
    item,
    position: { first: index === 0, last: !hasNextPage && index === items.length - 1 },
  }));
}
