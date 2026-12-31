import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SlidersHorizontal } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { buttonA11y } from '~/shared/lib/a11y';
import { cn } from '~/shared/lib/ui/styles';

type Props = {
  activeCount: number;
  onPress: () => void;
};

const DiscoverFilterButton = ({ activeCount, onPress }: Props) => {
  const active = activeCount > 0;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      hitSlop={{ top: 6, bottom: 6 }}
      className={cn(
        'h-10 w-10 items-center justify-center rounded-xl border',
        active ? 'border-primary bg-primary' : 'border-border bg-card',
      )}
      {...buttonA11y(active ? `Filters, ${activeCount} active` : 'Filters')}
    >
      <SlidersHorizontal
        size={18}
        color={active ? Theme.colors.primaryForeground : Theme.colors.foreground}
      />
      {active ? (
        <View
          pointerEvents="none"
          className="absolute -right-1.5 -top-1.5 h-5 min-w-5 items-center justify-center rounded-full border-2 border-background bg-foreground px-1"
        >
          <Text className="text-[10px] font-bold text-white">{activeCount}</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
};

export default DiscoverFilterButton;
