import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import { Check } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import type { NetworkUserRow } from '~/features/circles/types/networkUser';
import { cn } from '~/shared/lib/ui/styles';
import ConnectionRowShell from '~/features/circles/ui/common/rows/ConnectionRowShell';

type Props = {
  row: NetworkUserRow;
  onAdd: () => void;
  isMember: boolean;
  isAdding: boolean;
  onUserPress?: (userId: string) => void;
  divider?: boolean;
};

const AddButtonContent = ({ isMember, isAdding }: { isMember: boolean; isAdding: boolean }) => {
  if (isAdding) return <ActivityIndicator size="small" color={Theme.colors.primaryForeground} />;
  if (isMember) {
    return (
      <>
        <Check size={14} color={Theme.colors.secondaryText} />
        <Text className="text-xs font-medium text-muted-foreground">In circle</Text>
      </>
    );
  }
  return <Text className="text-xs font-semibold text-primary-foreground">Add to circle</Text>;
};

const CircleConnectionRow = ({
  row,
  onAdd,
  isMember,
  isAdding,
  onUserPress,
  divider = false,
}: Props) => {
  return (
    <ConnectionRowShell
      userId={row.user_id}
      name={row.display_name || 'Member'}
      handle={row.handle}
      avatarUrl={row.avatar_url}
      verified={row.verified}
      onUserPress={onUserPress}
      showChevron={false}
      grouped
      divider={divider}
    >
      <Pressable
        onPress={onAdd}
        disabled={isMember || isAdding}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel={isMember ? 'Already in circle' : `Add ${row.display_name || 'member'}`}
        className={cn(
          'h-8 min-w-[64px] flex-row items-center justify-center gap-1 rounded-full px-3',
          isMember ? 'bg-transparent' : 'bg-accent active:opacity-70',
        )}
      >
        <AddButtonContent isMember={isMember} isAdding={isAdding} />
      </Pressable>
    </ConnectionRowShell>
  );
};

export default CircleConnectionRow;
