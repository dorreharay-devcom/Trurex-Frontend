import React, { useState } from 'react';
import { View } from 'react-native';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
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
  onItemPress: (index: number) => void;
};

function HeroMedia({ recommendation, detail, onItemPress }: HeroMediaProps) {
  const { showHeroLoading, galleryItems, hasCoverImage, coverPath, coverHttp } = detail;

  if (showHeroLoading) {
    return (
      <View
        className="w-full"
        style={{ aspectRatio: HERO_ASPECT }}
        accessibilityLabel="Loading photos"
      >
        <Skeleton className="h-full w-full rounded-none bg-muted/40" />
      </View>
    );
  }

  if (galleryItems.length > 0) {
    return (
      <RexMediaCarousel
        items={galleryItems}
        aspect={HERO_ASPECT}
        accessibilityLabelBase={recommendation.title}
        onItemPress={onItemPress}
      />
    );
  }

  if (hasCoverImage) {
    return (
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
    );
  }

  return (
    <RexPhotoPlaceholder
      categoryIcon={recommendation.categoryIcon}
      colors={recommendation.placeholderColors}
      className="w-full"
      style={{ aspectRatio: HERO_ASPECT }}
      emojiSize={54}
      accessibilityLabel={recommendation.title}
    />
  );
}

function DetailHero({ recommendation, detail }: Props) {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  return (
    <>
      <View className="relative w-full overflow-hidden rounded-xl bg-muted">
        <HeroMedia recommendation={recommendation} detail={detail} onItemPress={setViewerIndex} />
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
