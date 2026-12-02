import { StorageService } from '~/shared/lib/storage/kv';

export const ONBOARDING_PENDING_STORAGE_KEY = 'trurex.onboarding.pending';

type Listener = () => void;

const listeners = new Set<Listener>();
let pending: boolean | undefined;
let hydration: Promise<void> | undefined;

function publish(next: boolean): void {
  pending = next;
  for (const listener of listeners) listener();
}

function hydrateOnce(): Promise<void> {
  hydration ??= StorageService.getItem(ONBOARDING_PENDING_STORAGE_KEY).then((stored) => {
    if (pending === undefined) publish(stored === 'true');
  });
  return hydration;
}

export function subscribeOnboardingPending(listener: Listener): () => void {
  listeners.add(listener);
  void hydrateOnce();
  return () => {
    listeners.delete(listener);
  };
}

export function getOnboardingPending(): boolean | undefined {
  return pending;
}

export async function writeOnboardingPending(next: boolean): Promise<void> {
  publish(next);
  if (next) {
    await StorageService.setItem(ONBOARDING_PENDING_STORAGE_KEY, 'true');
    return;
  }
  await StorageService.removeItem(ONBOARDING_PENDING_STORAGE_KEY);
}
