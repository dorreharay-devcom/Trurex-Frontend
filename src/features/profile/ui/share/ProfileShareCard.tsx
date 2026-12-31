import React, { type Ref } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import type { ShareCardAvatar } from '~/features/profile/hooks/share/useShareCardAvatar';
import { SHARE_CARD_SIZE } from '~/features/profile/lib/shareCard';
import type { ProfileData } from '~/features/profile/types/profile';
import type { RexScoreTier } from '~/features/rex-score/types/rexScoreTier';
import TierBadge from '~/features/rex-score/ui/TierBadge';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';
import { VerifiedBadge } from '~/shared/ui/primitives/VerifiedBadge';

const WORDMARK = require('@assets/truRexWordmarkWhite.png');
const AVATAR_SIZE = 136;
const CARD_GRADIENT_END = '#0D0D0D';
const CARD_GRADIENT = ['#2B2B2B', CARD_GRADIENT_END] as const;
const NEUTRAL_RING_COLOR = 'rgba(255, 255, 255, 0.28)';
const NAME_BADGE_GAP = ' ';

type AvatarProps = {
  displayName: string;
  avatar: ShareCardAvatar;
  ringColor: string;
};

function ShareCardAvatarImage({ displayName, avatar, ringColor }: AvatarProps) {
  const initial = displayName.charAt(0).toUpperCase() || '?';

  return (
    <View style={[styles.avatarRing, { borderColor: ringColor }]}>
      <View className="h-full w-full items-center justify-center overflow-hidden rounded-full bg-white/10">
        <Text className="font-hk-semibold text-5xl text-white/70">{initial}</Text>
        {avatar.uri ? (
          <Image
            source={{ uri: avatar.uri, cacheKey: avatar.cacheKey }}
            style={StyleSheet.absoluteFill}
            cachePolicy="memory-disk"
            transition={0}
            onLoad={avatar.onSettled}
            onError={avatar.onSettled}
          />
        ) : null}
        {avatar.ready ? null : <Skeleton className="absolute inset-0 rounded-full bg-white/15" />}
      </View>
    </View>
  );
}

type Props = {
  ref: Ref<View>;
  profile: ProfileData;
  tier: RexScoreTier | null;
  avatar: ShareCardAvatar;
  linkLabel: string;
};

function ProfileShareCard({ ref, profile, tier, avatar, linkLabel }: Props) {
  return (
    <View ref={ref} collapsable={false} style={styles.card}>
      <LinearGradient colors={CARD_GRADIENT} style={StyleSheet.absoluteFill} />

      <View className="items-center pt-14">
        <Image source={WORDMARK} style={styles.wordmark} contentFit="contain" transition={0} />
      </View>

      <View className="flex-1 items-center justify-center px-8">
        <ShareCardAvatarImage
          displayName={profile.displayName}
          avatar={avatar}
          ringColor={tier?.border_color ?? NEUTRAL_RING_COLOR}
        />
        <Text
          className="mt-6 text-center font-hk-light text-[32px] leading-[38px] text-white"
          numberOfLines={2}
        >
          {profile.displayName}
          {profile.verified ? (
            <Text>
              {NAME_BADGE_GAP}
              <VerifiedBadge size={22} business={profile.isBusiness} />
            </Text>
          ) : null}
        </Text>
        {profile.handle ? (
          <Text className="mt-1.5 font-hk-medium text-base text-white/60" numberOfLines={1}>
            {profile.handle}
          </Text>
        ) : null}
        {tier ? (
          <View className="mt-5">
            <TierBadge tier={tier} />
          </View>
        ) : null}
        {profile.bio ? (
          <Text
            className="mt-5 text-center font-hk-regular text-[15px] leading-[22px] text-white/75"
            numberOfLines={3}
          >
            {profile.bio}
          </Text>
        ) : null}
      </View>

      <View className="items-center px-8 pb-14">
        <Text className="font-hk-medium text-xs uppercase tracking-[2px] text-white/50">
          Find my Rex on TruRex
        </Text>
        <Text className="mt-1.5 font-hk-semibold text-[15px] text-white" numberOfLines={1}>
          {linkLabel}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: SHARE_CARD_SIZE.width,
    height: SHARE_CARD_SIZE.height,
    backgroundColor: CARD_GRADIENT_END,
  },
  wordmark: {
    width: 116,
    height: 38,
  },
  avatarRing: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: 3,
    padding: 5,
  },
});

export default ProfileShareCard;
