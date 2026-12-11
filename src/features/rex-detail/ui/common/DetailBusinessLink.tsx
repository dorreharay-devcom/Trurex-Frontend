import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronRight, Store } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

function DetailBusinessLink({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      accessibilityLabel="Open business page"
      className="flex-row items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 active:opacity-80"
    >
      <View className="h-10 w-10 items-center justify-center rounded-full bg-accent">
        <Store size={18} color={Theme.colors.accentForeground} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-[15px] font-semibold text-foreground">Business page</Text>
        <Text className="text-xs text-muted-foreground">
          All rex, scores and photos for this place
        </Text>
      </View>
      <ChevronRight size={18} color={Theme.colors.muted} />
    </Pressable>
  );
}

export default DetailBusinessLink;
