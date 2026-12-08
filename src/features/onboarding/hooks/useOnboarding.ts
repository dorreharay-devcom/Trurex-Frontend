import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  ONBOARDING_FINISH_LABEL,
  ONBOARDING_NEXT_LABEL,
  ONBOARDING_SLIDES,
} from '~/features/onboarding/config/slides';
import { writeOnboardingPending } from '~/features/onboarding/lib/onboardingPendingStore';
import { useOnboardingIllustrations } from '~/features/onboarding/hooks/useOnboardingIllustrations';
import { TAB } from '~/shared/config/mainTabs';
import { openMainTab } from '~/shared/lib/mainTab';

export function useOnboarding() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const illustrations = useOnboardingIllustrations();

  const slide = ONBOARDING_SLIDES[index];
  const isLastSlide = index === ONBOARDING_SLIDES.length - 1;

  async function finish() {
    await writeOnboardingPending(false);
    openMainTab(router, TAB.discover);
  }

  return {
    index,
    total: ONBOARDING_SLIDES.length,
    slide,
    illustration: illustrations?.[index] ?? slide.illustration,
    actionLabel: isLastSlide ? ONBOARDING_FINISH_LABEL : ONBOARDING_NEXT_LABEL,
    advance: isLastSlide ? finish : () => setIndex(index + 1),
    skip: finish,
  };
}
