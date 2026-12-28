import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { RexRequestPageState } from '~/pages/rex-request/hooks/useRexRequestPage';
import RexRequestDetailSkeleton from '~/features/rex-requests/ui/detail/RexRequestDetailSkeleton';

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
      <Pressable onPress={onGoToDiscover} className="py-2 px-4 bg-primary rounded-lg">
        <Text className="text-white font-semibold">Go to Discover</Text>
      </Pressable>
    </View>
  );
}

function RexRequestPageBody({ page, onGoToDiscover }: Props) {
  const { requestId, request, isPending, isError } = page;

  if (!requestId) {
    return <DiscoverFallback message="Missing request link." onGoToDiscover={onGoToDiscover} />;
  }
  if (isPending) {
    return <RexRequestDetailSkeleton />;
  }
  if (isError) {
    return (
      <DiscoverFallback message="Couldn't open this request." onGoToDiscover={onGoToDiscover} />
    );
  }
  if (request == null) {
    return <DiscoverFallback message="Request not found." onGoToDiscover={onGoToDiscover} />;
  }
  return <View className="flex-1" />;
}

export default RexRequestPageBody;
