import { describe, expect, it } from 'vitest';
import {
  canMoveItem,
  findMediaSelection,
  mediaHint,
  mediaLimitMessage,
  moveItem,
} from './mediaGrid';

const PATHS = ['a.jpg', 'b.jpg', 'c.jpg'] as const;
const VIDEOS = [
  { path: 'v1.mp4', thumbnail_path: 't1.jpg' },
  { path: 'v2.mp4', thumbnail_path: 't2.jpg' },
];

describe('canMoveItem', () => {
  it('allows moves that stay inside the list', () => {
    expect(canMoveItem(3, 0, 1)).toBe(true);
    expect(canMoveItem(3, 2, -1)).toBe(true);
  });

  it('blocks moves past either end', () => {
    expect(canMoveItem(3, 0, -1)).toBe(false);
    expect(canMoveItem(3, 2, 1)).toBe(false);
  });

  it('blocks moves for an index outside the list', () => {
    expect(canMoveItem(3, -1, 1)).toBe(false);
    expect(canMoveItem(3, 3, -1)).toBe(false);
    expect(canMoveItem(0, 0, 1)).toBe(false);
  });
});

describe('moveItem', () => {
  it('moves an item one step to the right', () => {
    expect(moveItem(PATHS, 0, 1)).toEqual(['b.jpg', 'a.jpg', 'c.jpg']);
  });

  it('moves an item one step to the left', () => {
    expect(moveItem(PATHS, 2, -1)).toEqual(['a.jpg', 'c.jpg', 'b.jpg']);
  });

  it('moves videos the same way', () => {
    expect(moveItem(VIDEOS, 1, -1)).toEqual([VIDEOS[1], VIDEOS[0]]);
  });

  it('returns an unchanged copy when the move would leave the list', () => {
    const result = moveItem(PATHS, 0, -1);
    expect(result).toEqual([...PATHS]);
    expect(result).not.toBe(PATHS);
  });
});

describe('findMediaSelection', () => {
  it('finds a photo by path with its place among the photos', () => {
    expect(findMediaSelection(PATHS, VIDEOS, 'b.jpg')).toEqual({
      kind: 'photo',
      path: 'b.jpg',
      index: 1,
      count: 3,
    });
  });

  it('finds a video by path with its place among the videos', () => {
    expect(findMediaSelection(PATHS, VIDEOS, 'v2.mp4')).toEqual({
      kind: 'video',
      path: 'v2.mp4',
      index: 1,
      count: 2,
    });
  });

  it('returns null when nothing or a removed item is selected', () => {
    expect(findMediaSelection(PATHS, VIDEOS, null)).toBeNull();
    expect(findMediaSelection(PATHS, VIDEOS, 'gone.jpg')).toBeNull();
  });
});

describe('mediaLimitMessage', () => {
  it('names the limit for photos only', () => {
    expect(mediaLimitMessage(1, ['photo'])).toBe('You can add up to 1 photo per Rex.');
  });

  it('uses a neutral word when several kinds are allowed', () => {
    expect(mediaLimitMessage(10, ['photo', 'video'])).toBe('You can add up to 10 files per Rex.');
  });
});

describe('mediaHint', () => {
  it('explains what can be added while the grid is empty', () => {
    expect(mediaHint(0, 10, ['photo', 'video'])).toBe('Add up to 10 photos and videos.');
    expect(mediaHint(0, 1, ['photo'])).toBe('Add up to 1 photo.');
  });

  it('shows progress once something is added', () => {
    expect(mediaHint(3, 10, ['photo', 'video'])).toBe('3 of 10 added');
  });
});
