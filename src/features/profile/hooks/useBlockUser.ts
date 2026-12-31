import { useCallback, useMemo } from 'react';
import { useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { blockUser, fetchBlockedUsers, unblockUser } from '~/features/profile/api/blockUserApi';
import type { BlockedUserRow } from '~/features/profile/types/blockedUser';
import { toastError, toastSuccess } from '~/shared/lib/appToast';
import { didAccountFrozenMutationToast } from '~/shared/lib/errors/restriction';
import { unknownErrorCode, unknownErrorMessage } from '~/shared/lib/data/guards';
import { invalidateActiveRexSurfaces } from '~/shared/lib/query/invalidateActiveRexSurfaces';
import { isOfflineMutationBlocked, withOnlineMutation } from '~/shared/lib/network/assertOnline';
import { NOTIFICATIONS_QUERY_KEY } from '~/shared/config/queryKeys';
import { REX_REQUEST_QUERY_KEYS } from '~/features/rex-requests/config/queryKeys';
import { CIRCLES_QUERY_KEYS } from '~/features/circles/config/queryKeys';
import { PROFILE_QUERY_KEYS } from '~/features/profile/config/queryKeys';

const BLOCK_ERROR_MESSAGES = new Map([
  ['22023', 'You cannot block yourself'],
  ['P0002', 'User not found'],
  ['42501', 'Sign in to block users'],
]);

function blockErrorMessage(error: unknown): string {
  return (
    BLOCK_ERROR_MESSAGES.get(unknownErrorCode(error) ?? '') ??
    unknownErrorMessage(error, 'Something went wrong')
  );
}

export function invalidateAfterBlockChange(queryClient: QueryClient, viewerId: string | undefined) {
  if (viewerId) {
    void queryClient.invalidateQueries({ queryKey: PROFILE_QUERY_KEYS.blockedUsers(viewerId) });
  }
  invalidateActiveRexSurfaces(queryClient, { includeCollections: false });
  void queryClient.invalidateQueries({
    queryKey: NOTIFICATIONS_QUERY_KEY,
    refetchType: 'active',
  });
  void queryClient.invalidateQueries({ queryKey: REX_REQUEST_QUERY_KEYS.feed });
  void queryClient.invalidateQueries({ queryKey: CIRCLES_QUERY_KEYS.peopleSuggestions });
}

export function useBlockedUsers(viewerId: string | undefined) {
  return useQuery({
    queryKey: PROFILE_QUERY_KEYS.blockedUsers(viewerId),
    queryFn: fetchBlockedUsers,
    enabled: Boolean(viewerId),
    staleTime: 60_000,
  });
}

export function useBlockUser(params: {
  viewerId: string | undefined;
  targetUserId: string;
  onBlocked?: () => void;
}) {
  const { viewerId, targetUserId, onBlocked } = params;
  const queryClient = useQueryClient();
  const blockedQuery = useBlockedUsers(viewerId);

  const isBlocked = useMemo(() => {
    if (!targetUserId || !viewerId || viewerId === targetUserId) return false;
    return (blockedQuery.data ?? []).some((row) => row.user_id === targetUserId);
  }, [blockedQuery.data, targetUserId, viewerId]);

  const invalidateAfterChange = useCallback(
    () => invalidateAfterBlockChange(queryClient, viewerId),
    [queryClient, viewerId],
  );

  const blockFn = withOnlineMutation('Blocking', (_: void) => blockUser(targetUserId));
  const unblockFn = withOnlineMutation('Unblocking', (_: void) => unblockUser(targetUserId));

  const block = useMutation({
    mutationFn: blockFn,
    onSuccess: () => {
      if (viewerId) {
        queryClient.setQueryData<BlockedUserRow[]>(
          PROFILE_QUERY_KEYS.blockedUsers(viewerId),
          (prev) => {
            const list = prev ?? [];
            if (list.some((row) => row.user_id === targetUserId)) return list;
            return [
              {
                user_id: targetUserId,
                display_name: 'Member',
                handle: null,
                avatar_url: null,
                verified: false,
                blocked_at: new Date().toISOString(),
              },
              ...list,
            ];
          },
        );
      }
      invalidateAfterChange();
      toastSuccess('User blocked', 'Their content is hidden from your feed.');
      onBlocked?.();
    },
    onError: (e: unknown) => {
      if (isOfflineMutationBlocked(e)) return;
      if (didAccountFrozenMutationToast(e)) return;
      toastError(blockErrorMessage(e));
    },
  });

  const unblock = useMutation({
    mutationFn: unblockFn,
    onSuccess: () => {
      if (viewerId) {
        queryClient.setQueryData<BlockedUserRow[]>(
          PROFILE_QUERY_KEYS.blockedUsers(viewerId),
          (prev) => (prev ?? []).filter((row) => row.user_id !== targetUserId),
        );
      }
      invalidateAfterChange();
      toastSuccess('User unblocked');
    },
    onError: (e: unknown) => {
      if (isOfflineMutationBlocked(e)) return;
      if (didAccountFrozenMutationToast(e)) return;
      toastError(blockErrorMessage(e));
    },
  });

  return {
    isBlocked,
    hydrated: blockedQuery.isFetched || !viewerId,
    block,
    unblock,
    isPending: block.isPending || unblock.isPending,
  };
}
