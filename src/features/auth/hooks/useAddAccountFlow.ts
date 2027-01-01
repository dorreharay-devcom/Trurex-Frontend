import { useCallback, useRef, useState } from 'react';
import {
  registerCurrentDevicePushToken,
  releaseCurrentDevicePushToken,
} from '~/features/push-notifications/lib/currentDevicePushToken';

export function useAddAccountFlow() {
  const [addingAccount, setAddingAccount] = useState(false);
  const active = useRef(false);

  const startAddAccount = useCallback(async () => {
    await releaseCurrentDevicePushToken();
    active.current = true;
    setAddingAccount(true);
  }, []);

  const endAddAccount = useCallback(() => {
    if (!active.current) return;
    active.current = false;
    setAddingAccount(false);
    void registerCurrentDevicePushToken();
  }, []);

  return { addingAccount, startAddAccount, endAddAccount };
}
