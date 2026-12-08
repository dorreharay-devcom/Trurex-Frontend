import { Theme } from '~/shared/theme/Theme';
import type { ProgressSegmentState } from '~/features/onboarding/types/onboardingSlide';

export const ONBOARDING_MAX_WIDTH = 480;

export const ONBOARDING_ILLUSTRATION_ASPECT_RATIO = 750 / 530;

export const ONBOARDING_TRANSITION_MS = 280;

export const ONBOARDING_WORDMARK_SIZE = { width: 64, height: 21 } as const;

export const PROGRESS_SEGMENT_HEIGHT = 6;

export const PROGRESS_SEGMENT_STYLE: Record<
  ProgressSegmentState,
  { width: number; backgroundColor: string }
> = {
  seen: { width: 15, backgroundColor: Theme.colors.primary },
  active: { width: 34, backgroundColor: Theme.colors.foreground },
  upcoming: { width: 15, backgroundColor: '#E7E7E4' },
};
