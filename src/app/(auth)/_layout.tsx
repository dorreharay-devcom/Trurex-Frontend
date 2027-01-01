import { useEffect } from 'react';
import { Redirect, Stack, usePathname } from 'expo-router';
import { useAuth } from '~/features/auth/providers';
import { Routes } from '~/shared/config/routes';
import { Theme } from '~/shared/theme/Theme';

const SIGNED_IN_ALLOWED_AUTH_ROUTES: readonly string[] = [
  Routes.ResetPassword,
  Routes.Mfa,
  Routes.BusinessSignup,
];

export default function AuthLayout() {
  const { session, booting, mfaPending, addingAccount, endAddAccount } = useAuth();
  const pathname = usePathname();

  useEffect(() => () => endAddAccount(), [endAddAccount]);

  if (booting) return null;

  if (session && mfaPending && pathname !== Routes.Mfa) {
    return <Redirect href={Routes.Mfa} />;
  }

  if (
    session &&
    !mfaPending &&
    !addingAccount &&
    !SIGNED_IN_ALLOWED_AUTH_ROUTES.includes(pathname)
  ) {
    return <Redirect href={Routes.Main} />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { flex: 1, backgroundColor: Theme.colors.background },
      }}
    />
  );
}
