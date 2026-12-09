import React from 'react';
import { View } from 'react-native';
import { Plus } from 'lucide-react-native';
import type { CircleDisplayRow } from '~/shared/types/circles';
import { circleFooterSubtitle } from '~/features/circles/lib/circlesPicker';
import { CircleGlyph } from '~/features/circles/ui/CircleGlyph';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';
import CirclePickRow from './CirclePickRow';
import PickCheck from './PickCheck';

function CircleIcon({ circle }: { circle: CircleDisplayRow }) {
  return (
    <View
      className="h-10 w-10 items-center justify-center rounded-full"
      style={{ backgroundColor: circle.iconBg }}
    >
      <CircleGlyph iconKind={circle.iconKind} color={circle.accent} size={18} />
    </View>
  );
}

function NewCircleIcon() {
  return (
    <View className="h-10 w-10 items-center justify-center rounded-full border border-dashed border-muted">
      <Plus size={18} color={Theme.colors.secondaryText} />
    </View>
  );
}

type Props = {
  circles: CircleDisplayRow[];
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
  onCreate?: () => void;
  disabled?: boolean;
};

function CirclePickList({ circles, selectedIds, onToggle, onCreate, disabled = false }: Props) {
  return (
    <View
      className={cn(
        'overflow-hidden rounded-xl border border-border bg-card',
        disabled && 'opacity-40',
      )}
    >
      {circles.map((circle, index) => {
        const selected = !disabled && selectedIds.has(circle.id);
        return (
          <CirclePickRow
            key={circle.id}
            title={circle.title}
            subtitle={circleFooterSubtitle(circle)}
            icon={<CircleIcon circle={circle} />}
            trailing={<PickCheck selected={selected} color={circle.accent} />}
            selected={selected}
            divider={index > 0}
            disabled={disabled}
            onPress={() => onToggle(circle.id)}
          />
        );
      })}
      {onCreate ? (
        <CirclePickRow
          title="New circle"
          subtitle="Create one and share with it"
          icon={<NewCircleIcon />}
          trailing={null}
          selected={false}
          divider={circles.length > 0}
          disabled={disabled}
          role="button"
          onPress={onCreate}
        />
      ) : null}
    </View>
  );
}

export default CirclePickList;
