import React from 'react';
import { Text, TouchableOpacity, View, type ViewStyle } from 'react-native';
import { Camera } from 'lucide-react-native';
import { USER_AVATARS_BUCKET } from '~/shared/config/app';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { VerifiedBadge } from '~/shared/ui/primitives/VerifiedBadge';
import { avatarImageTransform } from '~/shared/lib/media/imageTransform';
import { Theme } from '~/shared/theme/Theme';
import type { RexScoreTier } from '~/features/rex-score/types/rexScoreTier';

const AVATAR_SIZE = 88;
const PROFILE_AVATAR_TRANSFORM = avatarImageTransform(AVATAR_SIZE);
const CORNER_BADGE_SIZE = 24;

type Props = {
  displayName: string;
  avatarUrl?: string | null;
  editable: boolean;
  disabled: boolean;
  avatarRefreshKey?: number;
  onPress?: () => void;
  verified?: boolean;
  business?: boolean;
  tier?: RexScoreTier | null;
  isTopTier?: boolean;
};

function tierRingStyle(tier: RexScoreTier | null | undefined, isTopTier: boolean): ViewStyle {
  if (!tier) return { backgroundColor: Theme.colors.border };
  return {
    backgroundColor: tier.badge_background,
    shadowColor: tier.glow_color,
    shadowOpacity: 0.9,
    shadowRadius: isTopTier ? 12 : 6,
    shadowOffset: { width: 0, height: 0 },
    elevation: isTopTier ? 6 : 3,
  };
}

const ProfileHeaderAvatar = ({
  displayName,
  avatarUrl,
  editable,
  disabled,
  avatarRefreshKey,
  onPress,
  verified,
  business = false,
  tier,
  isTopTier = false,
}: Props) => {
  const initial = displayName.charAt(0).toUpperCase() || '?';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={editable ? 0.8 : 1}
      disabled={disabled}
      accessibilityRole={editable ? 'button' : undefined}
      accessibilityLabel={editable ? 'Change profile photo' : undefined}
    >
      <View style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}>
        <View className="h-full w-full rounded-full p-[3px]" style={tierRingStyle(tier, isTopTier)}>
          <View className="h-full w-full overflow-hidden rounded-full border-2 border-card bg-muted">
            {avatarUrl ? (
              <SignedStorageImage
                bucket={USER_AVATARS_BUCKET}
                storagePath={avatarUrl}
                className="absolute inset-0"
                cacheVersion={avatarRefreshKey}
                imageTransform={PROFILE_AVATAR_TRANSFORM}
                recyclingKey={`${avatarUrl}:${avatarRefreshKey ?? 0}`}
                priority="low"
              />
            ) : (
              <View className="flex-1 items-center justify-center">
                <Text className="text-3xl font-bold text-muted-foreground">{initial}</Text>
              </View>
            )}
          </View>
        </View>

        {tier ? (
          <View
            pointerEvents="none"
            className="absolute -bottom-1.5 self-center rounded-full border-2 border-card px-1.5"
            style={{ backgroundColor: tier.badge_background }}
          >
            <Text style={{ fontSize: 13, lineHeight: 18 }}>{tier.icon}</Text>
          </View>
        ) : null}

        {editable ? (
          <View
            pointerEvents="none"
            className="absolute bottom-0 right-0 h-7 w-7 items-center justify-center rounded-full border-2 border-card bg-foreground"
          >
            <Camera size={13} color={Theme.colors.white} />
          </View>
        ) : null}

        {verified ? (
          <VerifiedBadge
            size={CORNER_BADGE_SIZE}
            business={business}
            className="absolute -right-0.5 -top-0.5"
          />
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

export default ProfileHeaderAvatar;
