import type { Session } from '@supabase/supabase-js';
import { isNonEmptyString, isPlainObject, optStr } from '~/shared/lib/data/guards';
import { AuthStorage } from '~/shared/lib/storage/authStorage';

export const PERSONAL_ACCOUNT_LIMIT = 2;

const STORAGE_KEY = 'trurex.auth.savedAccounts.v1';

export type SavedAccountProfile = {
  displayName: string;
  handle: string | null;
  avatarUrl: string | null;
};

export type SavedAccount = SavedAccountProfile & {
  userId: string;
  accessToken: string;
  refreshToken: string;
};

function fallbackDisplayName(session: Session): string {
  const metadataName = session.user.user_metadata?.display_name;
  if (isNonEmptyString(metadataName)) return metadataName;
  return session.user.email ?? 'Account';
}

function parseSavedAccount(value: unknown): SavedAccount | null {
  if (!isPlainObject(value)) return null;
  const { userId, accessToken, refreshToken, displayName } = value;
  if (
    !isNonEmptyString(userId) ||
    !isNonEmptyString(accessToken) ||
    !isNonEmptyString(refreshToken) ||
    !isNonEmptyString(displayName)
  ) {
    return null;
  }
  return {
    userId,
    accessToken,
    refreshToken,
    displayName,
    handle: optStr(value.handle),
    avatarUrl: optStr(value.avatarUrl),
  };
}

export function parseSavedAccounts(raw: string | null): SavedAccount[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(parseSavedAccount).filter((account) => account != null);
  } catch {
    return [];
  }
}

export function withSessionTokens(accounts: SavedAccount[], session: Session): SavedAccount[] {
  const existing = accounts.find((account) => account.userId === session.user.id);
  if (
    existing?.accessToken === session.access_token &&
    existing.refreshToken === session.refresh_token
  ) {
    return accounts;
  }
  const next: SavedAccount = {
    userId: session.user.id,
    accessToken: session.access_token,
    refreshToken: session.refresh_token,
    displayName: existing?.displayName ?? fallbackDisplayName(session),
    handle: existing?.handle ?? null,
    avatarUrl: existing?.avatarUrl ?? null,
  };
  return existing
    ? accounts.map((account) => (account.userId === next.userId ? next : account))
    : [...accounts, next];
}

export function withAccountProfile(
  accounts: SavedAccount[],
  userId: string,
  profile: SavedAccountProfile,
): SavedAccount[] {
  const existing = accounts.find((account) => account.userId === userId);
  if (
    !existing ||
    (existing.displayName === profile.displayName &&
      existing.handle === profile.handle &&
      existing.avatarUrl === profile.avatarUrl)
  ) {
    return accounts;
  }
  return accounts.map((account) =>
    account.userId === userId ? { ...account, ...profile } : account,
  );
}

export function withoutAccount(
  accounts: SavedAccount[],
  userId: string | undefined,
): SavedAccount[] {
  return accounts.filter((account) => account.userId !== userId);
}

export function canAddAccount(accounts: readonly SavedAccount[]): boolean {
  return accounts.length < PERSONAL_ACCOUNT_LIMIT;
}

let snapshot: SavedAccount[] = [];
const listeners = new Set<() => void>();

const hydration = AuthStorage.getItem(STORAGE_KEY)
  .then((raw) => {
    snapshot = parseSavedAccounts(raw);
    for (const listener of listeners) listener();
  })
  .catch(() => undefined);

export const savedAccountsStore = {
  getSnapshot: (): SavedAccount[] => snapshot,
  subscribe: (listener: () => void): (() => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  update: async (change: (current: SavedAccount[]) => SavedAccount[]): Promise<void> => {
    await hydration;
    const next = change(snapshot);
    if (next === snapshot) return;
    snapshot = next;
    for (const listener of listeners) listener();
    await AuthStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  },
};

export function forgetSavedAccount(userId: string | undefined): Promise<void> {
  return savedAccountsStore.update((accounts) => withoutAccount(accounts, userId));
}
