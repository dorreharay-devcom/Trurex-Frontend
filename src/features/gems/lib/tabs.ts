import { GEMS_TAB_ORDER, GEMS_TAB_TITLES, type GemsTab } from '~/features/gems/config/tabs';

export type GemsTabCounts = Record<GemsTab, number | null>;

type GemsTabCountSources = {
  collections: { loading: boolean; total: number };
  wishList: { loading: boolean; items: readonly unknown[] };
  uncollected: { loading: boolean; items: readonly unknown[] };
};

export function gemsTabCounts({
  collections,
  wishList,
  uncollected,
}: GemsTabCountSources): GemsTabCounts {
  return {
    collections: collections.loading ? null : collections.total,
    wishlist: wishList.loading ? null : wishList.items.length,
    saved: uncollected.loading ? null : uncollected.items.length,
  };
}

export function gemsTabOptions(counts: GemsTabCounts) {
  return GEMS_TAB_ORDER.map((id) => ({
    id,
    label: counts[id] == null ? GEMS_TAB_TITLES[id] : `${GEMS_TAB_TITLES[id]} · ${counts[id]}`,
  }));
}
