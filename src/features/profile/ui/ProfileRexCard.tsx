import React, { useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Star } from 'lucide-react-native';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { Theme } from '~/shared/theme/Theme';
import type { Recommendation } from '~/shared/types/recommendation';
import {
  rexCoverRemoteHttpUrl,
  rexCoverStoragePathFromRecommendation,
} from '~/shared/lib/media/rexImages';
import { gridCoverImageTransform } from '~/shared/lib/media/imageTransform';

function formatRating(rating: number | null | undefined): string | null {
  if (rating == null || rating <= 0) return null;
  return rating % 1 === 0 ? String(rating) : rating.toFixed(1);
}

type Props = {
  rec: Recommendation;
  width: number;
  onPress?: () => void;
};

function ProfileRexCard({ rec, width, onPress }: Props) {
  const coverPath = rexCoverStoragePathFromRecommendation(rec);
  const coverHttp = rexCoverRemoteHttpUrl(rec);
  const hasCoverImage = Boolean(coverPath || coverHttp);
  const transform = useMemo(() => gridCoverImageTransform(width), [width]);

  const ratingLabel = formatRating(rec.rating);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={rec.title}
      className="aspect-square w-full overflow-hidden rounded-xl bg-muted"
    >
      {hasCoverImage ? (
        <SignedStorageImage
          bucket={REX_IMAGES_BUCKET}
          storagePath={coverPath}
          remoteUri={coverHttp}
          className="absolute inset-0"
          accessibilityLabel={rec.title}
          imageTransform={transform}
          recyclingKey={rec.id}
          priority="low"
        />
      ) : (
        <RexPhotoPlaceholder
          categoryIcon={rec.categoryIcon}
          colors={rec.placeholderColors}
          className="absolute inset-0 h-full w-full"
          emojiSize={40}
          accessibilityLabel={rec.title}
        />
      )}
      {ratingLabel ? (
        <View
          pointerEvents="none"
          className="absolute right-2 top-2 flex-row items-center gap-1 rounded-full bg-black/55 px-2 py-0.5"
        >
          <Star size={11} color={Theme.colors.ratingStar} fill={Theme.colors.ratingStar} />
          <Text className="text-xs font-semibold text-white">{ratingLabel}</Text>
        </View>
      ) : null}
      <View
        pointerEvents="none"
        className="absolute bottom-0 left-0 right-0 bg-black/55 px-2.5 py-2"
      >
        <Text className="text-sm font-semibold text-white" numberOfLines={1}>
          {rec.title}
        </Text>
        <Text className="text-xs text-white/80" numberOfLines={1}>
          {rec.location || rec.category}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default ProfileRexCard;
