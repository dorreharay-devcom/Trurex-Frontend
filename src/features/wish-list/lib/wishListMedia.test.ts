import { describe, expect, it } from 'vitest';
import {
  isOwnStoragePath,
  limitWishListMedia,
  replacedOwnFiles,
  wishListCoverPath,
  wishListItemMedia,
  wishListMediaFromRex,
} from '~/features/wish-list/lib/wishListMedia';

const video = (name: string, owner = 'me') => ({
  path: `${owner}/${name}.mp4`,
  thumbnail_path: `${owner}/${name}.jpg`,
});

describe('limitWishListMedia', () => {
  it('keeps three items in total, photos first', () => {
    expect(
      limitWishListMedia({ photoPaths: ['p1', 'p2'], videos: [video('v1'), video('v2')] }),
    ).toEqual({ photoPaths: ['p1', 'p2'], videos: [video('v1')] });
    expect(
      limitWishListMedia({ photoPaths: ['p1', 'p2', 'p3', 'p4'], videos: [video('v1')] }),
    ).toEqual({ photoPaths: ['p1', 'p2', 'p3'], videos: [] });
    expect(limitWishListMedia({ photoPaths: [], videos: [video('v1')] })).toEqual({
      photoPaths: [],
      videos: [video('v1')],
    });
  });
});

describe('wishListMediaFromRex', () => {
  it('prefers the loaded rex detail, including its videos', () => {
    expect(
      wishListMediaFromRex(
        { photoPaths: ['feed'], photoPath: 'feed' },
        { photo_paths: ['a', 'b'], videos: [video('v1', 'author'), video('v2', 'author')] },
      ),
    ).toEqual({ photoPaths: ['a', 'b'], videos: [video('v1', 'author')] });
  });

  it('falls back to the card photos, then the single cover photo', () => {
    expect(wishListMediaFromRex({ photoPaths: ['a', 'b'], photoPath: 'a' }, null)).toEqual({
      photoPaths: ['a', 'b'],
      videos: [],
    });
    expect(wishListMediaFromRex({ photoPath: 'cover' }, undefined)).toEqual({
      photoPaths: ['cover'],
      videos: [],
    });
    expect(wishListMediaFromRex({ photoPath: null }, null)).toEqual({
      photoPaths: [],
      videos: [],
    });
  });
});

describe('wishListCoverPath', () => {
  it('uses the first photo, then the first video thumbnail', () => {
    const item = { photo_paths: ['p1'], videos: [video('v1')] };
    expect(wishListCoverPath(wishListItemMedia(item))).toBe('p1');
    expect(wishListCoverPath({ photoPaths: [], videos: [video('v1')] })).toBe('me/v1.jpg');
    expect(wishListCoverPath({ photoPaths: [], videos: [] })).toBeNull();
  });
});

describe('isOwnStoragePath', () => {
  it('matches only the user folder', () => {
    expect(isOwnStoragePath('me/a.jpg', 'me')).toBe(true);
    expect(isOwnStoragePath('author/a.jpg', 'me')).toBe(false);
    expect(isOwnStoragePath('meh/a.jpg', 'me')).toBe(false);
  });
});

describe('replacedOwnFiles', () => {
  it('lists own files the update dropped, per bucket', () => {
    expect(
      replacedOwnFiles(
        { photoPaths: ['me/p1.jpg', 'me/p2.jpg'], videos: [video('v1'), video('v2')] },
        { photoPaths: ['me/p2.jpg'], videos: [video('v2')] },
        'me',
      ),
    ).toEqual({ images: ['me/p1.jpg', 'me/v1.jpg'], videos: ['me/v1.mp4'] });
  });

  it('never lists files from someone else’s folder', () => {
    expect(
      replacedOwnFiles(
        { photoPaths: ['author/p1.jpg'], videos: [video('v1', 'author')] },
        { photoPaths: [], videos: [] },
        'me',
      ),
    ).toEqual({ images: [], videos: [] });
  });

  it('is empty when nothing was removed', () => {
    const media = { photoPaths: ['me/p1.jpg'], videos: [video('v1')] };
    expect(replacedOwnFiles(media, media, 'me')).toEqual({ images: [], videos: [] });
  });
});
