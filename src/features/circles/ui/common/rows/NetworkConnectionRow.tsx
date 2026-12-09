import React from 'react';
import { Pressable, Text } from 'react-native';
import type { NetworkUserRow } from '~/features/circles/types/networkUser';
import ConnectionRowShell from '~/features/circles/ui/common/rows/ConnectionRowShell';

type Props = {
  row: NetworkUserRow;
  onAddToCircle?: () => void;
  onUserPress?: (userId: string) => void;
  divider?: boolean;
};

const NetworkConnectionRow = ({ row, onAddToCircle, onUserPress, divider = false }: Props) => {
  const name = row.display_name || 'Member';

  return (
    <ConnectionRowShell
      userId={row.user_id}
      name={name}
      handle={row.handle}
      avatarUrl={row.avatar_url}
      verified={row.verified}
      onUserPress={onUserPress}
      showChevron={false}
      grouped
      divider={divider}
    >
      {onAddToCircle ? (
        <Pressable
          onPress={onAddToCircle}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={`Add ${name} to a circle`}
          className="h-8 items-center justify-center rounded-full bg-accent px-3 active:opacity-70"
        >
          <Text className="text-xs font-semibold text-primary-foreground">Add to circle</Text>
        </Pressable>
      ) : null}
    </ConnectionRowShell>
  );
};

export default NetworkConnectionRow;
