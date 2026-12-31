import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { androidElevation } from '~/shared/lib/ui/styles';

type Props = {
  visible: boolean;
  loading: boolean;
  onPress: () => void;
};

export function LoadMoreButton({ visible, loading, onPress }: Props) {
  if (!visible) return null;

  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
      accessibilityLabel="Load more"
      accessibilityState={{ busy: loading, disabled: loading }}
      className="mt-3 min-h-11 flex-row items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-3 shadow-sm active:opacity-70"
      style={androidElevation(2)}
    >
      {loading ? (
        <ActivityIndicator size="small" color={Theme.colors.foreground} />
      ) : (
        <>
          <Text className="text-sm font-semibold text-foreground">Load more</Text>
          <ChevronDown size={16} color={Theme.colors.foreground} />
        </>
      )}
    </Pressable>
  );
}
