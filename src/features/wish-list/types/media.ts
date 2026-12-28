import type { RexVideo } from '~/shared/types/rexMedia';

export type WishListMedia = {
  photoPaths: string[];
  videos: RexVideo[];
};

export type WishListStorageFiles = {
  images: string[];
  videos: string[];
};
