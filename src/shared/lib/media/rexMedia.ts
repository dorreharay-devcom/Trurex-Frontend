import type { RexMediaItem, RexVideo } from '~/shared/types/rexMedia';
import { isNonEmptyString, isPlainObject } from '~/shared/lib/data/guards';

function isRexVideo(value: unknown): value is RexVideo {
  return (
    isPlainObject(value) && isNonEmptyString(value.path) && isNonEmptyString(value.thumbnail_path)
  );
}

export function coerceRexVideos(value: unknown): RexVideo[] {
  if (!Array.isArray(value)) return [];
  return value.filter(isRexVideo).map(({ path, thumbnail_path }) => ({
    path: path.trim(),
    thumbnail_path: thumbnail_path.trim(),
  }));
}

export function rexMediaItems(
  photoPaths: readonly string[],
  videos: readonly RexVideo[],
): RexMediaItem[] {
  return [
    ...photoPaths.map((path) => ({ kind: 'photo' as const, path })),
    ...videos.map((video) => ({
      kind: 'video' as const,
      path: video.path,
      thumbnailPath: video.thumbnail_path,
    })),
  ];
}

export function rexMediaPreviewPath(item: RexMediaItem): string {
  return item.kind === 'video' ? item.thumbnailPath : item.path;
}

export function rexMediaCoverPath(
  photoPaths: readonly string[],
  videos: readonly RexVideo[],
): string | null {
  const [cover] = rexMediaItems(photoPaths, videos);
  return cover ? rexMediaPreviewPath(cover) : null;
}

export function rexMediaItemsKey(items: readonly RexMediaItem[]): string {
  return items.map((item) => item.path).join('\u0000');
}
