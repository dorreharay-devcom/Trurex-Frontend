import React from 'react';
import { Text, View } from 'react-native';
import { CURRENTLY_FIELDS } from '~/features/profile/config/currently';
import type { ProfileData } from '~/features/profile/types/profile';

const VALUE_STYLE = { maxWidth: 220 };

type Props = {
  currently?: ProfileData['currently'];
};

const CurrentlySection = ({ currently }: Props) => {
  if (!currently) return null;

  const active = CURRENTLY_FIELDS.filter((item) => currently[item.key]);
  if (active.length === 0) return null;

  return (
    <View className="gap-2 px-4 pt-4">
      <Text className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        Currently
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {active.map((item) => (
          <View
            key={item.key}
            accessible
            accessibilityLabel={`${item.viewLabel}: ${currently[item.key]}`}
            className="flex-row items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5"
          >
            <Text className="text-sm">{item.emoji}</Text>
            <Text
              className="text-xs font-medium text-foreground"
              style={VALUE_STYLE}
              numberOfLines={1}
            >
              {currently[item.key]}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default CurrentlySection;
