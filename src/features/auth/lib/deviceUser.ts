import { Auth } from '~/shared/api/client';
import { setActingAsBusiness } from '~/shared/api/actingProfile';
import { queryClient, queryPersister } from '~/shared/lib/query/queryClient';
import { StorageService } from '~/shared/lib/storage/kv';
import { clearSignedUrlCache } from '~/shared/lib/storage/signedUrlCache';
import { hydrateActingProfile } from '~/features/business-account/lib/accountModeStorage';
import { clearCreateWizardDraft } from '~/features/rex-create/lib/createWizardDraft';
import { clearMfaRequirementCache } from '~/features/auth/lib/mfa';
import type { SavedAccount } from '~/features/auth/lib/savedAccounts';

const DEVICE_USER_KEY = 'trurex.auth.deviceUserId';

async function clearLocalUserData(): Promise<void> {
  setActingAsBusiness(false);
  clearMfaRequirementCache();
  queryClient.clear();
  await Promise.all([
    queryPersister.removeClient(),
    clearSignedUrlCache(),
    clearCreateWizardDraft(),
  ]);
}

export async function claimDeviceForUser(userId: string): Promise<void> {
  const previous = await StorageService.getItem(DEVICE_USER_KEY);
  if (previous !== userId) {
    if (previous) await clearLocalUserData();
    await StorageService.setItem(DEVICE_USER_KEY, userId);
  }
  await hydrateActingProfile(userId);
}

export async function releaseDevice(): Promise<void> {
  await clearLocalUserData();
  await StorageService.removeItem(DEVICE_USER_KEY);
}

export async function restoreSavedSession(account: SavedAccount): Promise<void> {
  const { error } = await Auth.setSession({
    access_token: account.accessToken,
    refresh_token: account.refreshToken,
  });
  if (error) throw error;
}
