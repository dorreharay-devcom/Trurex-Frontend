import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import { useReferralInfo } from '~/features/referrals/hooks/useReferralInfo';
import { useReferralShare } from '~/features/referrals/hooks/useReferralShare';
import ReferralCodeCard from '~/features/referrals/ui/ReferralCodeCard';
import ReferredUsersList from '~/features/referrals/ui/ReferredUsersList';

type Props = {
  onUserPress: (userId: string) => void;
};

function ReferralsScreen({ onUserPress }: Props) {
  const info = useReferralInfo();
  const { shareReferralCode } = useReferralShare();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={webContainerStyle}
      contentContainerClassName="px-4 pb-16 pt-6"
    >
      {info.isError ? (
        <QueryErrorState title="Couldn't load referrals" onRetry={() => void info.refetch()} />
      ) : (
        <View className="gap-8">
          <View className="items-center gap-2">
            <View className="mb-1 h-16 w-16 items-center justify-center rounded-full bg-accent">
              <Text className="text-3xl">🤝</Text>
            </View>
            <Text className="text-center font-display text-2xl text-foreground">
              Invite friends
            </Text>
            <Text className="max-w-xs text-center text-sm leading-relaxed text-muted-foreground">
              Share your code. When a friend joins, you both earn a reward.
            </Text>
          </View>

          <ReferralCodeCard
            code={info.referralCode}
            loading={info.isLoading}
            onShare={() => {
              if (info.referralCode) void shareReferralCode(info.referralCode);
            }}
          />
          <ReferredUsersList
            users={info.referredUsers}
            loading={info.isLoading}
            totalReferrals={info.totalReferrals}
            onUserPress={onUserPress}
          />
        </View>
      )}
    </ScrollView>
  );
}

export default ReferralsScreen;
