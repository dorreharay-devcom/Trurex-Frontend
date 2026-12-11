import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Users } from 'lucide-react-native';
import type { CircleDisplayRow } from '~/shared/types/circles';
import { CircleBubble, NewCircleBubble } from '~/features/circles/ui/CircleBubble';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  rows: CircleDisplayRow[];
  onOpenCircle: (circleId: string) => void;
  onCreate: () => void;
};

function memberLabel(count: number) {
  return count === 1 ? '1 person' : `${count} people`;
}

const CircleList = ({ rows, onOpenCircle, onCreate }: Props) => {
  if (rows.length === 0) {
    return (
      <View className="items-center py-10">
        <Users size={40} color={Theme.colors.muted} style={{ opacity: 0.45 }} />
        <Text className="mt-3 text-sm font-medium text-muted-foreground">No circles yet</Text>
        <Text className="mt-1 max-w-xs text-center text-xs text-muted-foreground">
          Create a circle and add people from Followers or Trusted.
        </Text>
        <Pressable
          onPress={onCreate}
          accessibilityRole="button"
          className="mt-4 rounded-lg bg-primary px-4 py-2 active:opacity-90"
        >
          <Text className="text-sm font-semibold text-primary-foreground">New circle</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="-mx-4"
      contentContainerClassName="gap-3 px-4"
    >
      <NewCircleBubble onPress={onCreate} />
      {rows.map((row) => (
        <CircleBubble
          key={row.id}
          title={row.title}
          subtitle={memberLabel(row.memberCount)}
          iconKind={row.iconKind}
          accent={row.accent}
          iconBg={row.iconBg}
          onPress={() => onOpenCircle(row.id)}
        />
      ))}
    </ScrollView>
  );
};

export default CircleList;
