import React, { type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { formatCompactCount } from '~/shared/lib/data/compactCount';

export type ProfileStatsActions = {
  onOpenRex?: () => void;
  onOpenFollowers?: () => void;
  onOpenFollowing?: () => void;
};

type Props = {
  rexCount: number;
  followers: number;
  following: number;
  actions?: ProfileStatsActions;
  extra?: ReactNode;
};

type StatProps = {
  count: number;
  label: string;
  accessibilityLabel: string;
  onPress?: () => void;
};

export function ProfileStat({ count, label, accessibilityLabel, onPress }: StatProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      hitSlop={8}
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityLabel={accessibilityLabel}
      className="active:opacity-70"
    >
      <Text className="font-display text-lg leading-6 text-foreground sm:text-xl sm:leading-7">
        {formatCompactCount(count)}
      </Text>
      <Text className="text-sm text-muted-foreground sm:text-base">{label}</Text>
    </Pressable>
  );
}

const ProfileStats = ({ rexCount, followers, following, actions, extra }: Props) => (
  <View className="mt-4 flex-row flex-wrap gap-x-7 gap-y-3 sm:gap-x-10">
    <ProfileStat
      count={rexCount}
      label="Rex"
      accessibilityLabel={`${rexCount} Rex`}
      onPress={actions?.onOpenRex}
    />
    <ProfileStat
      count={followers}
      label="Followers"
      accessibilityLabel={`${followers} Followers`}
      onPress={actions?.onOpenFollowers}
    />
    <ProfileStat
      count={following}
      label="Following"
      accessibilityLabel={`${following} Following`}
      onPress={actions?.onOpenFollowing}
    />
    {extra}
  </View>
);

export default ProfileStats;
