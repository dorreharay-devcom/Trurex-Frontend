import React, { useState, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import { RexInfoBand } from '~/shared/ui/media/RexInfoBand';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { CATEGORY_ICON_FALLBACK } from '~/shared/api/categories';
import { categoryDisplayLabel, placeDisplayTitle } from '~/shared/lib/recommendation';
import type { RexDetailView } from '~/features/rex-detail/hooks/useRexDetail';
import type { Recommendation } from '~/shared/types/recommendation';
import RexMediaCarousel from '../carousel/RexMediaCarousel';
import PhotoTapTarget from '../carousel/common/PhotoTapTarget';
import RexPhotoViewer from '../viewer/RexPhotoViewer';

const HERO_ASPECT = 4 / 3;

type Props = {
  recommendation: Recommendation;
  detail: RexDetailView;
};

type HeroMediaProps = Props & {
  overlay: ReactNode;
  onItemPress: (index: number) => void;
};

function HeroMedia({ recommendation, detail, overlay, onItemPress }: HeroMediaProps) {
  const { showHeroLoading, galleryItems, hasCoverImage, coverPath, coverHttp } = detail;

  if (showHeroLoading) {
    return (
      <>
        <View
          className="w-full"
          style={{ aspectRatio: HERO_ASPECT }}
          accessibilityLabel="Loading photos"
        >
          <Skeleton className="h-full w-full rounded-none bg-muted/40" />
        </View>
        {overlay}
      </>
    );
  }

  if (galleryItems.length > 0) {
    return (
      <RexMediaCarousel
        items={galleryItems}
        aspect={HERO_ASPECT}
        dotsPlacement="top"
        overlay={overlay}
        accessibilityLabelBase={recommendation.title}
        onItemPress={onItemPress}
      />
    );
  }

  if (hasCoverImage) {
    return (
      <>
        <PhotoTapTarget
          index={0}
          onPress={onItemPress}
          accessibilityLabel={recommendation.title}
          className="w-full overflow-hidden"
          style={{ aspectRatio: HERO_ASPECT }}
        >
          <SignedStorageImage
            bucket={REX_IMAGES_BUCKET}
            storagePath={coverPath}
            remoteUri={coverHttp}
            className="h-full w-full"
            contentFit="cover"
            skeletonUntilLoaded
            accessibilityLabel={recommendation.title}
          />
        </PhotoTapTarget>
        {overlay}
      </>
    );
  }

  return (
    <>
      <RexPhotoPlaceholder
        categoryIcon={recommendation.categoryIcon}
        colors={recommendation.placeholderColors}
        className="w-full"
        style={{ aspectRatio: HERO_ASPECT }}
        emojiSize={54}
        accessibilityLabel={recommendation.title}
      />
      {overlay}
    </>
  );
}

function CategoryChip({ recommendation }: { recommendation: Recommendation }) {
  return (
    <View
      pointerEvents="none"
      className="absolute left-3 top-3 flex-row items-center gap-1 rounded-full bg-black/45 px-2.5 py-1"
    >
      <Text className="text-[11px]">{recommendation.categoryIcon ?? CATEGORY_ICON_FALLBACK}</Text>
      <Text className="text-[11px] font-semibold capitalize text-white">
        {categoryDisplayLabel(recommendation.category)}
      </Text>
    </View>
  );
}

function DetailHero({ recommendation, detail }: Props) {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const infoBand = (
    <RexInfoBand
      size="lg"
      title={placeDisplayTitle(recommendation.title)}
      location={detail.placeLocationLine || detail.onlineLocationText || undefined}
      rating={detail.detailRatings.overall?.value ?? recommendation.rating}
      valueForMoney={detail.rexDetail?.score_value_for_money ?? recommendation.scoreValueForMoney}
    />
  );

  return (
    <>
      <View className="relative w-full overflow-hidden rounded-xl bg-muted">
        <HeroMedia
          recommendation={recommendation}
          detail={detail}
          overlay={infoBand}
          onItemPress={setViewerIndex}
        />
        <CategoryChip recommendation={recommendation} />
      </View>
      {viewerIndex == null ? null : (
        <RexPhotoViewer
          photos={detail.viewerPhotos}
          initialIndex={viewerIndex}
          accessibilityLabelBase={recommendation.title}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </>
  );
}

export default DetailHero;
