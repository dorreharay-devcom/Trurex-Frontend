import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import type { NetworkUserRow } from '~/features/circles/types/networkUser';
import ConnectionRowShell from '~/features/circles/ui/common/rows/ConnectionRowShell';

const MEMBER_GREEN = '#15803D';
const MEMBER_GREEN_BG = 'rgba(21, 128, 61, 0.1)';

type Props = {
  row: NetworkUserRow;
  onAdd: () => void;
  isMember: boolean;
  isAdding: boolean;
  onUserPress?: (userId: string) => void;
  divider?: boolean;
};

function InCircleBadge() {
  return (
    <View
      accessibilityLabel="Already in circle"
      className="flex-row items-center gap-1 rounded-full px-3 py-1.5"
      style={{ backgroundColor: MEMBER_GREEN_BG }}
    >
      <Check size={13} color={MEMBER_GREEN} strokeWidth={2.5} />
      <Text className="text-xs font-semibold" style={{ color: MEMBER_GREEN }}>
        In circle
      </Text>
    </View>
  );
}

function AddToCircleButton({
  name,
  isAdding,
  onAdd,
}: {
  name: string;
  isAdding: boolean;
  onAdd: () => void;
}) {
  return (
    <Pressable
      onPress={onAdd}
      disabled={isAdding}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={`Add ${name}`}
      className="min-w-[64px] flex-row items-center justify-center rounded-full bg-border/30 px-3 py-1.5 active:opacity-70"
    >
      {isAdding ? (
        <ActivityIndicator size="small" color={Theme.colors.foreground} />
      ) : (
        <Text className="text-xs font-semibold text-foreground">Add to circle</Text>
      )}
    </Pressable>
  );
}

const CircleConnectionRow = ({
  row,
  onAdd,
  isMember,
  isAdding,
  onUserPress,
  divider = false,
}: Props) => {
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
      {isMember ? (
        <InCircleBadge />
      ) : (
        <AddToCircleButton name={name} isAdding={isAdding} onAdd={onAdd} />
      )}
    </ConnectionRowShell>
  );
};

export default CircleConnectionRow;
