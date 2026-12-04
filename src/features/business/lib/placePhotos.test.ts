import { describe, expect, it } from 'vitest';
import {
  fillsHeaderPhotoGrid,
  headerPhotoGridRows,
  pickBusinessHeaderPhotos,
} from '~/features/business/lib/placePhotos';
import type { PlaceRexRow } from '~/features/business/types/placeRex';

function rexWithPhotos(photo_paths: string[]): PlaceRexRow {
  return { photo_paths } as PlaceRexRow;
}

describe('pickBusinessHeaderPhotos', () => {
  it('takes the first photo of the first four rexes and skips blanks', () => {
    expect(
      pickBusinessHeaderPhotos([
        rexWithPhotos(['a.jpg', 'a2.jpg']),
        rexWithPhotos([]),
        rexWithPhotos(['  ']),
        rexWithPhotos(['b.jpg']),
        rexWithPhotos(['c.jpg']),
      ]),
    ).toEqual(['a.jpg', 'b.jpg']);
  });
});

describe('fillsHeaderPhotoGrid', () => {
  it('fills the grid when every row is complete', () => {
    expect(fillsHeaderPhotoGrid(2)).toBe(true);
    expect(fillsHeaderPhotoGrid(4)).toBe(true);
  });

  it('leaves a gap with an odd number of photos', () => {
    expect(fillsHeaderPhotoGrid(1)).toBe(false);
    expect(fillsHeaderPhotoGrid(3)).toBe(false);
  });

  it('has nothing to fill without photos', () => {
    expect(fillsHeaderPhotoGrid(0)).toBe(false);
  });
});

describe('headerPhotoGridRows', () => {
  it('splits photos into rows of two and keeps their gallery index', () => {
    expect(headerPhotoGridRows(['a', 'b', 'c', 'd'])).toEqual([
      [
        { path: 'a', index: 0 },
        { path: 'b', index: 1 },
      ],
      [
        { path: 'c', index: 2 },
        { path: 'd', index: 3 },
      ],
    ]);
  });

  it('is empty without photos', () => {
    expect(headerPhotoGridRows([])).toEqual([]);
  });
});
