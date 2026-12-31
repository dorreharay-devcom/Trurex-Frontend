import { useCallback, useMemo } from 'react';
import { useAuth } from '~/features/auth/providers';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import { useMyCollections } from '~/features/collections/hooks/data/useCollectionQueries';
import { PROFILE_SECTION, type ProfileSection } from '~/features/profile/config/sections';
import type { UserConnectionTab } from '~/features/circles/config/connections';
import { useMyRexes } from '~/features/profile/hooks/data/useMyRexes';
import { useMyRexRequests } from '~/features/rex-requests/hooks/useMyRexRequests';
import { useProfileData } from '~/features/profile/hooks/data/useProfileData';
import { useProfileAvatarUpload } from '~/features/profile/hooks/useProfileAvatarUpload';
import { useProfileBusinessView } from '~/features/profile/hooks/useProfileBusinessView';
import { useProfileSocial } from '~/features/profile/hooks/useProfileSocial';
import { rowsTotalCount } from '~/shared/lib/data/guards';
import type { Recommendation } from '~/shared/types/recommendation';

type Params = {
  userId?: string;
  handle?: string;
  onAvatarUpdated?: () => void;
  onBack?: () => void;
  onRexPress?: (rec: Recommendation) => void;
  onEditProfile?: () => void;
  onOpenCollection?: (collectionId: string) => void;
  onOpenRexRequest?: (requestId: string) => void;
  onOpenReferrals?: () => void;
  onOpenWishList?: (userId: string) => void;
  onOpenAllItems?: (userId: string, section: ProfileSection) => void;
  onOpenConnections?: (userId: string, tab: UserConnectionTab) => void;
};

export function useProfileScreen({
  userId: propUserId,
  handle: propHandle,
  onAvatarUpdated,
  onBack,
  onRexPress,
  onEditProfile,
  onOpenCollection,
  onOpenRexRequest,
  onOpenReferrals,
  onOpenWishList,
  onOpenAllItems,
  onOpenConnections,
}: Params) {
  const { user: authUser, signOut } = useAuth();
  const { activeProfileId } = useAccountMode();

  const profileData = useProfileData({
    propUserId,
    propHandle,
    viewerId: activeProfileId,
  });

  const business = useProfileBusinessView(profileData.isOwnProfile);
  const contentUserId = profileData.profileContentUserId;
  const rexes = useMyRexes(contentUserId);
  const collections = useMyCollections(contentUserId);
  const rexRequests = useMyRexRequests(contentUserId, profileData.isOwnProfile);
  const { data: rexesData, isLoading: rexesLoading } = rexes;
  const { data: collectionsData, isLoading: collectionsLoading } = collections;
  const collectionsList = collectionsData ?? [];
  const { data: rexRequestsData, isLoading: rexRequestsLoading } = rexRequests;
  const { fetchProfile } = profileData;

  const avatar = useProfileAvatarUpload({
    userId: authUser?.id,
    onUploaded: fetchProfile,
    onAvatarUpdated,
  });
  const social = useProfileSocial({
    viewerId: activeProfileId,
    targetUserId: profileData.followTargetId,
    onRefresh: fetchProfile,
    onBlocked: onBack,
  });

  const refresh = useCallback(
    () =>
      Promise.all([fetchProfile(), rexes.refetch(), collections.refetch(), rexRequests.refetch()]),
    [fetchProfile, rexes, collections, rexRequests],
  );

  const openEdit = useCallback(() => {
    onEditProfile?.();
  }, [onEditProfile]);

  const openReferrals = useCallback(() => {
    onOpenReferrals?.();
  }, [onOpenReferrals]);

  const openWishList = useCallback(() => {
    if (!profileData.profileContentUserId) return;
    onOpenWishList?.(profileData.profileContentUserId);
  }, [onOpenWishList, profileData.profileContentUserId]);

  const openAllItems = useCallback(
    (section: ProfileSection) => {
      if (!profileData.profileContentUserId) return;
      onOpenAllItems?.(profileData.profileContentUserId, section);
    },
    [onOpenAllItems, profileData.profileContentUserId],
  );

  const openConnections = useCallback(
    (tab: UserConnectionTab) => {
      if (!profileData.profileContentUserId) return;
      onOpenConnections?.(profileData.profileContentUserId, tab);
    },
    [onOpenConnections, profileData.profileContentUserId],
  );

  const statsActions = useMemo(
    () => ({
      onOpenRex: () => openAllItems(PROFILE_SECTION.recs),
      onOpenFollowers: () => openConnections('followers'),
      onOpenFollowing: () => openConnections('following'),
    }),
    [openAllItems, openConnections],
  );

  const openCollection = useCallback(
    (collectionId: string) => {
      onOpenCollection?.(collectionId);
    },
    [onOpenCollection],
  );

  const openRexRequest = useCallback(
    (requestId: string) => {
      onOpenRexRequest?.(requestId);
    },
    [onOpenRexRequest],
  );

  return {
    refresh,
    openEdit,
    openReferrals,
    openWishList,
    profile: profileData.profile,
    loading: profileData.loading,
    notFound: profileData.notFound,
    isError: profileData.isError,
    retryProfile: () => void fetchProfile(),
    awaitingHandleProfile: profileData.awaitingHandleProfile,
    isOwnProfile: profileData.isOwnProfile,
    signOut,
    avatar,
    onRexPress,
    onBack,
    openAllItems,
    statsActions,
    openCollection,
    openRexRequest,
    content: {
      myRexes: rexesData ?? [],
      rexesLoading,
      rexesError: rexes.isError,
      retryRexes: rexes.refetch,
      myCollections: collectionsList,
      collectionsLoading,
      collectionsError: collections.isError,
      retryCollections: collections.refetch,
      myRexRequests: rexRequestsData,
      rexRequestsLoading,
      rexRequestsError: rexRequests.isError,
      retryRexRequests: rexRequests.refetch,
      rexCount: rexesData?.length ?? 0,
      collectionsCount: rowsTotalCount(collectionsList) ?? collectionsList.length,
      rexRequestsCount: rexRequestsData.length,
    },
    social,
    business,
  };
}
