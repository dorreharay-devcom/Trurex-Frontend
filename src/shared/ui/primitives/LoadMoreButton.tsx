import React from 'react';
import { View } from 'react-native';
import SeeAllButton from '~/shared/ui/primitives/SeeAllButton';

type Props = {
  visible: boolean;
  loading: boolean;
  onPress: () => void;
};

export function LoadMoreButton({ visible, loading, onPress }: Props) {
  if (!visible) return null;

  return (
    <View className="mt-3">
      <SeeAllButton label="Load more" chevron="down" loading={loading} onPress={onPress} />
    </View>
  );
}
