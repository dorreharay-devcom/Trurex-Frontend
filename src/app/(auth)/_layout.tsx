import { Redirect, Stack, usePathname } from 'expo-router';
import { useAuth } from '~/features/auth/providers';
import { Routes } from '~/shared/config/routes';
import { Theme } from '~/shared/theme/Theme';

const SIGNED_IN_ALLOWED_AUTH_ROUTES: readonly string[] = [
  Routes.ResetPassword,
  Routes.Mfa,
  Routes.BusinessSignup,
  Routes.Terms,
  Routes.CommunityGuidelines,
  Routes.Privacy,
];

const LEGAL_DOCUMENT_SCREENS = ['terms', 'privacy', 'community-guidelines'] as const;

const LEGAL_DOCUMENT_SCREEN_OPTIONS = {
  presentation: 'transparentModal',
  animation: 'none',
  contentStyle: { flex: 1, backgroundColor: 'transparent' },
} as const;

export default function AuthLayout() {
  const { session, booting, mfaPending, addingAccount } = useAuth();
  const pathname = usePathname();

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
    >
      {LEGAL_DOCUMENT_SCREENS.map((name) => (
        <Stack.Screen key={name} name={name} options={LEGAL_DOCUMENT_SCREEN_OPTIONS} />
      ))}
    </Stack>
  );
}
