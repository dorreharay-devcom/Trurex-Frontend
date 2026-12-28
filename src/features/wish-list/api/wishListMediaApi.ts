import { isOwnStoragePath } from '~/features/wish-list/lib/wishListMedia';
import type { WishListMedia, WishListStorageFiles } from '~/features/wish-list/types/media';
import { Backend } from '~/shared/api/client';
import { REX_IMAGES_BUCKET, REX_VIDEOS_BUCKET } from '~/shared/config/app';
import { throwRpcIfFailed } from '~/shared/lib/errors/restriction';
import { generateUserStoragePath } from '~/shared/lib/media/photos/photoUtils';

async function ownCopy(bucket: string, path: string, userId: string): Promise<string> {
  if (isOwnStoragePath(path, userId)) return path;
  const copyPath = generateUserStoragePath(userId, path);
  throwRpcIfFailed(await Backend.storage.from(bucket).copy(path, copyPath));
  return copyPath;
}

async function removeFrom(bucket: string, paths: string[]): Promise<void> {
  if (paths.length > 0) await Backend.storage.from(bucket).remove(paths);
}

export const WishListMediaApi = {
  copyToUserFolder: async (
    { photoPaths, videos }: WishListMedia,
    userId: string,
  ): Promise<WishListMedia> => ({
    photoPaths: await Promise.all(
      photoPaths.map((path) => ownCopy(REX_IMAGES_BUCKET, path, userId)),
    ),
    videos: await Promise.all(
      videos.map(async (video) => ({
        path: await ownCopy(REX_VIDEOS_BUCKET, video.path, userId),
        thumbnail_path: await ownCopy(REX_IMAGES_BUCKET, video.thumbnail_path, userId),
      })),
    ),
  }),

  removeFiles: async ({ images, videos }: WishListStorageFiles): Promise<void> => {
    await Promise.allSettled([
      removeFrom(REX_IMAGES_BUCKET, images),
      removeFrom(REX_VIDEOS_BUCKET, videos),
    ]);
  },
};
