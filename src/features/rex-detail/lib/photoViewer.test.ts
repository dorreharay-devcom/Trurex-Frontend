import { describe, expect, it } from 'vitest';
import {
  clampPhotoIndex,
  containedPhotoFrame,
  isOutsidePhoto,
  resistOverscroll,
  rexHeroViewerPhotos,
  swipeTargetIndex,
  viewerPhotoArea,
  viewerPhotosFromPaths,
} from './photoViewer';

const SCREEN = { width: 400, height: 800 };

describe('clampPhotoIndex', () => {
  it('keeps the index inside the gallery', () => {
    expect(clampPhotoIndex(-1, 5)).toBe(0);
    expect(clampPhotoIndex(7, 5)).toBe(4);
    expect(clampPhotoIndex(2, 5)).toBe(2);
  });

  it('returns 0 for an empty gallery', () => {
    expect(clampPhotoIndex(3, 0)).toBe(0);
  });
});

describe('swipeTargetIndex', () => {
  const base = { index: 2, count: 5, width: 400 };

  it('stays on the photo after a short, slow drag', () => {
    expect(swipeTargetIndex({ ...base, translationX: -50, velocityX: -100 })).toBe(2);
  });

  it('goes to the next photo after a long drag to the left', () => {
    expect(swipeTargetIndex({ ...base, translationX: -150, velocityX: 0 })).toBe(3);
  });

  it('goes to the previous photo after a long drag to the right', () => {
    expect(swipeTargetIndex({ ...base, translationX: 150, velocityX: 0 })).toBe(1);
  });

  it('follows the flick direction over the drag direction', () => {
    expect(swipeTargetIndex({ ...base, translationX: -150, velocityX: 900 })).toBe(1);
  });

  it('stops at the first and last photos', () => {
    expect(swipeTargetIndex({ ...base, index: 0, translationX: 300, velocityX: 0 })).toBe(0);
    expect(swipeTargetIndex({ ...base, index: 4, translationX: -300, velocityX: 0 })).toBe(4);
  });

  it('only pages on velocity when the width is unknown', () => {
    expect(swipeTargetIndex({ ...base, width: 0, translationX: -300, velocityX: 0 })).toBe(2);
  });
});

describe('resistOverscroll', () => {
  it('passes positions inside the gallery through', () => {
    expect(resistOverscroll(1.5, 4)).toBe(1.5);
  });

  it('damps drags past either end', () => {
    expect(resistOverscroll(-0.4, 4)).toBeCloseTo(-0.1);
    expect(resistOverscroll(4.4, 4)).toBeCloseTo(4.1);
  });
});

describe('containedPhotoFrame', () => {
  it('letterboxes a landscape photo top and bottom', () => {
    expect(containedPhotoFrame(SCREEN, 2)).toEqual({ x: 0, y: 300, width: 400, height: 200 });
  });

  it('pillarboxes a tall photo left and right', () => {
    expect(containedPhotoFrame(SCREEN, 0.25)).toEqual({ x: 100, y: 0, width: 200, height: 800 });
  });
});

describe('viewerPhotoArea', () => {
  it('starts the photo below the top bar and ends it above the bottom inset', () => {
    expect(viewerPhotoArea(SCREEN, { top: 47, bottom: 34 })).toEqual({ top: 103, height: 663 });
  });

  it('keeps clear of the top bar without safe-area insets', () => {
    expect(viewerPhotoArea(SCREEN, { top: 0, bottom: 0 })).toEqual({ top: 56, height: 744 });
  });

  it('never returns a negative height', () => {
    expect(viewerPhotoArea({ width: 400, height: 40 }, { top: 47, bottom: 34 }).height).toBe(0);
  });
});

describe('isOutsidePhoto', () => {
  it('detects taps in the letterbox area', () => {
    expect(isOutsidePhoto({ x: 200, y: 100 }, SCREEN, 2)).toBe(true);
    expect(isOutsidePhoto({ x: 200, y: 700 }, SCREEN, 2)).toBe(true);
    expect(isOutsidePhoto({ x: 50, y: 400 }, SCREEN, 0.25)).toBe(true);
  });

  it('treats taps on the photo as inside', () => {
    expect(isOutsidePhoto({ x: 200, y: 400 }, SCREEN, 2)).toBe(false);
  });

  it('never dismisses before the photo size is known', () => {
    expect(isOutsidePhoto({ x: 0, y: 0 }, SCREEN, undefined)).toBe(false);
    expect(isOutsidePhoto({ x: 0, y: 0 }, SCREEN, Number.NaN)).toBe(false);
    expect(isOutsidePhoto({ x: 0, y: 0 }, SCREEN, 0)).toBe(false);
    expect(isOutsidePhoto({ x: 0, y: 0 }, { width: 0, height: 0 }, 2)).toBe(false);
  });
});

describe('viewerPhotosFromPaths', () => {
  it('maps each storage path to a viewer photo in order', () => {
    expect(viewerPhotosFromPaths(['a.jpg', 'b.jpg'])).toEqual([
      { storagePath: 'a.jpg' },
      { storagePath: 'b.jpg' },
    ]);
  });

  it('is empty without paths', () => {
    expect(viewerPhotosFromPaths([])).toEqual([]);
  });
});

describe('rexHeroViewerPhotos', () => {
  it('uses the gallery when there is one', () => {
    expect(
      rexHeroViewerPhotos({
        galleryPaths: ['a.jpg', 'b.jpg'],
        coverPath: 'c.jpg',
        coverHttp: null,
      }),
    ).toEqual([{ storagePath: 'a.jpg' }, { storagePath: 'b.jpg' }]);
  });

  it('falls back to the cover photo', () => {
    expect(
      rexHeroViewerPhotos({ galleryPaths: [], coverPath: null, coverHttp: 'https://x/y.jpg' }),
    ).toEqual([{ storagePath: null, remoteUri: 'https://x/y.jpg' }]);
  });

  it('is empty without any photo', () => {
    expect(rexHeroViewerPhotos({ galleryPaths: [], coverPath: null, coverHttp: null })).toEqual([]);
  });
});
