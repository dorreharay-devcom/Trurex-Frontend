import type { ProductBrandRexRow } from '~/features/wish-list/api/types';
import {
  limitWishListMedia,
  NO_WISH_LIST_MEDIA,
  wishListItemMedia,
} from '~/features/wish-list/lib/wishListMedia';
import type { WishListMedia } from '~/features/wish-list/types/media';
import type { WishListWizardPrefill } from '~/features/wish-list/types/wizardPrefill';

export type WishListWizardValues = {
  brandName: string;
  productName: string;
  size: string;
  colour: string;
  note: string;
  media: WishListMedia;
  tags: readonly string[];
};

const BLANK_WIZARD_VALUES: WishListWizardValues = {
  brandName: '',
  productName: '',
  size: '',
  colour: '',
  note: '',
  media: NO_WISH_LIST_MEDIA,
  tags: [],
};

export function productRexWizardPrefill(row: ProductBrandRexRow): WishListWizardPrefill {
  return {
    kind: 'fromRex',
    sourceRexId: row.id,
    brandName: row.brand_name,
    productName: row.product_name,
    media: limitWishListMedia({ photoPaths: row.photo_paths, videos: [] }),
  };
}

export function wishListWizardValues(prefill: WishListWizardPrefill | null): WishListWizardValues {
  if (prefill?.kind === 'edit') {
    const { item } = prefill;
    return {
      brandName: item.brand_name,
      productName: item.product_name ?? '',
      size: item.size ?? '',
      colour: item.colour ?? '',
      note: item.note ?? '',
      media: wishListItemMedia(item),
      tags: item.tags,
    };
  }
  if (prefill?.kind === 'fromRex') {
    return {
      ...BLANK_WIZARD_VALUES,
      brandName: prefill.brandName,
      productName: prefill.productName ?? '',
      media: prefill.media,
    };
  }
  return BLANK_WIZARD_VALUES;
}
