import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { AuthApi } from '~/shared/api/authApi';
import { useAuth } from '~/features/auth/providers/AuthProvider';
import { navigateAfterAuthenticatedSession } from '~/features/auth/lib/mfa';
import { writeStoredBusinessSignupIntent } from '~/features/auth/lib/businessSignupIntentStorage';
import { TAB } from '~/shared/config/mainTabs';
import { openMainTab } from '~/shared/lib/mainTab';

export function useEnterApp() {
  const router = useRouter();
  const { setMfaPending, setMfaChecking, endAddAccount } = useAuth();

  const resetAuthGate = useCallback(async () => {
    await writeStoredBusinessSignupIntent(false);
    await setMfaPending(false);
    setMfaChecking(false);
  }, [setMfaChecking, setMfaPending]);

  const enterApp = useCallback(async () => {
    endAddAccount();
    try {
      await navigateAfterAuthenticatedSession({
        setMfaPending,
        setMfaChecking,
        onRedirect: (href) => router.replace(href),
        onReady: () => openMainTab(router, TAB.discover),
      });
    } catch (error: unknown) {
      await resetAuthGate();
      await AuthApi.signOut().catch(() => {});
      throw error;
    }
  }, [endAddAccount, resetAuthGate, router, setMfaChecking, setMfaPending]);

  return { enterApp, resetAuthGate };
}
