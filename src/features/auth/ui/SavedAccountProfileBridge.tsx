import { useEffect } from 'react';
import { useAuth } from '~/features/auth/providers';
import { savedAccountsStore, withAccountProfile } from '~/features/auth/lib/savedAccounts';
import { ACCOUNT_MODE } from '~/features/business-account/config/accountMode';
import { useMyProfiles } from '~/features/business-account/hooks/useMyProfiles';

function SavedAccountProfileBridge() {
  const { user } = useAuth();
  const { data: profiles } = useMyProfiles();
  const [firstProfile] = profiles ?? [];
  const profile =
    profiles?.find((candidate) => candidate.kind === ACCOUNT_MODE.personal) ?? firstProfile;
  const userId = user?.id;
  const displayName = profile?.displayName;
  const handle = profile?.handle ?? null;
  const avatarUrl = profile?.avatarUrl ?? null;

  useEffect(() => {
    if (!userId || !displayName) return;
    void savedAccountsStore.update((accounts) =>
      withAccountProfile(accounts, userId, { displayName, handle, avatarUrl }),
    );
  }, [userId, displayName, handle, avatarUrl]);

  return null;
}

export default SavedAccountProfileBridge;
