import React from 'react';
import { Text, View } from 'react-native';
import type { CircleApiRow } from '~/features/circles/types/circle';
import type { CircleDisplayRow } from '~/shared/types/circles';
import { memberCountLabel } from '~/features/circles/lib/labels';
import { CircleGlyph } from '~/features/circles/ui/CircleGlyph';
import { rgbaFromHexColor } from '~/shared/lib/ui/color';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const RING_ALPHA = 0.45;

type Props = {
  circle: CircleApiRow;
  displayRow: CircleDisplayRow;
  memberCount: number | null;
};

const CircleSummaryHeader = ({ circle, displayRow, memberCount }: Props) => {
  const subtitle = circle.description?.trim() || displayRow.subtitle;

  return (
    <View className="mb-8 items-center gap-2">
      <View
        className="mb-1 h-20 w-20 items-center justify-center rounded-full border-[1.5px]"
        style={{
          backgroundColor: displayRow.iconBg,
          borderColor: rgbaFromHexColor(displayRow.accent, RING_ALPHA),
        }}
      >
        <CircleGlyph iconKind={displayRow.iconKind} color={displayRow.accent} size={30} />
      </View>
      <Text
        accessibilityRole="header"
        className="text-center font-display text-2xl text-foreground"
      >
        {circle.name}
      </Text>
      {subtitle ? (
        <Text className="max-w-xs text-center text-sm text-muted-foreground">{subtitle}</Text>
      ) : null}
      {memberCount == null ? (
        <Skeleton className="my-0.5 h-4 w-20 rounded bg-border/40" />
      ) : (
        <Text className="text-sm font-semibold text-muted-foreground">
          {memberCountLabel(memberCount)}
        </Text>
      )}
    </View>
  );
};

export default CircleSummaryHeader;
