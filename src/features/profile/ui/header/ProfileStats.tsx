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
      hitSlop={6}
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityLabel={accessibilityLabel}
      className="flex-1 items-center py-2.5 active:opacity-70"
    >
      <Text className="text-base font-bold text-foreground">{value}</Text>
      <Text className="text-sm text-muted-foreground">{label}</Text>
    </Pressable>
  );
}

export function ProfileStatDivider() {
  return <View className="my-2.5 w-px self-stretch bg-border" />;
}

const ProfileStats = ({ rexCount, followers, following, actions, extra }: Props) => (
  <View className="mt-4 w-full max-w-[400px] flex-row rounded-lg border border-border">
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
