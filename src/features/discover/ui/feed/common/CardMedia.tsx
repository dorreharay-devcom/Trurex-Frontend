import React from 'react';
import { View } from 'react-native';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import { RexInfoBand } from '~/shared/ui/media/RexInfoBand';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import {
  rexCoverRemoteHttpUrl,
  rexCoverStoragePathFromRecommendation,
  rexPhotoStoragePathsFromRecommendation,
} from '~/shared/lib/media/rexImages';
import { feedCoverImageTransform } from '~/shared/lib/media/imageTransform';
import type { Recommendation } from '~/shared/types/recommendation';
import { placeDisplayTitle } from '~/shared/lib/recommendation';

const MAX_GALLERY_DOTS = 5;
const FEED_COVER_TRANSFORM = feedCoverImageTransform();

function CardCoverImage({ rec }: { rec: Recommendation }) {
  const coverPath = rexCoverStoragePathFromRecommendation(rec);
  const coverHttp = rexCoverRemoteHttpUrl(rec);
  if (coverPath || coverHttp) {
    return (
      <SignedStorageImage
        bucket={REX_IMAGES_BUCKET}
        storagePath={coverPath}
        remoteUri={coverHttp}
        className="absolute inset-0"
        contentFit="cover"
        accessibilityLabel={rec.title}
        imageTransform={FEED_COVER_TRANSFORM}
        recyclingKey={rec.id}
        priority="normal"
      />
    );
  }
  return (
    <RexPhotoPlaceholder
      categoryIcon={rec.categoryIcon}
      colors={rec.placeholderColors}
      className="absolute inset-0 h-full w-full"
      emojiSize={46}
      accessibilityLabel={rec.title}
    />
  );
}

function GalleryDots({ rec }: { rec: Recommendation }) {
  const gallery = rexPhotoStoragePathsFromRecommendation(rec);
  const galleryCount = Math.max(rec.photoCount ?? 0, gallery.length) || 0;
  if (galleryCount <= 1) return null;
  const dotCount = Math.min(MAX_GALLERY_DOTS, galleryCount);
  return (
    <View className="absolute right-2 top-2 flex-row items-center gap-1 rounded-full bg-black/45 px-2 py-1.5">
      {Array.from({ length: dotCount }, (_, index) => (
        <View
          key={index}
          className="h-1.5 w-1.5 rounded-full bg-white"
          style={{ opacity: index === 0 ? 1 : 0.4 }}
        />
      ))}
    </View>
  );
}

function CardMedia({ rec }: { rec: Recommendation }) {
  return (
    <View
      className="relative mx-4 overflow-hidden rounded-xl bg-muted"
      style={{ aspectRatio: 4 / 3 }}
    >
      <CardCoverImage rec={rec} />
      <GalleryDots rec={rec} />
      <RexInfoBand
        title={placeDisplayTitle(rec.title)}
        location={rec.location || undefined}
        rating={rec.rating}
        valueForMoney={rec.scoreValueForMoney}
      />
    </View>
  );
}

export default CardMedia;
