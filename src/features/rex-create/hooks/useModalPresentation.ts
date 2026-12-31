import { useLayoutEffect, useRef, useState } from 'react';
import { Animated as RNAnimated } from 'react-native';
import { modalConfig } from '~/shared/config/overlaySheet';
import { useOverlaySheetPresentation } from '~/shared/hooks/useOverlaySheetPresentation';

const { timing } = modalConfig;

type Params = {
  windowHeight: number;
  stepIndex: number;
  onClose: () => void;
};

export function useModalPresentation({ windowHeight, stepIndex, onClose }: Params) {
  const prevStepIndex = useRef(-1);
  const { sheetTranslateY, handleClose } = useOverlaySheetPresentation({
    visible: true,
    windowHeight,
    onClose,
  });
  const [stepOpacity] = useState(() => new RNAnimated.Value(1));

  useLayoutEffect(() => {
    if (stepIndex !== prevStepIndex.current && prevStepIndex.current !== -1) {
      stepOpacity.setValue(0);
      RNAnimated.timing(stepOpacity, {
        toValue: 1,
        duration: timing.stepEnterMs,
        useNativeDriver: true,
      }).start();
    }
    prevStepIndex.current = stepIndex;
  }, [stepIndex, stepOpacity]);

  return {
    sheetTranslateY,
    stepOpacity,
    handleClose,
  };
}
