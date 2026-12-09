import type { SavedAccount } from '~/features/auth/lib/savedAccounts';
import { ACCOUNT_MODE, type AccountMode } from '~/features/business-account/config/accountMode';
import type { MyProfile } from '~/features/business-account/types/myProfile';

export type AccountSwitcherTarget =
  | { kind: 'mode'; mode: AccountMode }
  | { kind: 'account'; userId: string };

export type AccountSwitcherRow = {
  key: string;
  name: string;
  handle: string | null;
  avatarUrl: string | null;
  current: boolean;
  target: AccountSwitcherTarget;
};

type Params = {
  tab: AccountMode | null;
  mode: AccountMode;
  currentUserId: string | undefined;
  savedAccounts: readonly SavedAccount[];
  profiles: readonly MyProfile[];
};

function savedAccountRows({
  tab,
  mode,
  currentUserId,
  savedAccounts,
}: Params): AccountSwitcherRow[] {
  const ownAccountIsCurrent = tab == null || mode === ACCOUNT_MODE.personal;
  return [...savedAccounts]
    .sort((a, b) => Number(b.userId === currentUserId) - Number(a.userId === currentUserId))
    .map((account) => {
      const isOwn = account.userId === currentUserId;
      return {
        key: account.userId,
        name: account.displayName,
        handle: account.handle,
        avatarUrl: account.avatarUrl,
        current: isOwn && ownAccountIsCurrent,
        target: isOwn
          ? { kind: 'mode', mode: ACCOUNT_MODE.personal }
          : { kind: 'account', userId: account.userId },
      };
    });
}

function businessProfileRows({ mode, profiles }: Params): AccountSwitcherRow[] {
  return profiles
    .filter((profile) => profile.kind === ACCOUNT_MODE.business)
    .map((profile) => ({
      key: profile.id,
      name: profile.displayName,
      handle: profile.handle,
      avatarUrl: profile.avatarUrl,
      current: mode === ACCOUNT_MODE.business,
      target: { kind: 'mode', mode: ACCOUNT_MODE.business },
    }));
}

export function accountSwitcherRows(params: Params): AccountSwitcherRow[] {
  return params.tab === ACCOUNT_MODE.business
    ? businessProfileRows(params)
    : savedAccountRows(params);
}
