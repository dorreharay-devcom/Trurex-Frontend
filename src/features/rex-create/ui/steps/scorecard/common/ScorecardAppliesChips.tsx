import React from 'react';
import { View, Text } from 'react-native';
import { CREATE_REC_SCORE_CHIPS } from '~/features/rex-create/config/scorecard';
import SelectChip from '~/shared/ui/primitives/SelectChip';

type Props = {
  appliesSelected: Record<string, boolean>;
  onToggleApplies: (label: string) => void;
};

function ScorecardAppliesChips({ appliesSelected, onToggleApplies }: Props) {
  return (
    <View className="space-y-3">
      <Text className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        What applies?
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {CREATE_REC_SCORE_CHIPS.map((chip) => {
          const on = appliesSelected[chip] === true;
          return (
            <SelectChip
              key={chip}
              label={chip}
              selected={on}
              onPress={() => onToggleApplies(chip)}
            />
          );
        })}
      </View>
    </View>
  );
}

export default ScorecardAppliesChips;
