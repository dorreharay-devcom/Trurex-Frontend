import { describe, expect, it } from 'vitest';
import type { ProductBrandRexRow } from '~/features/wish-list/api/types';
import { productRexWizardPrefill } from '~/features/wish-list/lib/wizardPrefill';

const productRex: ProductBrandRexRow = {
  id: 'rex-1',
  author_id: 'author-1',
  author_handle: 'maker',
  author_display_name: 'Maker',
  author_avatar_url: null,
  author_verified: false,
  brand_name: 'Aesop',
  product_name: 'Hand Balm',
  review: null,
  score_value_for_money: null,
  question_answers: {},
  photo_paths: ['p1', 'p2', 'p3', 'p4'],
  created_at: '2026-12-01T00:00:00Z',
};

describe('productRexWizardPrefill', () => {
  it('prefills the wizard from a product rex with at most three photos', () => {
    expect(productRexWizardPrefill(productRex)).toEqual({
      kind: 'fromRex',
      sourceRexId: 'rex-1',
      brandName: 'Aesop',
      productName: 'Hand Balm',
      media: { photoPaths: ['p1', 'p2', 'p3'], videos: [] },
    });
  });
});
