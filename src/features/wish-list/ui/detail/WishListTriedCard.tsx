import React from 'react';
import { Text, View } from 'react-native';
import { Check } from 'lucide-react-native';
import ActionButton from '~/shared/ui/primitives/ActionButton';

function WishListTriedCard({ onPress }: { onPress: () => void }) {
  return (
    <View className="gap-3 rounded-2xl bg-border/30 p-4">
      <View className="gap-0.5">
        <Text className="font-display text-lg text-foreground">Tried it yet?</Text>
        <Text className="text-sm text-muted-foreground">
          Mark it as tried and share a Rex about it.
        </Text>
      </View>
      <View className="flex-row">
        <ActionButton
          icon={Check}
          label="I've tried it"
          variant="primary"
          accessibilityLabel="I've tried this now"
          onPress={onPress}
        />
      </View>
    </View>
  );
}

export default WishListTriedCard;
