import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Pencil, Share2 } from 'lucide-react-native';
import { shareProfile } from '~/features/profile/lib/share';
import ProfileHeaderAbout from '~/features/profile/ui/header/ProfileHeaderAbout';
import ProfileHeaderAvatar from '~/features/profile/ui/header/ProfileHeaderAvatar';
import ProfileHeaderIdentity from '~/features/profile/ui/header/ProfileHeaderIdentity';
import ProfileHeaderOtherActions from '~/features/profile/ui/header/ProfileHeaderOtherActions';
import ProfileStats from '~/features/profile/ui/header/ProfileStats';
import type { ProfileData } from '~/features/profile/types/profile';
import { Theme } from '~/shared/theme/Theme';
import { useRexScoreTiers } from '~/features/rex-score/hooks/useRexScoreTiers';
import ProfileTierBadge from '~/features/rex-score/ui/ProfileTierBadge';

type Props = {
  profile: ProfileData;
  isOwnProfile?: boolean;
  onEditProfile?: () => void;
  onAvatarPress?: () => void;
  avatarUploading?: boolean;
  onFollow?: () => void;
  onUnfollow?: () => void;
  followLoading?: boolean;
  avatarRefreshKey?: number;
  isBlocked?: boolean;
  onBlockPress?: () => void;
  onUnblockPress?: () => void;
  blockLoading?: boolean;
  avatarEditable?: boolean;
  statsExtra?: React.ReactNode;
};

const ProfileHeader = ({
  profile,
  isOwnProfile = false,
  onEditProfile,
  onAvatarPress,
  avatarUploading = false,
  onFollow,
  onUnfollow,
  followLoading = false,
  avatarRefreshKey,
  isBlocked = false,
  onBlockPress,
  onUnblockPress,
  blockLoading = false,
  avatarEditable = isOwnProfile,
  statsExtra,
}: Props) => {
  const onShare = () => void shareProfile(profile, isOwnProfile);
  const { getTier, isTopTier } = useRexScoreTiers();
  const tier = getTier(profile.rexTier);

  return (
    <View>
      <View className="px-4 pt-5">
        <View className="flex-row items-center gap-4">
          <ProfileHeaderAvatar
            displayName={profile.displayName}
            avatarUrl={profile.avatarUrl}
            editable={avatarEditable}
            disabled={!avatarEditable || avatarUploading}
            avatarRefreshKey={avatarRefreshKey}
            onPress={onAvatarPress}
            tier={tier}
            isTopTier={tier ? isTopTier(tier.code) : false}
          />
          <ProfileHeaderIdentity
            displayName={profile.displayName}
            handle={profile.handle}
            relationshipStatus={profile.relationshipStatus}
            verified={profile.verified}
            business={profile.isBusiness}
            tierBadge={
              tier ? (
                <ProfileTierBadge
                  tier={tier}
                  isTopTier={isTopTier(tier.code)}
                  tappable={isOwnProfile}
                />
              ) : null
            }
          />
        </View>

        <ProfileHeaderAbout
          bio={profile.bio}
          location={profile.location}
          currently={profile.currently}
        />
        <ProfileStats
          rexCount={profile.rexCount}
          followers={profile.followers}
          following={profile.following}
          extra={statsExtra}
        />

        {isOwnProfile ? (
          <View className="mb-2 mt-4 flex-row gap-2">
            {onEditProfile ? (
              <TouchableOpacity
                onPress={onEditProfile}
                activeOpacity={0.7}
                className="flex-1 flex-row items-center justify-center gap-1.5 rounded-lg border border-border py-2.5"
                accessibilityRole="button"
                accessibilityLabel="Edit profile"
              >
                <Pencil size={15} color={Theme.colors.foreground} />
                <Text className="text-sm font-medium text-foreground">Edit profile</Text>
              </TouchableOpacity>
            ) : null}
            <TouchableOpacity
              onPress={onShare}
              activeOpacity={0.7}
              className="flex-1 flex-row items-center justify-center gap-1.5 rounded-lg border border-border py-2.5"
              accessibilityRole="button"
              accessibilityLabel="Share profile"
            >
              <Share2 size={15} color={Theme.colors.foreground} />
              <Text className="text-sm font-medium text-foreground">Share profile</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ProfileHeaderOtherActions
            relationshipStatus={profile.relationshipStatus}
            followLoading={followLoading}
            blockLoading={blockLoading}
            isBlocked={isBlocked}
            onFollow={onFollow}
            onUnfollow={onUnfollow}
            onShare={onShare}
            onBlockPress={onBlockPress}
            onUnblockPress={onUnblockPress}
          />
        )}
      </View>
    </View>
  );
};

export default ProfileHeader;
