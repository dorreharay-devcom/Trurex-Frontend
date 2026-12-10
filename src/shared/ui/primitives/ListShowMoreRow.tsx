import React from 'react';
import { Pressable, Text } from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

function ListShowMoreRow({
  onPress,
  disabled = false,
}: {
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      className="flex-row items-center justify-center gap-1 border-t border-border py-3 active:opacity-70"
    >
      <Text className="text-sm font-semibold text-accent-foreground">Show more</Text>
      <ChevronDown size={16} color={Theme.colors.accentForeground} />
    </Pressable>
  );
}

export default ListShowMoreRow;
