import { describe, expect, it } from 'vitest';
import {
  clampOffset,
  clampPhotoIndex,
  containedPhotoFrame,
  doubleTapZoom,
  isOutsidePhoto,
  isZoomedScale,
  pinchOffset,
  resistZoom,
  settledPinchZoom,
  zoomPanBounds,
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

describe('isZoomedScale', () => {
  it('ignores scales that round back to the fitted size', () => {
    expect(isZoomedScale(1)).toBe(false);
    expect(isZoomedScale(1.005)).toBe(false);
  });

  it('detects a zoomed photo', () => {
    expect(isZoomedScale(1.5)).toBe(true);
  });
});

describe('resistZoom', () => {
  it('passes scales inside the zoom range through', () => {
    expect(resistZoom(2)).toBe(2);
  });

  it('damps pinching past either limit', () => {
    expect(resistZoom(0.5)).toBeCloseTo(0.85);
    expect(resistZoom(6)).toBeCloseTo(4.6);
  });
});

describe('clampOffset', () => {
  it('keeps the offset within the bound in both directions', () => {
    expect(clampOffset(50, 30)).toBe(30);
    expect(clampOffset(-50, 30)).toBe(-30);
    expect(clampOffset(10, 30)).toBe(10);
  });
});

describe('zoomPanBounds', () => {
  it('lets a zoomed landscape photo pan sideways only', () => {
    expect(zoomPanBounds(SCREEN, 2, 2)).toEqual({ x: 200, y: 0 });
  });

  it('uses the whole area before the photo size is known', () => {
    expect(zoomPanBounds(SCREEN, undefined, 2)).toEqual({ x: 200, y: 400 });
  });

  it('does not pan at the fitted size', () => {
    expect(zoomPanBounds(SCREEN, 0.5, 1)).toEqual({ x: 0, y: 0 });
  });
});

describe('pinchOffset', () => {
  it('keeps the pinched point under the fingers', () => {
    expect(
      pinchOffset({ focal: 100, startFocal: 100, startOffset: 0, startScale: 1, scale: 2 }),
    ).toBe(-100);
  });

  it('follows the fingers when they move while pinching', () => {
    expect(
      pinchOffset({ focal: 150, startFocal: 100, startOffset: 0, startScale: 1, scale: 2 }),
    ).toBe(-50);
  });
});

describe('settledPinchZoom', () => {
  it('springs back to the fitted photo after pinching in', () => {
    expect(settledPinchZoom({ scale: 0.8, x: 10, y: 5 }, SCREEN, 2)).toEqual({
      scale: 1,
      x: 0,
      y: 0,
    });
  });

  it('settles at the maximum zoom and keeps the same centre', () => {
    expect(settledPinchZoom({ scale: 5, x: 100, y: 0 }, SCREEN, 2)).toEqual({
      scale: 4,
      x: 80,
      y: 0,
    });
  });

  it('pulls the photo back inside its edges', () => {
    expect(settledPinchZoom({ scale: 2, x: 500, y: 300 }, SCREEN, 2)).toEqual({
      scale: 2,
      x: 200,
      y: 0,
    });
  });
});

describe('doubleTapZoom', () => {
  it('zooms in on the tapped point', () => {
    expect(doubleTapZoom(1, { x: 100, y: 50 }, SCREEN, undefined)).toEqual({
      scale: 2.5,
      x: -150,
      y: -75,
    });
  });

  it('keeps the zoomed photo inside its edges', () => {
    expect(doubleTapZoom(1, { x: 200, y: -100 }, SCREEN, 2)).toEqual({
      scale: 2.5,
      x: -300,
      y: 0,
    });
  });

  it('zooms back out when already zoomed', () => {
    expect(doubleTapZoom(2, { x: 100, y: 50 }, SCREEN, 2)).toEqual({ scale: 1, x: 0, y: 0 });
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
