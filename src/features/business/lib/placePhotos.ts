import type { PlaceRexRow } from '~/features/business/types/placeRex';

const MAX_HEADER_PHOTOS = 4;
const HEADER_GRID_COLUMNS = 2;

export type HeaderGridPhoto = { path: string; index: number };

export function pickBusinessHeaderPhotos(rows: readonly PlaceRexRow[]): string[] {
  return rows
    .slice(0, MAX_HEADER_PHOTOS)
    .map(({ photo_paths: [coverPath] }) => coverPath)
    .filter((path): path is string => Boolean(path?.trim()));
}

export function fillsHeaderPhotoGrid(count: number): boolean {
  return count > 0 && count % HEADER_GRID_COLUMNS === 0;
}

export function headerPhotoGridRows(paths: readonly string[]): HeaderGridPhoto[][] {
  const photos = paths.map((path, index) => ({ path, index }));
  const rowCount = Math.ceil(photos.length / HEADER_GRID_COLUMNS);
  return Array.from({ length: rowCount }, (_, row) =>
    photos.slice(row * HEADER_GRID_COLUMNS, (row + 1) * HEADER_GRID_COLUMNS),
  );
}
