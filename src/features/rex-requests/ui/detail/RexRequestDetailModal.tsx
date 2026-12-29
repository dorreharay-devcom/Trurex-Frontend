import React, { useMemo, useState } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import { OverlayModal } from '~/shared/ui/overlay/OverlayModal';
import { useOverlaySheetPresentation } from '~/shared/hooks/useOverlaySheetPresentation';
import { useAuth } from '~/features/auth/providers';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import DetailHeader from '~/features/rex-detail/ui/common/DetailHeader';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { isIos } from '~/shared/lib/ui/platform';
import type { RexRequestRow } from '~/features/rex-requests/api/types';
import { useDeleteRexRequest } from '~/features/rex-requests/hooks/detail/useDeleteRexRequest';
import { useResolveRexRequest } from '~/features/rex-requests/hooks/detail/useResolveRexRequest';
import { useUntagRexFromRequest } from '~/features/rex-requests/hooks/detail/useUntagRexFromRequest';
import { useRexRequestReportTarget } from '~/features/rex-requests/hooks/detail/useRexRequestReportTarget';
import { useRexRequestResponses } from '~/features/rex-requests/hooks/detail/useRexRequestResponses';
import { useShareRexRequest } from '~/features/rex-requests/hooks/detail/useShareRexRequest';
import RexRequestSummaryCard from '~/features/rex-requests/ui/detail/RexRequestSummaryCard';
import RexRequestResponsesSection from '~/features/rex-requests/ui/detail/RexRequestResponsesSection';
import RexRequestCommentsSection from '~/features/rex-requests/ui/detail/RexRequestCommentsSection';
import RexRequestDetailTabs, {
  type RexRequestDetailTab,
} from '~/features/rex-requests/ui/detail/RexRequestDetailTabs';
import MyRexPickerSheet from '~/features/rex-requests/ui/detail/MyRexPickerSheet';
import RexRequestDetailOverlays from '~/features/rex-requests/ui/detail/RexRequestDetailOverlays';

type Props = {
  visible: boolean;
  embedded?: boolean;
  request: RexRequestRow;
  onClose: () => void;
  onUserPress?: (userId: string) => void;
  onEditRequest?: (requestId: string) => void;
  onOpenRex?: (rexId: string) => void;
};

function RexRequestDetailModal({
  visible,
  embedded = false,
  request,
  onClose,
  onUserPress,
  onEditRequest,
  onOpenRex,
}: Props) {
  const { height: windowHeight } = useWindowDimensions();
  const { user: authUser } = useAuth();
  const { activeProfileId } = useAccountMode();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<RexRequestDetailTab>('responses');

  const { sheetTranslateY, handleClose } = useOverlaySheetPresentation({
    visible,
    windowHeight,
    onClose,
  });

  const del = useDeleteRexRequest({ requestId: request.id, visible, onDeleted: handleClose });
  const resolve = useResolveRexRequest(request.id);
  const report = useRexRequestReportTarget(request.id, request.requester_id);
  const responses = useRexRequestResponses(request.id);
  const untagRex = useUntagRexFromRequest(request.id);
  const { shareRexRequest } = useShareRexRequest();
  const taggedRexIds = useMemo(
    () => new Set(responses.responses.map((r) => r.rex_id)),
    [responses.responses],
  );

  const isOwner = activeProfileId === request.requester_id;
  const showReport = authUser != null && activeProfileId !== request.requester_id;
  const openRequester = onUserPress ? () => onUserPress(request.requester_id) : undefined;
  const responseCount =
    responses.isLoading || responses.isError ? request.response_count : responses.responses.length;
  const share = () =>
    void shareRexRequest({ id: request.id, lookingForText: request.looking_for_text });

  return (
    <OverlayModal
      embedded={embedded}
      visible={visible}
      onRequestClose={handleClose}
      contentTranslateY={sheetTranslateY}
    >
      <View className="flex-1 min-h-0 flex-col">
        <DetailHeader
          isOwner={isOwner}
          showReport={showReport}
          onShare={share}
          onBack={handleClose}
          onEdit={
            isOwner && request.status === 'open' ? () => onEditRequest?.(request.id) : undefined
          }
          onDelete={del.openConfirm}
          onReport={report.openReport}
        />
        <ScrollView
          className="flex-1"
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={isIos ? 'interactive' : 'none'}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[webContainerStyle, { padding: 16, gap: 20 }]}
        >
          <RexRequestSummaryCard
            request={request}
            onRequesterPress={openRequester}
            showResolve={isOwner && request.status === 'open'}
            resolving={resolve.pending}
            onResolvePress={() => resolve.resolve()}
          />

          <RexRequestDetailTabs
            active={activeTab}
            onChange={setActiveTab}
            responseCount={responseCount}
            commentCount={request.comment_count}
          />

          {activeTab === 'responses' ? (
            <RexRequestResponsesSection
              request={request}
              isOwner={isOwner}
              viewerId={activeProfileId}
              responses={responses}
              untag={untagRex}
              onTagRex={() => setPickerOpen(true)}
              onShare={share}
              onOpenRex={onOpenRex}
            />
          ) : (
            <RexRequestCommentsSection
              requestId={request.id}
              canComment={request.status === 'open'}
              onUserPress={onUserPress}
              onReportComment={report.openCommentReport}
            />
          )}
        </ScrollView>

        <RexRequestDetailOverlays report={report} del={del} />
      </View>

      <MyRexPickerSheet
        open={pickerOpen}
        requestId={request.id}
        onClose={() => setPickerOpen(false)}
        excludeRexIds={taggedRexIds}
      />
    </OverlayModal>
  );
}

export default RexRequestDetailModal;
