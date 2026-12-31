import { useEffect } from 'react';
import { canUseDOM } from '~/shared/lib/ui/platform';
import type { PhotoStep } from '~/features/rex-detail/types/photoViewer';

const KEY_STEPS: Partial<Record<string, PhotoStep>> = {
  ArrowLeft: -1,
  ArrowRight: 1,
};

export function usePhotoViewerKeyboard(onStep: (step: PhotoStep) => void) {
  useEffect(() => {
    if (!canUseDOM()) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const step = KEY_STEPS[event.key];
      if (step == null) return;
      event.preventDefault();
      onStep(step);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onStep]);
}
