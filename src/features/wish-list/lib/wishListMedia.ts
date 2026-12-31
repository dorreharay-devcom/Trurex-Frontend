import type { WishListItemRow } from '~/features/wish-list/api/types';
import { WISH_LIST_MAX_MEDIA } from '~/features/wish-list/config/media';
import type { WishListMedia, WishListStorageFiles } from '~/features/wish-list/types/media';
import { rexMediaCoverPath } from '~/shared/lib/media/rexMedia';
import type { Recommendation } from '~/shared/types/recommendation';
import type { RexVideo } from '~/shared/types/rexMedia';

export const NO_WISH_LIST_MEDIA: WishListMedia = { photoPaths: [], videos: [] };

export function limitWishListMedia({ photoPaths, videos }: WishListMedia): WishListMedia {
  const photos = photoPaths.slice(0, WISH_LIST_MAX_MEDIA);
  return { photoPaths: photos, videos: videos.slice(0, WISH_LIST_MAX_MEDIA - photos.length) };
}

export function wishListMediaFromRex(
  rex: Pick<Recommendation, 'photoPaths' | 'photoPath'>,
  detail: { photo_paths: string[]; videos: RexVideo[] } | null | undefined,
): WishListMedia {
  const photoPaths =
    detail?.photo_paths ?? rex.photoPaths ?? (rex.photoPath ? [rex.photoPath] : []);
  return limitWishListMedia({ photoPaths, videos: detail?.videos ?? [] });
}

export function wishListItemMedia(
  item: Pick<WishListItemRow, 'photo_paths' | 'videos'>,
): WishListMedia {
  return { photoPaths: item.photo_paths, videos: item.videos };
}

export function wishListCoverPath({ photoPaths, videos }: WishListMedia): string | null {
  return rexMediaCoverPath(photoPaths, videos);
}

export function isOwnStoragePath(path: string, userId: string): boolean {
  return path.startsWith(`${userId}/`);
}

function mediaFiles({ photoPaths, videos }: WishListMedia): WishListStorageFiles {
  return {
    images: [...photoPaths, ...videos.map((video) => video.thumbnail_path)],
    videos: videos.map((video) => video.path),
  };
}

export function replacedOwnFiles(
  previous: WishListMedia,
  next: WishListMedia,
  userId: string,
): WishListStorageFiles {
  const before = mediaFiles(previous);
  const after = mediaFiles(next);
  const dropped = (paths: string[], kept: string[]) =>
    paths.filter((path) => isOwnStoragePath(path, userId) && !kept.includes(path));
  return {
    images: dropped(before.images, after.images),
    videos: dropped(before.videos, after.videos),
  };
}
