import { describe, expect, it } from 'vitest';
import type { ProductBrandRexRow, WishListItemRow } from '~/features/wish-list/api/types';
import {
  productRexWizardPrefill,
  wishListWizardValues,
} from '~/features/wish-list/lib/wizardPrefill';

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

const savedItem: WishListItemRow = {
  id: 'item-1',
  brand_name: 'Aesop',
  product_name: null,
  size: '75ml',
  colour: null,
  note: 'For the office',
  tags: ['gift'],
  photo_paths: ['me/p1'],
  videos: [],
  source_rex_id: null,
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

describe('wishListWizardValues', () => {
  it('starts a new item blank', () => {
    expect(wishListWizardValues(null)).toEqual({
      brandName: '',
      productName: '',
      size: '',
      colour: '',
      note: '',
      media: { photoPaths: [], videos: [] },
      tags: [],
    });
  });

  it('fills in every field of the item being edited, blanking the missing ones', () => {
    expect(wishListWizardValues({ kind: 'edit', item: savedItem })).toEqual({
      brandName: 'Aesop',
      productName: '',
      size: '75ml',
      colour: '',
      note: 'For the office',
      media: { photoPaths: ['me/p1'], videos: [] },
      tags: ['gift'],
    });
  });

  it('takes only the brand, product and media from a rex', () => {
    expect(wishListWizardValues(productRexWizardPrefill(productRex))).toEqual({
      brandName: 'Aesop',
      productName: 'Hand Balm',
      size: '',
      colour: '',
      note: '',
      media: { photoPaths: ['p1', 'p2', 'p3'], videos: [] },
      tags: [],
    });
  });
});
