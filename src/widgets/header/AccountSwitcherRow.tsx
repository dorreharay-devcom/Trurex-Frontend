import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { withHandlePrefix } from '~/shared/lib/recommendation/mapApiRow';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';
import type { AccountSwitcherRow as Row } from '~/widgets/header/accountSwitcherRows';

type Props = {
  row: Row;
  onPress: () => void;
};

function AccountSwitcherRow({ row, onPress }: Props) {
  const handle = withHandlePrefix(row.handle);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={row.current ? `${row.name}, current account` : `Switch to ${row.name}`}
      accessibilityState={{ selected: row.current }}
      className="flex-row items-center gap-3 border-b border-border px-3 py-3"
    >
      <SignedUserAvatar name={row.name} avatar={row.avatarUrl} className="h-12 w-12" sizePt={48} />
      <View className="min-w-0 flex-1">
        <Text className="font-display text-base font-semibold text-foreground" numberOfLines={1}>
          {row.name}
        </Text>
        {handle ? (
          <Text className="text-sm text-muted-foreground" numberOfLines={1}>
            {handle}
          </Text>
        ) : null}
      </View>
      {row.current ? <Text className="text-sm text-muted-foreground">Current</Text> : null}
    </TouchableOpacity>
  );
}

export default AccountSwitcherRow;
