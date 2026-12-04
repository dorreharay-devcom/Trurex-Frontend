import React, { useState } from 'react';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { useCategoryIcon } from '~/shared/hooks/useActiveCategories';
import { PRODUCT_BRAND_CATEGORY_CODE } from '~/features/wish-list/config/rexBridge';
import PhotoTapTarget from '~/features/rex-detail/ui/carousel/common/PhotoTapTarget';
import RexPhotoViewer from '~/features/rex-detail/ui/viewer/RexPhotoViewer';

type Props = {
  photoPath: string | null;
  name: string;
};

function WishListDetailHero({ photoPath, name }: Props) {
  const categoryIcon = useCategoryIcon(PRODUCT_BRAND_CATEGORY_CODE);
  const [viewerOpen, setViewerOpen] = useState(false);

  if (!photoPath) {
    return (
      <RexPhotoPlaceholder
        categoryIcon={categoryIcon}
        className="aspect-[16/9] w-full rounded-xl"
        emojiSize={54}
        accessibilityLabel={name}
      />
    );
  }

  return (
    <>
      <PhotoTapTarget
        index={0}
        onPress={() => setViewerOpen(true)}
        accessibilityLabel={name}
        className="aspect-[16/9] w-full overflow-hidden rounded-xl"
      >
        <SignedStorageImage
          bucket={REX_IMAGES_BUCKET}
          storagePath={photoPath}
          className="h-full w-full"
          contentFit="cover"
          skeletonUntilLoaded
          accessibilityLabel={name}
        />
      </PhotoTapTarget>
      {viewerOpen ? (
        <RexPhotoViewer
          photos={[{ storagePath: photoPath }]}
          initialIndex={0}
          accessibilityLabelBase={name}
          onClose={() => setViewerOpen(false)}
        />
      ) : null}
    </>
  );
}

export default WishListDetailHero;
