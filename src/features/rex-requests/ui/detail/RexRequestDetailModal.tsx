import React, { useMemo, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { Tag } from 'lucide-react-native';
import { OverlayModal } from '~/shared/ui/overlay/OverlayModal';
import { useOverlaySheetPresentation } from '~/shared/hooks/useOverlaySheetPresentation';
import { useAuth } from '~/features/auth/providers';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import DetailHeader from '~/features/rex-detail/ui/common/DetailHeader';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { isIos } from '~/shared/lib/ui/platform';
import { Theme } from '~/shared/theme/Theme';
import type { RexRequestRow } from '~/features/rex-requests/api/types';
import { useDeleteRexRequest } from '~/features/rex-requests/hooks/detail/useDeleteRexRequest';
import { useResolveRexRequest } from '~/features/rex-requests/hooks/detail/useResolveRexRequest';
import { useUntagRexFromRequest } from '~/features/rex-requests/hooks/detail/useUntagRexFromRequest';
import { useRexRequestReportTarget } from '~/features/rex-requests/hooks/detail/useRexRequestReportTarget';
import { useRexRequestResponses } from '~/features/rex-requests/hooks/detail/useRexRequestResponses';
import { useShareRexRequest } from '~/features/rex-requests/hooks/detail/useShareRexRequest';
import RexRequestSummaryCard from '~/features/rex-requests/ui/detail/RexRequestSummaryCard';
import RexRequestResponseCard from '~/features/rex-requests/ui/detail/RexRequestResponseCard';
import RexRequestCommentsSection from '~/features/rex-requests/ui/detail/RexRequestCommentsSection';
import RexRequestDetailTabs, {
  type RexRequestDetailTab,
} from '~/features/rex-requests/ui/detail/RexRequestDetailTabs';
import MyRexPickerSheet from '~/features/rex-requests/ui/detail/MyRexPickerSheet';
import RexRequestDetailOverlays from '~/features/rex-requests/ui/detail/RexRequestDetailOverlays';

function TagRexButton({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Tag a Rex"
      className="flex-row items-center gap-1.5 rounded-full bg-primary px-4 py-2"
    >
      <Tag size={14} color={Theme.colors.primaryForeground} />
      <Text className="text-sm font-semibold text-primary-foreground">Tag a Rex</Text>
    </TouchableOpacity>
  );
}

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
  const tagButton =
    request.status === 'open' ? <TagRexButton onPress={() => setPickerOpen(true)} /> : null;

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
          onShare={() =>
            void shareRexRequest({ id: request.id, lookingForText: request.looking_for_text })
          }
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
            responseCount={responses.responses.length}
            commentCount={request.comment_count}
          />

          {activeTab === 'responses' ? (
            <View className="gap-3">
              {responses.responses.length === 0 ? (
                <View className="items-center gap-3 py-4">
                  <Text className="text-center text-sm text-muted-foreground">
                    No recommended Rex yet.
                  </Text>
                  {tagButton}
                </View>
              ) : (
                <View className="gap-2">
                  {tagButton ? <View className="items-end">{tagButton}</View> : null}
                  {responses.responses.map((r) => (
                    <RexRequestResponseCard
                      key={r.response_id}
                      response={r}
                      onPress={() => onOpenRex?.(r.rex_id)}
                      canUntag={activeProfileId === r.responder_id}
                      untagging={untagRex.isPending(r.rex_id)}
                      onUntag={() => untagRex.untag(r.rex_id)}
                    />
                  ))}
                </View>
              )}
            </View>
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
