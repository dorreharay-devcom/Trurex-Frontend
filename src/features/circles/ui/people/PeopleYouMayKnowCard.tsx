import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Pressable, Text, View } from 'react-native';
import { X } from 'lucide-react-native';
import { ordinalDegreeLabel } from '~/features/circles/lib/labels';
import type { PeopleSuggestionRow } from '~/features/circles/types/peopleSuggestions';
import FollowAction from '~/features/circles/ui/people/FollowAction';
import { Theme } from '~/shared/theme/Theme';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';
import { cn } from '~/shared/lib/ui/styles';

type Props = {
  suggestion: PeopleSuggestionRow;
  onDismiss: () => void;
  onFollow: () => void;
  isFollowing: boolean;
  dismissPending: boolean;
  followPending: boolean;
  cardStyle?: StyleProp<ViewStyle>;
  onUserPress?: (userId: string) => void;
};

function degreeLabel(degree: number | null | undefined) {
  if (degree == null || degree < 1) return 'Suggested for you';
  return `${ordinalDegreeLabel(degree)} degree`;
}

const PeopleYouMayKnowCard = ({
  suggestion,
  onDismiss,
  onFollow,
  isFollowing,
  dismissPending,
  followPending,
  cardStyle,
  onUserPress,
}: Props) => {
  const label = suggestion.display_name ?? 'Member';
  const pressProfile = onUserPress ? () => onUserPress(suggestion.candidate_user_id) : undefined;

  return (
    <View
      style={cardStyle}
      className="relative shrink-0 items-center gap-3 rounded-xl border border-border bg-card px-3 pb-3 pt-5"
    >
      <Pressable
        onPress={onDismiss}
        hitSlop={8}
        disabled={dismissPending}
        accessibilityRole="button"
        accessibilityLabel={`Dismiss ${label}`}
        className="absolute right-1.5 top-1.5 z-10 rounded-md p-1 active:opacity-70 disabled:opacity-40"
      >
        <X size={14} color={Theme.colors.muted} />
      </Pressable>

      <Pressable
        onPress={pressProfile}
        disabled={!pressProfile}
        accessibilityRole="button"
        accessibilityLabel={`View ${label}'s profile`}
        className={cn('w-full items-center gap-2', pressProfile && 'active:opacity-80')}
      >
        <SignedUserAvatar
          name={label}
          avatar={suggestion.avatar_url}
          verified={suggestion.verified}
          className="h-16 w-16"
          sizePt={64}
        />
        <View className="w-full items-center">
          <Text className="text-sm font-semibold text-foreground" numberOfLines={1}>
            {label}
          </Text>
          <Text className="text-xs text-muted-foreground" numberOfLines={1}>
            {degreeLabel(suggestion.connection_degree)}
          </Text>
        </View>
      </Pressable>

      <View className="w-full">
        <FollowAction isFollowing={isFollowing} pending={followPending} onFollow={onFollow} />
      </View>
    </View>
  );
};

export default PeopleYouMayKnowCard;
