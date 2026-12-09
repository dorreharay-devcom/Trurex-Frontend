import React from 'react';
import { View } from 'react-native';
import BusinessClaimProfileEntry from '~/features/business-account/ui/claim/BusinessClaimProfileEntry';
import BusinessProfileViewTabs from '~/features/business-account/ui/profile/BusinessProfileViewTabs';
import type { useProfileScreen } from '~/features/profile/hooks/useProfileScreen';
import CurrentlySection from '~/features/profile/ui/CurrentlySection';
import ProfileHeader from '~/features/profile/ui/ProfileHeader';
import ProfileReferralsSection from '~/features/profile/ui/ProfileReferralsSection';
import ProfileTabs from '~/features/profile/ui/ProfileTabs';
import ProfileWishListSection from '~/features/wish-list/ui/profile-section/ProfileWishListSection';

type Flow = ReturnType<typeof useProfileScreen>;

type Props = {
  flow: Flow;
  avatarRefreshKey: number;
};

function ProfileBodyChrome({ flow, avatarRefreshKey }: Props) {
  const { profile, content, social, avatar, business } = flow;

  return (
    <View className="pb-3">
      {business.active ? (
        <BusinessProfileViewTabs view={business.view} onChange={business.setView} />
      ) : null}

      {profile && business.showContentTabs ? (
        <ProfileHeader
          profile={profile}
          isOwnProfile={flow.isOwnProfile}
          onEditProfile={flow.openEdit}
          onAvatarPress={avatar.handleAvatarPress}
          avatarUploading={avatar.avatarUploading}
          avatarRefreshKey={avatarRefreshKey}
          onFollow={social.onFollow}
          onUnfollow={social.onUnfollow}
          followLoading={social.followLoading}
          isBlocked={social.isBlocked}
          onBlockPress={social.openBlockConfirm}
          onUnblockPress={social.onUnblock}
          blockLoading={social.blockPending}
        />
      ) : null}

      {flow.isOwnProfile && business.showContentTabs ? <BusinessClaimProfileEntry /> : null}

      {profile && flow.isOwnProfile && business.showContentTabs ? (
        <View className="mx-4 mt-3 overflow-hidden rounded-xl border border-border bg-background">
          <ProfileReferralsSection onPress={flow.openReferrals} />
          <ProfileWishListSection
            profile={profile}
            isOwnProfile
            onOpenWishList={flow.openWishList}
            grouped
          />
        </View>
      ) : null}

      {profile && !flow.isOwnProfile && business.showContentTabs ? (
        <ProfileWishListSection
          profile={profile}
          isOwnProfile={false}
          onOpenWishList={flow.openWishList}
        />
      ) : null}

      {profile?.currently && business.showContentTabs ? (
        <CurrentlySection currently={profile.currently} />
      ) : null}

      {business.showContentTabs ? (
        <ProfileTabs
          activeTab={content.activeTab}
          onChange={content.setActiveTab}
          rexCount={content.rexTabCount}
          collectionsCount={content.collectionsTabCount}
          rexRequestsCount={content.rexRequestsTabCount}
        />
      ) : null}
    </View>
  );
}

export default ProfileBodyChrome;
