import React, { type ReactNode } from 'react';
import { useWindowDimensions } from 'react-native';
import { OverlayModal } from '~/shared/ui/overlay/OverlayModal';
import { useOverlaySheetPresentation } from '~/shared/hooks/useOverlaySheetPresentation';

type Props = {
  onClose: () => void;
  children: (close: () => void) => ReactNode;
};

function PageSheet({ onClose, children }: Props) {
  const { height: windowHeight } = useWindowDimensions();
  const { sheetTranslateY, handleClose } = useOverlaySheetPresentation({
    visible: true,
    windowHeight,
    onClose,
  });

  return (
    <OverlayModal embedded onRequestClose={handleClose} contentTranslateY={sheetTranslateY}>
      {children(handleClose)}
    </OverlayModal>
  );
}

export default PageSheet;
