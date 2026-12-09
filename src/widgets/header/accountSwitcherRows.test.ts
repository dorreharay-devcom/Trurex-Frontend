import { describe, expect, it } from 'vitest';
import { accountSwitcherRows } from './accountSwitcherRows';

const account = (userId: string, displayName: string) => ({
  userId,
  displayName,
  handle: userId,
  avatarUrl: null,
  accessToken: `a-${userId}`,
  refreshToken: `r-${userId}`,
});

const ALICE = account('alice', 'Alice');
const BOB = account('bob', 'Bob');
const SHOP = {
  id: 'shop',
  kind: 'business' as const,
  displayName: 'Alice Shop',
  handle: 'aliceshop',
  avatarUrl: null,
  verified: true,
};

describe('accountSwitcherRows', () => {
  it('lists the current account first and marks it current', () => {
    const rows = accountSwitcherRows({
      tab: null,
      mode: 'personal',
      currentUserId: 'bob',
      savedAccounts: [ALICE, BOB],
      profiles: [],
    });
    expect(rows.map((row) => [row.key, row.current])).toEqual([
      ['bob', true],
      ['alice', false],
    ]);
    expect(rows[1]!.target).toEqual({ kind: 'account', userId: 'alice' });
  });

  it('does not mark the personal account current while acting as the business', () => {
    const rows = accountSwitcherRows({
      tab: 'personal',
      mode: 'business',
      currentUserId: 'alice',
      savedAccounts: [ALICE],
      profiles: [SHOP],
    });
    expect(rows).toEqual([
      expect.objectContaining({
        key: 'alice',
        current: false,
        target: { kind: 'mode', mode: 'personal' },
      }),
    ]);
  });

  it('lists business profiles on the business tab', () => {
    const rows = accountSwitcherRows({
      tab: 'business',
      mode: 'business',
      currentUserId: 'alice',
      savedAccounts: [ALICE],
      profiles: [SHOP],
    });
    expect(rows).toEqual([
      {
        key: 'shop',
        name: 'Alice Shop',
        handle: 'aliceshop',
        avatarUrl: null,
        current: true,
        target: { kind: 'mode', mode: 'business' },
      },
    ]);
  });
});
