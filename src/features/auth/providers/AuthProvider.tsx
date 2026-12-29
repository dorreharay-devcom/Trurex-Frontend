import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import type { Session } from '@supabase/supabase-js';
import { AuthApi } from '~/shared/api/authApi';
import { setActingAsBusiness } from '~/shared/api/actingProfile';
import { Auth } from '~/shared/api/client';
import { hydrateActingProfile } from '~/features/business-account/lib/accountModeStorage';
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
import {
  savedAccountsStore,
  withoutAccount,
  withSessionTokens,
} from '~/features/auth/lib/savedAccounts';
import { useAuthSession } from '~/features/auth/hooks/useAuthSession';
import { useMfaSessionGate } from '~/features/auth/hooks/useMfaSessionGate';
import type { AuthState } from '~/features/auth/types/authState';
import { usePushTokenRegistration } from '~/features/push-notifications/hooks/usePushTokenRegistration';
import {
  registerCurrentDevicePushToken,
  unregisterCurrentDevicePushToken,
} from '~/features/push-notifications/lib/currentDevicePushToken';
import { withTimeout } from '~/shared/lib/network/withTimeout';

const PUSH_CLEANUP_TIMEOUT_MS = 2500;

const AuthContext = createContext<AuthState | null>(null);

function PushTokenBridge() {
  const { user, mfaPending, booting } = useAuth();
  usePushTokenRegistration(!booting && !mfaPending ? user?.id : null);
  return null;
}

function releaseDevicePushToken(): Promise<void> {
  return withTimeout(
    unregisterCurrentDevicePushToken().catch(() => undefined),
    PUSH_CLEANUP_TIMEOUT_MS,
    undefined,
  );
}

function forgetAccount(userId: string | undefined): Promise<void> {
  return savedAccountsStore.update((accounts) => withoutAccount(accounts, userId));
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const {
    mfaPending,
    setMfaPending,
    mfaChecking,
    setMfaChecking,
    clearMfaGate,
    hydrateMfaPending,
  } = useMfaSessionGate();
  const savedAccounts = useSyncExternalStore(
    savedAccountsStore.subscribe,
    savedAccountsStore.getSnapshot,
    savedAccountsStore.getSnapshot,
  );
  const [switching, setSwitching] = useState(false);
  const [addingAccount, setAddingAccount] = useState(false);

  const onSessionLoaded = useCallback(
    async (loaded: Session | null) => {
      await Promise.all([
        hydrateMfaPending(Boolean(loaded)),
        hydrateActingProfile(loaded?.user.id),
      ]);
    },
    [hydrateMfaPending],
  );

  const onSessionCleared = useCallback(() => {
    setActingAsBusiness(false);
    clearMfaGate();
  }, [clearMfaGate]);

  const { session, loading } = useAuthSession({ onSessionCleared, onSessionLoaded });
  const userId = session?.user.id;

  useEffect(() => {
    if (userId) void claimDeviceForUser(userId);
  }, [userId]);

  useEffect(() => {
    const {
      data: { subscription },
    } = Auth.onAuthStateChange((_event, next) => {
      if (next) void savedAccountsStore.update((accounts) => withSessionTokens(accounts, next));
    });
    return () => subscription.unsubscribe();
  }, []);

  const leaveCurrentAccount = useCallback(
    async (endSession: () => Promise<unknown>) => {
      const next = savedAccounts.find((account) => account.userId !== userId);
      setSwitching(next != null);
      try {
        setMfaChecking(false);
        clearMfaRequirementCache();
        await endSession();
        await forgetAccount(userId);
        await setMfaPending(false);
        await releaseDevice();
        if (next) await restoreSavedSession(next).catch(() => forgetAccount(next.userId));
      } finally {
        setSwitching(false);
      }
    },
    [savedAccounts, userId, setMfaChecking, setMfaPending],
  );

  const signOut = useCallback(
    () =>
      leaveCurrentAccount(async () => {
        await releaseDevicePushToken();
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
        await releaseDevicePushToken();
        await restoreSavedSession(target);
        await claimDeviceForUser(targetUserId).catch(() => undefined);
      } catch (error) {
        await forgetAccount(targetUserId);
        void registerCurrentDevicePushToken();
        throw error;
      } finally {
        setSwitching(false);
      }
    },
    [savedAccounts, userId],
  );

  const startAddAccount = useCallback(async () => {
    await releaseDevicePushToken();
    setAddingAccount(true);
  }, []);

  const endAddAccount = useCallback(() => {
    if (!addingAccount) return;
    setAddingAccount(false);
    void registerCurrentDevicePushToken();
  }, [addingAccount]);

  useEffect(() => registerAccountSuspendedHandler(signOut), [signOut]);

  useEffect(() => registerUnauthorizedRequestHandler(forceLocalSignOut), [forceLocalSignOut]);

  useEffect(() => {
    if (!mfaChecking) return;
    const timeout = setTimeout(() => setMfaChecking(false), 10_000);
    return () => clearTimeout(timeout);
  }, [mfaChecking, setMfaChecking]);

  const value = useMemo<AuthState>(
    () => ({
      session,
      user: session?.user ?? null,
      loading,
      mfaPending,
      setMfaPending,
      mfaChecking,
      setMfaChecking,
      booting: loading || mfaChecking || switching,
      signOut,
      savedAccounts,
      switchAccount,
      addingAccount,
      startAddAccount,
      endAddAccount,
    }),
    [
      session,
      loading,
      mfaPending,
      setMfaPending,
      mfaChecking,
      setMfaChecking,
      switching,
      signOut,
      savedAccounts,
      switchAccount,
      addingAccount,
      startAddAccount,
      endAddAccount,
    ],
  );

  return (
    <AuthContext.Provider value={value}>
      <PushTokenBridge />
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthState {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return value;
}
