import { useEffect, useSyncExternalStore } from 'react';
import { Auth } from '~/shared/api/client';
import {
  savedAccountsStore,
  withSessionTokens,
  type SavedAccount,
} from '~/features/auth/lib/savedAccounts';

export function useSyncedSavedAccounts(): SavedAccount[] {
  const savedAccounts = useSyncExternalStore(
    savedAccountsStore.subscribe,
    savedAccountsStore.getSnapshot,
    savedAccountsStore.getSnapshot,
  );

  useEffect(() => {
    const {
      data: { subscription },
    } = Auth.onAuthStateChange((_event, next) => {
      if (next) void savedAccountsStore.update((accounts) => withSessionTokens(accounts, next));
    });
    return () => subscription.unsubscribe();
  }, []);

  return savedAccounts;
}
