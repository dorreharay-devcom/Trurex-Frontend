import type { RexMediaKind, RexVideo } from '~/shared/types/rexMedia';

export type MediaMoveOffset = -1 | 1;

export type MediaSelection = {
  kind: RexMediaKind;
  path: string;
  index: number;
  count: number;
};

export function canMoveItem(count: number, index: number, offset: MediaMoveOffset): boolean {
  const target = index + offset;
  return index >= 0 && index < count && target >= 0 && target < count;
}

export function moveItem<T>(items: readonly T[], index: number, offset: MediaMoveOffset): T[] {
  if (!canMoveItem(items.length, index, offset)) return [...items];
  const target = index + offset;
  return items.map((item, i) => {
    if (i === index) return items[target]!;
    if (i === target) return items[index]!;
    return item;
  });
}

export function findMediaSelection(
  photos: readonly string[],
  videos: readonly RexVideo[],
  path: string | null,
): MediaSelection | null {
  if (path == null) return null;
  const photoIndex = photos.indexOf(path);
  if (photoIndex >= 0) {
    return { kind: 'photo', path, index: photoIndex, count: photos.length };
  }
  const videoIndex = videos.findIndex((video) => video.path === path);
  if (videoIndex >= 0) {
    return { kind: 'video', path, index: videoIndex, count: videos.length };
  }
  return null;
}

const KIND_NOUNS: Record<RexMediaKind, { one: string; many: string }> = {
  photo: { one: 'photo', many: 'photos' },
  video: { one: 'video', many: 'videos' },
};

function joinWithAnd(words: readonly string[]): string {
  if (words.length <= 1) return words.join('');
  return `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`;
}

export function mediaHint(count: number, maxItems: number, kinds: readonly RexMediaKind[]): string {
  if (count > 0) return `${count} of ${maxItems} added`;
  const form = maxItems === 1 ? 'one' : 'many';
  return `Add up to ${maxItems} ${joinWithAnd(kinds.map((kind) => KIND_NOUNS[kind][form]))}.`;
}

export function mediaNoun(kinds: readonly RexMediaKind[]): string {
  return kinds.length > 1 ? 'files' : 'photos';
}

export function mediaLimitMessage(maxItems: number, kinds: readonly RexMediaKind[]): string {
  const noun = mediaNoun(kinds);
  return `You can add up to ${maxItems} ${maxItems === 1 ? noun.slice(0, -1) : noun} per Rex.`;
}
