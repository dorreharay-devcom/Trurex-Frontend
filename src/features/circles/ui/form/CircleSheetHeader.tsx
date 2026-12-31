import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ArrowLeft, X } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  onClose: () => void;
};

const CircleSheetHeader = ({ title, subtitle, onBack, onClose }: Props) => (
  <View className="mb-4 flex-row items-start gap-3">
    {onBack ? (
      <Pressable
        onPress={onBack}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel="Back to circles"
        className="p-1 active:opacity-70"
      >
        <ArrowLeft size={20} color={Theme.colors.secondaryText} />
      </Pressable>
    ) : null}
    <View className="min-w-0 flex-1">
      <Text accessibilityRole="header" className="font-display text-lg text-foreground">
        {title}
      </Text>
      {subtitle ? (
        <Text className="text-sm text-muted-foreground" numberOfLines={1}>
          {subtitle}
        </Text>
      ) : null}
    </View>
    <Pressable
      onPress={onClose}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Close"
      className="p-1 active:opacity-70"
    >
      <X size={22} color={Theme.colors.secondaryText} />
    </Pressable>
  </View>
);

export default CircleSheetHeader;
