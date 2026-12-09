import React from 'react';
import { Text, View } from 'react-native';
import { CATEGORY_ICON_FALLBACK } from '~/shared/api/categories';

type Props = {
  bio?: string | null;
  location?: string | null;
};

const ProfileHeaderAbout = ({ bio, location }: Props) => {
  if (!bio && !location) return null;
  return (
    <View className="mt-4 gap-1.5">
      {bio ? <Text className="text-sm leading-relaxed text-foreground/80">{bio}</Text> : null}
      {location ? (
        <Text className="text-xs text-muted-foreground">
          {CATEGORY_ICON_FALLBACK} {location}
        </Text>
      ) : null}
    </View>
  );
};

export default ProfileHeaderAbout;
