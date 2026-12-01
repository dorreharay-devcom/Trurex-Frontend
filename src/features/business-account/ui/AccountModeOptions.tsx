import React from 'react';
import { Text, View } from 'react-native';
import { Store, User } from 'lucide-react-native';
import SelectableSheetRow from '~/features/collections/ui/common/SelectableSheetRow';
import {
  ACCOUNT_MODE,
  ACCOUNT_MODE_OPTIONS,
  type AccountMode,
} from '~/features/business-account/config/accountMode';
import { Theme } from '~/shared/theme/Theme';

const MODE_ICON = {
  [ACCOUNT_MODE.personal]: User,
  [ACCOUNT_MODE.business]: Store,
} as const;

type Props = {
  mode: AccountMode;
  onSelect: (mode: AccountMode) => void;
};

function AccountModeOptions({ mode, onSelect }: Props) {
  return (
    <View className="mb-2 gap-0.5 border-b border-border pb-2">
      <Text
        className="px-3 pb-3 font-display text-base font-medium text-foreground"
        accessibilityRole="header"
      >
        Switch account
      </Text>
      {ACCOUNT_MODE_OPTIONS.map((option) => {
        const Icon = MODE_ICON[option.id];
        return (
          <SelectableSheetRow
            key={option.id}
            thumbnail={
              <View className="h-10 w-10 items-center justify-center rounded-full bg-accent">
                <Icon size={18} color={Theme.colors.accentForeground} />
              </View>
            }
            title={option.label}
            subtitle={option.description}
            selected={option.id === mode}
            onPress={() => onSelect(option.id)}
          />
        );
      })}
    </View>
  );
}

export default AccountModeOptions;
