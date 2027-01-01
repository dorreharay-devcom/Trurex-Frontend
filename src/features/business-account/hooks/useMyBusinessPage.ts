import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { usePlaceBusinessPage } from '~/features/business/hooks/usePlaceBusinessPage';
import { placeIdRef } from '~/features/business/lib/placeRef';
import { useBusinessAccount } from '~/features/business-account/hooks/useBusinessAccount';
import { useBusinessClaimFlow } from '~/features/business-account/hooks/useBusinessClaimFlow';
import { useBusinessProfile } from '~/features/business-account/hooks/useBusinessProfile';
import { resolveMyBusinessPageState } from '~/features/business-account/lib/businessPageState';
import { TAB } from '~/shared/config/mainTabs';
import { Routes, toRexRoute } from '~/shared/config/routes';

export function useMyBusinessPage() {
  const router = useRouter();
  const { claimStatus } = useBusinessAccount();
  const profile = useBusinessProfile();
  const placeId = profile.data?.placeId ?? null;
  const page = usePlaceBusinessPage(placeIdRef(placeId), { ownerView: true });
  const claim = useBusinessClaimFlow();

  const state = resolveMyBusinessPageState({
    claimStatus,
    profilePending: profile.isPending,
    profileError: profile.isLoadingError,
    placeId,
    summary: {
      isPending: page.summary.isPending,
      isError: page.summary.isError,
    },
  });

  const openEdit = useCallback(() => {
    router.push(Routes.ProfileEditBusiness);
  }, [router]);

  const openRex = useCallback(
    (rexId: string) => {
      router.push(toRexRoute(rexId, { tab: TAB.profile }));
    },
    [router],
  );

  const { isLoadingError: profileFailed, refetch: refetchProfile } = profile;
  const { refetch: refetchSummary } = page.summary;
  const retry = useCallback(() => {
    void (profileFailed ? refetchProfile() : refetchSummary());
  }, [profileFailed, refetchProfile, refetchSummary]);

  return { state, profile: profile.data ?? null, page, claim, openEdit, openRex, retry };
}
