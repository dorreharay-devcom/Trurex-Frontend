import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { Star } from 'lucide-react-native';
import type { RexDetailView } from '~/features/rex-detail/hooks/useRexDetail';
import { Theme } from '~/shared/theme/Theme';
import type { DetailRatingRow } from '~/features/rex-detail/lib/detailRatings';
import { isListCollapsible, visibleListItems } from '~/shared/lib/data/collapsibleList';
import { ShowAllToggle } from '~/shared/ui/primitives/ShowAllToggle';

const COLLAPSED_DIMENSIONS = 4;

function OverallScore({ rating }: { rating: DetailRatingRow }) {
  return (
    <View
      accessible
      accessibilityLabel={`${rating.label} ${rating.value.toFixed(1)} out of 5`}
      className="flex-row items-center gap-2"
    >
      <Star size={20} color={Theme.colors.ratingStar} fill={Theme.colors.ratingStar} />
      <Text className="font-display text-2xl text-foreground">{rating.value.toFixed(1)}</Text>
      <Text className="text-sm text-muted-foreground">{rating.label}</Text>
    </View>
  );
}

function RatingRow({ rating }: { rating: DetailRatingRow }) {
  return (
    <View
      accessible
      accessibilityLabel={`${rating.label} ${rating.value.toFixed(1)} out of 5`}
      className="flex-row items-center justify-between gap-3"
    >
      <Text className="min-w-0 flex-1 text-sm text-foreground">{rating.label}</Text>
      <Text className="text-sm font-semibold text-foreground">{rating.value.toFixed(1)}</Text>
    </View>
  );
}

function DetailRatings({ ratings }: { ratings: RexDetailView['detailRatings'] }) {
  const [showAll, setShowAll] = useState(false);
  const hasRatings = ratings.overall != null || ratings.dimensions.length > 0;
  if (!hasRatings) return null;
  const collapsible = isListCollapsible(ratings.dimensions, COLLAPSED_DIMENSIONS);

  return (
    <View className="gap-3 rounded-xl bg-border/30 p-4">
      {ratings.overall || collapsible ? (
        <View className="flex-row items-center justify-between gap-3">
          {ratings.overall ? <OverallScore rating={ratings.overall} /> : <View />}
          {collapsible ? (
            <ShowAllToggle
              showAll={showAll}
              total={ratings.dimensions.length}
              onToggle={() => setShowAll((value) => !value)}
            />
          ) : null}
        </View>
      ) : null}
      {ratings.overall != null && ratings.dimensions.length > 0 ? (
        <View className="h-px bg-border" />
      ) : null}
      {visibleListItems(ratings.dimensions, showAll, COLLAPSED_DIMENSIONS).map((r, index) => (
        <RatingRow key={`${r.label}-${index}`} rating={r} />
      ))}
    </View>
  );
}

export default DetailRatings;
