import { describe, expect, it } from 'vitest';
import {
  canProceedForStep,
  getActiveCreateRecSteps,
  parseCreateStepParam,
  resolveStepIdAfterStepsChange,
  suggestedCategoryFromSearch,
  type CanProceedDeps,
} from '~/features/rex-create/lib/steps';
import { SEARCH_MODE, STEP_ID } from '~/features/rex-create/types/create';

describe('parseCreateStepParam', () => {
  it('keeps a known step and drops anything else', () => {
    expect(parseCreateStepParam(STEP_ID.category)).toBe(STEP_ID.category);
    expect(parseCreateStepParam('checkout')).toBeNull();
    expect(parseCreateStepParam('')).toBeNull();
    expect(parseCreateStepParam(undefined)).toBeNull();
  });
});

const baseDeps = (): CanProceedDeps => ({
  searchMode: SEARCH_MODE.select,
  manualName: '',
  manualAddress: '',
  manualGeotag: null,
  onlineName: '',
  selectedSearchPlace: null,
  selectedCategoryId: null,
  selectedCircleIds: new Set(),
  privateRex: false,
  selectedSubcategoryCode: null,
  brandName: '',
  mediaUploading: false,
});

describe('create steps', () => {
  it('includes subcategory step when needed', () => {
    expect(getActiveCreateRecSteps(null, true, null)).not.toContain(STEP_ID.type);
    expect(getActiveCreateRecSteps('food', true, null)).toContain(STEP_ID.type);
    expect(getActiveCreateRecSteps('food', false, null)).not.toContain(STEP_ID.type);
  });

  it('includes brand/product step only for retail_shopping product_or_brand', () => {
    expect(getActiveCreateRecSteps('retail_shopping', true, 'product_or_brand')).toContain(
      STEP_ID.brandProduct,
    );
    expect(getActiveCreateRecSteps('retail_shopping', true, 'shop_or_store')).not.toContain(
      STEP_ID.brandProduct,
    );
    expect(getActiveCreateRecSteps('food', true, 'product_or_brand')).not.toContain(
      STEP_ID.brandProduct,
    );
  });

  it('suggests category from search place', () => {
    expect(suggestedCategoryFromSearch(SEARCH_MODE.manual, null)).toBeNull();
    expect(
      suggestedCategoryFromSearch(SEARCH_MODE.select, {
        id: 'p',
        name: 'x',
        categoryCode: 'food_drink',
      } as never),
    ).toBe('food_drink');
    expect(
      suggestedCategoryFromSearch(SEARCH_MODE.select, {
        id: 'p',
        name: 'x',
        categoryId: 'local_code',
      } as never),
    ).toBe('local_code');
    expect(
      suggestedCategoryFromSearch(SEARCH_MODE.select, {
        id: 'p',
        name: 'x',
        categoryId: '550e8400-e29b-41d4-a716-446655440000',
      } as never),
    ).toBeNull();
  });

  it('guards proceed per step', () => {
    const d = baseDeps();
    expect(canProceedForStep(STEP_ID.search, d)).toBe(false);
    d.selectedSearchPlace = { id: 'p', name: 'Cafe' } as never;
    expect(canProceedForStep(STEP_ID.search, d)).toBe(true);
    d.searchMode = SEARCH_MODE.online;
    d.onlineName = 'shop';
    expect(canProceedForStep(STEP_ID.search, d)).toBe(true);
    d.searchMode = SEARCH_MODE.manual;
    d.manualName = 'n';
    d.manualAddress = 'a';
    d.manualGeotag = { lat: 1, lng: 2 };
    expect(canProceedForStep(STEP_ID.search, d)).toBe(true);
    d.selectedCategoryId = 'food';
    expect(canProceedForStep(STEP_ID.category, d)).toBe(true);
    expect(canProceedForStep(STEP_ID.type, d)).toBe(false);
    d.selectedSubcategoryCode = 'cafe';
    expect(canProceedForStep(STEP_ID.type, d)).toBe(true);
    expect(canProceedForStep(STEP_ID.brandProduct, d)).toBe(false);
    d.brandName = 'Aesop';
    expect(canProceedForStep(STEP_ID.brandProduct, d)).toBe(true);
    expect(canProceedForStep(STEP_ID.scorecard, d)).toBe(true);
    expect(canProceedForStep(STEP_ID.media, d)).toBe(true);
    d.mediaUploading = true;
    expect(canProceedForStep(STEP_ID.media, d)).toBe(false);
    d.mediaUploading = false;
    expect(canProceedForStep(STEP_ID.circles, d)).toBe(false);
    d.privateRex = true;
    expect(canProceedForStep(STEP_ID.circles, d)).toBe(true);
    expect(canProceedForStep(STEP_ID.confirm, d)).toBe(true);
  });

  it('resolves step after active list changes', () => {
    const active = [STEP_ID.search, STEP_ID.category, STEP_ID.scorecard];
    expect(resolveStepIdAfterStepsChange(STEP_ID.category, active)).toBe(STEP_ID.category);
    expect(resolveStepIdAfterStepsChange(STEP_ID.type, active)).toBe(STEP_ID.scorecard);
    expect(resolveStepIdAfterStepsChange(STEP_ID.confirm, [])).toBe(STEP_ID.search);
  });
});
