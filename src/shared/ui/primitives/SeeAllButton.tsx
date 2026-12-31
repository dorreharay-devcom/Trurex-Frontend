import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import { ChevronDown, ChevronRight } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  label: string;
  chevron?: 'right' | 'down';
  loading?: boolean;
  onPress: () => void;
};

function SeeAllButton({ label, chevron = 'right', loading = false, onPress }: Props) {
  const Chevron = chevron === 'down' ? ChevronDown : ChevronRight;
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ busy: loading, disabled: loading }}
      className="min-h-11 flex-row items-center justify-center gap-1 rounded-xl bg-border/30 py-3 active:opacity-70"
    >
      {loading ? (
        <ActivityIndicator size="small" color={Theme.colors.foreground} />
      ) : (
        <>
          <Text className="text-sm font-semibold text-foreground">{label}</Text>
          <Chevron size={16} color={Theme.colors.foreground} />
        </>
      )}
    </Pressable>
  );
}

export default SeeAllButton;
