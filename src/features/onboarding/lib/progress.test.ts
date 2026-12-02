import { describe, expect, it } from 'vitest';
import { progressSegmentState } from '~/features/onboarding/lib/progress';

describe('progressSegmentState', () => {
  it('marks slides before the active one as seen and the rest as upcoming', () => {
    expect([0, 1, 2, 3].map((position) => progressSegmentState(position, 2))).toEqual([
      'seen',
      'seen',
      'active',
      'upcoming',
    ]);
  });

  it('starts with every slide after the first upcoming', () => {
    expect([0, 1, 2, 3].map((position) => progressSegmentState(position, 0))).toEqual([
      'active',
      'upcoming',
      'upcoming',
      'upcoming',
    ]);
  });
});
