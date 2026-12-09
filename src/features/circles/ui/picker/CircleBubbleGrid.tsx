import React from 'react';
import { View } from 'react-native';
import type { CircleDisplayRow } from '~/shared/types/circles';
import { circleBubbleSubtitle } from '~/features/circles/lib/circlesPicker';
import { CircleBubble, NewCircleBubble } from '~/features/circles/ui/CircleBubble';

type Props = {
  circles: CircleDisplayRow[];
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
  onCreate: () => void;
};

function CircleBubbleGrid({ circles, selectedIds, onToggle, onCreate }: Props) {
  return (
    <View className="flex-row flex-wrap justify-center gap-x-1.5 gap-y-4">
      {circles.map((circle) => (
        <CircleBubble
          key={circle.id}
          title={circle.title}
          subtitle={circleBubbleSubtitle(circle)}
          iconKind={circle.iconKind}
          accent={circle.accent}
          iconBg={circle.iconBg}
          selected={selectedIds.has(circle.id)}
          onPress={() => onToggle(circle.id)}
        />
      ))}
      <NewCircleBubble onPress={onCreate} />
    </View>
  );
}

export default CircleBubbleGrid;
