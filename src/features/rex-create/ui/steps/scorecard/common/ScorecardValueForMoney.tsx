import React from 'react';
import { View, Text } from 'react-native';
import { isWeb } from '~/shared/lib/ui/platform';
import SelectChip from '~/shared/ui/primitives/SelectChip';
import { VALUE_FOR_MONEY_LABELS } from '~/shared/lib/recommendation';

type Props = {
  value: number | null;
  onChange: (v: number | null) => void;
};

function ScorecardValueForMoney({ value, onChange }: Props) {
  return (
    <View className="gap-3" style={isWeb ? undefined : { marginBottom: 8 }}>
      <View className="gap-1">
        <Text className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Value for money
        </Text>
        <Text className="text-sm text-muted-foreground">Help others plan — how was the value?</Text>
      </View>
      <View className="flex-row flex-wrap gap-2">
        {VALUE_FOR_MONEY_LABELS.map((label, i) => {
          const val = i + 1;
          const selected = value === val;
          return (
            <SelectChip
              key={label}
              label={label}
              selected={selected}
              accessibilityLabel={`Value for money: ${label}`}
              onPress={() => onChange(selected ? null : val)}
            />
          );
        })}
      </View>
    </View>
  );
}

export default ScorecardValueForMoney;
