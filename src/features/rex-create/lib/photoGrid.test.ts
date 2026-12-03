import { describe, expect, it } from 'vitest';
import { canMovePhoto, movePhoto, photoLimitMessage, replacePhoto } from './photoGrid';

const PATHS = ['a.jpg', 'b.jpg', 'c.jpg'] as const;

describe('canMovePhoto', () => {
  it('allows moves that stay inside the list', () => {
    expect(canMovePhoto(3, 0, 1)).toBe(true);
    expect(canMovePhoto(3, 2, -1)).toBe(true);
  });

  it('blocks moves past either end', () => {
    expect(canMovePhoto(3, 0, -1)).toBe(false);
    expect(canMovePhoto(3, 2, 1)).toBe(false);
  });

  it('blocks moves for an index outside the list', () => {
    expect(canMovePhoto(3, -1, 1)).toBe(false);
    expect(canMovePhoto(3, 3, -1)).toBe(false);
    expect(canMovePhoto(0, 0, 1)).toBe(false);
  });
});

describe('movePhoto', () => {
  it('moves a photo one step to the right', () => {
    expect(movePhoto(PATHS, 0, 1)).toEqual(['b.jpg', 'a.jpg', 'c.jpg']);
  });

  it('moves a photo one step to the left', () => {
    expect(movePhoto(PATHS, 2, -1)).toEqual(['a.jpg', 'c.jpg', 'b.jpg']);
  });

  it('returns an unchanged copy when the move would leave the list', () => {
    const result = movePhoto(PATHS, 0, -1);
    expect(result).toEqual([...PATHS]);
    expect(result).not.toBe(PATHS);
  });
});

describe('replacePhoto', () => {
  it('swaps in the new path at the given position only', () => {
    expect(replacePhoto(PATHS, 1, 'new.jpg')).toEqual(['a.jpg', 'new.jpg', 'c.jpg']);
  });

  it('leaves the list unchanged for an index outside it', () => {
    expect(replacePhoto(PATHS, 5, 'new.jpg')).toEqual([...PATHS]);
  });
});

describe('photoLimitMessage', () => {
  it('names the limit', () => {
    expect(photoLimitMessage(10)).toBe('You can upload a maximum of 10 photos per Rex.');
  });
});
