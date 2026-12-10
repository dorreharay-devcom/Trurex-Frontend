import React from 'react';
import { Pressable, Text } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  label: string;
  onPress: () => void;
};

function ProfileSeeAllButton({ label, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="flex-row items-center justify-center gap-1 rounded-xl bg-border/30 py-3 active:opacity-70"
    >
      <Text className="text-sm font-semibold text-foreground">{label}</Text>
      <ChevronRight size={16} color={Theme.colors.foreground} />
    </Pressable>
  );
}

export default ProfileSeeAllButton;
