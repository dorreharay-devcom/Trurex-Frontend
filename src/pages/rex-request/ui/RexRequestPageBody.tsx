import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { RexRequestPageState } from '~/pages/rex-request/hooks/useRexRequestPage';

type Props = {
  page: RexRequestPageState;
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

function RexRequestPageBody({ page, onGoToDiscover }: Props) {
  const { requestId, request, isPending, isError } = page;

  if (!requestId) {
    return <DiscoverFallback message="Missing request link." onGoToDiscover={onGoToDiscover} />;
  }
  if (isError) {
    return (
      <DiscoverFallback message="Couldn't open this request." onGoToDiscover={onGoToDiscover} />
    );
  }
  if (!isPending && request == null) {
    return <DiscoverFallback message="Request not found." onGoToDiscover={onGoToDiscover} />;
  }
  return <View className="flex-1" />;
}

export default RexRequestPageBody;
