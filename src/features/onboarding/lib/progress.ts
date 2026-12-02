import type { ProgressSegmentState } from '~/features/onboarding/types/onboardingSlide';

export function progressSegmentState(position: number, activeIndex: number): ProgressSegmentState {
  if (position === activeIndex) return 'active';
  return position < activeIndex ? 'seen' : 'upcoming';
}
