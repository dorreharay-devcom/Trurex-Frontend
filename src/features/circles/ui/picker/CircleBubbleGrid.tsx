import React from 'react';
import { View } from 'react-native';
import type { CircleDisplayRow } from '~/shared/types/circles';
import { circleBubbleSubtitle } from '~/features/circles/lib/circlesPicker';
import { CircleBubble, NewCircleBubble } from '~/features/circles/ui/CircleBubble';
import { cn } from '~/shared/lib/ui/styles';

type Props = {
  circles: CircleDisplayRow[];
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
  onCreate: () => void;
  disabled?: boolean;
};

function CircleBubbleGrid({ circles, selectedIds, onToggle, onCreate, disabled = false }: Props) {
  return (
    <View
      pointerEvents={disabled ? 'none' : 'auto'}
      className={cn(
        'flex-row flex-wrap justify-center gap-x-1.5 gap-y-4',
        disabled && 'opacity-40',
      )}
    >
      {circles.map((circle) => (
        <CircleBubble
          key={circle.id}
          title={circle.title}
          subtitle={circleBubbleSubtitle(circle)}
          iconKind={circle.iconKind}
          accent={circle.accent}
          iconBg={circle.iconBg}
          selected={!disabled && selectedIds.has(circle.id)}
          disabled={disabled}
          onPress={() => onToggle(circle.id)}
        />
      ))}
      <NewCircleBubble disabled={disabled} onPress={onCreate} />
    </View>
  );
}

export default CircleBubbleGrid;
