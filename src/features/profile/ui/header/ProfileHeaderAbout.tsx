import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { CATEGORY_ICON_FALLBACK } from '~/shared/api/categories';
import { CURRENTLY_FIELDS } from '~/features/profile/config/currently';
import type { ProfileData } from '~/features/profile/types/profile';

type Props = {
  bio?: string | null;
  location?: string | null;
  currently?: ProfileData['currently'];
};

const ProfileHeaderAbout = ({ bio, location, currently }: Props) => {
  const [expanded, setExpanded] = useState(false);
  const status = CURRENTLY_FIELDS.filter((item) => currently?.[item.key]);
  if (!bio && !location && status.length === 0) return null;

  return (
    <View className="mt-4 gap-1.5">
      {bio ? <Text className="text-sm leading-relaxed text-foreground/80">{bio}</Text> : null}
      {location ? (
        <Text className="text-xs text-muted-foreground">
          {CATEGORY_ICON_FALLBACK} {location}
        </Text>
      ) : null}
      {status.length > 0 ? (
        <Pressable
          onPress={() => setExpanded((value) => !value)}
          accessibilityRole="button"
          accessibilityState={{ expanded }}
          accessibilityLabel={status
            .map((item) => `${item.viewLabel}: ${currently?.[item.key]}`)
            .join(', ')}
          className="mt-1 gap-1 active:opacity-70"
        >
          {status.map((item) => (
            <Text
              key={item.key}
              className="text-sm text-foreground"
              numberOfLines={expanded ? undefined : 1}
            >
              {item.emoji} <Text className="text-muted-foreground">{item.label} · </Text>
              {currently?.[item.key]}
            </Text>
          ))}
        </Pressable>
      ) : null}
    </View>
  );
};

export default ProfileHeaderAbout;
