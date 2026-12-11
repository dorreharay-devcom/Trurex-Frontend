import React from 'react';
import { Text, View } from 'react-native';
import { Plus, Store } from 'lucide-react-native';
import ActionButton from '~/shared/ui/primitives/ActionButton';

type Props = {
  placeName: string;
  onOpenBusinessPage?: () => void;
  onAddYourOwn?: () => void;
};

function BusinessPageButton({ onPress }: { onPress: () => void }) {
  return <ActionButton icon={Store} label="Business page" onPress={onPress} />;
}

function DetailPlaceActions({ placeName, onOpenBusinessPage, onAddYourOwn }: Props) {
  if (!onAddYourOwn) {
    return onOpenBusinessPage ? (
      <View className="flex-row">
        <BusinessPageButton onPress={onOpenBusinessPage} />
      </View>
    ) : null;
  }

  return (
    <View className="gap-3 rounded-2xl bg-border/30 p-4">
      <View className="gap-0.5">
        <Text className="font-display text-lg text-foreground">Been here too?</Text>
        <Text className="text-sm text-muted-foreground">Share your own take on {placeName}.</Text>
      </View>
      <View className="flex-row gap-2">
        <ActionButton
          icon={Plus}
          label="Add own rex"
          variant="primary"
          accessibilityLabel="Add your own rex for this place"
          onPress={onAddYourOwn}
        />
        {onOpenBusinessPage ? <BusinessPageButton onPress={onOpenBusinessPage} /> : null}
      </View>
    </View>
  );
}

export default DetailPlaceActions;
