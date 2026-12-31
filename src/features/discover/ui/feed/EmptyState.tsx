import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { PlusCircle } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type EmptyStateProps = {
  loading: boolean;
  onCreateRex?: () => void;
};

const EmptyState = ({ loading, onCreateRex }: EmptyStateProps) => {
  if (loading) return null;

  return (
    <View className="items-center py-16 px-4 gap-4">
      <Text className="text-4xl">🔍</Text>
      <Text className="font-display font-semibold text-foreground text-center">
        No recommendations here yet.
      </Text>
      <Text className="text-sm text-muted-foreground text-center">Know a great one? Add it.</Text>
      {onCreateRex && (
        <TouchableOpacity
          onPress={onCreateRex}
          activeOpacity={0.8}
          className="flex-row items-center gap-2 px-5 py-2.5 rounded-xl bg-primary"
        >
          <PlusCircle size={16} color={Theme.colors.primaryForeground} />
          <Text className="text-sm font-semibold text-primary-foreground">Add Recommendation</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default EmptyState;
