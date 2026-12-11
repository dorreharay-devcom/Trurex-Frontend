import { useCallback, useMemo, useState } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '~/features/auth/providers';
import { useEnterApp } from '~/features/auth/hooks/useEnterApp';
import { canAddAccount } from '~/features/auth/lib/savedAccounts';
import { ACCOUNT_MODE, type AccountMode } from '~/features/business-account/config/accountMode';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import { Routes } from '~/shared/config/routes';
import { toastError } from '~/shared/lib/appToast';
import { accountSwitcherRows, type AccountSwitcherRow } from '~/widgets/header/accountSwitcherRows';

export function useAccountMenu() {
  const router = useRouter();
  const { user, signOut, savedAccounts, switchAccount, startAddAccount } = useAuth();
  const { enterApp } = useEnterApp();
  const { mode, canSwitch, profiles, setMode } = useAccountMode();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<AccountMode>(mode);

  const visibleTab = canSwitch ? tab : null;
  const rows = useMemo(
    () =>
      accountSwitcherRows({
        tab: visibleTab,
        mode,
        currentUserId: user?.id,
        savedAccounts,
        profiles,
      }),
    [visibleTab, mode, user?.id, savedAccounts, profiles],
  );
  const canAdd = canAddAccount(savedAccounts) && visibleTab !== ACCOUNT_MODE.business;
  const hasOtherAccount = savedAccounts.some((account) => account.userId !== user?.id);

  const show = useCallback(() => {
    setTab(mode);
    setOpen(true);
  }, [mode]);

  const hide = useCallback(() => setOpen(false), []);

  const selectRow = useCallback(
    (row: AccountSwitcherRow) => {
      setOpen(false);
      if (row.current) return;
      if (row.target.kind === 'mode') {
        setMode(row.target.mode);
        return;
      }
      void switchAccount(row.target.userId)
        .then(enterApp)
        .catch(() =>
          toastError('Could not switch account', 'Please sign in to that account again.'),
        );
    },
    [setMode, switchAccount, enterApp],
  );

  const addAccount = useCallback(() => {
    setOpen(false);
    void startAddAccount().then(() => router.push(Routes.Login));
  }, [startAddAccount, router]);

  const openSettings = useCallback(() => {
    setOpen(false);
    router.push(Routes.Settings);
  }, [router]);

  const logOut = useCallback(() => {
    setOpen(false);
    void signOut()
      .then(() => (hasOtherAccount ? enterApp() : undefined))
      .catch(() => toastError('Could not log out', 'Please try again.'));
  }, [signOut, hasOtherAccount, enterApp]);

  return {
    open,
    show,
    hide,
    showTabs: canSwitch,
    tab,
    setTab,
    rows,
    canAdd,
    selectRow,
    addAccount,
    openSettings,
    logOut,
  };
}
