import React from 'react';
import { View } from 'react-native';
import { Lock } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import CirclePickRow from './CirclePickRow';
import PickCheck from './PickCheck';

type Props = {
  selected: boolean;
  onChange: (selected: boolean) => void;
};

function PrivateRexRow({ selected, onChange }: Props) {
  return (
    <View className="overflow-hidden rounded-xl border border-border bg-card">
      <CirclePickRow
        title="Only me"
        subtitle="Keep this Rex private"
        icon={
          <View className="h-10 w-10 items-center justify-center rounded-full bg-accent">
            <Lock size={18} color={Theme.colors.accentForeground} />
          </View>
        }
        trailing={<PickCheck selected={selected} color={Theme.colors.primaryForeground} />}
        selected={selected}
        onPress={() => onChange(!selected)}
      />
    </View>
  );
}

export default PrivateRexRow;
