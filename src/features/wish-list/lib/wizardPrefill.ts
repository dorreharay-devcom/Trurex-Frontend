import type { ProductBrandRexRow } from '~/features/wish-list/api/types';
import { limitWishListMedia } from '~/features/wish-list/lib/wishListMedia';
import type { WishListWizardPrefill } from '~/features/wish-list/types/wizardPrefill';

export function productRexWizardPrefill(row: ProductBrandRexRow): WishListWizardPrefill {
  return {
    kind: 'fromRex',
    sourceRexId: row.id,
    brandName: row.brand_name,
    productName: row.product_name,
    media: limitWishListMedia({ photoPaths: row.photo_paths, videos: [] }),
  };
}
