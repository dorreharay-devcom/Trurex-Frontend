import React from 'react';
import { Text, View } from 'react-native';
import type { CircleMemberProfile } from '~/features/circles/types/circle';
import CircleMemberRow from '~/features/circles/ui/common/rows/CircleMemberRow';
import RowSkeletonList from '~/shared/ui/primitives/RowSkeletonList';

type Props = {
  members: CircleMemberProfile[];
  loading: boolean;
  canRemove: boolean;
  removingMemberId: string | null;
  onRemove: (userId: string) => void;
  onUserPress?: (userId: string) => void;
};

const MembersSection = ({
  members,
  loading,
  canRemove,
  removingMemberId,
  onRemove,
  onUserPress,
}: Props) => {
  return (
    <>
      <Text accessibilityRole="header" className="mb-3 text-base font-semibold text-foreground">
        Members
      </Text>

      {loading && <RowSkeletonList count={3} className="mb-8 gap-2" />}

      {!loading && members.length === 0 && (
        <Text className="py-8 text-center text-sm text-muted-foreground">
          No members yet. Add people from your network below.
        </Text>
      )}

      {!loading && members.length > 0 && (
        <View className="mb-8 rounded-xl border border-border bg-card">
          {members.map((member, index) => (
            <CircleMemberRow
              key={member.user_id}
              member={member}
              divider={index > 0}
              onUserPress={onUserPress}
              onRemove={canRemove ? () => onRemove(member.user_id) : undefined}
              removing={removingMemberId === member.user_id}
            />
          ))}
        </View>
      )}
    </>
  );
};

export default MembersSection;
