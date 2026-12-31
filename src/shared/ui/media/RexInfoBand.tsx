import React from 'react';
import { View, Text, type TextStyle } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { valueForMoneyLabel } from '~/shared/lib/recommendation';
import { isWeb } from '~/shared/lib/ui/platform';
import { cn } from '~/shared/lib/ui/styles';
import { Star, MapPin, DollarSign } from '~/shared/ui/icons';

const addressEllipsisStyle = isWeb
  ? ({ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } as TextStyle)
  : undefined;

function MetaLine({ icon: Icon, text }: { icon: LucideIcon; text: string | undefined }) {
  if (!text) return null;
  return (
    <View className="w-full flex-row items-center gap-1">
      <Icon size={12} color="rgba(255,255,255,0.8)" />
      <Text
        className="min-w-0 flex-1 text-xs text-white/80"
        numberOfLines={1}
        ellipsizeMode="tail"
        style={addressEllipsisStyle}
      >
        {text}
      </Text>
    </View>
  );
}

function formatRating(rating: number) {
  return rating % 1 === 0 ? String(rating) : rating.toFixed(1);
}

function RatingLine({
  rating,
  valueForMoney,
}: {
  rating: number | null | undefined;
  valueForMoney: number | null | undefined;
}) {
  const showStarRating = rating != null && rating > 0;
  const vfmLabel = valueForMoney != null ? valueForMoneyLabel(valueForMoney) : null;
  if (!showStarRating && !vfmLabel) return null;
  return (
    <View className="flex-row items-center gap-x-3 gap-y-1">
      {showStarRating ? (
        <View className="flex-row items-center gap-1">
          <Star size={12} color={Theme.colors.ratingStar} fill={Theme.colors.ratingStar} />
          <Text className="text-xs text-rating-star">{formatRating(rating)}</Text>
        </View>
      ) : null}
      {vfmLabel ? (
        <View className="flex-row items-center gap-0.5">
          <DollarSign size={12} color="rgba(255,255,255,0.9)" />
          <Text className="text-[11px] text-white/90">{vfmLabel}</Text>
        </View>
      ) : null}
    </View>
  );
}

type Props = {
  title: string;
  location?: string;
  rating?: number | null;
  valueForMoney?: number | null;
  size?: 'md' | 'lg';
};

export function RexInfoBand({ title, location, rating, valueForMoney, size = 'md' }: Props) {
  return (
    <View pointerEvents="none" className="absolute bottom-0 left-0 right-0 bg-black/55 p-3">
      <Text className={cn('font-bold text-white', size === 'lg' ? 'text-xl' : 'text-lg')}>
        {title}
      </Text>
      <View className="mt-1 flex-col items-start gap-y-1">
        <MetaLine icon={MapPin} text={location} />
        <RatingLine rating={rating} valueForMoney={valueForMoney} />
      </View>
    </View>
  );
}
