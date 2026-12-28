import React from 'react';
import { View, ScrollView } from 'react-native';
import RexCommentsSection from '~/features/rex-detail/ui/comments/RexCommentsSection';
import { CREATE_REC_STEP_INNER } from '~/features/rex-create/config/layout';
import type { RexDetailView } from '~/features/rex-detail/hooks/useRexDetail';
import type { CommentsScrollState } from '~/features/rex-detail/hooks/comments/useCommentsScroll';
import type { Recommendation } from '~/shared/types/recommendation';
import { authorDisplayName, placeDisplayTitle } from '~/shared/lib/recommendation';
import { isIos, isWeb } from '~/shared/lib/ui/platform';
import { cn } from '~/shared/lib/ui/styles';
import DetailAuthorCard from './DetailAuthorCard';
import DetailBrandProduct from './DetailBrandProduct';
import DetailHero from './DetailHero';
import DetailQuote from './DetailQuote';
import DetailRatings from './DetailRatings';
import DetailTags from './DetailTags';
import DetailTitleBlock from './DetailTitleBlock';
import DetailPlaceActions from './DetailPlaceActions';
import DetailPlaceActionsSkeleton from './DetailPlaceActionsSkeleton';
import DetailBeenHereCard from './DetailBeenHereCard';

type Props = {
  recommendation: Recommendation;
  detail: RexDetailView;
  commentsScroll: CommentsScrollState;
  effectiveAuthorId: string | undefined;
  isOwner: boolean;
  onAuthorPress: () => void;
  onCommentCountChange?: (total: number) => void;
  scrollToComments?: boolean;
  scrollToCommentId?: string;
  onUserPress?: (userId: string) => void;
  onReportComment: (commentId: string) => void;
  onAddYourOwn?: () => void;
  onOpenBusinessPage?: () => void;
  placeActionsLoading?: boolean;
};

function DetailBody({
  recommendation,
  detail,
  commentsScroll,
  effectiveAuthorId,
  isOwner,
  onAuthorPress,
  onCommentCountChange,
  scrollToComments,
  scrollToCommentId,
  onUserPress,
  onReportComment,
  onAddYourOwn,
  onOpenBusinessPage,
  placeActionsLoading = false,
}: Props) {
  const authorName = authorDisplayName(recommendation.user);
  return (
    <ScrollView
      ref={commentsScroll.scrollRef}
      className="flex-1"
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode={isIos ? 'interactive' : 'none'}
      automaticallyAdjustKeyboardInsets={false}
      showsVerticalScrollIndicator={false}
      contentContainerClassName="items-center pb-8"
      contentContainerStyle={isWeb ? undefined : { paddingBottom: 180 }}
    >
      <View className={cn(CREATE_REC_STEP_INNER, 'gap-6')}>
        <DetailHero recommendation={recommendation} detail={detail} />
        <DetailTitleBlock recommendation={recommendation} detail={detail} />
        <DetailAuthorCard
          name={authorName}
          handle={recommendation.user?.handle}
          createdAt={detail.rexDetail?.created_at ?? recommendation.createdAt}
          avatar={recommendation.user?.avatar ?? ''}
          authorId={effectiveAuthorId}
          authorTierIcon={detail.rexDetail?.author_tier_icon}
          verified={detail.rexDetail?.author_verified}
          onPress={onAuthorPress}
          rexId={recommendation.id}
          isThanked={detail.rexDetail?.is_thanked ?? false}
          showThankButton={!isOwner}
        />
        {placeActionsLoading ? (
          <DetailPlaceActionsSkeleton withAddOwn={!isOwner && onAddYourOwn != null} />
        ) : onOpenBusinessPage ? (
          <DetailPlaceActions
            onOpenBusinessPage={onOpenBusinessPage}
            onAddYourOwn={isOwner ? undefined : onAddYourOwn}
          />
        ) : null}
        <DetailQuote text={recommendation.description} />
        <DetailBrandProduct
          brandName={detail.rexDetail?.brand_name}
          productName={detail.rexDetail?.product_name}
        />
        <DetailRatings ratings={detail.detailRatings} />
        <DetailTags tags={recommendation.tags} />
        {onAddYourOwn && !isOwner && !onOpenBusinessPage && !placeActionsLoading ? (
          <DetailBeenHereCard
            placeName={placeDisplayTitle(recommendation.title)}
            onAddYourOwn={onAddYourOwn}
          />
        ) : null}

        <View ref={commentsScroll.commentsSectionWrapRef} collapsable={false}>
          <RexCommentsSection
            rexId={recommendation.id}
            onCommentTotalChange={onCommentCountChange}
            composerAnchorRef={commentsScroll.composerAnchorRef}
            autoFocusComposer={scrollToComments === true && !scrollToCommentId}
            focusCommentId={scrollToCommentId}
            onFocusCommentReady={commentsScroll.handleFocusCommentReady}
            onUserPress={onUserPress}
            onReportComment={onReportComment}
            onComposerFocus={commentsScroll.handleComposerFocus}
          />
        </View>

        <View className="h-8" />
      </View>
    </ScrollView>
  );
}

export default DetailBody;
