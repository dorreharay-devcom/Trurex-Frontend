import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { Theme } from '~/shared/theme/Theme';
import ReferredUserRow from '~/features/referrals/ui/ReferredUserRow';
import type { ReferredUser } from '~/features/referrals/types/referral';

type Props = {
  users: ReferredUser[];
  loading: boolean;
  totalReferrals: number;
  onUserPress: (userId: string) => void;
};

function ReferredUsersList({ users, loading, totalReferrals, onUserPress }: Props) {
  if (loading) {
    return (
      <View className="items-center py-6">
        <ActivityIndicator color={Theme.colors.muted} />
      </View>
    );
  }

  return (
    <View className="gap-3">
      <Text className="text-base font-semibold text-foreground">
        Friends who joined
        <Text className="font-normal text-muted-foreground"> · {totalReferrals}</Text>
      </Text>
      {users.length === 0 ? (
        <Text className="text-sm text-muted-foreground">Your referrals will appear here.</Text>
      ) : (
        <View className="overflow-hidden rounded-xl border border-border bg-card">
          {users.map((user, index) => (
            <View key={user.id}>
              {index > 0 ? <View className="h-px bg-border" /> : null}
              <ReferredUserRow user={user} onPress={() => onUserPress(user.id)} />
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

export default ReferredUsersList;
