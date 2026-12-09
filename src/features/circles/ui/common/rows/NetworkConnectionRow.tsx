import React, { useState } from 'react';
import { Orbit, UserRound } from 'lucide-react-native';
import type { NetworkUserRow } from '~/features/circles/types/networkUser';
import ConnectionRowShell from '~/features/circles/ui/common/rows/ConnectionRowShell';
import ActionMenu, {
  MoreOptionsButton,
  type ActionMenuItem,
} from '~/features/rex-detail/ui/common/ActionMenu';

type Props = {
  row: NetworkUserRow;
  onAddToCircle?: () => void;
  onUserPress?: (userId: string) => void;
  divider?: boolean;
};

const NetworkConnectionRow = ({ row, onAddToCircle, onUserPress, divider = false }: Props) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const name = row.display_name || 'Member';
  const items: ActionMenuItem[] = [
    ...(onAddToCircle
      ? [{ key: 'add-to-circle', icon: Orbit, label: 'Add to circle', onPress: onAddToCircle }]
      : []),
    ...(onUserPress
      ? [
          {
            key: 'profile',
            icon: UserRound,
            label: 'View profile',
            onPress: () => onUserPress(row.user_id),
          },
        ]
      : []),
  ];

  return (
    <ConnectionRowShell
      userId={row.user_id}
      name={name}
      handle={row.handle}
      avatarUrl={row.avatar_url}
      verified={row.verified}
      onUserPress={onUserPress}
      showChevron={items.length === 0}
      raised={menuOpen}
      grouped
      divider={divider}
    >
      {items.length > 0 ? (
        <ActionMenu
          title={name}
          items={items}
          open={menuOpen}
          onOpenChange={setMenuOpen}
          trigger={<MoreOptionsButton onPress={() => setMenuOpen((open) => !open)} />}
        />
      ) : null}
    </ConnectionRowShell>
  );
};

export default NetworkConnectionRow;
