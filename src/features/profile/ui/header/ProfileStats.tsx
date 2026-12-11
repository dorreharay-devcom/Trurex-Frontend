import React, { type ReactNode } from 'react';
import { Text, View } from 'react-native';

type Props = {
  rexCount: number;
  followers: number;
  following: number;
  extra?: ReactNode;
};

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <View
      accessible
      accessibilityLabel={`${value} ${label}`}
      className="flex-row items-baseline gap-1"
    >
      <Text className="text-base font-bold text-foreground">{value}</Text>
      <Text className="text-sm text-muted-foreground">{label}</Text>
    </View>
  );
}

const ProfileStats = ({ rexCount, followers, following, extra }: Props) => (
  <View className="mt-4 flex-row flex-wrap gap-x-5 gap-y-1">
    <Stat value={rexCount} label="Rex" />
    <Stat value={followers} label="Followers" />
    <Stat value={following} label="Following" />
    {extra}
  </View>
);

export default ProfileStats;
