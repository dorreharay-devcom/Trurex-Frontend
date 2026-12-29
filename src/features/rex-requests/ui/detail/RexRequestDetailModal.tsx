import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { OverlayModal } from '~/shared/ui/overlay/OverlayModal';
import { useOverlaySheetPresentation } from '~/shared/hooks/useOverlaySheetPresentation';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import type { RexRequestRow } from '~/features/rex-requests/api/types';
import RexRequestDetailContent from '~/features/rex-requests/ui/detail/RexRequestDetailContent';
import RexRequestDetailSkeleton from '~/features/rex-requests/ui/detail/RexRequestDetailSkeleton';

type Props = {
  visible: boolean;
  embedded?: boolean;
  request: RexRequestRow | null;
  onClose: () => void;
  onUserPress?: (userId: string) => void;
  onEditRequest?: (requestId: string) => void;
  onOpenRex?: (rexId: string) => void;
};

function RexRequestDetailModal({ visible, embedded = false, request, onClose, ...rest }: Props) {
  const { height: windowHeight } = useWindowDimensions();
  const { sheetTranslateY, handleClose } = useOverlaySheetPresentation({
    visible,
    windowHeight,
    onClose,
  });

  return (
    <OverlayModal
      embedded={embedded}
      visible={visible}
      onRequestClose={handleClose}
      contentTranslateY={sheetTranslateY}
    >
      {request ? (
        <RexRequestDetailContent
          visible={visible}
          request={request}
          onClose={handleClose}
          {...rest}
        />
      ) : (
        <View className="flex-1 min-h-0 flex-col">
          <DetailTopBar onBack={handleClose} />
          <RexRequestDetailSkeleton />
        </View>
      )}
    </OverlayModal>
  );
}

export default RexRequestDetailModal;
