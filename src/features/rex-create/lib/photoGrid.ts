export type PhotoMoveOffset = -1 | 1;

export function canMovePhoto(count: number, index: number, offset: PhotoMoveOffset): boolean {
  const target = index + offset;
  return index >= 0 && index < count && target >= 0 && target < count;
}

export function movePhoto(
  paths: readonly string[],
  index: number,
  offset: PhotoMoveOffset,
): string[] {
  if (!canMovePhoto(paths.length, index, offset)) return [...paths];
  const target = index + offset;
  return paths.map((path, i) => {
    if (i === index) return paths[target]!;
    if (i === target) return paths[index]!;
    return path;
  });
}

export function replacePhoto(paths: readonly string[], index: number, path: string): string[] {
  return paths.map((current, i) => (i === index ? path : current));
}

export function photoLimitMessage(maxPhotos: number): string {
  return `You can upload a maximum of ${maxPhotos} photos per Rex.`;
}
