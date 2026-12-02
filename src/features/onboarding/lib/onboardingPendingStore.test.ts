import { beforeEach, describe, expect, it, vi } from 'vitest';

const storage = new Map<string, string>();

vi.mock('~/shared/lib/storage/kv', () => ({
  StorageService: {
    getItem: vi.fn(async (key: string) => storage.get(key) ?? null),
    setItem: vi.fn(async (key: string, value: string) => {
      storage.set(key, value);
    }),
    removeItem: vi.fn(async (key: string) => {
      storage.delete(key);
    }),
  },
}));

async function loadStore() {
  vi.resetModules();
  return import('~/features/onboarding/lib/onboardingPendingStore');
}

function flush() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

beforeEach(() => {
  storage.clear();
});

describe('onboarding pending store', () => {
  it('stays unknown until storage is read on first subscribe', async () => {
    storage.set('trurex.onboarding.pending', 'true');
    const store = await loadStore();
    const listener = vi.fn();

    expect(store.getOnboardingPending()).toBeUndefined();
    store.subscribeOnboardingPending(listener);
    await flush();

    expect(store.getOnboardingPending()).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('reports nothing pending when storage is empty', async () => {
    const store = await loadStore();
    store.subscribeOnboardingPending(() => {});
    await flush();

    expect(store.getOnboardingPending()).toBe(false);
  });

  it('publishes writes immediately and persists them', async () => {
    const store = await loadStore();
    const listener = vi.fn();
    store.subscribeOnboardingPending(listener);

    await store.writeOnboardingPending(true);
    expect(store.getOnboardingPending()).toBe(true);
    expect(storage.get(store.ONBOARDING_PENDING_STORAGE_KEY)).toBe('true');

    await store.writeOnboardingPending(false);
    expect(store.getOnboardingPending()).toBe(false);
    expect(storage.has(store.ONBOARDING_PENDING_STORAGE_KEY)).toBe(false);
    expect(listener).toHaveBeenCalledWith();
  });

  it('keeps a write made before storage finished loading', async () => {
    const store = await loadStore();
    store.subscribeOnboardingPending(() => {});
    void store.writeOnboardingPending(true);
    await flush();

    expect(store.getOnboardingPending()).toBe(true);
  });

  it('stops notifying a listener after it unsubscribes', async () => {
    const store = await loadStore();
    const listener = vi.fn();
    const unsubscribe = store.subscribeOnboardingPending(listener);
    await flush();
    listener.mockClear();

    unsubscribe();
    await store.writeOnboardingPending(true);

    expect(listener).not.toHaveBeenCalled();
  });
});
