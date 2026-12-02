import { useSyncExternalStore } from 'react';
import { usePathname, type Href } from 'expo-router';
import type { User } from '@supabase/supabase-js';
import {
  getOnboardingPending,
  subscribeOnboardingPending,
} from '~/features/onboarding/lib/onboardingPendingStore';
import { isFreshAccount } from '~/features/onboarding/lib/freshAccount';
import { Routes } from '~/shared/config/routes';

type OnboardingGate = {
  checking: boolean;
  redirectTo: Href | null;
};

export function useOnboardingGate(user: User | null): OnboardingGate {
  const pathname = usePathname();
  const pending = useSyncExternalStore(
    subscribeOnboardingPending,
    getOnboardingPending,
    getOnboardingPending,
  );
  const showOnboarding = Boolean(pending && user && isFreshAccount(user));

  return {
    checking: pending === undefined,
    redirectTo: showOnboarding && pathname !== Routes.Onboarding ? Routes.Onboarding : null,
  };
}
