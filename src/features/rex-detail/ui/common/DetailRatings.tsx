import React from 'react';
import { View, Text } from 'react-native';
import { Star } from 'lucide-react-native';
import type { RexDetailView } from '~/features/rex-detail/hooks/useRexDetail';
import { Theme } from '~/shared/theme/Theme';
import type { DetailRatingRow } from '~/features/rex-detail/lib/detailRatings';

function OverallPill({ rating }: { rating: DetailRatingRow }) {
  return (
    <View
      accessible
      accessibilityLabel={`${rating.label} ${rating.value.toFixed(1)} out of 5`}
      className="flex-row items-center gap-1 rounded-full bg-rating-star/15 px-2.5 py-1"
    >
      <Star size={14} color={Theme.colors.ratingStar} fill={Theme.colors.ratingStar} />
      <Text className="text-sm font-bold text-foreground">{rating.value.toFixed(1)}</Text>
      <Text className="text-xs text-muted-foreground">overall</Text>
    </View>
  );
}

function RatingChip({ rating }: { rating: DetailRatingRow }) {
  return (
    <View
      accessible
      accessibilityLabel={`${rating.label} ${rating.value.toFixed(1)} out of 5`}
      className="flex-row items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5"
    >
      <Text className="text-[13px] text-foreground">{rating.label}</Text>
      <Text className="text-[13px] font-semibold text-foreground">{rating.value.toFixed(1)}</Text>
    </View>
  );
}

function DetailRatings({ ratings }: { ratings: RexDetailView['detailRatings'] }) {
  const hasRatings = ratings.overall != null || ratings.dimensions.length > 0;
  if (!hasRatings) return null;
  return (
    <View className="gap-3">
      <View className="flex-row items-center justify-between">
        <Text className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Ratings
        </Text>
        {ratings.overall ? <OverallPill rating={ratings.overall} /> : null}
      </View>
      {ratings.dimensions.length > 0 ? (
        <View className="flex-row flex-wrap gap-2">
          {ratings.dimensions.map((r, index) => (
            <RatingChip key={`${r.label}-${index}`} rating={r} />
          ))}
        </View>
      ) : null}
    </View>
  );
}

export default DetailRatings;
