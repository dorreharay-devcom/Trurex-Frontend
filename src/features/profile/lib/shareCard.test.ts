import { describe, expect, it } from 'vitest';
import {
  SHARE_CARD_SIZE,
  shareCardPreviewHeight,
  shareCardPreviewWidth,
  shareCardScale,
  shareLinkLabel,
} from '~/features/profile/lib/shareCard';

describe('profile share card', () => {
  it('caps the preview on a regular phone', () => {
    expect(shareCardPreviewWidth({ width: 390, height: 844 }, { top: 47, bottom: 34 })).toBe(240);
  });

  it('shrinks the preview to fit a short phone', () => {
    expect(shareCardPreviewWidth({ width: 375, height: 667 }, { top: 20, bottom: 0 })).toBe(218);
  });

  it('shrinks the preview to fit a narrow window', () => {
    expect(shareCardPreviewWidth({ width: 300, height: 900 }, { top: 0, bottom: 0 })).toBe(212);
  });

  it('never goes below the minimum preview width', () => {
    expect(shareCardPreviewWidth({ width: 320, height: 400 }, { top: 0, bottom: 0 })).toBe(150);
  });

  it('keeps the card aspect ratio when scaling', () => {
    expect(shareCardPreviewHeight(SHARE_CARD_SIZE.width)).toBe(SHARE_CARD_SIZE.height);
    expect(shareCardPreviewHeight(180)).toBe(320);
    expect(shareCardScale(180)).toBe(0.5);
  });

  it('formats the link without its scheme or trailing slash', () => {
    expect(shareLinkLabel('https://app.trurex.com/user/lou')).toBe('app.trurex.com/user/lou');
    expect(shareLinkLabel('http://localhost:8081/user/lou/')).toBe('localhost:8081/user/lou');
  });
});
