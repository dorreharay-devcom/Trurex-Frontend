import React from 'react';
import { Pressable, Text } from 'react-native';
import { Plus } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import type { NetworkUserRow } from '~/features/circles/types/networkUser';
import ConnectionRowShell from '~/features/circles/ui/common/rows/ConnectionRowShell';

type Props = {
  row: NetworkUserRow;
  onAddToCircle?: () => void;
  onUserPress?: (userId: string) => void;
};

const NetworkConnectionRow = ({ row, onAddToCircle, onUserPress }: Props) => {
  const name = row.display_name || 'Member';

  return (
    <ConnectionRowShell
      userId={row.user_id}
      name={name}
      handle={row.handle}
      avatarUrl={row.avatar_url}
      verified={row.verified}
      onUserPress={onUserPress}
    >
      {onAddToCircle && (
        <Pressable
          onPress={onAddToCircle}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={`Add ${name} to a circle`}
          className="h-8 flex-row items-center gap-1 rounded-full bg-accent px-3 active:opacity-70"
        >
          <Plus size={14} color={Theme.colors.primaryForeground} />
          <Text className="text-xs font-semibold text-primary-foreground">Circle</Text>
        </Pressable>
      )}
    </ConnectionRowShell>
  );
};

export default NetworkConnectionRow;
