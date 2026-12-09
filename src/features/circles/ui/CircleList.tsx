import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Plus, Users } from 'lucide-react-native';
import type { CircleDisplayRow } from '~/shared/types/circles';
import { CircleGlyph } from '~/features/circles/ui/CircleGlyph';
import { Theme } from '~/shared/theme/Theme';
import { rgbaFromHexColor } from '~/shared/lib/ui/color';

const RING_ALPHA = 0.45;

type Props = {
  rows: CircleDisplayRow[];
  onOpenCircle: (circleId: string) => void;
  onCreate: () => void;
};

function memberLabel(count: number) {
  return count === 1 ? '1 person' : `${count} people`;
}

function CircleTile({ row, onPress }: { row: CircleDisplayRow; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${row.title}, ${memberLabel(row.memberCount)}`}
      className="w-[76px] items-center gap-1.5 active:opacity-70"
    >
      <View
        className="h-16 w-16 items-center justify-center rounded-full border-[1.5px]"
        style={{
          backgroundColor: row.iconBg,
          borderColor: rgbaFromHexColor(row.accent, RING_ALPHA),
        }}
      >
        <CircleGlyph iconKind={row.iconKind} color={row.accent} size={22} />
      </View>
      <View className="w-full items-center">
        <Text className="text-xs font-semibold text-foreground" numberOfLines={1}>
          {row.title}
        </Text>
        <Text className="text-[11px] text-muted-foreground" numberOfLines={1}>
          {memberLabel(row.memberCount)}
        </Text>
      </View>
    </Pressable>
  );
}

function NewCircleTile({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="New circle"
      className="w-[76px] items-center gap-1.5 active:opacity-70"
    >
      <View className="h-16 w-16 items-center justify-center rounded-full border border-dashed border-muted bg-card">
        <Plus size={22} color={Theme.colors.secondaryText} />
      </View>
      <Text className="text-xs font-semibold text-foreground">New</Text>
    </Pressable>
  );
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
      <NewCircleTile onPress={onCreate} />
      {rows.map((row) => (
        <CircleTile key={row.id} row={row} onPress={() => onOpenCircle(row.id)} />
      ))}
    </ScrollView>
  );
};

export default CircleList;
