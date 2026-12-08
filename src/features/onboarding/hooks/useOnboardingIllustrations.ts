import { useEffect, useState } from 'react';
import { Image, type ImageRef } from 'expo-image';
import { ONBOARDING_SLIDES } from '~/features/onboarding/config/slides';

export function useOnboardingIllustrations(): readonly ImageRef[] | null {
  const [illustrations, setIllustrations] = useState<readonly ImageRef[] | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all(ONBOARDING_SLIDES.map((slide) => Image.loadAsync(slide.illustration)))
      .then((loaded) => {
        if (active) setIllustrations(loaded);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return illustrations;
}
