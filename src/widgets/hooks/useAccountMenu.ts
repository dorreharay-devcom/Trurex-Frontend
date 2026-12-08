import { useCallback, useState } from 'react';
import { useAuth } from '~/features/auth/providers';
import type { AccountMode } from '~/features/business-account/config/accountMode';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import { toastError } from '~/shared/lib/appToast';

export function useAccountMenu() {
  const { signOut } = useAuth();
  const { mode, canSwitch, activeProfile, setMode } = useAccountMode();
  const [open, setOpen] = useState(false);

  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);

  const selectMode = useCallback(
    (next: AccountMode) => {
      setMode(next);
      setOpen(false);
    },
    [setMode],
  );

  const logOut = useCallback(() => {
    setOpen(false);
    void signOut().catch(() => toastError('Could not log out', 'Please try again.'));
  }, [signOut]);

  return { open, show, hide, mode, canSwitch, activeProfile, selectMode, logOut };
}
