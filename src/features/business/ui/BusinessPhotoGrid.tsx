import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { gridCoverImageTransform } from '~/shared/lib/media/imageTransform';
import { useIsNarrowWeb } from '~/shared/hooks/useIsNarrowWeb';
import { fillsHeaderPhotoGrid, headerPhotoGridRows } from '~/features/business/lib/placePhotos';
import { viewerPhotosFromPaths } from '~/features/rex-detail/lib/photoViewer';
import { REX_HERO_ASPECT } from '~/features/rex-detail/config/carousel';
import RexMediaCarousel from '~/features/rex-detail/ui/carousel/RexMediaCarousel';
import { soleItem } from '~/shared/lib/data/soleItem';
import { rexMediaItems } from '~/shared/lib/media/rexMedia';
import PhotoTapTarget from '~/features/rex-detail/ui/carousel/common/PhotoTapTarget';
import RexPhotoViewer from '~/features/rex-detail/ui/viewer/RexPhotoViewer';

const PHOTO_TILE_TRANSFORM = gridCoverImageTransform(200);

type Props = {
  photoPaths: string[];
  name: string;
  categoryIcon?: string | null;
};

type PhotoGridMediaProps = Props & {
  onPhotoPress: (index: number) => void;
};

function PhotoGridMedia({ photoPaths, name, categoryIcon, onPhotoPress }: PhotoGridMediaProps) {
  const isNarrowWeb = useIsNarrowWeb();
  const carouselItems = useMemo(() => rexMediaItems(photoPaths, []), [photoPaths]);

  if (photoPaths.length === 0) {
    return (
      <RexPhotoPlaceholder
        categoryIcon={categoryIcon}
        className="aspect-[4/3] w-full rounded-xl"
        emojiSize={48}
      />
    );
  }

  const onlyPath = soleItem(photoPaths);
  if (onlyPath !== undefined) {
    return (
      <PhotoTapTarget
        index={0}
        onPress={onPhotoPress}
        accessibilityLabel={name}
        className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted"
      >
        <SignedStorageImage
          bucket={REX_IMAGES_BUCKET}
          storagePath={onlyPath}
          className="h-full w-full"
          contentFit="cover"
        />
      </PhotoTapTarget>
    );
  }

  if (isNarrowWeb || !fillsHeaderPhotoGrid(photoPaths.length)) {
    return (
      <RexMediaCarousel
        items={carouselItems}
        aspect={REX_HERO_ASPECT}
        accessibilityLabelBase={name}
        onItemPress={onPhotoPress}
      />
    );
  }

  return (
    <View className="gap-1 overflow-hidden rounded-xl">
      {headerPhotoGridRows(photoPaths).map((row, rowIndex) => (
        <View key={rowIndex} className="flex-row gap-1">
          {row.map(({ path, index }) => (
            <PhotoTapTarget
              key={path}
              index={index}
              onPress={onPhotoPress}
              accessibilityLabel={`${name} ${index + 1} of ${photoPaths.length}`}
              className="aspect-square flex-1"
            >
              <SignedStorageImage
                bucket={REX_IMAGES_BUCKET}
                storagePath={path}
                className="h-full w-full"
                contentFit="cover"
                imageTransform={PHOTO_TILE_TRANSFORM}
              />
            </PhotoTapTarget>
          ))}
        </View>
      ))}
    </View>
  );
}

function BusinessPhotoGrid({ photoPaths, name, categoryIcon }: Props) {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const viewerPhotos = useMemo(() => viewerPhotosFromPaths(photoPaths), [photoPaths]);

  return (
    <>
      <PhotoGridMedia
        photoPaths={photoPaths}
        name={name}
        categoryIcon={categoryIcon}
        onPhotoPress={setViewerIndex}
      />
      {viewerIndex == null ? null : (
        <RexPhotoViewer
          photos={viewerPhotos}
          initialIndex={viewerIndex}
          accessibilityLabelBase={name}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </>
  );
}

export default BusinessPhotoGrid;
