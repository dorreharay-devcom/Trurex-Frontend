import type { WishListStepId } from '~/features/wish-list/config/steps';

export type WishListStepState = {
  brandName: string;
  mediaUploading: boolean;
};

const STEP_GUARDS: Record<WishListStepId, (state: WishListStepState) => boolean> = {
  details: (state) => state.brandName.trim().length > 0,
  media: (state) => !state.mediaUploading,
  confirm: (state) => !state.mediaUploading,
};

export function canProceedWishListStep(stepId: WishListStepId, state: WishListStepState): boolean {
  return STEP_GUARDS[stepId](state);
}
