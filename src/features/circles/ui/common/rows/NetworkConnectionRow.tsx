import React from 'react';
import { Pressable } from 'react-native';
import { UserPlus } from 'lucide-react-native';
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
          hitSlop={4}
          accessibilityRole="button"
          accessibilityLabel={`Add ${name} to a circle`}
          className="h-9 w-9 items-center justify-center rounded-full bg-accent active:opacity-70"
        >
          <UserPlus size={16} color={Theme.colors.accentForeground} />
        </Pressable>
      )}
    </ConnectionRowShell>
  );
};

export default NetworkConnectionRow;
