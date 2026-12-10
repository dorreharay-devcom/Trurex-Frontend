import React from 'react';
import type { NetworkUserRow } from '~/features/circles/types/networkUser';
import ConnectionRowShell from '~/features/circles/ui/common/rows/ConnectionRowShell';
import RowActionPill from '~/shared/ui/primitives/RowActionPill';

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
        <RowActionPill
          label="Add to circle"
          accessibilityLabel={`Add ${name} to a circle`}
          onPress={onAddToCircle}
        />
      ) : null}
    </ConnectionRowShell>
  );
};

export default NetworkConnectionRow;
