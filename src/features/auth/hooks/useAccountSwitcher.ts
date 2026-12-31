import { useCallback, useEffect, useState } from 'react';
import { AuthApi } from '~/shared/api/authApi';
import { Auth } from '~/shared/api/client';
import {
  registerAccountSuspendedHandler,
  registerUnauthorizedRequestHandler,
} from '~/shared/lib/errors/restriction';
import { clearMfaRequirementCache } from '~/features/auth/lib/mfa';
import {
  claimDeviceForUser,
  releaseDevice,
  restoreSavedSession,
} from '~/features/auth/lib/deviceUser';
import { forgetSavedAccount, type SavedAccount } from '~/features/auth/lib/savedAccounts';
import {
  registerCurrentDevicePushToken,
  releaseCurrentDevicePushToken,
} from '~/features/push-notifications/lib/currentDevicePushToken';

type Params = {
  savedAccounts: SavedAccount[];
  userId: string | undefined;
  setMfaChecking: (checking: boolean) => void;
  setMfaPending: (pending: boolean) => Promise<void>;
};

export function useAccountSwitcher({
  savedAccounts,
  userId,
  setMfaChecking,
  setMfaPending,
}: Params) {
  const [switching, setSwitching] = useState(false);

  const leaveCurrentAccount = useCallback(
    async (endSession: () => Promise<unknown>) => {
      const next = savedAccounts.find((account) => account.userId !== userId);
      setSwitching(next != null);
      try {
        setMfaChecking(false);
        clearMfaRequirementCache();
        await endSession();
        await forgetSavedAccount(userId);
        await setMfaPending(false);
        await releaseDevice();
        if (next) await restoreSavedSession(next).catch(() => forgetSavedAccount(next.userId));
      } finally {
        setSwitching(false);
      }
    },
    [savedAccounts, userId, setMfaChecking, setMfaPending],
  );

  const signOut = useCallback(
    () =>
      leaveCurrentAccount(async () => {
        await releaseCurrentDevicePushToken();
        await AuthApi.signOut();
      }),
    [leaveCurrentAccount],
  );

  const forceLocalSignOut = useCallback(
    () => leaveCurrentAccount(() => Auth.signOut({ scope: 'local' }).catch(() => {})),
    [leaveCurrentAccount],
  );

  const switchAccount = useCallback(
    async (targetUserId: string) => {
      const target = savedAccounts.find((account) => account.userId === targetUserId);
      if (!target || targetUserId === userId) return;
      setSwitching(true);
      try {
        await releaseCurrentDevicePushToken();
        await restoreSavedSession(target);
        await claimDeviceForUser(targetUserId).catch(() => undefined);
      } catch (error) {
        await forgetSavedAccount(targetUserId);
        void registerCurrentDevicePushToken();
        throw error;
      } finally {
        setSwitching(false);
      }
    },
    [savedAccounts, userId],
  );

  useEffect(() => registerAccountSuspendedHandler(signOut), [signOut]);

  useEffect(() => registerUnauthorizedRequestHandler(forceLocalSignOut), [forceLocalSignOut]);

  return { switching, signOut, switchAccount };
}
