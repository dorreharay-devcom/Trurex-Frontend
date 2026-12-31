import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import { Auth } from '~/shared/api/client';
import { AuthApi } from '~/shared/api/authApi';
import { Routes } from '~/shared/config/routes';
import {
  getConfirmPasswordValidationError,
  getPasswordValidationError,
  isFieldErrorsEmpty,
} from '~/features/auth/lib/credentials';
import { mapAuthError } from '~/features/auth/lib/errors';
import { AuthEvent } from '~/features/auth/types/authEvent';
import {
  getCurrentRecoveryLinkError,
  passwordRecoveryFromInitialUrl,
} from '~/features/auth/lib/passwordRecoverySnapshot';
import { ResetPasswordMessage } from '~/features/auth/lib/password';

type ResetErrors = {
  password?: string;
  confirmPassword?: string;
  general?: string;
};

export function useResetPassword() {
  const router = useRouter();
  const recoveryLinkError = getCurrentRecoveryLinkError();
  const isRecoveryRedirect = passwordRecoveryFromInitialUrl;

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [checkingRecovery, setCheckingRecovery] = useState(isRecoveryRedirect);
  const [recoveryReady, setRecoveryReady] = useState(false);
  const [errors, setErrors] = useState<ResetErrors>({});

  useEffect(() => {
    if (!isRecoveryRedirect) {
      setRecoveryReady(false);
      setCheckingRecovery(false);
      Auth.signOut({ scope: 'local' }).catch(() => {});
      return;
    }

    let mounted = true;

    function markReady() {
      if (!mounted) return;
      setRecoveryReady(true);
      setCheckingRecovery(false);
      setErrors({});
    }

    function markFailed() {
      if (!mounted) return;
      setRecoveryReady(false);
      setCheckingRecovery(false);
      setErrors({ general: ResetPasswordMessage.verifyFailed });
    }

    Auth.getSession()
      .then(({ data: { session } }) => {
        if (!mounted) return;
        if (session) markReady();
        else markFailed();
      })
      .catch(markFailed);

    const {
      data: { subscription },
    } = Auth.onAuthStateChange((event, session) => {
      if (event === AuthEvent.PasswordRecovery) {
        if (session) markReady();
        else markFailed();
        return;
      }
      if (event === AuthEvent.SignedOut) {
        router.replace(Routes.Login);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [isRecoveryRedirect, router]);

  function validateForm(): boolean {
    const fieldErrors = {
      password: getPasswordValidationError(password),
      confirmPassword: getConfirmPasswordValidationError(password, confirmPassword),
    };
    setErrors(fieldErrors);
    return isFieldErrorsEmpty(fieldErrors);
  }

  const updatePassword = useMutation({
    mutationFn: (nextPassword: string) => AuthApi.updatePassword(nextPassword),
    onSuccess: async () => {
      Alert.alert(ResetPasswordMessage.updatedTitle, ResetPasswordMessage.updatedBody);
      await AuthApi.signOut().catch(() => {});
      router.replace(Routes.Login);
    },
    onError: (err: unknown) =>
      mapAuthError(err, (e) => setErrors({ password: e.password, general: e.general })),
    networkMode: 'always',
  });

  function handleReset() {
    if (!recoveryReady) {
      setErrors({ general: ResetPasswordMessage.openLinkFirst });
      return;
    }
    if (!validateForm()) return;
    setErrors({});
    updatePassword.mutate(password);
  }

  async function handleBackToLogin() {
    await AuthApi.signOut().catch(() => {});
    router.replace(Routes.Login);
  }

  return {
    isRecoveryRedirect,
    recoveryLinkError,
    password,
    confirmPassword,
    loading: updatePassword.isPending,
    checkingRecovery,
    recoveryReady,
    errors,
    submitDisabled:
      updatePassword.isPending ||
      checkingRecovery ||
      !recoveryReady ||
      !password ||
      !confirmPassword,
    onPasswordChange: (value: string) => {
      setPassword(value);
      setErrors((e) => ({ ...e, password: undefined, general: undefined }));
    },
    onConfirmPasswordChange: (value: string) => {
      setConfirmPassword(value);
      setErrors((e) => ({ ...e, confirmPassword: undefined, general: undefined }));
    },
    handleReset,
    handleBackToLogin,
  };
}
