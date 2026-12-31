import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { RexPageState } from '~/pages/rex/hooks/useRexPage';

type Props = {
  page: RexPageState;
  onGoToDiscover: () => void;
};

type FallbackProps = {
  message: string;
  onGoToDiscover: () => void;
};

function DiscoverFallback({ message, onGoToDiscover }: FallbackProps) {
  return (
    <View className="flex-1 justify-center items-center px-6">
      <Text className="text-center text-foreground mb-4">{message}</Text>
      <Pressable
        onPress={onGoToDiscover}
        accessibilityRole="button"
        className="py-2 px-4 bg-primary rounded-lg"
      >
        <Text className="text-primary-foreground font-semibold">Go to Discover</Text>
      </Pressable>
    </View>
  );
}

function RexPageBody({ page, onGoToDiscover }: Props) {
  const { rexId, recommendation, isPending, isError } = page;

  if (!rexId) {
    return (
      <DiscoverFallback message="Missing recommendation link." onGoToDiscover={onGoToDiscover} />
    );
  }
  if (isError) {
    return (
      <DiscoverFallback
        message="Couldn't open this recommendation."
        onGoToDiscover={onGoToDiscover}
      />
    );
  }
  if (!isPending && recommendation == null) {
    return <DiscoverFallback message="Recommendation not found." onGoToDiscover={onGoToDiscover} />;
  }
  return <View className="flex-1" />;
}

export default RexPageBody;
