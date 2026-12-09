import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  emoji: string;
  title: string;
  subtitle: string;
  onPress: () => void;
};

function ProfileLinkRow({ emoji, title, subtitle, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={title}
      className="flex-row items-center gap-3 px-4 py-3.5"
    >
      <Text className="text-2xl">{emoji}</Text>
      <View className="min-w-0 flex-1 gap-0.5">
        <Text className="text-sm font-semibold text-foreground">{title}</Text>
        <Text className="text-xs text-muted-foreground">{subtitle}</Text>
      </View>
      <ChevronRight size={18} color={Theme.colors.muted} />
    </TouchableOpacity>
  );
}

export default ProfileLinkRow;
