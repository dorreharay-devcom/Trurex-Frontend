import { describe, expect, it, vi } from 'vitest';
import type { Session } from '@supabase/supabase-js';

vi.mock('~/shared/lib/storage/authStorage', () => ({
  AuthStorage: {
    getItem: vi.fn(async () => null),
    setItem: vi.fn(async () => undefined),
    removeItem: vi.fn(async () => undefined),
  },
}));

const {
  canAddAccount,
  forgetSavedAccount,
  parseSavedAccounts,
  savedAccountsStore,
  withAccountProfile,
  withSessionTokens,
  withoutAccount,
} = await import('./savedAccounts');
const { AuthStorage } = await import('~/shared/lib/storage/authStorage');

function session(userId: string, accessToken: string, refreshToken = `r-${accessToken}`): Session {
  return {
    access_token: accessToken,
    refresh_token: refreshToken,
    user: { id: userId, email: `${userId}@example.com`, user_metadata: {} },
  } as unknown as Session;
}

const ALICE = {
  userId: 'alice',
  accessToken: 'a1',
  refreshToken: 'r-a1',
  displayName: 'Alice',
  handle: 'alice',
  avatarUrl: null,
};

describe('withSessionTokens', () => {
  it('adds a newly signed-in account with a fallback name', () => {
    expect(withSessionTokens([], session('bob', 'b1'))).toEqual([
      {
        userId: 'bob',
        accessToken: 'b1',
        refreshToken: 'r-b1',
        displayName: 'bob@example.com',
        handle: null,
        avatarUrl: null,
      },
    ]);
  });

  it('refreshes tokens and keeps the profile of a saved account', () => {
    expect(withSessionTokens([ALICE], session('alice', 'a2'))).toEqual([
      { ...ALICE, accessToken: 'a2', refreshToken: 'r-a2' },
    ]);
  });

  it('returns the same list when the tokens did not change', () => {
    const accounts = [ALICE];
    expect(withSessionTokens(accounts, session('alice', 'a1'))).toBe(accounts);
  });
});

describe('withAccountProfile', () => {
  it('updates the profile shown for a saved account', () => {
    const profile = { displayName: 'Alice B', handle: 'aliceb', avatarUrl: 'me.jpg' };
    expect(withAccountProfile([ALICE], 'alice', profile)).toEqual([{ ...ALICE, ...profile }]);
  });

  it('returns the same list when nothing changed or the account is unknown', () => {
    const accounts = [ALICE];
    const same = { displayName: 'Alice', handle: 'alice', avatarUrl: null };
    expect(withAccountProfile(accounts, 'alice', same)).toBe(accounts);
    expect(withAccountProfile(accounts, 'bob', same)).toBe(accounts);
  });
});

describe('withoutAccount', () => {
  it('drops only the given account', () => {
    const bob = { ...ALICE, userId: 'bob' };
    expect(withoutAccount([ALICE, bob], 'alice')).toEqual([bob]);
  });
});

describe('forgetSavedAccount', () => {
  it('drops the account from the store, tells subscribers and saves the rest', async () => {
    const bob = { ...ALICE, userId: 'bob' };
    await savedAccountsStore.update(() => [ALICE, bob]);
    const listener = vi.fn();
    const unsubscribe = savedAccountsStore.subscribe(listener);

    await forgetSavedAccount('alice');
    unsubscribe();

    expect(savedAccountsStore.getSnapshot()).toEqual([bob]);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(AuthStorage.setItem).toHaveBeenLastCalledWith(expect.any(String), JSON.stringify([bob]));
  });
});

describe('canAddAccount', () => {
  it('allows a second personal account but not a third', () => {
    expect(canAddAccount([ALICE])).toBe(true);
    expect(canAddAccount([ALICE, { ...ALICE, userId: 'bob' }])).toBe(false);
  });
});

describe('parseSavedAccounts', () => {
  it('keeps valid entries and drops broken ones', () => {
    const raw = JSON.stringify([ALICE, { userId: 'x' }, 'junk']);
    expect(parseSavedAccounts(raw)).toEqual([ALICE]);
  });

  it('returns an empty list for missing or invalid data', () => {
    expect(parseSavedAccounts(null)).toEqual([]);
    expect(parseSavedAccounts('{not json')).toEqual([]);
  });
});
