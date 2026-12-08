import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import { signInWithOAuthProvider, type OAuthProvider } from '~/features/auth/lib/oauth';
import { writeStoredBusinessSignupIntent } from '~/features/auth/lib/businessSignupIntentStorage';
import { useAuth } from '~/features/auth/providers/AuthProvider';
import { useEnterApp } from '~/features/auth/hooks/useEnterApp';
import type { OAuthSignInOptions } from '~/features/auth/types/oauth';
import { isWeb } from '~/shared/lib/ui/platform';
import { unknownErrorMessage } from '~/shared/lib/data/guards';
import { AuthApi } from '~/shared/api/authApi';

const providerLabel: Record<OAuthProvider, string> = {
  google: 'Google',
  apple: 'Apple',
};

const DEFAULT_OAUTH_SIGN_IN_OPTIONS: OAuthSignInOptions = { businessSignup: false };

function alertSignInFailed(provider: OAuthProvider, error: unknown) {
  Alert.alert(
    `${providerLabel[provider]} sign-in failed`,
    unknownErrorMessage(error, 'Something went wrong. Please try again.'),
  );
}

export function useOAuthSignIn() {
  const { setMfaChecking } = useAuth();
  const { enterApp, resetAuthGate } = useEnterApp();
  const [oauthPending, setOauthPending] = useState(false);

  const signInWithOAuth = useCallback(
    async (
      provider: OAuthProvider,
      options: OAuthSignInOptions = DEFAULT_OAUTH_SIGN_IN_OPTIONS,
    ) => {
      const signIn = async (): Promise<boolean> => {
        try {
          setMfaChecking(true);
          await writeStoredBusinessSignupIntent(options.businessSignup);
          await signInWithOAuthProvider(provider);
          if (isWeb) return false;
          const session = await AuthApi.getSession();
          if (!session) await resetAuthGate();
          return Boolean(session);
        } catch (error: unknown) {
          await resetAuthGate();
          alertSignInFailed(provider, error);
          return false;
        }
      };

      setOauthPending(true);
      try {
        const signedIn = await signIn();
        if (signedIn) await enterApp().catch((error) => alertSignInFailed(provider, error));
      } finally {
        setOauthPending(false);
      }
    },
    [enterApp, resetAuthGate, setMfaChecking],
  );

  return { signInWithOAuth, oauthPending };
}
