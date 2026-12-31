import React, { useMemo, useState } from 'react';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import { useCategoryIcon } from '~/shared/hooks/useActiveCategories';
import { rexMediaItems } from '~/shared/lib/media/rexMedia';
import { PRODUCT_BRAND_CATEGORY_CODE } from '~/features/wish-list/config/rexBridge';
import type { RexVideo } from '~/shared/types/rexMedia';
import { viewerPhotosFromPaths } from '~/features/rex-detail/lib/photoViewer';
import RexPhotoViewer from '~/features/rex-detail/ui/viewer/RexPhotoViewer';
import { REX_HERO_ASPECT } from '~/features/rex-detail/config/carousel';
import RexMediaCarousel from '~/features/rex-detail/ui/carousel/RexMediaCarousel';

type Props = {
  photoPaths: string[];
  videos: RexVideo[];
  name: string;
};

function WishListDetailHero({ photoPaths, videos, name }: Props) {
  const categoryIcon = useCategoryIcon(PRODUCT_BRAND_CATEGORY_CODE);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const carouselItems = useMemo(() => rexMediaItems(photoPaths, videos), [photoPaths, videos]);
  const viewerPhotos = useMemo(() => viewerPhotosFromPaths(photoPaths), [photoPaths]);

  if (carouselItems.length === 0) {
    return (
      <RexPhotoPlaceholder
        categoryIcon={categoryIcon}
        className="w-full rounded-xl"
        style={{ aspectRatio: REX_HERO_ASPECT }}
        emojiSize={54}
        accessibilityLabel={name}
      />
    );
  }

  return (
    <>
      <RexMediaCarousel
        items={carouselItems}
        aspect={REX_HERO_ASPECT}
        accessibilityLabelBase={name}
        onItemPress={setViewerIndex}
        photoFallback={
          <RexPhotoPlaceholder
            categoryIcon={categoryIcon}
            className="h-full w-full"
            emojiSize={54}
            accessibilityLabel={name}
          />
        }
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

export default WishListDetailHero;
