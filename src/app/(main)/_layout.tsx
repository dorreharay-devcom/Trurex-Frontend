import { Redirect, Slot } from 'expo-router';
import { useAuth } from '~/features/auth/providers';
import { useEndAuthBoot } from '~/features/auth/hooks/useEndAuthBoot';
import { useOnboardingGate } from '~/features/onboarding/hooks/useOnboardingGate';
import { Routes } from '~/shared/config/routes';

export default function MainLayout() {
  const { session, booting, mfaPending } = useAuth();
  const onboarding = useOnboardingGate(session?.user ?? null);
  useEndAuthBoot();

  if (!session) {
    if (booting) return null;
    return <Redirect href={Routes.Login} />;
  }

  if (mfaPending) {
    if (booting) return null;
    return <Redirect href={Routes.Mfa} />;
  }

  if (onboarding.checking) return null;

  if (onboarding.redirectTo) {
    return <Redirect href={onboarding.redirectTo} />;
  }

  return <Slot />;
}
