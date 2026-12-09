import React from 'react';
import { View } from 'react-native';
import { Check } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  selected: boolean;
  color: string;
};

function PickCheck({ selected, color }: Props) {
  return (
    <View
      className="h-6 w-6 items-center justify-center rounded-full border-2"
      style={{
        borderColor: selected ? color : Theme.colors.border,
        backgroundColor: selected ? color : 'transparent',
      }}
    >
      {selected ? <Check size={14} color={Theme.colors.white} strokeWidth={3} /> : null}
    </View>
  );
}

export default PickCheck;
