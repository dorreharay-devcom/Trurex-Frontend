import React, { useState } from 'react';
import { View } from 'react-native';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import type { RexDetailView } from '~/features/rex-detail/hooks/useRexDetail';
import type { Recommendation } from '~/shared/types/recommendation';
import RexImageCarousel from '../carousel/RexImageCarousel';
import PhotoTapTarget from '../carousel/common/PhotoTapTarget';
import RexPhotoViewer from '../viewer/RexPhotoViewer';

type Props = {
  recommendation: Recommendation;
  detail: RexDetailView;
};

type HeroMediaProps = Props & {
  onPhotoPress: (index: number) => void;
};

function HeroMedia({ recommendation, detail, onPhotoPress }: HeroMediaProps) {
  const { showHeroLoading, galleryPaths, hasCoverImage, coverPath, coverHttp } = detail;

  if (showHeroLoading) {
    return (
      <View
        className="aspect-[16/9] w-full overflow-hidden rounded-xl"
        accessibilityLabel="Loading photos"
      >
        <Skeleton className="h-full w-full rounded-xl bg-muted/40" />
      </View>
    );
  }

  if (galleryPaths.length > 0) {
    return (
      <RexImageCarousel
        paths={galleryPaths}
        accessibilityLabelBase={recommendation.title}
        onPhotoPress={onPhotoPress}
      />
    );
  }

  if (hasCoverImage) {
    return (
      <PhotoTapTarget
        index={0}
        onPress={onPhotoPress}
        accessibilityLabel={recommendation.title}
        className="aspect-[16/9] w-full overflow-hidden rounded-xl"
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
      className="aspect-[16/9] w-full rounded-xl"
      emojiSize={54}
      accessibilityLabel={recommendation.title}
    />
  );
}

function DetailHero({ recommendation, detail }: Props) {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  return (
    <>
      <HeroMedia recommendation={recommendation} detail={detail} onPhotoPress={setViewerIndex} />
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
