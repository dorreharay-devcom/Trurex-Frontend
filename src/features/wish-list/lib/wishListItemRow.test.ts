import { describe, expect, it } from 'vitest';
import { toWishListItems } from '~/features/wish-list/lib/wishListItemRow';

describe('toWishListItems', () => {
  it('reads photo_paths as a clean list', () => {
    const [item] = toWishListItems([
      { id: 'w1', brand_name: 'Aesop', photo_paths: ['u/1.jpg', ' ', 'u/2.jpg'] },
    ]);
    expect(item?.id).toBe('w1');
    expect(item?.photo_paths).toEqual(['u/1.jpg', 'u/2.jpg']);
  });

  it('reads videos in the rex video shape and drops incomplete ones', () => {
    const [item] = toWishListItems([
      {
        id: 'w1',
        videos: [{ path: 'u/v.mp4', thumbnail_path: 'u/v.jpg' }, { path: 'u/broken.mp4' }],
      },
    ]);
    expect(item?.videos).toEqual([{ path: 'u/v.mp4', thumbnail_path: 'u/v.jpg' }]);
  });

  it('defaults missing or malformed photo_paths to an empty list', () => {
    const items = toWishListItems([
      { id: 'w1', photo_paths: null },
      { id: 'w2', photo_path: 'legacy.jpg' },
    ]);
    expect(items.map((item) => item.photo_paths)).toEqual([[], []]);
    expect(items.map((item) => item.videos)).toEqual([[], []]);
  });

  it('drops non-object rows and treats a single row as a one-item list', () => {
    expect(toWishListItems([null, 'x', { id: 'w1' }]).map((item) => item.id)).toEqual(['w1']);
    expect(toWishListItems({ id: 'w1' }).map((item) => item.id)).toEqual(['w1']);
    expect(toWishListItems(null)).toEqual([]);
  });
});
