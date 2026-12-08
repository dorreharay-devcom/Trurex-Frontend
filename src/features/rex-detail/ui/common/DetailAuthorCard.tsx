import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';
import { formatRelativeTime } from '~/shared/lib/data/date';
import ThankRexButton from './ThankRexButton';

type Props = {
  name: string;
  handle: string | undefined;
  createdAt: string | null | undefined;
  avatar: string;
  authorId: string | undefined | null;
  authorTierIcon?: string | null;
  verified?: boolean;
  onPress: () => void;
  rexId: string;
  isThanked: boolean;
  showThankButton: boolean;
};

function DetailAuthorCard({
  name,
  handle,
  createdAt,
  avatar,
  authorId,
  authorTierIcon,
  verified,
  onPress,
  rexId,
  isThanked,
  showThankButton,
}: Props) {
  const subtitle = [handle?.trim(), formatRelativeTime(createdAt)].filter(Boolean).join(' · ');

  return (
    <View className="flex-row items-center gap-3 py-1">
      <Pressable
        onPress={onPress}
        disabled={!authorId}
        accessibilityRole="button"
        accessibilityLabel={`View ${name}'s profile`}
        className="min-w-0 flex-1 flex-row items-center gap-3 active:opacity-90"
      >
        <SignedUserAvatar name={name} avatar={avatar} verified={verified} />
        <View className="min-w-0 flex-1">
          <View className="min-w-0 flex-row items-center gap-1">
            <Text numberOfLines={1} className="shrink text-sm font-semibold text-foreground">
              {name}
            </Text>
            {authorTierIcon ? <Text className="text-xs">{authorTierIcon}</Text> : null}
          </View>
          {subtitle ? (
            <Text numberOfLines={1} className="text-xs text-muted-foreground">
              {subtitle}
            </Text>
          ) : null}
        </View>
      </Pressable>
      {showThankButton ? <ThankRexButton rexId={rexId} initialThanked={isThanked} /> : null}
    </View>
  );
}

export default DetailAuthorCard;
