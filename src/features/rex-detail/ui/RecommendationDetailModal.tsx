import React, { useEffect } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { OverlayModal } from '~/shared/ui/overlay/OverlayModal';
import { useOverlaySheetPresentation } from '~/shared/hooks/useOverlaySheetPresentation';
import { useAuth } from '~/features/auth/providers';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import { useCommentsScroll } from '~/features/rex-detail/hooks/comments/useCommentsScroll';
import { useDeleteRex } from '~/features/rex-detail/hooks/useDeleteRex';
import { useReportTarget } from '~/features/rex-detail/hooks/report/useReportTarget';
import { useRexDetail } from '~/features/rex-detail/hooks/useRexDetail';
import { useSaveRex } from '~/features/rex-detail/hooks/useSaveRex';
import { useShareRex } from '~/features/rex-detail/hooks/useShareRex';
import {
  buildAddYourOwnRecSource,
  type AddYourOwnRecSource,
} from '~/features/rex-create/lib/addYourOwn';
import type { Recommendation } from '~/shared/types/recommendation';
import type { RexDetailRow } from '~/features/rex-detail/types/rexDetail';
import { isIos } from '~/shared/lib/ui/platform';
import { canOfferAddToWishList } from '~/features/wish-list/lib/feedGating';
import { REX_VISIBILITY } from '~/shared/config/rexVisibility';
import DetailBody from './common/DetailBody';
import DetailBodySkeleton from './common/DetailBodySkeleton';
import DetailHeader from './common/DetailHeader';
import { DetailTopBar } from '~/shared/ui/layout/DetailTopBar';
import DetailOverlays from './common/DetailOverlays';

type Props = {
  visible: boolean;
  embedded?: boolean;
  recommendation: Recommendation | null;
  loading?: boolean;
  onClose: () => void;
  onDismiss?: () => void;
  onAddYourOwn?: (source: AddYourOwnRecSource) => void;
  onAddToWishList?: (rec: Recommendation, rexDetail: RexDetailRow | null) => void;
  onCommentCountChange?: (total: number) => void;
  scrollToComments?: boolean;
  scrollToCommentId?: string;
  onAuthorPress?: (authorId: string) => void;
  onUserPress?: (userId: string) => void;
  onEditRex?: (rexId: string) => void;
  onOpenBusinessPage?: (rexId: string) => void;
};

const RecommendationDetailModal: React.FC<Props> = ({
  visible,
  embedded = false,
  recommendation,
  loading = false,
  onClose,
  onDismiss,
  onAddYourOwn,
  onAddToWishList,
  onCommentCountChange,
  scrollToComments,
  scrollToCommentId,
  onAuthorPress,
  onUserPress,
  onEditRex,
  onOpenBusinessPage,
}) => {
  const { height: windowHeight } = useWindowDimensions();
  const { user: authUser } = useAuth();
  const { activeProfileId } = useAccountMode();
  const recommendationId = recommendation?.id;

  const { sheetTranslateY, handleClose } = useOverlaySheetPresentation({
    visible: visible && (recommendation != null || loading),
    windowHeight,
    onClose,
  });

  const detail = useRexDetail(recommendation, visible);
  const report = useReportTarget(recommendation);
  const save = useSaveRex(recommendation);
  const { shareRecommendation } = useShareRex();
  const isPrivate = detail.rexDetail?.visibility === REX_VISIBILITY.private;
  const del = useDeleteRex({ recommendationId, visible, onDeleted: handleClose });
  const commentsScroll = useCommentsScroll({
    visible,
    recommendationId,
    scrollToComments,
    scrollToCommentId,
  });

  useEffect(() => {
    if (visible || isIos || !recommendation) return;
    onDismiss?.();
  }, [visible, recommendation, onDismiss]);

  const sheet = {
    embedded,
    visible,
    onRequestClose: handleClose,
    onDismiss,
    contentTranslateY: sheetTranslateY,
  };

  if (!recommendation && !loading) return null;

  const placeLoading = onOpenBusinessPage != null && detail.businessPageLoading;
  if (!recommendation || placeLoading) {
    return (
      <OverlayModal {...sheet}>
        <View className="flex-1 min-h-0 flex-col">
          <DetailTopBar onBack={handleClose} />
          <DetailBodySkeleton />
        </View>
      </OverlayModal>
    );
  }

  const effectiveAuthorId = recommendation.authorId ?? detail.rexDetail?.author_id;
  const isOwner = effectiveAuthorId != null && activeProfileId === effectiveAuthorId;
  const showReport =
    authUser != null &&
    (recommendation.authorId == null || activeProfileId !== recommendation.authorId);

  const handleAuthorPress = () => {
    if (!effectiveAuthorId || !onAuthorPress) return;
    onAuthorPress(effectiveAuthorId);
  };

  const businessRexId = detail.businessPage?.rexId;

  return (
    <OverlayModal {...sheet}>
      <View className="flex-1 min-h-0 flex-col">
        <DetailHeader
          isOwner={isOwner}
          showReport={showReport}
          canAddToWishList={canOfferAddToWishList(
            detail.rexDetail?.subcategory_code ?? recommendation.subcategoryCode,
          )}
          save={{ isSaved: save.isSaved, onPress: save.openSave }}
          onBack={handleClose}
          onShare={isPrivate ? undefined : () => void shareRecommendation(recommendation)}
          onEdit={onEditRex ? () => onEditRex(recommendation.id) : undefined}
          onDelete={del.openConfirm}
          onReport={report.openRexReport}
          onAddToWishList={
            onAddToWishList
              ? () => onAddToWishList(recommendation, detail.rexDetail ?? null)
              : undefined
          }
          onOpenMaps={detail.placeLocationLine ? detail.openMaps : undefined}
          onOpenWebsite={detail.website.href ? detail.website.open : undefined}
        />
        <DetailBody
          recommendation={recommendation}
          detail={detail}
          commentsScroll={commentsScroll}
          effectiveAuthorId={effectiveAuthorId}
          isOwner={isOwner}
          onAuthorPress={handleAuthorPress}
          onCommentCountChange={onCommentCountChange}
          scrollToComments={scrollToComments}
          scrollToCommentId={scrollToCommentId}
          onUserPress={onUserPress}
          onReportComment={report.openCommentReport}
          onAddYourOwn={
            onAddYourOwn
              ? () => onAddYourOwn(buildAddYourOwnRecSource(recommendation, detail.rexDetail))
              : undefined
          }
          onOpenBusinessPage={
            onOpenBusinessPage && businessRexId
              ? () => onOpenBusinessPage(businessRexId)
              : undefined
          }
        />
        <DetailOverlays report={report} del={del} save={save} />
      </View>
    </OverlayModal>
  );
};

export default RecommendationDetailModal;
