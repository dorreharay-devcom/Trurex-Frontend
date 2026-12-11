import React from 'react';
import { View } from 'react-native';
import { Plus, Store } from 'lucide-react-native';
import OutlineActionButton from '~/shared/ui/primitives/OutlineActionButton';

type Props = {
  onOpenBusinessPage?: () => void;
  onAddYourOwn?: () => void;
};

function DetailPlaceActions({ onOpenBusinessPage, onAddYourOwn }: Props) {
  if (!onOpenBusinessPage && !onAddYourOwn) return null;

  return (
    <View className="flex-row gap-2">
      {onOpenBusinessPage ? (
        <OutlineActionButton icon={Store} label="Business page" onPress={onOpenBusinessPage} />
      ) : null}
      {onAddYourOwn ? (
        <OutlineActionButton
          icon={Plus}
          label="Add own rex"
          accessibilityLabel="Add your own rex for this place"
          onPress={onAddYourOwn}
        />
      ) : null}
    </View>
  );
}

export default DetailPlaceActions;
