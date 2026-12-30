import React from 'react';
import { View } from 'react-native';
import { Pencil } from 'lucide-react-native';
import ActionButton from '~/shared/ui/primitives/ActionButton';
import { shareProfile } from '~/features/profile/lib/share';
import OwnProfileShareButton from '~/features/profile/ui/share/OwnProfileShareButton';
import ProfileHeaderAbout from '~/features/profile/ui/header/ProfileHeaderAbout';
import ProfileHeaderAvatar from '~/features/profile/ui/header/ProfileHeaderAvatar';
import ProfileHeaderIdentity from '~/features/profile/ui/header/ProfileHeaderIdentity';
import ProfileHeaderOtherActions from '~/features/profile/ui/header/ProfileHeaderOtherActions';
import ProfileStats, { type ProfileStatsActions } from '~/features/profile/ui/header/ProfileStats';
import type { ProfileData } from '~/features/profile/types/profile';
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
  statsActions?: ProfileStatsActions;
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
  statsActions,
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
          actions={statsActions}
          extra={statsExtra}
        />

        {isOwnProfile ? (
          <View className="mb-2 mt-4 w-full max-w-[400px] flex-row gap-2">
            {onEditProfile ? (
              <ActionButton icon={Pencil} label="Edit profile" onPress={onEditProfile} />
            ) : null}
            <OwnProfileShareButton
              profile={profile}
              tier={tier}
              avatarRefreshKey={avatarRefreshKey}
            />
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
