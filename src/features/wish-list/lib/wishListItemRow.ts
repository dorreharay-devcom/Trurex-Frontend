import type { WishListItemRow } from '~/features/wish-list/api/types';
import { coerceStringList, isPlainObject, unknownAsArray } from '~/shared/lib/data/guards';
import { coerceRexVideos } from '~/shared/lib/media/rexMedia';

function toWishListItem(row: Record<string, unknown>): WishListItemRow {
  return {
    ...(row as unknown as WishListItemRow),
    photo_paths: coerceStringList(row.photo_paths),
    videos: coerceRexVideos(row.videos),
  };
}

export function toWishListItems(data: unknown): WishListItemRow[] {
  return unknownAsArray<unknown>(data).filter(isPlainObject).map(toWishListItem);
}
