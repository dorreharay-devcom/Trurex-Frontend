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
  value: ReactNode;
  label: string;
  accessibilityLabel: string;
  onPress?: () => void;
};

export function ProfileStat({ value, label, accessibilityLabel, onPress }: StatProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      hitSlop={10}
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityLabel={accessibilityLabel}
      className="active:opacity-70"
    >
      <Text className="text-sm text-muted-foreground sm:text-base">
        <Text className="text-base font-bold text-foreground sm:text-lg">{value}</Text> {label}
      </Text>
    </Pressable>
  );
}

export function ProfileStatDivider() {
  return (
    <Text className="text-sm text-muted-foreground sm:text-base" aria-hidden>
      ·
    </Text>
  );
}

const ProfileStats = ({ rexCount, followers, following, actions, extra }: Props) => (
  <View className="mt-4 flex-row flex-wrap items-center gap-x-2 gap-y-1">
    <ProfileStat
      value={formatCompactCount(rexCount)}
      label="Rex"
      accessibilityLabel={`${rexCount} Rex`}
      onPress={actions?.onOpenRex}
    />
    <ProfileStatDivider />
    <ProfileStat
      value={formatCompactCount(followers)}
      label="Followers"
      accessibilityLabel={`${followers} Followers`}
      onPress={actions?.onOpenFollowers}
    />
    <ProfileStatDivider />
    <ProfileStat
      value={formatCompactCount(following)}
      label="Following"
      accessibilityLabel={`${following} Following`}
      onPress={actions?.onOpenFollowing}
    />
    {extra}
  </View>
);

export default ProfileStats;
