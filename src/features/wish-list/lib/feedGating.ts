import { PRODUCT_BRAND_SUBCATEGORY_CODE } from '~/features/wish-list/config/rexBridge';

export function canOfferAddToWishList(subcategoryCode: string | null | undefined): boolean {
  return subcategoryCode === PRODUCT_BRAND_SUBCATEGORY_CODE;
}
