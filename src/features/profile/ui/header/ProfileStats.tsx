import React, { type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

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
      <Text className="text-sm text-muted-foreground">
        <Text className="font-bold text-foreground">{value}</Text> {label}
      </Text>
    </Pressable>
  );
}

export function ProfileStatDivider() {
  return (
    <Text className="text-sm text-muted-foreground" aria-hidden>
      ·
    </Text>
  );
}

const ProfileStats = ({ rexCount, followers, following, actions, extra }: Props) => (
  <View className="mt-4 flex-row flex-wrap items-center gap-x-2 gap-y-1">
    <ProfileStat
      value={rexCount}
      label="Rex"
      accessibilityLabel={`${rexCount} Rex`}
      onPress={actions?.onOpenRex}
    />
    <ProfileStatDivider />
    <ProfileStat
      value={followers}
      label="Followers"
      accessibilityLabel={`${followers} Followers`}
      onPress={actions?.onOpenFollowers}
    />
    <ProfileStatDivider />
    <ProfileStat
      value={following}
      label="Following"
      accessibilityLabel={`${following} Following`}
      onPress={actions?.onOpenFollowing}
    />
    {extra}
  </View>
);

export default ProfileStats;
