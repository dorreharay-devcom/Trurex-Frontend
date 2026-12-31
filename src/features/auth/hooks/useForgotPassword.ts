import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import { AuthApi } from '~/shared/api/authApi';
import { Routes } from '~/shared/config/routes';
import { getEmailValidationError } from '~/features/auth/lib/credentials';
import { mapAuthError } from '~/features/auth/lib/errors';
import { getResetPasswordRedirectUrl } from '~/features/auth/lib/redirect';

export function useForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();

  const sendResetLink = useMutation({
    mutationFn: (address: string) => AuthApi.resetPassword(address, getResetPasswordRedirectUrl()),
    onError: (err: unknown) => mapAuthError(err, (e) => setError(e.email || e.general)),
    networkMode: 'always',
  });

  function onEmailChange(value: string) {
    setEmail(value);
    setError(undefined);
  }

  function handleReset() {
    const emailError = getEmailValidationError(email);
    if (emailError) {
      setError(emailError);
      return;
    }
    setError(undefined);
    sendResetLink.mutate(email);
  }

  return {
    email,
    loading: sendResetLink.isPending,
    sent: sendResetLink.isSuccess,
    error,
    resetDisabled: sendResetLink.isPending || !email,
    onEmailChange,
    handleReset,
    goToLogin: () => router.replace(Routes.Login),
  };
}
