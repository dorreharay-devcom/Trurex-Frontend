import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';
import { cn } from '~/shared/lib/ui/styles';
import { formatProfileHandle } from '~/features/profile/lib/handle';
import type { ReferredUser } from '~/features/referrals/types/referral';

type StatusTone = 'muted' | 'success' | 'complete' | 'pending';

const STATUS_TONE_STYLES: Record<StatusTone, { pill: string; text: string }> = {
  muted: { pill: 'bg-border/40', text: 'text-foreground' },
  success: { pill: 'bg-accent', text: 'text-foreground' },
  complete: { pill: 'bg-green-500/10', text: 'text-green-700' },
  pending: { pill: 'bg-yellow-500/15', text: 'text-yellow-800' },
};

function referralStatus(user: ReferredUser): { label: string; tone: StatusTone } {
  if (user.signup_rewarded && user.activation_rewarded) {
    return { label: 'Reward earned', tone: 'complete' };
  }
  if (user.activation_rewarded) {
    return { label: 'Activation reward earned', tone: 'success' };
  }
  if (user.signup_rewarded) {
    return { label: 'Awaiting first Rex', tone: 'pending' };
  }
  return { label: 'Joined', tone: 'muted' };
}

type Props = {
  user: ReferredUser;
  onPress: () => void;
};

function ReferredUserRow({ user, onPress }: Props) {
  const status = referralStatus(user);
  const toneStyle = STATUS_TONE_STYLES[status.tone];
  const handle = formatProfileHandle(user.handle);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={user.display_name}
      className="flex-row items-center gap-3 px-4 py-3.5 active:opacity-70"
    >
      <SignedUserAvatar
        name={user.display_name}
        avatar={user.avatar_url}
        verified={user.verified}
        className="h-10 w-10"
        sizePt={40}
      />
      <View className="min-w-0 flex-1 gap-0.5">
        <Text className="text-base font-medium text-foreground" numberOfLines={1}>
          {user.display_name}
        </Text>
        {handle ? (
          <Text className="text-sm text-muted-foreground" numberOfLines={1}>
            {handle}
          </Text>
        ) : null}
      </View>
      <View className={cn('shrink-0 rounded-full px-3 py-1.5', toneStyle.pill)}>
        <Text className={cn('text-xs font-semibold', toneStyle.text)}>{status.label}</Text>
      </View>
    </Pressable>
  );
}

export default ReferredUserRow;
