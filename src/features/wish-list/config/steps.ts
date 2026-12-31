export const WISH_LIST_STEP_ORDER = ['details', 'photo', 'confirm'] as const;

export type WishListStepId = (typeof WISH_LIST_STEP_ORDER)[number];
