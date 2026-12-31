import React, { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import type { Session } from '@supabase/supabase-js';
import { setActingAsBusiness } from '~/shared/api/actingProfile';
import { hydrateActingProfile } from '~/features/business-account/lib/accountModeStorage';
import { claimDeviceForUser } from '~/features/auth/lib/deviceUser';
import { useAccountSwitcher } from '~/features/auth/hooks/useAccountSwitcher';
import { useAddAccountFlow } from '~/features/auth/hooks/useAddAccountFlow';
import { useAuthSession } from '~/features/auth/hooks/useAuthSession';
import { useMfaSessionGate } from '~/features/auth/hooks/useMfaSessionGate';
import { useSyncedSavedAccounts } from '~/features/auth/hooks/useSyncedSavedAccounts';
import type { AuthState } from '~/features/auth/types/authState';
import { usePushTokenRegistration } from '~/features/push-notifications/hooks/usePushTokenRegistration';

const AuthContext = createContext<AuthState | null>(null);

function PushTokenBridge() {
  const { user, mfaPending, booting } = useAuth();
  usePushTokenRegistration(!booting && !mfaPending ? user?.id : null);
  return null;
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

  const savedAccounts = useSyncedSavedAccounts();
  const { switching, signOut, switchAccount } = useAccountSwitcher({
    savedAccounts,
    userId,
    setMfaChecking,
    setMfaPending,
  });
  const { addingAccount, startAddAccount, endAddAccount } = useAddAccountFlow();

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
