import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  loading: boolean;
  onPress: () => void;
};

function ProfileShowMoreButton({ loading, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
      accessibilityLabel="Show more"
      className="mx-4 mb-4 flex-row items-center justify-center gap-1.5 rounded-xl bg-border/30 py-3 active:opacity-70"
    >
      {loading ? (
        <ActivityIndicator size="small" color={Theme.colors.muted} />
      ) : (
        <>
          <Text className="text-sm font-semibold text-foreground">Show more</Text>
          <ChevronDown size={16} color={Theme.colors.foreground} />
        </>
      )}
    </Pressable>
  );
}

export default ProfileShowMoreButton;
