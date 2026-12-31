import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { isWeb } from '~/shared/lib/ui/platform';

export function DetailTopBar({
  onBack,
  title,
  children,
}: {
  onBack: () => void;
  title?: string;
  children?: React.ReactNode;
}) {
  return (
    <View
      className="sticky top-0 z-10 border-b border-border bg-card/95 px-4 py-4 backdrop-blur sm:px-6"
      style={!isWeb ? { position: 'relative', zIndex: 50, elevation: 50 } : undefined}
    >
      <View className="min-h-9 flex-row items-center">
        <View className="w-[60px] items-start justify-center">
          <Pressable
            onPress={onBack}
            className="flex-row items-center gap-1.5 rounded-lg py-0.5 active:opacity-80"
            accessibilityRole="button"
            accessibilityLabel="Back"
          >
            <ArrowLeft size={20} color={Theme.colors.secondaryText} />
            <Text className="text-sm font-medium text-foreground">Back</Text>
          </Pressable>
        </View>
        <View className="min-w-0 flex-1 items-center">
          {title ? (
            <Text
              accessibilityRole="header"
              className="text-base font-semibold text-foreground"
              numberOfLines={1}
            >
              {title}
            </Text>
          ) : null}
        </View>
        <View className="min-w-[60px] shrink-0 flex-row items-center justify-end gap-1">
          {children}
        </View>
      </View>
    </View>
  );
}
