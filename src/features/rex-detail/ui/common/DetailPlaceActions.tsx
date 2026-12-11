import React from 'react';
import { Text, View } from 'react-native';
import { Plus } from 'lucide-react-native';
import ActionButton from '~/shared/ui/primitives/ActionButton';

type Props = {
  placeName: string;
  onAddYourOwn?: () => void;
};

function DetailPlaceActions({ placeName, onAddYourOwn }: Props) {
  if (!onAddYourOwn) return null;

  return (
    <View className="gap-3 rounded-2xl bg-border/30 p-4">
      <View className="gap-0.5">
        <Text className="font-display text-lg text-foreground">Been here too?</Text>
        <Text className="text-sm text-muted-foreground">Share your own take on {placeName}.</Text>
      </View>
      <View className="flex-row">
        <ActionButton
          icon={Plus}
          label="Add own rex"
          variant="primary"
          accessibilityLabel="Add your own rex for this place"
          onPress={onAddYourOwn}
        />
      </View>
    </View>
  );
}

export default DetailPlaceActions;
