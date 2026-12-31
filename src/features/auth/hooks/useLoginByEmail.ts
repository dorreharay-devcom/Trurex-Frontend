import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import { AuthApi } from '~/shared/api/authApi';
import type { SignInParams } from '~/shared/types/auth';
import { useAuth } from '~/features/auth/providers/AuthProvider';
import { Routes } from '~/shared/config/routes';
import {
  getEmailValidationError,
  getPasswordValidationError,
  isFieldErrorsEmpty,
} from '~/features/auth/lib/credentials';
import { mapAuthError } from '~/features/auth/lib/errors';
import { writeStoredBusinessSignupIntent } from '~/features/auth/lib/businessSignupIntentStorage';
import { unknownErrorMessage } from '~/shared/lib/data/guards';
import { toastError } from '~/shared/lib/appToast';
import { useAuthInviteCode } from '~/features/auth/hooks/useAuthInviteCode';
import type { OAuthProvider } from '~/features/auth/lib/oauth';
import { useOAuthSignIn } from '~/features/auth/hooks/useOAuthSignIn';
import { useEnterApp } from '~/features/auth/hooks/useEnterApp';

type LoginErrors = {
  email?: string;
  password?: string;
  general?: string;
};

export function useLoginByEmail() {
  const router = useRouter();
  const { setMfaChecking, addingAccount, endAddAccount } = useAuth();
  const { enterApp, resetAuthGate } = useEnterApp();
  const { signInWithOAuth, oauthPending } = useOAuthSignIn();
  const invite = useAuthInviteCode();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginErrors>({});

  function validateForm(): boolean {
    const fieldErrors = {
      email: getEmailValidationError(email),
      password: getPasswordValidationError(password),
    };
    setErrors(fieldErrors);
    const inviteValid = invite.validate();
    return isFieldErrorsEmpty(fieldErrors) && inviteValid;
  }

  function failAfterSignIn(error: unknown) {
    setErrors({
      general: unknownErrorMessage(
        error,
        'Could not send your verification code. Please try again.',
      ),
    });
  }

  function failCredentials(error: unknown) {
    toastError(unknownErrorMessage(error, 'Sign in failed'));
    mapAuthError(error, setErrors);
  }

  const signIn = useMutation({
    mutationFn: async (credentials: SignInParams) => {
      setMfaChecking(true);
      await writeStoredBusinessSignupIntent(false);
      await AuthApi.signIn(credentials);
    },
    onSuccess: () => enterApp().catch(failAfterSignIn),
    onError: async (error: unknown) => {
      await resetAuthGate();
      failCredentials(error);
    },
    networkMode: 'always',
  });

  function handleLogin() {
    if (!validateForm()) return;
    setErrors({});
    signIn.mutate({ email, password });
  }

  function handleOAuthLogin(provider: OAuthProvider) {
    if (!invite.validate()) return;
    signInWithOAuth(provider);
  }

  return {
    invite,
    email,
    password,
    errors,
    loading: signIn.isPending,
    oauthPending,
    busy: oauthPending || signIn.isPending,
    onEmailChange: (value: string) => {
      setEmail(value);
      setErrors((e) => ({ ...e, email: undefined, general: undefined }));
    },
    onPasswordChange: (value: string) => {
      setPassword(value);
      setErrors((e) => ({ ...e, password: undefined, general: undefined }));
    },
    handleOAuthLogin,
    handleLogin,
    goToForgotPassword: () => router.push(Routes.ForgotPassword),
    goToSignup: () => router.push(Routes.Signup),
    addingAccount,
    cancelAddAccount: () => {
      endAddAccount();
      router.replace(Routes.Main);
    },
  };
}
