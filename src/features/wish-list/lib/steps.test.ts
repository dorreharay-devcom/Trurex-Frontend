import { describe, expect, it } from 'vitest';
import { canProceedWishListStep } from '~/features/wish-list/lib/steps';

describe('canProceedWishListStep', () => {
  it('needs a brand name before leaving the details step', () => {
    expect(canProceedWishListStep('details', { brandName: '  ', mediaUploading: false })).toBe(
      false,
    );
    expect(canProceedWishListStep('details', { brandName: 'Aesop', mediaUploading: true })).toBe(
      true,
    );
  });

  it('waits for uploads to finish on the media and confirm steps', () => {
    expect(canProceedWishListStep('media', { brandName: '', mediaUploading: true })).toBe(false);
    expect(canProceedWishListStep('confirm', { brandName: '', mediaUploading: true })).toBe(false);
    expect(canProceedWishListStep('media', { brandName: '', mediaUploading: false })).toBe(true);
    expect(canProceedWishListStep('confirm', { brandName: '', mediaUploading: false })).toBe(true);
  });
});
