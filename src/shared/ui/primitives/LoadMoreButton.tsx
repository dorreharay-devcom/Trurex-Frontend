import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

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
      className="mt-3 min-h-11 min-w-[148px] flex-row items-center justify-center gap-1.5 self-center rounded-full bg-primary px-5 py-3 active:opacity-80"
    >
      {loading ? (
        <ActivityIndicator size="small" color={Theme.colors.primaryForeground} />
      ) : (
        <>
          <Text className="text-sm font-semibold text-primary-foreground">Load more</Text>
          <ChevronDown size={16} color={Theme.colors.primaryForeground} />
        </>
      )}
    </Pressable>
  );
}
