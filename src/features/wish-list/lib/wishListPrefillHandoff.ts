import type { WishListWizardPrefill } from '~/features/wish-list/types/wizardPrefill';
import { createHandoff } from '~/shared/lib/navigation/handoff';

export const wishListPrefillHandoff = createHandoff<WishListWizardPrefill>();
