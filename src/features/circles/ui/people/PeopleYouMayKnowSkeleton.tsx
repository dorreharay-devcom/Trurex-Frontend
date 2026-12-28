import React from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const CARD_COUNT = 3;

type Props = {
  cardStyle: StyleProp<ViewStyle>;
};

const PeopleYouMayKnowSkeleton = ({ cardStyle }: Props) => (
  <View className="flex-row gap-3 overflow-hidden pb-1">
    {Array.from({ length: CARD_COUNT }, (_, index) => (
      <View key={index} className="items-center gap-3 px-3 pb-3 pt-5" style={cardStyle}>
        <View className="w-full items-center gap-2">
          <Skeleton className="h-16 w-16 rounded-full bg-border/40" />
          <View className="w-full items-center gap-1.5">
            <Skeleton className="h-4 w-24 rounded bg-border/40" />
            <Skeleton className="h-3 w-16 rounded bg-border/40" />
          </View>
        </View>
        <Skeleton className="h-7 w-full rounded-lg bg-border/40" />
      </View>
    ))}
  </View>
);

export default PeopleYouMayKnowSkeleton;
