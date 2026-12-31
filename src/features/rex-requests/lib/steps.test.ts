import { describe, expect, it } from 'vitest';
import { REX_REQUEST_STEP_ORDER } from '~/features/rex-requests/config/steps';
import {
  canProceedRexRequestStep,
  type RexRequestStepState,
} from '~/features/rex-requests/lib/steps';

const filledIn: RexRequestStepState = {
  lookingForText: 'A quiet cafe to work from',
  selectedCategoryCount: 1,
  needBy: 'no_rush',
  selectedCircleCount: 1,
};

const blank: RexRequestStepState = {
  lookingForText: '   ',
  selectedCategoryCount: 0,
  needBy: null,
  selectedCircleCount: 0,
};

describe('canProceedRexRequestStep', () => {
  it('lets every step through once it is filled in', () => {
    for (const stepId of REX_REQUEST_STEP_ORDER) {
      expect(canProceedRexRequestStep(stepId, filledIn)).toBe(true);
    }
  });

  it('holds each step until it is filled in, while confirm always passes', () => {
    expect(canProceedRexRequestStep('details', blank)).toBe(false);
    expect(canProceedRexRequestStep('category', blank)).toBe(false);
    expect(canProceedRexRequestStep('needBy', blank)).toBe(false);
    expect(canProceedRexRequestStep('circles', blank)).toBe(false);
    expect(canProceedRexRequestStep('confirm', blank)).toBe(true);
  });
});
