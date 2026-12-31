import React from 'react';
import { View, Text } from 'react-native';
import StepTitle from '~/shared/ui/layout/StepTitle';

type Props = {
  categoryEmoji: string;
  typeStepDisplayName: string | null;
  filledCount: number;
  totalSlots: number;
};

function ScorecardIntro({ categoryEmoji, typeStepDisplayName, filledCount, totalSlots }: Props) {
  const typeTrimmed = typeStepDisplayName?.trim() ?? '';

  return (
    <View className="items-center space-y-2">
      <StepTitle>{categoryEmoji} Rate your experience</StepTitle>
      {typeTrimmed.length > 0 ? (
        <Text className="text-center text-sm font-semibold text-muted-foreground">
          {typeTrimmed}
        </Text>
      ) : null}
      <Text className="text-center text-sm text-muted-foreground">
        All fields are optional — share as much or as little as you like
      </Text>

      <Text className="text-center text-xs font-medium text-accent-foreground">
        {filledCount} of {totalSlots} ratings filled
      </Text>
    </View>
  );
}

export default ScorecardIntro;
