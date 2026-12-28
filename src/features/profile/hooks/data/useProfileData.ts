import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { skipToken, useQuery } from '@tanstack/react-query';
import { ProfileApi } from '~/features/profile/api/profileApi';
import { PROFILE_QUERY_KEYS, type ProfileQueryKey } from '~/features/profile/config/queryKeys';
import type { ProfileData } from '~/features/profile/types/profile';
import { resolveIsOwnProfile, resolveProfileContentUserId } from '~/features/profile/lib/identity';

const MAX_PROFILE_RETRIES = 2;

type Params = {
  propUserId?: string;
  propHandle?: string;
  viewerId?: string | null;
};

function isNotFoundError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error ?? '');
  return /not found/i.test(message);
}

type ProfileQueryOptions = {
  queryKey: ProfileQueryKey;
  queryFn: (() => Promise<ProfileData>) | typeof skipToken;
};

function profileQueryOptions(
  propHandle: string | undefined,
  userId: string | null | undefined,
): ProfileQueryOptions {
  if (propHandle) {
    return {
      queryKey: PROFILE_QUERY_KEYS.byHandle(propHandle),
      queryFn: () => ProfileApi.getProfile({ handle: propHandle }),
    };
  }
  return {
    queryKey: PROFILE_QUERY_KEYS.byUserId(userId),
    queryFn: userId ? () => ProfileApi.getProfile({ userId }) : skipToken,
  };
}

export function useProfileData({ propUserId, propHandle, viewerId }: Params) {
  const targetUserId = propUserId || viewerId;
  const canFetch = Boolean(propHandle || targetUserId);
  const query = useQuery({
    ...profileQueryOptions(propHandle, targetUserId),
    retry: (failureCount, error) => !isNotFoundError(error) && failureCount < MAX_PROFILE_RETRIES,
  });
  const { refetch } = query;

  const viewingByHandle = Boolean(propHandle);
  const viewingByUserId = Boolean(propUserId);
  const errorIsNotFound = query.isError && isNotFoundError(query.error);
  const profile = !errorIsNotFound && query.data?.userId ? query.data : null;
  const notFound = errorIsNotFound || (query.isSuccess && profile == null);
  const isError = query.isError && !errorIsNotFound && profile == null;
  const loading = query.isPending || (isError && query.isFetching);

  const fetchProfile = useCallback(async () => {
    if (canFetch) await refetch({ cancelRefetch: false });
  }, [canFetch, refetch]);

  useFocusEffect(
    useCallback(() => {
      void fetchProfile();
    }, [fetchProfile]),
  );

  const isOwnProfile = resolveIsOwnProfile({
    profile,
    propUserId,
    propHandle,
    viewerId,
  });

  const profileContentUserId = resolveProfileContentUserId({
    profile,
    propUserId,
    propHandle,
    viewerId,
  });

  const awaitingHandleProfile = viewingByHandle && profile == null && !notFound && !isError;

  return {
    profile,
    loading,
    notFound,
    isError,
    awaitingHandleProfile,
    isOwnProfile,
    profileContentUserId,
    viewingByUserId,
    fetchProfile,
    followTargetId: profile?.userId ?? propUserId ?? '',
  };
}
