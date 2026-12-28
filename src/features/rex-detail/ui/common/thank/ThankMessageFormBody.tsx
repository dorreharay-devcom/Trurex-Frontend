import React from 'react';
import { View, Text, Pressable } from 'react-native';
import type { ThankMessageFlow } from '~/features/rex-detail/hooks/useThankMessageFlow';
import ThankMessageOptionsRadioGroup from './ThankMessageOptionsRadioGroup';
import ThankMessageCustomField from './ThankMessageCustomField';
import RadioOptionListSkeleton from '~/features/rex-detail/ui/common/RadioOptionListSkeleton';

const SUBTEXT = 'Pick a message to send along with your thank you.';

type Props = {
  flow: ThankMessageFlow;
};

function ThankMessageFormBody({ flow }: Props) {
  if (flow.optionsLoading) {
    return <RadioOptionListSkeleton />;
  }
  if (flow.optionsError) {
    return (
      <View className="items-center gap-2 py-6">
        <Text className="text-center text-sm text-muted-foreground">
          Could not load thank you messages.
        </Text>
        <Pressable onPress={() => void flow.refetchOptions()} className="rounded-lg py-2">
          <Text className="text-sm font-medium text-primary">Retry</Text>
        </Pressable>
      </View>
    );
  }
  return (
    <>
      <Text className="mb-3 text-sm text-muted-foreground">{SUBTEXT}</Text>
      <ThankMessageOptionsRadioGroup
        options={flow.options}
        selected={flow.selectedOptionId}
        onSelect={flow.selectOption}
      />
      <ThankMessageCustomField message={flow.customMessage} onChangeMessage={flow.setMessage} />
    </>
  );
}

export default ThankMessageFormBody;
