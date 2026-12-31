import { useCallback, useState } from 'react';
import {
  registerCurrentDevicePushToken,
  releaseCurrentDevicePushToken,
} from '~/features/push-notifications/lib/currentDevicePushToken';

export function useAddAccountFlow() {
  const [addingAccount, setAddingAccount] = useState(false);

  const startAddAccount = useCallback(async () => {
    await releaseCurrentDevicePushToken();
    setAddingAccount(true);
  }, []);

  const endAddAccount = useCallback(() => {
    if (!addingAccount) return;
    setAddingAccount(false);
    void registerCurrentDevicePushToken();
  }, [addingAccount]);

  return { addingAccount, startAddAccount, endAddAccount };
}
