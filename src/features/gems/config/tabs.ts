export const GEMS_TAB = {
  collections: 'collections',
  wishlist: 'wishlist',
  unsorted: 'unsorted',
} as const;

export type GemsTab = (typeof GEMS_TAB)[keyof typeof GEMS_TAB];

export const GEMS_TAB_TITLES: Record<GemsTab, string> = {
  collections: 'Collections',
  wishlist: 'Wishlist',
  unsorted: 'Unsorted',
};

export const GEMS_TAB_ORDER = [GEMS_TAB.collections, GEMS_TAB.wishlist, GEMS_TAB.unsorted];
