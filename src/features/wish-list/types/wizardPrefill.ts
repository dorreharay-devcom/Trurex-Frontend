import type { WishListItemRow } from '~/features/wish-list/api/types';
import type { WishListMedia } from '~/features/wish-list/types/media';

export type WishListWizardPrefill =
  | {
      kind: 'fromRex';
      sourceRexId: string;
      brandName: string;
      productName: string | null;
      media: WishListMedia;
    }
  | { kind: 'edit'; item: WishListItemRow };
