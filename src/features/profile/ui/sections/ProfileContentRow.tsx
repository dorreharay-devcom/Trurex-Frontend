import React, { type ReactNode } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

const SKELETON_COUNT = 3;

type Props = {
  title: string;
  count: number;
  loading: boolean;
  emptyLabel?: string;
  skeletonWidth: number;
  skeletonHeight: number;
  onSeeAll: () => void;
  children: ReactNode;
};

function RowHeader({
  title,
  count,
  onSeeAll,
}: {
  title: string;
  count: number;
  onSeeAll?: () => void;
}) {
  return (
    <View className="flex-row items-center justify-between px-4">
      <Text className="font-display text-lg text-foreground">
        {title}
        {count > 0 ? <Text className="text-muted-foreground"> · {count}</Text> : null}
      </Text>
      {onSeeAll ? (
        <Pressable
          onPress={onSeeAll}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`See all ${title}`}
          className="flex-row items-center gap-0.5 active:opacity-70"
        >
          <Text className="text-sm font-semibold text-accent-foreground">See all</Text>
          <ChevronRight size={16} color={Theme.colors.accentForeground} />
        </Pressable>
      ) : null}
    </View>
  );
}

function ProfileContentRow({
  title,
  count,
  loading,
  emptyLabel,
  skeletonWidth,
  skeletonHeight,
  onSeeAll,
  children,
}: Props) {
  if (!loading && count === 0 && !emptyLabel) return null;

  return (
    <View className="gap-3">
      <RowHeader title={title} count={count} onSeeAll={count > 0 ? onSeeAll : undefined} />
      {count > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-3 px-4"
        >
          {children}
        </ScrollView>
      ) : loading ? (
        <View className="flex-row gap-3 overflow-hidden px-4">
          {Array.from({ length: SKELETON_COUNT }, (_, i) => (
            <View
              key={i}
              className="rounded-xl bg-border/40"
              style={{ width: skeletonWidth, height: skeletonHeight }}
            />
          ))}
        </View>
      ) : (
        <Text className="px-4 text-sm text-muted-foreground">{emptyLabel}</Text>
      )}
    </View>
  );
}

export default ProfileContentRow;
