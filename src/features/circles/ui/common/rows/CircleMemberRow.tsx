import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import type { CircleMemberProfile } from '~/features/circles/types/circle';
import { Theme } from '~/shared/theme/Theme';
import ConnectionRowShell from '~/features/circles/ui/common/rows/ConnectionRowShell';

type Props = {
  member: CircleMemberProfile;
  onUserPress?: (userId: string) => void;
  onRemove?: () => void;
  removing?: boolean;
  divider?: boolean;
};

const CircleMemberRow = ({ member, onUserPress, onRemove, removing, divider = false }: Props) => {
  return (
    <ConnectionRowShell
      userId={member.user_id}
      name={member.display_name ?? 'Unknown'}
      avatarName={member.display_name ?? '?'}
      handle={member.handle}
      avatarUrl={member.avatar_url}
      verified={member.verified}
      onUserPress={onUserPress}
      showChevron={false}
      grouped
      divider={divider}
    >
      {onRemove && (
        <Pressable
          onPress={onRemove}
          disabled={removing}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${member.display_name ?? 'member'}`}
          className="min-h-8 min-w-[72px] items-center justify-center rounded-full bg-destructive/10 px-3 active:opacity-70"
        >
          {removing ? (
            <ActivityIndicator size="small" color={Theme.colors.destructive} />
          ) : (
            <Text className="text-xs font-semibold text-destructive">Remove</Text>
          )}
        </Pressable>
      )}
    </ConnectionRowShell>
  );
};

export default CircleMemberRow;
