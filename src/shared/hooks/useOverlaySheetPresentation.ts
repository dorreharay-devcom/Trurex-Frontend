import { useCallback, useEffect, useRef } from 'react';
import { Dimensions } from 'react-native';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { modalConfig } from '~/shared/config/overlaySheet';

const { sheetOpenMs, sheetCloseMs } = modalConfig.timing;
const easeOut = Easing.out(Easing.cubic);
const easeIn = Easing.in(Easing.cubic);

type Params = {
  visible: boolean;
  windowHeight: number;
  onClose: () => void;
};

function offscreenOffset(windowHeight: number): number {
  return Math.max(windowHeight, Dimensions.get('window').height, 1);
}

export function useOverlaySheetPresentation({ visible, windowHeight, onClose }: Params) {
  const sheetTranslateY = useSharedValue(offscreenOffset(windowHeight));
  const windowHeightRef = useRef(windowHeight);
  windowHeightRef.current = windowHeight;

  useEffect(() => {
    if (!visible) return;
    sheetTranslateY.value = offscreenOffset(windowHeightRef.current);
    sheetTranslateY.value = withTiming(0, { duration: sheetOpenMs, easing: easeOut });
  }, [visible, sheetTranslateY]);

  const handleClose = useCallback(() => {
    sheetTranslateY.value = withTiming(
      offscreenOffset(windowHeight),
      { duration: sheetCloseMs, easing: easeIn },
      (finished) => {
        if (finished) scheduleOnRN(onClose);
      },
    );
  }, [windowHeight, sheetTranslateY, onClose]);

  return { sheetTranslateY, handleClose };
}
