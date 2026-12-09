import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  emoji: string;
  label: string;
  onPress: () => void;
};

function ProfileQuickLink({ emoji, label, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="h-10 flex-1 flex-row items-center gap-2 rounded-lg border border-border bg-card px-3"
    >
      <Text className="text-base">{emoji}</Text>
      <Text className="min-w-0 flex-1 text-sm font-medium text-foreground" numberOfLines={1}>
        {label}
      </Text>
      <ChevronRight size={16} color={Theme.colors.muted} />
    </TouchableOpacity>
  );
}

export default ProfileQuickLink;
