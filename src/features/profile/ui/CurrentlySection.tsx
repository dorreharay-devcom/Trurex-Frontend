import React from 'react';
import { Text, View } from 'react-native';
import { CURRENTLY_FIELDS } from '~/features/profile/config/currently';
import type { ProfileData } from '~/features/profile/types/profile';

type Props = {
  currently?: ProfileData['currently'];
};

const CurrentlySection = ({ currently }: Props) => {
  if (!currently) return null;

  const active = CURRENTLY_FIELDS.filter((item) => currently[item.key]);
  if (active.length === 0) return null;

  return (
    <View className="gap-2 px-4 pt-5">
      <Text className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        Currently
      </Text>
      <View className="overflow-hidden rounded-xl border border-border bg-card">
        {active.map((item, index) => (
          <View key={item.key}>
            {index > 0 ? <View className="h-px bg-border" /> : null}
            <View
              accessible
              accessibilityLabel={`${item.viewLabel}: ${currently[item.key]}`}
              className="flex-row items-center gap-3 px-4 py-2.5"
            >
              <Text className="text-lg">{item.emoji}</Text>
              <View className="min-w-0 flex-1">
                <Text className="text-[11px] text-muted-foreground">{item.label}</Text>
                <Text className="text-sm font-semibold text-foreground" numberOfLines={2}>
                  {currently[item.key]}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default CurrentlySection;
